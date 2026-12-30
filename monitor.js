#!/usr/bin/env node
/**
 * monitor.js — monitor de disponibilidad de la home (Día 23).
 *
 * Comprueba que la web publicada responde de verdad: HTTP 200, HTML, tamaño
 * razonable, título esperado, H1 esperado y los tres juegos en la portada.
 * No basta con que el servidor conteste 200 si la página está rota.
 *
 * Uso:
 *   node monitor.js
 *   node monitor.js --url=https://serxa8.github.io/PaginaWebGame/no-existe.html
 *   MONITOR_URL=https://... node monitor.js
 *
 * Sale con código 0 si está VERDE y 1 si hay cualquier fallo.
 * Sin dependencias. Node 18+ (fetch global).
 */

'use strict';

const fs = require('fs');

const DEFAULT_URL = 'https://serxa8.github.io/PaginaWebGame/';
const TIMEOUT_MS = 15000;
const EXPECTED = {
  status: 200,
  minBytes: 5000,
  title: 'Rankings de LoL, Valorant y Deadlock | SoloQ Challenge',
  h1: 'Selecciona un Juego',
  games: ['League of Legends', 'Valorant', 'Deadlock'],
};

function readUrl(argv) {
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--help' || arg === '-h') {
      console.log('Uso: node monitor.js [--url=https://...]');
      process.exit(0);
    }
    if (arg.startsWith('--url=')) return arg.slice('--url='.length);
    if (arg === '--url' && argv[i + 1]) return argv[i + 1];
  }
  return process.env.MONITOR_URL || '';
}

function withCacheBuster(rawUrl) {
  const url = new URL(rawUrl);
  url.searchParams.set('_monitor', String(Date.now()));
  return url.toString();
}

function decodeEntities(value) {
  return value
    .replace(/&amp;/gi, '&')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&nbsp;/gi, ' ');
}

function textOf(html) {
  return decodeEntities(
    html
      .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, ' ')
      .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, ' ')
      .replace(/<[^>]+>/g, ' ')
  )
    .replace(/\s+/g, ' ')
    .trim();
}

function extractTitle(html) {
  const match = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  return match ? textOf(match[1]) : null;
}

function extractH1(html) {
  const match = html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i);
  return match ? textOf(match[1]) : null;
}

function writeSummary(report) {
  const path = process.env.GITHUB_STEP_SUMMARY;
  if (!path) return;
  const icon = report.ok ? '✅' : '🔴';
  const lines = [
    `## ${icon} Monitor SoloQ · ${report.ok ? 'VERDE' : 'ROJO'}`,
    '',
    '| Campo | Valor |',
    '|---|---|',
    `| URL comprobada | ${report.url} |`,
    `| HTTP | ${report.status === null ? 'sin respuesta' : report.status} |`,
    `| Tiempo | ${report.ms} ms |`,
    `| Tamaño | ${report.bytes} bytes |`,
    `| Título | ${report.title || 'FALTA'} |`,
    `| H1 | ${report.h1 || 'FALTA'} |`,
    `| Comprobaciones | ${report.passed}/${report.checks.length} |`,
    '',
  ];
  for (const check of report.checks) {
    lines.push(`- ${check.ok ? '✅' : '❌'} ${check.label}${check.detail ? ` — ${check.detail}` : ''}`);
  }
  lines.push('', `Generado: ${report.at}`, '');
  try {
    fs.appendFileSync(path, lines.join('\n') + '\n', 'utf8');
  } catch (err) {
    console.error('No se pudo escribir el resumen de Actions: ' + err.message);
  }
}

async function main() {
  const requested = readUrl(process.argv.slice(2)) || DEFAULT_URL;
  let target;
  try {
    target = withCacheBuster(requested);
  } catch (err) {
    console.log('Monitor SoloQ · URL inválida: ' + requested);
    process.exitCode = 1;
    return;
  }

  const report = {
    at: new Date().toISOString(),
    url: target,
    ok: false,
    status: null,
    ms: 0,
    bytes: 0,
    contentType: '',
    title: null,
    h1: null,
    error: null,
    checks: [],
    passed: 0,
  };

  const started = Date.now();
  let body = '';
  let response = null;
  try {
    response = await fetch(target, {
      redirect: 'follow',
      signal: AbortSignal.timeout(TIMEOUT_MS),
      headers: {
        'User-Agent': 'SoloQ-Monitor/1.0 (+https://github.com/SerXa8/PaginaWebGame)',
        'Cache-Control': 'no-cache',
        Pragma: 'no-cache',
        Accept: 'text/html,application/xhtml+xml',
      },
    });
    body = await response.text();
  } catch (err) {
    report.error = err && err.message ? err.message : String(err);
  }
  report.ms = Date.now() - started;

  const status = response ? response.status : null;
  report.status = status;
  report.bytes = Buffer.byteLength(body, 'utf8');
  report.contentType = response ? String(response.headers.get('content-type') || '') : '';
  report.title = body ? extractTitle(body) : null;
  report.h1 = body ? extractH1(body) : null;

  const plain = body ? textOf(body) : '';
  const checks = [];
  const add = (label, ok, detail) => checks.push({ label, ok: Boolean(ok), detail: detail || '' });

  add(`HTTP ${EXPECTED.status}`, status === EXPECTED.status, status === null ? (report.error || 'sin respuesta') : `recibido ${status}`);
  add('Content-Type HTML', /text\/html/i.test(report.contentType), report.contentType || 'sin cabecera');
  add(`Cuerpo ≥ ${EXPECTED.minBytes} bytes`, report.bytes >= EXPECTED.minBytes, `${report.bytes} bytes`);
  add(`Título «${EXPECTED.title}»`, report.title === EXPECTED.title, report.title || 'sin <title>');
  add(`H1 «${EXPECTED.h1}»`, report.h1 === EXPECTED.h1, report.h1 || 'sin <h1>');
  for (const game of EXPECTED.games) {
    add(`Juego «${game}» en la portada`, plain.includes(game));
  }
  report.checks = checks;
  report.passed = checks.filter((check) => check.ok).length;
  report.ok = report.passed === checks.length;

  console.log(`Monitor SoloQ · ${report.at}`);
  console.log(`URL: ${report.url}`);
  console.log(
    `Respuesta: ${status === null ? 'SIN RESPUESTA' : 'HTTP ' + status} · ${report.bytes} bytes · ${report.ms} ms` +
      (report.contentType ? ` · ${report.contentType}` : '')
  );
  if (report.error) console.log(`Error de red: ${report.error}`);
  console.log(`Título: ${report.title || 'FALTA'}`);
  console.log(`H1: ${report.h1 || 'FALTA'}`);
  for (const check of report.checks) {
    console.log(`${check.ok ? '[OK]  ' : '[FALLO]'} ${check.label}${check.detail ? ' — ' + check.detail : ''}`);
  }
  console.log(`Resultado: ${report.ok ? 'VERDE' : 'ROJO'} (${report.passed}/${report.checks.length} comprobaciones)`);

  writeSummary(report);
  process.exitCode = report.ok ? 0 : 1;
}

main().catch((err) => {
  console.error('Error inesperado del monitor: ' + (err && err.stack ? err.stack : err));
  process.exitCode = 1;
});
