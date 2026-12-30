'use strict';
/**
 * Genera Valorant/ValorantLineups/index.json con la lista de JSON de lineups que existen.
 * valorantLineups.html lee ese índice para pedir solo los archivos reales
 * (antes lanzaba 8 mapas x 26 agentes = 208 peticiones y 207 acababan en 404).
 *
 * Uso: node updateLineupsIndex.js  (cada vez que se añada o quite un JSON de lineups)
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, 'Valorant', 'ValorantLineups');
const MAPAS = path.join(ROOT, 'Mapas');

function walk(dir) {
  let out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out = out.concat(walk(full));
    else if (entry.isFile() && entry.name.endsWith('.json')) out.push(full);
  }
  return out;
}

if (!fs.existsSync(MAPAS)) {
  console.error('No existe ' + MAPAS);
  process.exit(1);
}

const files = walk(MAPAS)
  .map((full) => path.relative(__dirname, full).split(path.sep).join('/'))
  .sort();

const manifest = { files: files };
fs.writeFileSync(path.join(ROOT, 'index.json'), JSON.stringify(manifest, null, 2) + '\n');

console.log('Lineups indexados: ' + files.length);
for (const file of files) console.log('  ' + file);
