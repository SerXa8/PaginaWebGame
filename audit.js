#!/usr/bin/env node
/**
 * audit.js — auditoría local de las páginas HTML.
 *
 * Para cada .html de la raíz imprime una fila con:
 *   - longitud del <title> (o FALTA)
 *   - longitud de <meta name="description"> (o FALTA)
 *   - número de <h1>
 *   - enlaces locales rotos
 *
 * Enlaces locales: se comprueba la ruta contra el disco distinguiendo
 * mayúsculas/minúsculas (Windows no lo hace por sí solo, Linux sí).
 *
 * Uso:  node audit.js
 * Sale con código 1 si hay enlaces rotos, 0 si no hay.
 *
 * Modo SEO (día 8):  node audit.js --seo
 *   Solo las 5 páginas publicables: title, description, un <h1> y
 *   canonical correcta. Avisa de duplicados y longitudes fuera de rango.
 *   Sale con código 1 si algo falla.
 * Sin dependencias.
 */

'use strict';

const fs = require('fs');
const path = require('path');

const ROOT = __dirname;
const SKIP_PREFIXES = [
  'http:', 'https:', '//', 'mailto:', 'tel:', 'javascript:',
  'data:', 'about:', 'ftp:', 'blob:',
];

// ---------- utilidades ----------

function readDir(dir) {
  return fs.readdirSync(dir, { withFileTypes: true });
}

function stripComments(html) {
  return html.replace(/<!--[\s\S]*?-->/g, '');
}

function stripScriptsAndStyles(html) {
  return html
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '')
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, '');
}

function decodeEntities(value) {
  return value
    .replace(/&amp;/gi, '&')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'");
}

function extractTitle(html) {
  const match = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  return match ? match[1].replace(/\s+/g, ' ').trim() : null;
}

function extractDescription(html) {
  const metaTags = html.match(/<meta\b[^>]*>/gi) || [];
  for (const tag of metaTags) {
    const name = readAttr(tag, 'name');
    if (name && name.toLowerCase() === 'description') {
      const content = readAttr(tag, 'content');
      if (content !== null) return content.replace(/\s+/g, ' ').trim();
    }
  }
  return null;
}

function readAttr(tag, attr) {
  const re = new RegExp(
    '\\b' + attr + '\\s*=\\s*(?:"([^"]*)"|\'([^\']*)\'|([^\\s"\'>]+))',
    'i'
  );
  const match = tag.match(re);
  if (!match) return null;
  return match[1] !== undefined ? match[1] : match[2] !== undefined ? match[2] : match[3];
}

function countH1(html) {
  return (html.match(/<h1\b/gi) || []).length;
}

function extractCanonical(html) {
  const linkTags = html.match(/<link\b[^>]*>/gi) || [];
  for (const tag of linkTags) {
    const rel = readAttr(tag, 'rel');
    if (rel && rel.toLowerCase().split(/\s+/).includes('canonical')) {
      return readAttr(tag, 'href');
    }
  }
  return null;
}

function extractLinks(html) {
  const links = [];
  const tagRe = /<([a-zA-Z][\w-]*)\b([^>]*)>/g;
  let tag;
  while ((tag = tagRe.exec(html)) !== null) {
    const attrs = tag[2];
    const attrRe = /(?:href|src)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>]+))/gi;
    let attr;
    while ((attr = attrRe.exec(attrs)) !== null) {
      const raw = attr[1] !== undefined ? attr[1] : attr[2] !== undefined ? attr[2] : attr[3];
      const value = decodeEntities(raw).trim();
      if (value) links.push(value);
    }
  }
  return links;
}

function isSkippable(value) {
  const lower = value.toLowerCase();
  if (lower.startsWith('#')) return true;
  if (SKIP_PREFIXES.some((prefix) => lower.startsWith(prefix))) return true;
  // Plantillas JS (${...}): no son rutas reales hasta que se ejecutan.
  if (value.includes('${')) return true;
  return false;
}

/**
 * Comprueba una ruta relativa segmento a segmento, comparando
 * la cadena exacta. Devuelve { ok, reason?, full? }.
 */
