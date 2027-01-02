/* Helpers compartidos del laboratorio de meta (Valorant y LoL).
   Capa específica del laboratorio (Día 5): subnav Valorant/LoL, estados de
   snapshot, confianza por muestra, estados vacíos y etiquetas editoriales.

   Requiere data/deadlockUI.js (DL) cargado antes: reutiliza DL.esc y los
   formateadores (DL.fmtPct, DL.fmtNum, DL.fmtDate) sin duplicarlos.
   No escribe en el DOM salvo ML.renderSubnav. */
(function () {
  'use strict';

  const ML = {};
  const DIA_MS = 86400000;
  const MAX_DIAS_SNAPSHOT = 14;

  // Umbrales por juego (partidas del agente / del campeón en el rol).
  // Provisional: se recalibran con la muestra real el Día 6 (Valorant) y el Día 20 (LoL).
  ML.UMBRALES = {
    valorant: { minimo: 20, media: 100, ladoMinRondas: 30 },
    lol: { minimo: 10, media: 50 }
  };

  ML.MAX_DIAS_SNAPSHOT = MAX_DIAS_SNAPSHOT;

  // Mapeo de tags oficiales de Data Dragon a etiqueta legible (Día 22).
  ML.ARQUETIPOS = {
    Fighter: 'Luchador',
    Tank: 'Tanque',
    Mage: 'Mago',
    Marksman: 'Tirador',
    Assassin: 'Asesino',
    Support: 'Soporte'
  };

  // Etiqueta visible del tipo de dato; nunca «winrate oficial».
  ML.ETIQUETAS_DATO = {
    'muestra-propia': 'Muestra propia',
    esports: 'Esports'
  };

  function esc(value) {
    if (window.DL && typeof window.DL.esc === 'function') return window.DL.esc(value);
    return String(value === undefined || value === null ? '' : value).replace(/[&<>"']/g, (char) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }[char]));
  }

  ML.etiquetaDato = function (tipo) {
    return ML.ETIQUETAS_DATO[tipo] || '';
  };

  ML.arquetipo = function (tag) {
    return ML.ARQUETIPOS[tag] || tag || '';
  };

  // ---------- Confianza por muestra ----------

  ML.confianza = function (juego, n) {
    const cfg = ML.UMBRALES[juego] || ML.UMBRALES.valorant;
    const valor = Number(n);
    if (n === null || n === undefined || !Number.isFinite(valor) || valor <= 0) {
      return { nivel: 'sin-datos', etiqueta: 'Sin datos', clase: 'ml-badge--sin-datos' };
    }
    if (valor < cfg.minimo) {
      return { nivel: 'indicio', etiqueta: 'Indicio', clase: 'ml-badge--indicio' };
    }
    if (valor < cfg.media) {
      return { nivel: 'media', etiqueta: 'Muestra media', clase: 'ml-badge--media' };
    }
    return { nivel: 'solida', etiqueta: 'Muestra sólida', clase: 'ml-badge--solida' };
  };

  // Devuelve '' cuando no hay muestra (n = 0/null): la celda se pinta con «—».
  ML.badgeConfianza = function (juego, n) {
    const confianza = ML.confianza(juego, n);
    if (confianza.nivel === 'sin-datos') return '';
    const unidad = juego === 'lol' ? 'partidas en el rol' : 'partidas';
    const titulo = `Muestra: ${window.DL.fmtNum(n)} ${unidad}`;
    return `<span class="ml-badge ${confianza.clase}" title="${esc(titulo)}">${esc(confianza.etiqueta)}</span>`;
  };

  // true si hay algo de muestra pero no llega al mínimo para entrar en un ranking.
  ML.esMuestraInsuficiente = function (juego, n) {
    const cfg = ML.UMBRALES[juego] || ML.UMBRALES.valorant;
    const valor = Number(n);
    return Number.isFinite(valor) && valor > 0 && valor < cfg.minimo;
  };

  // ---------- Estados del snapshot ----------

  ML.diasDesde = function (iso, now) {
    const t = Date.parse(iso);
    if (Number.isNaN(t)) return null;
    const base = now === undefined || now === null ? Date.now() : new Date(now).getTime();
    if (Number.isNaN(base)) return null;
    return Math.max(0, Math.floor((base - t) / DIA_MS));
  };

  // estado: 'ok' | 'viejo' | 'sin-snapshot' | 'invalido'
  ML.estadoSnapshot = function (data, now) {
    if (!data || !data.meta) {
      return { estado: 'sin-snapshot', dias: null, viejo: false, aviso: '' };
    }
    const dias = ML.diasDesde(data.meta.generadoEn, now);
    if (dias === null) {
      return {
        estado: 'invalido',
        dias: null,
        viejo: false,
        aviso: 'El snapshot no tiene una fecha de generación válida.'
      };
    }
    if (dias > MAX_DIAS_SNAPSHOT) {
      return {
        estado: 'viejo',
        dias,
        viejo: true,
        aviso: `Snapshot desactualizado: ${dias} días.`
      };
    }
    return { estado: 'ok', dias, viejo: false, aviso: '' };
  };

  // HTML del aviso visible; '' si el snapshot es reciente o no hay snapshot.
  ML.avisoSnapshot = function (data, now) {
    const estado = ML.estadoSnapshot(data, now);
    if (estado.estado === 'sin-snapshot' || estado.estado === 'ok') return '';
    if (estado.estado === 'invalido') {
      return '<div class="ml-aviso" role="status"><strong>Fecha del snapshot no válida.</strong> No se puede comprobar la antigüedad de los datos.</div>';
    }
    const fecha = window.DL.fmtDate(data.meta.generadoEn);
    const textoDias = estado.dias === 1 ? '1 día' : `${estado.dias} días`;
    return `<div class="ml-aviso ml-aviso--viejo" role="status"><strong>Snapshot de hace ${textoDias}.</strong> Se generó el ${esc(fecha)}; puede no reflejar el parche actual.</div>`;
  };

  // Bloque vacío estándar: por defecto «Sin datos verificados».
  ML.estadoVacio = function (titulo, detalle) {
    const cabecera = titulo || 'Sin datos verificados';
    const cuerpo = detalle
      ? `<p class="ml-empty-text">${esc(detalle)}</p>`
      : '';
    return `<div class="dl-empty ml-empty">
      <p class="ml-empty-title">${esc(cabecera)}</p>
      ${cuerpo}
    </div>`;
  };

  ML.badgeEditorial = function (texto) {
    return `<span class="ml-badge ml-badge--editorial">${esc(texto || 'Editorial · no es una estadística')}</span>`;
  };

  // Lista <dl> para el bloque de resumen del snapshot.
  // pares: [{ etiqueta, valor, url? }]. Valor ausente -> «—».
  ML.listaMeta = function (pares) {
    const filas = (pares || []).filter(Boolean).map((par) => {
      const vacio = par.valor === null || par.valor === undefined || par.valor === '';
      const valor = vacio ? '—' : par.valor;
      const contenido = !vacio && par.url
        ? `<a href="${esc(par.url)}" target="_blank" rel="noopener noreferrer">${esc(valor)}</a>`
        : esc(valor);
      return `<div><dt>${esc(par.etiqueta)}</dt><dd>${contenido}</dd></div>`;
    }).join('');
    if (!filas) return '';
    return `<dl class="ml-meta-list">${filas}</dl>`;
  };

  // ---------- Subnav Valorant / LoL ----------

  ML.SUBNAV = {
    valorant: {
      etiqueta: 'Valorant Lab',
      enlaces: [
        { id: 'ranking', href: 'valorant.html', texto: 'Ranking', icono: 'trophy' },
        { id: 'meta', href: 'valorantMeta.html', texto: 'Meta', icono: 'activity' },
        { id: 'mapas', href: 'valorantMapas.html', texto: 'Mapas', icono: 'map' },
        { id: 'randomizer', href: 'valorantRandomizer.html', texto: 'Randomizer', icono: 'shuffle' }
      ]
    },
    lol: {
      etiqueta: 'LoL Lab',
      enlaces: [
        { id: 'ranking', href: 'lol.html', texto: 'Ranking', icono: 'trophy' },
        { id: 'meta', href: 'lolMeta.html', texto: 'Meta', icono: 'activity' },
        { id: 'randomizer', href: 'lolRandomizer.html', texto: 'Randomizer', icono: 'shuffle' }
      ]
    }
  };

  // prefijo: solo para páginas de prueba fuera de la raíz (p. ej. '../').
  ML.subnavHtml = function (juego, activa, prefijo) {
    const cfg = ML.SUBNAV[juego];
    if (!cfg) return '';
    const base = prefijo || '';
    const enlaces = cfg.enlaces.map((enlace) => {
      const actual = enlace.id === activa ? ' aria-current="page"' : '';
      const icono = `<i data-lucide="${esc(enlace.icono)}" aria-hidden="true"></i>`;
      return `<a href="${esc(base + enlace.href)}" class="dl-lab-link ml-lab-link"${actual}>${icono}${esc(enlace.texto)}</a>`;
    }).join('');
    return `<nav class="dl-lab-nav ml-lab-nav" aria-label="${esc(cfg.etiqueta)}">` +
      `<div class="dl-lab-nav-inner">${enlaces}</div></nav>`;
  };

  ML.renderSubnav = function (juego, activa, prefijo) {
    const host = document.getElementById('ml-lab-nav');
    if (!host) return;
    host.innerHTML = ML.subnavHtml(juego, activa, prefijo);
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }
  };

  window.ML = ML;
})();
