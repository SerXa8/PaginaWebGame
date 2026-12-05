#!/usr/bin/env node
/**
 * addLegalLinks.js — inserta los 3 enlaces legales en el footer de las 13 páginas.
 *
 * - Si la página ya tiene footer, añade dentro una nav con Aviso legal, Privacidad y Cookies.
 * - Si no tiene footer, crea uno con el estilo del sitio y lo inserta antes de </body>.
 * - Es idempotente: si la nav ya está (marcador <!-- legal-links: inicio -->), no toca nada.
 * - Respeta los saltos de línea de cada archivo (LF o CRLF).
 *
 * Uso:  node addLegalLinks.js
 */

'use strict';

const fs = require('fs');
const path = require('path');

const ROOT = __dirname;
const MARKER_START = '<!-- legal-links: inicio -->';
const MARKER_END = '<!-- legal-links: fin -->';
const LEGAL_LINKS = [
  { href: 'aviso-legal.html', label: 'Aviso legal' },
  { href: 'privacidad.html', label: 'Privacidad' },
  { href: 'cookies.html', label: 'Cookies' },
];

function buildNav(eol) {
  const links = LEGAL_LINKS.map(
    (item) =>
      `      <a href="${item.href}" class="hover:text-yellow-400 transition-colors">${item.label}</a>`
  ).join(eol);

  return [
    `    ${MARKER_START}`,
    '    <nav aria-label="Enlaces legales" class="mt-2 flex flex-wrap items-center justify-center gap-x-4 gap-y-1">',
    links,
    '    </nav>',
    `    ${MARKER_END}`,
  ].join(eol);
}

function buildFooter(html, eol) {
  const border = /\.border-custom\s*\{/.test(html) ? 'border-custom' : 'border-slate-800';

  return [
    `  <footer class="border-t ${border} py-6 text-center text-xs text-slate-500 mt-10">`,
    '    <p>SoloQ Challenge Multijuego &copy; 2026 - Proyecto de entretenimiento</p>',
    buildNav(eol),
    '  </footer>',
  ].join(eol);
}

function addLegalLinks(html) {
  if (html.includes(MARKER_START)) {
    return { html, status: 'skip' };
  }

  const eol = html.includes('\r\n') ? '\r\n' : '\n';
  const nav = buildNav(eol);
  const footerClose = '</footer>';

  if (html.includes(footerClose)) {
    const index = html.lastIndexOf(footerClose);
    const lineStart = html.lastIndexOf('\n', index) + 1;
    const updated =
      html.slice(0, lineStart) + nav + eol + html.slice(lineStart);
    return { html: updated, status: 'footer' };
  }

  const bodyClose = '</body>';
  const bodyIndex = html.lastIndexOf(bodyClose);
  if (bodyIndex === -1) {
    return { html, status: 'error' };
  }

  const footer = buildFooter(html, eol);
  const before = html.slice(0, bodyIndex);
  const separator = before.endsWith('\n') ? '' : eol;
  const updated = before + separator + footer + eol + html.slice(bodyIndex);

  return { html: updated, status: 'created' };
}

function main() {
  const files = fs
    .readdirSync(ROOT, { withFileTypes: true })
    .filter((entry) => entry.isFile() && /\.html$/i.test(entry.name))
    .map((entry) => entry.name)
    .sort();

  const counts = { footer: 0, created: 0, skip: 0, error: 0 };

  for (const file of files) {
    const fullPath = path.join(ROOT, file);
    const original = fs.readFileSync(fullPath, 'utf8');
    const { html, status } = addLegalLinks(original);

    if (status === 'error') {
      console.log(`  ${file}: no se encontró </body>, sin cambios`);
      counts.error += 1;
      continue;
    }

    if (status !== 'skip' && html !== original) {
      fs.writeFileSync(fullPath, html, 'utf8');
    }

    counts[status] += 1;
  }

  console.log(
    `Enlaces legales · ${files.length} páginas · ` +
      `${counts.footer} con footer existente · ${counts.created} footer creado · ` +
      `${counts.skip} ya tenían los enlaces · ${counts.error} errores`
  );

  process.exitCode = counts.error > 0 ? 1 : 0;
}

main();