function resolveCaseSensitive(relPath) {
  let normalized = path.posix.normalize(relPath.replace(/\\/g, '/'));
  // /PaginaWebGame/x → x (prefijo del proyecto en GitHub Pages).
  normalized = normalized.replace(/^\/+/, '');
  const parts = normalized.split('/').filter((p) => p !== '' && p !== '.');
  if (parts.length === 0) return { ok: true, full: ROOT, dir: true };
  if (parts[0] === '..') return { ok: false, reason: 'ruta fuera de la raíz' };

  let current = ROOT;
  for (const part of parts) {
    let entries;
    try {
      entries = readDir(current);
    } catch (err) {
      return { ok: false, reason: 'ruta no legible' };
    }
    let hit = entries.find((e) => e.name === part);
    if (!hit) {
      const similar = entries.find(
        (e) => e.name.toLowerCase() === part.toLowerCase()
      );
      if (similar) {
        return {
          ok: false,
          reason: 'mayúsculas/minúsculas: "' + part + '" ≠ "' + similar.name + '"',
        };
      }
      return { ok: false, reason: 'no existe "' + part + '"' };
    }
    current = path.join(current, hit.name);
  }

  let stats;
  try {
    stats = fs.statSync(current);
  } catch (err) {
    return { ok: false, reason: 'ruta no accesible' };
  }

  if (stats.isDirectory()) {
    const indexExists = readDir(current).some((e) => e.name === 'index.html');
    if (!indexExists) return { ok: false, reason: 'directorio sin index.html' };
  }

  return { ok: true, full: current, dir: stats.isDirectory() };
}

function checkLinks(links) {
  const broken = [];
  let checked = 0;
  const seen = new Set();

  for (const raw of links) {
    if (isSkippable(raw)) continue;
    // Quitar query y ancla antes de comprobar el archivo.
    const filePart = raw.split('#')[0].split('?')[0];
    if (!filePart) continue;

    let target;
    try {
      target = decodeURIComponent(filePart);
    } catch (err) {
      target = filePart;
    }

    checked += 1;
    if (seen.has(target)) continue;
    seen.add(target);

    const result = resolveCaseSensitive(target);
    if (!result.ok) broken.push({ link: raw, reason: result.reason });
  }

  broken.sort((a, b) => a.link.localeCompare(b.link));
  return { broken, checked };
}

// ---------- presentación ----------

function pad(value, width) {
  const text = String(value);
  return text + ' '.repeat(Math.max(0, width - text.length));
}

function printTable(rows, headers) {
  headers = headers || ['Archivo', 'Title', 'Desc', 'H1', 'Rotos'];
  const widths = headers.map((h) => h.length);
  for (const row of rows) {
    row.forEach((cell, i) => {
      widths[i] = Math.max(widths[i], String(cell).length);
    });
  }

  const line = (cells) =>
    cells.map((cell, i) => pad(cell, widths[i])).join('  ').trimEnd();

  console.log(line(headers));
  console.log(widths.map((w) => '-'.repeat(w)).join('  '));
  for (const row of rows) console.log(line(row));
}

// ---------- SEO on-page (día 8) ----------

const PUBLICABLES = {
  'index.html': 'https://serxa8.github.io/PaginaWebGame/',
  'lol.html': 'https://serxa8.github.io/PaginaWebGame/lol.html',
  'valorant.html': 'https://serxa8.github.io/PaginaWebGame/valorant.html',
  'deadlockMeta.html': 'https://serxa8.github.io/PaginaWebGame/deadlockMeta.html',
  'deadlockHeroes.html': 'https://serxa8.github.io/PaginaWebGame/deadlockHeroes.html',
};

const TITLE_MAX = 60;
const DESC_MIN = 140;
const DESC_MAX = 155;

