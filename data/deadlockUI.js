/* Helpers compartidos del Deadlock Lab.
   Sin dependencias: gráficos SVG, formato, subnavegación y carga diferida. */
(function () {
  'use strict';

  const DL = {};

  DL.esc = function (value) {
    return String(value === undefined || value === null ? '' : value).replace(/[&<>"']/g, (char) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }[char]));
  };

  DL.slugify = function (name) {
    return String(name)
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .replace(/&/g, ' and ')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');
  };

  DL.fmtPct = function (value, decimals) {
    if (value === null || value === undefined || Number.isNaN(Number(value))) return '—';
    const digits = decimals === undefined ? 1 : decimals;
    return `${Number(value).toFixed(digits).replace('.', ',')}%`;
  };

  DL.fmtNum = function (value, decimals) {
    if (value === null || value === undefined || Number.isNaN(Number(value))) return '—';
    const digits = decimals === undefined ? 0 : decimals;
    return Number(value).toLocaleString('es-ES', {
      minimumFractionDigits: digits,
      maximumFractionDigits: digits
    });
  };

  DL.fmtSigned = function (value, decimals, suffix) {
    if (value === null || value === undefined || Number.isNaN(Number(value))) return '—';
    const digits = decimals === undefined ? 1 : decimals;
    const number = Number(value);
    const sign = number > 0 ? '+' : '';
    return `${sign}${number.toFixed(digits).replace('.', ',')}${suffix || ''}`;
  };

  DL.fmtDate = function (iso) {
    if (!iso) return '—';
    const date = new Date(iso);
    if (Number.isNaN(date.getTime())) return '—';
    return date.toLocaleDateString('es-ES', { day: '2-digit', month: 'short', year: 'numeric' });
  };

  DL.fmtWeek = function (iso) {
    if (!iso) return '—';
    const date = new Date(`${iso}T00:00:00Z`);
    if (Number.isNaN(date.getTime())) return '—';
    return date.toLocaleDateString('es-ES', { day: '2-digit', month: 'short' });
  };

  DL.deltaClass = function (value) {
    if (value === null || value === undefined || Number.isNaN(Number(value)) || Number(value) === 0) return 'flat';
    return Number(value) > 0 ? 'up' : 'down';
  };

  DL.confidenceLabel = function (confidence) {
    if (confidence === 'alta') return 'Sólida';
    if (confidence === 'media') return 'Muestra media';
    return 'Indicio';
  };

  DL.confidenceClass = function (confidence) {
    if (confidence === 'alta') return 'text-green-400 border-green-500/30 bg-green-500/10';
    if (confidence === 'media') return 'text-yellow-300 border-yellow-500/30 bg-yellow-500/10';
    return 'text-slate-400 border-slate-600/40 bg-slate-800/40';
  };

  DL.periodLabel = function (period) {
    if (period === 'd7') return '7 días';
    if (period === 'd30') return '30 días';
    if (period === 'd90') return '90 días';
    return period;
  };

  DL.heroHref = function (slug) {
    return `deadlockHero.html?hero=${encodeURIComponent(slug || '')}`;
  };

  DL.formatK = function (value) {
    if (value === null || value === undefined) return '—';
    const number = Number(value);
    if (number >= 1000000) return `${(number / 1000000).toFixed(1).replace('.', ',')}M`;
    if (number >= 1000) return `${(number / 1000).toFixed(1).replace('.', ',')}k`;
    return String(number);
  };

  DL.sparkline = function (points, options) {
    const opts = options || {};
    const width = opts.width || 120;
    const height = opts.height || 36;
    const pad = opts.pad === undefined ? 3 : opts.pad;
    const color = opts.color || 'var(--accent, #d4a24c)';
    const values = (points || []).map((point) => {
      if (point === null || point === undefined) return null;
      if (typeof point === 'number') return point;
      return point.value === undefined ? null : Number(point.value);
    });
    const valid = values.filter((value) => value !== null && Number.isFinite(value));
    if (valid.length < 2) return '';

    let min = Math.min(...valid);
    let max = Math.max(...valid);
    if (max === min) {
      min -= 1;
      max += 1;
    }
    const innerW = width - pad * 2;
    const innerH = height - pad * 2;
    const step = values.length > 1 ? innerW / (values.length - 1) : innerW;

    let path = '';
    let started = false;
    values.forEach((value, index) => {
      if (value === null || !Number.isFinite(value)) {
        started = false;
        return;
      }
      const x = pad + index * step;
      const y = pad + innerH - ((value - min) / (max - min)) * innerH;
      path += `${started ? 'L' : 'M'} ${x.toFixed(1)} ${y.toFixed(1)} `;
      started = true;
    });

    const area = opts.fill
      ? `<path d="${path} L ${(pad + (values.length - 1) * step).toFixed(1)} ${height - pad} L ${pad} ${height - pad} Z" fill="${color}" opacity="0.12"></path>`
      : '';

    return `<svg viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" aria-hidden="true" focusable="false">
      ${area}<path d="${path}" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"></path>
    </svg>`;
  };

  DL.lineChart = function (config) {
    const cfg = config || {};
    const width = cfg.width || 720;
    const height = cfg.height || 260;
    const pad = { left: 38, right: 14, top: 16, bottom: 28 };
    const series = (cfg.series || []).filter((entry) => entry && entry.points && entry.points.length);
    const pointsAll = series.flatMap((entry) => entry.points);
    if (!pointsAll.length) return '';

    const values = pointsAll
      .map((point) => point.y)
      .filter((value) => value !== null && value !== undefined && Number.isFinite(Number(value)))
      .map(Number);
    if (!values.length) return '';

    let yMin = cfg.yMin === undefined ? Math.min(...values) : cfg.yMin;
    let yMax = cfg.yMax === undefined ? Math.max(...values) : cfg.yMax;
    if (yMin === yMax) {
      yMin -= 1;
      yMax += 1;
    }
    const padding = (yMax - yMin) * 0.12;
    if (cfg.yMin === undefined) yMin -= padding;
    if (cfg.yMax === undefined) yMax += padding;

    const innerW = width - pad.left - pad.right;
    const innerH = height - pad.top - pad.bottom;
    const count = Math.max(...series.map((entry) => entry.points.length));
    const step = count > 1 ? innerW / (count - 1) : innerW;

    const xFor = (index) => pad.left + index * step;
    const yFor = (value) => pad.top + innerH - ((Number(value) - yMin) / (yMax - yMin)) * innerH;

    let grid = '';
    const gridLines = 4;
    for (let i = 0; i <= gridLines; i += 1) {
      const value = yMin + ((yMax - yMin) / gridLines) * i;
      const y = yFor(value);
      grid += `<line class="grid" x1="${pad.left}" y1="${y.toFixed(1)}" x2="${width - pad.right}" y2="${y.toFixed(1)}"></line>`;
      grid += `<text class="axis" x="${pad.left - 6}" y="${(y + 3).toFixed(1)}" text-anchor="end">${DL.fmtPct(value, 0)}</text>`;
    }

    const baseline = cfg.baseline !== undefined
      ? `<line class="baseline" x1="${pad.left}" y1="${yFor(cfg.baseline).toFixed(1)}" x2="${width - pad.right}" y2="${yFor(cfg.baseline).toFixed(1)}"></line>`
      : '';

    let xLabels = '';
    const labels = cfg.labels || [];
    if (labels.length) {
      const every = Math.max(1, Math.ceil(labels.length / 6));
      labels.forEach((label, index) => {
        if (index % every !== 0 && index !== labels.length - 1) return;
        xLabels += `<text class="axis" x="${xFor(index).toFixed(1)}" y="${height - 8}" text-anchor="middle">${DL.esc(label)}</text>`;
      });
    }

    let paths = '';
    let dots = '';
    series.forEach((entry) => {
      const color = entry.color || 'var(--accent, #d4a24c)';
      let solid = '';
      let dashed = '';
      let started = false;
      let startedDashed = false;
      if (entry.dashedFrom !== undefined && entry.dashedFrom > 0) {
        const previous = entry.points[entry.dashedFrom - 1];
        if (previous && previous.y !== null && previous.y !== undefined && Number.isFinite(Number(previous.y))) {
          dashed += `M ${xFor(entry.dashedFrom - 1).toFixed(1)} ${yFor(previous.y).toFixed(1)} `;
          startedDashed = true;
        }
      }
      entry.points.forEach((point, index) => {
        const value = point.y;
        if (value === null || value === undefined || !Number.isFinite(Number(value))) {
          started = false;
          startedDashed = false;
          return;
        }
        const x = xFor(index);
        const y = yFor(value);
        const isDashed = entry.dashedFrom !== undefined && index >= entry.dashedFrom;
        if (isDashed) {
          dashed += `${startedDashed ? 'L' : 'M'} ${x.toFixed(1)} ${y.toFixed(1)} `;
          startedDashed = true;
          started = false;
        } else {
          solid += `${started ? 'L' : 'M'} ${x.toFixed(1)} ${y.toFixed(1)} `;
          started = true;
        }
        dots += `<circle class="dot" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="2.6" fill="${color}"><title>${DL.esc(point.label || `${entry.label || ''}: ${DL.fmtPct(value)}`)}</title></circle>`;
      });
      paths += `<path class="series" d="${solid}" stroke="${color}"></path>`;
      if (dashed) paths += `<path class="series is-dashed" d="${dashed}" stroke="${color}"></path>`;
    });

    return `<svg class="dl-chart" viewBox="0 0 ${width} ${height}" role="img" aria-label="${DL.esc(cfg.ariaLabel || 'Gráfico de evolución')}">
      ${grid}${baseline}${xLabels}${paths}${dots}
    </svg>`;
  };

  DL.scatter = function (config) {
    const cfg = config || {};
    const width = cfg.width || 760;
    const height = cfg.height || 420;
    const pad = { left: 42, right: 18, top: 20, bottom: 34 };
    const points = (cfg.points || []).filter((point) => Number.isFinite(Number(point.x)) && Number.isFinite(Number(point.y)));
    if (!points.length) return '';

    const xMin = cfg.xMin === undefined ? 0 : cfg.xMin;
    const xMax = cfg.xMax === undefined ? 100 : cfg.xMax;
    const yValues = points.map((point) => Number(point.y));
    let yMin = cfg.yMin === undefined ? Math.min(...yValues) : cfg.yMin;
    let yMax = cfg.yMax === undefined ? Math.max(...yValues) : cfg.yMax;
    if (yMin === yMax) {
      yMin -= 1;
      yMax += 1;
    }
    const padding = (yMax - yMin) * 0.15;
    if (cfg.yMin === undefined) yMin -= padding;
    if (cfg.yMax === undefined) yMax += padding;

    const innerW = width - pad.left - pad.right;
    const innerH = height - pad.top - pad.bottom;
    const xFor = (value) => pad.left + ((Number(value) - xMin) / (xMax - xMin)) * innerW;
    const yFor = (value) => pad.top + innerH - ((Number(value) - yMin) / (yMax - yMin)) * innerH;

    let grid = '';
    for (let i = 0; i <= 4; i += 1) {
      const value = yMin + ((yMax - yMin) / 4) * i;
      const y = yFor(value);
      grid += `<line class="grid" x1="${pad.left}" y1="${y.toFixed(1)}" x2="${width - pad.right}" y2="${y.toFixed(1)}"></line>`;
      grid += `<text class="axis" x="${pad.left - 6}" y="${(y + 3).toFixed(1)}" text-anchor="end">${DL.fmtPct(value, 0)}</text>`;
    }
    for (let i = 0; i <= 4; i += 1) {
      const value = xMin + ((xMax - xMin) / 4) * i;
      const x = xFor(value);
      grid += `<line class="grid" x1="${x.toFixed(1)}" y1="${pad.top}" x2="${x.toFixed(1)}" y2="${height - pad.bottom}"></line>`;
      grid += `<text class="axis" x="${x.toFixed(1)}" y="${height - 12}" text-anchor="middle">${DL.fmtPct(value, 0)}</text>`;
    }

    const xLine = cfg.xLine === undefined ? (xMin + xMax) / 2 : cfg.xLine;
    const yLine = cfg.yLine === undefined ? 50 : cfg.yLine;
    const quadLines = `
      <line class="quadrant-line" x1="${xFor(xLine).toFixed(1)}" y1="${pad.top}" x2="${xFor(xLine).toFixed(1)}" y2="${height - pad.bottom}"></line>
      <line class="quadrant-line" x1="${pad.left}" y1="${yFor(yLine).toFixed(1)}" x2="${width - pad.right}" y2="${yFor(yLine).toFixed(1)}"></line>
      <text class="quadrant-label" x="${pad.left + 8}" y="${pad.top + 13}">INFRAVALORADO</text>
      <text class="quadrant-label" x="${width - pad.right - 8}" y="${pad.top + 13}" text-anchor="end">META</text>
      <text class="quadrant-label" x="${pad.left + 8}" y="${height - pad.bottom - 8}">NICHO</text>
      <text class="quadrant-label" x="${width - pad.right - 8}" y="${height - pad.bottom - 8}" text-anchor="end">TRAMPA</text>
    `;

    const defs = [];
    const marks = points.map((point, index) => {
      const x = xFor(point.x);
      const y = yFor(point.y);
      const isTrap = Number(point.x) >= xLine && Number(point.y) < yLine;
      const isUnder = Number(point.x) < xLine && Number(point.y) >= yLine;
      const color = isTrap ? '#ef4444' : isUnder ? '#22c55e' : 'var(--accent, #d4a24c)';
      const title = `<title>${DL.esc(point.label || '')}: presencia ${DL.fmtPct(point.x)}, winrate ${DL.fmtPct(point.y)}</title>`;
      // El nombre accesible del enlace sale del <title> del punto (incluye presencia y winrate),
      // así no se pisa el texto visible con un aria-label más corto.
      const wrap = (content) => point.href
        ? `<a href="${DL.esc(point.href)}">${content}</a>`
        : content;

      if (point.image) {
        const clipId = `dl-scatter-clip-${index}`;
        defs.push(`<clipPath id="${clipId}"><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="9"></circle></clipPath>`);
        return wrap(`<g class="dl-scatter-point">
          ${title}
          <image href="${DL.esc(point.image)}" x="${(x - 9).toFixed(1)}" y="${(y - 9).toFixed(1)}" width="18" height="18" preserveAspectRatio="xMidYMid slice" clip-path="url(#${clipId})"></image>
          <circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="9" fill="none" stroke="${color}" stroke-width="2"></circle>
        </g>`);
      }
      return wrap(`<g>${title}<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4" fill="${color}"></circle></g>`);
    }).join('');

    // role="group" (no "img"): los puntos con enlace son interactivos y deben seguir siendo enfocables.
    return `<svg class="dl-chart" viewBox="0 0 ${width} ${height}" role="group" aria-label="${DL.esc(cfg.ariaLabel || 'Mapa de dispersión')}">
      <defs>${defs.join('')}</defs>
      ${grid}${quadLines}${marks}
      <text class="axis" x="${pad.left}" y="${height - 1}" text-anchor="start">${DL.esc(cfg.xLabel || 'Presencia')}</text>
      <text class="axis" x="${pad.left - 6}" y="${pad.top - 6}" text-anchor="end">${DL.esc(cfg.yLabel || 'Winrate')}</text>
    </svg>`;
  };

  DL.renderSubnav = function (active) {
    const host = document.getElementById('dl-lab-nav');
    if (!host) return;
    const links = [
      { id: 'ranking', href: 'deadlock.html', label: 'Ranking', icon: 'trophy' },
      { id: 'meta', href: 'deadlockMeta.html', label: 'Meta', icon: 'activity' },
      { id: 'compendium', href: 'deadlockHeroes.html', label: 'Compendio', icon: 'book-open' }
    ];
    host.innerHTML = `<nav class="dl-lab-nav" aria-label="Deadlock Lab">
      <div class="dl-lab-nav-inner">
        ${links.map((link) => `
          <a href="${link.href}" class="dl-lab-link" ${link.id === active ? 'aria-current="page"' : ''}>
            <i data-lucide="${link.icon}" class="w-3.5 h-3.5" aria-hidden="true"></i>
            ${link.label}
          </a>
        `).join('')}
      </div>
    </nav>`;
    if (window.lucide) window.lucide.createIcons();
  };

  DL.bindPeriodTabs = function (container, onChange, initial) {
    if (!container) return;
    const buttons = Array.from(container.querySelectorAll('[data-period]'));
    if (!buttons.length) return;
    const setActive = (period) => {
      buttons.forEach((button) => {
        const isActive = button.getAttribute('data-period') === period;
        button.classList.toggle('active', isActive);
        button.setAttribute('aria-pressed', String(isActive));
      });
    };
    setActive(initial || buttons[0].getAttribute('data-period'));
    buttons.forEach((button) => {
      button.addEventListener('click', () => {
        const period = button.getAttribute('data-period');
        setActive(period);
        if (typeof onChange === 'function') onChange(period);
      });
    });
  };

  DL.sortRows = function (rows, key, direction) {
    const dir = direction === 'asc' ? 1 : -1;
    return rows.slice().sort((a, b) => {
      const valueA = typeof key === 'function' ? key(a) : a[key];
      const valueB = typeof key === 'function' ? key(b) : b[key];
      if (valueA === null || valueA === undefined) return 1;
      if (valueB === null || valueB === undefined) return -1;
      if (typeof valueA === 'number' && typeof valueB === 'number') return (valueA - valueB) * dir;
      return String(valueA).localeCompare(String(valueB), 'es') * dir;
    });
  };

  DL.loadScriptOnce = function (src) {
    return new Promise((resolve, reject) => {
      const existing = document.querySelector(`script[data-dl-src="${src}"]`);
      if (existing) {
        if (existing.getAttribute('data-dl-loaded') === 'true') resolve();
        else {
          existing.addEventListener('load', () => resolve(), { once: true });
          existing.addEventListener('error', () => reject(new Error(`No se pudo cargar ${src}`)), { once: true });
        }
        return;
      }
      const script = document.createElement('script');
      script.src = src;
      script.async = true;
      script.setAttribute('data-dl-src', src);
      script.addEventListener('load', () => {
        script.setAttribute('data-dl-loaded', 'true');
        resolve();
      }, { once: true });
      script.addEventListener('error', () => reject(new Error(`No se pudo cargar ${src}`)), { once: true });
      document.body.appendChild(script);
    });
  };

  DL.tierBadge = function (tier) {
    if (!tier) return '';
    const key = String(tier).toUpperCase();
    return `<span class="dl-tier dl-tier-${DL.esc(key)}">${DL.esc(key)}</span>`;
  };

  window.DL = DL;
})();
