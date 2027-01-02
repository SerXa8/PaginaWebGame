/* Prueba interna del Día 5: pinta los cuatro estados del snapshot con un
   fixture ficticio (sin cifras reales) y ejecuta comprobaciones automáticas.
   No se enlaza desde el sitio; la página lleva noindex. */
(function () {
  'use strict';

  const DIA_MS = 86400000;
  const hace = (dias) => new Date(Date.now() - dias * DIA_MS).toISOString();
  const AHORA_FIJO = Date.parse('2027-01-20T12:00:00Z');

  // ---------- Fixture ficticio (no son datos reales) ----------

  const metaDemo = {
    juego: 'valorant',
    generadoEn: hace(3),
    fuente: { nombre: 'Fuente de prueba', url: 'https://example.com/' },
    parche: 'demo-1',
    alcance: 'Prueba · sin datos reales',
    tipoDato: 'muestra-propia',
    muestra: { jugadores: 10, partidas: 25 },
    definicionMuestra: 'Fixture de prueba: ningún dato proviene de partidas reales.',
    licencia: 'Solo prueba',
    atribucion: 'Fixture de prueba; no son datos reales.'
  };

  const itemsDemo = [
    { slug: 'demo-a', nombre: 'Agente Demo A', rol: 'Duelista', n: 140, winrate: 52.5, pickrate: 10.0 },
    { slug: 'demo-b', nombre: 'Agente Demo B', rol: 'Iniciador', n: 45, winrate: 48.0, pickrate: 6.5 },
    { slug: 'demo-c', nombre: 'Agente Demo C', rol: 'Controlador', n: 4, winrate: 50.0, pickrate: 1.0 },
    { slug: 'demo-d', nombre: 'Agente Demo D', rol: 'Centinela', n: 0, winrate: null, pickrate: null }
  ];

  const snapshotNormal = { meta: metaDemo, items: itemsDemo };
  const snapshotViejo = { meta: Object.assign({}, metaDemo, { generadoEn: hace(20) }), items: itemsDemo };

  // ---------- Render ----------

  function filaDemo(item) {
    const badge = ML.badgeConfianza('valorant', item.n) || '—';
    return `<tr>
      <td>${DL.esc(item.nombre)}</td>
      <td class="num">${DL.fmtNum(item.n)}</td>
      <td class="num">${DL.fmtPct(item.winrate)}</td>
      <td class="num">${DL.fmtPct(item.pickrate)}</td>
      <td>${badge}</td>
    </tr>`;
  }

  function montar() {
    // 1. Subnav: Valorant en el host real (ML.renderSubnav) y LoL con subnavHtml.
    ML.renderSubnav('valorant', 'meta', '../');
    const hostLol = document.getElementById('demo-subnav-lol');
    if (hostLol) hostLol.innerHTML = ML.subnavHtml('lol', 'randomizer', '../');
    if (window.lucide && typeof window.lucide.createIcons === 'function') window.lucide.createIcons();

    // 2. Estados del snapshot.
    const grid = document.getElementById('demo-estados-grid');
    const estadoNormal = ML.estadoSnapshot(snapshotNormal);
    const resumen = ML.listaMeta([
      { etiqueta: 'Juego', valor: 'Valorant' },
      { etiqueta: 'Snapshot', valor: DL.fmtDate(snapshotNormal.meta.generadoEn) },
      { etiqueta: 'Fuente', valor: snapshotNormal.meta.fuente.nombre, url: snapshotNormal.meta.fuente.url },
      { etiqueta: 'Parche', valor: snapshotNormal.meta.parche },
      { etiqueta: 'Alcance', valor: snapshotNormal.meta.alcance },
      { etiqueta: 'Muestra', valor: `${DL.fmtNum(snapshotNormal.meta.muestra.partidas)} partidas · ${DL.fmtNum(snapshotNormal.meta.muestra.jugadores)} jugadores` }
    ]);

    const htmlNormal = `
      <h3>Snapshot normal (3 días)</h3>
      ${resumen}
      <div class="dl-scroll-x">
        <table class="demo-tabla">
          <thead><tr><th>Agente</th><th>n</th><th>Winrate</th><th>Pickrate</th><th>Confianza</th></tr></thead>
          <tbody>${itemsDemo.map(filaDemo).join('')}</tbody>
        </table>
      </div>
      <p class="demo-nota">Estado: ${DL.esc(estadoNormal.estado)} · aviso: ${ML.avisoSnapshot(snapshotNormal) || 'ninguno'}. Datos ficticios.</p>`;

    const htmlSin = `
      <h3>Sin snapshot</h3>
      ${ML.estadoVacio('Sin datos verificados', 'Todavía no hay snapshot: ejecuta node updateValorantMeta.js para generar data/valorantMetaData.js.')}`;

    const itemInsuficiente = itemsDemo[2];
    const htmlInsuficiente = `
      <h3>Muestra insuficiente (n = ${DL.fmtNum(itemInsuficiente.n)})</h3>
      <div class="demo-fila">
        <strong>${DL.esc(itemInsuficiente.nombre)}</strong>
        <span class="num">Winrate ${DL.fmtPct(itemInsuficiente.winrate)}</span>
        <span class="num">n = ${DL.fmtNum(itemInsuficiente.n)}</span>
        ${ML.badgeConfianza('valorant', itemInsuficiente.n)}
      </div>
      <p class="demo-nota"><strong>Muestra insuficiente:</strong> con 1–19 partidas el dato se muestra con etiqueta «Indicio», pero va al bloque «Muestra insuficiente» y no entra en el ranking de tiers (umbral provisional: 20).</p>`;

    const avisoViejo = ML.avisoSnapshot(snapshotViejo);
    const htmlViejo = `
      <h3>Snapshot con más de 14 días (20 días)</h3>
      ${avisoViejo}
      <p class="demo-nota">El snapshot se sigue mostrando, con el aviso visible encima. Datos ficticios.</p>`;

    if (grid) {
      const paneles = [
        `<div class="demo-panel demo-panel--ancho">${htmlNormal}</div>`,
        `<div class="demo-panel">${htmlSin}</div>`,
        `<div class="demo-panel">${htmlInsuficiente}</div>`,
        `<div class="demo-panel">${htmlViejo}</div>`
      ];
      grid.innerHTML = paneles.join('');
    }

    // 3. Confianza por muestra.
    const gridConfianza = document.getElementById('demo-confianza-grid');
    const filaBadge = (juego, n) => {
      const badge = ML.badgeConfianza(juego, n) || '— <span class="demo-nota">(sin badge)</span>';
      const etiqueta = n === null ? 'null' : DL.fmtNum(n);
      return `<div class="demo-fila"><span class="demo-code">n = ${etiqueta}</span>${badge}</div>`;
    };
    if (gridConfianza) {
      gridConfianza.innerHTML = `
        <div class="demo-panel">
          <h3>Valorant (20 / 100)</h3>
          ${[4, 20, 99, 100, 0, null].map((n) => filaBadge('valorant', n)).join('')}
        </div>
        <div class="demo-panel tema-lol">
          <h3>LoL (10 / 50)</h3>
          ${[9, 10, 49, 50, 0, null].map((n) => filaBadge('lol', n)).join('')}
          <div class="demo-fila">${ML.badgeEditorial()}</div>
          <p class="demo-nota">Tipo de dato: «${ML.etiquetaDato('muestra-propia')}» / «${ML.etiquetaDato('esports')}». Arquetipo: Fighter → ${ML.arquetipo('Fighter')}.</p>
        </div>`;
    }

    // ---------- 4. Comprobaciones ----------

    const hostVal = document.getElementById('ml-lab-nav');
    const enlacesVal = hostVal ? Array.from(hostVal.querySelectorAll('a')) : [];
    const activoVal = hostVal ? hostVal.querySelector('a[aria-current="page"]') : null;
    const navVal = hostVal ? hostVal.querySelector('nav') : null;
    const enlacesLol = hostLol ? Array.from(hostLol.querySelectorAll('a')) : [];
    const activoLol = hostLol ? hostLol.querySelector('a[aria-current="page"]') : null;
    const navLol = hostLol ? hostLol.querySelector('nav') : null;

    const estadoViejo = ML.estadoSnapshot(snapshotViejo);
    const panelSin = grid ? grid.querySelectorAll('.demo-panel')[1] : null;

    const pruebas = [
      ['normal: estadoSnapshot → ok, sin aviso',
        estadoNormal.estado === 'ok' && estadoNormal.viejo === false && ML.avisoSnapshot(snapshotNormal) === ''],
      ['sin snapshot: estadoSnapshot(undefined) → sin-snapshot y estado vacío con «Sin datos verificados»',
        ML.estadoSnapshot(undefined).estado === 'sin-snapshot' &&
        !!panelSin && panelSin.textContent.includes('Sin datos verificados')],
      ['muestra insuficiente: n = 4 → Indicio y esMuestraInsuficiente true',
        ML.confianza('valorant', 4).nivel === 'indicio' &&
        ML.esMuestraInsuficiente('valorant', 4) === true &&
        ML.badgeConfianza('valorant', 4).includes('Indicio')],
      ['umbrales Valorant: 19 insuficiente; 20 y 99 muestra media; 100 sólida',
        ML.esMuestraInsuficiente('valorant', 19) === true &&
        ML.confianza('valorant', 20).nivel === 'media' &&
        ML.confianza('valorant', 99).nivel === 'media' &&
        ML.confianza('valorant', 100).nivel === 'solida' &&
        ML.esMuestraInsuficiente('valorant', 20) === false],
      ['umbrales LoL: 9 insuficiente; 10 y 49 muestra media; 50 sólida',
        ML.esMuestraInsuficiente('lol', 9) === true &&
        ML.confianza('lol', 10).nivel === 'media' &&
        ML.confianza('lol', 49).nivel === 'media' &&
        ML.confianza('lol', 50).nivel === 'solida' &&
        ML.esMuestraInsuficiente('lol', 50) === false],
      ['sin muestra: n = 0 y null → sin-datos, no es insuficiente y badge vacío',
        ML.confianza('valorant', 0).nivel === 'sin-datos' &&
        ML.confianza('lol', null).nivel === 'sin-datos' &&
        ML.esMuestraInsuficiente('valorant', 0) === false &&
        ML.badgeConfianza('lol', null) === ''],
      ['viejo: 20 días → estado viejo, dias 20 y aviso visible',
        estadoViejo.estado === 'viejo' && estadoViejo.dias === 20 && estadoViejo.viejo === true &&
        avisoViejo.includes('Snapshot de hace 20 días') && avisoViejo.includes('ml-aviso')],
      ['límite de 14 días: 14 → ok; 15 → viejo',
        ML.diasDesde('2027-01-06T12:00:00Z', AHORA_FIJO) === 14 &&
        ML.estadoSnapshot({ meta: { generadoEn: '2027-01-06T12:00:00Z' } }, AHORA_FIJO).estado === 'ok' &&
        ML.estadoSnapshot({ meta: { generadoEn: '2027-01-05T11:59:59Z' } }, AHORA_FIJO).estado === 'viejo'],
      ['fecha inválida → invalido con aviso (no se confunde con ok)',
        ML.estadoSnapshot({ meta: { generadoEn: 'no-es-fecha' } }, AHORA_FIJO).estado === 'invalido' &&
        ML.avisoSnapshot({ meta: { generadoEn: 'no-es-fecha' } }, AHORA_FIJO).includes('no válida')],
      ['celda sin dato → «—» con los formateadores de DL',
        DL.fmtPct(null) === '—' && DL.fmtNum(undefined) === '—'],
      ['subnav Valorant: 4 enlaces, aria-label y solo Meta activa (aria-current)',
        enlacesVal.length === 4 &&
        enlacesVal.map((a) => a.textContent.trim()).join('|') === 'Ranking|Meta|Mapas|Randomizer' &&
        !!activoVal && activoVal.textContent.trim() === 'Meta' &&
        !!navVal && navVal.getAttribute('aria-label') === 'Valorant Lab' &&
        hostVal.querySelectorAll('[aria-current="page"]').length === 1,
        hostVal ? hostVal.querySelector('a[href$="valorantMeta.html"]') !== null : false],
      ['subnav LoL: 3 enlaces, aria-label y solo Randomizer activa',
        enlacesLol.length === 3 &&
        enlacesLol.map((a) => a.textContent.trim()).join('|') === 'Ranking|Meta|Randomizer' &&
        !!activoLol && activoLol.textContent.trim() === 'Randomizer' &&
        !!navLol && navLol.getAttribute('aria-label') === 'LoL Lab' &&
        hostLol.querySelectorAll('[aria-current="page"]').length === 1,
        hostLol ? hostLol.querySelector('a[href$="lolRandomizer.html"]') !== null : false],
      ['editorial y tipo de dato: «Editorial», «Muestra propia», «Esports»',
        ML.badgeEditorial().includes('Editorial') &&
        ML.etiquetaDato('muestra-propia') === 'Muestra propia' &&
        ML.etiquetaDato('esports') === 'Esports' &&
        ML.arquetipo('Fighter') === 'Luchador'],
      ['listaMeta: fuente enlazada y valor ausente → «—»',
        resumen.includes('https://example.com/') && resumen.includes('ml-meta-list') &&
        ML.listaMeta([{ etiqueta: 'Vacío', valor: null }]).includes('—')]
    ];

    // La comprobación 11 y 12 llevan un segundo argumento opcional (href).
    const resultados = pruebas.map((prueba) => {
      const nombre = prueba[0];
      const ok = prueba.slice(1).every(Boolean);
      return { nombre, ok };
    });

    const lista = document.getElementById('demo-pruebas');
    const resumenEl = document.getElementById('demo-resumen');
    const okCount = resultados.filter((r) => r.ok).length;
    if (lista) {
      lista.innerHTML = resultados
        .map((r) => `<li class="${r.ok ? 'ok' : 'fallo'}">${r.ok ? 'OK' : 'FALLO'} · ${DL.esc(r.nombre)}</li>`)
        .join('');
    }
    if (resumenEl) {
      const todoOk = okCount === resultados.length;
      resumenEl.textContent = `${okCount}/${resultados.length} comprobaciones OK`;
      resumenEl.className = `demo-resumen ${todoOk ? 'ok' : 'fallo'}`;
    }
    document.documentElement.setAttribute('data-pruebas', okCount === resultados.length ? 'ok' : 'fallo');
  }

  document.addEventListener('DOMContentLoaded', montar);
})();