function runSeo() {
  const files = Object.keys(PUBLICABLES);
  const records = [];
  const issues = [];
  const titles = new Map();
  const descriptions = new Map();

  for (const file of files) {
    const full = path.join(ROOT, file);
    if (!fs.existsSync(full)) {
      issues.push(file + ': no existe');
      continue;
    }

    const html = fs.readFileSync(full, 'utf8');
    const clean = stripScriptsAndStyles(stripComments(html));
    const title = extractTitle(html);
    const description = extractDescription(clean);
    const h1 = countH1(clean);
    const canonical = extractCanonical(clean);

    if (!title) {
      issues.push(file + ': falta <title>');
    } else {
      if (title.length > TITLE_MAX) {
        issues.push(file + ': title ' + title.length + ' caracteres (máx. ' + TITLE_MAX + ')');
      }
      if (titles.has(title)) {
        issues.push(file + ': title duplicado con ' + titles.get(title));
      } else {
        titles.set(title, file);
      }
    }

    if (!description) {
      issues.push(file + ': falta meta description');
    } else {
      if (description.length < DESC_MIN || description.length > DESC_MAX) {
        issues.push(
          file + ': description ' + description.length + ' caracteres (' + DESC_MIN + '–' + DESC_MAX + ')'
        );
      }
      if (descriptions.has(description)) {
        issues.push(file + ': description duplicada con ' + descriptions.get(description));
      } else {
        descriptions.set(description, file);
      }
    }

    if (h1 !== 1) issues.push(file + ': ' + h1 + ' <h1> (debe haber exactamente 1)');

    let canonicalState;
    const expected = PUBLICABLES[file];
    if (!canonical) {
      issues.push(file + ': falta rel="canonical"');
      canonicalState = 'FALTA';
    } else if (!/^https?:\/\//i.test(canonical)) {
      issues.push(file + ': canonical no absoluta → ' + canonical);
      canonicalState = 'NO ABS.';
    } else if (canonical !== expected) {
      issues.push(file + ': canonical distinta → ' + canonical + ' (esperada: ' + expected + ')');
      canonicalState = 'DISTINTA';
    } else {
      canonicalState = 'OK';
    }

    records.push({
      file,
      title,
      description,
      h1,
      canonical,
      row: [
        file,
        title ? String(title.length) : 'FALTA',
        description ? String(description.length) : 'FALTA',
        String(h1),
        canonicalState,
      ],
    });
  }

  console.log('SEO on-page · ' + files.length + ' páginas publicables\n');
  printTable(records.map((record) => record.row), ['Archivo', 'Title', 'Desc', 'H1', 'Canonical']);
  console.log('');

  console.log('Textos:');
  for (const record of records) {
    console.log('  ' + record.file);
    console.log('    title: ' + (record.title || 'FALTA'));
    console.log('    desc:  ' + (record.description || 'FALTA'));
    console.log('    canon: ' + (record.canonical || 'FALTA'));
  }
  console.log('');

  if (issues.length > 0) {
    console.log('Problemas (' + issues.length + '):');
    for (const issue of issues) console.log('  · ' + issue);
    console.log('');
    process.exitCode = 1;
  } else {
    console.log('Sin problemas: las 5 pasan title, description, h1 y canonical.');
  }
}

// ---------- principal ----------

function main() {
  const files = fs
    .readdirSync(ROOT, { withFileTypes: true })
    .filter((e) => e.isFile() && /\.html$/i.test(e.name) && !/^google[0-9a-f]+\.html$/i.test(e.name))
    .map((e) => e.name)
    .sort();

  const rows = [];
  const details = [];
  let totalLinks = 0;
  let totalBroken = 0;

  for (const file of files) {
    const html = fs.readFileSync(path.join(ROOT, file), 'utf8');
    const clean = stripScriptsAndStyles(stripComments(html));

    const title = extractTitle(html);
    const description = extractDescription(clean);
    const h1 = countH1(clean);

    const { broken, checked } = checkLinks(extractLinks(clean));
    totalLinks += checked;
    totalBroken += broken.length;

    rows.push([
      file,
      title ? String(title.length) : 'FALTA',
      description ? String(description.length) : 'FALTA',
      String(h1),
      String(broken.length),
    ]);

    if (broken.length > 0) {
      details.push({ file, broken });
    }
  }

  const pageWord = files.length === 1 ? 'página' : 'páginas';
  console.log('Auditoría local · ' + files.length + ' ' + pageWord + ' HTML\n');
  printTable(rows);
  console.log('');

  if (details.length > 0) {
    console.log('Enlaces rotos (' + totalBroken + '):');
    for (const entry of details) {
      for (const item of entry.broken) {
        console.log('  ' + entry.file + ' → ' + item.link + '  [' + item.reason + ']');
      }
    }
    console.log('');
  }

  console.log(
    'Resumen: ' +
      files.length +
      ' ' +
      pageWord +
      ' · ' +
      totalLinks +
      ' enlaces locales comprobados · ' +
      totalBroken +
      ' rotos'
  );

  process.exitCode = totalBroken > 0 ? 1 : 0;
}

if (process.argv.includes('--seo')) {
  runSeo();
} else {
  main();
}
