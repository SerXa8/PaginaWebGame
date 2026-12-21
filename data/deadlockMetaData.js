// Generado automáticamente por updateDeadlock.js el 2026-12-21T13:39:44.553Z
// Fuente: https://deadlock-api.com (proyecto no oficial)
const deadlockMetaData = {
  "updatedAt": "2026-12-21T13:39:44.553Z",
  "source": "https://deadlock-api.com",
  "heroCount": 44,
  "coverage": {
    "matches": 18393083,
    "weeks": 13,
    "periodDays": {
      "d7": 7,
      "d30": 30,
      "d90": 90
    },
    "countersMatches": 1892,
    "synergiesMatches": 946
  },
  "methodology": {
    "adjustedWinrate": "Winrate suavizado con un prior del 50% y 50 partidas equivalentes. Evita que muestras pequeñas parezcan concluyentes.",
    "presence": "Pick rate + ban rate. Los denominadores de pick y ban se normalizan por separado.",
    "confidence": "Menos de 50 partidas: indicio. Entre 50 y 200: muestra media. Más de 200: sólida.",
    "movement": "Última semana completa frente a la media de hasta cuatro semanas completas anteriores. La semana en curso no cuenta."
  },
  "highlights": {
    "heroOfWeek": {
      "name": "Shiv",
      "slug": "shiv",
      "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/shiv_card.webp",
      "smallImage": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/shiv_sm.webp",
      "tier": "C",
      "presence": 56.7,
      "previousPresence": 41.8,
      "presenceDelta": 15,
      "wr": 47,
      "matches": 765341,
      "previousWeeks": 4
    },
    "topPick": {
      "name": "Shiv",
      "slug": "shiv",
      "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/shiv_card.webp",
      "value": 54.1,
      "matches": 720981
    },
    "topBan": {
      "name": "Deadman Danny",
      "slug": "deadman-danny",
      "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/deadpack_card.webp",
      "value": 22.2,
      "matches": 239711
    },
    "topWr": {
      "name": "Graves",
      "slug": "graves",
      "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp",
      "value": 57,
      "matches": 2889398
    },
    "topRiser": {
      "name": "Shiv",
      "slug": "shiv",
      "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/shiv_card.webp",
      "value": 15,
      "matches": 765341
    },
    "topFaller": {
      "name": "Lady Geist",
      "slug": "lady-geist",
      "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/spectre_card.webp",
      "value": -10.7,
      "matches": 382459
    }
  },
  "heroes": [
    {
      "id": 6,
      "name": "Abrams",
      "slug": "abrams",
      "roleLabel": "Tanque / Iniciador",
      "type": "brawler",
      "typeLabel": "Tanque / Bruiser",
      "tier": "A",
      "complexity": 1,
      "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bull_card.webp",
      "smallImage": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bull_sm.webp",
      "background": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/backgrounds/abrams_bg.webp",
      "stats": {
        "d7": {
          "matches": 446050,
          "wins": 229831,
          "losses": 216219,
          "bans": 34939,
          "decided": 446050,
          "wr": 51.5,
          "adjWr": 51.5,
          "pickRate": 33.5,
          "banRate": 3,
          "presence": 36.5,
          "confidence": "alta"
        },
        "d30": {
          "matches": 2369061,
          "wins": 1220994,
          "losses": 1148067,
          "bans": 190024,
          "decided": 2369061,
          "wr": 51.5,
          "adjWr": 51.5,
          "pickRate": 34.2,
          "banRate": 3.1,
          "presence": 37.3,
          "confidence": "alta"
        },
        "d90": {
          "matches": 5944412,
          "wins": 3069382,
          "losses": 2875030,
          "bans": 400439,
          "decided": 5944412,
          "wr": 51.6,
          "adjWr": 51.6,
          "pickRate": 32.3,
          "banRate": 3.2,
          "presence": 35.5,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-09-27",
          "bucket": 1790467200,
          "matches": 200026,
          "wr": 51.7,
          "adjWr": 51.7,
          "pickRate": 32.1,
          "banRate": 2.3,
          "presence": 34.4,
          "partial": false
        },
        {
          "week": "2026-10-04",
          "bucket": 1791072000,
          "matches": 248454,
          "wr": 49.8,
          "adjWr": 49.8,
          "pickRate": 26.6,
          "banRate": 2.7,
          "presence": 29.3,
          "partial": false
        },
        {
          "week": "2026-10-11",
          "bucket": 1791676800,
          "matches": 329789,
          "wr": 50.4,
          "adjWr": 50.4,
          "pickRate": 26.5,
          "banRate": 3.1,
          "presence": 29.6,
          "partial": false
        },
        {
          "week": "2026-10-18",
          "bucket": 1792281600,
          "matches": 417887,
          "wr": 51.9,
          "adjWr": 51.9,
          "pickRate": 26.8,
          "banRate": 3.4,
          "presence": 30.2,
          "partial": false
        },
        {
          "week": "2026-10-25",
          "bucket": 1792886400,
          "matches": 530101,
          "wr": 52,
          "adjWr": 52,
          "pickRate": 31,
          "banRate": 3.7,
          "presence": 34.7,
          "partial": false
        },
        {
          "week": "2026-11-01",
          "bucket": 1793491200,
          "matches": 617767,
          "wr": 52.4,
          "adjWr": 52.4,
          "pickRate": 34.6,
          "banRate": 3.4,
          "presence": 38,
          "partial": false
        },
        {
          "week": "2026-11-08",
          "bucket": 1794096000,
          "matches": 611368,
          "wr": 51.8,
          "adjWr": 51.8,
          "pickRate": 33.9,
          "banRate": 3.4,
          "presence": 37.3,
          "partial": false
        },
        {
          "week": "2026-11-15",
          "bucket": 1794700800,
          "matches": 590296,
          "wr": 51.8,
          "adjWr": 51.8,
          "pickRate": 34.7,
          "banRate": 3.3,
          "presence": 38,
          "partial": false
        },
        {
          "week": "2026-11-22",
          "bucket": 1795305600,
          "matches": 575222,
          "wr": 51.3,
          "adjWr": 51.3,
          "pickRate": 34,
          "banRate": 3.1,
          "presence": 37.1,
          "partial": false
        },
        {
          "week": "2026-11-29",
          "bucket": 1795910400,
          "matches": 599185,
          "wr": 51.7,
          "adjWr": 51.7,
          "pickRate": 34.5,
          "banRate": 3.2,
          "presence": 37.7,
          "partial": false
        },
        {
          "week": "2026-12-06",
          "bucket": 1796515200,
          "matches": 573886,
          "wr": 51.6,
          "adjWr": 51.6,
          "pickRate": 34.7,
          "banRate": 3.1,
          "presence": 37.8,
          "partial": false
        },
        {
          "week": "2026-12-13",
          "bucket": 1797120000,
          "matches": 497172,
          "wr": 51.5,
          "adjWr": 51.5,
          "pickRate": 33.6,
          "banRate": 3.1,
          "presence": 36.7,
          "partial": false
        },
        {
          "week": "2026-12-20",
          "bucket": 1797724800,
          "matches": 73323,
          "wr": 51.7,
          "adjWr": 51.7,
          "pickRate": 33.5,
          "banRate": 3,
          "presence": 36.5,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": -0.9,
        "wrDelta": -0.1,
        "presence": 36.7,
        "previousPresence": 37.7,
        "wr": 51.5,
        "matches": 497172,
        "weeks": 12,
        "previousWeeks": 4
      },
      "counters": {
        "strong": [
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 57.5,
            "delta": 7.5,
            "matches": 127485,
            "confidence": "alta"
          },
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 57,
            "delta": 7,
            "matches": 172203,
            "confidence": "alta"
          },
          {
            "name": "Sinclair",
            "slug": "sinclair",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/magician_card.webp",
            "wr": 56.5,
            "delta": 6.5,
            "matches": 125709,
            "confidence": "alta"
          }
        ],
        "weak": [
          {
            "name": "Graves",
            "slug": "graves",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp",
            "wr": 44.2,
            "delta": -5.8,
            "matches": 432204,
            "confidence": "alta"
          },
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 45.4,
            "delta": -4.6,
            "matches": 325598,
            "confidence": "alta"
          },
          {
            "name": "Seven",
            "slug": "seven",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp",
            "wr": 45.5,
            "delta": -4.5,
            "matches": 359732,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 58.9,
          "delta": 5.1,
          "expected": 53.8,
          "matches": 137912,
          "confidence": "alta",
          "name": "Rat King",
          "slug": "rat-king",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp"
        },
        {
          "wr": 58.8,
          "delta": 4.4,
          "expected": 54.4,
          "matches": 208451,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 58.3,
          "delta": 4.3,
          "expected": 54,
          "matches": 176693,
          "confidence": "alta",
          "name": "Paige",
          "slug": "paige",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp"
        }
      ]
    },
    {
      "id": 77,
      "name": "Apollo",
      "slug": "apollo",
      "roleLabel": "Asesino / Duelista",
      "type": "assassin",
      "typeLabel": "Asesino",
      "tier": "B",
      "complexity": 2,
      "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/fencer_card.webp",
      "smallImage": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/fencer_sm.webp",
      "background": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/backgrounds/fencer_bg.webp",
      "stats": {
        "d7": {
          "matches": 353940,
          "wins": 177966,
          "losses": 175974,
          "bans": 114488,
          "decided": 353940,
          "wr": 50.3,
          "adjWr": 50.3,
          "pickRate": 26.6,
          "banRate": 10,
          "presence": 36.6,
          "confidence": "alta"
        },
        "d30": {
          "matches": 1832476,
          "wins": 905593,
          "losses": 926883,
          "bans": 692378,
          "decided": 1832476,
          "wr": 49.4,
          "adjWr": 49.4,
          "pickRate": 26.5,
          "banRate": 11.4,
          "presence": 37.9,
          "confidence": "alta"
        },
        "d90": {
          "matches": 5112379,
          "wins": 2526598,
          "losses": 2585781,
          "bans": 1403074,
          "decided": 5112379,
          "wr": 49.4,
          "adjWr": 49.4,
          "pickRate": 27.8,
          "banRate": 11.4,
          "presence": 39.2,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-09-27",
          "bucket": 1790467200,
          "matches": 182518,
          "wr": 50.2,
          "adjWr": 50.2,
          "pickRate": 29.3,
          "banRate": 10,
          "presence": 39.3,
          "partial": false
        },
        {
          "week": "2026-10-04",
          "bucket": 1791072000,
          "matches": 266315,
          "wr": 49,
          "adjWr": 49,
          "pickRate": 28.5,
          "banRate": 10.4,
          "presence": 38.9,
          "partial": false
        },
        {
          "week": "2026-10-11",
          "bucket": 1791676800,
          "matches": 349961,
          "wr": 49.2,
          "adjWr": 49.2,
          "pickRate": 28.1,
          "banRate": 10.7,
          "presence": 38.8,
          "partial": false
        },
        {
          "week": "2026-10-18",
          "bucket": 1792281600,
          "matches": 429980,
          "wr": 49.2,
          "adjWr": 49.2,
          "pickRate": 27.6,
          "banRate": 11.3,
          "presence": 38.9,
          "partial": false
        },
        {
          "week": "2026-10-25",
          "bucket": 1792886400,
          "matches": 511636,
          "wr": 48.8,
          "adjWr": 48.8,
          "pickRate": 29.9,
          "banRate": 11.8,
          "presence": 41.7,
          "partial": false
        },
        {
          "week": "2026-11-01",
          "bucket": 1793491200,
          "matches": 469604,
          "wr": 48.9,
          "adjWr": 48.9,
          "pickRate": 26.3,
          "banRate": 9.8,
          "presence": 36.1,
          "partial": false
        },
        {
          "week": "2026-11-08",
          "bucket": 1794096000,
          "matches": 530646,
          "wr": 50.1,
          "adjWr": 50.1,
          "pickRate": 29.4,
          "banRate": 11.7,
          "presence": 41.1,
          "partial": false
        },
        {
          "week": "2026-11-15",
          "bucket": 1794700800,
          "matches": 518201,
          "wr": 50,
          "adjWr": 50,
          "pickRate": 30.4,
          "banRate": 13.1,
          "presence": 43.5,
          "partial": false
        },
        {
          "week": "2026-11-22",
          "bucket": 1795305600,
          "matches": 511294,
          "wr": 49.2,
          "adjWr": 49.2,
          "pickRate": 30.2,
          "banRate": 13.6,
          "presence": 43.8,
          "partial": false
        },
        {
          "week": "2026-11-29",
          "bucket": 1795910400,
          "matches": 417383,
          "wr": 48.9,
          "adjWr": 48.9,
          "pickRate": 24,
          "banRate": 11.6,
          "presence": 35.6,
          "partial": false
        },
        {
          "week": "2026-12-06",
          "bucket": 1796515200,
          "matches": 410782,
          "wr": 49.3,
          "adjWr": 49.3,
          "pickRate": 24.8,
          "banRate": 10.4,
          "presence": 35.2,
          "partial": false
        },
        {
          "week": "2026-12-13",
          "bucket": 1797120000,
          "matches": 388795,
          "wr": 50.1,
          "adjWr": 50.1,
          "pickRate": 26.3,
          "banRate": 10,
          "presence": 36.3,
          "partial": false
        },
        {
          "week": "2026-12-20",
          "bucket": 1797724800,
          "matches": 58695,
          "wr": 50.7,
          "adjWr": 50.7,
          "pickRate": 26.9,
          "banRate": 9.9,
          "presence": 36.8,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": -3.2,
        "wrDelta": 0.8,
        "presence": 36.3,
        "previousPresence": 39.5,
        "wr": 50.1,
        "matches": 388795,
        "weeks": 12,
        "previousWeeks": 4
      },
      "counters": {
        "strong": [
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 55.4,
            "delta": 5.4,
            "matches": 105102,
            "confidence": "alta"
          },
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 54.8,
            "delta": 4.8,
            "matches": 174216,
            "confidence": "alta"
          },
          {
            "name": "Mina",
            "slug": "mina",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/vampirebat_card.webp",
            "wr": 54.4,
            "delta": 4.4,
            "matches": 359531,
            "confidence": "alta"
          }
        ],
        "weak": [
          {
            "name": "Graves",
            "slug": "graves",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp",
            "wr": 41.3,
            "delta": -8.7,
            "matches": 395188,
            "confidence": "alta"
          },
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 42.5,
            "delta": -7.5,
            "matches": 246544,
            "confidence": "alta"
          },
          {
            "name": "Seven",
            "slug": "seven",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp",
            "wr": 43.8,
            "delta": -6.2,
            "matches": 297436,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 57.4,
          "delta": 4.1,
          "expected": 53.3,
          "matches": 194901,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 56.6,
          "delta": 3.7,
          "expected": 52.9,
          "matches": 168026,
          "confidence": "alta",
          "name": "Paige",
          "slug": "paige",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp"
        },
        {
          "wr": 56.1,
          "delta": 3.5,
          "expected": 52.7,
          "matches": 175816,
          "confidence": "alta",
          "name": "Rat King",
          "slug": "rat-king",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp"
        }
      ]
    },
    {
      "id": 88,
      "name": "Baba",
      "slug": "baba",
      "roleLabel": "Mago / Control",
      "type": "mystic",
      "typeLabel": "Místico",
      "tier": "S",
      "complexity": 1,
      "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/baba_card.webp",
      "smallImage": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/baba_sm.webp",
      "background": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/backgrounds/baba_bg.webp",
      "stats": {
        "d7": {
          "matches": 108252,
          "wins": 58363,
          "losses": 49889,
          "bans": 45459,
          "decided": 108252,
          "wr": 53.9,
          "adjWr": 53.9,
          "pickRate": 8.1,
          "banRate": 4,
          "presence": 12.1,
          "confidence": "alta"
        },
        "d30": {
          "matches": 606621,
          "wins": 326115,
          "losses": 280506,
          "bans": 358801,
          "decided": 606621,
          "wr": 53.8,
          "adjWr": 53.8,
          "pickRate": 8.8,
          "banRate": 5.9,
          "presence": 14.7,
          "confidence": "alta"
        },
        "d90": {
          "matches": 2615987,
          "wins": 1407874,
          "losses": 1208113,
          "bans": 607561,
          "decided": 2615987,
          "wr": 53.8,
          "adjWr": 53.8,
          "pickRate": 14.2,
          "banRate": 4.9,
          "presence": 19.1,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-10-04",
          "bucket": 1791072000,
          "matches": 429042,
          "wr": 49.9,
          "adjWr": 49.9,
          "pickRate": 45.9,
          "banRate": 0,
          "presence": 45.9,
          "partial": false
        },
        {
          "week": "2026-10-11",
          "bucket": 1791676800,
          "matches": 422766,
          "wr": 55.7,
          "adjWr": 55.7,
          "pickRate": 34,
          "banRate": 0,
          "presence": 34,
          "partial": false
        },
        {
          "week": "2026-10-18",
          "bucket": 1792281600,
          "matches": 242340,
          "wr": 53.1,
          "adjWr": 53.1,
          "pickRate": 15.5,
          "banRate": 0,
          "presence": 15.5,
          "partial": false
        },
        {
          "week": "2026-10-25",
          "bucket": 1792886400,
          "matches": 240875,
          "wr": 53.8,
          "adjWr": 53.8,
          "pickRate": 14.1,
          "banRate": 0.4,
          "presence": 14.5,
          "partial": false
        },
        {
          "week": "2026-11-01",
          "bucket": 1793491200,
          "matches": 227223,
          "wr": 54.7,
          "adjWr": 54.7,
          "pickRate": 12.7,
          "banRate": 4.2,
          "presence": 16.9,
          "partial": false
        },
        {
          "week": "2026-11-08",
          "bucket": 1794096000,
          "matches": 238290,
          "wr": 55.2,
          "adjWr": 55.2,
          "pickRate": 13.2,
          "banRate": 6.6,
          "presence": 19.8,
          "partial": false
        },
        {
          "week": "2026-11-15",
          "bucket": 1794700800,
          "matches": 227039,
          "wr": 56.2,
          "adjWr": 56.2,
          "pickRate": 13.3,
          "banRate": 8.6,
          "presence": 21.9,
          "partial": false
        },
        {
          "week": "2026-11-22",
          "bucket": 1795305600,
          "matches": 186484,
          "wr": 54.6,
          "adjWr": 54.6,
          "pickRate": 11,
          "banRate": 9.1,
          "presence": 20.1,
          "partial": false
        },
        {
          "week": "2026-11-29",
          "bucket": 1795910400,
          "matches": 133969,
          "wr": 52.6,
          "adjWr": 52.6,
          "pickRate": 7.7,
          "banRate": 5.9,
          "presence": 13.6,
          "partial": false
        },
        {
          "week": "2026-12-06",
          "bucket": 1796515200,
          "matches": 130543,
          "wr": 53.4,
          "adjWr": 53.4,
          "pickRate": 7.9,
          "banRate": 4.7,
          "presence": 12.6,
          "partial": false
        },
        {
          "week": "2026-12-13",
          "bucket": 1797120000,
          "matches": 119445,
          "wr": 53.8,
          "adjWr": 53.8,
          "pickRate": 8.1,
          "banRate": 4.1,
          "presence": 12.2,
          "partial": false
        },
        {
          "week": "2026-12-20",
          "bucket": 1797724800,
          "matches": 17971,
          "wr": 53.6,
          "adjWr": 53.6,
          "pickRate": 8.2,
          "banRate": 3.9,
          "presence": 12.1,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": -4.9,
        "wrDelta": -0.4,
        "presence": 12.2,
        "previousPresence": 17.1,
        "wr": 53.8,
        "matches": 119445,
        "weeks": 11,
        "previousWeeks": 4
      },
      "counters": {
        "strong": [
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 59.4,
            "delta": 9.4,
            "matches": 57580,
            "confidence": "alta"
          },
          {
            "name": "Solomon",
            "slug": "solomon",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/chessmaster_card.webp",
            "wr": 59.3,
            "delta": 9.3,
            "matches": 112028,
            "confidence": "alta"
          },
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 59.2,
            "delta": 9.2,
            "matches": 87378,
            "confidence": "alta"
          }
        ],
        "weak": [
          {
            "name": "Rat King",
            "slug": "rat-king",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp",
            "wr": 45.9,
            "delta": -4.1,
            "matches": 258406,
            "confidence": "alta"
          },
          {
            "name": "Seven",
            "slug": "seven",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp",
            "wr": 47.6,
            "delta": -2.4,
            "matches": 154636,
            "confidence": "alta"
          },
          {
            "name": "Graves",
            "slug": "graves",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp",
            "wr": 47.6,
            "delta": -2.4,
            "matches": 186323,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 61.2,
          "delta": 5.7,
          "expected": 55.5,
          "matches": 104730,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 59.4,
          "delta": 5.6,
          "expected": 53.8,
          "matches": 25467,
          "confidence": "alta",
          "name": "Kelvin",
          "slug": "kelvin",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/kelvin_card.webp"
        },
        {
          "wr": 60.5,
          "delta": 5.4,
          "expected": 55.1,
          "matches": 70282,
          "confidence": "alta",
          "name": "Paige",
          "slug": "paige",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp"
        }
      ]
    },
    {
      "id": 15,
      "name": "Bebop",
      "slug": "bebop",
      "roleLabel": "Iniciador / Bruiser",
      "type": "brawler",
      "typeLabel": "Tanque / Bruiser",
      "tier": "B",
      "complexity": 2,
      "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bebop_card.webp",
      "smallImage": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bebop_sm.webp",
      "background": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/backgrounds/bebop_bg.webp",
      "stats": {
        "d7": {
          "matches": 611031,
          "wins": 294785,
          "losses": 316246,
          "bans": 153546,
          "decided": 611031,
          "wr": 48.2,
          "adjWr": 48.2,
          "pickRate": 45.9,
          "banRate": 13.4,
          "presence": 59.3,
          "confidence": "alta"
        },
        "d30": {
          "matches": 3030647,
          "wins": 1462817,
          "losses": 1567830,
          "bans": 725940,
          "decided": 3030647,
          "wr": 48.3,
          "adjWr": 48.3,
          "pickRate": 43.8,
          "banRate": 11.9,
          "presence": 55.7,
          "confidence": "alta"
        },
        "d90": {
          "matches": 7431284,
          "wins": 3587198,
          "losses": 3844086,
          "bans": 1437643,
          "decided": 7431284,
          "wr": 48.3,
          "adjWr": 48.3,
          "pickRate": 40.4,
          "banRate": 11.7,
          "presence": 52.1,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-09-27",
          "bucket": 1790467200,
          "matches": 268390,
          "wr": 47.6,
          "adjWr": 47.6,
          "pickRate": 43.1,
          "banRate": 12.5,
          "presence": 55.6,
          "partial": false
        },
        {
          "week": "2026-10-04",
          "bucket": 1791072000,
          "matches": 345667,
          "wr": 47.6,
          "adjWr": 47.6,
          "pickRate": 37,
          "banRate": 12.4,
          "presence": 49.4,
          "partial": false
        },
        {
          "week": "2026-10-11",
          "bucket": 1791676800,
          "matches": 427809,
          "wr": 48.3,
          "adjWr": 48.3,
          "pickRate": 34.4,
          "banRate": 12.2,
          "presence": 46.6,
          "partial": false
        },
        {
          "week": "2026-10-18",
          "bucket": 1792281600,
          "matches": 534594,
          "wr": 48.5,
          "adjWr": 48.6,
          "pickRate": 34.3,
          "banRate": 12.5,
          "presence": 46.8,
          "partial": false
        },
        {
          "week": "2026-10-25",
          "bucket": 1792886400,
          "matches": 632855,
          "wr": 48.4,
          "adjWr": 48.4,
          "pickRate": 37,
          "banRate": 12.5,
          "presence": 49.5,
          "partial": false
        },
        {
          "week": "2026-11-01",
          "bucket": 1793491200,
          "matches": 720760,
          "wr": 48.5,
          "adjWr": 48.5,
          "pickRate": 40.4,
          "banRate": 10.7,
          "presence": 51.1,
          "partial": false
        },
        {
          "week": "2026-11-08",
          "bucket": 1794096000,
          "matches": 718997,
          "wr": 48.5,
          "adjWr": 48.5,
          "pickRate": 39.8,
          "banRate": 11,
          "presence": 50.8,
          "partial": false
        },
        {
          "week": "2026-11-15",
          "bucket": 1794700800,
          "matches": 696726,
          "wr": 48.3,
          "adjWr": 48.3,
          "pickRate": 40.9,
          "banRate": 10.6,
          "presence": 51.5,
          "partial": false
        },
        {
          "week": "2026-11-22",
          "bucket": 1795305600,
          "matches": 706650,
          "wr": 48.4,
          "adjWr": 48.4,
          "pickRate": 41.7,
          "banRate": 10.5,
          "presence": 52.2,
          "partial": false
        },
        {
          "week": "2026-11-29",
          "bucket": 1795910400,
          "matches": 741287,
          "wr": 48.2,
          "adjWr": 48.2,
          "pickRate": 42.7,
          "banRate": 11.5,
          "presence": 54.2,
          "partial": false
        },
        {
          "week": "2026-12-06",
          "bucket": 1796515200,
          "matches": 742487,
          "wr": 48.3,
          "adjWr": 48.3,
          "pickRate": 44.9,
          "banRate": 12.3,
          "presence": 57.2,
          "partial": false
        },
        {
          "week": "2026-12-13",
          "bucket": 1797120000,
          "matches": 677318,
          "wr": 48.2,
          "adjWr": 48.2,
          "pickRate": 45.8,
          "banRate": 13.2,
          "presence": 59,
          "partial": false
        },
        {
          "week": "2026-12-20",
          "bucket": 1797724800,
          "matches": 100920,
          "wr": 48.2,
          "adjWr": 48.2,
          "pickRate": 46.2,
          "banRate": 13.7,
          "presence": 59.9,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": 5.2,
        "wrDelta": -0.1,
        "presence": 59,
        "previousPresence": 53.8,
        "wr": 48.2,
        "matches": 677318,
        "weeks": 12,
        "previousWeeks": 4
      },
      "counters": {
        "strong": [
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 53.6,
            "delta": 3.6,
            "matches": 139367,
            "confidence": "alta"
          },
          {
            "name": "Mina",
            "slug": "mina",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/vampirebat_card.webp",
            "wr": 53.2,
            "delta": 3.2,
            "matches": 526990,
            "confidence": "alta"
          },
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 53.1,
            "delta": 3.1,
            "matches": 256258,
            "confidence": "alta"
          }
        ],
        "weak": [
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 41.6,
            "delta": -8.4,
            "matches": 347783,
            "confidence": "alta"
          },
          {
            "name": "Graves",
            "slug": "graves",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp",
            "wr": 42.2,
            "delta": -7.8,
            "matches": 583603,
            "confidence": "alta"
          },
          {
            "name": "Rat King",
            "slug": "rat-king",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp",
            "wr": 42.5,
            "delta": -7.5,
            "matches": 570039,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 56.4,
          "delta": 3.6,
          "expected": 52.8,
          "matches": 236025,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 53.8,
          "delta": 1.8,
          "expected": 52,
          "matches": 263121,
          "confidence": "alta",
          "name": "Seven",
          "slug": "seven",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp"
        },
        {
          "wr": 52.5,
          "delta": 1.4,
          "expected": 51.2,
          "matches": 335809,
          "confidence": "alta",
          "name": "Haze",
          "slug": "haze",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/haze_card.webp"
        }
      ]
    },
    {
      "id": 72,
      "name": "Billy",
      "slug": "billy",
      "roleLabel": "Bruiser / Caos",
      "type": "brawler",
      "typeLabel": "Tanque / Bruiser",
      "tier": "B",
      "complexity": 3,
      "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/punkgoat_card.webp",
      "smallImage": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/punkgoat_sm.webp",
      "background": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/backgrounds/billy_bg.webp",
      "stats": {
        "d7": {
          "matches": 491028,
          "wins": 240365,
          "losses": 250663,
          "bans": 29738,
          "decided": 491028,
          "wr": 49,
          "adjWr": 49,
          "pickRate": 36.9,
          "banRate": 2.6,
          "presence": 39.5,
          "confidence": "alta"
        },
        "d30": {
          "matches": 2650025,
          "wins": 1295993,
          "losses": 1354032,
          "bans": 164510,
          "decided": 2650025,
          "wr": 48.9,
          "adjWr": 48.9,
          "pickRate": 38.3,
          "banRate": 2.7,
          "presence": 41,
          "confidence": "alta"
        },
        "d90": {
          "matches": 6600093,
          "wins": 3203858,
          "losses": 3396235,
          "bans": 327639,
          "decided": 6600093,
          "wr": 48.5,
          "adjWr": 48.5,
          "pickRate": 35.9,
          "banRate": 2.7,
          "presence": 38.6,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-09-27",
          "bucket": 1790467200,
          "matches": 216765,
          "wr": 47.9,
          "adjWr": 47.9,
          "pickRate": 34.8,
          "banRate": 2,
          "presence": 36.8,
          "partial": false
        },
        {
          "week": "2026-10-04",
          "bucket": 1791072000,
          "matches": 279536,
          "wr": 46,
          "adjWr": 46,
          "pickRate": 29.9,
          "banRate": 2.3,
          "presence": 32.2,
          "partial": false
        },
        {
          "week": "2026-10-11",
          "bucket": 1791676800,
          "matches": 378488,
          "wr": 46.8,
          "adjWr": 46.8,
          "pickRate": 30.4,
          "banRate": 2.5,
          "presence": 32.9,
          "partial": false
        },
        {
          "week": "2026-10-18",
          "bucket": 1792281600,
          "matches": 466591,
          "wr": 48.1,
          "adjWr": 48.1,
          "pickRate": 29.9,
          "banRate": 2.6,
          "presence": 32.5,
          "partial": false
        },
        {
          "week": "2026-10-25",
          "bucket": 1792886400,
          "matches": 568553,
          "wr": 48.5,
          "adjWr": 48.5,
          "pickRate": 33.2,
          "banRate": 2.8,
          "presence": 36,
          "partial": false
        },
        {
          "week": "2026-11-01",
          "bucket": 1793491200,
          "matches": 656283,
          "wr": 49.1,
          "adjWr": 49.1,
          "pickRate": 36.8,
          "banRate": 2.6,
          "presence": 39.4,
          "partial": false
        },
        {
          "week": "2026-11-08",
          "bucket": 1794096000,
          "matches": 687487,
          "wr": 48.7,
          "adjWr": 48.7,
          "pickRate": 38.1,
          "banRate": 2.6,
          "presence": 40.7,
          "partial": false
        },
        {
          "week": "2026-11-15",
          "bucket": 1794700800,
          "matches": 667741,
          "wr": 49,
          "adjWr": 49,
          "pickRate": 39.2,
          "banRate": 2.7,
          "presence": 41.9,
          "partial": false
        },
        {
          "week": "2026-11-22",
          "bucket": 1795305600,
          "matches": 675413,
          "wr": 48.8,
          "adjWr": 48.8,
          "pickRate": 39.9,
          "banRate": 2.7,
          "presence": 42.6,
          "partial": false
        },
        {
          "week": "2026-11-29",
          "bucket": 1795910400,
          "matches": 661336,
          "wr": 49,
          "adjWr": 49,
          "pickRate": 38.1,
          "banRate": 2.8,
          "presence": 40.9,
          "partial": false
        },
        {
          "week": "2026-12-06",
          "bucket": 1796515200,
          "matches": 628983,
          "wr": 48.8,
          "adjWr": 48.8,
          "pickRate": 38,
          "banRate": 2.7,
          "presence": 40.7,
          "partial": false
        },
        {
          "week": "2026-12-13",
          "bucket": 1797120000,
          "matches": 549223,
          "wr": 48.9,
          "adjWr": 48.9,
          "pickRate": 37.2,
          "banRate": 2.6,
          "presence": 39.8,
          "partial": false
        },
        {
          "week": "2026-12-20",
          "bucket": 1797724800,
          "matches": 78409,
          "wr": 48.7,
          "adjWr": 48.7,
          "pickRate": 35.9,
          "banRate": 2.5,
          "presence": 38.4,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": -1.7,
        "wrDelta": 0,
        "presence": 39.8,
        "previousPresence": 41.5,
        "wr": 48.9,
        "matches": 549223,
        "weeks": 12,
        "previousWeeks": 4
      },
      "counters": {
        "strong": [
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 54.7,
            "delta": 4.7,
            "matches": 142547,
            "confidence": "alta"
          },
          {
            "name": "Sinclair",
            "slug": "sinclair",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/magician_card.webp",
            "wr": 54.1,
            "delta": 4.1,
            "matches": 140632,
            "confidence": "alta"
          },
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 53.8,
            "delta": 3.8,
            "matches": 154708,
            "confidence": "alta"
          }
        ],
        "weak": [
          {
            "name": "Graves",
            "slug": "graves",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp",
            "wr": 40.8,
            "delta": -9.2,
            "matches": 497391,
            "confidence": "alta"
          },
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 42.1,
            "delta": -7.9,
            "matches": 402469,
            "confidence": "alta"
          },
          {
            "name": "Seven",
            "slug": "seven",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp",
            "wr": 42.7,
            "delta": -7.3,
            "matches": 466534,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 56,
          "delta": 3.5,
          "expected": 52.5,
          "matches": 206141,
          "confidence": "alta",
          "name": "Paige",
          "slug": "paige",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp"
        },
        {
          "wr": 55.3,
          "delta": 3.3,
          "expected": 52.1,
          "matches": 206654,
          "confidence": "alta",
          "name": "Seven",
          "slug": "seven",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp"
        },
        {
          "wr": 55.3,
          "delta": 3.1,
          "expected": 52.2,
          "matches": 186910,
          "confidence": "alta",
          "name": "Rat King",
          "slug": "rat-king",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp"
        }
      ]
    },
    {
      "id": 16,
      "name": "Calico",
      "slug": "calico",
      "roleLabel": "Asesina / Sigilo",
      "type": "assassin",
      "typeLabel": "Asesino",
      "tier": "B",
      "complexity": 2,
      "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/nano_card.webp",
      "smallImage": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/nano_sm.webp",
      "background": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/backgrounds/calico_bg.webp",
      "stats": {
        "d7": {
          "matches": 267938,
          "wins": 132614,
          "losses": 135324,
          "bans": 30463,
          "decided": 267938,
          "wr": 49.5,
          "adjWr": 49.5,
          "pickRate": 20.1,
          "banRate": 2.7,
          "presence": 22.8,
          "confidence": "alta"
        },
        "d30": {
          "matches": 1373783,
          "wins": 676270,
          "losses": 697513,
          "bans": 136178,
          "decided": 1373783,
          "wr": 49.2,
          "adjWr": 49.2,
          "pickRate": 19.8,
          "banRate": 2.2,
          "presence": 22,
          "confidence": "alta"
        },
        "d90": {
          "matches": 3210375,
          "wins": 1562718,
          "losses": 1647657,
          "bans": 286411,
          "decided": 3210375,
          "wr": 48.7,
          "adjWr": 48.7,
          "pickRate": 17.5,
          "banRate": 2.3,
          "presence": 19.8,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-09-27",
          "bucket": 1790467200,
          "matches": 142996,
          "wr": 49.6,
          "adjWr": 49.6,
          "pickRate": 22.9,
          "banRate": 4.5,
          "presence": 27.4,
          "partial": false
        },
        {
          "week": "2026-10-04",
          "bucket": 1791072000,
          "matches": 160460,
          "wr": 47.4,
          "adjWr": 47.4,
          "pickRate": 17.2,
          "banRate": 3.9,
          "presence": 21.1,
          "partial": false
        },
        {
          "week": "2026-10-11",
          "bucket": 1791676800,
          "matches": 180397,
          "wr": 48.1,
          "adjWr": 48.1,
          "pickRate": 14.5,
          "banRate": 3.5,
          "presence": 18,
          "partial": false
        },
        {
          "week": "2026-10-18",
          "bucket": 1792281600,
          "matches": 207287,
          "wr": 47.8,
          "adjWr": 47.8,
          "pickRate": 13.3,
          "banRate": 3.1,
          "presence": 16.4,
          "partial": false
        },
        {
          "week": "2026-10-25",
          "bucket": 1792886400,
          "matches": 249384,
          "wr": 47.8,
          "adjWr": 47.8,
          "pickRate": 14.6,
          "banRate": 2.7,
          "presence": 17.3,
          "partial": false
        },
        {
          "week": "2026-11-01",
          "bucket": 1793491200,
          "matches": 292675,
          "wr": 48.5,
          "adjWr": 48.5,
          "pickRate": 16.4,
          "banRate": 2.1,
          "presence": 18.5,
          "partial": false
        },
        {
          "week": "2026-11-08",
          "bucket": 1794096000,
          "matches": 291990,
          "wr": 48.2,
          "adjWr": 48.2,
          "pickRate": 16.2,
          "banRate": 2,
          "presence": 18.2,
          "partial": false
        },
        {
          "week": "2026-11-15",
          "bucket": 1794700800,
          "matches": 270375,
          "wr": 47.7,
          "adjWr": 47.7,
          "pickRate": 15.9,
          "banRate": 1.8,
          "presence": 17.7,
          "partial": false
        },
        {
          "week": "2026-11-22",
          "bucket": 1795305600,
          "matches": 284064,
          "wr": 48.2,
          "adjWr": 48.2,
          "pickRate": 16.8,
          "banRate": 1.7,
          "presence": 18.5,
          "partial": false
        },
        {
          "week": "2026-11-29",
          "bucket": 1795910400,
          "matches": 357562,
          "wr": 49.6,
          "adjWr": 49.6,
          "pickRate": 20.6,
          "banRate": 2.1,
          "presence": 22.7,
          "partial": false
        },
        {
          "week": "2026-12-06",
          "bucket": 1796515200,
          "matches": 366687,
          "wr": 49.6,
          "adjWr": 49.6,
          "pickRate": 22.2,
          "banRate": 2.5,
          "presence": 24.7,
          "partial": false
        },
        {
          "week": "2026-12-13",
          "bucket": 1797120000,
          "matches": 298447,
          "wr": 49.5,
          "adjWr": 49.5,
          "pickRate": 20.2,
          "banRate": 2.6,
          "presence": 22.8,
          "partial": false
        },
        {
          "week": "2026-12-20",
          "bucket": 1797724800,
          "matches": 43490,
          "wr": 49.2,
          "adjWr": 49.2,
          "pickRate": 19.9,
          "banRate": 2.7,
          "presence": 22.6,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": 1.9,
        "wrDelta": 0.7,
        "presence": 22.8,
        "previousPresence": 20.9,
        "wr": 49.5,
        "matches": 298447,
        "weeks": 12,
        "previousWeeks": 4
      },
      "counters": {
        "strong": [
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 55.4,
            "delta": 5.4,
            "matches": 68055,
            "confidence": "alta"
          },
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 54,
            "delta": 4,
            "matches": 88089,
            "confidence": "alta"
          },
          {
            "name": "Mina",
            "slug": "mina",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/vampirebat_card.webp",
            "wr": 53.4,
            "delta": 3.4,
            "matches": 214422,
            "confidence": "alta"
          }
        ],
        "weak": [
          {
            "name": "Graves",
            "slug": "graves",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp",
            "wr": 41.3,
            "delta": -8.7,
            "matches": 232751,
            "confidence": "alta"
          },
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 42.4,
            "delta": -7.6,
            "matches": 163547,
            "confidence": "alta"
          },
          {
            "name": "Seven",
            "slug": "seven",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp",
            "wr": 43.7,
            "delta": -6.3,
            "matches": 185858,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 55.3,
          "delta": 3,
          "expected": 52.3,
          "matches": 80854,
          "confidence": "alta",
          "name": "Rat King",
          "slug": "rat-king",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp"
        },
        {
          "wr": 55.7,
          "delta": 2.8,
          "expected": 53,
          "matches": 100983,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 54.7,
          "delta": 2.5,
          "expected": 52.2,
          "matches": 122915,
          "confidence": "alta",
          "name": "Seven",
          "slug": "seven",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp"
        }
      ]
    },
    {
      "id": 81,
      "name": "Celeste",
      "slug": "celeste",
      "roleLabel": "Mago / Soporte",
      "type": "mystic",
      "typeLabel": "Místico",
      "tier": "B",
      "complexity": 2,
      "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/unicorn_card.webp",
      "smallImage": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/unicorn_sm.webp",
      "background": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/backgrounds/unicorn_bg.webp",
      "stats": {
        "d7": {
          "matches": 422408,
          "wins": 205079,
          "losses": 217329,
          "bans": 36436,
          "decided": 422408,
          "wr": 48.5,
          "adjWr": 48.6,
          "pickRate": 31.7,
          "banRate": 3.2,
          "presence": 34.9,
          "confidence": "alta"
        },
        "d30": {
          "matches": 2268363,
          "wins": 1098586,
          "losses": 1169777,
          "bans": 197099,
          "decided": 2268363,
          "wr": 48.4,
          "adjWr": 48.4,
          "pickRate": 32.7,
          "banRate": 3.2,
          "presence": 35.9,
          "confidence": "alta"
        },
        "d90": {
          "matches": 5990809,
          "wins": 2891768,
          "losses": 3099041,
          "bans": 563395,
          "decided": 5990809,
          "wr": 48.3,
          "adjWr": 48.3,
          "pickRate": 32.6,
          "banRate": 4.6,
          "presence": 37.2,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-09-27",
          "bucket": 1790467200,
          "matches": 203892,
          "wr": 48.9,
          "adjWr": 48.9,
          "pickRate": 32.7,
          "banRate": 12.1,
          "presence": 44.8,
          "partial": false
        },
        {
          "week": "2026-10-04",
          "bucket": 1791072000,
          "matches": 309305,
          "wr": 48.8,
          "adjWr": 48.8,
          "pickRate": 33.1,
          "banRate": 9.9,
          "presence": 43,
          "partial": false
        },
        {
          "week": "2026-10-11",
          "bucket": 1791676800,
          "matches": 423761,
          "wr": 48.9,
          "adjWr": 48.9,
          "pickRate": 34.1,
          "banRate": 8.2,
          "presence": 42.3,
          "partial": false
        },
        {
          "week": "2026-10-18",
          "bucket": 1792281600,
          "matches": 527226,
          "wr": 48.6,
          "adjWr": 48.6,
          "pickRate": 33.8,
          "banRate": 7.7,
          "presence": 41.5,
          "partial": false
        },
        {
          "week": "2026-10-25",
          "bucket": 1792886400,
          "matches": 600897,
          "wr": 48.2,
          "adjWr": 48.2,
          "pickRate": 35.1,
          "banRate": 7.3,
          "presence": 42.4,
          "partial": false
        },
        {
          "week": "2026-11-01",
          "bucket": 1793491200,
          "matches": 569566,
          "wr": 47.9,
          "adjWr": 47.9,
          "pickRate": 31.9,
          "banRate": 5.4,
          "presence": 37.3,
          "partial": false
        },
        {
          "week": "2026-11-08",
          "bucket": 1794096000,
          "matches": 538324,
          "wr": 47.5,
          "adjWr": 47.5,
          "pickRate": 29.8,
          "banRate": 4.5,
          "presence": 34.3,
          "partial": false
        },
        {
          "week": "2026-11-15",
          "bucket": 1794700800,
          "matches": 522447,
          "wr": 47.3,
          "adjWr": 47.3,
          "pickRate": 30.7,
          "banRate": 3.7,
          "presence": 34.4,
          "partial": false
        },
        {
          "week": "2026-11-22",
          "bucket": 1795305600,
          "matches": 535107,
          "wr": 47.7,
          "adjWr": 47.7,
          "pickRate": 31.6,
          "banRate": 3.3,
          "presence": 34.9,
          "partial": false
        },
        {
          "week": "2026-11-29",
          "bucket": 1795910400,
          "matches": 591610,
          "wr": 48.7,
          "adjWr": 48.7,
          "pickRate": 34.1,
          "banRate": 3.2,
          "presence": 37.3,
          "partial": false
        },
        {
          "week": "2026-12-06",
          "bucket": 1796515200,
          "matches": 554500,
          "wr": 48.8,
          "adjWr": 48.8,
          "pickRate": 33.5,
          "banRate": 3.2,
          "presence": 36.7,
          "partial": false
        },
        {
          "week": "2026-12-13",
          "bucket": 1797120000,
          "matches": 472826,
          "wr": 48.5,
          "adjWr": 48.5,
          "pickRate": 32,
          "banRate": 3.2,
          "presence": 35.2,
          "partial": false
        },
        {
          "week": "2026-12-20",
          "bucket": 1797724800,
          "matches": 69156,
          "wr": 48.8,
          "adjWr": 48.8,
          "pickRate": 31.6,
          "banRate": 3.1,
          "presence": 34.7,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": -0.6,
        "wrDelta": 0.4,
        "presence": 35.2,
        "previousPresence": 35.8,
        "wr": 48.5,
        "matches": 472826,
        "weeks": 12,
        "previousWeeks": 4
      },
      "counters": {
        "strong": [
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 54.2,
            "delta": 4.2,
            "matches": 201617,
            "confidence": "alta"
          },
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 53.9,
            "delta": 3.9,
            "matches": 122552,
            "confidence": "alta"
          },
          {
            "name": "Mina",
            "slug": "mina",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/vampirebat_card.webp",
            "wr": 53.5,
            "delta": 3.5,
            "matches": 461720,
            "confidence": "alta"
          }
        ],
        "weak": [
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 41.4,
            "delta": -8.6,
            "matches": 299881,
            "confidence": "alta"
          },
          {
            "name": "Rat King",
            "slug": "rat-king",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp",
            "wr": 42,
            "delta": -8,
            "matches": 482563,
            "confidence": "alta"
          },
          {
            "name": "Graves",
            "slug": "graves",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp",
            "wr": 42,
            "delta": -8,
            "matches": 488912,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 55.8,
          "delta": 3,
          "expected": 52.8,
          "matches": 238912,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 54.1,
          "delta": 2,
          "expected": 52.1,
          "matches": 245126,
          "confidence": "alta",
          "name": "Rat King",
          "slug": "rat-king",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp"
        },
        {
          "wr": 54,
          "delta": 1.7,
          "expected": 52.4,
          "matches": 207398,
          "confidence": "alta",
          "name": "Paige",
          "slug": "paige",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp"
        }
      ]
    },
    {
      "id": 78,
      "name": "Deadman Danny",
      "slug": "deadman-danny",
      "roleLabel": "Tirador / Movilidad",
      "type": "marksman",
      "typeLabel": "Tirador",
      "tier": "A",
      "complexity": 2,
      "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/deadpack_card.webp",
      "smallImage": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/deadpack_sm.webp",
      "background": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/backgrounds/deadpack_bg.webp",
      "stats": {
        "d7": {
          "matches": 239711,
          "wins": 122810,
          "losses": 116901,
          "bans": 254168,
          "decided": 239711,
          "wr": 51.2,
          "adjWr": 51.2,
          "pickRate": 18,
          "banRate": 22.2,
          "presence": 40.2,
          "confidence": "alta"
        },
        "d30": {
          "matches": 1339046,
          "wins": 694407,
          "losses": 644639,
          "bans": 1462874,
          "decided": 1339046,
          "wr": 51.9,
          "adjWr": 51.9,
          "pickRate": 19.3,
          "banRate": 24,
          "presence": 43.3,
          "confidence": "alta"
        },
        "d90": {
          "matches": 4778944,
          "wins": 2452315,
          "losses": 2326629,
          "bans": 2456012,
          "decided": 4778944,
          "wr": 51.3,
          "adjWr": 51.3,
          "pickRate": 26,
          "banRate": 19.9,
          "presence": 45.9,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-10-11",
          "bucket": 1791676800,
          "matches": 602346,
          "wr": 44.9,
          "adjWr": 44.9,
          "pickRate": 48.4,
          "banRate": 0,
          "presence": 48.4,
          "partial": false
        },
        {
          "week": "2026-10-18",
          "bucket": 1792281600,
          "matches": 841053,
          "wr": 50.2,
          "adjWr": 50.2,
          "pickRate": 53.9,
          "banRate": 0,
          "presence": 53.9,
          "partial": false
        },
        {
          "week": "2026-10-25",
          "bucket": 1792886400,
          "matches": 689700,
          "wr": 52.5,
          "adjWr": 52.5,
          "pickRate": 40.3,
          "banRate": 2.7,
          "presence": 43,
          "partial": false
        },
        {
          "week": "2026-11-01",
          "bucket": 1793491200,
          "matches": 510491,
          "wr": 54.4,
          "adjWr": 54.4,
          "pickRate": 28.6,
          "banRate": 22.7,
          "presence": 51.3,
          "partial": false
        },
        {
          "week": "2026-11-08",
          "bucket": 1794096000,
          "matches": 444726,
          "wr": 53.4,
          "adjWr": 53.4,
          "pickRate": 24.6,
          "banRate": 27,
          "presence": 51.6,
          "partial": false
        },
        {
          "week": "2026-11-15",
          "bucket": 1794700800,
          "matches": 383098,
          "wr": 53.5,
          "adjWr": 53.5,
          "pickRate": 22.5,
          "banRate": 26.8,
          "presence": 49.3,
          "partial": false
        },
        {
          "week": "2026-11-22",
          "bucket": 1795305600,
          "matches": 356660,
          "wr": 53.1,
          "adjWr": 53.1,
          "pickRate": 21.1,
          "banRate": 25.8,
          "presence": 46.9,
          "partial": false
        },
        {
          "week": "2026-11-29",
          "bucket": 1795910400,
          "matches": 336870,
          "wr": 51.6,
          "adjWr": 51.6,
          "pickRate": 19.4,
          "banRate": 24.6,
          "presence": 44,
          "partial": false
        },
        {
          "week": "2026-12-06",
          "bucket": 1796515200,
          "matches": 307282,
          "wr": 51.2,
          "adjWr": 51.2,
          "pickRate": 18.6,
          "banRate": 23.4,
          "presence": 42,
          "partial": false
        },
        {
          "week": "2026-12-13",
          "bucket": 1797120000,
          "matches": 268005,
          "wr": 51.3,
          "adjWr": 51.3,
          "pickRate": 18.1,
          "banRate": 22.4,
          "presence": 40.5,
          "partial": false
        },
        {
          "week": "2026-12-20",
          "bucket": 1797724800,
          "matches": 38713,
          "wr": 51,
          "adjWr": 51,
          "pickRate": 17.7,
          "banRate": 21.9,
          "presence": 39.6,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": -5,
        "wrDelta": -1,
        "presence": 40.5,
        "previousPresence": 45.6,
        "wr": 51.3,
        "matches": 268005,
        "weeks": 10,
        "previousWeeks": 4
      },
      "counters": {
        "strong": [
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 57.3,
            "delta": 7.3,
            "matches": 95431,
            "confidence": "alta"
          },
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 57,
            "delta": 7,
            "matches": 157477,
            "confidence": "alta"
          },
          {
            "name": "The Doorman",
            "slug": "the-doorman",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/doorman_card.webp",
            "wr": 56.2,
            "delta": 6.2,
            "matches": 143399,
            "confidence": "alta"
          }
        ],
        "weak": [
          {
            "name": "Graves",
            "slug": "graves",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp",
            "wr": 44.1,
            "delta": -5.9,
            "matches": 348135,
            "confidence": "alta"
          },
          {
            "name": "Rat King",
            "slug": "rat-king",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp",
            "wr": 45.1,
            "delta": -4.9,
            "matches": 436938,
            "confidence": "alta"
          },
          {
            "name": "Seven",
            "slug": "seven",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp",
            "wr": 45.3,
            "delta": -4.7,
            "matches": 284309,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 59.5,
          "delta": 5.3,
          "expected": 54.3,
          "matches": 164629,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 56.2,
          "delta": 3.7,
          "expected": 52.5,
          "matches": 141460,
          "confidence": "alta",
          "name": "Victor",
          "slug": "victor",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/frank_card.webp"
        },
        {
          "wr": 57.2,
          "delta": 3.4,
          "expected": 53.9,
          "matches": 134425,
          "confidence": "alta",
          "name": "Paige",
          "slug": "paige",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp"
        }
      ]
    },
    {
      "id": 64,
      "name": "Drifter",
      "slug": "drifter",
      "roleLabel": "Asesino / Vampiro",
      "type": "assassin",
      "typeLabel": "Asesino",
      "tier": "A",
      "complexity": 3,
      "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/drifter_card.webp",
      "smallImage": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/drifter_sm.webp",
      "background": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/backgrounds/drifter_bg.webp",
      "stats": {
        "d7": {
          "matches": 646350,
          "wins": 334750,
          "losses": 311600,
          "bans": 92541,
          "decided": 646350,
          "wr": 51.8,
          "adjWr": 51.8,
          "pickRate": 48.5,
          "banRate": 8.1,
          "presence": 56.6,
          "confidence": "alta"
        },
        "d30": {
          "matches": 3198871,
          "wins": 1647177,
          "losses": 1551694,
          "bans": 429363,
          "decided": 3198871,
          "wr": 51.5,
          "adjWr": 51.5,
          "pickRate": 46.2,
          "banRate": 7,
          "presence": 53.2,
          "confidence": "alta"
        },
        "d90": {
          "matches": 7799024,
          "wins": 3961277,
          "losses": 3837747,
          "bans": 815673,
          "decided": 7799024,
          "wr": 50.8,
          "adjWr": 50.8,
          "pickRate": 42.4,
          "banRate": 6.6,
          "presence": 49,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-09-27",
          "bucket": 1790467200,
          "matches": 286455,
          "wr": 50,
          "adjWr": 50,
          "pickRate": 46,
          "banRate": 4.9,
          "presence": 50.9,
          "partial": false
        },
        {
          "week": "2026-10-04",
          "bucket": 1791072000,
          "matches": 352901,
          "wr": 49.1,
          "adjWr": 49.1,
          "pickRate": 37.8,
          "banRate": 5.3,
          "presence": 43.1,
          "partial": false
        },
        {
          "week": "2026-10-11",
          "bucket": 1791676800,
          "matches": 440163,
          "wr": 50.6,
          "adjWr": 50.6,
          "pickRate": 35.4,
          "banRate": 5.8,
          "presence": 41.2,
          "partial": false
        },
        {
          "week": "2026-10-18",
          "bucket": 1792281600,
          "matches": 540863,
          "wr": 50.5,
          "adjWr": 50.5,
          "pickRate": 34.7,
          "banRate": 6.1,
          "presence": 40.8,
          "partial": false
        },
        {
          "week": "2026-10-25",
          "bucket": 1792886400,
          "matches": 654770,
          "wr": 50.4,
          "adjWr": 50.4,
          "pickRate": 38.2,
          "banRate": 6.4,
          "presence": 44.6,
          "partial": false
        },
        {
          "week": "2026-11-01",
          "bucket": 1793491200,
          "matches": 787420,
          "wr": 51,
          "adjWr": 51,
          "pickRate": 44.2,
          "banRate": 6.1,
          "presence": 50.3,
          "partial": false
        },
        {
          "week": "2026-11-08",
          "bucket": 1794096000,
          "matches": 770021,
          "wr": 50.1,
          "adjWr": 50.1,
          "pickRate": 42.6,
          "banRate": 6.5,
          "presence": 49.1,
          "partial": false
        },
        {
          "week": "2026-11-15",
          "bucket": 1794700800,
          "matches": 716482,
          "wr": 49.9,
          "adjWr": 49.9,
          "pickRate": 42.1,
          "banRate": 6.2,
          "presence": 48.3,
          "partial": false
        },
        {
          "week": "2026-11-22",
          "bucket": 1795305600,
          "matches": 723945,
          "wr": 50.4,
          "adjWr": 50.4,
          "pickRate": 42.7,
          "banRate": 6,
          "presence": 48.7,
          "partial": false
        },
        {
          "week": "2026-11-29",
          "bucket": 1795910400,
          "matches": 792789,
          "wr": 51.8,
          "adjWr": 51.8,
          "pickRate": 45.6,
          "banRate": 6.7,
          "presence": 52.3,
          "partial": false
        },
        {
          "week": "2026-12-06",
          "bucket": 1796515200,
          "matches": 797206,
          "wr": 51.9,
          "adjWr": 51.9,
          "pickRate": 48.2,
          "banRate": 7.5,
          "presence": 55.7,
          "partial": false
        },
        {
          "week": "2026-12-13",
          "bucket": 1797120000,
          "matches": 720015,
          "wr": 51.8,
          "adjWr": 51.8,
          "pickRate": 48.7,
          "banRate": 7.9,
          "presence": 56.6,
          "partial": false
        },
        {
          "week": "2026-12-20",
          "bucket": 1797724800,
          "matches": 103930,
          "wr": 51.8,
          "adjWr": 51.8,
          "pickRate": 47.5,
          "banRate": 8.2,
          "presence": 55.7,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": 5.4,
        "wrDelta": 0.8,
        "presence": 56.6,
        "previousPresence": 51.3,
        "wr": 51.8,
        "matches": 720015,
        "weeks": 12,
        "previousWeeks": 4
      },
      "counters": {
        "strong": [
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 57.1,
            "delta": 7.1,
            "matches": 180682,
            "confidence": "alta"
          },
          {
            "name": "Sinclair",
            "slug": "sinclair",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/magician_card.webp",
            "wr": 56.4,
            "delta": 6.4,
            "matches": 169031,
            "confidence": "alta"
          },
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 56.1,
            "delta": 6.1,
            "matches": 212518,
            "confidence": "alta"
          }
        ],
        "weak": [
          {
            "name": "Graves",
            "slug": "graves",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp",
            "wr": 43.6,
            "delta": -6.4,
            "matches": 569036,
            "confidence": "alta"
          },
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 44.5,
            "delta": -5.5,
            "matches": 422591,
            "confidence": "alta"
          },
          {
            "name": "Seven",
            "slug": "seven",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp",
            "wr": 45.3,
            "delta": -4.7,
            "matches": 532022,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 58.1,
          "delta": 4.9,
          "expected": 53.2,
          "matches": 259561,
          "confidence": "alta",
          "name": "Seven",
          "slug": "seven",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp"
        },
        {
          "wr": 58,
          "delta": 4.7,
          "expected": 53.4,
          "matches": 234413,
          "confidence": "alta",
          "name": "Rat King",
          "slug": "rat-king",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp"
        },
        {
          "wr": 58,
          "delta": 4.4,
          "expected": 53.6,
          "matches": 259548,
          "confidence": "alta",
          "name": "Paige",
          "slug": "paige",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp"
        }
      ]
    },
    {
      "id": 11,
      "name": "Dynamo",
      "slug": "dynamo",
      "roleLabel": "Iniciador / Soporte",
      "type": "healer",
      "typeLabel": "Versátil",
      "tier": "A",
      "complexity": 2,
      "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/sumo_card.webp",
      "smallImage": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/sumo_sm.webp",
      "background": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/backgrounds/dynamo_bg.webp",
      "stats": {
        "d7": {
          "matches": 391273,
          "wins": 206629,
          "losses": 184644,
          "bans": 42657,
          "decided": 391273,
          "wr": 52.8,
          "adjWr": 52.8,
          "pickRate": 29.4,
          "banRate": 3.7,
          "presence": 33.1,
          "confidence": "alta"
        },
        "d30": {
          "matches": 1946637,
          "wins": 1016582,
          "losses": 930055,
          "bans": 190591,
          "decided": 1946637,
          "wr": 52.2,
          "adjWr": 52.2,
          "pickRate": 28.1,
          "banRate": 3.1,
          "presence": 31.2,
          "confidence": "alta"
        },
        "d90": {
          "matches": 4647464,
          "wins": 2413352,
          "losses": 2234112,
          "bans": 376898,
          "decided": 4647464,
          "wr": 51.9,
          "adjWr": 51.9,
          "pickRate": 25.3,
          "banRate": 3.1,
          "presence": 28.4,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-09-27",
          "bucket": 1790467200,
          "matches": 184157,
          "wr": 52.4,
          "adjWr": 52.4,
          "pickRate": 29.6,
          "banRate": 4.9,
          "presence": 34.5,
          "partial": false
        },
        {
          "week": "2026-10-04",
          "bucket": 1791072000,
          "matches": 221081,
          "wr": 52.8,
          "adjWr": 52.8,
          "pickRate": 23.7,
          "banRate": 4.5,
          "presence": 28.2,
          "partial": false
        },
        {
          "week": "2026-10-11",
          "bucket": 1791676800,
          "matches": 268507,
          "wr": 51.4,
          "adjWr": 51.4,
          "pickRate": 21.6,
          "banRate": 3.9,
          "presence": 25.5,
          "partial": false
        },
        {
          "week": "2026-10-18",
          "bucket": 1792281600,
          "matches": 318887,
          "wr": 51.9,
          "adjWr": 51.9,
          "pickRate": 20.4,
          "banRate": 3.7,
          "presence": 24.1,
          "partial": false
        },
        {
          "week": "2026-10-25",
          "bucket": 1792886400,
          "matches": 354882,
          "wr": 51.5,
          "adjWr": 51.5,
          "pickRate": 20.7,
          "banRate": 3.3,
          "presence": 24,
          "partial": false
        },
        {
          "week": "2026-11-01",
          "bucket": 1793491200,
          "matches": 406504,
          "wr": 51.9,
          "adjWr": 51.9,
          "pickRate": 22.8,
          "banRate": 2.5,
          "presence": 25.3,
          "partial": false
        },
        {
          "week": "2026-11-08",
          "bucket": 1794096000,
          "matches": 453289,
          "wr": 51.6,
          "adjWr": 51.5,
          "pickRate": 25.1,
          "banRate": 2.6,
          "presence": 27.7,
          "partial": false
        },
        {
          "week": "2026-11-15",
          "bucket": 1794700800,
          "matches": 455914,
          "wr": 51.1,
          "adjWr": 51.1,
          "pickRate": 26.8,
          "banRate": 2.6,
          "presence": 29.4,
          "partial": false
        },
        {
          "week": "2026-11-22",
          "bucket": 1795305600,
          "matches": 446442,
          "wr": 51.4,
          "adjWr": 51.4,
          "pickRate": 26.3,
          "banRate": 2.6,
          "presence": 28.9,
          "partial": false
        },
        {
          "week": "2026-11-29",
          "bucket": 1795910400,
          "matches": 481271,
          "wr": 52.2,
          "adjWr": 52.2,
          "pickRate": 27.7,
          "banRate": 3,
          "presence": 30.7,
          "partial": false
        },
        {
          "week": "2026-12-06",
          "bucket": 1796515200,
          "matches": 482135,
          "wr": 52.5,
          "adjWr": 52.5,
          "pickRate": 29.1,
          "banRate": 3.3,
          "presence": 32.4,
          "partial": false
        },
        {
          "week": "2026-12-13",
          "bucket": 1797120000,
          "matches": 433405,
          "wr": 52.8,
          "adjWr": 52.8,
          "pickRate": 29.3,
          "banRate": 3.6,
          "presence": 32.9,
          "partial": false
        },
        {
          "week": "2026-12-20",
          "bucket": 1797724800,
          "matches": 64594,
          "wr": 53.1,
          "adjWr": 53.1,
          "pickRate": 29.6,
          "banRate": 3.9,
          "presence": 33.5,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": 2.5,
        "wrDelta": 1,
        "presence": 32.9,
        "previousPresence": 30.4,
        "wr": 52.8,
        "matches": 433405,
        "weeks": 12,
        "previousWeeks": 4
      },
      "counters": {
        "strong": [
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 58.1,
            "delta": 8.1,
            "matches": 109038,
            "confidence": "alta"
          },
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 57.1,
            "delta": 7.1,
            "matches": 123504,
            "confidence": "alta"
          },
          {
            "name": "The Doorman",
            "slug": "the-doorman",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/doorman_card.webp",
            "wr": 56.8,
            "delta": 6.8,
            "matches": 135900,
            "confidence": "alta"
          }
        ],
        "weak": [
          {
            "name": "Graves",
            "slug": "graves",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp",
            "wr": 45.3,
            "delta": -4.7,
            "matches": 316505,
            "confidence": "alta"
          },
          {
            "name": "Seven",
            "slug": "seven",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp",
            "wr": 45.4,
            "delta": -4.6,
            "matches": 327995,
            "confidence": "alta"
          },
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 45.9,
            "delta": -4.1,
            "matches": 375861,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 59.8,
          "delta": 5.6,
          "expected": 54.2,
          "matches": 37407,
          "confidence": "alta",
          "name": "Paige",
          "slug": "paige",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp"
        },
        {
          "wr": 59.5,
          "delta": 5,
          "expected": 54.6,
          "matches": 216380,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 58.6,
          "delta": 4.9,
          "expected": 53.8,
          "matches": 136868,
          "confidence": "alta",
          "name": "Seven",
          "slug": "seven",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp"
        }
      ]
    },
    {
      "id": 76,
      "name": "Graves",
      "slug": "graves",
      "roleLabel": "Nigromante / Zona",
      "type": "mystic",
      "typeLabel": "Místico",
      "tier": "S",
      "complexity": 2,
      "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp",
      "smallImage": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_sm.webp",
      "background": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/backgrounds/necro_bg.webp",
      "stats": {
        "d7": {
          "matches": 545504,
          "wins": 309822,
          "losses": 235682,
          "bans": 189359,
          "decided": 545504,
          "wr": 56.8,
          "adjWr": 56.8,
          "pickRate": 40.9,
          "banRate": 16.5,
          "presence": 57.4,
          "confidence": "alta"
        },
        "d30": {
          "matches": 2889398,
          "wins": 1647468,
          "losses": 1241930,
          "bans": 969694,
          "decided": 2889398,
          "wr": 57,
          "adjWr": 57,
          "pickRate": 41.7,
          "banRate": 15.9,
          "presence": 57.6,
          "confidence": "alta"
        },
        "d90": {
          "matches": 7956900,
          "wins": 4553672,
          "losses": 3403228,
          "bans": 2054972,
          "decided": 7956900,
          "wr": 57.2,
          "adjWr": 57.2,
          "pickRate": 43.3,
          "banRate": 16.7,
          "presence": 60,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-09-27",
          "bucket": 1790467200,
          "matches": 276909,
          "wr": 56.8,
          "adjWr": 56.8,
          "pickRate": 44.4,
          "banRate": 12.7,
          "presence": 57.1,
          "partial": false
        },
        {
          "week": "2026-10-04",
          "bucket": 1791072000,
          "matches": 415363,
          "wr": 56.6,
          "adjWr": 56.6,
          "pickRate": 44.4,
          "banRate": 13.6,
          "presence": 58,
          "partial": false
        },
        {
          "week": "2026-10-11",
          "bucket": 1791676800,
          "matches": 542084,
          "wr": 57.8,
          "adjWr": 57.8,
          "pickRate": 43.6,
          "banRate": 15.7,
          "presence": 59.3,
          "partial": false
        },
        {
          "week": "2026-10-18",
          "bucket": 1792281600,
          "matches": 725258,
          "wr": 57.7,
          "adjWr": 57.7,
          "pickRate": 46.5,
          "banRate": 18.4,
          "presence": 64.9,
          "partial": false
        },
        {
          "week": "2026-10-25",
          "bucket": 1792886400,
          "matches": 768180,
          "wr": 57.7,
          "adjWr": 57.7,
          "pickRate": 44.9,
          "banRate": 20.7,
          "presence": 65.6,
          "partial": false
        },
        {
          "week": "2026-11-01",
          "bucket": 1793491200,
          "matches": 780135,
          "wr": 57.3,
          "adjWr": 57.3,
          "pickRate": 43.7,
          "banRate": 17.1,
          "presence": 60.8,
          "partial": false
        },
        {
          "week": "2026-11-08",
          "bucket": 1794096000,
          "matches": 784678,
          "wr": 57.1,
          "adjWr": 57.1,
          "pickRate": 43.5,
          "banRate": 16.9,
          "presence": 60.4,
          "partial": false
        },
        {
          "week": "2026-11-15",
          "bucket": 1794700800,
          "matches": 732936,
          "wr": 57.3,
          "adjWr": 57.3,
          "pickRate": 43.1,
          "banRate": 16.2,
          "presence": 59.3,
          "partial": false
        },
        {
          "week": "2026-11-22",
          "bucket": 1795305600,
          "matches": 725339,
          "wr": 57.4,
          "adjWr": 57.4,
          "pickRate": 42.8,
          "banRate": 15.3,
          "presence": 58.1,
          "partial": false
        },
        {
          "week": "2026-11-29",
          "bucket": 1795910400,
          "matches": 714069,
          "wr": 56.9,
          "adjWr": 56.9,
          "pickRate": 41.1,
          "banRate": 15.7,
          "presence": 56.8,
          "partial": false
        },
        {
          "week": "2026-12-06",
          "bucket": 1796515200,
          "matches": 689513,
          "wr": 57,
          "adjWr": 57,
          "pickRate": 41.7,
          "banRate": 16.2,
          "presence": 57.9,
          "partial": false
        },
        {
          "week": "2026-12-13",
          "bucket": 1797120000,
          "matches": 610491,
          "wr": 56.9,
          "adjWr": 56.9,
          "pickRate": 41.3,
          "banRate": 16.5,
          "presence": 57.8,
          "partial": false
        },
        {
          "week": "2026-12-20",
          "bucket": 1797724800,
          "matches": 87944,
          "wr": 56.5,
          "adjWr": 56.5,
          "pickRate": 40.2,
          "banRate": 16.4,
          "presence": 56.6,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": -0.2,
        "wrDelta": -0.2,
        "presence": 57.8,
        "previousPresence": 58,
        "wr": 56.9,
        "matches": 610491,
        "weeks": 12,
        "previousWeeks": 4
      },
      "counters": {
        "strong": [
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 63.3,
            "delta": 13.3,
            "matches": 157526,
            "confidence": "alta"
          },
          {
            "name": "Silver",
            "slug": "silver",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/werewolf_card.webp",
            "wr": 62.5,
            "delta": 12.5,
            "matches": 418999,
            "confidence": "alta"
          },
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 62.5,
            "delta": 12.5,
            "matches": 265589,
            "confidence": "alta"
          }
        ],
        "weak": [
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 48.9,
            "delta": -1.1,
            "matches": 444332,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 63.9,
          "delta": 7.1,
          "expected": 56.8,
          "matches": 222463,
          "confidence": "alta",
          "name": "Paige",
          "slug": "paige",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp"
        },
        {
          "wr": 63.2,
          "delta": 6.7,
          "expected": 56.6,
          "matches": 394580,
          "confidence": "alta",
          "name": "Rat King",
          "slug": "rat-king",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp"
        },
        {
          "wr": 62.8,
          "delta": 6.4,
          "expected": 56.4,
          "matches": 270479,
          "confidence": "alta",
          "name": "Seven",
          "slug": "seven",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp"
        }
      ]
    },
    {
      "id": 17,
      "name": "Grey Talon",
      "slug": "grey-talon",
      "roleLabel": "Tirador / Control",
      "type": "mystic",
      "typeLabel": "Místico",
      "tier": "C",
      "complexity": 2,
      "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/archer_card.webp",
      "smallImage": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/archer_sm.webp",
      "background": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/backgrounds/grey_talon_bg.webp",
      "stats": {
        "d7": {
          "matches": 243963,
          "wins": 116345,
          "losses": 127618,
          "bans": 18037,
          "decided": 243963,
          "wr": 47.7,
          "adjWr": 47.7,
          "pickRate": 18.3,
          "banRate": 1.6,
          "presence": 19.9,
          "confidence": "alta"
        },
        "d30": {
          "matches": 1313848,
          "wins": 630888,
          "losses": 682960,
          "bans": 90168,
          "decided": 1313848,
          "wr": 48,
          "adjWr": 48,
          "pickRate": 19,
          "banRate": 1.5,
          "presence": 20.5,
          "confidence": "alta"
        },
        "d90": {
          "matches": 3364289,
          "wins": 1609068,
          "losses": 1755221,
          "bans": 186845,
          "decided": 3364289,
          "wr": 47.8,
          "adjWr": 47.8,
          "pickRate": 18.3,
          "banRate": 1.5,
          "presence": 19.8,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-09-27",
          "bucket": 1790467200,
          "matches": 107131,
          "wr": 47.8,
          "adjWr": 47.8,
          "pickRate": 17.2,
          "banRate": 1.4,
          "presence": 18.6,
          "partial": false
        },
        {
          "week": "2026-10-04",
          "bucket": 1791072000,
          "matches": 151411,
          "wr": 46.9,
          "adjWr": 46.9,
          "pickRate": 16.2,
          "banRate": 1.5,
          "presence": 17.7,
          "partial": false
        },
        {
          "week": "2026-10-11",
          "bucket": 1791676800,
          "matches": 189640,
          "wr": 47.6,
          "adjWr": 47.6,
          "pickRate": 15.2,
          "banRate": 1.7,
          "presence": 16.9,
          "partial": false
        },
        {
          "week": "2026-10-18",
          "bucket": 1792281600,
          "matches": 235423,
          "wr": 46.7,
          "adjWr": 46.7,
          "pickRate": 15.1,
          "banRate": 1.7,
          "presence": 16.8,
          "partial": false
        },
        {
          "week": "2026-10-25",
          "bucket": 1792886400,
          "matches": 296314,
          "wr": 47.4,
          "adjWr": 47.4,
          "pickRate": 17.3,
          "banRate": 1.6,
          "presence": 18.9,
          "partial": false
        },
        {
          "week": "2026-11-01",
          "bucket": 1793491200,
          "matches": 361304,
          "wr": 48.3,
          "adjWr": 48.3,
          "pickRate": 20.3,
          "banRate": 1.5,
          "presence": 21.8,
          "partial": false
        },
        {
          "week": "2026-11-08",
          "bucket": 1794096000,
          "matches": 365164,
          "wr": 48.1,
          "adjWr": 48.1,
          "pickRate": 20.2,
          "banRate": 1.5,
          "presence": 21.7,
          "partial": false
        },
        {
          "week": "2026-11-15",
          "bucket": 1794700800,
          "matches": 330264,
          "wr": 48,
          "adjWr": 48,
          "pickRate": 19.4,
          "banRate": 1.4,
          "presence": 20.8,
          "partial": false
        },
        {
          "week": "2026-11-22",
          "bucket": 1795305600,
          "matches": 318874,
          "wr": 48.2,
          "adjWr": 48.2,
          "pickRate": 18.8,
          "banRate": 1.3,
          "presence": 20.1,
          "partial": false
        },
        {
          "week": "2026-11-29",
          "bucket": 1795910400,
          "matches": 337917,
          "wr": 48.2,
          "adjWr": 48.2,
          "pickRate": 19.5,
          "banRate": 1.4,
          "presence": 20.9,
          "partial": false
        },
        {
          "week": "2026-12-06",
          "bucket": 1796515200,
          "matches": 318348,
          "wr": 47.9,
          "adjWr": 47.9,
          "pickRate": 19.2,
          "banRate": 1.5,
          "presence": 20.7,
          "partial": false
        },
        {
          "week": "2026-12-13",
          "bucket": 1797120000,
          "matches": 272207,
          "wr": 47.7,
          "adjWr": 47.7,
          "pickRate": 18.4,
          "banRate": 1.6,
          "presence": 20,
          "partial": false
        },
        {
          "week": "2026-12-20",
          "bucket": 1797724800,
          "matches": 38918,
          "wr": 47.8,
          "adjWr": 47.8,
          "pickRate": 17.8,
          "banRate": 1.6,
          "presence": 19.4,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": -0.6,
        "wrDelta": -0.4,
        "presence": 20,
        "previousPresence": 20.6,
        "wr": 47.7,
        "matches": 272207,
        "weeks": 12,
        "previousWeeks": 4
      },
      "counters": {
        "strong": [
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 54.2,
            "delta": 4.2,
            "matches": 134382,
            "confidence": "alta"
          },
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 53.2,
            "delta": 3.2,
            "matches": 67212,
            "confidence": "alta"
          },
          {
            "name": "Mina",
            "slug": "mina",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/vampirebat_card.webp",
            "wr": 53.1,
            "delta": 3.1,
            "matches": 232926,
            "confidence": "alta"
          }
        ],
        "weak": [
          {
            "name": "Graves",
            "slug": "graves",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp",
            "wr": 40.7,
            "delta": -9.3,
            "matches": 249085,
            "confidence": "alta"
          },
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 41.5,
            "delta": -8.5,
            "matches": 149069,
            "confidence": "alta"
          },
          {
            "name": "Rat King",
            "slug": "rat-king",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp",
            "wr": 42.2,
            "delta": -7.8,
            "matches": 260538,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 55.9,
          "delta": 3.4,
          "expected": 52.5,
          "matches": 103470,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 53.7,
          "delta": 1.9,
          "expected": 51.9,
          "matches": 116730,
          "confidence": "alta",
          "name": "Rat King",
          "slug": "rat-king",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp"
        },
        {
          "wr": 52.3,
          "delta": 1.6,
          "expected": 50.7,
          "matches": 92636,
          "confidence": "alta",
          "name": "Lady Geist",
          "slug": "lady-geist",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/spectre_card.webp"
        }
      ]
    },
    {
      "id": 13,
      "name": "Haze",
      "slug": "haze",
      "roleLabel": "Carry / Asesina",
      "type": "assassin",
      "typeLabel": "Asesino",
      "tier": "A",
      "complexity": 1,
      "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/haze_card.webp",
      "smallImage": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/haze_sm.webp",
      "background": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/backgrounds/haze_bg.webp",
      "stats": {
        "d7": {
          "matches": 598428,
          "wins": 325561,
          "losses": 272867,
          "bans": 207307,
          "decided": 598428,
          "wr": 54.4,
          "adjWr": 54.4,
          "pickRate": 44.9,
          "banRate": 18.1,
          "presence": 63,
          "confidence": "alta"
        },
        "d30": {
          "matches": 3079891,
          "wins": 1680257,
          "losses": 1399634,
          "bans": 981629,
          "decided": 3079891,
          "wr": 54.6,
          "adjWr": 54.6,
          "pickRate": 44.5,
          "banRate": 16.1,
          "presence": 60.6,
          "confidence": "alta"
        },
        "d90": {
          "matches": 8244981,
          "wins": 4456308,
          "losses": 3788673,
          "bans": 1853094,
          "decided": 8244981,
          "wr": 54,
          "adjWr": 54,
          "pickRate": 44.8,
          "banRate": 15,
          "presence": 59.8,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-09-27",
          "bucket": 1790467200,
          "matches": 313481,
          "wr": 53.8,
          "adjWr": 53.8,
          "pickRate": 50.3,
          "banRate": 11.2,
          "presence": 61.5,
          "partial": false
        },
        {
          "week": "2026-10-04",
          "bucket": 1791072000,
          "matches": 460236,
          "wr": 55.3,
          "adjWr": 55.3,
          "pickRate": 49.2,
          "banRate": 11.9,
          "presence": 61.1,
          "partial": false
        },
        {
          "week": "2026-10-11",
          "bucket": 1791676800,
          "matches": 548796,
          "wr": 54.1,
          "adjWr": 54.1,
          "pickRate": 44.1,
          "banRate": 14.7,
          "presence": 58.8,
          "partial": false
        },
        {
          "week": "2026-10-18",
          "bucket": 1792281600,
          "matches": 680438,
          "wr": 52.8,
          "adjWr": 52.8,
          "pickRate": 43.6,
          "banRate": 15.3,
          "presence": 58.9,
          "partial": false
        },
        {
          "week": "2026-10-25",
          "bucket": 1792886400,
          "matches": 743761,
          "wr": 53.2,
          "adjWr": 53.2,
          "pickRate": 43.4,
          "banRate": 14.7,
          "presence": 58.1,
          "partial": false
        },
        {
          "week": "2026-11-01",
          "bucket": 1793491200,
          "matches": 799890,
          "wr": 53.7,
          "adjWr": 53.7,
          "pickRate": 44.9,
          "banRate": 12.9,
          "presence": 57.8,
          "partial": false
        },
        {
          "week": "2026-11-08",
          "bucket": 1794096000,
          "matches": 801090,
          "wr": 53.9,
          "adjWr": 53.9,
          "pickRate": 44.4,
          "banRate": 14,
          "presence": 58.4,
          "partial": false
        },
        {
          "week": "2026-11-15",
          "bucket": 1794700800,
          "matches": 744208,
          "wr": 53.9,
          "adjWr": 53.9,
          "pickRate": 43.7,
          "banRate": 13.8,
          "presence": 57.5,
          "partial": false
        },
        {
          "week": "2026-11-22",
          "bucket": 1795305600,
          "matches": 737804,
          "wr": 54.4,
          "adjWr": 54.4,
          "pickRate": 43.5,
          "banRate": 13.4,
          "presence": 56.9,
          "partial": false
        },
        {
          "week": "2026-11-29",
          "bucket": 1795910400,
          "matches": 783485,
          "wr": 54.7,
          "adjWr": 54.7,
          "pickRate": 45.1,
          "banRate": 15.6,
          "presence": 60.7,
          "partial": false
        },
        {
          "week": "2026-12-06",
          "bucket": 1796515200,
          "matches": 736612,
          "wr": 54.8,
          "adjWr": 54.8,
          "pickRate": 44.5,
          "banRate": 17.3,
          "presence": 61.8,
          "partial": false
        },
        {
          "week": "2026-12-13",
          "bucket": 1797120000,
          "matches": 661782,
          "wr": 54.4,
          "adjWr": 54.4,
          "pickRate": 44.8,
          "banRate": 17.9,
          "presence": 62.7,
          "partial": false
        },
        {
          "week": "2026-12-20",
          "bucket": 1797724800,
          "matches": 98215,
          "wr": 54.5,
          "adjWr": 54.5,
          "pickRate": 44.9,
          "banRate": 18,
          "presence": 62.9,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": 3.5,
        "wrDelta": -0.1,
        "presence": 62.7,
        "previousPresence": 59.2,
        "wr": 54.4,
        "matches": 661782,
        "weeks": 12,
        "previousWeeks": 4
      },
      "counters": {
        "strong": [
          {
            "name": "Shiv",
            "slug": "shiv",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/shiv_card.webp",
            "wr": 60,
            "delta": 10,
            "matches": 373671,
            "confidence": "alta"
          },
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 59.4,
            "delta": 9.4,
            "matches": 181177,
            "confidence": "alta"
          },
          {
            "name": "Sinclair",
            "slug": "sinclair",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/magician_card.webp",
            "wr": 59.1,
            "delta": 9.1,
            "matches": 166107,
            "confidence": "alta"
          }
        ],
        "weak": [
          {
            "name": "Graves",
            "slug": "graves",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp",
            "wr": 47.5,
            "delta": -2.5,
            "matches": 628838,
            "confidence": "alta"
          },
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 48,
            "delta": -2,
            "matches": 394474,
            "confidence": "alta"
          },
          {
            "name": "Rat King",
            "slug": "rat-king",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp",
            "wr": 48.9,
            "delta": -1.1,
            "matches": 533620,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 61,
          "delta": 6.2,
          "expected": 54.8,
          "matches": 155610,
          "confidence": "alta",
          "name": "Seven",
          "slug": "seven",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp"
        },
        {
          "wr": 61,
          "delta": 5.8,
          "expected": 55.2,
          "matches": 252756,
          "confidence": "alta",
          "name": "Paige",
          "slug": "paige",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp"
        },
        {
          "wr": 59.5,
          "delta": 5.7,
          "expected": 53.8,
          "matches": 190343,
          "confidence": "alta",
          "name": "Lady Geist",
          "slug": "lady-geist",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/spectre_card.webp"
        }
      ]
    },
    {
      "id": 14,
      "name": "Holliday",
      "slug": "holliday",
      "roleLabel": "Tiradora / Control",
      "type": "marksman",
      "typeLabel": "Tirador",
      "tier": "C",
      "complexity": 3,
      "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/astro_card.webp",
      "smallImage": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/astro_sm.webp",
      "background": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/backgrounds/astro_bg.webp",
      "stats": {
        "d7": {
          "matches": 274761,
          "wins": 128824,
          "losses": 145937,
          "bans": 32136,
          "decided": 274761,
          "wr": 46.9,
          "adjWr": 46.9,
          "pickRate": 20.6,
          "banRate": 2.8,
          "presence": 23.4,
          "confidence": "alta"
        },
        "d30": {
          "matches": 1516899,
          "wins": 720659,
          "losses": 796240,
          "bans": 163751,
          "decided": 1516899,
          "wr": 47.5,
          "adjWr": 47.5,
          "pickRate": 21.9,
          "banRate": 2.7,
          "presence": 24.6,
          "confidence": "alta"
        },
        "d90": {
          "matches": 3923405,
          "wins": 1867639,
          "losses": 2055766,
          "bans": 300971,
          "decided": 3923405,
          "wr": 47.6,
          "adjWr": 47.6,
          "pickRate": 21.3,
          "banRate": 2.4,
          "presence": 23.7,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-09-27",
          "bucket": 1790467200,
          "matches": 134203,
          "wr": 47.4,
          "adjWr": 47.4,
          "pickRate": 21.5,
          "banRate": 2.7,
          "presence": 24.2,
          "partial": false
        },
        {
          "week": "2026-10-04",
          "bucket": 1791072000,
          "matches": 201774,
          "wr": 47.9,
          "adjWr": 47.9,
          "pickRate": 21.6,
          "banRate": 2.6,
          "presence": 24.2,
          "partial": false
        },
        {
          "week": "2026-10-11",
          "bucket": 1791676800,
          "matches": 249967,
          "wr": 47.7,
          "adjWr": 47.7,
          "pickRate": 20.1,
          "banRate": 2.5,
          "presence": 22.6,
          "partial": false
        },
        {
          "week": "2026-10-18",
          "bucket": 1792281600,
          "matches": 273708,
          "wr": 46.2,
          "adjWr": 46.2,
          "pickRate": 17.5,
          "banRate": 2.5,
          "presence": 20,
          "partial": false
        },
        {
          "week": "2026-10-25",
          "bucket": 1792886400,
          "matches": 328547,
          "wr": 46.8,
          "adjWr": 46.8,
          "pickRate": 19.2,
          "banRate": 2.3,
          "presence": 21.5,
          "partial": false
        },
        {
          "week": "2026-11-01",
          "bucket": 1793491200,
          "matches": 380552,
          "wr": 47.9,
          "adjWr": 47.9,
          "pickRate": 21.3,
          "banRate": 1.9,
          "presence": 23.2,
          "partial": false
        },
        {
          "week": "2026-11-08",
          "bucket": 1794096000,
          "matches": 404739,
          "wr": 48.2,
          "adjWr": 48.2,
          "pickRate": 22.4,
          "banRate": 2.1,
          "presence": 24.5,
          "partial": false
        },
        {
          "week": "2026-11-15",
          "bucket": 1794700800,
          "matches": 412133,
          "wr": 48.7,
          "adjWr": 48.7,
          "pickRate": 24.2,
          "banRate": 2.2,
          "presence": 26.4,
          "partial": false
        },
        {
          "week": "2026-11-22",
          "bucket": 1795305600,
          "matches": 420871,
          "wr": 48.9,
          "adjWr": 48.9,
          "pickRate": 24.8,
          "banRate": 2.5,
          "presence": 27.3,
          "partial": false
        },
        {
          "week": "2026-11-29",
          "bucket": 1795910400,
          "matches": 374928,
          "wr": 47,
          "adjWr": 47,
          "pickRate": 21.6,
          "banRate": 2.7,
          "presence": 24.3,
          "partial": false
        },
        {
          "week": "2026-12-06",
          "bucket": 1796515200,
          "matches": 337502,
          "wr": 47,
          "adjWr": 47,
          "pickRate": 20.4,
          "banRate": 2.7,
          "presence": 23.1,
          "partial": false
        },
        {
          "week": "2026-12-13",
          "bucket": 1797120000,
          "matches": 302282,
          "wr": 46.8,
          "adjWr": 46.8,
          "pickRate": 20.5,
          "banRate": 2.8,
          "presence": 23.3,
          "partial": false
        },
        {
          "week": "2026-12-20",
          "bucket": 1797724800,
          "matches": 45997,
          "wr": 46.9,
          "adjWr": 46.9,
          "pickRate": 21,
          "banRate": 2.9,
          "presence": 23.9,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": -2,
        "wrDelta": -1.1,
        "presence": 23.3,
        "previousPresence": 25.3,
        "wr": 46.8,
        "matches": 302282,
        "weeks": 12,
        "previousWeeks": 4
      },
      "counters": {
        "strong": [
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 53.1,
            "delta": 3.1,
            "matches": 183895,
            "confidence": "alta"
          },
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 52.9,
            "delta": 2.9,
            "matches": 66789,
            "confidence": "alta"
          },
          {
            "name": "Mina",
            "slug": "mina",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/vampirebat_card.webp",
            "wr": 52.7,
            "delta": 2.7,
            "matches": 285661,
            "confidence": "alta"
          }
        ],
        "weak": [
          {
            "name": "Graves",
            "slug": "graves",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp",
            "wr": 40.4,
            "delta": -9.6,
            "matches": 321391,
            "confidence": "alta"
          },
          {
            "name": "Rat King",
            "slug": "rat-king",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp",
            "wr": 41.5,
            "delta": -8.5,
            "matches": 306434,
            "confidence": "alta"
          },
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 41.8,
            "delta": -8.2,
            "matches": 154913,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 55.3,
          "delta": 2.9,
          "expected": 52.4,
          "matches": 95685,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 53.4,
          "delta": 1.8,
          "expected": 51.6,
          "matches": 123295,
          "confidence": "alta",
          "name": "Seven",
          "slug": "seven",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp"
        },
        {
          "wr": 53.1,
          "delta": 1.4,
          "expected": 51.8,
          "matches": 146125,
          "confidence": "alta",
          "name": "Rat King",
          "slug": "rat-king",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp"
        }
      ]
    },
    {
      "id": 1,
      "name": "Infernus",
      "slug": "infernus",
      "roleLabel": "Carry / Daño sostenido",
      "type": "mystic",
      "typeLabel": "Místico",
      "tier": "B",
      "complexity": 1,
      "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/inferno_card.webp",
      "smallImage": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/inferno_sm.webp",
      "background": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/backgrounds/infernus_bg.webp",
      "stats": {
        "d7": {
          "matches": 482431,
          "wins": 237050,
          "losses": 245381,
          "bans": 42108,
          "decided": 482431,
          "wr": 49.1,
          "adjWr": 49.1,
          "pickRate": 36.2,
          "banRate": 3.7,
          "presence": 39.9,
          "confidence": "alta"
        },
        "d30": {
          "matches": 2502552,
          "wins": 1228299,
          "losses": 1274253,
          "bans": 198823,
          "decided": 2502552,
          "wr": 49.1,
          "adjWr": 49.1,
          "pickRate": 36.1,
          "banRate": 3.3,
          "presence": 39.4,
          "confidence": "alta"
        },
        "d90": {
          "matches": 6800321,
          "wins": 3335540,
          "losses": 3464781,
          "bans": 424072,
          "decided": 6800321,
          "wr": 49,
          "adjWr": 49,
          "pickRate": 37,
          "banRate": 3.4,
          "presence": 40.4,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-09-27",
          "bucket": 1790467200,
          "matches": 272388,
          "wr": 48.9,
          "adjWr": 48.9,
          "pickRate": 43.7,
          "banRate": 4.6,
          "presence": 48.3,
          "partial": false
        },
        {
          "week": "2026-10-04",
          "bucket": 1791072000,
          "matches": 373398,
          "wr": 49.4,
          "adjWr": 49.4,
          "pickRate": 40,
          "banRate": 4.5,
          "presence": 44.5,
          "partial": false
        },
        {
          "week": "2026-10-11",
          "bucket": 1791676800,
          "matches": 463255,
          "wr": 49.3,
          "adjWr": 49.3,
          "pickRate": 37.3,
          "banRate": 4.5,
          "presence": 41.8,
          "partial": false
        },
        {
          "week": "2026-10-18",
          "bucket": 1792281600,
          "matches": 550763,
          "wr": 49.4,
          "adjWr": 49.4,
          "pickRate": 35.3,
          "banRate": 4.4,
          "presence": 39.7,
          "partial": false
        },
        {
          "week": "2026-10-25",
          "bucket": 1792886400,
          "matches": 631765,
          "wr": 49.2,
          "adjWr": 49.2,
          "pickRate": 36.9,
          "banRate": 4,
          "presence": 40.9,
          "partial": false
        },
        {
          "week": "2026-11-01",
          "bucket": 1793491200,
          "matches": 692384,
          "wr": 49.2,
          "adjWr": 49.2,
          "pickRate": 38.8,
          "banRate": 3.3,
          "presence": 42.1,
          "partial": false
        },
        {
          "week": "2026-11-08",
          "bucket": 1794096000,
          "matches": 658247,
          "wr": 48.5,
          "adjWr": 48.5,
          "pickRate": 36.5,
          "banRate": 3.2,
          "presence": 39.7,
          "partial": false
        },
        {
          "week": "2026-11-15",
          "bucket": 1794700800,
          "matches": 593988,
          "wr": 48.4,
          "adjWr": 48.4,
          "pickRate": 34.9,
          "banRate": 3,
          "presence": 37.9,
          "partial": false
        },
        {
          "week": "2026-11-22",
          "bucket": 1795305600,
          "matches": 593937,
          "wr": 48.7,
          "adjWr": 48.7,
          "pickRate": 35.1,
          "banRate": 2.8,
          "presence": 37.9,
          "partial": false
        },
        {
          "week": "2026-11-29",
          "bucket": 1795910400,
          "matches": 637158,
          "wr": 49.2,
          "adjWr": 49.2,
          "pickRate": 36.7,
          "banRate": 3.2,
          "presence": 39.9,
          "partial": false
        },
        {
          "week": "2026-12-06",
          "bucket": 1796515200,
          "matches": 606443,
          "wr": 49.3,
          "adjWr": 49.3,
          "pickRate": 36.6,
          "banRate": 3.4,
          "presence": 40,
          "partial": false
        },
        {
          "week": "2026-12-13",
          "bucket": 1797120000,
          "matches": 537092,
          "wr": 49.1,
          "adjWr": 49.1,
          "pickRate": 36.3,
          "banRate": 3.6,
          "presence": 39.9,
          "partial": false
        },
        {
          "week": "2026-12-20",
          "bucket": 1797724800,
          "matches": 78404,
          "wr": 49.1,
          "adjWr": 49.1,
          "pickRate": 35.9,
          "banRate": 3.6,
          "presence": 39.5,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": 1,
        "wrDelta": 0.2,
        "presence": 39.9,
        "previousPresence": 38.9,
        "wr": 49.1,
        "matches": 537092,
        "weeks": 12,
        "previousWeeks": 4
      },
      "counters": {
        "strong": [
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 54.3,
            "delta": 4.3,
            "matches": 198471,
            "confidence": "alta"
          },
          {
            "name": "Sinclair",
            "slug": "sinclair",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/magician_card.webp",
            "wr": 54.1,
            "delta": 4.1,
            "matches": 146110,
            "confidence": "alta"
          },
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 53.9,
            "delta": 3.9,
            "matches": 159556,
            "confidence": "alta"
          }
        ],
        "weak": [
          {
            "name": "Graves",
            "slug": "graves",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp",
            "wr": 42,
            "delta": -8,
            "matches": 503890,
            "confidence": "alta"
          },
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 42.9,
            "delta": -7.1,
            "matches": 411352,
            "confidence": "alta"
          },
          {
            "name": "Rat King",
            "slug": "rat-king",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp",
            "wr": 43.8,
            "delta": -6.2,
            "matches": 503640,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 56.3,
          "delta": 3.2,
          "expected": 53.1,
          "matches": 266415,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 55.7,
          "delta": 3,
          "expected": 52.7,
          "matches": 159760,
          "confidence": "alta",
          "name": "Paige",
          "slug": "paige",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp"
        },
        {
          "wr": 54.9,
          "delta": 2.4,
          "expected": 52.5,
          "matches": 298319,
          "confidence": "alta",
          "name": "Rat King",
          "slug": "rat-king",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp"
        }
      ]
    },
    {
      "id": 20,
      "name": "Ivy",
      "slug": "ivy",
      "roleLabel": "Soporte / Movilidad",
      "type": "healer",
      "typeLabel": "Versátil",
      "tier": "A",
      "complexity": 3,
      "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/tengu_card.webp",
      "smallImage": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/tengu_sm.webp",
      "background": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/backgrounds/ivy_bg.webp",
      "stats": {
        "d7": {
          "matches": 260579,
          "wins": 133575,
          "losses": 127004,
          "bans": 9663,
          "decided": 260579,
          "wr": 51.3,
          "adjWr": 51.3,
          "pickRate": 19.6,
          "banRate": 0.8,
          "presence": 20.4,
          "confidence": "alta"
        },
        "d30": {
          "matches": 1411805,
          "wins": 722662,
          "losses": 689143,
          "bans": 54915,
          "decided": 1411805,
          "wr": 51.2,
          "adjWr": 51.2,
          "pickRate": 20.4,
          "banRate": 0.9,
          "presence": 21.3,
          "confidence": "alta"
        },
        "d90": {
          "matches": 3867101,
          "wins": 2012299,
          "losses": 1854802,
          "bans": 113483,
          "decided": 3867101,
          "wr": 52,
          "adjWr": 52,
          "pickRate": 21,
          "banRate": 0.9,
          "presence": 21.9,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-09-27",
          "bucket": 1790467200,
          "matches": 171057,
          "wr": 53,
          "adjWr": 53,
          "pickRate": 27.5,
          "banRate": 1.3,
          "presence": 28.8,
          "partial": false
        },
        {
          "week": "2026-10-04",
          "bucket": 1791072000,
          "matches": 208350,
          "wr": 52.9,
          "adjWr": 52.9,
          "pickRate": 22.3,
          "banRate": 1.2,
          "presence": 23.5,
          "partial": false
        },
        {
          "week": "2026-10-11",
          "bucket": 1791676800,
          "matches": 250892,
          "wr": 52.9,
          "adjWr": 52.9,
          "pickRate": 20.2,
          "banRate": 1.1,
          "presence": 21.3,
          "partial": false
        },
        {
          "week": "2026-10-18",
          "bucket": 1792281600,
          "matches": 287722,
          "wr": 52.5,
          "adjWr": 52.5,
          "pickRate": 18.4,
          "banRate": 1.1,
          "presence": 19.5,
          "partial": false
        },
        {
          "week": "2026-10-25",
          "bucket": 1792886400,
          "matches": 314712,
          "wr": 52.2,
          "adjWr": 52.2,
          "pickRate": 18.4,
          "banRate": 1,
          "presence": 19.4,
          "partial": false
        },
        {
          "week": "2026-11-01",
          "bucket": 1793491200,
          "matches": 378659,
          "wr": 52.9,
          "adjWr": 52.9,
          "pickRate": 21.2,
          "banRate": 0.8,
          "presence": 22,
          "partial": false
        },
        {
          "week": "2026-11-08",
          "bucket": 1794096000,
          "matches": 415977,
          "wr": 52.2,
          "adjWr": 52.2,
          "pickRate": 23,
          "banRate": 0.9,
          "presence": 23.9,
          "partial": false
        },
        {
          "week": "2026-11-15",
          "bucket": 1794700800,
          "matches": 389265,
          "wr": 52,
          "adjWr": 52,
          "pickRate": 22.9,
          "banRate": 0.9,
          "presence": 23.8,
          "partial": false
        },
        {
          "week": "2026-11-22",
          "bucket": 1795305600,
          "matches": 370629,
          "wr": 51.4,
          "adjWr": 51.4,
          "pickRate": 21.9,
          "banRate": 0.9,
          "presence": 22.8,
          "partial": false
        },
        {
          "week": "2026-11-29",
          "bucket": 1795910400,
          "matches": 355017,
          "wr": 50.9,
          "adjWr": 50.9,
          "pickRate": 20.4,
          "banRate": 0.9,
          "presence": 21.3,
          "partial": false
        },
        {
          "week": "2026-12-06",
          "bucket": 1796515200,
          "matches": 322021,
          "wr": 51.1,
          "adjWr": 51.1,
          "pickRate": 19.5,
          "banRate": 0.9,
          "presence": 20.4,
          "partial": false
        },
        {
          "week": "2026-12-13",
          "bucket": 1797120000,
          "matches": 289204,
          "wr": 51.2,
          "adjWr": 51.2,
          "pickRate": 19.6,
          "banRate": 0.8,
          "presence": 20.4,
          "partial": false
        },
        {
          "week": "2026-12-20",
          "bucket": 1797724800,
          "matches": 43261,
          "wr": 51.5,
          "adjWr": 51.5,
          "pickRate": 19.8,
          "banRate": 0.9,
          "presence": 20.7,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": -1.7,
        "wrDelta": -0.1,
        "presence": 20.4,
        "previousPresence": 22.1,
        "wr": 51.2,
        "matches": 289204,
        "weeks": 12,
        "previousWeeks": 4
      },
      "counters": {
        "strong": [
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 58.1,
            "delta": 8.1,
            "matches": 109330,
            "confidence": "alta"
          },
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 57.4,
            "delta": 7.4,
            "matches": 90702,
            "confidence": "alta"
          },
          {
            "name": "Sinclair",
            "slug": "sinclair",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/magician_card.webp",
            "wr": 56.9,
            "delta": 6.9,
            "matches": 83370,
            "confidence": "alta"
          }
        ],
        "weak": [
          {
            "name": "Graves",
            "slug": "graves",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp",
            "wr": 44.9,
            "delta": -5.1,
            "matches": 254664,
            "confidence": "alta"
          },
          {
            "name": "Seven",
            "slug": "seven",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp",
            "wr": 46.3,
            "delta": -3.7,
            "matches": 255260,
            "confidence": "alta"
          },
          {
            "name": "Rat King",
            "slug": "rat-king",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp",
            "wr": 46.4,
            "delta": -3.6,
            "matches": 276781,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 59.3,
          "delta": 5.1,
          "expected": 54.2,
          "matches": 35741,
          "confidence": "alta",
          "name": "Paige",
          "slug": "paige",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp"
        },
        {
          "wr": 59.7,
          "delta": 5.1,
          "expected": 54.6,
          "matches": 160092,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 57.6,
          "delta": 4.7,
          "expected": 52.9,
          "matches": 21324,
          "confidence": "alta",
          "name": "Kelvin",
          "slug": "kelvin",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/kelvin_card.webp"
        }
      ]
    },
    {
      "id": 12,
      "name": "Kelvin",
      "slug": "kelvin",
      "roleLabel": "Soporte / Control",
      "type": "healer",
      "typeLabel": "Versátil",
      "tier": "S",
      "complexity": 2,
      "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/kelvin_card.webp",
      "smallImage": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/kelvin_sm.webp",
      "background": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/backgrounds/kelvin_bg.webp",
      "stats": {
        "d7": {
          "matches": 116138,
          "wins": 57114,
          "losses": 59024,
          "bans": 58676,
          "decided": 116138,
          "wr": 49.2,
          "adjWr": 49.2,
          "pickRate": 8.7,
          "banRate": 5.1,
          "presence": 13.8,
          "confidence": "alta"
        },
        "d30": {
          "matches": 876329,
          "wins": 455454,
          "losses": 420875,
          "bans": 406396,
          "decided": 876329,
          "wr": 52,
          "adjWr": 52,
          "pickRate": 12.7,
          "banRate": 6.7,
          "presence": 19.4,
          "confidence": "alta"
        },
        "d90": {
          "matches": 2597239,
          "wins": 1398271,
          "losses": 1198968,
          "bans": 712379,
          "decided": 2597239,
          "wr": 53.8,
          "adjWr": 53.8,
          "pickRate": 14.1,
          "banRate": 5.8,
          "presence": 19.9,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-09-27",
          "bucket": 1790467200,
          "matches": 109286,
          "wr": 53.9,
          "adjWr": 53.9,
          "pickRate": 17.5,
          "banRate": 5,
          "presence": 22.5,
          "partial": false
        },
        {
          "week": "2026-10-04",
          "bucket": 1791072000,
          "matches": 134185,
          "wr": 53.5,
          "adjWr": 53.5,
          "pickRate": 14.4,
          "banRate": 4.9,
          "presence": 19.3,
          "partial": false
        },
        {
          "week": "2026-10-11",
          "bucket": 1791676800,
          "matches": 164966,
          "wr": 54.2,
          "adjWr": 54.2,
          "pickRate": 13.3,
          "banRate": 4.8,
          "presence": 18.1,
          "partial": false
        },
        {
          "week": "2026-10-18",
          "bucket": 1792281600,
          "matches": 195065,
          "wr": 54,
          "adjWr": 54,
          "pickRate": 12.5,
          "banRate": 4.9,
          "presence": 17.4,
          "partial": false
        },
        {
          "week": "2026-10-25",
          "bucket": 1792886400,
          "matches": 221760,
          "wr": 53.9,
          "adjWr": 53.9,
          "pickRate": 13,
          "banRate": 4.7,
          "presence": 17.7,
          "partial": false
        },
        {
          "week": "2026-11-01",
          "bucket": 1793491200,
          "matches": 266807,
          "wr": 55.4,
          "adjWr": 55.4,
          "pickRate": 15,
          "banRate": 4.2,
          "presence": 19.2,
          "partial": false
        },
        {
          "week": "2026-11-08",
          "bucket": 1794096000,
          "matches": 300397,
          "wr": 55.7,
          "adjWr": 55.7,
          "pickRate": 16.6,
          "banRate": 4.9,
          "presence": 21.5,
          "partial": false
        },
        {
          "week": "2026-11-15",
          "bucket": 1794700800,
          "matches": 308439,
          "wr": 56,
          "adjWr": 56,
          "pickRate": 18.1,
          "banRate": 5.9,
          "presence": 24,
          "partial": false
        },
        {
          "week": "2026-11-22",
          "bucket": 1795305600,
          "matches": 313396,
          "wr": 55.7,
          "adjWr": 55.7,
          "pickRate": 18.5,
          "banRate": 7.5,
          "presence": 26,
          "partial": false
        },
        {
          "week": "2026-11-29",
          "bucket": 1795910400,
          "matches": 222238,
          "wr": 50.1,
          "adjWr": 50.1,
          "pickRate": 12.8,
          "banRate": 7.7,
          "presence": 20.5,
          "partial": false
        },
        {
          "week": "2026-12-06",
          "bucket": 1796515200,
          "matches": 163536,
          "wr": 49.2,
          "adjWr": 49.2,
          "pickRate": 9.9,
          "banRate": 6.2,
          "presence": 16.1,
          "partial": false
        },
        {
          "week": "2026-12-13",
          "bucket": 1797120000,
          "matches": 131710,
          "wr": 49.2,
          "adjWr": 49.2,
          "pickRate": 8.9,
          "banRate": 5.3,
          "presence": 14.2,
          "partial": false
        },
        {
          "week": "2026-12-20",
          "bucket": 1797724800,
          "matches": 18660,
          "wr": 49.3,
          "adjWr": 49.3,
          "pickRate": 8.5,
          "banRate": 4.7,
          "presence": 13.2,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": -7.4,
        "wrDelta": -3.5,
        "presence": 14.2,
        "previousPresence": 21.7,
        "wr": 49.2,
        "matches": 131710,
        "weeks": 12,
        "previousWeeks": 4
      },
      "counters": {
        "strong": [
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 59.9,
            "delta": 9.9,
            "matches": 96631,
            "confidence": "alta"
          },
          {
            "name": "Mina",
            "slug": "mina",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/vampirebat_card.webp",
            "wr": 59.7,
            "delta": 9.7,
            "matches": 153733,
            "confidence": "alta"
          },
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 59.1,
            "delta": 9.1,
            "matches": 56087,
            "confidence": "alta"
          }
        ],
        "weak": [
          {
            "name": "Graves",
            "slug": "graves",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp",
            "wr": 46.6,
            "delta": -3.4,
            "matches": 176985,
            "confidence": "alta"
          },
          {
            "name": "Seven",
            "slug": "seven",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp",
            "wr": 47.5,
            "delta": -2.5,
            "matches": 151322,
            "confidence": "alta"
          },
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 47.6,
            "delta": -2.4,
            "matches": 144474,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 61.4,
          "delta": 5.9,
          "expected": 55.5,
          "matches": 108796,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 60.7,
          "delta": 5.6,
          "expected": 55.1,
          "matches": 23135,
          "confidence": "alta",
          "name": "Paige",
          "slug": "paige",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp"
        },
        {
          "wr": 59.4,
          "delta": 5.6,
          "expected": 53.8,
          "matches": 25467,
          "confidence": "alta",
          "name": "Baba",
          "slug": "baba",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/baba_card.webp"
        }
      ]
    },
    {
      "id": 4,
      "name": "Lady Geist",
      "slug": "lady-geist",
      "roleLabel": "Maga / Duelista",
      "type": "mystic",
      "typeLabel": "Místico",
      "tier": "A",
      "complexity": 2,
      "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/spectre_card.webp",
      "smallImage": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/spectre_sm.webp",
      "background": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/backgrounds/geist_bg.webp",
      "stats": {
        "d7": {
          "matches": 345432,
          "wins": 182989,
          "losses": 162443,
          "bans": 76741,
          "decided": 345432,
          "wr": 53,
          "adjWr": 53,
          "pickRate": 25.9,
          "banRate": 6.7,
          "presence": 32.6,
          "confidence": "alta"
        },
        "d30": {
          "matches": 2074612,
          "wins": 1111994,
          "losses": 962618,
          "bans": 560555,
          "decided": 2074612,
          "wr": 53.6,
          "adjWr": 53.6,
          "pickRate": 29.9,
          "banRate": 9.2,
          "presence": 39.1,
          "confidence": "alta"
        },
        "d90": {
          "matches": 5395160,
          "wins": 2889647,
          "losses": 2505513,
          "bans": 811726,
          "decided": 5395160,
          "wr": 53.6,
          "adjWr": 53.6,
          "pickRate": 29.3,
          "banRate": 6.6,
          "presence": 35.9,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-09-27",
          "bucket": 1790467200,
          "matches": 190534,
          "wr": 52,
          "adjWr": 52,
          "pickRate": 30.6,
          "banRate": 2.7,
          "presence": 33.3,
          "partial": false
        },
        {
          "week": "2026-10-04",
          "bucket": 1791072000,
          "matches": 225044,
          "wr": 49.3,
          "adjWr": 49.3,
          "pickRate": 24.1,
          "banRate": 2.8,
          "presence": 26.9,
          "partial": false
        },
        {
          "week": "2026-10-11",
          "bucket": 1791676800,
          "matches": 282476,
          "wr": 51.5,
          "adjWr": 51.5,
          "pickRate": 22.7,
          "banRate": 3,
          "presence": 25.7,
          "partial": false
        },
        {
          "week": "2026-10-18",
          "bucket": 1792281600,
          "matches": 345852,
          "wr": 51.6,
          "adjWr": 51.6,
          "pickRate": 22.2,
          "banRate": 3,
          "presence": 25.2,
          "partial": false
        },
        {
          "week": "2026-10-25",
          "bucket": 1792886400,
          "matches": 407539,
          "wr": 51.5,
          "adjWr": 51.5,
          "pickRate": 23.8,
          "banRate": 3,
          "presence": 26.8,
          "partial": false
        },
        {
          "week": "2026-11-01",
          "bucket": 1793491200,
          "matches": 465812,
          "wr": 53.2,
          "adjWr": 53.2,
          "pickRate": 26.1,
          "banRate": 2.6,
          "presence": 28.7,
          "partial": false
        },
        {
          "week": "2026-11-08",
          "bucket": 1794096000,
          "matches": 661805,
          "wr": 55.9,
          "adjWr": 55.9,
          "pickRate": 36.7,
          "banRate": 3.8,
          "presence": 40.5,
          "partial": false
        },
        {
          "week": "2026-11-15",
          "bucket": 1794700800,
          "matches": 724648,
          "wr": 56.5,
          "adjWr": 56.5,
          "pickRate": 42.6,
          "banRate": 8.2,
          "presence": 50.8,
          "partial": false
        },
        {
          "week": "2026-11-22",
          "bucket": 1795305600,
          "matches": 664101,
          "wr": 55.4,
          "adjWr": 55.4,
          "pickRate": 39.2,
          "banRate": 11.9,
          "presence": 51.1,
          "partial": false
        },
        {
          "week": "2026-11-29",
          "bucket": 1795910400,
          "matches": 481698,
          "wr": 52.4,
          "adjWr": 52.4,
          "pickRate": 27.7,
          "banRate": 10.1,
          "presence": 37.8,
          "partial": false
        },
        {
          "week": "2026-12-06",
          "bucket": 1796515200,
          "matches": 429114,
          "wr": 52.6,
          "adjWr": 52.6,
          "pickRate": 25.9,
          "banRate": 8.2,
          "presence": 34.1,
          "partial": false
        },
        {
          "week": "2026-12-13",
          "bucket": 1797120000,
          "matches": 382459,
          "wr": 52.9,
          "adjWr": 52.9,
          "pickRate": 25.9,
          "banRate": 6.8,
          "presence": 32.7,
          "partial": false
        },
        {
          "week": "2026-12-20",
          "bucket": 1797724800,
          "matches": 55923,
          "wr": 53,
          "adjWr": 53,
          "pickRate": 25.6,
          "banRate": 6.3,
          "presence": 31.9,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": -10.7,
        "wrDelta": -1.3,
        "presence": 32.7,
        "previousPresence": 43.4,
        "wr": 52.9,
        "matches": 382459,
        "weeks": 12,
        "previousWeeks": 4
      },
      "counters": {
        "strong": [
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 59.8,
            "delta": 9.8,
            "matches": 146628,
            "confidence": "alta"
          },
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 59.6,
            "delta": 9.6,
            "matches": 123800,
            "confidence": "alta"
          },
          {
            "name": "Mina",
            "slug": "mina",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/vampirebat_card.webp",
            "wr": 58.8,
            "delta": 8.8,
            "matches": 363763,
            "confidence": "alta"
          }
        ],
        "weak": [
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 46.9,
            "delta": -3.1,
            "matches": 297795,
            "confidence": "alta"
          },
          {
            "name": "Graves",
            "slug": "graves",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp",
            "wr": 47.2,
            "delta": -2.8,
            "matches": 358127,
            "confidence": "alta"
          },
          {
            "name": "Baba",
            "slug": "baba",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/baba_card.webp",
            "wr": 48.1,
            "delta": -1.9,
            "matches": 118561,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 59.5,
          "delta": 5.7,
          "expected": 53.8,
          "matches": 190343,
          "confidence": "alta",
          "name": "Haze",
          "slug": "haze",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/haze_card.webp"
        },
        {
          "wr": 59.9,
          "delta": 5.1,
          "expected": 54.8,
          "matches": 133431,
          "confidence": "alta",
          "name": "Rat King",
          "slug": "rat-king",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp"
        },
        {
          "wr": 60.4,
          "delta": 5,
          "expected": 55.4,
          "matches": 254167,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        }
      ]
    },
    {
      "id": 31,
      "name": "Lash",
      "slug": "lash",
      "roleLabel": "Iniciador / Asesino",
      "type": "assassin",
      "typeLabel": "Asesino",
      "tier": "A",
      "complexity": 3,
      "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/lash_card.webp",
      "smallImage": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/lash_sm.webp",
      "background": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/backgrounds/lash_bg.webp",
      "stats": {
        "d7": {
          "matches": 528811,
          "wins": 278880,
          "losses": 249931,
          "bans": 76943,
          "decided": 528811,
          "wr": 52.7,
          "adjWr": 52.7,
          "pickRate": 39.7,
          "banRate": 6.7,
          "presence": 46.4,
          "confidence": "alta"
        },
        "d30": {
          "matches": 2564052,
          "wins": 1335116,
          "losses": 1228936,
          "bans": 354683,
          "decided": 2564052,
          "wr": 52.1,
          "adjWr": 52.1,
          "pickRate": 37,
          "banRate": 5.8,
          "presence": 42.8,
          "confidence": "alta"
        },
        "d90": {
          "matches": 6300091,
          "wins": 3240754,
          "losses": 3059337,
          "bans": 746103,
          "decided": 6300091,
          "wr": 51.4,
          "adjWr": 51.4,
          "pickRate": 34.3,
          "banRate": 6.1,
          "presence": 40.4,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-09-27",
          "bucket": 1790467200,
          "matches": 275702,
          "wr": 50.7,
          "adjWr": 50.7,
          "pickRate": 44.2,
          "banRate": 7.7,
          "presence": 51.9,
          "partial": false
        },
        {
          "week": "2026-10-04",
          "bucket": 1791072000,
          "matches": 332386,
          "wr": 51.2,
          "adjWr": 51.2,
          "pickRate": 35.6,
          "banRate": 7.6,
          "presence": 43.2,
          "partial": false
        },
        {
          "week": "2026-10-11",
          "bucket": 1791676800,
          "matches": 384228,
          "wr": 51.4,
          "adjWr": 51.4,
          "pickRate": 30.9,
          "banRate": 7.7,
          "presence": 38.6,
          "partial": false
        },
        {
          "week": "2026-10-18",
          "bucket": 1792281600,
          "matches": 456881,
          "wr": 50.4,
          "adjWr": 50.4,
          "pickRate": 29.3,
          "banRate": 7.6,
          "presence": 36.9,
          "partial": false
        },
        {
          "week": "2026-10-25",
          "bucket": 1792886400,
          "matches": 507845,
          "wr": 50.3,
          "adjWr": 50.3,
          "pickRate": 29.7,
          "banRate": 7.2,
          "presence": 36.9,
          "partial": false
        },
        {
          "week": "2026-11-01",
          "bucket": 1793491200,
          "matches": 555693,
          "wr": 51.2,
          "adjWr": 51.2,
          "pickRate": 31.2,
          "banRate": 5.7,
          "presence": 36.9,
          "partial": false
        },
        {
          "week": "2026-11-08",
          "bucket": 1794096000,
          "matches": 592193,
          "wr": 51.4,
          "adjWr": 51.4,
          "pickRate": 32.8,
          "banRate": 5.7,
          "presence": 38.5,
          "partial": false
        },
        {
          "week": "2026-11-15",
          "bucket": 1794700800,
          "matches": 566014,
          "wr": 51.3,
          "adjWr": 51.3,
          "pickRate": 33.3,
          "banRate": 5.2,
          "presence": 38.5,
          "partial": false
        },
        {
          "week": "2026-11-22",
          "bucket": 1795305600,
          "matches": 572043,
          "wr": 51.5,
          "adjWr": 51.5,
          "pickRate": 33.8,
          "banRate": 5,
          "presence": 38.8,
          "partial": false
        },
        {
          "week": "2026-11-29",
          "bucket": 1795910400,
          "matches": 638575,
          "wr": 51.9,
          "adjWr": 51.9,
          "pickRate": 36.8,
          "banRate": 5.6,
          "presence": 42.4,
          "partial": false
        },
        {
          "week": "2026-12-06",
          "bucket": 1796515200,
          "matches": 635159,
          "wr": 52.1,
          "adjWr": 52.1,
          "pickRate": 38.4,
          "banRate": 6.1,
          "presence": 44.5,
          "partial": false
        },
        {
          "week": "2026-12-13",
          "bucket": 1797120000,
          "matches": 582211,
          "wr": 52.7,
          "adjWr": 52.7,
          "pickRate": 39.4,
          "banRate": 6.5,
          "presence": 45.9,
          "partial": false
        },
        {
          "week": "2026-12-20",
          "bucket": 1797724800,
          "matches": 87497,
          "wr": 52.8,
          "adjWr": 52.8,
          "pickRate": 40,
          "banRate": 7,
          "presence": 47,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": 4.9,
        "wrDelta": 1,
        "presence": 45.9,
        "previousPresence": 41.1,
        "wr": 52.7,
        "matches": 582211,
        "weeks": 12,
        "previousWeeks": 4
      },
      "counters": {
        "strong": [
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 57.4,
            "delta": 7.4,
            "matches": 129376,
            "confidence": "alta"
          },
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 56.7,
            "delta": 6.7,
            "matches": 238731,
            "confidence": "alta"
          },
          {
            "name": "Sinclair",
            "slug": "sinclair",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/magician_card.webp",
            "wr": 56.2,
            "delta": 6.2,
            "matches": 138937,
            "confidence": "alta"
          }
        ],
        "weak": [
          {
            "name": "Graves",
            "slug": "graves",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp",
            "wr": 44.6,
            "delta": -5.4,
            "matches": 469282,
            "confidence": "alta"
          },
          {
            "name": "Rat King",
            "slug": "rat-king",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp",
            "wr": 44.9,
            "delta": -5.1,
            "matches": 422436,
            "confidence": "alta"
          },
          {
            "name": "Seven",
            "slug": "seven",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp",
            "wr": 45.5,
            "delta": -4.5,
            "matches": 366086,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 59.5,
          "delta": 5.2,
          "expected": 54.3,
          "matches": 189182,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 57.5,
          "delta": 4,
          "expected": 53.5,
          "matches": 193127,
          "confidence": "alta",
          "name": "Seven",
          "slug": "seven",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp"
        },
        {
          "wr": 57.5,
          "delta": 3.6,
          "expected": 53.9,
          "matches": 158964,
          "confidence": "alta",
          "name": "Paige",
          "slug": "paige",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp"
        }
      ]
    },
    {
      "id": 8,
      "name": "McGinnis",
      "slug": "mcginnis",
      "roleLabel": "Ingeniera / Zona",
      "type": "mystic",
      "typeLabel": "Místico",
      "tier": "B",
      "complexity": 1,
      "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/engineer_card.webp",
      "smallImage": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/engineer_sm.webp",
      "background": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/backgrounds/mcginnis_bg.webp",
      "stats": {
        "d7": {
          "matches": 209894,
          "wins": 107369,
          "losses": 102525,
          "bans": 103035,
          "decided": 209894,
          "wr": 51.2,
          "adjWr": 51.2,
          "pickRate": 15.8,
          "banRate": 9,
          "presence": 24.8,
          "confidence": "alta"
        },
        "d30": {
          "matches": 1117969,
          "wins": 568071,
          "losses": 549898,
          "bans": 462760,
          "decided": 1117969,
          "wr": 50.8,
          "adjWr": 50.8,
          "pickRate": 16.1,
          "banRate": 7.6,
          "presence": 23.7,
          "confidence": "alta"
        },
        "d90": {
          "matches": 2714037,
          "wins": 1357000,
          "losses": 1357037,
          "bans": 848870,
          "decided": 2714037,
          "wr": 50,
          "adjWr": 50,
          "pickRate": 14.8,
          "banRate": 6.9,
          "presence": 21.7,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-09-27",
          "bucket": 1790467200,
          "matches": 96743,
          "wr": 48,
          "adjWr": 48,
          "pickRate": 15.5,
          "banRate": 8.8,
          "presence": 24.3,
          "partial": false
        },
        {
          "week": "2026-10-04",
          "bucket": 1791072000,
          "matches": 118602,
          "wr": 46.7,
          "adjWr": 46.7,
          "pickRate": 12.7,
          "banRate": 7.9,
          "presence": 20.6,
          "partial": false
        },
        {
          "week": "2026-10-11",
          "bucket": 1791676800,
          "matches": 156348,
          "wr": 48.3,
          "adjWr": 48.3,
          "pickRate": 12.6,
          "banRate": 7.2,
          "presence": 19.8,
          "partial": false
        },
        {
          "week": "2026-10-18",
          "bucket": 1792281600,
          "matches": 185994,
          "wr": 48.4,
          "adjWr": 48.4,
          "pickRate": 11.9,
          "banRate": 7,
          "presence": 18.9,
          "partial": false
        },
        {
          "week": "2026-10-25",
          "bucket": 1792886400,
          "matches": 211444,
          "wr": 48.6,
          "adjWr": 48.6,
          "pickRate": 12.3,
          "banRate": 6.3,
          "presence": 18.6,
          "partial": false
        },
        {
          "week": "2026-11-01",
          "bucket": 1793491200,
          "matches": 268049,
          "wr": 50.7,
          "adjWr": 50.7,
          "pickRate": 15,
          "banRate": 5.5,
          "presence": 20.5,
          "partial": false
        },
        {
          "week": "2026-11-08",
          "bucket": 1794096000,
          "matches": 277677,
          "wr": 50.9,
          "adjWr": 50.9,
          "pickRate": 15.4,
          "banRate": 5.9,
          "presence": 21.3,
          "partial": false
        },
        {
          "week": "2026-11-15",
          "bucket": 1794700800,
          "matches": 263494,
          "wr": 50.4,
          "adjWr": 50.4,
          "pickRate": 15.5,
          "banRate": 6,
          "presence": 21.5,
          "partial": false
        },
        {
          "week": "2026-11-22",
          "bucket": 1795305600,
          "matches": 268388,
          "wr": 50.2,
          "adjWr": 50.2,
          "pickRate": 15.8,
          "banRate": 6.1,
          "presence": 21.9,
          "partial": false
        },
        {
          "week": "2026-11-29",
          "bucket": 1795910400,
          "matches": 285543,
          "wr": 51.1,
          "adjWr": 51.1,
          "pickRate": 16.4,
          "banRate": 7.1,
          "presence": 23.5,
          "partial": false
        },
        {
          "week": "2026-12-06",
          "bucket": 1796515200,
          "matches": 273019,
          "wr": 50.9,
          "adjWr": 50.9,
          "pickRate": 16.5,
          "banRate": 8.2,
          "presence": 24.7,
          "partial": false
        },
        {
          "week": "2026-12-13",
          "bucket": 1797120000,
          "matches": 234150,
          "wr": 51.1,
          "adjWr": 51.1,
          "pickRate": 15.8,
          "banRate": 8.9,
          "presence": 24.7,
          "partial": false
        },
        {
          "week": "2026-12-20",
          "bucket": 1797724800,
          "matches": 34664,
          "wr": 51.3,
          "adjWr": 51.3,
          "pickRate": 15.9,
          "banRate": 9.3,
          "presence": 25.2,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": 1.8,
        "wrDelta": 0.5,
        "presence": 24.7,
        "previousPresence": 22.9,
        "wr": 51.1,
        "matches": 234150,
        "weeks": 12,
        "previousWeeks": 4
      },
      "counters": {
        "strong": [
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 56.8,
            "delta": 6.8,
            "matches": 64680,
            "confidence": "alta"
          },
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 56.5,
            "delta": 6.5,
            "matches": 62254,
            "confidence": "alta"
          },
          {
            "name": "Sinclair",
            "slug": "sinclair",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/magician_card.webp",
            "wr": 55.9,
            "delta": 5.9,
            "matches": 51420,
            "confidence": "alta"
          }
        ],
        "weak": [
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 42.8,
            "delta": -7.2,
            "matches": 194294,
            "confidence": "alta"
          },
          {
            "name": "Seven",
            "slug": "seven",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp",
            "wr": 42.9,
            "delta": -7.1,
            "matches": 187619,
            "confidence": "alta"
          },
          {
            "name": "Rat King",
            "slug": "rat-king",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp",
            "wr": 42.9,
            "delta": -7.1,
            "matches": 220789,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 59.1,
          "delta": 5.5,
          "expected": 53.6,
          "matches": 8240,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 57.3,
          "delta": 4.1,
          "expected": 53.2,
          "matches": 44291,
          "confidence": "alta",
          "name": "Paige",
          "slug": "paige",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp"
        },
        {
          "wr": 54.6,
          "delta": 3.6,
          "expected": 51,
          "matches": 34825,
          "confidence": "alta",
          "name": "Dynamo",
          "slug": "dynamo",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/sumo_card.webp"
        }
      ]
    },
    {
      "id": 63,
      "name": "Mina",
      "slug": "mina",
      "roleLabel": "Vampira / Hostigadora",
      "type": "mystic",
      "typeLabel": "Místico",
      "tier": "C",
      "complexity": 3,
      "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/vampirebat_card.webp",
      "smallImage": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/vampirebat_sm.webp",
      "background": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/backgrounds/mina_bg.webp",
      "stats": {
        "d7": {
          "matches": 464395,
          "wins": 206785,
          "losses": 257610,
          "bans": 25350,
          "decided": 464395,
          "wr": 44.5,
          "adjWr": 44.5,
          "pickRate": 34.9,
          "banRate": 2.2,
          "presence": 37.1,
          "confidence": "alta"
        },
        "d30": {
          "matches": 2488372,
          "wins": 1110448,
          "losses": 1377924,
          "bans": 136894,
          "decided": 2488372,
          "wr": 44.6,
          "adjWr": 44.6,
          "pickRate": 35.9,
          "banRate": 2.2,
          "presence": 38.1,
          "confidence": "alta"
        },
        "d90": {
          "matches": 7009461,
          "wins": 3152736,
          "losses": 3856725,
          "bans": 329233,
          "decided": 7009461,
          "wr": 45,
          "adjWr": 45,
          "pickRate": 38.1,
          "banRate": 2.7,
          "presence": 40.8,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-09-27",
          "bucket": 1790467200,
          "matches": 271584,
          "wr": 46.2,
          "adjWr": 46.2,
          "pickRate": 43.6,
          "banRate": 3.1,
          "presence": 46.7,
          "partial": false
        },
        {
          "week": "2026-10-04",
          "bucket": 1791072000,
          "matches": 410741,
          "wr": 46.9,
          "adjWr": 46.9,
          "pickRate": 44,
          "banRate": 3.5,
          "presence": 47.5,
          "partial": false
        },
        {
          "week": "2026-10-11",
          "bucket": 1791676800,
          "matches": 518072,
          "wr": 46.2,
          "adjWr": 46.2,
          "pickRate": 41.7,
          "banRate": 4.2,
          "presence": 45.9,
          "partial": false
        },
        {
          "week": "2026-10-18",
          "bucket": 1792281600,
          "matches": 623235,
          "wr": 44.5,
          "adjWr": 44.5,
          "pickRate": 40,
          "banRate": 4.1,
          "presence": 44.1,
          "partial": false
        },
        {
          "week": "2026-10-25",
          "bucket": 1792886400,
          "matches": 642999,
          "wr": 44.8,
          "adjWr": 44.8,
          "pickRate": 37.6,
          "banRate": 3.7,
          "presence": 41.3,
          "partial": false
        },
        {
          "week": "2026-11-01",
          "bucket": 1793491200,
          "matches": 673843,
          "wr": 44.7,
          "adjWr": 44.7,
          "pickRate": 37.8,
          "banRate": 2.7,
          "presence": 40.5,
          "partial": false
        },
        {
          "week": "2026-11-08",
          "bucket": 1794096000,
          "matches": 687621,
          "wr": 44.6,
          "adjWr": 44.6,
          "pickRate": 38.1,
          "banRate": 2.6,
          "presence": 40.7,
          "partial": false
        },
        {
          "week": "2026-11-15",
          "bucket": 1794700800,
          "matches": 648863,
          "wr": 44.8,
          "adjWr": 44.8,
          "pickRate": 38.1,
          "banRate": 2.4,
          "presence": 40.5,
          "partial": false
        },
        {
          "week": "2026-11-22",
          "bucket": 1795305600,
          "matches": 624843,
          "wr": 44.8,
          "adjWr": 44.8,
          "pickRate": 36.9,
          "banRate": 2.2,
          "presence": 39.1,
          "partial": false
        },
        {
          "week": "2026-11-29",
          "bucket": 1795910400,
          "matches": 633245,
          "wr": 44.5,
          "adjWr": 44.5,
          "pickRate": 36.5,
          "banRate": 2.3,
          "presence": 38.8,
          "partial": false
        },
        {
          "week": "2026-12-06",
          "bucket": 1796515200,
          "matches": 585980,
          "wr": 44.6,
          "adjWr": 44.6,
          "pickRate": 35.4,
          "banRate": 2.3,
          "presence": 37.7,
          "partial": false
        },
        {
          "week": "2026-12-13",
          "bucket": 1797120000,
          "matches": 513625,
          "wr": 44.5,
          "adjWr": 44.5,
          "pickRate": 34.7,
          "banRate": 2.2,
          "presence": 36.9,
          "partial": false
        },
        {
          "week": "2026-12-20",
          "bucket": 1797724800,
          "matches": 77314,
          "wr": 44.6,
          "adjWr": 44.6,
          "pickRate": 35.4,
          "banRate": 2.3,
          "presence": 37.7,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": -2.1,
        "wrDelta": -0.2,
        "presence": 36.9,
        "previousPresence": 39,
        "wr": 44.5,
        "matches": 513625,
        "weeks": 12,
        "previousWeeks": 4
      },
      "counters": {
        "strong": [
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 51.3,
            "delta": 1.3,
            "matches": 152486,
            "confidence": "alta"
          },
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 51.1,
            "delta": 1.1,
            "matches": 278255,
            "confidence": "alta"
          }
        ],
        "weak": [
          {
            "name": "Graves",
            "slug": "graves",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp",
            "wr": 37.8,
            "delta": -12.2,
            "matches": 585190,
            "confidence": "alta"
          },
          {
            "name": "Rat King",
            "slug": "rat-king",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp",
            "wr": 38.1,
            "delta": -11.9,
            "matches": 472628,
            "confidence": "alta"
          },
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 38.4,
            "delta": -11.6,
            "matches": 316376,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 52.7,
          "delta": 1.6,
          "expected": 51.1,
          "matches": 229995,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 51.4,
          "delta": 0.7,
          "expected": 50.7,
          "matches": 234967,
          "confidence": "alta",
          "name": "Paige",
          "slug": "paige",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp"
        },
        {
          "wr": 50,
          "delta": 0.6,
          "expected": 49.4,
          "matches": 72616,
          "confidence": "alta",
          "name": "Baba",
          "slug": "baba",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/baba_card.webp"
        }
      ]
    },
    {
      "id": 52,
      "name": "Mirage",
      "slug": "mirage",
      "roleLabel": "Asesino / Control",
      "type": "assassin",
      "typeLabel": "Asesino",
      "tier": "D",
      "complexity": 2,
      "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
      "smallImage": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_sm.webp",
      "background": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/backgrounds/mirage_bg.webp",
      "stats": {
        "d7": {
          "matches": 195355,
          "wins": 86141,
          "losses": 109214,
          "bans": 10551,
          "decided": 195355,
          "wr": 44.1,
          "adjWr": 44.1,
          "pickRate": 14.7,
          "banRate": 0.9,
          "presence": 15.6,
          "confidence": "alta"
        },
        "d30": {
          "matches": 912522,
          "wins": 404522,
          "losses": 508000,
          "bans": 49299,
          "decided": 912522,
          "wr": 44.3,
          "adjWr": 44.3,
          "pickRate": 13.2,
          "banRate": 0.8,
          "presence": 14,
          "confidence": "alta"
        },
        "d90": {
          "matches": 2306020,
          "wins": 1018042,
          "losses": 1287978,
          "bans": 116640,
          "decided": 2306020,
          "wr": 44.1,
          "adjWr": 44.1,
          "pickRate": 12.5,
          "banRate": 0.9,
          "presence": 13.4,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-09-27",
          "bucket": 1790467200,
          "matches": 96646,
          "wr": 44.7,
          "adjWr": 44.7,
          "pickRate": 15.5,
          "banRate": 2.1,
          "presence": 17.6,
          "partial": false
        },
        {
          "week": "2026-10-04",
          "bucket": 1791072000,
          "matches": 124927,
          "wr": 44.9,
          "adjWr": 44.9,
          "pickRate": 13.4,
          "banRate": 1.9,
          "presence": 15.3,
          "partial": false
        },
        {
          "week": "2026-10-11",
          "bucket": 1791676800,
          "matches": 139005,
          "wr": 44.9,
          "adjWr": 44.9,
          "pickRate": 11.2,
          "banRate": 1.6,
          "presence": 12.8,
          "partial": false
        },
        {
          "week": "2026-10-18",
          "bucket": 1792281600,
          "matches": 161351,
          "wr": 45,
          "adjWr": 45,
          "pickRate": 10.3,
          "banRate": 1.4,
          "presence": 11.7,
          "partial": false
        },
        {
          "week": "2026-10-25",
          "bucket": 1792886400,
          "matches": 191952,
          "wr": 44.3,
          "adjWr": 44.3,
          "pickRate": 11.2,
          "banRate": 1.2,
          "presence": 12.4,
          "partial": false
        },
        {
          "week": "2026-11-01",
          "bucket": 1793491200,
          "matches": 248913,
          "wr": 43.7,
          "adjWr": 43.7,
          "pickRate": 14,
          "banRate": 1,
          "presence": 15,
          "partial": false
        },
        {
          "week": "2026-11-08",
          "bucket": 1794096000,
          "matches": 214956,
          "wr": 43.1,
          "adjWr": 43.1,
          "pickRate": 11.9,
          "banRate": 0.9,
          "presence": 12.8,
          "partial": false
        },
        {
          "week": "2026-11-15",
          "bucket": 1794700800,
          "matches": 193451,
          "wr": 42.8,
          "adjWr": 42.8,
          "pickRate": 11.4,
          "banRate": 0.8,
          "presence": 12.2,
          "partial": false
        },
        {
          "week": "2026-11-22",
          "bucket": 1795305600,
          "matches": 205350,
          "wr": 43.3,
          "adjWr": 43.3,
          "pickRate": 12.1,
          "banRate": 0.7,
          "presence": 12.8,
          "partial": false
        },
        {
          "week": "2026-11-29",
          "bucket": 1795910400,
          "matches": 224466,
          "wr": 45,
          "adjWr": 45,
          "pickRate": 12.9,
          "banRate": 0.8,
          "presence": 13.7,
          "partial": false
        },
        {
          "week": "2026-12-06",
          "bucket": 1796515200,
          "matches": 218168,
          "wr": 44.9,
          "adjWr": 44.9,
          "pickRate": 13.2,
          "banRate": 0.8,
          "presence": 14,
          "partial": false
        },
        {
          "week": "2026-12-13",
          "bucket": 1797120000,
          "matches": 216240,
          "wr": 44.2,
          "adjWr": 44.2,
          "pickRate": 14.6,
          "banRate": 0.9,
          "presence": 15.5,
          "partial": false
        },
        {
          "week": "2026-12-20",
          "bucket": 1797724800,
          "matches": 31043,
          "wr": 44.2,
          "adjWr": 44.2,
          "pickRate": 14.2,
          "banRate": 1,
          "presence": 15.2,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": 2.3,
        "wrDelta": 0.2,
        "presence": 15.5,
        "previousPresence": 13.2,
        "wr": 44.2,
        "matches": 216240,
        "weeks": 12,
        "previousWeeks": 4
      },
      "counters": {
        "strong": [
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 50.1,
            "delta": 0.1,
            "matches": 76369,
            "confidence": "alta"
          }
        ],
        "weak": [
          {
            "name": "Graves",
            "slug": "graves",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp",
            "wr": 36.7,
            "delta": -13.3,
            "matches": 157526,
            "confidence": "alta"
          },
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 37.8,
            "delta": -12.2,
            "matches": 135464,
            "confidence": "alta"
          },
          {
            "name": "Rat King",
            "slug": "rat-king",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp",
            "wr": 38.3,
            "delta": -11.7,
            "matches": 157032,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 51.6,
          "delta": 1.4,
          "expected": 50.3,
          "matches": 54601,
          "confidence": "alta",
          "name": "Paige",
          "slug": "paige",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp"
        },
        {
          "wr": 51.9,
          "delta": 1.2,
          "expected": 50.7,
          "matches": 90964,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 50.3,
          "delta": 0.4,
          "expected": 49.9,
          "matches": 53914,
          "confidence": "alta",
          "name": "Seven",
          "slug": "seven",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp"
        }
      ]
    },
    {
      "id": 18,
      "name": "Mo & Krill",
      "slug": "mo-and-krill",
      "roleLabel": "Tanque / Supresión",
      "type": "brawler",
      "typeLabel": "Tanque / Bruiser",
      "tier": "B",
      "complexity": 3,
      "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/digger_card.webp",
      "smallImage": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/digger_sm.webp",
      "background": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/backgrounds/krill_bg.webp",
      "stats": {
        "d7": {
          "matches": 210825,
          "wins": 102175,
          "losses": 108650,
          "bans": 36836,
          "decided": 210825,
          "wr": 48.5,
          "adjWr": 48.5,
          "pickRate": 15.8,
          "banRate": 3.2,
          "presence": 19,
          "confidence": "alta"
        },
        "d30": {
          "matches": 1083094,
          "wins": 526146,
          "losses": 556948,
          "bans": 201542,
          "decided": 1083094,
          "wr": 48.6,
          "adjWr": 48.6,
          "pickRate": 15.6,
          "banRate": 3.3,
          "presence": 18.9,
          "confidence": "alta"
        },
        "d90": {
          "matches": 3224288,
          "wins": 1581285,
          "losses": 1643003,
          "bans": 589468,
          "decided": 3224288,
          "wr": 49,
          "adjWr": 49,
          "pickRate": 17.5,
          "banRate": 4.8,
          "presence": 22.3,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-09-27",
          "bucket": 1790467200,
          "matches": 189253,
          "wr": 51.3,
          "adjWr": 51.3,
          "pickRate": 30.4,
          "banRate": 10.3,
          "presence": 40.7,
          "partial": false
        },
        {
          "week": "2026-10-04",
          "bucket": 1791072000,
          "matches": 199009,
          "wr": 48.3,
          "adjWr": 48.3,
          "pickRate": 21.3,
          "banRate": 10.1,
          "presence": 31.4,
          "partial": false
        },
        {
          "week": "2026-10-11",
          "bucket": 1791676800,
          "matches": 233555,
          "wr": 49.3,
          "adjWr": 49.3,
          "pickRate": 18.8,
          "banRate": 9,
          "presence": 27.8,
          "partial": false
        },
        {
          "week": "2026-10-18",
          "bucket": 1792281600,
          "matches": 284304,
          "wr": 51,
          "adjWr": 51,
          "pickRate": 18.2,
          "banRate": 8.6,
          "presence": 26.8,
          "partial": false
        },
        {
          "week": "2026-10-25",
          "bucket": 1792886400,
          "matches": 359077,
          "wr": 50.4,
          "adjWr": 50.4,
          "pickRate": 21,
          "banRate": 8.1,
          "presence": 29.1,
          "partial": false
        },
        {
          "week": "2026-11-01",
          "bucket": 1793491200,
          "matches": 287737,
          "wr": 47,
          "adjWr": 47,
          "pickRate": 16.1,
          "banRate": 5.6,
          "presence": 21.7,
          "partial": false
        },
        {
          "week": "2026-11-08",
          "bucket": 1794096000,
          "matches": 274314,
          "wr": 47.7,
          "adjWr": 47.7,
          "pickRate": 15.2,
          "banRate": 4.6,
          "presence": 19.8,
          "partial": false
        },
        {
          "week": "2026-11-15",
          "bucket": 1794700800,
          "matches": 257871,
          "wr": 47.9,
          "adjWr": 47.9,
          "pickRate": 15.1,
          "banRate": 3.9,
          "presence": 19,
          "partial": false
        },
        {
          "week": "2026-11-22",
          "bucket": 1795305600,
          "matches": 266293,
          "wr": 48.5,
          "adjWr": 48.5,
          "pickRate": 15.7,
          "banRate": 3.4,
          "presence": 19.1,
          "partial": false
        },
        {
          "week": "2026-11-29",
          "bucket": 1795910400,
          "matches": 267924,
          "wr": 48.7,
          "adjWr": 48.7,
          "pickRate": 15.4,
          "banRate": 3.3,
          "presence": 18.7,
          "partial": false
        },
        {
          "week": "2026-12-06",
          "bucket": 1796515200,
          "matches": 257288,
          "wr": 48.7,
          "adjWr": 48.7,
          "pickRate": 15.5,
          "banRate": 3.3,
          "presence": 18.8,
          "partial": false
        },
        {
          "week": "2026-12-13",
          "bucket": 1797120000,
          "matches": 233878,
          "wr": 48.4,
          "adjWr": 48.4,
          "pickRate": 15.8,
          "banRate": 3.2,
          "presence": 19,
          "partial": false
        },
        {
          "week": "2026-12-20",
          "bucket": 1797724800,
          "matches": 34762,
          "wr": 48.6,
          "adjWr": 48.6,
          "pickRate": 15.9,
          "banRate": 3.2,
          "presence": 19.1,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": 0.1,
        "wrDelta": -0.1,
        "presence": 19,
        "previousPresence": 18.9,
        "wr": 48.4,
        "matches": 233878,
        "weeks": 12,
        "previousWeeks": 4
      },
      "counters": {
        "strong": [
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 55.6,
            "delta": 5.6,
            "matches": 98548,
            "confidence": "alta"
          },
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 54.6,
            "delta": 4.6,
            "matches": 64923,
            "confidence": "alta"
          },
          {
            "name": "Mina",
            "slug": "mina",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/vampirebat_card.webp",
            "wr": 54.6,
            "delta": 4.6,
            "matches": 187940,
            "confidence": "alta"
          }
        ],
        "weak": [
          {
            "name": "Seven",
            "slug": "seven",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp",
            "wr": 42.8,
            "delta": -7.2,
            "matches": 192837,
            "confidence": "alta"
          },
          {
            "name": "Graves",
            "slug": "graves",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp",
            "wr": 43,
            "delta": -7,
            "matches": 251867,
            "confidence": "alta"
          },
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 43.3,
            "delta": -6.7,
            "matches": 170321,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 56.8,
          "delta": 4.3,
          "expected": 52.5,
          "matches": 83664,
          "confidence": "alta",
          "name": "Rat King",
          "slug": "rat-king",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp"
        },
        {
          "wr": 56.6,
          "delta": 3.5,
          "expected": 53.1,
          "matches": 97161,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 56.1,
          "delta": 3.4,
          "expected": 52.7,
          "matches": 63185,
          "confidence": "alta",
          "name": "Paige",
          "slug": "paige",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp"
        }
      ]
    },
    {
      "id": 87,
      "name": "Nurse Harrow",
      "slug": "nurse-harrow",
      "roleLabel": "Soporte / Control",
      "type": "healer",
      "typeLabel": "Versátil",
      "tier": "A",
      "complexity": 1,
      "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/nurse_card.webp",
      "smallImage": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/nurse_sm.webp",
      "background": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/backgrounds/nurse_bg.webp",
      "stats": {
        "d7": {
          "matches": 284080,
          "wins": 145567,
          "losses": 138513,
          "bans": 86620,
          "decided": 284080,
          "wr": 51.2,
          "adjWr": 51.2,
          "pickRate": 21.3,
          "banRate": 7.6,
          "presence": 28.9,
          "confidence": "alta"
        },
        "d30": {
          "matches": 1522439,
          "wins": 779655,
          "losses": 742784,
          "bans": 435836,
          "decided": 1522439,
          "wr": 51.2,
          "adjWr": 51.2,
          "pickRate": 22,
          "banRate": 7.2,
          "presence": 29.2,
          "confidence": "alta"
        },
        "d90": {
          "matches": 4319904,
          "wins": 2211715,
          "losses": 2108189,
          "bans": 720579,
          "decided": 4319904,
          "wr": 51.2,
          "adjWr": 51.2,
          "pickRate": 23.5,
          "banRate": 5.8,
          "presence": 29.3,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-10-18",
          "bucket": 1792281600,
          "matches": 694481,
          "wr": 51.3,
          "adjWr": 51.3,
          "pickRate": 44.5,
          "banRate": 0,
          "presence": 44.5,
          "partial": false
        },
        {
          "week": "2026-10-25",
          "bucket": 1792886400,
          "matches": 782871,
          "wr": 52,
          "adjWr": 52,
          "pickRate": 45.7,
          "banRate": 1.2,
          "presence": 46.9,
          "partial": false
        },
        {
          "week": "2026-11-01",
          "bucket": 1793491200,
          "matches": 504506,
          "wr": 49.9,
          "adjWr": 49.9,
          "pickRate": 28.3,
          "banRate": 7.2,
          "presence": 35.5,
          "partial": false
        },
        {
          "week": "2026-11-08",
          "bucket": 1794096000,
          "matches": 444688,
          "wr": 50.7,
          "adjWr": 50.7,
          "pickRate": 24.6,
          "banRate": 7.4,
          "presence": 32,
          "partial": false
        },
        {
          "week": "2026-11-15",
          "bucket": 1794700800,
          "matches": 403675,
          "wr": 51.6,
          "adjWr": 51.6,
          "pickRate": 23.7,
          "banRate": 6.9,
          "presence": 30.6,
          "partial": false
        },
        {
          "week": "2026-11-22",
          "bucket": 1795305600,
          "matches": 388097,
          "wr": 51.4,
          "adjWr": 51.4,
          "pickRate": 22.9,
          "banRate": 6.7,
          "presence": 29.6,
          "partial": false
        },
        {
          "week": "2026-11-29",
          "bucket": 1795910400,
          "matches": 384534,
          "wr": 51,
          "adjWr": 51,
          "pickRate": 22.1,
          "banRate": 7.1,
          "presence": 29.2,
          "partial": false
        },
        {
          "week": "2026-12-06",
          "bucket": 1796515200,
          "matches": 355055,
          "wr": 51.1,
          "adjWr": 51.1,
          "pickRate": 21.5,
          "banRate": 7.2,
          "presence": 28.7,
          "partial": false
        },
        {
          "week": "2026-12-13",
          "bucket": 1797120000,
          "matches": 315094,
          "wr": 51.3,
          "adjWr": 51.3,
          "pickRate": 21.3,
          "banRate": 7.5,
          "presence": 28.8,
          "partial": false
        },
        {
          "week": "2026-12-20",
          "bucket": 1797724800,
          "matches": 46903,
          "wr": 50.9,
          "adjWr": 50.9,
          "pickRate": 21.5,
          "banRate": 7.9,
          "presence": 29.4,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": -0.7,
        "wrDelta": 0,
        "presence": 28.8,
        "previousPresence": 29.5,
        "wr": 51.3,
        "matches": 315094,
        "weeks": 9,
        "previousWeeks": 4
      },
      "counters": {
        "strong": [
          {
            "name": "Mina",
            "slug": "mina",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/vampirebat_card.webp",
            "wr": 57.3,
            "delta": 7.3,
            "matches": 244540,
            "confidence": "alta"
          },
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 57.2,
            "delta": 7.2,
            "matches": 84250,
            "confidence": "alta"
          },
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 56.2,
            "delta": 6.2,
            "matches": 143665,
            "confidence": "alta"
          }
        ],
        "weak": [
          {
            "name": "Graves",
            "slug": "graves",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp",
            "wr": 44.7,
            "delta": -5.3,
            "matches": 313795,
            "confidence": "alta"
          },
          {
            "name": "Seven",
            "slug": "seven",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp",
            "wr": 45.5,
            "delta": -4.5,
            "matches": 235186,
            "confidence": "alta"
          },
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 45.5,
            "delta": -4.5,
            "matches": 255527,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 56.7,
          "delta": 4.2,
          "expected": 52.5,
          "matches": 56877,
          "confidence": "alta",
          "name": "Baba",
          "slug": "baba",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/baba_card.webp"
        },
        {
          "wr": 57.9,
          "delta": 3.7,
          "expected": 54.2,
          "matches": 160161,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 55.9,
          "delta": 3.4,
          "expected": 52.5,
          "matches": 18313,
          "confidence": "alta",
          "name": "Kelvin",
          "slug": "kelvin",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/kelvin_card.webp"
        }
      ]
    },
    {
      "id": 67,
      "name": "Paige",
      "slug": "paige",
      "roleLabel": "Soporte / Bibliomante",
      "type": "healer",
      "typeLabel": "Versátil",
      "tier": "S",
      "complexity": 1,
      "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
      "smallImage": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_sm.webp",
      "background": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/backgrounds/patience_bg.webp",
      "stats": {
        "d7": {
          "matches": 417859,
          "wins": 235230,
          "losses": 182629,
          "bans": 22951,
          "decided": 417859,
          "wr": 56.3,
          "adjWr": 56.3,
          "pickRate": 31.4,
          "banRate": 2,
          "presence": 33.4,
          "confidence": "alta"
        },
        "d30": {
          "matches": 2130040,
          "wins": 1202738,
          "losses": 927302,
          "bans": 109320,
          "decided": 2130040,
          "wr": 56.5,
          "adjWr": 56.5,
          "pickRate": 30.7,
          "banRate": 1.8,
          "presence": 32.5,
          "confidence": "alta"
        },
        "d90": {
          "matches": 5685708,
          "wins": 3203907,
          "losses": 2481801,
          "bans": 250237,
          "decided": 5685708,
          "wr": 56.4,
          "adjWr": 56.4,
          "pickRate": 30.9,
          "banRate": 2,
          "presence": 32.9,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-09-27",
          "bucket": 1790467200,
          "matches": 241532,
          "wr": 56.7,
          "adjWr": 56.7,
          "pickRate": 38.8,
          "banRate": 2,
          "presence": 40.8,
          "partial": false
        },
        {
          "week": "2026-10-04",
          "bucket": 1791072000,
          "matches": 344611,
          "wr": 57,
          "adjWr": 57,
          "pickRate": 36.9,
          "banRate": 2.6,
          "presence": 39.5,
          "partial": false
        },
        {
          "week": "2026-10-11",
          "bucket": 1791676800,
          "matches": 409183,
          "wr": 56.7,
          "adjWr": 56.7,
          "pickRate": 32.9,
          "banRate": 3,
          "presence": 35.9,
          "partial": false
        },
        {
          "week": "2026-10-18",
          "bucket": 1792281600,
          "matches": 454436,
          "wr": 55.5,
          "adjWr": 55.5,
          "pickRate": 29.1,
          "banRate": 3.1,
          "presence": 32.2,
          "partial": false
        },
        {
          "week": "2026-10-25",
          "bucket": 1792886400,
          "matches": 467619,
          "wr": 55.4,
          "adjWr": 55.4,
          "pickRate": 27.3,
          "banRate": 2.6,
          "presence": 29.9,
          "partial": false
        },
        {
          "week": "2026-11-01",
          "bucket": 1793491200,
          "matches": 525961,
          "wr": 56.6,
          "adjWr": 56.6,
          "pickRate": 29.5,
          "banRate": 2,
          "presence": 31.5,
          "partial": false
        },
        {
          "week": "2026-11-08",
          "bucket": 1794096000,
          "matches": 549728,
          "wr": 56.5,
          "adjWr": 56.5,
          "pickRate": 30.4,
          "banRate": 1.9,
          "presence": 32.3,
          "partial": false
        },
        {
          "week": "2026-11-15",
          "bucket": 1794700800,
          "matches": 506579,
          "wr": 56.4,
          "adjWr": 56.4,
          "pickRate": 29.8,
          "banRate": 1.7,
          "presence": 31.5,
          "partial": false
        },
        {
          "week": "2026-11-22",
          "bucket": 1795305600,
          "matches": 487223,
          "wr": 56.3,
          "adjWr": 56.3,
          "pickRate": 28.8,
          "banRate": 1.5,
          "presence": 30.3,
          "partial": false
        },
        {
          "week": "2026-11-29",
          "bucket": 1795910400,
          "matches": 549015,
          "wr": 56.7,
          "adjWr": 56.7,
          "pickRate": 31.6,
          "banRate": 1.7,
          "presence": 33.3,
          "partial": false
        },
        {
          "week": "2026-12-06",
          "bucket": 1796515200,
          "matches": 521077,
          "wr": 56.6,
          "adjWr": 56.6,
          "pickRate": 31.5,
          "banRate": 2,
          "presence": 33.5,
          "partial": false
        },
        {
          "week": "2026-12-13",
          "bucket": 1797120000,
          "matches": 461367,
          "wr": 56.3,
          "adjWr": 56.3,
          "pickRate": 31.2,
          "banRate": 2,
          "presence": 33.2,
          "partial": false
        },
        {
          "week": "2026-12-20",
          "bucket": 1797724800,
          "matches": 69862,
          "wr": 56.2,
          "adjWr": 56.2,
          "pickRate": 32,
          "banRate": 2,
          "presence": 34,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": 1.1,
        "wrDelta": -0.2,
        "presence": 33.2,
        "previousPresence": 32.2,
        "wr": 56.3,
        "matches": 461367,
        "weeks": 12,
        "previousWeeks": 4
      },
      "counters": {
        "strong": [
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 62.2,
            "delta": 12.2,
            "matches": 135464,
            "confidence": "alta"
          },
          {
            "name": "Mina",
            "slug": "mina",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/vampirebat_card.webp",
            "wr": 61.6,
            "delta": 11.6,
            "matches": 316376,
            "confidence": "alta"
          },
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 61.4,
            "delta": 11.4,
            "matches": 135423,
            "confidence": "alta"
          }
        ],
        "weak": []
      },
      "synergies": [
        {
          "wr": 63.9,
          "delta": 7.1,
          "expected": 56.8,
          "matches": 222463,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 61,
          "delta": 5.8,
          "expected": 55.2,
          "matches": 252756,
          "confidence": "alta",
          "name": "Haze",
          "slug": "haze",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/haze_card.webp"
        },
        {
          "wr": 59.8,
          "delta": 5.6,
          "expected": 54.2,
          "matches": 37407,
          "confidence": "alta",
          "name": "Dynamo",
          "slug": "dynamo",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/sumo_card.webp"
        }
      ]
    },
    {
      "id": 10,
      "name": "Paradox",
      "slug": "paradox",
      "roleLabel": "Control / Duelista",
      "type": "marksman",
      "typeLabel": "Tirador",
      "tier": "C",
      "complexity": 3,
      "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/chrono_card.webp",
      "smallImage": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/chrono_sm.webp",
      "background": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/backgrounds/paradox_bg.webp",
      "stats": {
        "d7": {
          "matches": 362023,
          "wins": 168446,
          "losses": 193577,
          "bans": 28545,
          "decided": 362023,
          "wr": 46.5,
          "adjWr": 46.5,
          "pickRate": 27.2,
          "banRate": 2.5,
          "presence": 29.7,
          "confidence": "alta"
        },
        "d30": {
          "matches": 2020154,
          "wins": 941443,
          "losses": 1078711,
          "bans": 180811,
          "decided": 2020154,
          "wr": 46.6,
          "adjWr": 46.6,
          "pickRate": 29.2,
          "banRate": 3,
          "presence": 32.2,
          "confidence": "alta"
        },
        "d90": {
          "matches": 5256459,
          "wins": 2447971,
          "losses": 2808488,
          "bans": 298309,
          "decided": 5256459,
          "wr": 46.6,
          "adjWr": 46.6,
          "pickRate": 28.6,
          "banRate": 2.4,
          "presence": 31,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-09-27",
          "bucket": 1790467200,
          "matches": 189621,
          "wr": 45.8,
          "adjWr": 45.8,
          "pickRate": 30.4,
          "banRate": 2.1,
          "presence": 32.5,
          "partial": false
        },
        {
          "week": "2026-10-04",
          "bucket": 1791072000,
          "matches": 240765,
          "wr": 46,
          "adjWr": 46,
          "pickRate": 25.8,
          "banRate": 1.9,
          "presence": 27.7,
          "partial": false
        },
        {
          "week": "2026-10-11",
          "bucket": 1791676800,
          "matches": 291060,
          "wr": 46.6,
          "adjWr": 46.6,
          "pickRate": 23.4,
          "banRate": 1.7,
          "presence": 25.1,
          "partial": false
        },
        {
          "week": "2026-10-18",
          "bucket": 1792281600,
          "matches": 364532,
          "wr": 45.7,
          "adjWr": 45.7,
          "pickRate": 23.4,
          "banRate": 1.8,
          "presence": 25.2,
          "partial": false
        },
        {
          "week": "2026-10-25",
          "bucket": 1792886400,
          "matches": 418760,
          "wr": 46,
          "adjWr": 46,
          "pickRate": 24.5,
          "banRate": 1.6,
          "presence": 26.1,
          "partial": false
        },
        {
          "week": "2026-11-01",
          "bucket": 1793491200,
          "matches": 503721,
          "wr": 46.9,
          "adjWr": 46.9,
          "pickRate": 28.2,
          "banRate": 1.4,
          "presence": 29.6,
          "partial": false
        },
        {
          "week": "2026-11-08",
          "bucket": 1794096000,
          "matches": 607226,
          "wr": 47.1,
          "adjWr": 47.1,
          "pickRate": 33.6,
          "banRate": 2,
          "presence": 35.6,
          "partial": false
        },
        {
          "week": "2026-11-15",
          "bucket": 1794700800,
          "matches": 591122,
          "wr": 47.2,
          "adjWr": 47.2,
          "pickRate": 34.7,
          "banRate": 2.7,
          "presence": 37.4,
          "partial": false
        },
        {
          "week": "2026-11-22",
          "bucket": 1795305600,
          "matches": 565049,
          "wr": 46.7,
          "adjWr": 46.7,
          "pickRate": 33.3,
          "banRate": 3.3,
          "presence": 36.6,
          "partial": false
        },
        {
          "week": "2026-11-29",
          "bucket": 1795910400,
          "matches": 500013,
          "wr": 46.4,
          "adjWr": 46.4,
          "pickRate": 28.8,
          "banRate": 3.2,
          "presence": 32,
          "partial": false
        },
        {
          "week": "2026-12-06",
          "bucket": 1796515200,
          "matches": 447879,
          "wr": 46.7,
          "adjWr": 46.7,
          "pickRate": 27.1,
          "banRate": 2.8,
          "presence": 29.9,
          "partial": false
        },
        {
          "week": "2026-12-13",
          "bucket": 1797120000,
          "matches": 396281,
          "wr": 46.5,
          "adjWr": 46.5,
          "pickRate": 26.8,
          "banRate": 2.5,
          "presence": 29.3,
          "partial": false
        },
        {
          "week": "2026-12-20",
          "bucket": 1797724800,
          "matches": 61336,
          "wr": 46.6,
          "adjWr": 46.6,
          "pickRate": 28.1,
          "banRate": 2.4,
          "presence": 30.5,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": -4.7,
        "wrDelta": -0.2,
        "presence": 29.3,
        "previousPresence": 34,
        "wr": 46.5,
        "matches": 396281,
        "weeks": 12,
        "previousWeeks": 4
      },
      "counters": {
        "strong": [
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 52.7,
            "delta": 2.7,
            "matches": 87838,
            "confidence": "alta"
          },
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 52.2,
            "delta": 2.2,
            "matches": 234682,
            "confidence": "alta"
          },
          {
            "name": "Mina",
            "slug": "mina",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/vampirebat_card.webp",
            "wr": 51.8,
            "delta": 1.8,
            "matches": 389941,
            "confidence": "alta"
          }
        ],
        "weak": [
          {
            "name": "Graves",
            "slug": "graves",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp",
            "wr": 38.9,
            "delta": -11.1,
            "matches": 410834,
            "confidence": "alta"
          },
          {
            "name": "Rat King",
            "slug": "rat-king",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp",
            "wr": 40.3,
            "delta": -9.7,
            "matches": 387013,
            "confidence": "alta"
          },
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 40.4,
            "delta": -9.6,
            "matches": 231563,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 54.1,
          "delta": 2.2,
          "expected": 51.9,
          "matches": 171288,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 52.1,
          "delta": 1,
          "expected": 51.1,
          "matches": 175963,
          "confidence": "alta",
          "name": "Seven",
          "slug": "seven",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp"
        },
        {
          "wr": 50.8,
          "delta": 0.6,
          "expected": 50.2,
          "matches": 74069,
          "confidence": "alta",
          "name": "Kelvin",
          "slug": "kelvin",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/kelvin_card.webp"
        }
      ]
    },
    {
      "id": 50,
      "name": "Pocket",
      "slug": "pocket",
      "roleLabel": "Asesino / Mago",
      "type": "assassin",
      "typeLabel": "Asesino",
      "tier": "D",
      "complexity": 2,
      "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
      "smallImage": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_sm.webp",
      "background": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/backgrounds/pocket_bg.webp",
      "stats": {
        "d7": {
          "matches": 256256,
          "wins": 113721,
          "losses": 142535,
          "bans": 12742,
          "decided": 256256,
          "wr": 44.4,
          "adjWr": 44.4,
          "pickRate": 19.2,
          "banRate": 1.1,
          "presence": 20.3,
          "confidence": "alta"
        },
        "d30": {
          "matches": 1360014,
          "wins": 605069,
          "losses": 754945,
          "bans": 61825,
          "decided": 1360014,
          "wr": 44.5,
          "adjWr": 44.5,
          "pickRate": 19.6,
          "banRate": 1,
          "presence": 20.6,
          "confidence": "alta"
        },
        "d90": {
          "matches": 3525145,
          "wins": 1568074,
          "losses": 1957071,
          "bans": 132995,
          "decided": 3525145,
          "wr": 44.5,
          "adjWr": 44.5,
          "pickRate": 19.2,
          "banRate": 1.1,
          "presence": 20.3,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-09-27",
          "bucket": 1790467200,
          "matches": 155609,
          "wr": 45.3,
          "adjWr": 45.3,
          "pickRate": 25,
          "banRate": 1.8,
          "presence": 26.8,
          "partial": false
        },
        {
          "week": "2026-10-04",
          "bucket": 1791072000,
          "matches": 195353,
          "wr": 44.5,
          "adjWr": 44.5,
          "pickRate": 20.9,
          "banRate": 1.7,
          "presence": 22.6,
          "partial": false
        },
        {
          "week": "2026-10-11",
          "bucket": 1791676800,
          "matches": 218456,
          "wr": 44.7,
          "adjWr": 44.7,
          "pickRate": 17.6,
          "banRate": 1.5,
          "presence": 19.1,
          "partial": false
        },
        {
          "week": "2026-10-18",
          "bucket": 1792281600,
          "matches": 251965,
          "wr": 44.4,
          "adjWr": 44.4,
          "pickRate": 16.2,
          "banRate": 1.4,
          "presence": 17.6,
          "partial": false
        },
        {
          "week": "2026-10-25",
          "bucket": 1792886400,
          "matches": 281805,
          "wr": 44.3,
          "adjWr": 44.3,
          "pickRate": 16.5,
          "banRate": 1.3,
          "presence": 17.8,
          "partial": false
        },
        {
          "week": "2026-11-01",
          "bucket": 1793491200,
          "matches": 340769,
          "wr": 44.4,
          "adjWr": 44.4,
          "pickRate": 19.1,
          "banRate": 1,
          "presence": 20.1,
          "partial": false
        },
        {
          "week": "2026-11-08",
          "bucket": 1794096000,
          "matches": 352181,
          "wr": 44.3,
          "adjWr": 44.3,
          "pickRate": 19.5,
          "banRate": 1,
          "presence": 20.5,
          "partial": false
        },
        {
          "week": "2026-11-15",
          "bucket": 1794700800,
          "matches": 336477,
          "wr": 44.2,
          "adjWr": 44.2,
          "pickRate": 19.8,
          "banRate": 0.9,
          "presence": 20.7,
          "partial": false
        },
        {
          "week": "2026-11-22",
          "bucket": 1795305600,
          "matches": 328263,
          "wr": 44.4,
          "adjWr": 44.4,
          "pickRate": 19.4,
          "banRate": 0.9,
          "presence": 20.3,
          "partial": false
        },
        {
          "week": "2026-11-29",
          "bucket": 1795910400,
          "matches": 342708,
          "wr": 44.6,
          "adjWr": 44.6,
          "pickRate": 19.7,
          "banRate": 1,
          "presence": 20.7,
          "partial": false
        },
        {
          "week": "2026-12-06",
          "bucket": 1796515200,
          "matches": 333496,
          "wr": 44.6,
          "adjWr": 44.6,
          "pickRate": 20.2,
          "banRate": 1.1,
          "presence": 21.3,
          "partial": false
        },
        {
          "week": "2026-12-13",
          "bucket": 1797120000,
          "matches": 285151,
          "wr": 44.4,
          "adjWr": 44.4,
          "pickRate": 19.3,
          "banRate": 1.1,
          "presence": 20.4,
          "partial": false
        },
        {
          "week": "2026-12-20",
          "bucket": 1797724800,
          "matches": 42191,
          "wr": 44.1,
          "adjWr": 44.1,
          "pickRate": 19.3,
          "banRate": 1.2,
          "presence": 20.5,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": -0.4,
        "wrDelta": 0,
        "presence": 20.4,
        "previousPresence": 20.8,
        "wr": 44.4,
        "matches": 285151,
        "weeks": 12,
        "previousWeeks": 4
      },
      "counters": {
        "strong": [],
        "weak": [
          {
            "name": "Graves",
            "slug": "graves",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp",
            "wr": 37.5,
            "delta": -12.5,
            "matches": 265589,
            "confidence": "alta"
          },
          {
            "name": "Rat King",
            "slug": "rat-king",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp",
            "wr": 38.4,
            "delta": -11.6,
            "matches": 276922,
            "confidence": "alta"
          },
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 38.6,
            "delta": -11.4,
            "matches": 135423,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 51.7,
          "delta": 0.9,
          "expected": 50.9,
          "matches": 136222,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 50.2,
          "delta": 0.2,
          "expected": 50.1,
          "matches": 103165,
          "confidence": "alta",
          "name": "Seven",
          "slug": "seven",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp"
        },
        {
          "wr": 49.2,
          "delta": 0.1,
          "expected": 49.2,
          "matches": 39107,
          "confidence": "alta",
          "name": "Kelvin",
          "slug": "kelvin",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/kelvin_card.webp"
        }
      ]
    },
    {
      "id": 84,
      "name": "Rat King",
      "slug": "rat-king",
      "roleLabel": "Tanque / Zona",
      "type": "brawler",
      "typeLabel": "Tanque / Bruiser",
      "tier": "S",
      "complexity": 3,
      "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp",
      "smallImage": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_sm.webp",
      "background": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/backgrounds/ratking_bg.webp",
      "stats": {
        "d7": {
          "matches": 482734,
          "wins": 269946,
          "losses": 212788,
          "bans": 23207,
          "decided": 482734,
          "wr": 55.9,
          "adjWr": 55.9,
          "pickRate": 36.2,
          "banRate": 2,
          "presence": 38.2,
          "confidence": "alta"
        },
        "d30": {
          "matches": 2595193,
          "wins": 1444145,
          "losses": 1151048,
          "bans": 126968,
          "decided": 2595193,
          "wr": 55.6,
          "adjWr": 55.6,
          "pickRate": 37.5,
          "banRate": 2.1,
          "presence": 39.6,
          "confidence": "alta"
        },
        "d90": {
          "matches": 8463120,
          "wins": 4730540,
          "losses": 3732580,
          "bans": 226015,
          "decided": 8463120,
          "wr": 55.9,
          "adjWr": 55.9,
          "pickRate": 46,
          "banRate": 1.8,
          "presence": 47.8,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-09-27",
          "bucket": 1790467200,
          "matches": 159306,
          "wr": 60.5,
          "adjWr": 60.5,
          "pickRate": 25.6,
          "banRate": 0,
          "presence": 25.6,
          "partial": false
        },
        {
          "week": "2026-10-04",
          "bucket": 1791072000,
          "matches": 844255,
          "wr": 58.1,
          "adjWr": 58.1,
          "pickRate": 90.3,
          "banRate": 0,
          "presence": 90.3,
          "partial": false
        },
        {
          "week": "2026-10-11",
          "bucket": 1791676800,
          "matches": 884449,
          "wr": 56.9,
          "adjWr": 56.9,
          "pickRate": 71.1,
          "banRate": 0,
          "presence": 71.1,
          "partial": false
        },
        {
          "week": "2026-10-18",
          "bucket": 1792281600,
          "matches": 888086,
          "wr": 56.3,
          "adjWr": 56.3,
          "pickRate": 56.9,
          "banRate": 0,
          "presence": 56.9,
          "partial": false
        },
        {
          "week": "2026-10-25",
          "bucket": 1792886400,
          "matches": 947701,
          "wr": 55.6,
          "adjWr": 55.6,
          "pickRate": 55.3,
          "banRate": 0.4,
          "presence": 55.7,
          "partial": false
        },
        {
          "week": "2026-11-01",
          "bucket": 1793491200,
          "matches": 797422,
          "wr": 54.6,
          "adjWr": 54.6,
          "pickRate": 44.7,
          "banRate": 2.5,
          "presence": 47.2,
          "partial": false
        },
        {
          "week": "2026-11-08",
          "bucket": 1794096000,
          "matches": 750219,
          "wr": 54.6,
          "adjWr": 54.6,
          "pickRate": 41.6,
          "banRate": 2.7,
          "presence": 44.3,
          "partial": false
        },
        {
          "week": "2026-11-15",
          "bucket": 1794700800,
          "matches": 651049,
          "wr": 54.3,
          "adjWr": 54.3,
          "pickRate": 38.2,
          "banRate": 2.3,
          "presence": 40.5,
          "partial": false
        },
        {
          "week": "2026-11-22",
          "bucket": 1795305600,
          "matches": 647433,
          "wr": 54.9,
          "adjWr": 54.9,
          "pickRate": 38.2,
          "banRate": 2.1,
          "presence": 40.3,
          "partial": false
        },
        {
          "week": "2026-11-29",
          "bucket": 1795910400,
          "matches": 652915,
          "wr": 55.9,
          "adjWr": 55.9,
          "pickRate": 37.6,
          "banRate": 2.1,
          "presence": 39.7,
          "partial": false
        },
        {
          "week": "2026-12-06",
          "bucket": 1796515200,
          "matches": 619166,
          "wr": 56,
          "adjWr": 56,
          "pickRate": 37.4,
          "banRate": 2.1,
          "presence": 39.5,
          "partial": false
        },
        {
          "week": "2026-12-13",
          "bucket": 1797120000,
          "matches": 543000,
          "wr": 56,
          "adjWr": 56,
          "pickRate": 36.7,
          "banRate": 2,
          "presence": 38.7,
          "partial": false
        },
        {
          "week": "2026-12-20",
          "bucket": 1797724800,
          "matches": 78119,
          "wr": 55.8,
          "adjWr": 55.8,
          "pickRate": 35.7,
          "banRate": 2,
          "presence": 37.7,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": -1.3,
        "wrDelta": 0.7,
        "presence": 38.7,
        "previousPresence": 40,
        "wr": 56,
        "matches": 543000,
        "weeks": 12,
        "previousWeeks": 4
      },
      "counters": {
        "strong": [
          {
            "name": "Mina",
            "slug": "mina",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/vampirebat_card.webp",
            "wr": 61.9,
            "delta": 11.9,
            "matches": 472628,
            "confidence": "alta"
          },
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 61.7,
            "delta": 11.7,
            "matches": 157032,
            "confidence": "alta"
          },
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 61.5,
            "delta": 11.5,
            "matches": 276922,
            "confidence": "alta"
          }
        ],
        "weak": [
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 49.5,
            "delta": -0.5,
            "matches": 413770,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 61.8,
          "delta": 7,
          "expected": 54.8,
          "matches": 129341,
          "confidence": "alta",
          "name": "Victor",
          "slug": "victor",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/frank_card.webp"
        },
        {
          "wr": 63.2,
          "delta": 6.7,
          "expected": 56.6,
          "matches": 394580,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 60,
          "delta": 5.2,
          "expected": 54.9,
          "matches": 93161,
          "confidence": "alta",
          "name": "Kelvin",
          "slug": "kelvin",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/kelvin_card.webp"
        }
      ]
    },
    {
      "id": 79,
      "name": "Rem",
      "slug": "rem",
      "roleLabel": "Soporte / Control",
      "type": "healer",
      "typeLabel": "Versátil",
      "tier": "C",
      "complexity": 3,
      "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/familiar_card.webp",
      "smallImage": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/familiar_sm.webp",
      "background": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/backgrounds/familiar_bg.webp",
      "stats": {
        "d7": {
          "matches": 476083,
          "wins": 223164,
          "losses": 252919,
          "bans": 24178,
          "decided": 476083,
          "wr": 46.9,
          "adjWr": 46.9,
          "pickRate": 35.7,
          "banRate": 2.1,
          "presence": 37.8,
          "confidence": "alta"
        },
        "d30": {
          "matches": 2329055,
          "wins": 1082954,
          "losses": 1246101,
          "bans": 118211,
          "decided": 2329055,
          "wr": 46.5,
          "adjWr": 46.5,
          "pickRate": 33.6,
          "banRate": 1.9,
          "presence": 35.5,
          "confidence": "alta"
        },
        "d90": {
          "matches": 6160858,
          "wins": 2833413,
          "losses": 3327445,
          "bans": 303684,
          "decided": 6160858,
          "wr": 46,
          "adjWr": 46,
          "pickRate": 33.5,
          "banRate": 2.5,
          "presence": 36,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-09-27",
          "bucket": 1790467200,
          "matches": 277971,
          "wr": 46.5,
          "adjWr": 46.5,
          "pickRate": 44.6,
          "banRate": 4.8,
          "presence": 49.4,
          "partial": false
        },
        {
          "week": "2026-10-04",
          "bucket": 1791072000,
          "matches": 368122,
          "wr": 46.5,
          "adjWr": 46.5,
          "pickRate": 39.4,
          "banRate": 5,
          "presence": 44.4,
          "partial": false
        },
        {
          "week": "2026-10-11",
          "bucket": 1791676800,
          "matches": 436278,
          "wr": 46.7,
          "adjWr": 46.7,
          "pickRate": 35.1,
          "banRate": 4.7,
          "presence": 39.8,
          "partial": false
        },
        {
          "week": "2026-10-18",
          "bucket": 1792281600,
          "matches": 502747,
          "wr": 45.1,
          "adjWr": 45.1,
          "pickRate": 32.2,
          "banRate": 4.3,
          "presence": 36.5,
          "partial": false
        },
        {
          "week": "2026-10-25",
          "bucket": 1792886400,
          "matches": 527484,
          "wr": 45,
          "adjWr": 45,
          "pickRate": 30.8,
          "banRate": 3.5,
          "presence": 34.3,
          "partial": false
        },
        {
          "week": "2026-11-01",
          "bucket": 1793491200,
          "matches": 577739,
          "wr": 45.2,
          "adjWr": 45.2,
          "pickRate": 32.4,
          "banRate": 2.6,
          "presence": 35,
          "partial": false
        },
        {
          "week": "2026-11-08",
          "bucket": 1794096000,
          "matches": 568832,
          "wr": 45.4,
          "adjWr": 45.4,
          "pickRate": 31.5,
          "banRate": 2.3,
          "presence": 33.8,
          "partial": false
        },
        {
          "week": "2026-11-15",
          "bucket": 1794700800,
          "matches": 519244,
          "wr": 45.4,
          "adjWr": 45.4,
          "pickRate": 30.5,
          "banRate": 1.9,
          "presence": 32.4,
          "partial": false
        },
        {
          "week": "2026-11-22",
          "bucket": 1795305600,
          "matches": 529545,
          "wr": 45.7,
          "adjWr": 45.7,
          "pickRate": 31.3,
          "banRate": 1.8,
          "presence": 33.1,
          "partial": false
        },
        {
          "week": "2026-11-29",
          "bucket": 1795910400,
          "matches": 584002,
          "wr": 46.7,
          "adjWr": 46.7,
          "pickRate": 33.6,
          "banRate": 1.9,
          "presence": 35.5,
          "partial": false
        },
        {
          "week": "2026-12-06",
          "bucket": 1796515200,
          "matches": 566489,
          "wr": 46.7,
          "adjWr": 46.7,
          "pickRate": 34.2,
          "banRate": 2,
          "presence": 36.2,
          "partial": false
        },
        {
          "week": "2026-12-13",
          "bucket": 1797120000,
          "matches": 527286,
          "wr": 46.9,
          "adjWr": 46.9,
          "pickRate": 35.7,
          "banRate": 2.1,
          "presence": 37.8,
          "partial": false
        },
        {
          "week": "2026-12-20",
          "bucket": 1797724800,
          "matches": 78046,
          "wr": 46.9,
          "adjWr": 46.9,
          "pickRate": 35.7,
          "banRate": 2.2,
          "presence": 37.9,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": 3.5,
        "wrDelta": 0.8,
        "presence": 37.8,
        "previousPresence": 34.3,
        "wr": 46.9,
        "matches": 527286,
        "weeks": 12,
        "previousWeeks": 4
      },
      "counters": {
        "strong": [
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 52.3,
            "delta": 2.3,
            "matches": 122173,
            "confidence": "alta"
          },
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 51.6,
            "delta": 1.6,
            "matches": 210302,
            "confidence": "alta"
          },
          {
            "name": "Mina",
            "slug": "mina",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/vampirebat_card.webp",
            "wr": 51.5,
            "delta": 1.5,
            "matches": 382893,
            "confidence": "alta"
          }
        ],
        "weak": [
          {
            "name": "Graves",
            "slug": "graves",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp",
            "wr": 38.7,
            "delta": -11.3,
            "matches": 484376,
            "confidence": "alta"
          },
          {
            "name": "Seven",
            "slug": "seven",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp",
            "wr": 39.5,
            "delta": -10.5,
            "matches": 373068,
            "confidence": "alta"
          },
          {
            "name": "Rat King",
            "slug": "rat-king",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp",
            "wr": 40.6,
            "delta": -9.4,
            "matches": 527639,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 52.7,
          "delta": 1.8,
          "expected": 51,
          "matches": 264400,
          "confidence": "alta",
          "name": "Rat King",
          "slug": "rat-king",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp"
        },
        {
          "wr": 52.7,
          "delta": 1.5,
          "expected": 51.2,
          "matches": 39513,
          "confidence": "alta",
          "name": "Paige",
          "slug": "paige",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp"
        },
        {
          "wr": 53.1,
          "delta": 1.5,
          "expected": 51.6,
          "matches": 247929,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        }
      ]
    },
    {
      "id": 2,
      "name": "Seven",
      "slug": "seven",
      "roleLabel": "Carry / Mago de área",
      "type": "mystic",
      "typeLabel": "Místico",
      "tier": "S",
      "complexity": 1,
      "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp",
      "smallImage": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_sm.webp",
      "background": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/backgrounds/seven_bg.webp",
      "stats": {
        "d7": {
          "matches": 529917,
          "wins": 299863,
          "losses": 230054,
          "bans": 26115,
          "decided": 529917,
          "wr": 56.6,
          "adjWr": 56.6,
          "pickRate": 39.8,
          "banRate": 2.3,
          "presence": 42.1,
          "confidence": "alta"
        },
        "d30": {
          "matches": 2635458,
          "wins": 1482569,
          "losses": 1152889,
          "bans": 113994,
          "decided": 2635458,
          "wr": 56.3,
          "adjWr": 56.3,
          "pickRate": 38,
          "banRate": 1.9,
          "presence": 39.9,
          "confidence": "alta"
        },
        "d90": {
          "matches": 6628185,
          "wins": 3685721,
          "losses": 2942464,
          "bans": 233745,
          "decided": 6628185,
          "wr": 55.6,
          "adjWr": 55.6,
          "pickRate": 36,
          "banRate": 1.9,
          "presence": 37.9,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-09-27",
          "bucket": 1790467200,
          "matches": 225544,
          "wr": 55.2,
          "adjWr": 55.1,
          "pickRate": 36.2,
          "banRate": 1.7,
          "presence": 37.9,
          "partial": false
        },
        {
          "week": "2026-10-04",
          "bucket": 1791072000,
          "matches": 339608,
          "wr": 56,
          "adjWr": 56,
          "pickRate": 36.3,
          "banRate": 2,
          "presence": 38.3,
          "partial": false
        },
        {
          "week": "2026-10-11",
          "bucket": 1791676800,
          "matches": 426696,
          "wr": 55.3,
          "adjWr": 55.3,
          "pickRate": 34.3,
          "banRate": 2.5,
          "presence": 36.8,
          "partial": false
        },
        {
          "week": "2026-10-18",
          "bucket": 1792281600,
          "matches": 539075,
          "wr": 54.3,
          "adjWr": 54.3,
          "pickRate": 34.6,
          "banRate": 2.5,
          "presence": 37.1,
          "partial": false
        },
        {
          "week": "2026-10-25",
          "bucket": 1792886400,
          "matches": 559900,
          "wr": 54.6,
          "adjWr": 54.6,
          "pickRate": 32.7,
          "banRate": 2.2,
          "presence": 34.9,
          "partial": false
        },
        {
          "week": "2026-11-01",
          "bucket": 1793491200,
          "matches": 611889,
          "wr": 55.7,
          "adjWr": 55.7,
          "pickRate": 34.3,
          "banRate": 1.8,
          "presence": 36.1,
          "partial": false
        },
        {
          "week": "2026-11-08",
          "bucket": 1794096000,
          "matches": 646812,
          "wr": 55.4,
          "adjWr": 55.4,
          "pickRate": 35.8,
          "banRate": 1.7,
          "presence": 37.5,
          "partial": false
        },
        {
          "week": "2026-11-15",
          "bucket": 1794700800,
          "matches": 607560,
          "wr": 55.3,
          "adjWr": 55.3,
          "pickRate": 35.7,
          "banRate": 1.5,
          "presence": 37.2,
          "partial": false
        },
        {
          "week": "2026-11-22",
          "bucket": 1795305600,
          "matches": 596969,
          "wr": 55.6,
          "adjWr": 55.6,
          "pickRate": 35.2,
          "banRate": 1.4,
          "presence": 36.6,
          "partial": false
        },
        {
          "week": "2026-11-29",
          "bucket": 1795910400,
          "matches": 659938,
          "wr": 56.4,
          "adjWr": 56.4,
          "pickRate": 38,
          "banRate": 1.7,
          "presence": 39.7,
          "partial": false
        },
        {
          "week": "2026-12-06",
          "bucket": 1796515200,
          "matches": 651667,
          "wr": 56.4,
          "adjWr": 56.4,
          "pickRate": 39.4,
          "banRate": 2.1,
          "presence": 41.5,
          "partial": false
        },
        {
          "week": "2026-12-13",
          "bucket": 1797120000,
          "matches": 588990,
          "wr": 56.6,
          "adjWr": 56.6,
          "pickRate": 39.8,
          "banRate": 2.2,
          "presence": 42,
          "partial": false
        },
        {
          "week": "2026-12-20",
          "bucket": 1797724800,
          "matches": 86916,
          "wr": 56.5,
          "adjWr": 56.5,
          "pickRate": 39.8,
          "banRate": 2.4,
          "presence": 42.2,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": 3.3,
        "wrDelta": 0.7,
        "presence": 42,
        "previousPresence": 38.8,
        "wr": 56.6,
        "matches": 588990,
        "weeks": 12,
        "previousWeeks": 4
      },
      "counters": {
        "strong": [
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 61.3,
            "delta": 11.3,
            "matches": 192685,
            "confidence": "alta"
          },
          {
            "name": "Rem",
            "slug": "rem",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/familiar_card.webp",
            "wr": 60.5,
            "delta": 10.5,
            "matches": 373068,
            "confidence": "alta"
          },
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 60.4,
            "delta": 10.4,
            "matches": 150031,
            "confidence": "alta"
          }
        ],
        "weak": [
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 49,
            "delta": -1,
            "matches": 407901,
            "confidence": "alta"
          },
          {
            "name": "Graves",
            "slug": "graves",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp",
            "wr": 49.6,
            "delta": -0.4,
            "matches": 496847,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 62.8,
          "delta": 6.4,
          "expected": 56.4,
          "matches": 270479,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 61,
          "delta": 6.2,
          "expected": 54.8,
          "matches": 155610,
          "confidence": "alta",
          "name": "Haze",
          "slug": "haze",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/haze_card.webp"
        },
        {
          "wr": 61.4,
          "delta": 5.4,
          "expected": 56,
          "matches": 170406,
          "confidence": "alta",
          "name": "Paige",
          "slug": "paige",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp"
        }
      ]
    },
    {
      "id": 19,
      "name": "Shiv",
      "slug": "shiv",
      "roleLabel": "Asesino / Sangrado",
      "type": "brawler",
      "typeLabel": "Tanque / Bruiser",
      "tier": "C",
      "complexity": 3,
      "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/shiv_card.webp",
      "smallImage": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/shiv_sm.webp",
      "background": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/backgrounds/shiv_bg.webp",
      "stats": {
        "d7": {
          "matches": 720981,
          "wins": 338811,
          "losses": 382170,
          "bans": 57784,
          "decided": 720981,
          "wr": 47,
          "adjWr": 47,
          "pickRate": 54.1,
          "banRate": 5,
          "presence": 59.1,
          "confidence": "alta"
        },
        "d30": {
          "matches": 3001262,
          "wins": 1401623,
          "losses": 1599639,
          "bans": 243033,
          "decided": 3001262,
          "wr": 46.7,
          "adjWr": 46.7,
          "pickRate": 43.3,
          "banRate": 4,
          "presence": 47.3,
          "confidence": "alta"
        },
        "d90": {
          "matches": 6131438,
          "wins": 2801312,
          "losses": 3330126,
          "bans": 514277,
          "decided": 6131438,
          "wr": 45.7,
          "adjWr": 45.7,
          "pickRate": 33.3,
          "banRate": 4.2,
          "presence": 37.5,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-09-27",
          "bucket": 1790467200,
          "matches": 190415,
          "wr": 44.9,
          "adjWr": 44.9,
          "pickRate": 30.6,
          "banRate": 11.3,
          "presence": 41.9,
          "partial": false
        },
        {
          "week": "2026-10-04",
          "bucket": 1791072000,
          "matches": 209167,
          "wr": 42.9,
          "adjWr": 42.9,
          "pickRate": 22.4,
          "banRate": 8.6,
          "presence": 31,
          "partial": false
        },
        {
          "week": "2026-10-11",
          "bucket": 1791676800,
          "matches": 272535,
          "wr": 44.3,
          "adjWr": 44.3,
          "pickRate": 21.9,
          "banRate": 6.4,
          "presence": 28.3,
          "partial": false
        },
        {
          "week": "2026-10-18",
          "bucket": 1792281600,
          "matches": 351557,
          "wr": 45.1,
          "adjWr": 45.1,
          "pickRate": 22.5,
          "banRate": 5.7,
          "presence": 28.2,
          "partial": false
        },
        {
          "week": "2026-10-25",
          "bucket": 1792886400,
          "matches": 468007,
          "wr": 44.9,
          "adjWr": 44.9,
          "pickRate": 27.3,
          "banRate": 5,
          "presence": 32.3,
          "partial": false
        },
        {
          "week": "2026-11-01",
          "bucket": 1793491200,
          "matches": 503668,
          "wr": 44.8,
          "adjWr": 44.8,
          "pickRate": 28.2,
          "banRate": 3.8,
          "presence": 32,
          "partial": false
        },
        {
          "week": "2026-11-08",
          "bucket": 1794096000,
          "matches": 534687,
          "wr": 44.8,
          "adjWr": 44.8,
          "pickRate": 29.6,
          "banRate": 3.4,
          "presence": 33,
          "partial": false
        },
        {
          "week": "2026-11-15",
          "bucket": 1794700800,
          "matches": 532741,
          "wr": 45,
          "adjWr": 45,
          "pickRate": 31.3,
          "banRate": 3,
          "presence": 34.3,
          "partial": false
        },
        {
          "week": "2026-11-22",
          "bucket": 1795305600,
          "matches": 590240,
          "wr": 45.9,
          "adjWr": 45.9,
          "pickRate": 34.8,
          "banRate": 3,
          "presence": 37.8,
          "partial": false
        },
        {
          "week": "2026-11-29",
          "bucket": 1795910400,
          "matches": 714336,
          "wr": 46.9,
          "adjWr": 46.9,
          "pickRate": 41.1,
          "banRate": 3.7,
          "presence": 44.8,
          "partial": false
        },
        {
          "week": "2026-12-06",
          "bucket": 1796515200,
          "matches": 757841,
          "wr": 46.9,
          "adjWr": 46.9,
          "pickRate": 45.8,
          "banRate": 4.3,
          "presence": 50.1,
          "partial": false
        },
        {
          "week": "2026-12-13",
          "bucket": 1797120000,
          "matches": 765341,
          "wr": 47,
          "adjWr": 47,
          "pickRate": 51.8,
          "banRate": 4.9,
          "presence": 56.7,
          "partial": false
        },
        {
          "week": "2026-12-20",
          "bucket": 1797724800,
          "matches": 126475,
          "wr": 47.1,
          "adjWr": 47.1,
          "pickRate": 57.9,
          "banRate": 5.4,
          "presence": 63.3,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": 15,
        "wrDelta": 0.8,
        "presence": 56.7,
        "previousPresence": 41.8,
        "wr": 47,
        "matches": 765341,
        "weeks": 12,
        "previousWeeks": 4
      },
      "counters": {
        "strong": [
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 51.5,
            "delta": 1.5,
            "matches": 150216,
            "confidence": "alta"
          },
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 51.4,
            "delta": 1.4,
            "matches": 185756,
            "confidence": "alta"
          },
          {
            "name": "Sinclair",
            "slug": "sinclair",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/magician_card.webp",
            "wr": 50.6,
            "delta": 0.6,
            "matches": 129532,
            "confidence": "alta"
          }
        ],
        "weak": [
          {
            "name": "Graves",
            "slug": "graves",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp",
            "wr": 37.9,
            "delta": -12.1,
            "matches": 396812,
            "confidence": "alta"
          },
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 38.7,
            "delta": -11.3,
            "matches": 323433,
            "confidence": "alta"
          },
          {
            "name": "Seven",
            "slug": "seven",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp",
            "wr": 39.7,
            "delta": -10.3,
            "matches": 347276,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 52.8,
          "delta": 2,
          "expected": 50.8,
          "matches": 105288,
          "confidence": "alta",
          "name": "Rat King",
          "slug": "rat-king",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp"
        },
        {
          "wr": 52.5,
          "delta": 1.5,
          "expected": 51.1,
          "matches": 199241,
          "confidence": "alta",
          "name": "Paige",
          "slug": "paige",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp"
        },
        {
          "wr": 52.5,
          "delta": 1,
          "expected": 51.5,
          "matches": 235389,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        }
      ]
    },
    {
      "id": 80,
      "name": "Silver",
      "slug": "silver",
      "roleLabel": "Bruiser / Transformación",
      "type": "brawler",
      "typeLabel": "Tanque / Bruiser",
      "tier": "C",
      "complexity": 1,
      "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/werewolf_card.webp",
      "smallImage": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/werewolf_sm.webp",
      "background": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/backgrounds/werewolf_bg.webp",
      "stats": {
        "d7": {
          "matches": 458654,
          "wins": 219044,
          "losses": 239610,
          "bans": 39932,
          "decided": 458654,
          "wr": 47.8,
          "adjWr": 47.8,
          "pickRate": 34.4,
          "banRate": 3.5,
          "presence": 37.9,
          "confidence": "alta"
        },
        "d30": {
          "matches": 2261731,
          "wins": 1068457,
          "losses": 1193274,
          "bans": 193103,
          "decided": 2261731,
          "wr": 47.2,
          "adjWr": 47.2,
          "pickRate": 32.7,
          "banRate": 3.2,
          "presence": 35.9,
          "confidence": "alta"
        },
        "d90": {
          "matches": 5862801,
          "wins": 2725294,
          "losses": 3137507,
          "bans": 385375,
          "decided": 5862801,
          "wr": 46.5,
          "adjWr": 46.5,
          "pickRate": 31.9,
          "banRate": 3.1,
          "presence": 35,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-09-27",
          "bucket": 1790467200,
          "matches": 204373,
          "wr": 46.5,
          "adjWr": 46.5,
          "pickRate": 32.8,
          "banRate": 2.9,
          "presence": 35.7,
          "partial": false
        },
        {
          "week": "2026-10-04",
          "bucket": 1791072000,
          "matches": 288111,
          "wr": 44.7,
          "adjWr": 44.7,
          "pickRate": 30.8,
          "banRate": 3,
          "presence": 33.8,
          "partial": false
        },
        {
          "week": "2026-10-11",
          "bucket": 1791676800,
          "matches": 385121,
          "wr": 45.7,
          "adjWr": 45.7,
          "pickRate": 31,
          "banRate": 3.1,
          "presence": 34.1,
          "partial": false
        },
        {
          "week": "2026-10-18",
          "bucket": 1792281600,
          "matches": 465952,
          "wr": 45.9,
          "adjWr": 45.9,
          "pickRate": 29.9,
          "banRate": 3.3,
          "presence": 33.2,
          "partial": false
        },
        {
          "week": "2026-10-25",
          "bucket": 1792886400,
          "matches": 548484,
          "wr": 45.9,
          "adjWr": 45.9,
          "pickRate": 32,
          "banRate": 3.4,
          "presence": 35.4,
          "partial": false
        },
        {
          "week": "2026-11-01",
          "bucket": 1793491200,
          "matches": 598407,
          "wr": 46.5,
          "adjWr": 46.5,
          "pickRate": 33.6,
          "banRate": 3,
          "presence": 36.6,
          "partial": false
        },
        {
          "week": "2026-11-08",
          "bucket": 1794096000,
          "matches": 562005,
          "wr": 46.1,
          "adjWr": 46.1,
          "pickRate": 31.1,
          "banRate": 3,
          "presence": 34.1,
          "partial": false
        },
        {
          "week": "2026-11-15",
          "bucket": 1794700800,
          "matches": 514434,
          "wr": 46.2,
          "adjWr": 46.2,
          "pickRate": 30.2,
          "banRate": 2.9,
          "presence": 33.1,
          "partial": false
        },
        {
          "week": "2026-11-22",
          "bucket": 1795305600,
          "matches": 526326,
          "wr": 46.5,
          "adjWr": 46.5,
          "pickRate": 31.1,
          "banRate": 2.8,
          "presence": 33.9,
          "partial": false
        },
        {
          "week": "2026-11-29",
          "bucket": 1795910400,
          "matches": 557457,
          "wr": 47.4,
          "adjWr": 47.4,
          "pickRate": 32.1,
          "banRate": 3.1,
          "presence": 35.2,
          "partial": false
        },
        {
          "week": "2026-12-06",
          "bucket": 1796515200,
          "matches": 550892,
          "wr": 47.3,
          "adjWr": 47.3,
          "pickRate": 33.3,
          "banRate": 3.3,
          "presence": 36.6,
          "partial": false
        },
        {
          "week": "2026-12-13",
          "bucket": 1797120000,
          "matches": 506221,
          "wr": 47.7,
          "adjWr": 47.7,
          "pickRate": 34.2,
          "banRate": 3.5,
          "presence": 37.7,
          "partial": false
        },
        {
          "week": "2026-12-20",
          "bucket": 1797724800,
          "matches": 77129,
          "wr": 48,
          "adjWr": 48,
          "pickRate": 35.3,
          "banRate": 3.5,
          "presence": 38.8,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": 3,
        "wrDelta": 0.9,
        "presence": 37.7,
        "previousPresence": 34.7,
        "wr": 47.7,
        "matches": 506221,
        "weeks": 12,
        "previousWeeks": 4
      },
      "counters": {
        "strong": [
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 52.6,
            "delta": 2.6,
            "matches": 121504,
            "confidence": "alta"
          },
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 51.7,
            "delta": 1.7,
            "matches": 187098,
            "confidence": "alta"
          },
          {
            "name": "Mina",
            "slug": "mina",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/vampirebat_card.webp",
            "wr": 51.5,
            "delta": 1.5,
            "matches": 399389,
            "confidence": "alta"
          }
        ],
        "weak": [
          {
            "name": "Graves",
            "slug": "graves",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp",
            "wr": 37.5,
            "delta": -12.5,
            "matches": 418999,
            "confidence": "alta"
          },
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 39.8,
            "delta": -10.2,
            "matches": 301324,
            "confidence": "alta"
          },
          {
            "name": "Seven",
            "slug": "seven",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp",
            "wr": 40.3,
            "delta": -9.7,
            "matches": 360010,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 54.1,
          "delta": 2.6,
          "expected": 51.5,
          "matches": 188720,
          "confidence": "alta",
          "name": "Paige",
          "slug": "paige",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp"
        },
        {
          "wr": 53.5,
          "delta": 2.3,
          "expected": 51.2,
          "matches": 192677,
          "confidence": "alta",
          "name": "Rat King",
          "slug": "rat-king",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp"
        },
        {
          "wr": 53.2,
          "delta": 2.2,
          "expected": 51.1,
          "matches": 190195,
          "confidence": "alta",
          "name": "Seven",
          "slug": "seven",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp"
        }
      ]
    },
    {
      "id": 60,
      "name": "Sinclair",
      "slug": "sinclair",
      "roleLabel": "Mago / Control",
      "type": "mystic",
      "typeLabel": "Místico",
      "tier": "C",
      "complexity": 4,
      "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/magician_card.webp",
      "smallImage": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/magician_sm.webp",
      "background": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/backgrounds/magician_bg.webp",
      "stats": {
        "d7": {
          "matches": 168595,
          "wins": 77731,
          "losses": 90864,
          "bans": 19395,
          "decided": 168595,
          "wr": 46.1,
          "adjWr": 46.1,
          "pickRate": 12.7,
          "banRate": 1.7,
          "presence": 14.4,
          "confidence": "alta"
        },
        "d30": {
          "matches": 945544,
          "wins": 434573,
          "losses": 510971,
          "bans": 96310,
          "decided": 945544,
          "wr": 46,
          "adjWr": 46,
          "pickRate": 13.6,
          "banRate": 1.6,
          "presence": 15.2,
          "confidence": "alta"
        },
        "d90": {
          "matches": 2284105,
          "wins": 1038422,
          "losses": 1245683,
          "bans": 250438,
          "decided": 2284105,
          "wr": 45.5,
          "adjWr": 45.5,
          "pickRate": 12.4,
          "banRate": 2,
          "presence": 14.4,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-09-27",
          "bucket": 1790467200,
          "matches": 112852,
          "wr": 46.3,
          "adjWr": 46.3,
          "pickRate": 18.1,
          "banRate": 3.1,
          "presence": 21.2,
          "partial": false
        },
        {
          "week": "2026-10-04",
          "bucket": 1791072000,
          "matches": 156760,
          "wr": 46.8,
          "adjWr": 46.8,
          "pickRate": 16.8,
          "banRate": 6.5,
          "presence": 23.3,
          "partial": false
        },
        {
          "week": "2026-10-11",
          "bucket": 1791676800,
          "matches": 127317,
          "wr": 44.8,
          "adjWr": 44.8,
          "pickRate": 10.2,
          "banRate": 4.3,
          "presence": 14.5,
          "partial": false
        },
        {
          "week": "2026-10-18",
          "bucket": 1792281600,
          "matches": 148991,
          "wr": 44.8,
          "adjWr": 44.8,
          "pickRate": 9.6,
          "banRate": 3.6,
          "presence": 13.2,
          "partial": false
        },
        {
          "week": "2026-10-25",
          "bucket": 1792886400,
          "matches": 172274,
          "wr": 44.6,
          "adjWr": 44.6,
          "pickRate": 10.1,
          "banRate": 2.9,
          "presence": 13,
          "partial": false
        },
        {
          "week": "2026-11-01",
          "bucket": 1793491200,
          "matches": 188820,
          "wr": 44.8,
          "adjWr": 44.8,
          "pickRate": 10.6,
          "banRate": 1.9,
          "presence": 12.5,
          "partial": false
        },
        {
          "week": "2026-11-08",
          "bucket": 1794096000,
          "matches": 201380,
          "wr": 44.8,
          "adjWr": 44.8,
          "pickRate": 11.2,
          "banRate": 1.7,
          "presence": 12.9,
          "partial": false
        },
        {
          "week": "2026-11-15",
          "bucket": 1794700800,
          "matches": 202577,
          "wr": 44.9,
          "adjWr": 45,
          "pickRate": 11.9,
          "banRate": 1.5,
          "presence": 13.4,
          "partial": false
        },
        {
          "week": "2026-11-22",
          "bucket": 1795305600,
          "matches": 221376,
          "wr": 45.7,
          "adjWr": 45.7,
          "pickRate": 13.1,
          "banRate": 1.4,
          "presence": 14.5,
          "partial": false
        },
        {
          "week": "2026-11-29",
          "bucket": 1795910400,
          "matches": 258618,
          "wr": 46,
          "adjWr": 46,
          "pickRate": 14.9,
          "banRate": 1.6,
          "presence": 16.5,
          "partial": false
        },
        {
          "week": "2026-12-06",
          "bucket": 1796515200,
          "matches": 230795,
          "wr": 46,
          "adjWr": 46,
          "pickRate": 13.9,
          "banRate": 1.7,
          "presence": 15.6,
          "partial": false
        },
        {
          "week": "2026-12-13",
          "bucket": 1797120000,
          "matches": 190714,
          "wr": 46.2,
          "adjWr": 46.2,
          "pickRate": 12.9,
          "banRate": 1.7,
          "presence": 14.6,
          "partial": false
        },
        {
          "week": "2026-12-20",
          "bucket": 1797724800,
          "matches": 26520,
          "wr": 45.8,
          "adjWr": 45.8,
          "pickRate": 12.1,
          "banRate": 1.7,
          "presence": 13.8,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": -0.4,
        "wrDelta": 0.5,
        "presence": 14.6,
        "previousPresence": 15,
        "wr": 46.2,
        "matches": 190714,
        "weeks": 12,
        "previousWeeks": 4
      },
      "counters": {
        "strong": [
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 51.6,
            "delta": 1.6,
            "matches": 76844,
            "confidence": "alta"
          },
          {
            "name": "Mina",
            "slug": "mina",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/vampirebat_card.webp",
            "wr": 51,
            "delta": 1,
            "matches": 148067,
            "confidence": "alta"
          },
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 50.7,
            "delta": 0.7,
            "matches": 49451,
            "confidence": "alta"
          }
        ],
        "weak": [
          {
            "name": "Graves",
            "slug": "graves",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp",
            "wr": 39.3,
            "delta": -10.7,
            "matches": 171927,
            "confidence": "alta"
          },
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 40.6,
            "delta": -9.4,
            "matches": 126624,
            "confidence": "alta"
          },
          {
            "name": "Rat King",
            "slug": "rat-king",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp",
            "wr": 40.7,
            "delta": -9.3,
            "matches": 168243,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 53.8,
          "delta": 2.4,
          "expected": 51.4,
          "matches": 65612,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 51.9,
          "delta": 1.2,
          "expected": 50.7,
          "matches": 99496,
          "confidence": "alta",
          "name": "Rat King",
          "slug": "rat-king",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp"
        },
        {
          "wr": 52.1,
          "delta": 1.1,
          "expected": 51,
          "matches": 28179,
          "confidence": "alta",
          "name": "Paige",
          "slug": "paige",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp"
        }
      ]
    },
    {
      "id": 85,
      "name": "Solomon",
      "slug": "solomon",
      "roleLabel": "Mago / Estratega",
      "type": "mystic",
      "typeLabel": "Místico",
      "tier": "C",
      "complexity": 1,
      "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/chessmaster_card.webp",
      "smallImage": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/chessmaster_sm.webp",
      "background": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/backgrounds/chessmaster_bg.webp",
      "stats": {
        "d7": {
          "matches": 167158,
          "wins": 81425,
          "losses": 85733,
          "bans": 105896,
          "decided": 167158,
          "wr": 48.7,
          "adjWr": 48.7,
          "pickRate": 12.5,
          "banRate": 9.2,
          "presence": 21.7,
          "confidence": "alta"
        },
        "d30": {
          "matches": 888017,
          "wins": 429837,
          "losses": 458180,
          "bans": 406590,
          "decided": 888017,
          "wr": 48.4,
          "adjWr": 48.4,
          "pickRate": 12.8,
          "banRate": 6.7,
          "presence": 19.5,
          "confidence": "alta"
        },
        "d90": {
          "matches": 2903278,
          "wins": 1368525,
          "losses": 1534753,
          "bans": 539745,
          "decided": 2903278,
          "wr": 47.1,
          "adjWr": 47.1,
          "pickRate": 15.8,
          "banRate": 4.4,
          "presence": 20.2,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-10-04",
          "bucket": 1791072000,
          "matches": 164125,
          "wr": 43.9,
          "adjWr": 43.9,
          "pickRate": 17.6,
          "banRate": 0,
          "presence": 17.6,
          "partial": false
        },
        {
          "week": "2026-10-11",
          "bucket": 1791676800,
          "matches": 617142,
          "wr": 46.5,
          "adjWr": 46.5,
          "pickRate": 49.6,
          "banRate": 0,
          "presence": 49.6,
          "partial": false
        },
        {
          "week": "2026-10-18",
          "bucket": 1792281600,
          "matches": 333004,
          "wr": 46,
          "adjWr": 46,
          "pickRate": 21.3,
          "banRate": 0,
          "presence": 21.3,
          "partial": false
        },
        {
          "week": "2026-10-25",
          "bucket": 1792886400,
          "matches": 252306,
          "wr": 46.2,
          "adjWr": 46.2,
          "pickRate": 14.7,
          "banRate": 0.3,
          "presence": 15,
          "partial": false
        },
        {
          "week": "2026-11-01",
          "bucket": 1793491200,
          "matches": 239638,
          "wr": 47.7,
          "adjWr": 47.7,
          "pickRate": 13.4,
          "banRate": 2.6,
          "presence": 16,
          "partial": false
        },
        {
          "week": "2026-11-08",
          "bucket": 1794096000,
          "matches": 222418,
          "wr": 47.8,
          "adjWr": 47.8,
          "pickRate": 12.3,
          "banRate": 3.7,
          "presence": 16,
          "partial": false
        },
        {
          "week": "2026-11-15",
          "bucket": 1794700800,
          "matches": 204167,
          "wr": 47.8,
          "adjWr": 47.8,
          "pickRate": 12,
          "banRate": 4,
          "presence": 16,
          "partial": false
        },
        {
          "week": "2026-11-22",
          "bucket": 1795305600,
          "matches": 212968,
          "wr": 48.2,
          "adjWr": 48.2,
          "pickRate": 12.6,
          "banRate": 4.5,
          "presence": 17.1,
          "partial": false
        },
        {
          "week": "2026-11-29",
          "bucket": 1795910400,
          "matches": 229508,
          "wr": 48.4,
          "adjWr": 48.4,
          "pickRate": 13.2,
          "banRate": 5.8,
          "presence": 19,
          "partial": false
        },
        {
          "week": "2026-12-06",
          "bucket": 1796515200,
          "matches": 214293,
          "wr": 48.4,
          "adjWr": 48.4,
          "pickRate": 12.9,
          "banRate": 7.4,
          "presence": 20.3,
          "partial": false
        },
        {
          "week": "2026-12-13",
          "bucket": 1797120000,
          "matches": 187266,
          "wr": 48.6,
          "adjWr": 48.6,
          "pickRate": 12.7,
          "banRate": 8.9,
          "presence": 21.6,
          "partial": false
        },
        {
          "week": "2026-12-20",
          "bucket": 1797724800,
          "matches": 26443,
          "wr": 48.4,
          "adjWr": 48.4,
          "pickRate": 12.1,
          "banRate": 10.1,
          "presence": 22.2,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": 3.5,
        "wrDelta": 0.4,
        "presence": 21.6,
        "previousPresence": 18.1,
        "wr": 48.6,
        "matches": 187266,
        "weeks": 11,
        "previousWeeks": 4
      },
      "counters": {
        "strong": [
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 53.4,
            "delta": 3.4,
            "matches": 92007,
            "confidence": "alta"
          },
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 53.4,
            "delta": 3.4,
            "matches": 59080,
            "confidence": "alta"
          },
          {
            "name": "Shiv",
            "slug": "shiv",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/shiv_card.webp",
            "wr": 52.1,
            "delta": 2.1,
            "matches": 153934,
            "confidence": "alta"
          }
        ],
        "weak": [
          {
            "name": "Rat King",
            "slug": "rat-king",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp",
            "wr": 39.7,
            "delta": -10.3,
            "matches": 256652,
            "confidence": "alta"
          },
          {
            "name": "Graves",
            "slug": "graves",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp",
            "wr": 40.6,
            "delta": -9.4,
            "matches": 210638,
            "confidence": "alta"
          },
          {
            "name": "Baba",
            "slug": "baba",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/baba_card.webp",
            "wr": 40.7,
            "delta": -9.3,
            "matches": 112028,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 55.4,
          "delta": 3.2,
          "expected": 52.2,
          "matches": 101531,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 51.8,
          "delta": 1.3,
          "expected": 50.5,
          "matches": 68424,
          "confidence": "alta",
          "name": "Baba",
          "slug": "baba",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/baba_card.webp"
        },
        {
          "wr": 49.6,
          "delta": 1.1,
          "expected": 48.6,
          "matches": 34564,
          "confidence": "alta",
          "name": "McGinnis",
          "slug": "mcginnis",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/engineer_card.webp"
        }
      ]
    },
    {
      "id": 69,
      "name": "The Doorman",
      "slug": "the-doorman",
      "roleLabel": "Mago / Control de mapa",
      "type": "mystic",
      "typeLabel": "Místico",
      "tier": "C",
      "complexity": 1,
      "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/doorman_card.webp",
      "smallImage": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/doorman_sm.webp",
      "background": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/backgrounds/doorman_bg.webp",
      "stats": {
        "d7": {
          "matches": 284578,
          "wins": 128791,
          "losses": 155787,
          "bans": 102064,
          "decided": 284578,
          "wr": 45.3,
          "adjWr": 45.3,
          "pickRate": 21.4,
          "banRate": 8.9,
          "presence": 30.3,
          "confidence": "alta"
        },
        "d30": {
          "matches": 1419682,
          "wins": 649772,
          "losses": 769910,
          "bans": 518533,
          "decided": 1419682,
          "wr": 45.8,
          "adjWr": 45.8,
          "pickRate": 20.5,
          "banRate": 8.5,
          "presence": 29,
          "confidence": "alta"
        },
        "d90": {
          "matches": 3412733,
          "wins": 1564635,
          "losses": 1848098,
          "bans": 1179497,
          "decided": 3412733,
          "wr": 45.8,
          "adjWr": 45.8,
          "pickRate": 18.6,
          "banRate": 9.6,
          "presence": 28.2,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-09-27",
          "bucket": 1790467200,
          "matches": 124428,
          "wr": 45.3,
          "adjWr": 45.3,
          "pickRate": 20,
          "banRate": 17.1,
          "presence": 37.1,
          "partial": false
        },
        {
          "week": "2026-10-04",
          "bucket": 1791072000,
          "matches": 187680,
          "wr": 46.2,
          "adjWr": 46.2,
          "pickRate": 20.1,
          "banRate": 15.7,
          "presence": 35.8,
          "partial": false
        },
        {
          "week": "2026-10-11",
          "bucket": 1791676800,
          "matches": 210075,
          "wr": 46.6,
          "adjWr": 46.6,
          "pickRate": 16.9,
          "banRate": 14.7,
          "presence": 31.6,
          "partial": false
        },
        {
          "week": "2026-10-18",
          "bucket": 1792281600,
          "matches": 231263,
          "wr": 45.4,
          "adjWr": 45.4,
          "pickRate": 14.8,
          "banRate": 13.4,
          "presence": 28.2,
          "partial": false
        },
        {
          "week": "2026-10-25",
          "bucket": 1792886400,
          "matches": 255721,
          "wr": 45.6,
          "adjWr": 45.6,
          "pickRate": 14.9,
          "banRate": 11.8,
          "presence": 26.7,
          "partial": false
        },
        {
          "week": "2026-11-01",
          "bucket": 1793491200,
          "matches": 305398,
          "wr": 46.1,
          "adjWr": 46.1,
          "pickRate": 17.1,
          "banRate": 9.5,
          "presence": 26.6,
          "partial": false
        },
        {
          "week": "2026-11-08",
          "bucket": 1794096000,
          "matches": 336688,
          "wr": 45.9,
          "adjWr": 45.9,
          "pickRate": 18.6,
          "banRate": 8.9,
          "presence": 27.5,
          "partial": false
        },
        {
          "week": "2026-11-15",
          "bucket": 1794700800,
          "matches": 322883,
          "wr": 45.9,
          "adjWr": 45.9,
          "pickRate": 19,
          "banRate": 8.4,
          "presence": 27.4,
          "partial": false
        },
        {
          "week": "2026-11-22",
          "bucket": 1795305600,
          "matches": 328568,
          "wr": 46,
          "adjWr": 46,
          "pickRate": 19.4,
          "banRate": 8.1,
          "presence": 27.5,
          "partial": false
        },
        {
          "week": "2026-11-29",
          "bucket": 1795910400,
          "matches": 357637,
          "wr": 46.1,
          "adjWr": 46.1,
          "pickRate": 20.6,
          "banRate": 8.4,
          "presence": 29,
          "partial": false
        },
        {
          "week": "2026-12-06",
          "bucket": 1796515200,
          "matches": 345412,
          "wr": 45.6,
          "adjWr": 45.6,
          "pickRate": 20.9,
          "banRate": 8.7,
          "presence": 29.6,
          "partial": false
        },
        {
          "week": "2026-12-13",
          "bucket": 1797120000,
          "matches": 315612,
          "wr": 45.4,
          "adjWr": 45.4,
          "pickRate": 21.4,
          "banRate": 8.8,
          "presence": 30.2,
          "partial": false
        },
        {
          "week": "2026-12-20",
          "bucket": 1797724800,
          "matches": 44669,
          "wr": 45.2,
          "adjWr": 45.2,
          "pickRate": 20.4,
          "banRate": 9,
          "presence": 29.4,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": 1.8,
        "wrDelta": -0.5,
        "presence": 30.2,
        "previousPresence": 28.4,
        "wr": 45.4,
        "matches": 315612,
        "weeks": 12,
        "previousWeeks": 4
      },
      "counters": {
        "strong": [
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 51.9,
            "delta": 1.9,
            "matches": 67161,
            "confidence": "alta"
          },
          {
            "name": "Mina",
            "slug": "mina",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/vampirebat_card.webp",
            "wr": 51.5,
            "delta": 1.5,
            "matches": 224911,
            "confidence": "alta"
          },
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 51.3,
            "delta": 1.3,
            "matches": 123991,
            "confidence": "alta"
          }
        ],
        "weak": [
          {
            "name": "Graves",
            "slug": "graves",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp",
            "wr": 38.5,
            "delta": -11.5,
            "matches": 264119,
            "confidence": "alta"
          },
          {
            "name": "Rat King",
            "slug": "rat-king",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp",
            "wr": 38.9,
            "delta": -11.1,
            "matches": 241361,
            "confidence": "alta"
          },
          {
            "name": "Seven",
            "slug": "seven",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp",
            "wr": 40.6,
            "delta": -9.4,
            "matches": 202485,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 54.3,
          "delta": 2.8,
          "expected": 51.5,
          "matches": 109165,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 52.8,
          "delta": 2.1,
          "expected": 50.7,
          "matches": 108914,
          "confidence": "alta",
          "name": "Seven",
          "slug": "seven",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp"
        },
        {
          "wr": 51.3,
          "delta": 1.5,
          "expected": 49.8,
          "matches": 44735,
          "confidence": "alta",
          "name": "Baba",
          "slug": "baba",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/baba_card.webp"
        }
      ]
    },
    {
      "id": 65,
      "name": "Venator",
      "slug": "venator",
      "roleLabel": "Tirador / Cazador",
      "type": "marksman",
      "typeLabel": "Tirador",
      "tier": "C",
      "complexity": 2,
      "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/priest_card.webp",
      "smallImage": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/priest_sm.webp",
      "background": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/backgrounds/priest_bg.webp",
      "stats": {
        "d7": {
          "matches": 580080,
          "wins": 261819,
          "losses": 318261,
          "bans": 12323,
          "decided": 580080,
          "wr": 45.1,
          "adjWr": 45.1,
          "pickRate": 43.5,
          "banRate": 1.1,
          "presence": 44.6,
          "confidence": "alta"
        },
        "d30": {
          "matches": 2945126,
          "wins": 1340833,
          "losses": 1604293,
          "bans": 64247,
          "decided": 2945126,
          "wr": 45.5,
          "adjWr": 45.5,
          "pickRate": 42.5,
          "banRate": 1.1,
          "presence": 43.6,
          "confidence": "alta"
        },
        "d90": {
          "matches": 7727525,
          "wins": 3569003,
          "losses": 4158522,
          "bans": 140340,
          "decided": 7727525,
          "wr": 46.2,
          "adjWr": 46.2,
          "pickRate": 42,
          "banRate": 1.1,
          "presence": 43.1,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-09-27",
          "bucket": 1790467200,
          "matches": 290712,
          "wr": 46.9,
          "adjWr": 46.9,
          "pickRate": 46.7,
          "banRate": 1.3,
          "presence": 48,
          "partial": false
        },
        {
          "week": "2026-10-04",
          "bucket": 1791072000,
          "matches": 404608,
          "wr": 47.3,
          "adjWr": 47.3,
          "pickRate": 43.3,
          "banRate": 1.4,
          "presence": 44.7,
          "partial": false
        },
        {
          "week": "2026-10-11",
          "bucket": 1791676800,
          "matches": 499808,
          "wr": 47.5,
          "adjWr": 47.5,
          "pickRate": 40.2,
          "banRate": 1.4,
          "presence": 41.6,
          "partial": false
        },
        {
          "week": "2026-10-18",
          "bucket": 1792281600,
          "matches": 612120,
          "wr": 47.2,
          "adjWr": 47.2,
          "pickRate": 39.2,
          "banRate": 1.4,
          "presence": 40.6,
          "partial": false
        },
        {
          "week": "2026-10-25",
          "bucket": 1792886400,
          "matches": 707274,
          "wr": 46.8,
          "adjWr": 46.8,
          "pickRate": 41.3,
          "banRate": 1.4,
          "presence": 42.7,
          "partial": false
        },
        {
          "week": "2026-11-01",
          "bucket": 1793491200,
          "matches": 775646,
          "wr": 46.3,
          "adjWr": 46.3,
          "pickRate": 43.5,
          "banRate": 1.2,
          "presence": 44.7,
          "partial": false
        },
        {
          "week": "2026-11-08",
          "bucket": 1794096000,
          "matches": 752857,
          "wr": 46.1,
          "adjWr": 46.1,
          "pickRate": 41.7,
          "banRate": 1.2,
          "presence": 42.9,
          "partial": false
        },
        {
          "week": "2026-11-15",
          "bucket": 1794700800,
          "matches": 690263,
          "wr": 45.4,
          "adjWr": 45.4,
          "pickRate": 40.6,
          "banRate": 1,
          "presence": 41.6,
          "partial": false
        },
        {
          "week": "2026-11-22",
          "bucket": 1795305600,
          "matches": 706906,
          "wr": 45.7,
          "adjWr": 45.7,
          "pickRate": 41.7,
          "banRate": 0.9,
          "presence": 42.6,
          "partial": false
        },
        {
          "week": "2026-11-29",
          "bucket": 1795910400,
          "matches": 745126,
          "wr": 45.8,
          "adjWr": 45.9,
          "pickRate": 42.9,
          "banRate": 1.1,
          "presence": 44,
          "partial": false
        },
        {
          "week": "2026-12-06",
          "bucket": 1796515200,
          "matches": 697474,
          "wr": 45.4,
          "adjWr": 45.4,
          "pickRate": 42.1,
          "banRate": 1.1,
          "presence": 43.2,
          "partial": false
        },
        {
          "week": "2026-12-13",
          "bucket": 1797120000,
          "matches": 640423,
          "wr": 45.1,
          "adjWr": 45.1,
          "pickRate": 43.3,
          "banRate": 1.1,
          "presence": 44.4,
          "partial": false
        },
        {
          "week": "2026-12-20",
          "bucket": 1797724800,
          "matches": 96142,
          "wr": 45,
          "adjWr": 45,
          "pickRate": 44,
          "banRate": 1.1,
          "presence": 45.1,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": 1.6,
        "wrDelta": -0.5,
        "presence": 44.4,
        "previousPresence": 42.8,
        "wr": 45.1,
        "matches": 640423,
        "weeks": 12,
        "previousWeeks": 4
      },
      "counters": {
        "strong": [
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 51.8,
            "delta": 1.8,
            "matches": 258735,
            "confidence": "alta"
          },
          {
            "name": "Mina",
            "slug": "mina",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/vampirebat_card.webp",
            "wr": 51.8,
            "delta": 1.8,
            "matches": 518341,
            "confidence": "alta"
          },
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 51.5,
            "delta": 1.5,
            "matches": 164253,
            "confidence": "alta"
          }
        ],
        "weak": [
          {
            "name": "Graves",
            "slug": "graves",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp",
            "wr": 39.1,
            "delta": -10.9,
            "matches": 586010,
            "confidence": "alta"
          },
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 39.2,
            "delta": -10.8,
            "matches": 368588,
            "confidence": "alta"
          },
          {
            "name": "Rat King",
            "slug": "rat-king",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp",
            "wr": 39.4,
            "delta": -10.6,
            "matches": 564861,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 53.6,
          "delta": 1.9,
          "expected": 51.7,
          "matches": 300308,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 52.7,
          "delta": 1.8,
          "expected": 50.9,
          "matches": 151112,
          "confidence": "alta",
          "name": "Seven",
          "slug": "seven",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp"
        },
        {
          "wr": 53.1,
          "delta": 1.8,
          "expected": 51.3,
          "matches": 283116,
          "confidence": "alta",
          "name": "Paige",
          "slug": "paige",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp"
        }
      ]
    },
    {
      "id": 66,
      "name": "Victor",
      "slug": "victor",
      "roleLabel": "Bruiser / Resistencia",
      "type": "brawler",
      "typeLabel": "Tanque / Bruiser",
      "tier": "S",
      "complexity": 2,
      "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/frank_card.webp",
      "smallImage": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/frank_sm.webp",
      "background": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/backgrounds/victor_bg.webp",
      "stats": {
        "d7": {
          "matches": 359260,
          "wins": 190451,
          "losses": 168809,
          "bans": 98432,
          "decided": 359260,
          "wr": 53,
          "adjWr": 53,
          "pickRate": 27,
          "banRate": 8.6,
          "presence": 35.6,
          "confidence": "alta"
        },
        "d30": {
          "matches": 1991391,
          "wins": 1055045,
          "losses": 936346,
          "bans": 546057,
          "decided": 1991391,
          "wr": 53,
          "adjWr": 53,
          "pickRate": 28.7,
          "banRate": 9,
          "presence": 37.7,
          "confidence": "alta"
        },
        "d90": {
          "matches": 5587234,
          "wins": 2998312,
          "losses": 2588922,
          "bans": 1197537,
          "decided": 5587234,
          "wr": 53.7,
          "adjWr": 53.7,
          "pickRate": 30.4,
          "banRate": 9.7,
          "presence": 40.1,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-09-27",
          "bucket": 1790467200,
          "matches": 204884,
          "wr": 55.5,
          "adjWr": 55.5,
          "pickRate": 32.9,
          "banRate": 10.2,
          "presence": 43.1,
          "partial": false
        },
        {
          "week": "2026-10-04",
          "bucket": 1791072000,
          "matches": 260504,
          "wr": 52.2,
          "adjWr": 52.2,
          "pickRate": 27.9,
          "banRate": 10.8,
          "presence": 38.7,
          "partial": false
        },
        {
          "week": "2026-10-11",
          "bucket": 1791676800,
          "matches": 361058,
          "wr": 54.1,
          "adjWr": 54.1,
          "pickRate": 29,
          "banRate": 11,
          "presence": 40,
          "partial": false
        },
        {
          "week": "2026-10-18",
          "bucket": 1792281600,
          "matches": 479544,
          "wr": 54.9,
          "adjWr": 54.9,
          "pickRate": 30.7,
          "banRate": 11.1,
          "presence": 41.8,
          "partial": false
        },
        {
          "week": "2026-10-25",
          "bucket": 1792886400,
          "matches": 573423,
          "wr": 54.2,
          "adjWr": 54.2,
          "pickRate": 33.5,
          "banRate": 11.6,
          "presence": 45.1,
          "partial": false
        },
        {
          "week": "2026-11-01",
          "bucket": 1793491200,
          "matches": 583468,
          "wr": 54.1,
          "adjWr": 54.1,
          "pickRate": 32.7,
          "banRate": 10.2,
          "presence": 42.9,
          "partial": false
        },
        {
          "week": "2026-11-08",
          "bucket": 1794096000,
          "matches": 569353,
          "wr": 53.4,
          "adjWr": 53.4,
          "pickRate": 31.5,
          "banRate": 10.1,
          "presence": 41.6,
          "partial": false
        },
        {
          "week": "2026-11-15",
          "bucket": 1794700800,
          "matches": 527767,
          "wr": 53.5,
          "adjWr": 53.5,
          "pickRate": 31,
          "banRate": 9.4,
          "presence": 40.4,
          "partial": false
        },
        {
          "week": "2026-11-22",
          "bucket": 1795305600,
          "matches": 523031,
          "wr": 53.2,
          "adjWr": 53.2,
          "pickRate": 30.9,
          "banRate": 9.1,
          "presence": 40,
          "partial": false
        },
        {
          "week": "2026-11-29",
          "bucket": 1795910400,
          "matches": 494194,
          "wr": 52.7,
          "adjWr": 52.7,
          "pickRate": 28.4,
          "banRate": 9.2,
          "presence": 37.6,
          "partial": false
        },
        {
          "week": "2026-12-06",
          "bucket": 1796515200,
          "matches": 467288,
          "wr": 53,
          "adjWr": 53,
          "pickRate": 28.2,
          "banRate": 9,
          "presence": 37.2,
          "partial": false
        },
        {
          "week": "2026-12-13",
          "bucket": 1797120000,
          "matches": 405338,
          "wr": 53,
          "adjWr": 53,
          "pickRate": 27.4,
          "banRate": 8.7,
          "presence": 36.1,
          "partial": false
        },
        {
          "week": "2026-12-20",
          "bucket": 1797724800,
          "matches": 57003,
          "wr": 53.1,
          "adjWr": 53.1,
          "pickRate": 26.1,
          "banRate": 8.5,
          "presence": 34.6,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": -2.7,
        "wrDelta": -0.1,
        "presence": 36.1,
        "previousPresence": 38.8,
        "wr": 53,
        "matches": 405338,
        "weeks": 12,
        "previousWeeks": 4
      },
      "counters": {
        "strong": [
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 59.9,
            "delta": 9.9,
            "matches": 147916,
            "confidence": "alta"
          },
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 59.5,
            "delta": 9.5,
            "matches": 126816,
            "confidence": "alta"
          },
          {
            "name": "Mina",
            "slug": "mina",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/vampirebat_card.webp",
            "wr": 59.4,
            "delta": 9.4,
            "matches": 328714,
            "confidence": "alta"
          }
        ],
        "weak": [
          {
            "name": "Graves",
            "slug": "graves",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp",
            "wr": 46.7,
            "delta": -3.3,
            "matches": 380841,
            "confidence": "alta"
          },
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 47.5,
            "delta": -2.5,
            "matches": 320794,
            "confidence": "alta"
          },
          {
            "name": "Seven",
            "slug": "seven",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp",
            "wr": 48.4,
            "delta": -1.6,
            "matches": 404133,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 61.8,
          "delta": 7,
          "expected": 54.8,
          "matches": 129341,
          "confidence": "alta",
          "name": "Rat King",
          "slug": "rat-king",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp"
        },
        {
          "wr": 60,
          "delta": 5.3,
          "expected": 54.7,
          "matches": 152099,
          "confidence": "alta",
          "name": "Seven",
          "slug": "seven",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp"
        },
        {
          "wr": 60.2,
          "delta": 5.2,
          "expected": 55.1,
          "matches": 192639,
          "confidence": "alta",
          "name": "Paige",
          "slug": "paige",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp"
        }
      ]
    },
    {
      "id": 3,
      "name": "Vindicta",
      "slug": "vindicta",
      "roleLabel": "Francotiradora",
      "type": "marksman",
      "typeLabel": "Tirador",
      "tier": "B",
      "complexity": 1,
      "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/hornet_card.webp",
      "smallImage": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/hornet_sm.webp",
      "background": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/backgrounds/vindicta_bg.webp",
      "stats": {
        "d7": {
          "matches": 400665,
          "wins": 196684,
          "losses": 203981,
          "bans": 93473,
          "decided": 400665,
          "wr": 49.1,
          "adjWr": 49.1,
          "pickRate": 30.1,
          "banRate": 8.1,
          "presence": 38.2,
          "confidence": "alta"
        },
        "d30": {
          "matches": 2045164,
          "wins": 1007212,
          "losses": 1037952,
          "bans": 481532,
          "decided": 2045164,
          "wr": 49.2,
          "adjWr": 49.2,
          "pickRate": 29.5,
          "banRate": 7.9,
          "presence": 37.4,
          "confidence": "alta"
        },
        "d90": {
          "matches": 5612809,
          "wins": 2764541,
          "losses": 2848268,
          "bans": 1061507,
          "decided": 5612809,
          "wr": 49.3,
          "adjWr": 49.3,
          "pickRate": 30.5,
          "banRate": 8.6,
          "presence": 39.1,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-09-27",
          "bucket": 1790467200,
          "matches": 200819,
          "wr": 50.3,
          "adjWr": 50.3,
          "pickRate": 32.2,
          "banRate": 8.2,
          "presence": 40.4,
          "partial": false
        },
        {
          "week": "2026-10-04",
          "bucket": 1791072000,
          "matches": 317528,
          "wr": 49.4,
          "adjWr": 49.4,
          "pickRate": 34,
          "banRate": 8.8,
          "presence": 42.8,
          "partial": false
        },
        {
          "week": "2026-10-11",
          "bucket": 1791676800,
          "matches": 423909,
          "wr": 49.5,
          "adjWr": 49.5,
          "pickRate": 34.1,
          "banRate": 10.4,
          "presence": 44.5,
          "partial": false
        },
        {
          "week": "2026-10-18",
          "bucket": 1792281600,
          "matches": 479458,
          "wr": 48.4,
          "adjWr": 48.4,
          "pickRate": 30.7,
          "banRate": 11.1,
          "presence": 41.8,
          "partial": false
        },
        {
          "week": "2026-10-25",
          "bucket": 1792886400,
          "matches": 512688,
          "wr": 49.1,
          "adjWr": 49.1,
          "pickRate": 29.9,
          "banRate": 10.7,
          "presence": 40.6,
          "partial": false
        },
        {
          "week": "2026-11-01",
          "bucket": 1793491200,
          "matches": 556127,
          "wr": 49.5,
          "adjWr": 49.5,
          "pickRate": 31.2,
          "banRate": 8.8,
          "presence": 40,
          "partial": false
        },
        {
          "week": "2026-11-08",
          "bucket": 1794096000,
          "matches": 542551,
          "wr": 49.2,
          "adjWr": 49.2,
          "pickRate": 30,
          "banRate": 8.6,
          "presence": 38.6,
          "partial": false
        },
        {
          "week": "2026-11-15",
          "bucket": 1794700800,
          "matches": 500688,
          "wr": 49.2,
          "adjWr": 49.2,
          "pickRate": 29.4,
          "banRate": 8,
          "presence": 37.4,
          "partial": false
        },
        {
          "week": "2026-11-22",
          "bucket": 1795305600,
          "matches": 482973,
          "wr": 49.4,
          "adjWr": 49.4,
          "pickRate": 28.5,
          "banRate": 7.3,
          "presence": 35.8,
          "partial": false
        },
        {
          "week": "2026-11-29",
          "bucket": 1795910400,
          "matches": 525594,
          "wr": 49.5,
          "adjWr": 49.5,
          "pickRate": 30.3,
          "banRate": 7.9,
          "presence": 38.2,
          "partial": false
        },
        {
          "week": "2026-12-06",
          "bucket": 1796515200,
          "matches": 488254,
          "wr": 49.1,
          "adjWr": 49.1,
          "pickRate": 29.5,
          "banRate": 8.2,
          "presence": 37.7,
          "partial": false
        },
        {
          "week": "2026-12-13",
          "bucket": 1797120000,
          "matches": 440802,
          "wr": 49,
          "adjWr": 49,
          "pickRate": 29.8,
          "banRate": 8.1,
          "presence": 37.9,
          "partial": false
        },
        {
          "week": "2026-12-20",
          "bucket": 1797724800,
          "matches": 65597,
          "wr": 49.2,
          "adjWr": 49.2,
          "pickRate": 30,
          "banRate": 8.2,
          "presence": 38.2,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": 0.6,
        "wrDelta": -0.3,
        "presence": 37.9,
        "previousPresence": 37.3,
        "wr": 49,
        "matches": 440802,
        "weeks": 12,
        "previousWeeks": 4
      },
      "counters": {
        "strong": [
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 55.5,
            "delta": 5.5,
            "matches": 236915,
            "confidence": "alta"
          },
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 54.1,
            "delta": 4.1,
            "matches": 92665,
            "confidence": "alta"
          },
          {
            "name": "Shiv",
            "slug": "shiv",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/shiv_card.webp",
            "wr": 54,
            "delta": 4,
            "matches": 260455,
            "confidence": "alta"
          }
        ],
        "weak": [
          {
            "name": "Graves",
            "slug": "graves",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp",
            "wr": 41.9,
            "delta": -8.1,
            "matches": 462394,
            "confidence": "alta"
          },
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 43.2,
            "delta": -6.8,
            "matches": 256651,
            "confidence": "alta"
          },
          {
            "name": "Rat King",
            "slug": "rat-king",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp",
            "wr": 43.9,
            "delta": -6.1,
            "matches": 502528,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 56.5,
          "delta": 3.3,
          "expected": 53.3,
          "matches": 194817,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 54.4,
          "delta": 2.9,
          "expected": 51.5,
          "matches": 159185,
          "confidence": "alta",
          "name": "Victor",
          "slug": "victor",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/frank_card.webp"
        },
        {
          "wr": 55.5,
          "delta": 2.9,
          "expected": 52.6,
          "matches": 196586,
          "confidence": "alta",
          "name": "Rat King",
          "slug": "rat-king",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp"
        }
      ]
    },
    {
      "id": 86,
      "name": "Violet",
      "slug": "violet",
      "roleLabel": "Maga / Artista",
      "type": "mystic",
      "typeLabel": "Místico",
      "tier": "B",
      "complexity": 1,
      "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/artist_card.webp",
      "smallImage": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/artist_sm.webp",
      "background": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/backgrounds/artist_bg.webp",
      "stats": {
        "d7": {
          "matches": 266423,
          "wins": 131685,
          "losses": 134738,
          "bans": 45552,
          "decided": 266423,
          "wr": 49.4,
          "adjWr": 49.4,
          "pickRate": 20,
          "banRate": 4,
          "presence": 24,
          "confidence": "alta"
        },
        "d30": {
          "matches": 1360966,
          "wins": 665270,
          "losses": 695696,
          "bans": 212367,
          "decided": 1360966,
          "wr": 48.9,
          "adjWr": 48.9,
          "pickRate": 19.6,
          "banRate": 3.5,
          "presence": 23.1,
          "confidence": "alta"
        },
        "d90": {
          "matches": 4142371,
          "wins": 2045250,
          "losses": 2097121,
          "bans": 408550,
          "decided": 4142371,
          "wr": 49.4,
          "adjWr": 49.4,
          "pickRate": 22.5,
          "banRate": 3.3,
          "presence": 25.8,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-10-11",
          "bucket": 1791676800,
          "matches": 226782,
          "wr": 49.5,
          "adjWr": 49.5,
          "pickRate": 18.2,
          "banRate": 0,
          "presence": 18.2,
          "partial": false
        },
        {
          "week": "2026-10-18",
          "bucket": 1792281600,
          "matches": 892287,
          "wr": 51.3,
          "adjWr": 51.3,
          "pickRate": 57.2,
          "banRate": 0,
          "presence": 57.2,
          "partial": false
        },
        {
          "week": "2026-10-25",
          "bucket": 1792886400,
          "matches": 615045,
          "wr": 51.8,
          "adjWr": 51.8,
          "pickRate": 35.9,
          "banRate": 1.2,
          "presence": 37.1,
          "partial": false
        },
        {
          "week": "2026-11-01",
          "bucket": 1793491200,
          "matches": 406342,
          "wr": 46.9,
          "adjWr": 46.9,
          "pickRate": 22.8,
          "banRate": 5.9,
          "presence": 28.7,
          "partial": false
        },
        {
          "week": "2026-11-08",
          "bucket": 1794096000,
          "matches": 351121,
          "wr": 46.9,
          "adjWr": 46.9,
          "pickRate": 19.4,
          "banRate": 4.9,
          "presence": 24.3,
          "partial": false
        },
        {
          "week": "2026-11-15",
          "bucket": 1794700800,
          "matches": 315447,
          "wr": 47.1,
          "adjWr": 47.1,
          "pickRate": 18.5,
          "banRate": 3.7,
          "presence": 22.2,
          "partial": false
        },
        {
          "week": "2026-11-22",
          "bucket": 1795305600,
          "matches": 310565,
          "wr": 48.1,
          "adjWr": 48.1,
          "pickRate": 18.3,
          "banRate": 3.1,
          "presence": 21.4,
          "partial": false
        },
        {
          "week": "2026-11-29",
          "bucket": 1795910400,
          "matches": 352413,
          "wr": 49,
          "adjWr": 49,
          "pickRate": 20.3,
          "banRate": 3.3,
          "presence": 23.6,
          "partial": false
        },
        {
          "week": "2026-12-06",
          "bucket": 1796515200,
          "matches": 332438,
          "wr": 49.1,
          "adjWr": 49.1,
          "pickRate": 20.1,
          "banRate": 3.6,
          "presence": 23.7,
          "partial": false
        },
        {
          "week": "2026-12-13",
          "bucket": 1797120000,
          "matches": 296102,
          "wr": 49.4,
          "adjWr": 49.4,
          "pickRate": 20,
          "banRate": 3.9,
          "presence": 23.9,
          "partial": false
        },
        {
          "week": "2026-12-20",
          "bucket": 1797724800,
          "matches": 43829,
          "wr": 49.6,
          "adjWr": 49.6,
          "pickRate": 20.1,
          "banRate": 4.1,
          "presence": 24.2,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": 1.2,
        "wrDelta": 1.1,
        "presence": 23.9,
        "previousPresence": 22.7,
        "wr": 49.4,
        "matches": 296102,
        "weeks": 10,
        "previousWeeks": 4
      },
      "counters": {
        "strong": [
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 55.1,
            "delta": 5.1,
            "matches": 88076,
            "confidence": "alta"
          },
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 54.6,
            "delta": 4.6,
            "matches": 139236,
            "confidence": "alta"
          },
          {
            "name": "Mina",
            "slug": "mina",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/vampirebat_card.webp",
            "wr": 54.6,
            "delta": 4.6,
            "matches": 284345,
            "confidence": "alta"
          }
        ],
        "weak": [
          {
            "name": "Graves",
            "slug": "graves",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp",
            "wr": 42.5,
            "delta": -7.5,
            "matches": 321277,
            "confidence": "alta"
          },
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 43.1,
            "delta": -6.9,
            "matches": 217880,
            "confidence": "alta"
          },
          {
            "name": "Rat King",
            "slug": "rat-king",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp",
            "wr": 43.4,
            "delta": -6.6,
            "matches": 319403,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 57.4,
          "delta": 4.1,
          "expected": 53.3,
          "matches": 143965,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 55.7,
          "delta": 2.8,
          "expected": 52.9,
          "matches": 99836,
          "confidence": "alta",
          "name": "Paige",
          "slug": "paige",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp"
        },
        {
          "wr": 54.1,
          "delta": 2.5,
          "expected": 51.6,
          "matches": 44246,
          "confidence": "alta",
          "name": "Baba",
          "slug": "baba",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/baba_card.webp"
        }
      ]
    },
    {
      "id": 35,
      "name": "Viscous",
      "slug": "viscous",
      "roleLabel": "Tanque / Evasión",
      "type": "brawler",
      "typeLabel": "Tanque / Bruiser",
      "tier": "C",
      "complexity": 2,
      "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/viscous_card.webp",
      "smallImage": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/viscous_sm.webp",
      "background": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/backgrounds/viscous_bg.webp",
      "stats": {
        "d7": {
          "matches": 202071,
          "wins": 93766,
          "losses": 108305,
          "bans": 18295,
          "decided": 202071,
          "wr": 46.4,
          "adjWr": 46.4,
          "pickRate": 15.2,
          "banRate": 1.6,
          "presence": 16.8,
          "confidence": "alta"
        },
        "d30": {
          "matches": 1038795,
          "wins": 480370,
          "losses": 558425,
          "bans": 96109,
          "decided": 1038795,
          "wr": 46.2,
          "adjWr": 46.2,
          "pickRate": 15,
          "banRate": 1.6,
          "presence": 16.6,
          "confidence": "alta"
        },
        "d90": {
          "matches": 2639906,
          "wins": 1215201,
          "losses": 1424705,
          "bans": 233608,
          "decided": 2639906,
          "wr": 46,
          "adjWr": 46,
          "pickRate": 14.4,
          "banRate": 1.9,
          "presence": 16.3,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-09-27",
          "bucket": 1790467200,
          "matches": 110903,
          "wr": 46.1,
          "adjWr": 46.1,
          "pickRate": 17.8,
          "banRate": 4.2,
          "presence": 22,
          "partial": false
        },
        {
          "week": "2026-10-04",
          "bucket": 1791072000,
          "matches": 129133,
          "wr": 45.2,
          "adjWr": 45.2,
          "pickRate": 13.8,
          "banRate": 3.6,
          "presence": 17.4,
          "partial": false
        },
        {
          "week": "2026-10-11",
          "bucket": 1791676800,
          "matches": 162583,
          "wr": 45.8,
          "adjWr": 45.8,
          "pickRate": 13.1,
          "banRate": 3.2,
          "presence": 16.3,
          "partial": false
        },
        {
          "week": "2026-10-18",
          "bucket": 1792281600,
          "matches": 186045,
          "wr": 45.8,
          "adjWr": 45.8,
          "pickRate": 11.9,
          "banRate": 2.9,
          "presence": 14.8,
          "partial": false
        },
        {
          "week": "2026-10-25",
          "bucket": 1792886400,
          "matches": 217537,
          "wr": 45.5,
          "adjWr": 45.5,
          "pickRate": 12.7,
          "banRate": 2.5,
          "presence": 15.2,
          "partial": false
        },
        {
          "week": "2026-11-01",
          "bucket": 1793491200,
          "matches": 260197,
          "wr": 46.6,
          "adjWr": 46.6,
          "pickRate": 14.6,
          "banRate": 2,
          "presence": 16.6,
          "partial": false
        },
        {
          "week": "2026-11-08",
          "bucket": 1794096000,
          "matches": 264205,
          "wr": 46.1,
          "adjWr": 46.1,
          "pickRate": 14.6,
          "banRate": 1.8,
          "presence": 16.4,
          "partial": false
        },
        {
          "week": "2026-11-15",
          "bucket": 1794700800,
          "matches": 243930,
          "wr": 45.7,
          "adjWr": 45.7,
          "pickRate": 14.3,
          "banRate": 1.6,
          "presence": 15.9,
          "partial": false
        },
        {
          "week": "2026-11-22",
          "bucket": 1795305600,
          "matches": 246191,
          "wr": 45.6,
          "adjWr": 45.6,
          "pickRate": 14.5,
          "banRate": 1.5,
          "presence": 16,
          "partial": false
        },
        {
          "week": "2026-11-29",
          "bucket": 1795910400,
          "matches": 261557,
          "wr": 46.5,
          "adjWr": 46.5,
          "pickRate": 15.1,
          "banRate": 1.6,
          "presence": 16.7,
          "partial": false
        },
        {
          "week": "2026-12-06",
          "bucket": 1796515200,
          "matches": 251540,
          "wr": 46.5,
          "adjWr": 46.5,
          "pickRate": 15.2,
          "banRate": 1.6,
          "presence": 16.8,
          "partial": false
        },
        {
          "week": "2026-12-13",
          "bucket": 1797120000,
          "matches": 226772,
          "wr": 46.5,
          "adjWr": 46.5,
          "pickRate": 15.3,
          "banRate": 1.6,
          "presence": 16.9,
          "partial": false
        },
        {
          "week": "2026-12-20",
          "bucket": 1797724800,
          "matches": 32490,
          "wr": 45.9,
          "adjWr": 46,
          "pickRate": 14.9,
          "banRate": 1.5,
          "presence": 16.4,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": 0.6,
        "wrDelta": 0.4,
        "presence": 16.9,
        "previousPresence": 16.3,
        "wr": 46.5,
        "matches": 226772,
        "weeks": 12,
        "previousWeeks": 4
      },
      "counters": {
        "strong": [
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 51.5,
            "delta": 1.5,
            "matches": 55964,
            "confidence": "alta"
          },
          {
            "name": "Mina",
            "slug": "mina",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/vampirebat_card.webp",
            "wr": 51.4,
            "delta": 1.4,
            "matches": 156682,
            "confidence": "alta"
          },
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 51.2,
            "delta": 1.2,
            "matches": 92927,
            "confidence": "alta"
          }
        ],
        "weak": [
          {
            "name": "Graves",
            "slug": "graves",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp",
            "wr": 38.3,
            "delta": -11.7,
            "matches": 186290,
            "confidence": "alta"
          },
          {
            "name": "Rat King",
            "slug": "rat-king",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp",
            "wr": 39.9,
            "delta": -10.1,
            "matches": 210403,
            "confidence": "alta"
          },
          {
            "name": "Seven",
            "slug": "seven",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp",
            "wr": 40.4,
            "delta": -9.6,
            "matches": 147573,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 54,
          "delta": 2.4,
          "expected": 51.6,
          "matches": 103989,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 53.3,
          "delta": 2.1,
          "expected": 51.2,
          "matches": 22475,
          "confidence": "alta",
          "name": "Paige",
          "slug": "paige",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp"
        },
        {
          "wr": 51.9,
          "delta": 2,
          "expected": 49.9,
          "matches": 13240,
          "confidence": "alta",
          "name": "Kelvin",
          "slug": "kelvin",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/kelvin_card.webp"
        }
      ]
    },
    {
      "id": 58,
      "name": "Vyper",
      "slug": "vyper",
      "roleLabel": "Asesina / Veneno",
      "type": "assassin",
      "typeLabel": "Asesino",
      "tier": "C",
      "complexity": 1,
      "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/kali_card.webp",
      "smallImage": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/kali_sm.webp",
      "background": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/backgrounds/vyper_bg.webp",
      "stats": {
        "d7": {
          "matches": 219894,
          "wins": 105981,
          "losses": 113913,
          "bans": 27364,
          "decided": 219894,
          "wr": 48.2,
          "adjWr": 48.2,
          "pickRate": 16.5,
          "banRate": 2.4,
          "presence": 18.9,
          "confidence": "alta"
        },
        "d30": {
          "matches": 1115054,
          "wins": 528186,
          "losses": 586868,
          "bans": 120712,
          "decided": 1115054,
          "wr": 47.4,
          "adjWr": 47.4,
          "pickRate": 16.1,
          "banRate": 2,
          "presence": 18.1,
          "confidence": "alta"
        },
        "d90": {
          "matches": 2817252,
          "wins": 1313456,
          "losses": 1503796,
          "bans": 239904,
          "decided": 2817252,
          "wr": 46.6,
          "adjWr": 46.6,
          "pickRate": 15.3,
          "banRate": 1.9,
          "presence": 17.2,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-09-27",
          "bucket": 1790467200,
          "matches": 126028,
          "wr": 47.9,
          "adjWr": 47.9,
          "pickRate": 20.2,
          "banRate": 3.3,
          "presence": 23.5,
          "partial": false
        },
        {
          "week": "2026-10-04",
          "bucket": 1791072000,
          "matches": 146038,
          "wr": 46.9,
          "adjWr": 46.9,
          "pickRate": 15.6,
          "banRate": 2.9,
          "presence": 18.5,
          "partial": false
        },
        {
          "week": "2026-10-11",
          "bucket": 1791676800,
          "matches": 179636,
          "wr": 46.1,
          "adjWr": 46.1,
          "pickRate": 14.4,
          "banRate": 2.6,
          "presence": 17,
          "partial": false
        },
        {
          "week": "2026-10-18",
          "bucket": 1792281600,
          "matches": 215118,
          "wr": 45.7,
          "adjWr": 45.7,
          "pickRate": 13.8,
          "banRate": 2.4,
          "presence": 16.2,
          "partial": false
        },
        {
          "week": "2026-10-25",
          "bucket": 1792886400,
          "matches": 246478,
          "wr": 45.8,
          "adjWr": 45.8,
          "pickRate": 14.4,
          "banRate": 2.2,
          "presence": 16.6,
          "partial": false
        },
        {
          "week": "2026-11-01",
          "bucket": 1793491200,
          "matches": 256145,
          "wr": 45.8,
          "adjWr": 45.8,
          "pickRate": 14.4,
          "banRate": 1.7,
          "presence": 16.1,
          "partial": false
        },
        {
          "week": "2026-11-08",
          "bucket": 1794096000,
          "matches": 263913,
          "wr": 45.7,
          "adjWr": 45.7,
          "pickRate": 14.6,
          "banRate": 1.6,
          "presence": 16.2,
          "partial": false
        },
        {
          "week": "2026-11-15",
          "bucket": 1794700800,
          "matches": 242961,
          "wr": 45.9,
          "adjWr": 45.9,
          "pickRate": 14.3,
          "banRate": 1.5,
          "presence": 15.8,
          "partial": false
        },
        {
          "week": "2026-11-22",
          "bucket": 1795305600,
          "matches": 258210,
          "wr": 46.5,
          "adjWr": 46.5,
          "pickRate": 15.2,
          "banRate": 1.5,
          "presence": 16.7,
          "partial": false
        },
        {
          "week": "2026-11-29",
          "bucket": 1795910400,
          "matches": 280907,
          "wr": 47.4,
          "adjWr": 47.4,
          "pickRate": 16.2,
          "banRate": 1.9,
          "presence": 18.1,
          "partial": false
        },
        {
          "week": "2026-12-06",
          "bucket": 1796515200,
          "matches": 273816,
          "wr": 47.5,
          "adjWr": 47.5,
          "pickRate": 16.5,
          "banRate": 2.1,
          "presence": 18.6,
          "partial": false
        },
        {
          "week": "2026-12-13",
          "bucket": 1797120000,
          "matches": 244998,
          "wr": 48,
          "adjWr": 48,
          "pickRate": 16.6,
          "banRate": 2.3,
          "presence": 18.9,
          "partial": false
        },
        {
          "week": "2026-12-20",
          "bucket": 1797724800,
          "matches": 36982,
          "wr": 48.5,
          "adjWr": 48.5,
          "pickRate": 16.9,
          "banRate": 2.5,
          "presence": 19.4,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": 1.6,
        "wrDelta": 1.2,
        "presence": 18.9,
        "previousPresence": 17.3,
        "wr": 48,
        "matches": 244998,
        "weeks": 12,
        "previousWeeks": 4
      },
      "counters": {
        "strong": [
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 52.7,
            "delta": 2.7,
            "matches": 70500,
            "confidence": "alta"
          },
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 52.3,
            "delta": 2.3,
            "matches": 63079,
            "confidence": "alta"
          },
          {
            "name": "Shiv",
            "slug": "shiv",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/shiv_card.webp",
            "wr": 51.8,
            "delta": 1.8,
            "matches": 165837,
            "confidence": "alta"
          }
        ],
        "weak": [
          {
            "name": "Graves",
            "slug": "graves",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp",
            "wr": 38.6,
            "delta": -11.4,
            "matches": 197619,
            "confidence": "alta"
          },
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 40.5,
            "delta": -9.5,
            "matches": 166062,
            "confidence": "alta"
          },
          {
            "name": "Rat King",
            "slug": "rat-king",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp",
            "wr": 41.6,
            "delta": -8.4,
            "matches": 214710,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 53.9,
          "delta": 2.4,
          "expected": 51.5,
          "matches": 82717,
          "confidence": "alta",
          "name": "Paige",
          "slug": "paige",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp"
        },
        {
          "wr": 53.2,
          "delta": 2.1,
          "expected": 51.1,
          "matches": 68849,
          "confidence": "alta",
          "name": "Seven",
          "slug": "seven",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp"
        },
        {
          "wr": 53.6,
          "delta": 1.7,
          "expected": 51.9,
          "matches": 112218,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        }
      ]
    },
    {
      "id": 25,
      "name": "Warden",
      "slug": "warden",
      "roleLabel": "Bruiser / Disruptor",
      "type": "brawler",
      "typeLabel": "Tanque / Bruiser",
      "tier": "B",
      "complexity": 2,
      "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/warden_card.webp",
      "smallImage": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/warden_sm.webp",
      "background": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/backgrounds/warden_bg.webp",
      "stats": {
        "d7": {
          "matches": 293817,
          "wins": 150623,
          "losses": 143194,
          "bans": 39639,
          "decided": 293817,
          "wr": 51.3,
          "adjWr": 51.3,
          "pickRate": 22.1,
          "banRate": 3.5,
          "presence": 25.6,
          "confidence": "alta"
        },
        "d30": {
          "matches": 1601289,
          "wins": 830686,
          "losses": 770603,
          "bans": 191599,
          "decided": 1601289,
          "wr": 51.9,
          "adjWr": 51.9,
          "pickRate": 23.1,
          "banRate": 3.1,
          "presence": 26.2,
          "confidence": "alta"
        },
        "d90": {
          "matches": 3246811,
          "wins": 1638771,
          "losses": 1608040,
          "bans": 289712,
          "decided": 3246811,
          "wr": 50.5,
          "adjWr": 50.5,
          "pickRate": 17.7,
          "banRate": 2.4,
          "presence": 20.1,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-09-27",
          "bucket": 1790467200,
          "matches": 96721,
          "wr": 46.3,
          "adjWr": 46.3,
          "pickRate": 15.5,
          "banRate": 4.7,
          "presence": 20.2,
          "partial": false
        },
        {
          "week": "2026-10-04",
          "bucket": 1791072000,
          "matches": 105057,
          "wr": 45.7,
          "adjWr": 45.7,
          "pickRate": 11.2,
          "banRate": 3.3,
          "presence": 14.5,
          "partial": false
        },
        {
          "week": "2026-10-11",
          "bucket": 1791676800,
          "matches": 124076,
          "wr": 46.6,
          "adjWr": 46.6,
          "pickRate": 10,
          "banRate": 2.4,
          "presence": 12.4,
          "partial": false
        },
        {
          "week": "2026-10-18",
          "bucket": 1792281600,
          "matches": 171537,
          "wr": 47.3,
          "adjWr": 47.3,
          "pickRate": 11,
          "banRate": 2,
          "presence": 13,
          "partial": false
        },
        {
          "week": "2026-10-25",
          "bucket": 1792886400,
          "matches": 233733,
          "wr": 48.4,
          "adjWr": 48.4,
          "pickRate": 13.7,
          "banRate": 1.7,
          "presence": 15.4,
          "partial": false
        },
        {
          "week": "2026-11-01",
          "bucket": 1793491200,
          "matches": 324690,
          "wr": 50.9,
          "adjWr": 50.9,
          "pickRate": 18.2,
          "banRate": 1.4,
          "presence": 19.6,
          "partial": false
        },
        {
          "week": "2026-11-08",
          "bucket": 1794096000,
          "matches": 299364,
          "wr": 50.9,
          "adjWr": 50.9,
          "pickRate": 16.6,
          "banRate": 1.3,
          "presence": 17.9,
          "partial": false
        },
        {
          "week": "2026-11-15",
          "bucket": 1794700800,
          "matches": 270406,
          "wr": 50.5,
          "adjWr": 50.5,
          "pickRate": 15.9,
          "banRate": 1.1,
          "presence": 17,
          "partial": false
        },
        {
          "week": "2026-11-22",
          "bucket": 1795305600,
          "matches": 339971,
          "wr": 51.9,
          "adjWr": 51.9,
          "pickRate": 20.1,
          "banRate": 1.5,
          "presence": 21.6,
          "partial": false
        },
        {
          "week": "2026-11-29",
          "bucket": 1795910400,
          "matches": 460922,
          "wr": 52.6,
          "adjWr": 52.6,
          "pickRate": 26.5,
          "banRate": 3.8,
          "presence": 30.3,
          "partial": false
        },
        {
          "week": "2026-12-06",
          "bucket": 1796515200,
          "matches": 397503,
          "wr": 51.6,
          "adjWr": 51.6,
          "pickRate": 24,
          "banRate": 3.8,
          "presence": 27.8,
          "partial": false
        },
        {
          "week": "2026-12-13",
          "bucket": 1797120000,
          "matches": 331678,
          "wr": 51.2,
          "adjWr": 51.2,
          "pickRate": 22.4,
          "banRate": 3.5,
          "presence": 25.9,
          "partial": false
        },
        {
          "week": "2026-12-20",
          "bucket": 1797724800,
          "matches": 48112,
          "wr": 51.6,
          "adjWr": 51.6,
          "pickRate": 22,
          "banRate": 3.4,
          "presence": 25.4,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": 1.7,
        "wrDelta": -0.4,
        "presence": 25.9,
        "previousPresence": 24.2,
        "wr": 51.2,
        "matches": 331678,
        "weeks": 12,
        "previousWeeks": 4
      },
      "counters": {
        "strong": [
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 56.6,
            "delta": 6.6,
            "matches": 127815,
            "confidence": "alta"
          },
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 55.6,
            "delta": 5.6,
            "matches": 66722,
            "confidence": "alta"
          },
          {
            "name": "Mina",
            "slug": "mina",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/vampirebat_card.webp",
            "wr": 55.3,
            "delta": 5.3,
            "matches": 228506,
            "confidence": "alta"
          }
        ],
        "weak": [
          {
            "name": "Graves",
            "slug": "graves",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp",
            "wr": 43.6,
            "delta": -6.4,
            "matches": 227208,
            "confidence": "alta"
          },
          {
            "name": "Rat King",
            "slug": "rat-king",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp",
            "wr": 44,
            "delta": -6,
            "matches": 249514,
            "confidence": "alta"
          },
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 44.4,
            "delta": -5.6,
            "matches": 126238,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 57.7,
          "delta": 4.7,
          "expected": 53.1,
          "matches": 82281,
          "confidence": "alta",
          "name": "Seven",
          "slug": "seven",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp"
        },
        {
          "wr": 56.8,
          "delta": 3.6,
          "expected": 53.2,
          "matches": 110794,
          "confidence": "alta",
          "name": "Rat King",
          "slug": "rat-king",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp"
        },
        {
          "wr": 57,
          "delta": 3.5,
          "expected": 53.5,
          "matches": 113965,
          "confidence": "alta",
          "name": "Paige",
          "slug": "paige",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp"
        }
      ]
    },
    {
      "id": 7,
      "name": "Wraith",
      "slug": "wraith",
      "roleLabel": "Carry / Duelista",
      "type": "marksman",
      "typeLabel": "Tirador",
      "tier": "A",
      "complexity": 1,
      "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/wraith_card.webp",
      "smallImage": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/wraith_sm.webp",
      "background": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/backgrounds/wraith_bg.webp",
      "stats": {
        "d7": {
          "matches": 278582,
          "wins": 129948,
          "losses": 148634,
          "bans": 72019,
          "decided": 278582,
          "wr": 46.6,
          "adjWr": 46.6,
          "pickRate": 20.9,
          "banRate": 6.3,
          "presence": 27.2,
          "confidence": "alta"
        },
        "d30": {
          "matches": 1696297,
          "wins": 800658,
          "losses": 895639,
          "bans": 518110,
          "decided": 1696297,
          "wr": 47.2,
          "adjWr": 47.2,
          "pickRate": 24.5,
          "banRate": 8.5,
          "presence": 33,
          "confidence": "alta"
        },
        "d90": {
          "matches": 5608439,
          "wins": 2765503,
          "losses": 2842936,
          "bans": 975687,
          "decided": 5608439,
          "wr": 49.3,
          "adjWr": 49.3,
          "pickRate": 30.5,
          "banRate": 7.9,
          "presence": 38.4,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-09-27",
          "bucket": 1790467200,
          "matches": 197421,
          "wr": 49.7,
          "adjWr": 49.7,
          "pickRate": 31.7,
          "banRate": 6.2,
          "presence": 37.9,
          "partial": false
        },
        {
          "week": "2026-10-04",
          "bucket": 1791072000,
          "matches": 301226,
          "wr": 51.2,
          "adjWr": 51.2,
          "pickRate": 32.2,
          "banRate": 5.4,
          "presence": 37.6,
          "partial": false
        },
        {
          "week": "2026-10-11",
          "bucket": 1791676800,
          "matches": 390586,
          "wr": 50.9,
          "adjWr": 50.9,
          "pickRate": 31.4,
          "banRate": 5.6,
          "presence": 37,
          "partial": false
        },
        {
          "week": "2026-10-18",
          "bucket": 1792281600,
          "matches": 516576,
          "wr": 50.5,
          "adjWr": 50.5,
          "pickRate": 33.1,
          "banRate": 5.8,
          "presence": 38.9,
          "partial": false
        },
        {
          "week": "2026-10-25",
          "bucket": 1792886400,
          "matches": 610054,
          "wr": 50.5,
          "adjWr": 50.5,
          "pickRate": 35.6,
          "banRate": 6.4,
          "presence": 42,
          "partial": false
        },
        {
          "week": "2026-11-01",
          "bucket": 1793491200,
          "matches": 625450,
          "wr": 49.9,
          "adjWr": 49.9,
          "pickRate": 35.1,
          "banRate": 6.2,
          "presence": 41.3,
          "partial": false
        },
        {
          "week": "2026-11-08",
          "bucket": 1794096000,
          "matches": 646815,
          "wr": 49.8,
          "adjWr": 49.8,
          "pickRate": 35.8,
          "banRate": 8.4,
          "presence": 44.2,
          "partial": false
        },
        {
          "week": "2026-11-15",
          "bucket": 1794700800,
          "matches": 591548,
          "wr": 49.8,
          "adjWr": 49.8,
          "pickRate": 34.8,
          "banRate": 10.1,
          "presence": 44.9,
          "partial": false
        },
        {
          "week": "2026-11-22",
          "bucket": 1795305600,
          "matches": 522132,
          "wr": 48.5,
          "adjWr": 48.5,
          "pickRate": 30.8,
          "banRate": 11,
          "presence": 41.8,
          "partial": false
        },
        {
          "week": "2026-11-29",
          "bucket": 1795910400,
          "matches": 401004,
          "wr": 46.2,
          "adjWr": 46.2,
          "pickRate": 23.1,
          "banRate": 9.2,
          "presence": 32.3,
          "partial": false
        },
        {
          "week": "2026-12-06",
          "bucket": 1796515200,
          "matches": 367786,
          "wr": 46.6,
          "adjWr": 46.6,
          "pickRate": 22.2,
          "banRate": 7.6,
          "presence": 29.8,
          "partial": false
        },
        {
          "week": "2026-12-13",
          "bucket": 1797120000,
          "matches": 312105,
          "wr": 46.6,
          "adjWr": 46.6,
          "pickRate": 21.1,
          "banRate": 6.5,
          "presence": 27.6,
          "partial": false
        },
        {
          "week": "2026-12-20",
          "bucket": 1797724800,
          "matches": 44845,
          "wr": 46.5,
          "adjWr": 46.5,
          "pickRate": 20.5,
          "banRate": 5.9,
          "presence": 26.4,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": -9.6,
        "wrDelta": -1.2,
        "presence": 27.6,
        "previousPresence": 37.2,
        "wr": 46.6,
        "matches": 312105,
        "weeks": 12,
        "previousWeeks": 4
      },
      "counters": {
        "strong": [
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 55.2,
            "delta": 5.2,
            "matches": 144437,
            "confidence": "alta"
          },
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 55,
            "delta": 5,
            "matches": 126344,
            "confidence": "alta"
          },
          {
            "name": "Shiv",
            "slug": "shiv",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/shiv_card.webp",
            "wr": 54.5,
            "delta": 4.5,
            "matches": 303324,
            "confidence": "alta"
          }
        ],
        "weak": [
          {
            "name": "Graves",
            "slug": "graves",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp",
            "wr": 43,
            "delta": -7,
            "matches": 400237,
            "confidence": "alta"
          },
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 43,
            "delta": -7,
            "matches": 328793,
            "confidence": "alta"
          },
          {
            "name": "Rat King",
            "slug": "rat-king",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp",
            "wr": 44.4,
            "delta": -5.6,
            "matches": 417570,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 56.1,
          "delta": 3.3,
          "expected": 52.9,
          "matches": 155056,
          "confidence": "alta",
          "name": "Paige",
          "slug": "paige",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp"
        },
        {
          "wr": 56,
          "delta": 2.8,
          "expected": 53.3,
          "matches": 221940,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 55.2,
          "delta": 2.6,
          "expected": 52.6,
          "matches": 264011,
          "confidence": "alta",
          "name": "Rat King",
          "slug": "rat-king",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp"
        }
      ]
    },
    {
      "id": 27,
      "name": "Yamato",
      "slug": "yamato",
      "roleLabel": "Duelista / Asesina",
      "type": "assassin",
      "typeLabel": "Asesino",
      "tier": "C",
      "complexity": 3,
      "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/yamato_card.webp",
      "smallImage": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/yamato_sm.webp",
      "background": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/backgrounds/yamato_bg.webp",
      "stats": {
        "d7": {
          "matches": 325590,
          "wins": 156385,
          "losses": 169205,
          "bans": 36725,
          "decided": 325590,
          "wr": 48,
          "adjWr": 48,
          "pickRate": 24.4,
          "banRate": 3.2,
          "presence": 27.6,
          "confidence": "alta"
        },
        "d30": {
          "matches": 1776413,
          "wins": 845376,
          "losses": 931037,
          "bans": 192076,
          "decided": 1776413,
          "wr": 47.6,
          "adjWr": 47.6,
          "pickRate": 25.6,
          "banRate": 3.2,
          "presence": 28.8,
          "confidence": "alta"
        },
        "d90": {
          "matches": 4866849,
          "wins": 2309967,
          "losses": 2556882,
          "bans": 456223,
          "decided": 4866849,
          "wr": 47.5,
          "adjWr": 47.5,
          "pickRate": 26.5,
          "banRate": 3.7,
          "presence": 30.2,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-09-27",
          "bucket": 1790467200,
          "matches": 178351,
          "wr": 48.7,
          "adjWr": 48.7,
          "pickRate": 28.6,
          "banRate": 3.7,
          "presence": 32.3,
          "partial": false
        },
        {
          "week": "2026-10-04",
          "bucket": 1791072000,
          "matches": 243176,
          "wr": 46.4,
          "adjWr": 46.4,
          "pickRate": 26,
          "banRate": 4.1,
          "presence": 30.1,
          "partial": false
        },
        {
          "week": "2026-10-11",
          "bucket": 1791676800,
          "matches": 328967,
          "wr": 47.5,
          "adjWr": 47.5,
          "pickRate": 26.5,
          "banRate": 4.5,
          "presence": 31,
          "partial": false
        },
        {
          "week": "2026-10-18",
          "bucket": 1792281600,
          "matches": 405769,
          "wr": 47.5,
          "adjWr": 47.5,
          "pickRate": 26,
          "banRate": 5.2,
          "presence": 31.2,
          "partial": false
        },
        {
          "week": "2026-10-25",
          "bucket": 1792886400,
          "matches": 488377,
          "wr": 47,
          "adjWr": 47,
          "pickRate": 28.5,
          "banRate": 5.2,
          "presence": 33.7,
          "partial": false
        },
        {
          "week": "2026-11-01",
          "bucket": 1793491200,
          "matches": 496964,
          "wr": 47.4,
          "adjWr": 47.4,
          "pickRate": 27.9,
          "banRate": 4.1,
          "presence": 32,
          "partial": false
        },
        {
          "week": "2026-11-08",
          "bucket": 1794096000,
          "matches": 475725,
          "wr": 47.4,
          "adjWr": 47.4,
          "pickRate": 26.3,
          "banRate": 3.8,
          "presence": 30.1,
          "partial": false
        },
        {
          "week": "2026-11-15",
          "bucket": 1794700800,
          "matches": 436714,
          "wr": 47.2,
          "adjWr": 47.2,
          "pickRate": 25.7,
          "banRate": 3.4,
          "presence": 29.1,
          "partial": false
        },
        {
          "week": "2026-11-22",
          "bucket": 1795305600,
          "matches": 436421,
          "wr": 47.3,
          "adjWr": 47.3,
          "pickRate": 25.8,
          "banRate": 3,
          "presence": 28.8,
          "partial": false
        },
        {
          "week": "2026-11-29",
          "bucket": 1795910400,
          "matches": 463278,
          "wr": 47.5,
          "adjWr": 47.5,
          "pickRate": 26.7,
          "banRate": 3.2,
          "presence": 29.9,
          "partial": false
        },
        {
          "week": "2026-12-06",
          "bucket": 1796515200,
          "matches": 423385,
          "wr": 47.6,
          "adjWr": 47.6,
          "pickRate": 25.6,
          "banRate": 3.2,
          "presence": 28.8,
          "partial": false
        },
        {
          "week": "2026-12-13",
          "bucket": 1797120000,
          "matches": 364544,
          "wr": 47.9,
          "adjWr": 47.9,
          "pickRate": 24.7,
          "banRate": 3.2,
          "presence": 27.9,
          "partial": false
        },
        {
          "week": "2026-12-20",
          "bucket": 1797724800,
          "matches": 51665,
          "wr": 48.4,
          "adjWr": 48.4,
          "pickRate": 23.6,
          "banRate": 3.1,
          "presence": 26.7,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": -1.3,
        "wrDelta": 0.5,
        "presence": 27.9,
        "previousPresence": 29.2,
        "wr": 47.9,
        "matches": 364544,
        "weeks": 12,
        "previousWeeks": 4
      },
      "counters": {
        "strong": [
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 53.5,
            "delta": 3.5,
            "matches": 94334,
            "confidence": "alta"
          },
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 52.9,
            "delta": 2.9,
            "matches": 182597,
            "confidence": "alta"
          },
          {
            "name": "Sinclair",
            "slug": "sinclair",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/magician_card.webp",
            "wr": 52,
            "delta": 2,
            "matches": 96980,
            "confidence": "alta"
          }
        ],
        "weak": [
          {
            "name": "Graves",
            "slug": "graves",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp",
            "wr": 39.7,
            "delta": -10.3,
            "matches": 354673,
            "confidence": "alta"
          },
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 40.3,
            "delta": -9.7,
            "matches": 215358,
            "confidence": "alta"
          },
          {
            "name": "Seven",
            "slug": "seven",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp",
            "wr": 41.5,
            "delta": -8.5,
            "matches": 272728,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 54.7,
          "delta": 3,
          "expected": 51.7,
          "matches": 119286,
          "confidence": "alta",
          "name": "Rat King",
          "slug": "rat-king",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp"
        },
        {
          "wr": 54.5,
          "delta": 2.1,
          "expected": 52.4,
          "matches": 196456,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 53.5,
          "delta": 2,
          "expected": 51.6,
          "matches": 187477,
          "confidence": "alta",
          "name": "Seven",
          "slug": "seven",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp"
        }
      ]
    }
  ]
};
