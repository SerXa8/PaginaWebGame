/**
 * updateDeadlock.js
 * Genera los snapshots locales de Deadlock desde deadlock-api.com.
 *
 * Uso: node updateDeadlock.js
 *
 * Salidas:
 *  - data/deadlockHeroesData.js
 *  - data/deadlockItemsData.js
 *  - data/deadlockMetaData.js
 *  - data/deadlockHeroDetails/<slug>.js
 *
 * La web nunca llama a la API en tiempo de ejecución: lee estos archivos.
 */

const fs = require('fs');
const path = require('path');
const vm = require('vm');

const API = 'https://api.deadlock-api.com';
const DATA_DIR = path.join(__dirname, 'data');
const HERO_DETAILS_DIR = path.join(DATA_DIR, 'deadlockHeroDetails');
const DAY = 86400;
const HISTORY_WEEKS = 13; // 12 semanas cerradas + la semana en curso
const PERIODS = ['d7', 'd30', 'd90'];
const PERIOD_DAYS = { d7: 7, d30: 30, d90: 90 };

const SLOT_LABELS = {
  weapon: 'Arma',
  vitality: 'Vitalidad',
  spirit: 'Espíritu'
};

const TYPE_LABELS = {
  brawler: 'Tanque / Bruiser',
  mystic: 'Místico',
  marksman: 'Tirador',
  assassin: 'Asesino'
};

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function round(value, decimals = 1) {
  if (value === null || value === undefined || Number.isNaN(value)) return null;
  const factor = 10 ** decimals;
  return Math.round(value * factor) / factor;
}

function pct(part, total) {
  if (!total) return null;
  return round((part / total) * 100, 1);
}

function avg(values) {
  const valid = values.filter((value) => typeof value === 'number' && Number.isFinite(value));
  if (!valid.length) return null;
  return valid.reduce((sum, value) => sum + value, 0) / valid.length;
}

