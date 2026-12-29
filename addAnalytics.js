#!/usr/bin/env node
/**
 * addAnalytics.js — inserta el snippet de GoatCounter en las 11 páginas de juego.
 *
 * - Inserta el bloque justo antes de </body>.
 * - Es idempotente: si el bloque ya está (marcador <!-- analytics: inicio -->), no toca nada.
 * - Respeta los saltos de línea de cada archivo (LF o CRLF).
 * - No toca las 4 páginas restantes (404 y legales): la analítica va solo en las 11.
 * - Incluye un listener delegado para contar clics salientes como eventos `ext-<dominio>`
 *   (los enlaces externos de los rankings se pintan por JS y count.js no los enlaza solo).
 *
 * Uso:  node addAnalytics.js
 */

'use strict';

const fs = require('fs');
const path = require('path');

const ROOT = __dirname;
const PAGES = [
  'index.html',
  'lol.html',
  'valorant.html',
  'deadlockMeta.html',
  'deadlockHeroes.html',
  'cs2.html',
  'deadlock.html',
  'deadlockHero.html',
  'equiposLol.html',
  'equiposValorant.html',
  'valorantLineups.html',
];
const GOATCOUNTER = 'https://serxa8.goatcounter.com/count';
const MARKER_START = '<!-- analytics: inicio -->';
const MARKER_END = '<!-- analytics: fin -->';

function buildBlock(eol) {
  return [
    `  ${MARKER_START}`,
    `  <script data-goatcounter="${GOATCOUNTER}"`,
    '          async src="https://gc.zgo.at/count.js"></script>',
    '  <script>',
    '    // Clics salientes (GoatCounter Events): los enlaces externos se pintan por JS,',
    '    // así que se usa un listener delegado en vez de data-goatcounter-click.',
    "    document.addEventListener('click', function (e) {",
    "      var a = e.target && e.target.closest ? e.target.closest('a[href^=\"http\"]') : null;",
    "      if (!a || !window.goatcounter || typeof window.goatcounter.count !== 'function') return;",
    '      var url;',
    '      try { url = new URL(a.href, location.href); } catch (err) { return; }',
    '      if (url.hostname === location.hostname) return;',
    '      window.goatcounter.count({',
    '        event: true,',
    "        path: 'ext-' + url.hostname.replace(/^www\\./, ''),",
    "        title: (a.getAttribute('aria-label') || a.textContent || '').replace(/\\s+/g, ' ').trim().slice(0, 80)",
    '      });',
    '    }, true);',
    '  </script>',
    `  ${MARKER_END}`,
  ].join(eol);
}

function addAnalytics(html) {
  if (html.includes(MARKER_START)) {
    return { html, status: 'skip' };
  }

  const bodyClose = '</body>';
  const bodyIndex = html.lastIndexOf(bodyClose);
  if (bodyIndex === -1) {
    return { html, status: 'error' };
  }

  const eol = html.includes('\r\n') ? '\r\n' : '\n';
  const lineStart = html.lastIndexOf('\n', bodyIndex) + 1;
  const before = html.slice(0, lineStart);
  const separator = before.endsWith('\n') ? '' : eol;
  const updated =
    before + separator + buildBlock(eol) + eol + html.slice(lineStart);

  return { html: updated, status: 'inserted' };
}

function main() {
  const counts = { inserted: 0, skip: 0, error: 0 };

  for (const file of PAGES) {
    const fullPath = path.join(ROOT, file);
    if (!fs.existsSync(fullPath)) {
      console.log(`  ${file}: no existe, sin cambios`);
      counts.error += 1;
      continue;
    }

    const original = fs.readFileSync(fullPath, 'utf8');
    const { html, status } = addAnalytics(original);

    if (status === 'error') {
      console.log(`  ${file}: no se encontró </body>, sin cambios`);
      counts.error += 1;
      continue;
    }

    if (status === 'inserted' && html !== original) {
      fs.writeFileSync(fullPath, html, 'utf8');
    }

    counts[status] += 1;
  }

  console.log(
    `Analítica · ${PAGES.length} páginas · ` +
      `${counts.inserted} insertadas · ${counts.skip} ya la tenían · ` +
      `${counts.error} errores`
  );
  process.exitCode = counts.error > 0 ? 1 : 0;
}

main();
