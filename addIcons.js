#!/usr/bin/env node
/**
 * addIcons.js — inserta favicon, iconos y theme-color en el <head> de las páginas.
 *
 * - Inserta el bloque justo antes de </head>.
 * - Es idempotente: si el bloque ya está (marcador <!-- icons: inicio -->), no toca nada.
 * - Respeta los saltos de línea de cada archivo (LF o CRLF).
 *
 * Uso:  node addIcons.js
 */

'use strict';

const fs = require('fs');
const path = require('path');

const ROOT = __dirname;
const MARKER_START = '<!-- icons: inicio -->';
const MARKER_END = '<!-- icons: fin -->';
const THEME_COLOR = '#0b0d12';

function buildBlock(eol) {
  return [
    `  ${MARKER_START}`,
    '  <link rel="icon" href="assets/favicon.ico" sizes="any">',
    '  <link rel="icon" type="image/png" href="assets/favicon-32.png" sizes="32x32">',
    '  <link rel="apple-touch-icon" href="assets/apple-touch-icon.png">',
    `  <meta name="theme-color" content="${THEME_COLOR}">`,
    `  ${MARKER_END}`,
  ].join(eol);
}

function addIcons(html) {
  if (html.includes(MARKER_START)) {
    return { html, status: 'skip' };
  }

  const headClose = '</head>';
  const headIndex = html.lastIndexOf(headClose);
  if (headIndex === -1) {
    return { html, status: 'error' };
  }

  const eol = html.includes('\r\n') ? '\r\n' : '\n';
  const lineStart = html.lastIndexOf('\n', headIndex) + 1;
  const before = html.slice(0, lineStart);
  const separator = before.endsWith('\n') ? '' : eol;
  const updated =
    before + separator + buildBlock(eol) + eol + html.slice(lineStart);

  return { html: updated, status: 'inserted' };
}

function main() {
  const files = fs
    .readdirSync(ROOT, { withFileTypes: true })
    .filter((entry) => entry.isFile() && /\.html$/i.test(entry.name))
    .map((entry) => entry.name)
    .sort();

  const counts = { inserted: 0, skip: 0, error: 0 };

  for (const file of files) {
    const fullPath = path.join(ROOT, file);
    const original = fs.readFileSync(fullPath, 'utf8');
    const { html, status } = addIcons(original);

    if (status === 'error') {
      console.log(`  ${file}: no se encontró </head>, sin cambios`);
      counts.error += 1;
      continue;
    }

    if (status === 'inserted' && html !== original) {
      fs.writeFileSync(fullPath, html, 'utf8');
    }

    counts[status] += 1;
  }

  console.log(
    `Iconos · ${files.length} páginas · ` +
      `${counts.inserted} insertados · ${counts.skip} ya los tenían · ` +
      `${counts.error} errores`
  );

  process.exitCode = counts.error > 0 ? 1 : 0;
}

main();