function slugify(name) {
  return String(name)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function plainText(html) {
  if (!html) return '';
  return String(html)
    .replace(/<svg[\s\S]*?<\/svg>/gi, ' ')
    .replace(/<img[^>]*>/gi, ' ')
    .replace(/<br\s*\/?>/gi, ' ')
    .replace(/<\/p>/gi, ' ')
    .replace(/<[^>]+>/g, '')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

function cleanDescription(desc) {
  if (!desc) return '';
  if (typeof desc === 'string') return plainText(desc);
  const parts = [];
  if (desc.desc) parts.push(desc.desc);
  if (desc.passive) parts.push(desc.passive);
  if (desc.active) parts.push(desc.active);
  return plainText(parts.join(' '));
}

function itemStatLines(item) {
  const keys = new Set();
  for (const section of item.tooltip_sections || []) {
    for (const attr of section.section_attributes || []) {
      for (const k of attr.properties || []) keys.add(k);
      for (const k of attr.important_properties || []) keys.add(k);
      for (const k of attr.elevated_properties || []) keys.add(k);
    }
  }

  const lines = [];
  const seen = new Set();
  for (const key of keys) {
    const prop = (item.properties || {})[key];
    if (!prop) continue;
    const label = prop.label || prop.postvalue_label;
    if (!label || seen.has(label)) continue;

    let value = prop.value;
    if (value === undefined || value === null || value === '') continue;
    if (value === 0 || value === '0' || value === -1 || value === '-1') continue;

    let text = String(value);
    const negative = text.startsWith('-');
    if (!negative && /^[0-9.]+$/.test(text) && !/cooldown|delay|duration|channel|cast|range|charges|recarga|enfriamiento|retraso|duración|alcance|cargas/i.test(label)) {
      text = '+' + text;
    }
    text = (text + ' ' + (prop.postfix || '')).replace(/\s+%/g, '%').trim();

    lines.push({ label, value: text });
    seen.add(label);
    if (lines.length >= 6) break;
  }
  return lines;
}

function abilitySummary(ability, itemsByClassEn, itemsByClassEs) {
  if (!ability) return [];
  return ['signature1', 'signature2', 'signature3', 'signature4']
    .map((key, index) => {
      const className = ability[key];
      const itemEn = className ? itemsByClassEn.get(className) : null;
      const itemEs = className ? itemsByClassEs.get(className) : null;
      if (!itemEn && !itemEs) return null;

      const localized = itemEs || itemEn;
      const cooldown = localized.properties && localized.properties.AbilityCooldown
        ? parseFloat(localized.properties.AbilityCooldown.value)
        : null;

      const upgrades = [1, 2, 3]
        .map((tier) => {
          const text = localized.description && localized.description[`t${tier}_desc`];
          return text ? { tier, text: plainText(text) } : null;
        })
        .filter(Boolean);

      return {
        slot: index + 1,
        name: (itemEn || localized).name,
        className: localized.class_name,
        description:
          cleanDescription(localized.description) ||
          plainText(localized.description && localized.description.quip) ||
          '',
        upgrades,
        image: localized.image_webp || localized.image || '',
        cooldown: Number.isFinite(cooldown) && cooldown > 0 ? cooldown : null
      };
    })
    .filter(Boolean);
}

function heroStats(hero) {
  const stats = hero.starting_stats || {};
  const rows = [
    ['max_health', 'Salud'],
    ['max_move_speed', 'Velocidad'],
    ['sprint_speed', 'Sprint'],
    ['stamina', 'Aguante'],
    ['light_melee_damage', 'Melee ligero'],
    ['heavy_melee_damage', 'Melee pesado'],
    ['base_health_regen', 'Regen. salud']
  ];

  return rows
    .map(([key, label]) => {
      const value = stats[key] && stats[key].value;
      if (value === undefined || value === null) return null;
      return { label, value: String(value) };
    })
    .filter(Boolean);
}

function popularItems(hero, itemsById) {
  const source = hero.popular_items || {};
  const mapPhase = (list) =>
    (list || [])
      .map((entry) => {
        const item = itemsById.get(entry.item_id);
        if (!item) return null;
        return {
          id: item.id,
          name: item.name,
          image: item.shop_image_webp || item.image_webp || item.image || '',
          slot: item.item_slot_type || '',
          tier: item.item_tier || 0,
          cost: item.cost || 0,
          pickPct: round(entry.pick_pct || 0, 1),
          winratePct: round(entry.winrate_pct || 0, 1)
        };
      })
      .filter(Boolean)
      .sort((a, b) => b.pickPct - a.pickPct)
      .slice(0, 6);

  return {
    early: mapPhase(source.early_game),
    mid: mapPhase(source.mid_game),
    late: mapPhase(source.late_game)
  };
}

function loadGuides() {
  const file = path.join(DATA_DIR, 'deadlockGuidesData.js');
  if (!fs.existsSync(file)) {
    return { tierlist: { tiers: [] }, heroNotes: {} };
  }
  try {
    const code = fs.readFileSync(file, 'utf8');
    return vm.runInNewContext(`${code}\n;deadlockGuidesData;`, {}, { timeout: 2000 }) || {
      tierlist: { tiers: [] },
      heroNotes: {}
    };
  } catch (error) {
    console.warn(`No se pudo leer deadlockGuidesData.js: ${error.message}`);
    return { tierlist: { tiers: [] }, heroNotes: {} };
  }
}

async function getJSON(endpoint, params = {}, attempt = 0) {
  const url = new URL(API + endpoint);
  for (const [key, value] of Object.entries(params)) {
    if (value === undefined || value === null || value === '') continue;
    url.searchParams.set(key, String(value));
  }

  let response;
  try {
    response = await fetch(url, {
      headers: {
        'User-Agent': 'SoloQChallenge/1.0 (+https://github.com/)',
        Accept: 'application/json'
      },
      signal: AbortSignal.timeout(120000)
    });
  } catch (error) {
    if (attempt < 4) {
      const wait = 3000 * (attempt + 1);
      console.warn(`Error de red en ${endpoint} (${error.message}). Reintento ${attempt + 1}/4 en ${wait} ms...`);
      await sleep(wait);
      return getJSON(endpoint, params, attempt + 1);
    }
    throw error;
  }

  if ((response.status === 429 || response.status >= 500) && attempt < 4) {
    const wait = 3000 * (attempt + 1);
    console.warn(`HTTP ${response.status} en ${endpoint}. Reintento ${attempt + 1}/4 en ${wait} ms...`);
    await sleep(wait);
    return getJSON(endpoint, params, attempt + 1);
  }

  if (!response.ok) {
    throw new Error(`HTTP ${response.status} en ${url.pathname}${url.search}`);
  }
  return response.json();
}

// La consulta de ban stats sin bucket falla con 504 a partir de ~90 días.
// Se trocea en ventanas de 30 días y se suman los bans por héroe.
async function getPeriodBans(since, until) {
  const WINDOW = 30 * DAY;
  const heroBans = new Map();
  let matches = 0;

  for (let start = since; start < until; start += WINDOW) {
    const end = Math.min(start + WINDOW, until);
    const rows = await getJSON('/v1/analytics/hero-ban-stats', {
      min_unix_timestamp: start,
      max_unix_timestamp: end < until ? end : undefined
    });
    let chunkMatches = 0;
    for (const row of rows) {
      heroBans.set(row.hero_id, (heroBans.get(row.hero_id) || 0) + (row.bans || 0));
      chunkMatches = Math.max(chunkMatches, row.matches || 0);
    }
    matches += chunkMatches;
    if (end < until) await sleep(250);
  }

  return Array.from(heroBans, ([hero_id, bans]) => ({ hero_id, bans, matches }));
}

function confidenceFor(matches) {
  if (!matches || matches < 50) return 'baja';
  if (matches < 200) return 'media';
  return 'alta';
}

function mapConfidenceLabel(confidence) {
  return confidence === 'alta' ? 'Sólida' : confidence === 'media' ? 'Muestra media' : 'Indicio';
}

function buildPeriod(statRow, banRow, totalMatches) {
  const wins = statRow ? statRow.wins || 0 : 0;
  const losses = statRow ? statRow.losses || 0 : 0;
  const decided = wins + losses;
  const matches = statRow ? statRow.matches || 0 : 0;
  const bans = banRow ? banRow.bans || 0 : 0;
  const banTotal = (banRow && banRow.matches) || totalMatches || 0;

  const wr = decided ? round((wins / decided) * 100, 1) : null;
  // Prior del 50 % con 50 partidas: evita que un 3-1 parezca un 75 % fiable.
  const adjWr = decided ? round(((wins + 25) / (decided + 50)) * 100, 1) : null;
  const pickRate = totalMatches ? round((matches / totalMatches) * 100, 1) : null;
  const banRate = banTotal ? round((bans / banTotal) * 100, 1) : null;
  const presence = pickRate === null && banRate === null
    ? null
    : round(Math.min(100, (pickRate || 0) + (banRate || 0)), 1);

  return {
    matches,
    wins,
    losses,
    bans,
    decided,
    wr,
    adjWr,
    pickRate,
    banRate,
    presence,
    confidence: confidenceFor(decided)
  };
}

function buildWeekly(heroId, statBuckets, banBuckets, bucketTotals, currentBucket) {
  const buckets = Array.from(new Set([...statBuckets.keys(), ...banBuckets.keys()]))
    .sort((a, b) => a - b)
    .slice(-HISTORY_WEEKS);

  return buckets.map((bucket) => {
    const statRows = statBuckets.get(bucket);
    const banRows = banBuckets.get(bucket);
    const statRow = statRows ? statRows.get(heroId) || null : null;
    const banRow = banRows ? banRows.get(heroId) || null : null;
    const totals = bucketTotals.get(bucket) || {};
    const period = buildPeriod(statRow, banRow, totals.matches || (statRow && statRow.matches_per_bucket) || 0);

    return {
      week: new Date(bucket * 1000).toISOString().slice(0, 10),
      bucket,
      matches: period.matches,
      wr: period.wr,
      adjWr: period.adjWr,
      pickRate: period.pickRate,
      banRate: period.banRate,
      presence: period.presence,
      partial: bucket >= currentBucket
    };
  });
}

function movementFromWeekly(weekly) {
  const completed = weekly.filter((week) => !week.partial && week.matches > 0 && week.presence !== null);
  if (completed.length < 2) {
    return { presenceDelta: null, wrDelta: null, weeks: completed.length, previousWeeks: 0 };
  }

  const latest = completed[completed.length - 1];
  const previous = completed.slice(Math.max(0, completed.length - 5), -1);
  const prevPresence = avg(previous.map((week) => week.presence));
  const prevWr = avg(previous.map((week) => week.adjWr));

  return {
    presenceDelta: prevPresence === null ? null : round(latest.presence - prevPresence, 1),
    wrDelta: prevWr === null ? null : round((latest.adjWr || 0) - prevWr, 1),
    presence: latest.presence,
    previousPresence: prevPresence === null ? null : round(prevPresence, 1),
    wr: latest.adjWr,
    matches: latest.matches,
    weeks: completed.length,
    previousWeeks: previous.length
  };
}

function topStats(rows, key, count = 8, filter = () => true) {
  return rows
    .filter((row) => row[key] !== null && row[key] !== undefined && filter(row))
    .sort((a, b) => b[key] - a[key])
    .slice(0, count);
}

function bottomStats(rows, key, count = 8, filter = () => true) {
  return rows
    .filter((row) => row[key] !== null && row[key] !== undefined && filter(row))
    .sort((a, b) => a[key] - b[key])
    .slice(0, count);
}

async function main() {
  console.log('Descargando datos de Deadlock API...');

  const now = Math.floor(Date.now() / 1000);
  const historyStart = now - HISTORY_WEEKS * 7 * DAY;
  const currentWeek = Math.floor(now / (7 * DAY)) * 7 * DAY;
  const since90 = now - 90 * DAY;

  const [
    heroesEn,
    heroesEs,
    itemsEn,
    itemsEs,
    weeklyStatsRaw,
    weeklyBansRaw,
    countersRaw,
    synergiesRaw
  ] = await Promise.all([
    getJSON('/v1/assets/heroes', { language: 'english' }),
    getJSON('/v1/assets/heroes', { language: 'spanish' }),
    getJSON('/v1/assets/items', { language: 'english' }),
    getJSON('/v1/assets/items', { language: 'spanish' }),
    getJSON('/v1/analytics/hero-stats', {
      bucket: 'start_time_week',
      min_unix_timestamp: historyStart
    }),
    getJSON('/v1/analytics/hero-ban-stats', {
      bucket: 'start_time_week',
      min_unix_timestamp: historyStart
    }),
    getJSON('/v1/analytics/hero-counter-stats', {
      min_matches: 100,
      same_lane_filter: true,
      min_unix_timestamp: since90
    }),
    getJSON('/v1/analytics/hero-synergy-stats', {
      min_matches: 100,
      same_lane_filter: true,
      min_unix_timestamp: since90
    })
  ]);

  const periodStatsRaw = {};
  const periodBansRaw = {};
  for (const period of PERIODS) {
    const since = now - PERIOD_DAYS[period] * DAY;
    periodStatsRaw[period] = await getJSON('/v1/analytics/hero-stats', {
      min_unix_timestamp: since,
      min_matches: 1
    });
    await sleep(250);
    periodBansRaw[period] = await getPeriodBans(since, now);
    await sleep(250);
    console.log(`Periodo ${period} descargado.`);
  }

  const guides = loadGuides();
  const tierOf = {};
  (guides.tierlist && guides.tierlist.tiers ? guides.tierlist.tiers : []).forEach((tier) => {
    (tier.heroes || []).forEach((name) => {
      tierOf[name] = tier.key;
    });
  });
  const heroNotes = guides.heroNotes || {};

  const heroesEsById = new Map(heroesEs.map((hero) => [hero.id, hero]));
  const itemsById = new Map(itemsEn.map((item) => [item.id, item]));
  const itemsByClassEn = new Map(itemsEn.map((item) => [item.class_name, item]));
  const itemsByClassEs = new Map(itemsEs.map((item) => [item.class_name, item]));
  const itemsEsById = new Map(itemsEs.map((item) => [item.id, item]));

  const playableHeroes = heroesEn
    .filter((hero) => hero.player_selectable && !hero.disabled && hero.development_state === 'release')
    .sort((a, b) => a.name.localeCompare(b.name));

  const heroById = new Map(playableHeroes.map((hero) => [hero.id, hero]));
  const heroBySlug = new Map(playableHeroes.map((hero) => [slugify(hero.name), hero]));

  // Mapas auxiliares de estadísticas.
  const weeklyStatBuckets = new Map();
  for (const row of weeklyStatsRaw) {
    if (!weeklyStatBuckets.has(row.bucket)) weeklyStatBuckets.set(row.bucket, new Map());
    weeklyStatBuckets.get(row.bucket).set(row.hero_id, row);
  }

  const weeklyBanBuckets = new Map();
  for (const row of weeklyBansRaw) {
    if (!weeklyBanBuckets.has(row.bucket)) weeklyBanBuckets.set(row.bucket, new Map());
    weeklyBanBuckets.get(row.bucket).set(row.hero_id, row);
  }

  const bucketTotals = new Map();
  for (const [bucket, rows] of weeklyStatBuckets) {
    // En los buckets semanales, matches_per_bucket es el total de apariciones
    // de héroes del bucket. Cada partida tiene 12 héroes.
    let appearances = 0;
    for (const row of rows.values()) appearances = Math.max(appearances, row.matches_per_bucket || 0);
    bucketTotals.set(bucket, { matches: Math.round(appearances / 12) });
  }
  for (const [bucket, rows] of weeklyBanBuckets) {
    let total = 0;
    for (const row of rows.values()) total = Math.max(total, row.matches || 0);
    const current = bucketTotals.get(bucket) || {};
    bucketTotals.set(bucket, { ...current, banMatches: total });
  }

  const periodStats = {};
  const periodBans = {};
  const periodTotals = {};
  for (const period of PERIODS) {
    const statsMap = new Map();
    periodStatsRaw[period].forEach((row) => {
      statsMap.set(row.hero_id, row);
    });
    const bansMap = new Map();
    periodBansRaw[period].forEach((row) => {
      bansMap.set(row.hero_id, row);
    });
    periodStats[period] = statsMap;
    periodBans[period] = bansMap;
    const appearances = periodStatsRaw[period].reduce((sum, row) => sum + (row.matches || 0), 0);
    periodTotals[period] = appearances ? Math.round(appearances / 12) : null;
  }

  const statsByHero = new Map();
  weeklyStatsRaw.forEach((row) => {
    const heroStat = statsByHero.get(row.hero_id) || { wins: 0, losses: 0, matches: 0 };
    heroStat.wins += row.wins || 0;
    heroStat.losses += row.losses || 0;
    heroStat.matches += row.matches || 0;
    statsByHero.set(row.hero_id, heroStat);
  });

  const heroOutput = playableHeroes.map((hero) => {
    const heroEs = heroesEsById.get(hero.id) || hero;
    const description = heroEs.description || hero.description || {};
    const stats = statsByHero.get(hero.id) || {};
    const note = heroNotes[hero.name] || {};
    return {
      id: hero.id,
      name: hero.name,
      slug: slugify(hero.name),
      className: hero.class_name,
      type: hero.hero_type || 'unknown',
      typeLabel: TYPE_LABELS[hero.hero_type] || 'Versátil',
      roleLabel: note.roleLabel || TYPE_LABELS[hero.hero_type] || 'Versátil',
      tier: tierOf[hero.name] || null,
      complexity: hero.complexity || 1,
      image: (hero.images && (hero.images.icon_hero_card_webp || hero.images.icon_hero_card)) || '',
      smallImage: (hero.images && (hero.images.icon_image_small_webp || hero.images.icon_image_small)) || '',
      background: (hero.images && (hero.images.background_image_webp || hero.images.background_image)) || '',
      tags: hero.tags || [],
      gunTag: hero.gun_tag || '',
      role: description.role || '',
      playstyle: description.playstyle || '',
      lore: plainText(description.lore),
      stats: heroStats(hero),
      abilities: abilitySummary(hero.items, itemsByClassEn, itemsByClassEs),
      popularItems: popularItems(hero, itemsById),
      winrate: stats.matches > 0 ? round((stats.wins / (stats.wins + stats.losses)) * 100, 0) : null,
      pickrate: null,
      matches: stats.matches || 0
    };
  });

  const heroOutputById = new Map(heroOutput.map((hero) => [hero.id, hero]));
  // En las consultas sin bucket, matches_per_bucket es el total del propio héroe.
  // La suma de todos los héroes / 12 jugadores = partidas totales del periodo.
  const totalMatches90 = periodTotals.d90;

  for (const hero of heroOutput) {
    hero.pickrate = totalMatches90 ? round(((periodStats.d90.get(hero.id) || {}).matches || 0) / totalMatches90 * 100, 1) : null;
  }

  // Orden de habilidades por héroe.
  console.log('Descargando órdenes de habilidades...');
  const abilityOrders = new Map();
  for (const hero of playableHeroes) {
    try {
      const rows = await getJSON('/v1/analytics/ability-order-stats', {
        hero_id: hero.id,
        min_matches: 20,
        min_unix_timestamp: since90
      });
      abilityOrders.set(hero.id, rows);
    } catch (error) {
      console.warn(`Sin orden de habilidades para ${hero.name}: ${error.message}`);
      abilityOrders.set(hero.id, []);
    }
    await sleep(320);
  }

  const signatureClasses = new Map();
  playableHeroes.forEach((hero) => {
    const classes = ['signature1', 'signature2', 'signature3', 'signature4']
      .map((key) => hero.items && hero.items[key])
      .filter(Boolean);
    signatureClasses.set(hero.id, classes);
  });

  function mapAbility(heroId, abilityId) {
    const item = itemsById.get(abilityId);
    const classes = signatureClasses.get(heroId) || [];
    const slot = classes.findIndex((className) => item && item.class_name === className) + 1;
    return {
      id: abilityId,
      name: (item && item.name) || 'Habilidad',
      image: (item && (item.image_webp || item.image)) || '',
      slot: slot || 0
    };
  }

  function buildAbilityOrder(heroId, rows) {
    const mapped = (rows || []).map((row) => {
      const decided = (row.wins || 0) + (row.losses || 0);
      return {
        wins: row.wins || 0,
        losses: row.losses || 0,
        matches: row.matches || 0,
        players: row.players || 0,
        wr: decided ? round((row.wins / decided) * 100, 1) : null,
        // Mismo prior que el resto de winrates: 50 % con 50 partidas.
        adjWr: decided ? round(((row.wins + 25) / (decided + 50)) * 100, 1) : null,
        confidence: confidenceFor(decided),
        sequence: (row.abilities || []).map((abilityId, index) => ({
          ...mapAbility(heroId, abilityId),
          level: index + 1
        }))
      };
    }).filter((row) => row.sequence.length > 0);

    const popular = [...mapped].sort((a, b) => b.matches - a.matches).slice(0, 2);
    // Solo se destaca una ruta si tiene al menos 100 partidas: por debajo,
    // un winrate alto es ruido y no una recomendación defendible.
    const best = [...mapped]
      .filter((row) => row.matches >= 100 && row.adjWr !== null)
      .sort((a, b) => b.adjWr - a.adjWr)
      .slice(0, 2);

    return { popular, best };
  }

  // Counters y sinergias.
  const counterRows = [];
  for (const row of countersRaw) {
    const hero = heroOutputById.get(row.hero_id);
    const enemy = heroOutputById.get(row.enemy_hero_id);
    if (!hero || !enemy || row.matches_played < 100) continue;
    const wr = round((row.wins / row.matches_played) * 100, 1);
    if (wr === null) continue;
    counterRows.push({
      heroId: hero.id,
      enemyId: enemy.id,
      name: enemy.name,
      slug: enemy.slug,
      image: enemy.image,
      wr,
      delta: round(wr - 50, 1),
      matches: row.matches_played,
      confidence: confidenceFor(row.matches_played)
    });
  }

  const synergyRows = [];
  for (const row of synergiesRaw) {
    const heroA = heroOutputById.get(row.hero_id1);
    const heroB = heroOutputById.get(row.hero_id2);
    if (!heroA || !heroB || row.matches_played < 100) continue;
    const duoWr = round((row.wins / row.matches_played) * 100, 1);
    if (duoWr === null) continue;
    const baseA = buildPeriod(periodStats.d90.get(heroA.id), periodBans.d90.get(heroA.id), totalMatches90).wr;
    const baseB = buildPeriod(periodStats.d90.get(heroB.id), periodBans.d90.get(heroB.id), totalMatches90).wr;
    const expected = baseA === null || baseB === null ? 50 : (baseA + baseB) / 2;
    const entry = {
      wr: duoWr,
      delta: round(duoWr - expected, 1),
      expected: round(expected, 1),
      matches: row.matches_played,
      confidence: confidenceFor(row.matches_played)
    };
    synergyRows.push({ ...entry, heroId: heroA.id, partnerId: heroB.id, name: heroB.name, slug: heroB.slug, image: heroB.image });
    synergyRows.push({ ...entry, heroId: heroB.id, partnerId: heroA.id, name: heroA.name, slug: heroA.slug, image: heroA.image });
  }

  const countersByHero = new Map();
  for (const row of counterRows) {
    if (!countersByHero.has(row.heroId)) countersByHero.set(row.heroId, []);
    countersByHero.get(row.heroId).push(row);
  }

  const synergiesByHero = new Map();
  for (const row of synergyRows) {
    if (!synergiesByHero.has(row.heroId)) synergiesByHero.set(row.heroId, []);
    synergiesByHero.get(row.heroId).push(row);
  }

  const summaryHeroes = [];
  const details = new Map();
  const updatedAt = new Date().toISOString();

  for (const hero of heroOutput) {
    const statBuckets = new Map();
    for (const [bucket, rows] of weeklyStatBuckets) {
      if (rows.has(hero.id)) {
        statBuckets.set(bucket, rows);
      }
    }
    const banBuckets = new Map();
    for (const [bucket, rows] of weeklyBanBuckets) {
      if (rows.has(hero.id)) {
        banBuckets.set(bucket, rows);
      }
    }

    const weekly = buildWeekly(hero.id, statBuckets, banBuckets, bucketTotals, currentWeek);
    const movement = movementFromWeekly(weekly);

    const periods = {};
    for (const period of PERIODS) {
      periods[period] = buildPeriod(
        periodStats[period].get(hero.id),
        periodBans[period].get(hero.id),
        periodTotals[period]
      );
    }

    const heroCounters = (countersByHero.get(hero.id) || [])
      .filter((row) => row.matches >= 100)
      .sort((a, b) => b.delta - a.delta);
    const strongCounters = heroCounters.filter((row) => row.delta > 0).slice(0, 8);
    const weakCounters = [...heroCounters].reverse().filter((row) => row.delta < 0).slice(0, 8);

    const heroSynergies = (synergiesByHero.get(hero.id) || [])
      .filter((row) => row.matches >= 100)
      .sort((a, b) => b.delta - a.delta)
      .slice(0, 8);

    const abilityOrder = buildAbilityOrder(hero.id, abilityOrders.get(hero.id) || []);

    const summary = {
      id: hero.id,
      name: hero.name,
      slug: hero.slug,
      roleLabel: hero.roleLabel,
      type: hero.type,
      typeLabel: hero.typeLabel,
      tier: hero.tier,
      complexity: hero.complexity,
      image: hero.image,
      smallImage: hero.smallImage,
      background: hero.background,
      stats: periods,
      weekly,
      movement,
      counters: {
        strong: strongCounters.slice(0, 3).map(({ heroId, enemyId, ...rest }) => rest),
        weak: weakCounters.slice(0, 3).map(({ heroId, enemyId, ...rest }) => rest)
      },
      synergies: heroSynergies.slice(0, 3).map(({ heroId, partnerId, ...rest }) => rest)
    };
    summaryHeroes.push(summary);

    details.set(hero.slug, {
      ...summary,
      updatedAt,
      source: API,
      counters: {
        strong: strongCounters.map(({ heroId, enemyId, ...rest }) => rest),
        weak: weakCounters.map(({ heroId, enemyId, ...rest }) => rest)
      },
      synergies: heroSynergies.map(({ heroId, partnerId, ...rest }) => rest),
      abilityOrder,
      abilities: hero.abilities,
      baseStats: hero.stats,
      popularItems: hero.popularItems,
      playstyle: hero.playstyle,
      tags: hero.tags,
      gunTag: hero.gunTag
    });
  }

  function rankBy(key, period, direction = 'desc', filter = () => true) {
    const rows = summaryHeroes
      .map((hero) => ({
        ...hero,
        value: hero.stats[period] ? hero.stats[period][key] : null,
        matches: hero.stats[period] ? hero.stats[period].matches : 0
      }))
      .filter((hero) => hero.value !== null && hero.value !== undefined && filter(hero));
    rows.sort((a, b) => direction === 'desc' ? b.value - a.value : a.value - b.value);
    return rows[0] || null;
  }

  const minMatches = (hero) => hero.stats.d30.matches >= 500;
  const heroOfWeekCandidates = summaryHeroes
    .filter((hero) => hero.movement.presenceDelta !== null && hero.movement.matches >= 500)
    .sort((a, b) => b.movement.presenceDelta - a.movement.presenceDelta);
  const heroOfWeek = heroOfWeekCandidates[0] || rankBy('presence', 'd7', 'desc', minMatches);

  const highlights = {
    heroOfWeek: heroOfWeek ? {
      name: heroOfWeek.name,
      slug: heroOfWeek.slug,
      image: heroOfWeek.image,
      smallImage: heroOfWeek.smallImage,
      tier: heroOfWeek.tier,
      presence: heroOfWeek.movement.presence ?? (heroOfWeek.stats.d7 ? heroOfWeek.stats.d7.presence : null),
      previousPresence: heroOfWeek.movement.previousPresence ?? null,
      presenceDelta: heroOfWeek.movement.presenceDelta ?? null,
      wr: heroOfWeek.movement.wr ?? (heroOfWeek.stats.d7 ? heroOfWeek.stats.d7.adjWr : null),
      matches: heroOfWeek.movement.matches ?? (heroOfWeek.stats.d7 ? heroOfWeek.stats.d7.matches : 0),
      previousWeeks: heroOfWeek.movement.previousWeeks ?? 0
    } : null,
    topPick: (() => {
        const row = rankBy('pickRate', 'd7', 'desc', minMatches);
        return row ? { name: row.name, slug: row.slug, image: row.image, value: row.value, matches: row.stats.d7.matches } : null;
      })(),
    topBan: (() => {
        const row = rankBy('banRate', 'd7', 'desc', minMatches);
        return row ? { name: row.name, slug: row.slug, image: row.image, value: row.value, matches: row.stats.d7.matches } : null;
      })(),
    topWr: (() => {
        const row = rankBy('adjWr', 'd30', 'desc', minMatches);
        return row ? { name: row.name, slug: row.slug, image: row.image, value: row.value, matches: row.stats.d30.matches } : null;
      })(),
    topRiser: (() => {
        const row = [...summaryHeroes]
          .filter((hero) => hero.movement.presenceDelta !== null && hero.movement.matches >= 500)
          .sort((a, b) => b.movement.presenceDelta - a.movement.presenceDelta)[0];
        return row ? { name: row.name, slug: row.slug, image: row.image, value: row.movement.presenceDelta, matches: row.movement.matches } : null;
      })(),
    topFaller: (() => {
        const row = [...summaryHeroes]
          .filter((hero) => hero.movement.presenceDelta !== null && hero.movement.matches >= 500)
          .sort((a, b) => a.movement.presenceDelta - b.movement.presenceDelta)[0];
        return row ? { name: row.name, slug: row.slug, image: row.image, value: row.movement.presenceDelta, matches: row.movement.matches } : null;
      })()
  };

  const header = `// Generado automáticamente por updateDeadlock.js el ${updatedAt}\n// Fuente: https://deadlock-api.com (proyecto no oficial)\n`;

  const metaPayload = {
    updatedAt,
    source: 'https://deadlock-api.com',
    heroCount: summaryHeroes.length,
    coverage: {
      matches: totalMatches90,
      weeks: HISTORY_WEEKS,
      periodDays: PERIOD_DAYS,
      countersMatches: countersRaw.length,
      synergiesMatches: synergiesRaw.length
    },
    methodology: {
      adjustedWinrate: 'Winrate suavizado con un prior del 50% y 50 partidas equivalentes. Evita que muestras pequeñas parezcan concluyentes.',
      presence: 'Pick rate + ban rate. Los denominadores de pick y ban se normalizan por separado.',
      confidence: 'Menos de 50 partidas: indicio. Entre 50 y 200: muestra media. Más de 200: sólida.',
      movement: 'Última semana completa frente a la media de hasta cuatro semanas completas anteriores. La semana en curso no cuenta.'
    },
    highlights,
    heroes: summaryHeroes
  };

  // Escritura.
  fs.mkdirSync(DATA_DIR, { recursive: true });
  fs.mkdirSync(HERO_DETAILS_DIR, { recursive: true });

  const heroOutputFinal = heroOutput.map((hero) => ({
    ...hero,
    tier: hero.tier || null
  }));

  fs.writeFileSync(
    path.join(DATA_DIR, 'deadlockHeroesData.js'),
    `${header}const deadlockHeroesData = ${JSON.stringify({
      updatedAt,
      source: 'https://deadlock-api.com',
      heroCount: heroOutputFinal.length,
      heroes: heroOutputFinal
    }, null, 2)};\n`,
    'utf8'
  );

  const shopItems = itemsEn
    .filter((item) => item.type === 'upgrade' && item.shopable && item.item_tier >= 1 && item.item_tier <= 4)
    .map((item) => {
      const localized = itemsEsById.get(item.id) || item;
      return {
        id: item.id,
        name: item.name,
        className: item.class_name,
        slot: item.item_slot_type,
        slotLabel: SLOT_LABELS[item.item_slot_type] || item.item_slot_type,
        tier: item.item_tier,
        cost: item.cost || 0,
        image: item.shop_image_webp || item.image_webp || item.image || '',
        description: cleanDescription(localized.description),
        stats: itemStatLines(localized),
        active: Boolean(item.is_active_item)
      };
    })
    .sort((a, b) => a.slot.localeCompare(b.slot) || a.tier - b.tier || a.cost - b.cost || a.name.localeCompare(b.name));

  fs.writeFileSync(
    path.join(DATA_DIR, 'deadlockItemsData.js'),
    `${header}const deadlockItemsData = ${JSON.stringify({
      updatedAt,
      source: 'https://deadlock-api.com',
      itemCount: shopItems.length,
      items: shopItems
    }, null, 2)};\n`,
    'utf8'
  );

  fs.writeFileSync(
    path.join(DATA_DIR, 'deadlockMetaData.js'),
    `${header}const deadlockMetaData = ${JSON.stringify(metaPayload, null, 2)};\n`,
    'utf8'
  );

  for (const [slug, detail] of details) {
    fs.writeFileSync(
      path.join(HERO_DETAILS_DIR, `${slug}.js`),
      `${header}window.DL_HERO_DETAIL = ${JSON.stringify(detail, null, 2)};\n`,
      'utf8'
    );
  }

  // Limpia detalles de héroes que ya no existan.
  const validFiles = new Set([...details.keys()].map((slug) => `${slug}.js`));
  for (const file of fs.readdirSync(HERO_DETAILS_DIR)) {
    if (file.endsWith('.js') && !validFiles.has(file)) {
      fs.unlinkSync(path.join(HERO_DETAILS_DIR, file));
    }
  }

  // Validación mínima antes de dar por buena la ejecución.
  if (summaryHeroes.length < 40) {
    throw new Error(`Solo se han generado ${summaryHeroes.length} héroes. Se esperaban al menos 40.`);
  }
  if (details.size !== summaryHeroes.length) {
    throw new Error('El número de fichas de héroe no coincide con el número de héroes del resumen.');
  }

  console.log(`OK: ${summaryHeroes.length} héroes, ${shopItems.length} objetos y ${details.size} fichas guardadas.`);
  if (heroOfWeek) {
    console.log(`Héroe de la semana: ${heroOfWeek.name} (${heroOfWeek.movement.presenceDelta ?? 0} pts de presencia).`);
  }
}

main().catch((error) => {
  console.error('Error generando los datos de Deadlock:', error);
  process.exit(1);
});
