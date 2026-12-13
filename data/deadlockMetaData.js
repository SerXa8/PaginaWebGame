// Generado automáticamente por updateDeadlock.js el 2026-12-13T00:43:38.404Z
// Fuente: https://deadlock-api.com (proyecto no oficial)
const deadlockMetaData = {
  "updatedAt": "2026-12-13T00:43:38.404Z",
  "source": "https://deadlock-api.com",
  "heroCount": 44,
  "coverage": {
    "matches": 16685959,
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
      "presence": 50.5,
      "previousPresence": 37.5,
      "presenceDelta": 13,
      "wr": 46.9,
      "matches": 638606,
      "previousWeeks": 4
    },
    "topPick": {
      "name": "Drifter",
      "slug": "drifter",
      "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/drifter_card.webp",
      "value": 48.2,
      "matches": 666068
    },
    "topBan": {
      "name": "Deadman Danny",
      "slug": "deadman-danny",
      "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/deadpack_card.webp",
      "value": 23.4,
      "matches": 255016
    },
    "topWr": {
      "name": "Graves",
      "slug": "graves",
      "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp",
      "value": 57.1,
      "matches": 2917305
    },
    "topRiser": {
      "name": "Shiv",
      "slug": "shiv",
      "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/shiv_card.webp",
      "value": 13,
      "matches": 638606
    },
    "topFaller": {
      "name": "Lady Geist",
      "slug": "lady-geist",
      "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/spectre_card.webp",
      "value": -10.8,
      "matches": 357977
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
          "matches": 481654,
          "wins": 248311,
          "losses": 233343,
          "bans": 31110,
          "decided": 481654,
          "wr": 51.6,
          "adjWr": 51.6,
          "pickRate": 34.8,
          "banRate": 3.1,
          "presence": 37.9,
          "confidence": "alta"
        },
        "d30": {
          "matches": 2390021,
          "wins": 1233010,
          "losses": 1157011,
          "bans": 163175,
          "decided": 2390021,
          "wr": 51.6,
          "adjWr": 51.6,
          "pickRate": 34.5,
          "banRate": 3.2,
          "presence": 37.7,
          "confidence": "alta"
        },
        "d90": {
          "matches": 5370018,
          "wins": 2773790,
          "losses": 2596228,
          "bans": 321490,
          "decided": 5370018,
          "wr": 51.7,
          "adjWr": 51.7,
          "pickRate": 32.2,
          "banRate": 3.3,
          "presence": 35.5,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-09-13",
          "bucket": 1789257600,
          "matches": 119203,
          "wr": 51.8,
          "adjWr": 51.8,
          "pickRate": 32.6,
          "banRate": 1.7,
          "presence": 34.3,
          "partial": false
        },
        {
          "week": "2026-09-20",
          "bucket": 1789862400,
          "matches": 123630,
          "wr": 52.4,
          "adjWr": 52.4,
          "pickRate": 32.7,
          "banRate": 1.7,
          "presence": 34.4,
          "partial": false
        },
        {
          "week": "2026-09-27",
          "bucket": 1790467200,
          "matches": 197514,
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
          "matches": 245295,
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
          "matches": 326035,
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
          "matches": 414589,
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
          "matches": 526556,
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
          "matches": 614215,
          "wr": 52.4,
          "adjWr": 52.4,
          "pickRate": 34.7,
          "banRate": 3.4,
          "presence": 38.1,
          "partial": false
        },
        {
          "week": "2026-11-08",
          "bucket": 1794096000,
          "matches": 607297,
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
          "matches": 584696,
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
          "matches": 567606,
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
          "matches": 580769,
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
          "matches": 481654,
          "wr": 51.6,
          "adjWr": 51.6,
          "pickRate": 34.8,
          "banRate": 3.1,
          "presence": 37.9,
          "partial": false
        }
      ],
      "movement": {
        "presenceDelta": 0.4,
        "wrDelta": 0,
        "presence": 37.9,
        "previousPresence": 37.5,
        "wr": 51.6,
        "matches": 481654,
        "weeks": 13,
        "previousWeeks": 4
      },
      "counters": {
        "strong": [
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 57.6,
            "delta": 7.6,
            "matches": 113811,
            "confidence": "alta"
          },
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 57,
            "delta": 7,
            "matches": 156739,
            "confidence": "alta"
          },
          {
            "name": "Sinclair",
            "slug": "sinclair",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/magician_card.webp",
            "wr": 56.6,
            "delta": 6.6,
            "matches": 114220,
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
            "matches": 391086,
            "confidence": "alta"
          },
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 45.5,
            "delta": -4.5,
            "matches": 295801,
            "confidence": "alta"
          },
          {
            "name": "Seven",
            "slug": "seven",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp",
            "wr": 45.7,
            "delta": -4.3,
            "matches": 319806,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 58.8,
          "delta": 5,
          "expected": 53.8,
          "matches": 123152,
          "confidence": "alta",
          "name": "Rat King",
          "slug": "rat-king",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp"
        },
        {
          "wr": 58.4,
          "delta": 4.4,
          "expected": 54,
          "matches": 159985,
          "confidence": "alta",
          "name": "Paige",
          "slug": "paige",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp"
        },
        {
          "wr": 58.9,
          "delta": 4.4,
          "expected": 54.5,
          "matches": 189403,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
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
          "matches": 341193,
          "wins": 168635,
          "losses": 172558,
          "bans": 102768,
          "decided": 341193,
          "wr": 49.4,
          "adjWr": 49.4,
          "pickRate": 24.7,
          "banRate": 10.3,
          "presence": 35,
          "confidence": "alta"
        },
        "d30": {
          "matches": 1912030,
          "wins": 945862,
          "losses": 966168,
          "bans": 623274,
          "decided": 1912030,
          "wr": 49.5,
          "adjWr": 49.5,
          "pickRate": 27.6,
          "banRate": 12.2,
          "presence": 39.8,
          "confidence": "alta"
        },
        "d90": {
          "matches": 4666257,
          "wins": 2305134,
          "losses": 2361123,
          "bans": 1130574,
          "decided": 4666257,
          "wr": 49.4,
          "adjWr": 49.4,
          "pickRate": 28,
          "banRate": 11.6,
          "presence": 39.6,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-09-13",
          "bucket": 1789257600,
          "matches": 102136,
          "wr": 50.8,
          "adjWr": 50.8,
          "pickRate": 27.9,
          "banRate": 11.4,
          "presence": 39.3,
          "partial": false
        },
        {
          "week": "2026-09-20",
          "bucket": 1789862400,
          "matches": 103239,
          "wr": 50.6,
          "adjWr": 50.6,
          "pickRate": 27.3,
          "banRate": 10.8,
          "presence": 38.1,
          "partial": false
        },
        {
          "week": "2026-09-27",
          "bucket": 1790467200,
          "matches": 180015,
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
          "matches": 262808,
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
          "matches": 345659,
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
          "matches": 426311,
          "wr": 49.2,
          "adjWr": 49.2,
          "pickRate": 27.5,
          "banRate": 11.3,
          "presence": 38.8,
          "partial": false
        },
        {
          "week": "2026-10-25",
          "bucket": 1792886400,
          "matches": 507935,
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
          "matches": 466529,
          "wr": 49,
          "adjWr": 49,
          "pickRate": 26.3,
          "banRate": 9.8,
          "presence": 36.1,
          "partial": false
        },
        {
          "week": "2026-11-08",
          "bucket": 1794096000,
          "matches": 526736,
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
          "matches": 512967,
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
          "matches": 504206,
          "wr": 49.2,
          "adjWr": 49.2,
          "pickRate": 30.2,
          "banRate": 13.5,
          "presence": 43.7,
          "partial": false
        },
        {
          "week": "2026-11-29",
          "bucket": 1795910400,
          "matches": 403318,
          "wr": 48.9,
          "adjWr": 48.9,
          "pickRate": 24,
          "banRate": 11.4,
          "presence": 35.4,
          "partial": false
        },
        {
          "week": "2026-12-06",
          "bucket": 1796515200,
          "matches": 341193,
          "wr": 49.4,
          "adjWr": 49.4,
          "pickRate": 24.7,
          "banRate": 10.3,
          "presence": 35,
          "partial": false
        }
      ],
      "movement": {
        "presenceDelta": -5.9,
        "wrDelta": -0.2,
        "presence": 35,
        "previousPresence": 40.9,
        "wr": 49.4,
        "matches": 341193,
        "weeks": 13,
        "previousWeeks": 4
      },
      "counters": {
        "strong": [
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 55.5,
            "delta": 5.5,
            "matches": 95155,
            "confidence": "alta"
          },
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 54.6,
            "delta": 4.6,
            "matches": 160295,
            "confidence": "alta"
          },
          {
            "name": "Mina",
            "slug": "mina",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/vampirebat_card.webp",
            "wr": 54.3,
            "delta": 4.3,
            "matches": 331673,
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
            "matches": 362204,
            "confidence": "alta"
          },
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 42.5,
            "delta": -7.5,
            "matches": 225163,
            "confidence": "alta"
          },
          {
            "name": "Baba",
            "slug": "baba",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/baba_card.webp",
            "wr": 43.7,
            "delta": -6.3,
            "matches": 114470,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 57.4,
          "delta": 4.1,
          "expected": 53.4,
          "matches": 178433,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 56.6,
          "delta": 3.8,
          "expected": 52.9,
          "matches": 154785,
          "confidence": "alta",
          "name": "Paige",
          "slug": "paige",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp"
        },
        {
          "wr": 56,
          "delta": 3.4,
          "expected": 52.7,
          "matches": 160248,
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
          "matches": 107710,
          "wins": 57519,
          "losses": 50191,
          "bans": 46411,
          "decided": 107710,
          "wr": 53.4,
          "adjWr": 53.4,
          "pickRate": 7.8,
          "banRate": 4.6,
          "presence": 12.4,
          "confidence": "alta"
        },
        "d30": {
          "matches": 715755,
          "wins": 391341,
          "losses": 324414,
          "bans": 367658,
          "decided": 715755,
          "wr": 54.7,
          "adjWr": 54.7,
          "pickRate": 10.3,
          "banRate": 7.2,
          "presence": 17.5,
          "confidence": "alta"
        },
        "d90": {
          "matches": 2430531,
          "wins": 1308627,
          "losses": 1121904,
          "bans": 484585,
          "decided": 2430531,
          "wr": 53.8,
          "adjWr": 53.8,
          "pickRate": 14.6,
          "banRate": 5,
          "presence": 19.6,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-10-04",
          "bucket": 1791072000,
          "matches": 424254,
          "wr": 49.9,
          "adjWr": 49.9,
          "pickRate": 46,
          "banRate": 0,
          "presence": 46,
          "partial": false
        },
        {
          "week": "2026-10-11",
          "bucket": 1791676800,
          "matches": 418513,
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
          "matches": 240583,
          "wr": 53.2,
          "adjWr": 53.2,
          "pickRate": 15.5,
          "banRate": 0,
          "presence": 15.5,
          "partial": false
        },
        {
          "week": "2026-10-25",
          "bucket": 1792886400,
          "matches": 239304,
          "wr": 53.9,
          "adjWr": 53.8,
          "pickRate": 14.1,
          "banRate": 0.4,
          "presence": 14.5,
          "partial": false
        },
        {
          "week": "2026-11-01",
          "bucket": 1793491200,
          "matches": 225779,
          "wr": 54.8,
          "adjWr": 54.7,
          "pickRate": 12.7,
          "banRate": 4.2,
          "presence": 16.9,
          "partial": false
        },
        {
          "week": "2026-11-08",
          "bucket": 1794096000,
          "matches": 236492,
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
          "matches": 224728,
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
          "matches": 183799,
          "wr": 54.7,
          "adjWr": 54.7,
          "pickRate": 11,
          "banRate": 9.1,
          "presence": 20.1,
          "partial": false
        },
        {
          "week": "2026-11-29",
          "bucket": 1795910400,
          "matches": 129369,
          "wr": 52.6,
          "adjWr": 52.6,
          "pickRate": 7.7,
          "banRate": 5.7,
          "presence": 13.4,
          "partial": false
        },
        {
          "week": "2026-12-06",
          "bucket": 1796515200,
          "matches": 107710,
          "wr": 53.4,
          "adjWr": 53.4,
          "pickRate": 7.8,
          "banRate": 4.6,
          "presence": 12.4,
          "partial": false
        }
      ],
      "movement": {
        "presenceDelta": -6.4,
        "wrDelta": -1.3,
        "presence": 12.4,
        "previousPresence": 18.8,
        "wr": 53.4,
        "matches": 107710,
        "weeks": 10,
        "previousWeeks": 4
      },
      "counters": {
        "strong": [
          {
            "name": "Solomon",
            "slug": "solomon",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/chessmaster_card.webp",
            "wr": 59.5,
            "delta": 9.5,
            "matches": 107391,
            "confidence": "alta"
          },
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 59.4,
            "delta": 9.4,
            "matches": 52987,
            "confidence": "alta"
          },
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 59.2,
            "delta": 9.2,
            "matches": 81195,
            "confidence": "alta"
          }
        ],
        "weak": [
          {
            "name": "Rat King",
            "slug": "rat-king",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp",
            "wr": 46,
            "delta": -4,
            "matches": 245598,
            "confidence": "alta"
          },
          {
            "name": "Graves",
            "slug": "graves",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp",
            "wr": 47.6,
            "delta": -2.4,
            "matches": 172831,
            "confidence": "alta"
          },
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 47.6,
            "delta": -2.4,
            "matches": 131356,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 59.7,
          "delta": 5.7,
          "expected": 54,
          "matches": 24225,
          "confidence": "alta",
          "name": "Kelvin",
          "slug": "kelvin",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/kelvin_card.webp"
        },
        {
          "wr": 61.2,
          "delta": 5.7,
          "expected": 55.6,
          "matches": 97118,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 60.5,
          "delta": 5.5,
          "expected": 55.1,
          "matches": 65335,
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
          "matches": 620890,
          "wins": 299291,
          "losses": 321599,
          "bans": 121831,
          "decided": 620890,
          "wr": 48.2,
          "adjWr": 48.2,
          "pickRate": 44.9,
          "banRate": 12.2,
          "presence": 57.1,
          "confidence": "alta"
        },
        "d30": {
          "matches": 2925469,
          "wins": 1412781,
          "losses": 1512688,
          "bans": 567261,
          "decided": 2925469,
          "wr": 48.3,
          "adjWr": 48.3,
          "pickRate": 42.2,
          "banRate": 11.1,
          "presence": 53.3,
          "confidence": "alta"
        },
        "d90": {
          "matches": 6670395,
          "wins": 3217040,
          "losses": 3453355,
          "bans": 1109293,
          "decided": 6670395,
          "wr": 48.2,
          "adjWr": 48.2,
          "pickRate": 40,
          "banRate": 11.4,
          "presence": 51.4,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-09-13",
          "bucket": 1789257600,
          "matches": 175530,
          "wr": 47.1,
          "adjWr": 47.1,
          "pickRate": 47.9,
          "banRate": 12.4,
          "presence": 60.3,
          "partial": false
        },
        {
          "week": "2026-09-20",
          "bucket": 1789862400,
          "matches": 178971,
          "wr": 46.7,
          "adjWr": 46.7,
          "pickRate": 47.3,
          "banRate": 13.5,
          "presence": 60.8,
          "partial": false
        },
        {
          "week": "2026-09-27",
          "bucket": 1790467200,
          "matches": 265035,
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
          "matches": 341457,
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
          "matches": 423070,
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
          "matches": 530406,
          "wr": 48.6,
          "adjWr": 48.6,
          "pickRate": 34.3,
          "banRate": 12.5,
          "presence": 46.8,
          "partial": false
        },
        {
          "week": "2026-10-25",
          "bucket": 1792886400,
          "matches": 628738,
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
          "matches": 716393,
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
          "matches": 713936,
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
          "matches": 689935,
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
          "matches": 696877,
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
          "matches": 718023,
          "wr": 48.2,
          "adjWr": 48.2,
          "pickRate": 42.7,
          "banRate": 11.3,
          "presence": 54,
          "partial": false
        },
        {
          "week": "2026-12-06",
          "bucket": 1796515200,
          "matches": 620890,
          "wr": 48.2,
          "adjWr": 48.2,
          "pickRate": 44.9,
          "banRate": 12.2,
          "presence": 57.1,
          "partial": false
        }
      ],
      "movement": {
        "presenceDelta": 5,
        "wrDelta": -0.1,
        "presence": 57.1,
        "previousPresence": 52.1,
        "wr": 48.2,
        "matches": 620890,
        "weeks": 13,
        "previousWeeks": 4
      },
      "counters": {
        "strong": [
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 53.4,
            "delta": 3.4,
            "matches": 124491,
            "confidence": "alta"
          },
          {
            "name": "Mina",
            "slug": "mina",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/vampirebat_card.webp",
            "wr": 53.1,
            "delta": 3.1,
            "matches": 476253,
            "confidence": "alta"
          },
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 52.9,
            "delta": 2.9,
            "matches": 232080,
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
            "matches": 312848,
            "confidence": "alta"
          },
          {
            "name": "Graves",
            "slug": "graves",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp",
            "wr": 42.2,
            "delta": -7.8,
            "matches": 524359,
            "confidence": "alta"
          },
          {
            "name": "Rat King",
            "slug": "rat-king",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp",
            "wr": 42.5,
            "delta": -7.5,
            "matches": 506346,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 56.3,
          "delta": 3.5,
          "expected": 52.8,
          "matches": 212962,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 53.6,
          "delta": 1.8,
          "expected": 51.8,
          "matches": 231749,
          "confidence": "alta",
          "name": "Seven",
          "slug": "seven",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp"
        },
        {
          "wr": 53.4,
          "delta": 1.4,
          "expected": 52.1,
          "matches": 240952,
          "confidence": "alta",
          "name": "Rat King",
          "slug": "rat-king",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp"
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
          "matches": 523327,
          "wins": 255954,
          "losses": 267373,
          "bans": 26867,
          "decided": 523327,
          "wr": 48.9,
          "adjWr": 48.9,
          "pickRate": 37.8,
          "banRate": 2.7,
          "presence": 40.5,
          "confidence": "alta"
        },
        "d30": {
          "matches": 2688335,
          "wins": 1315403,
          "losses": 1372932,
          "bans": 138862,
          "decided": 2688335,
          "wr": 48.9,
          "adjWr": 48.9,
          "pickRate": 38.8,
          "banRate": 2.7,
          "presence": 41.5,
          "confidence": "alta"
        },
        "d90": {
          "matches": 5951061,
          "wins": 2886935,
          "losses": 3064126,
          "bans": 259997,
          "decided": 5951061,
          "wr": 48.5,
          "adjWr": 48.5,
          "pickRate": 35.7,
          "banRate": 2.7,
          "presence": 38.4,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-09-13",
          "bucket": 1789257600,
          "matches": 125812,
          "wr": 48.6,
          "adjWr": 48.6,
          "pickRate": 34.4,
          "banRate": 2.2,
          "presence": 36.6,
          "partial": false
        },
        {
          "week": "2026-09-20",
          "bucket": 1789862400,
          "matches": 132145,
          "wr": 49.1,
          "adjWr": 49.1,
          "pickRate": 34.9,
          "banRate": 2.2,
          "presence": 37.1,
          "partial": false
        },
        {
          "week": "2026-09-27",
          "bucket": 1790467200,
          "matches": 213826,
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
          "matches": 275705,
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
          "matches": 373658,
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
          "matches": 462482,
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
          "matches": 564350,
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
          "matches": 652033,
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
          "matches": 682244,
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
          "matches": 660921,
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
          "matches": 665815,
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
          "matches": 639393,
          "wr": 49,
          "adjWr": 49,
          "pickRate": 38,
          "banRate": 2.8,
          "presence": 40.8,
          "partial": false
        },
        {
          "week": "2026-12-06",
          "bucket": 1796515200,
          "matches": 523327,
          "wr": 48.9,
          "adjWr": 48.9,
          "pickRate": 37.8,
          "banRate": 2.7,
          "presence": 40.5,
          "partial": false
        }
      ],
      "movement": {
        "presenceDelta": -1,
        "wrDelta": 0,
        "presence": 40.5,
        "previousPresence": 41.5,
        "wr": 48.9,
        "matches": 523327,
        "weeks": 13,
        "previousWeeks": 4
      },
      "counters": {
        "strong": [
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 54.8,
            "delta": 4.8,
            "matches": 126631,
            "confidence": "alta"
          },
          {
            "name": "Sinclair",
            "slug": "sinclair",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/magician_card.webp",
            "wr": 54.3,
            "delta": 4.3,
            "matches": 127403,
            "confidence": "alta"
          },
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 53.7,
            "delta": 3.7,
            "matches": 140577,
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
            "matches": 449751,
            "confidence": "alta"
          },
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 42.1,
            "delta": -7.9,
            "matches": 365724,
            "confidence": "alta"
          },
          {
            "name": "Seven",
            "slug": "seven",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp",
            "wr": 42.7,
            "delta": -7.3,
            "matches": 414639,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 56,
          "delta": 3.6,
          "expected": 52.4,
          "matches": 186898,
          "confidence": "alta",
          "name": "Paige",
          "slug": "paige",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp"
        },
        {
          "wr": 55.2,
          "delta": 3.3,
          "expected": 52,
          "matches": 184828,
          "confidence": "alta",
          "name": "Seven",
          "slug": "seven",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp"
        },
        {
          "wr": 55.3,
          "delta": 3.1,
          "expected": 52.2,
          "matches": 166256,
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
          "matches": 310927,
          "wins": 154264,
          "losses": 156663,
          "bans": 24428,
          "decided": 310927,
          "wr": 49.6,
          "adjWr": 49.6,
          "pickRate": 22.5,
          "banRate": 2.4,
          "presence": 24.9,
          "confidence": "alta"
        },
        "d30": {
          "matches": 1285567,
          "wins": 627370,
          "losses": 658197,
          "bans": 100042,
          "decided": 1285567,
          "wr": 48.8,
          "adjWr": 48.8,
          "pickRate": 18.6,
          "banRate": 2,
          "presence": 20.6,
          "confidence": "alta"
        },
        "d90": {
          "matches": 2900577,
          "wins": 1411970,
          "losses": 1488607,
          "bans": 221304,
          "decided": 2900577,
          "wr": 48.7,
          "adjWr": 48.7,
          "pickRate": 17.4,
          "banRate": 2.3,
          "presence": 19.7,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-09-13",
          "bucket": 1789257600,
          "matches": 96872,
          "wr": 51.2,
          "adjWr": 51.2,
          "pickRate": 26.5,
          "banRate": 5.6,
          "presence": 32.1,
          "partial": false
        },
        {
          "week": "2026-09-20",
          "bucket": 1789862400,
          "matches": 100085,
          "wr": 51.8,
          "adjWr": 51.8,
          "pickRate": 26.4,
          "banRate": 5.5,
          "presence": 31.9,
          "partial": false
        },
        {
          "week": "2026-09-27",
          "bucket": 1790467200,
          "matches": 141233,
          "wr": 49.6,
          "adjWr": 49.6,
          "pickRate": 23,
          "banRate": 4.5,
          "presence": 27.5,
          "partial": false
        },
        {
          "week": "2026-10-04",
          "bucket": 1791072000,
          "matches": 158640,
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
          "matches": 178468,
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
          "matches": 205726,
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
          "matches": 247775,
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
          "matches": 291006,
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
          "matches": 290060,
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
          "matches": 267898,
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
          "matches": 280360,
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
          "matches": 346956,
          "wr": 49.6,
          "adjWr": 49.6,
          "pickRate": 20.6,
          "banRate": 2,
          "presence": 22.6,
          "partial": false
        },
        {
          "week": "2026-12-06",
          "bucket": 1796515200,
          "matches": 310927,
          "wr": 49.6,
          "adjWr": 49.6,
          "pickRate": 22.5,
          "banRate": 2.4,
          "presence": 24.9,
          "partial": false
        }
      ],
      "movement": {
        "presenceDelta": 5.6,
        "wrDelta": 1.2,
        "presence": 24.9,
        "previousPresence": 19.3,
        "wr": 49.6,
        "matches": 310927,
        "weeks": 13,
        "previousWeeks": 4
      },
      "counters": {
        "strong": [
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 55.2,
            "delta": 5.2,
            "matches": 61207,
            "confidence": "alta"
          },
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 53.9,
            "delta": 3.9,
            "matches": 80757,
            "confidence": "alta"
          },
          {
            "name": "Mina",
            "slug": "mina",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/vampirebat_card.webp",
            "wr": 53.4,
            "delta": 3.4,
            "matches": 196068,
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
            "matches": 210475,
            "confidence": "alta"
          },
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 42.6,
            "delta": -7.4,
            "matches": 147993,
            "confidence": "alta"
          },
          {
            "name": "Rat King",
            "slug": "rat-king",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp",
            "wr": 43.7,
            "delta": -6.3,
            "matches": 232651,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 55.2,
          "delta": 2.9,
          "expected": 52.3,
          "matches": 72174,
          "confidence": "alta",
          "name": "Rat King",
          "slug": "rat-king",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp"
        },
        {
          "wr": 55.7,
          "delta": 2.7,
          "expected": 53,
          "matches": 91441,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 54.5,
          "delta": 2.5,
          "expected": 52.1,
          "matches": 109056,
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
          "matches": 460101,
          "wins": 224888,
          "losses": 235213,
          "bans": 31971,
          "decided": 460101,
          "wr": 48.9,
          "adjWr": 48.9,
          "pickRate": 33.3,
          "banRate": 3.2,
          "presence": 36.5,
          "confidence": "alta"
        },
        "d30": {
          "matches": 2226436,
          "wins": 1071059,
          "losses": 1155377,
          "bans": 174231,
          "decided": 2226436,
          "wr": 48.1,
          "adjWr": 48.1,
          "pickRate": 32.1,
          "banRate": 3.4,
          "presence": 35.5,
          "confidence": "alta"
        },
        "d90": {
          "matches": 5427013,
          "wins": 2620518,
          "losses": 2806495,
          "bans": 480192,
          "decided": 5427013,
          "wr": 48.3,
          "adjWr": 48.3,
          "pickRate": 32.5,
          "banRate": 4.9,
          "presence": 37.4,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-09-20",
          "bucket": 1789862400,
          "matches": 110174,
          "wr": 49.4,
          "adjWr": 49.4,
          "pickRate": 29.1,
          "banRate": 18.1,
          "presence": 47.2,
          "partial": false
        },
        {
          "week": "2026-09-27",
          "bucket": 1790467200,
          "matches": 201015,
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
          "matches": 305165,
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
          "matches": 418518,
          "wr": 48.9,
          "adjWr": 48.9,
          "pickRate": 34,
          "banRate": 8.2,
          "presence": 42.2,
          "partial": false
        },
        {
          "week": "2026-10-18",
          "bucket": 1792281600,
          "matches": 522607,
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
          "matches": 596419,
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
          "matches": 565703,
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
          "matches": 533907,
          "wr": 47.5,
          "adjWr": 47.5,
          "pickRate": 29.8,
          "banRate": 4.6,
          "presence": 34.4,
          "partial": false
        },
        {
          "week": "2026-11-15",
          "bucket": 1794700800,
          "matches": 516640,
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
          "matches": 526940,
          "wr": 47.7,
          "adjWr": 47.7,
          "pickRate": 31.5,
          "banRate": 3.2,
          "presence": 34.7,
          "partial": false
        },
        {
          "week": "2026-11-29",
          "bucket": 1795910400,
          "matches": 571320,
          "wr": 48.7,
          "adjWr": 48.7,
          "pickRate": 34,
          "banRate": 3.1,
          "presence": 37.1,
          "partial": false
        },
        {
          "week": "2026-12-06",
          "bucket": 1796515200,
          "matches": 460101,
          "wr": 48.9,
          "adjWr": 48.9,
          "pickRate": 33.3,
          "banRate": 3.2,
          "presence": 36.5,
          "partial": false
        },
        {
          "week": "2026-12-13",
          "bucket": 1797120000,
          "matches": 0,
          "wr": null,
          "adjWr": null,
          "pickRate": null,
          "banRate": 33.3,
          "presence": 33.3,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": 1.4,
        "wrDelta": 1.1,
        "presence": 36.5,
        "previousPresence": 35.2,
        "wr": 48.9,
        "matches": 460101,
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
            "matches": 183839,
            "confidence": "alta"
          },
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 53.9,
            "delta": 3.9,
            "matches": 110355,
            "confidence": "alta"
          },
          {
            "name": "Mina",
            "slug": "mina",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/vampirebat_card.webp",
            "wr": 53.5,
            "delta": 3.5,
            "matches": 424365,
            "confidence": "alta"
          }
        ],
        "weak": [
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 41.5,
            "delta": -8.5,
            "matches": 272349,
            "confidence": "alta"
          },
          {
            "name": "Graves",
            "slug": "graves",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp",
            "wr": 42,
            "delta": -8,
            "matches": 444491,
            "confidence": "alta"
          },
          {
            "name": "Rat King",
            "slug": "rat-king",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp",
            "wr": 42.1,
            "delta": -7.9,
            "matches": 434314,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 56,
          "delta": 3.2,
          "expected": 52.8,
          "matches": 217905,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 54,
          "delta": 1.9,
          "expected": 52.1,
          "matches": 221296,
          "confidence": "alta",
          "name": "Rat King",
          "slug": "rat-king",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp"
        },
        {
          "wr": 54,
          "delta": 1.7,
          "expected": 52.3,
          "matches": 189338,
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
          "matches": 255016,
          "wins": 130293,
          "losses": 124723,
          "bans": 234352,
          "decided": 255016,
          "wr": 51.1,
          "adjWr": 51.1,
          "pickRate": 18.4,
          "banRate": 23.4,
          "presence": 41.8,
          "confidence": "alta"
        },
        "d30": {
          "matches": 1432651,
          "wins": 752128,
          "losses": 680523,
          "bans": 1303398,
          "decided": 1432651,
          "wr": 52.5,
          "adjWr": 52.5,
          "pickRate": 20.7,
          "banRate": 25.4,
          "presence": 46.1,
          "confidence": "alta"
        },
        "d90": {
          "matches": 4378521,
          "wins": 2246823,
          "losses": 2131698,
          "bans": 1866465,
          "decided": 4378521,
          "wr": 51.3,
          "adjWr": 51.3,
          "pickRate": 26.2,
          "banRate": 19.1,
          "presence": 45.3,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-10-11",
          "bucket": 1791676800,
          "matches": 596712,
          "wr": 44.9,
          "adjWr": 44.9,
          "pickRate": 48.5,
          "banRate": 0,
          "presence": 48.5,
          "partial": false
        },
        {
          "week": "2026-10-18",
          "bucket": 1792281600,
          "matches": 835324,
          "wr": 50.2,
          "adjWr": 50.2,
          "pickRate": 54,
          "banRate": 0,
          "presence": 54,
          "partial": false
        },
        {
          "week": "2026-10-25",
          "bucket": 1792886400,
          "matches": 685560,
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
          "matches": 507502,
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
          "matches": 441597,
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
          "matches": 379261,
          "wr": 53.4,
          "adjWr": 53.4,
          "pickRate": 22.5,
          "banRate": 26.8,
          "presence": 49.3,
          "partial": false
        },
        {
          "week": "2026-11-22",
          "bucket": 1795305600,
          "matches": 351681,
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
          "matches": 325868,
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
          "matches": 255016,
          "wr": 51.1,
          "adjWr": 51.1,
          "pickRate": 18.4,
          "banRate": 23.4,
          "presence": 41.8,
          "partial": false
        },
        {
          "week": "2026-12-13",
          "bucket": 1797120000,
          "matches": 0,
          "wr": null,
          "adjWr": null,
          "pickRate": null,
          "banRate": 33.3,
          "presence": 33.3,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": -6.2,
        "wrDelta": -1.8,
        "presence": 41.8,
        "previousPresence": 48,
        "wr": 51.1,
        "matches": 255016,
        "weeks": 9,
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
            "matches": 86108,
            "confidence": "alta"
          },
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 57,
            "delta": 7,
            "matches": 143745,
            "confidence": "alta"
          },
          {
            "name": "Sinclair",
            "slug": "sinclair",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/magician_card.webp",
            "wr": 56.3,
            "delta": 6.3,
            "matches": 80586,
            "confidence": "alta"
          }
        ],
        "weak": [
          {
            "name": "Graves",
            "slug": "graves",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp",
            "wr": 44,
            "delta": -6,
            "matches": 318813,
            "confidence": "alta"
          },
          {
            "name": "Rat King",
            "slug": "rat-king",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp",
            "wr": 45.1,
            "delta": -4.9,
            "matches": 409758,
            "confidence": "alta"
          },
          {
            "name": "Kelvin",
            "slug": "kelvin",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/kelvin_card.webp",
            "wr": 45.3,
            "delta": -4.7,
            "matches": 102065,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 59.5,
          "delta": 5.2,
          "expected": 54.3,
          "matches": 151696,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 56.3,
          "delta": 3.8,
          "expected": 52.6,
          "matches": 129599,
          "confidence": "alta",
          "name": "Victor",
          "slug": "victor",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/frank_card.webp"
        },
        {
          "wr": 57.2,
          "delta": 3.4,
          "expected": 53.8,
          "matches": 122845,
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
          "matches": 666068,
          "wins": 345615,
          "losses": 320453,
          "bans": 74276,
          "decided": 666068,
          "wr": 51.9,
          "adjWr": 51.9,
          "pickRate": 48.2,
          "banRate": 7.4,
          "presence": 55.6,
          "confidence": "alta"
        },
        "d30": {
          "matches": 3069471,
          "wins": 1563002,
          "losses": 1506469,
          "bans": 333313,
          "decided": 3069471,
          "wr": 50.9,
          "adjWr": 50.9,
          "pickRate": 44.3,
          "banRate": 6.5,
          "presence": 50.8,
          "confidence": "alta"
        },
        "d90": {
          "matches": 6970569,
          "wins": 3530412,
          "losses": 3440157,
          "bans": 620725,
          "decided": 6970569,
          "wr": 50.6,
          "adjWr": 50.6,
          "pickRate": 41.8,
          "banRate": 6.4,
          "presence": 48.2,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-09-13",
          "bucket": 1789257600,
          "matches": 167137,
          "wr": 50.9,
          "adjWr": 50.9,
          "pickRate": 45.7,
          "banRate": 5.8,
          "presence": 51.5,
          "partial": false
        },
        {
          "week": "2026-09-20",
          "bucket": 1789862400,
          "matches": 172341,
          "wr": 51.1,
          "adjWr": 51.1,
          "pickRate": 45.5,
          "banRate": 4.6,
          "presence": 50.1,
          "partial": false
        },
        {
          "week": "2026-09-27",
          "bucket": 1790467200,
          "matches": 282857,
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
          "matches": 348559,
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
          "matches": 435122,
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
          "matches": 536550,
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
          "matches": 650341,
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
          "matches": 782810,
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
          "matches": 764648,
          "wr": 50.1,
          "adjWr": 50.1,
          "pickRate": 42.7,
          "banRate": 6.5,
          "presence": 49.2,
          "partial": false
        },
        {
          "week": "2026-11-15",
          "bucket": 1794700800,
          "matches": 709524,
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
          "matches": 713918,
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
          "matches": 767641,
          "wr": 51.8,
          "adjWr": 51.8,
          "pickRate": 45.7,
          "banRate": 6.6,
          "presence": 52.3,
          "partial": false
        },
        {
          "week": "2026-12-06",
          "bucket": 1796515200,
          "matches": 666068,
          "wr": 51.9,
          "adjWr": 51.9,
          "pickRate": 48.2,
          "banRate": 7.4,
          "presence": 55.6,
          "partial": false
        }
      ],
      "movement": {
        "presenceDelta": 6,
        "wrDelta": 1.4,
        "presence": 55.6,
        "previousPresence": 49.6,
        "wr": 51.9,
        "matches": 666068,
        "weeks": 13,
        "previousWeeks": 4
      },
      "counters": {
        "strong": [
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 57,
            "delta": 7,
            "matches": 160346,
            "confidence": "alta"
          },
          {
            "name": "Sinclair",
            "slug": "sinclair",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/magician_card.webp",
            "wr": 56.4,
            "delta": 6.4,
            "matches": 151744,
            "confidence": "alta"
          },
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 55.9,
            "delta": 5.9,
            "matches": 191467,
            "confidence": "alta"
          }
        ],
        "weak": [
          {
            "name": "Graves",
            "slug": "graves",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp",
            "wr": 43.5,
            "delta": -6.5,
            "matches": 510320,
            "confidence": "alta"
          },
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 44.4,
            "delta": -5.6,
            "matches": 378811,
            "confidence": "alta"
          },
          {
            "name": "Seven",
            "slug": "seven",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp",
            "wr": 45.4,
            "delta": -4.6,
            "matches": 467236,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 57.7,
          "delta": 4.7,
          "expected": 53,
          "matches": 228606,
          "confidence": "alta",
          "name": "Seven",
          "slug": "seven",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp"
        },
        {
          "wr": 57.9,
          "delta": 4.6,
          "expected": 53.3,
          "matches": 208751,
          "confidence": "alta",
          "name": "Rat King",
          "slug": "rat-king",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp"
        },
        {
          "wr": 57.8,
          "delta": 4.3,
          "expected": 53.5,
          "matches": 233268,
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
          "matches": 403930,
          "wins": 212396,
          "losses": 191534,
          "bans": 32725,
          "decided": 403930,
          "wr": 52.6,
          "adjWr": 52.6,
          "pickRate": 29.2,
          "banRate": 3.3,
          "presence": 32.5,
          "confidence": "alta"
        },
        "d30": {
          "matches": 1890658,
          "wins": 978916,
          "losses": 911742,
          "bans": 140981,
          "decided": 1890658,
          "wr": 51.8,
          "adjWr": 51.8,
          "pickRate": 27.3,
          "banRate": 2.7,
          "presence": 30,
          "confidence": "alta"
        },
        "d90": {
          "matches": 4164997,
          "wins": 2159390,
          "losses": 2005607,
          "bans": 286684,
          "decided": 4164997,
          "wr": 51.8,
          "adjWr": 51.8,
          "pickRate": 25,
          "banRate": 2.9,
          "presence": 27.9,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-09-13",
          "bucket": 1789257600,
          "matches": 115694,
          "wr": 52.5,
          "adjWr": 52.5,
          "pickRate": 31.6,
          "banRate": 6.1,
          "presence": 37.7,
          "partial": false
        },
        {
          "week": "2026-09-20",
          "bucket": 1789862400,
          "matches": 118372,
          "wr": 52.3,
          "adjWr": 52.3,
          "pickRate": 31.3,
          "banRate": 5.6,
          "presence": 36.9,
          "partial": false
        },
        {
          "week": "2026-09-27",
          "bucket": 1790467200,
          "matches": 181886,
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
          "matches": 218389,
          "wr": 52.8,
          "adjWr": 52.7,
          "pickRate": 23.7,
          "banRate": 4.5,
          "presence": 28.2,
          "partial": false
        },
        {
          "week": "2026-10-11",
          "bucket": 1791676800,
          "matches": 265540,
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
          "matches": 316348,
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
          "matches": 352518,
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
          "matches": 404124,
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
          "matches": 450103,
          "wr": 51.5,
          "adjWr": 51.5,
          "pickRate": 25.1,
          "banRate": 2.6,
          "presence": 27.7,
          "partial": false
        },
        {
          "week": "2026-11-15",
          "bucket": 1794700800,
          "matches": 451399,
          "wr": 51,
          "adjWr": 51,
          "pickRate": 26.8,
          "banRate": 2.5,
          "presence": 29.3,
          "partial": false
        },
        {
          "week": "2026-11-22",
          "bucket": 1795305600,
          "matches": 440233,
          "wr": 51.4,
          "adjWr": 51.4,
          "pickRate": 26.4,
          "banRate": 2.5,
          "presence": 28.9,
          "partial": false
        },
        {
          "week": "2026-11-29",
          "bucket": 1795910400,
          "matches": 465636,
          "wr": 52.2,
          "adjWr": 52.2,
          "pickRate": 27.7,
          "banRate": 2.8,
          "presence": 30.5,
          "partial": false
        },
        {
          "week": "2026-12-06",
          "bucket": 1796515200,
          "matches": 403930,
          "wr": 52.6,
          "adjWr": 52.6,
          "pickRate": 29.2,
          "banRate": 3.3,
          "presence": 32.5,
          "partial": false
        }
      ],
      "movement": {
        "presenceDelta": 3.4,
        "wrDelta": 1.1,
        "presence": 32.5,
        "previousPresence": 29.1,
        "wr": 52.6,
        "matches": 403930,
        "weeks": 13,
        "previousWeeks": 4
      },
      "counters": {
        "strong": [
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 58,
            "delta": 8,
            "matches": 98865,
            "confidence": "alta"
          },
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 57.1,
            "delta": 7.1,
            "matches": 109976,
            "confidence": "alta"
          },
          {
            "name": "The Doorman",
            "slug": "the-doorman",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/doorman_card.webp",
            "wr": 56.6,
            "delta": 6.6,
            "matches": 118970,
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
            "matches": 285543,
            "confidence": "alta"
          },
          {
            "name": "Seven",
            "slug": "seven",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp",
            "wr": 45.5,
            "delta": -4.5,
            "matches": 289941,
            "confidence": "alta"
          },
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 45.8,
            "delta": -4.2,
            "matches": 338174,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 60,
          "delta": 6,
          "expected": 54.1,
          "matches": 34551,
          "confidence": "alta",
          "name": "Paige",
          "slug": "paige",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp"
        },
        {
          "wr": 59.4,
          "delta": 4.9,
          "expected": 54.6,
          "matches": 193455,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 58.4,
          "delta": 4.8,
          "expected": 53.6,
          "matches": 120985,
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
          "matches": 570141,
          "wins": 324457,
          "losses": 245684,
          "bans": 161400,
          "decided": 570141,
          "wr": 56.9,
          "adjWr": 56.9,
          "pickRate": 41.2,
          "banRate": 16.1,
          "presence": 57.3,
          "confidence": "alta"
        },
        "d30": {
          "matches": 2917305,
          "wins": 1666748,
          "losses": 1250557,
          "bans": 813033,
          "decided": 2917305,
          "wr": 57.1,
          "adjWr": 57.1,
          "pickRate": 42.1,
          "banRate": 15.9,
          "presence": 58,
          "confidence": "alta"
        },
        "d90": {
          "matches": 7235326,
          "wins": 4142776,
          "losses": 3092550,
          "bans": 1637728,
          "decided": 7235326,
          "wr": 57.3,
          "adjWr": 57.3,
          "pickRate": 43.4,
          "banRate": 16.8,
          "presence": 60.2,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-09-13",
          "bucket": 1789257600,
          "matches": 149619,
          "wr": 56.7,
          "adjWr": 56.7,
          "pickRate": 40.9,
          "banRate": 10.8,
          "presence": 51.7,
          "partial": false
        },
        {
          "week": "2026-09-20",
          "bucket": 1789862400,
          "matches": 159691,
          "wr": 57.1,
          "adjWr": 57.1,
          "pickRate": 42.2,
          "banRate": 13,
          "presence": 55.2,
          "partial": false
        },
        {
          "week": "2026-09-27",
          "bucket": 1790467200,
          "matches": 272988,
          "wr": 56.8,
          "adjWr": 56.7,
          "pickRate": 44.4,
          "banRate": 12.7,
          "presence": 57.1,
          "partial": false
        },
        {
          "week": "2026-10-04",
          "bucket": 1791072000,
          "matches": 409647,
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
          "matches": 535108,
          "wr": 57.8,
          "adjWr": 57.8,
          "pickRate": 43.5,
          "banRate": 15.7,
          "presence": 59.2,
          "partial": false
        },
        {
          "week": "2026-10-18",
          "bucket": 1792281600,
          "matches": 718941,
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
          "matches": 762464,
          "wr": 57.7,
          "adjWr": 57.7,
          "pickRate": 44.8,
          "banRate": 20.7,
          "presence": 65.5,
          "partial": false
        },
        {
          "week": "2026-11-01",
          "bucket": 1793491200,
          "matches": 774834,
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
          "matches": 778424,
          "wr": 57.1,
          "adjWr": 57.1,
          "pickRate": 43.4,
          "banRate": 16.9,
          "presence": 60.3,
          "partial": false
        },
        {
          "week": "2026-11-15",
          "bucket": 1794700800,
          "matches": 724853,
          "wr": 57.3,
          "adjWr": 57.3,
          "pickRate": 43,
          "banRate": 16.2,
          "presence": 59.2,
          "partial": false
        },
        {
          "week": "2026-11-22",
          "bucket": 1795305600,
          "matches": 714130,
          "wr": 57.4,
          "adjWr": 57.4,
          "pickRate": 42.7,
          "banRate": 15.3,
          "presence": 58,
          "partial": false
        },
        {
          "week": "2026-11-29",
          "bucket": 1795910400,
          "matches": 688963,
          "wr": 56.9,
          "adjWr": 56.9,
          "pickRate": 41,
          "banRate": 15.6,
          "presence": 56.6,
          "partial": false
        },
        {
          "week": "2026-12-06",
          "bucket": 1796515200,
          "matches": 570141,
          "wr": 56.9,
          "adjWr": 56.9,
          "pickRate": 41.2,
          "banRate": 16.1,
          "presence": 57.3,
          "partial": false
        }
      ],
      "movement": {
        "presenceDelta": -1.2,
        "wrDelta": -0.3,
        "presence": 57.3,
        "previousPresence": 58.5,
        "wr": 56.9,
        "matches": 570141,
        "weeks": 13,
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
            "matches": 142030,
            "confidence": "alta"
          },
          {
            "name": "Silver",
            "slug": "silver",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/werewolf_card.webp",
            "wr": 62.7,
            "delta": 12.7,
            "matches": 378164,
            "confidence": "alta"
          },
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 62.5,
            "delta": 12.5,
            "matches": 242879,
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
            "matches": 407266,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 63.9,
          "delta": 7.1,
          "expected": 56.8,
          "matches": 203085,
          "confidence": "alta",
          "name": "Paige",
          "slug": "paige",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp"
        },
        {
          "wr": 63.2,
          "delta": 6.6,
          "expected": 56.6,
          "matches": 355883,
          "confidence": "alta",
          "name": "Rat King",
          "slug": "rat-king",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp"
        },
        {
          "wr": 62.7,
          "delta": 6.4,
          "expected": 56.4,
          "matches": 242790,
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
          "matches": 267408,
          "wins": 127909,
          "losses": 139499,
          "bans": 15290,
          "decided": 267408,
          "wr": 47.8,
          "adjWr": 47.8,
          "pickRate": 19.3,
          "banRate": 1.5,
          "presence": 20.8,
          "confidence": "alta"
        },
        "d30": {
          "matches": 1338706,
          "wins": 643308,
          "losses": 695398,
          "bans": 73684,
          "decided": 1338706,
          "wr": 48.1,
          "adjWr": 48.1,
          "pickRate": 19.3,
          "banRate": 1.4,
          "presence": 20.7,
          "confidence": "alta"
        },
        "d90": {
          "matches": 3044549,
          "wins": 1455936,
          "losses": 1588613,
          "bans": 147251,
          "decided": 3044549,
          "wr": 47.8,
          "adjWr": 47.8,
          "pickRate": 18.2,
          "banRate": 1.5,
          "presence": 19.7,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-09-13",
          "bucket": 1789257600,
          "matches": 61898,
          "wr": 47.6,
          "adjWr": 47.6,
          "pickRate": 16.9,
          "banRate": 1.3,
          "presence": 18.2,
          "partial": false
        },
        {
          "week": "2026-09-20",
          "bucket": 1789862400,
          "matches": 63673,
          "wr": 48.1,
          "adjWr": 48.1,
          "pickRate": 16.8,
          "banRate": 1.1,
          "presence": 17.9,
          "partial": false
        },
        {
          "week": "2026-09-27",
          "bucket": 1790467200,
          "matches": 105800,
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
          "matches": 149528,
          "wr": 47,
          "adjWr": 47,
          "pickRate": 16.2,
          "banRate": 1.5,
          "presence": 17.7,
          "partial": false
        },
        {
          "week": "2026-10-11",
          "bucket": 1791676800,
          "matches": 187642,
          "wr": 47.6,
          "adjWr": 47.6,
          "pickRate": 15.3,
          "banRate": 1.7,
          "presence": 17,
          "partial": false
        },
        {
          "week": "2026-10-18",
          "bucket": 1792281600,
          "matches": 233632,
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
          "matches": 294450,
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
          "matches": 359198,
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
          "matches": 362740,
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
          "matches": 327099,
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
          "matches": 314457,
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
          "matches": 327219,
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
          "matches": 267408,
          "wr": 47.8,
          "adjWr": 47.8,
          "pickRate": 19.3,
          "banRate": 1.5,
          "presence": 20.8,
          "partial": false
        }
      ],
      "movement": {
        "presenceDelta": -0.1,
        "wrDelta": -0.3,
        "presence": 20.8,
        "previousPresence": 20.9,
        "wr": 47.8,
        "matches": 267408,
        "weeks": 13,
        "previousWeeks": 4
      },
      "counters": {
        "strong": [
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 54.1,
            "delta": 4.1,
            "matches": 122217,
            "confidence": "alta"
          },
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 53.2,
            "delta": 3.2,
            "matches": 60285,
            "confidence": "alta"
          },
          {
            "name": "Mina",
            "slug": "mina",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/vampirebat_card.webp",
            "wr": 53,
            "delta": 3,
            "matches": 212234,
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
            "matches": 225522,
            "confidence": "alta"
          },
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 41.6,
            "delta": -8.4,
            "matches": 135413,
            "confidence": "alta"
          },
          {
            "name": "Kelvin",
            "slug": "kelvin",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/kelvin_card.webp",
            "wr": 42.2,
            "delta": -7.8,
            "matches": 76824,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 56,
          "delta": 3.5,
          "expected": 52.6,
          "matches": 94102,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 53.7,
          "delta": 1.9,
          "expected": 51.9,
          "matches": 104754,
          "confidence": "alta",
          "name": "Rat King",
          "slug": "rat-king",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp"
        },
        {
          "wr": 52.3,
          "delta": 1.6,
          "expected": 50.7,
          "matches": 85049,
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
          "matches": 619386,
          "wins": 339105,
          "losses": 280281,
          "bans": 171815,
          "decided": 619386,
          "wr": 54.7,
          "adjWr": 54.7,
          "pickRate": 44.8,
          "banRate": 17.2,
          "presence": 62,
          "confidence": "alta"
        },
        "d30": {
          "matches": 3064526,
          "wins": 1666145,
          "losses": 1398381,
          "bans": 754109,
          "decided": 3064526,
          "wr": 54.4,
          "adjWr": 54.4,
          "pickRate": 44.2,
          "banRate": 14.7,
          "presence": 58.9,
          "confidence": "alta"
        },
        "d90": {
          "matches": 7519032,
          "wins": 4057447,
          "losses": 3461585,
          "bans": 1405339,
          "decided": 7519032,
          "wr": 54,
          "adjWr": 54,
          "pickRate": 45.1,
          "banRate": 14.4,
          "presence": 59.5,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-09-20",
          "bucket": 1789862400,
          "matches": 207724,
          "wr": 53.2,
          "adjWr": 53.2,
          "pickRate": 54.9,
          "banRate": 11.7,
          "presence": 66.6,
          "partial": false
        },
        {
          "week": "2026-09-27",
          "bucket": 1790467200,
          "matches": 309603,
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
          "matches": 454775,
          "wr": 55.3,
          "adjWr": 55.3,
          "pickRate": 49.3,
          "banRate": 11.9,
          "presence": 61.2,
          "partial": false
        },
        {
          "week": "2026-10-11",
          "bucket": 1791676800,
          "matches": 542896,
          "wr": 54.1,
          "adjWr": 54.1,
          "pickRate": 44.2,
          "banRate": 14.7,
          "presence": 58.9,
          "partial": false
        },
        {
          "week": "2026-10-18",
          "bucket": 1792281600,
          "matches": 675321,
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
          "matches": 738925,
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
          "matches": 795060,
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
          "matches": 795446,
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
          "matches": 737105,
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
          "matches": 727756,
          "wr": 54.4,
          "adjWr": 54.4,
          "pickRate": 43.6,
          "banRate": 13.3,
          "presence": 56.9,
          "partial": false
        },
        {
          "week": "2026-11-29",
          "bucket": 1795910400,
          "matches": 758818,
          "wr": 54.7,
          "adjWr": 54.7,
          "pickRate": 45.1,
          "banRate": 15.3,
          "presence": 60.4,
          "partial": false
        },
        {
          "week": "2026-12-06",
          "bucket": 1796515200,
          "matches": 619386,
          "wr": 54.7,
          "adjWr": 54.7,
          "pickRate": 44.8,
          "banRate": 17.2,
          "presence": 62,
          "partial": false
        },
        {
          "week": "2026-12-13",
          "bucket": 1797120000,
          "matches": 0,
          "wr": null,
          "adjWr": null,
          "pickRate": null,
          "banRate": 100,
          "presence": 100,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": 3.7,
        "wrDelta": 0.5,
        "presence": 62,
        "previousPresence": 58.3,
        "wr": 54.7,
        "matches": 619386,
        "weeks": 12,
        "previousWeeks": 4
      },
      "counters": {
        "strong": [
          {
            "name": "Shiv",
            "slug": "shiv",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/shiv_card.webp",
            "wr": 60.1,
            "delta": 10.1,
            "matches": 323144,
            "confidence": "alta"
          },
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 59.3,
            "delta": 9.3,
            "matches": 163561,
            "confidence": "alta"
          },
          {
            "name": "Sinclair",
            "slug": "sinclair",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/magician_card.webp",
            "wr": 59.1,
            "delta": 9.1,
            "matches": 152683,
            "confidence": "alta"
          }
        ],
        "weak": [
          {
            "name": "Graves",
            "slug": "graves",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp",
            "wr": 47.4,
            "delta": -2.6,
            "matches": 573931,
            "confidence": "alta"
          },
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 47.9,
            "delta": -2.1,
            "matches": 362612,
            "confidence": "alta"
          },
          {
            "name": "Rat King",
            "slug": "rat-king",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp",
            "wr": 48.8,
            "delta": -1.2,
            "matches": 482531,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 60.7,
          "delta": 6,
          "expected": 54.7,
          "matches": 141125,
          "confidence": "alta",
          "name": "Seven",
          "slug": "seven",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp"
        },
        {
          "wr": 59.5,
          "delta": 5.7,
          "expected": 53.8,
          "matches": 176460,
          "confidence": "alta",
          "name": "Lady Geist",
          "slug": "lady-geist",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/spectre_card.webp"
        },
        {
          "wr": 60.8,
          "delta": 5.6,
          "expected": 55.2,
          "matches": 230395,
          "confidence": "alta",
          "name": "Paige",
          "slug": "paige",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp"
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
          "matches": 285819,
          "wins": 134537,
          "losses": 151282,
          "bans": 26752,
          "decided": 285819,
          "wr": 47.1,
          "adjWr": 47.1,
          "pickRate": 20.7,
          "banRate": 2.7,
          "presence": 23.4,
          "confidence": "alta"
        },
        "d30": {
          "matches": 1591765,
          "wins": 764706,
          "losses": 827059,
          "bans": 124369,
          "decided": 1591765,
          "wr": 48,
          "adjWr": 48,
          "pickRate": 23,
          "banRate": 2.4,
          "presence": 25.4,
          "confidence": "alta"
        },
        "d90": {
          "matches": 3585042,
          "wins": 1710042,
          "losses": 1875000,
          "bans": 227395,
          "decided": 3585042,
          "wr": 47.7,
          "adjWr": 47.7,
          "pickRate": 21.5,
          "banRate": 2.3,
          "presence": 23.8,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-09-13",
          "bucket": 1789257600,
          "matches": 76450,
          "wr": 47.5,
          "adjWr": 47.5,
          "pickRate": 20.9,
          "banRate": 2.8,
          "presence": 23.7,
          "partial": false
        },
        {
          "week": "2026-09-20",
          "bucket": 1789862400,
          "matches": 87177,
          "wr": 47.4,
          "adjWr": 47.4,
          "pickRate": 23,
          "banRate": 2.9,
          "presence": 25.9,
          "partial": false
        },
        {
          "week": "2026-09-27",
          "bucket": 1790467200,
          "matches": 132625,
          "wr": 47.4,
          "adjWr": 47.4,
          "pickRate": 21.6,
          "banRate": 2.7,
          "presence": 24.3,
          "partial": false
        },
        {
          "week": "2026-10-04",
          "bucket": 1791072000,
          "matches": 199527,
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
          "matches": 247436,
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
          "matches": 271665,
          "wr": 46.2,
          "adjWr": 46.2,
          "pickRate": 17.6,
          "banRate": 2.5,
          "presence": 20.1,
          "partial": false
        },
        {
          "week": "2026-10-25",
          "bucket": 1792886400,
          "matches": 326564,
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
          "matches": 378523,
          "wr": 47.9,
          "adjWr": 47.9,
          "pickRate": 21.4,
          "banRate": 1.9,
          "presence": 23.3,
          "partial": false
        },
        {
          "week": "2026-11-08",
          "bucket": 1794096000,
          "matches": 402212,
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
          "matches": 408700,
          "wr": 48.7,
          "adjWr": 48.7,
          "pickRate": 24.3,
          "banRate": 2.2,
          "presence": 26.5,
          "partial": false
        },
        {
          "week": "2026-11-22",
          "bucket": 1795305600,
          "matches": 415784,
          "wr": 48.9,
          "adjWr": 48.9,
          "pickRate": 24.9,
          "banRate": 2.5,
          "presence": 27.4,
          "partial": false
        },
        {
          "week": "2026-11-29",
          "bucket": 1795910400,
          "matches": 363835,
          "wr": 47,
          "adjWr": 47,
          "pickRate": 21.6,
          "banRate": 2.5,
          "presence": 24.1,
          "partial": false
        },
        {
          "week": "2026-12-06",
          "bucket": 1796515200,
          "matches": 285819,
          "wr": 47.1,
          "adjWr": 47.1,
          "pickRate": 20.7,
          "banRate": 2.7,
          "presence": 23.4,
          "partial": false
        }
      ],
      "movement": {
        "presenceDelta": -2.2,
        "wrDelta": -1.1,
        "presence": 23.4,
        "previousPresence": 25.6,
        "wr": 47.1,
        "matches": 285819,
        "weeks": 13,
        "previousWeeks": 4
      },
      "counters": {
        "strong": [
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 53.2,
            "delta": 3.2,
            "matches": 169303,
            "confidence": "alta"
          },
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 53,
            "delta": 3,
            "matches": 60447,
            "confidence": "alta"
          },
          {
            "name": "Mina",
            "slug": "mina",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/vampirebat_card.webp",
            "wr": 52.8,
            "delta": 2.8,
            "matches": 262660,
            "confidence": "alta"
          }
        ],
        "weak": [
          {
            "name": "Graves",
            "slug": "graves",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp",
            "wr": 40.5,
            "delta": -9.5,
            "matches": 293803,
            "confidence": "alta"
          },
          {
            "name": "Rat King",
            "slug": "rat-king",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp",
            "wr": 41.6,
            "delta": -8.4,
            "matches": 278679,
            "confidence": "alta"
          },
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 41.9,
            "delta": -8.1,
            "matches": 141918,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 55.5,
          "delta": 3,
          "expected": 52.5,
          "matches": 88338,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 53.4,
          "delta": 1.9,
          "expected": 51.6,
          "matches": 110953,
          "confidence": "alta",
          "name": "Seven",
          "slug": "seven",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp"
        },
        {
          "wr": 53.2,
          "delta": 1.4,
          "expected": 51.8,
          "matches": 132203,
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
          "matches": 505338,
          "wins": 248963,
          "losses": 256375,
          "bans": 33659,
          "decided": 505338,
          "wr": 49.3,
          "adjWr": 49.3,
          "pickRate": 36.5,
          "banRate": 3.4,
          "presence": 39.9,
          "confidence": "alta"
        },
        "d30": {
          "matches": 2474337,
          "wins": 1209113,
          "losses": 1265224,
          "bans": 156467,
          "decided": 2474337,
          "wr": 48.9,
          "adjWr": 48.9,
          "pickRate": 35.7,
          "banRate": 3.1,
          "presence": 38.8,
          "confidence": "alta"
        },
        "d90": {
          "matches": 6217117,
          "wins": 3049058,
          "losses": 3168059,
          "bans": 333530,
          "decided": 6217117,
          "wr": 49,
          "adjWr": 49,
          "pickRate": 37.3,
          "banRate": 3.4,
          "presence": 40.7,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-09-13",
          "bucket": 1789257600,
          "matches": 169044,
          "wr": 49.5,
          "adjWr": 49.5,
          "pickRate": 46.2,
          "banRate": 4.9,
          "presence": 51.1,
          "partial": false
        },
        {
          "week": "2026-09-20",
          "bucket": 1789862400,
          "matches": 172379,
          "wr": 49.2,
          "adjWr": 49.2,
          "pickRate": 45.5,
          "banRate": 4.9,
          "presence": 50.4,
          "partial": false
        },
        {
          "week": "2026-09-27",
          "bucket": 1790467200,
          "matches": 268685,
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
          "matches": 368597,
          "wr": 49.4,
          "adjWr": 49.4,
          "pickRate": 39.9,
          "banRate": 4.5,
          "presence": 44.4,
          "partial": false
        },
        {
          "week": "2026-10-11",
          "bucket": 1791676800,
          "matches": 457646,
          "wr": 49.3,
          "adjWr": 49.3,
          "pickRate": 37.2,
          "banRate": 4.5,
          "presence": 41.7,
          "partial": false
        },
        {
          "week": "2026-10-18",
          "bucket": 1792281600,
          "matches": 546127,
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
          "matches": 627306,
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
          "matches": 687968,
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
          "matches": 653338,
          "wr": 48.6,
          "adjWr": 48.6,
          "pickRate": 36.4,
          "banRate": 3.2,
          "presence": 39.6,
          "partial": false
        },
        {
          "week": "2026-11-15",
          "bucket": 1794700800,
          "matches": 587706,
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
          "matches": 585211,
          "wr": 48.7,
          "adjWr": 48.7,
          "pickRate": 35,
          "banRate": 2.8,
          "presence": 37.8,
          "partial": false
        },
        {
          "week": "2026-11-29",
          "bucket": 1795910400,
          "matches": 615752,
          "wr": 49.2,
          "adjWr": 49.2,
          "pickRate": 36.6,
          "banRate": 3.1,
          "presence": 39.7,
          "partial": false
        },
        {
          "week": "2026-12-06",
          "bucket": 1796515200,
          "matches": 505338,
          "wr": 49.3,
          "adjWr": 49.3,
          "pickRate": 36.5,
          "banRate": 3.4,
          "presence": 39.9,
          "partial": false
        }
      ],
      "movement": {
        "presenceDelta": 1.1,
        "wrDelta": 0.6,
        "presence": 39.9,
        "previousPresence": 38.8,
        "wr": 49.3,
        "matches": 505338,
        "weeks": 13,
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
            "matches": 183308,
            "confidence": "alta"
          },
          {
            "name": "Sinclair",
            "slug": "sinclair",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/magician_card.webp",
            "wr": 54.2,
            "delta": 4.2,
            "matches": 134399,
            "confidence": "alta"
          },
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 54,
            "delta": 4,
            "matches": 145179,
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
            "matches": 461953,
            "confidence": "alta"
          },
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 43,
            "delta": -7,
            "matches": 377546,
            "confidence": "alta"
          },
          {
            "name": "Rat King",
            "slug": "rat-king",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp",
            "wr": 43.8,
            "delta": -6.2,
            "matches": 453847,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 56.3,
          "delta": 3.1,
          "expected": 53.2,
          "matches": 243991,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 55.6,
          "delta": 3,
          "expected": 52.7,
          "matches": 147400,
          "confidence": "alta",
          "name": "Paige",
          "slug": "paige",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp"
        },
        {
          "wr": 55,
          "delta": 2.5,
          "expected": 52.5,
          "matches": 270476,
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
          "matches": 270955,
          "wins": 138207,
          "losses": 132748,
          "bans": 8871,
          "decided": 270955,
          "wr": 51,
          "adjWr": 51,
          "pickRate": 19.6,
          "banRate": 0.9,
          "presence": 20.5,
          "confidence": "alta"
        },
        "d30": {
          "matches": 1485471,
          "wins": 764454,
          "losses": 721017,
          "bans": 45808,
          "decided": 1485471,
          "wr": 51.5,
          "adjWr": 51.5,
          "pickRate": 21.4,
          "banRate": 0.9,
          "presence": 22.3,
          "confidence": "alta"
        },
        "d90": {
          "matches": 3573733,
          "wins": 1863826,
          "losses": 1709907,
          "bans": 90133,
          "decided": 3573733,
          "wr": 52.2,
          "adjWr": 52.2,
          "pickRate": 21.4,
          "banRate": 0.9,
          "presence": 22.3,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-09-13",
          "bucket": 1789257600,
          "matches": 105050,
          "wr": 53.3,
          "adjWr": 53.3,
          "pickRate": 28.7,
          "banRate": 1.6,
          "presence": 30.3,
          "partial": false
        },
        {
          "week": "2026-09-20",
          "bucket": 1789862400,
          "matches": 107716,
          "wr": 52.6,
          "adjWr": 52.6,
          "pickRate": 28.5,
          "banRate": 1.7,
          "presence": 30.2,
          "partial": false
        },
        {
          "week": "2026-09-27",
          "bucket": 1790467200,
          "matches": 168908,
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
          "matches": 205914,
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
          "matches": 248129,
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
          "matches": 285540,
          "wr": 52.5,
          "adjWr": 52.5,
          "pickRate": 18.5,
          "banRate": 1.1,
          "presence": 19.6,
          "partial": false
        },
        {
          "week": "2026-10-25",
          "bucket": 1792886400,
          "matches": 312700,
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
          "matches": 376623,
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
          "matches": 413391,
          "wr": 52.2,
          "adjWr": 52.2,
          "pickRate": 23.1,
          "banRate": 0.9,
          "presence": 24,
          "partial": false
        },
        {
          "week": "2026-11-15",
          "bucket": 1794700800,
          "matches": 385874,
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
          "matches": 365980,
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
          "matches": 344469,
          "wr": 50.9,
          "adjWr": 50.9,
          "pickRate": 20.5,
          "banRate": 0.9,
          "presence": 21.4,
          "partial": false
        },
        {
          "week": "2026-12-06",
          "bucket": 1796515200,
          "matches": 270955,
          "wr": 51,
          "adjWr": 51,
          "pickRate": 19.6,
          "banRate": 0.9,
          "presence": 20.5,
          "partial": false
        }
      ],
      "movement": {
        "presenceDelta": -2.5,
        "wrDelta": -0.6,
        "presence": 20.5,
        "previousPresence": 23,
        "wr": 51,
        "matches": 270955,
        "weeks": 13,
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
            "matches": 102612,
            "confidence": "alta"
          },
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 57.5,
            "delta": 7.5,
            "matches": 83504,
            "confidence": "alta"
          },
          {
            "name": "Sinclair",
            "slug": "sinclair",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/magician_card.webp",
            "wr": 57.2,
            "delta": 7.2,
            "matches": 78045,
            "confidence": "alta"
          }
        ],
        "weak": [
          {
            "name": "Graves",
            "slug": "graves",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp",
            "wr": 45.1,
            "delta": -4.9,
            "matches": 236054,
            "confidence": "alta"
          },
          {
            "name": "Seven",
            "slug": "seven",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp",
            "wr": 46.5,
            "delta": -3.5,
            "matches": 232838,
            "confidence": "alta"
          },
          {
            "name": "Rat King",
            "slug": "rat-king",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp",
            "wr": 46.5,
            "delta": -3.5,
            "matches": 251323,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 59.2,
          "delta": 5,
          "expected": 54.3,
          "matches": 33756,
          "confidence": "alta",
          "name": "Paige",
          "slug": "paige",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp"
        },
        {
          "wr": 59.8,
          "delta": 5,
          "expected": 54.8,
          "matches": 147024,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 58,
          "delta": 4.8,
          "expected": 53.2,
          "matches": 20996,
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
          "matches": 137237,
          "wins": 67486,
          "losses": 69751,
          "bans": 62242,
          "decided": 137237,
          "wr": 49.2,
          "adjWr": 49.2,
          "pickRate": 9.9,
          "banRate": 6.2,
          "presence": 16.1,
          "confidence": "alta"
        },
        "d30": {
          "matches": 1057550,
          "wins": 569022,
          "losses": 488528,
          "bans": 342019,
          "decided": 1057550,
          "wr": 53.8,
          "adjWr": 53.8,
          "pickRate": 15.3,
          "banRate": 6.7,
          "presence": 22,
          "confidence": "alta"
        },
        "d90": {
          "matches": 2481475,
          "wins": 1344343,
          "losses": 1137132,
          "bans": 557360,
          "decided": 2481475,
          "wr": 54.2,
          "adjWr": 54.2,
          "pickRate": 14.9,
          "banRate": 5.7,
          "presence": 20.6,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-09-13",
          "bucket": 1789257600,
          "matches": 70454,
          "wr": 53.7,
          "adjWr": 53.7,
          "pickRate": 19.2,
          "banRate": 4.8,
          "presence": 24,
          "partial": false
        },
        {
          "week": "2026-09-20",
          "bucket": 1789862400,
          "matches": 72580,
          "wr": 54.4,
          "adjWr": 54.4,
          "pickRate": 19.2,
          "banRate": 5.1,
          "presence": 24.3,
          "partial": false
        },
        {
          "week": "2026-09-27",
          "bucket": 1790467200,
          "matches": 107990,
          "wr": 53.9,
          "adjWr": 53.9,
          "pickRate": 17.6,
          "banRate": 5,
          "presence": 22.6,
          "partial": false
        },
        {
          "week": "2026-10-04",
          "bucket": 1791072000,
          "matches": 132636,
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
          "matches": 163214,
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
          "matches": 193668,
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
          "matches": 220315,
          "wr": 53.8,
          "adjWr": 53.8,
          "pickRate": 13,
          "banRate": 4.7,
          "presence": 17.7,
          "partial": false
        },
        {
          "week": "2026-11-01",
          "bucket": 1793491200,
          "matches": 265320,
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
          "matches": 298448,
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
          "matches": 305675,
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
          "matches": 309546,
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
          "matches": 215638,
          "wr": 50.1,
          "adjWr": 50.1,
          "pickRate": 12.8,
          "banRate": 7.5,
          "presence": 20.3,
          "partial": false
        },
        {
          "week": "2026-12-06",
          "bucket": 1796515200,
          "matches": 137237,
          "wr": 49.2,
          "adjWr": 49.2,
          "pickRate": 9.9,
          "banRate": 6.2,
          "presence": 16.1,
          "partial": false
        }
      ],
      "movement": {
        "presenceDelta": -6.8,
        "wrDelta": -5.2,
        "presence": 16.1,
        "previousPresence": 23,
        "wr": 49.2,
        "matches": 137237,
        "weeks": 13,
        "previousWeeks": 4
      },
      "counters": {
        "strong": [
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 60.2,
            "delta": 10.2,
            "matches": 93299,
            "confidence": "alta"
          },
          {
            "name": "Mina",
            "slug": "mina",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/vampirebat_card.webp",
            "wr": 60,
            "delta": 10,
            "matches": 147221,
            "confidence": "alta"
          },
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 59.7,
            "delta": 9.7,
            "matches": 53774,
            "confidence": "alta"
          }
        ],
        "weak": [
          {
            "name": "Graves",
            "slug": "graves",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp",
            "wr": 46.9,
            "delta": -3.1,
            "matches": 168927,
            "confidence": "alta"
          },
          {
            "name": "Seven",
            "slug": "seven",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp",
            "wr": 48,
            "delta": -2,
            "matches": 142918,
            "confidence": "alta"
          },
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 48,
            "delta": -2,
            "matches": 139423,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 61.8,
          "delta": 6,
          "expected": 55.8,
          "matches": 103458,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 61,
          "delta": 5.8,
          "expected": 55.3,
          "matches": 22656,
          "confidence": "alta",
          "name": "Paige",
          "slug": "paige",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp"
        },
        {
          "wr": 59.7,
          "delta": 5.7,
          "expected": 54,
          "matches": 24225,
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
          "matches": 357977,
          "wins": 187939,
          "losses": 170038,
          "bans": 81701,
          "decided": 357977,
          "wr": 52.5,
          "adjWr": 52.5,
          "pickRate": 25.9,
          "banRate": 8.2,
          "presence": 34.1,
          "confidence": "alta"
        },
        "d30": {
          "matches": 2413173,
          "wins": 1321846,
          "losses": 1091327,
          "bans": 473897,
          "decided": 2413173,
          "wr": 54.8,
          "adjWr": 54.8,
          "pickRate": 34.8,
          "banRate": 9.2,
          "presence": 44,
          "confidence": "alta"
        },
        "d90": {
          "matches": 4965670,
          "wins": 2660482,
          "losses": 2305188,
          "bans": 608775,
          "decided": 4965670,
          "wr": 53.6,
          "adjWr": 53.6,
          "pickRate": 29.8,
          "banRate": 6.2,
          "presence": 36,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-09-13",
          "bucket": 1789257600,
          "matches": 105060,
          "wr": 51.3,
          "adjWr": 51.3,
          "pickRate": 28.7,
          "banRate": 2.1,
          "presence": 30.8,
          "partial": false
        },
        {
          "week": "2026-09-20",
          "bucket": 1789862400,
          "matches": 121015,
          "wr": 53.1,
          "adjWr": 53.1,
          "pickRate": 32,
          "banRate": 2.1,
          "presence": 34.1,
          "partial": false
        },
        {
          "week": "2026-09-27",
          "bucket": 1790467200,
          "matches": 188048,
          "wr": 51.9,
          "adjWr": 51.9,
          "pickRate": 30.6,
          "banRate": 2.7,
          "presence": 33.3,
          "partial": false
        },
        {
          "week": "2026-10-04",
          "bucket": 1791072000,
          "matches": 222202,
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
          "matches": 279068,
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
          "matches": 343028,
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
          "matches": 404662,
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
          "matches": 462892,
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
          "matches": 657353,
          "wr": 55.9,
          "adjWr": 55.9,
          "pickRate": 36.7,
          "banRate": 3.7,
          "presence": 40.4,
          "partial": false
        },
        {
          "week": "2026-11-15",
          "bucket": 1794700800,
          "matches": 718136,
          "wr": 56.5,
          "adjWr": 56.5,
          "pickRate": 42.6,
          "banRate": 8.1,
          "presence": 50.7,
          "partial": false
        },
        {
          "week": "2026-11-22",
          "bucket": 1795305600,
          "matches": 655165,
          "wr": 55.4,
          "adjWr": 55.4,
          "pickRate": 39.2,
          "banRate": 11.8,
          "presence": 51,
          "partial": false
        },
        {
          "week": "2026-11-29",
          "bucket": 1795910400,
          "matches": 465737,
          "wr": 52.3,
          "adjWr": 52.3,
          "pickRate": 27.7,
          "banRate": 9.9,
          "presence": 37.6,
          "partial": false
        },
        {
          "week": "2026-12-06",
          "bucket": 1796515200,
          "matches": 357977,
          "wr": 52.5,
          "adjWr": 52.5,
          "pickRate": 25.9,
          "banRate": 8.2,
          "presence": 34.1,
          "partial": false
        }
      ],
      "movement": {
        "presenceDelta": -10.8,
        "wrDelta": -2.5,
        "presence": 34.1,
        "previousPresence": 44.9,
        "wr": 52.5,
        "matches": 357977,
        "weeks": 13,
        "previousWeeks": 4
      },
      "counters": {
        "strong": [
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 59.7,
            "delta": 9.7,
            "matches": 136225,
            "confidence": "alta"
          },
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 59.6,
            "delta": 9.6,
            "matches": 113372,
            "confidence": "alta"
          },
          {
            "name": "Mina",
            "slug": "mina",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/vampirebat_card.webp",
            "wr": 58.7,
            "delta": 8.7,
            "matches": 338314,
            "confidence": "alta"
          }
        ],
        "weak": [
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 47,
            "delta": -3,
            "matches": 274875,
            "confidence": "alta"
          },
          {
            "name": "Graves",
            "slug": "graves",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp",
            "wr": 47.2,
            "delta": -2.8,
            "matches": 330196,
            "confidence": "alta"
          },
          {
            "name": "Baba",
            "slug": "baba",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/baba_card.webp",
            "wr": 48.1,
            "delta": -1.9,
            "matches": 110860,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 59.5,
          "delta": 5.7,
          "expected": 53.8,
          "matches": 176460,
          "confidence": "alta",
          "name": "Haze",
          "slug": "haze",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/haze_card.webp"
        },
        {
          "wr": 59.9,
          "delta": 5.1,
          "expected": 54.8,
          "matches": 121163,
          "confidence": "alta",
          "name": "Rat King",
          "slug": "rat-king",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp"
        },
        {
          "wr": 60.5,
          "delta": 5,
          "expected": 55.5,
          "matches": 234098,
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
          "matches": 536373,
          "wins": 279651,
          "losses": 256722,
          "bans": 59693,
          "decided": 536373,
          "wr": 52.1,
          "adjWr": 52.1,
          "pickRate": 38.8,
          "banRate": 6,
          "presence": 44.8,
          "confidence": "alta"
        },
        "d30": {
          "matches": 2446899,
          "wins": 1264788,
          "losses": 1182111,
          "bans": 275638,
          "decided": 2446899,
          "wr": 51.7,
          "adjWr": 51.7,
          "pickRate": 35.3,
          "banRate": 5.4,
          "presence": 40.7,
          "confidence": "alta"
        },
        "d90": {
          "matches": 5675660,
          "wins": 2910557,
          "losses": 2765103,
          "bans": 583138,
          "decided": 5675660,
          "wr": 51.3,
          "adjWr": 51.3,
          "pickRate": 34,
          "banRate": 6,
          "presence": 40,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-09-13",
          "bucket": 1789257600,
          "matches": 161540,
          "wr": 51.5,
          "adjWr": 51.5,
          "pickRate": 44.1,
          "banRate": 8.6,
          "presence": 52.7,
          "partial": false
        },
        {
          "week": "2026-09-20",
          "bucket": 1789862400,
          "matches": 174772,
          "wr": 50.9,
          "adjWr": 50.9,
          "pickRate": 46.2,
          "banRate": 8.5,
          "presence": 54.7,
          "partial": false
        },
        {
          "week": "2026-09-27",
          "bucket": 1790467200,
          "matches": 272545,
          "wr": 50.7,
          "adjWr": 50.7,
          "pickRate": 44.3,
          "banRate": 7.7,
          "presence": 52,
          "partial": false
        },
        {
          "week": "2026-10-04",
          "bucket": 1791072000,
          "matches": 328641,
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
          "matches": 380398,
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
          "matches": 453789,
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
          "matches": 504835,
          "wr": 50.4,
          "adjWr": 50.4,
          "pickRate": 29.7,
          "banRate": 7.2,
          "presence": 36.9,
          "partial": false
        },
        {
          "week": "2026-11-01",
          "bucket": 1793491200,
          "matches": 552715,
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
          "matches": 588560,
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
          "matches": 561020,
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
          "matches": 564880,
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
          "matches": 620114,
          "wr": 51.9,
          "adjWr": 51.9,
          "pickRate": 36.9,
          "banRate": 5.4,
          "presence": 42.3,
          "partial": false
        },
        {
          "week": "2026-12-06",
          "bucket": 1796515200,
          "matches": 536373,
          "wr": 52.1,
          "adjWr": 52.1,
          "pickRate": 38.8,
          "banRate": 6,
          "presence": 44.8,
          "partial": false
        }
      ],
      "movement": {
        "presenceDelta": 5.3,
        "wrDelta": 0.6,
        "presence": 44.8,
        "previousPresence": 39.5,
        "wr": 52.1,
        "matches": 536373,
        "weeks": 13,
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
            "matches": 115976,
            "confidence": "alta"
          },
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 56.4,
            "delta": 6.4,
            "matches": 216763,
            "confidence": "alta"
          },
          {
            "name": "Sinclair",
            "slug": "sinclair",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/magician_card.webp",
            "wr": 56.1,
            "delta": 6.1,
            "matches": 126633,
            "confidence": "alta"
          }
        ],
        "weak": [
          {
            "name": "Graves",
            "slug": "graves",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp",
            "wr": 44.4,
            "delta": -5.6,
            "matches": 423446,
            "confidence": "alta"
          },
          {
            "name": "Rat King",
            "slug": "rat-king",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp",
            "wr": 44.8,
            "delta": -5.2,
            "matches": 375552,
            "confidence": "alta"
          },
          {
            "name": "Seven",
            "slug": "seven",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp",
            "wr": 45.6,
            "delta": -4.4,
            "matches": 324040,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 59.2,
          "delta": 4.9,
          "expected": 54.3,
          "matches": 170845,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 57.2,
          "delta": 3.9,
          "expected": 53.4,
          "matches": 170072,
          "confidence": "alta",
          "name": "Seven",
          "slug": "seven",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp"
        },
        {
          "wr": 57.2,
          "delta": 3.4,
          "expected": 53.8,
          "matches": 143904,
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
          "matches": 227296,
          "wins": 115709,
          "losses": 111587,
          "bans": 81492,
          "decided": 227296,
          "wr": 50.9,
          "adjWr": 50.9,
          "pickRate": 16.4,
          "banRate": 8.1,
          "presence": 24.5,
          "confidence": "alta"
        },
        "d30": {
          "matches": 1108480,
          "wins": 561587,
          "losses": 546893,
          "bans": 342525,
          "decided": 1108480,
          "wr": 50.7,
          "adjWr": 50.7,
          "pickRate": 16,
          "banRate": 6.7,
          "presence": 22.7,
          "confidence": "alta"
        },
        "d90": {
          "matches": 2444502,
          "wins": 1218302,
          "losses": 1226200,
          "bans": 633914,
          "decided": 2444502,
          "wr": 49.8,
          "adjWr": 49.8,
          "pickRate": 14.7,
          "banRate": 6.5,
          "presence": 21.2,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-09-13",
          "bucket": 1789257600,
          "matches": 61910,
          "wr": 49.4,
          "adjWr": 49.4,
          "pickRate": 16.9,
          "banRate": 9,
          "presence": 25.9,
          "partial": false
        },
        {
          "week": "2026-09-20",
          "bucket": 1789862400,
          "matches": 62573,
          "wr": 49,
          "adjWr": 49,
          "pickRate": 16.5,
          "banRate": 9.2,
          "presence": 25.7,
          "partial": false
        },
        {
          "week": "2026-09-27",
          "bucket": 1790467200,
          "matches": 95382,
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
          "matches": 116959,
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
          "matches": 154389,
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
          "matches": 184330,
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
          "matches": 209748,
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
          "matches": 266325,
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
          "matches": 275497,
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
          "matches": 260687,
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
          "matches": 264325,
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
          "matches": 275766,
          "wr": 51.1,
          "adjWr": 51.1,
          "pickRate": 16.4,
          "banRate": 7,
          "presence": 23.4,
          "partial": false
        },
        {
          "week": "2026-12-06",
          "bucket": 1796515200,
          "matches": 227296,
          "wr": 50.9,
          "adjWr": 50.9,
          "pickRate": 16.4,
          "banRate": 8.1,
          "presence": 24.5,
          "partial": false
        }
      ],
      "movement": {
        "presenceDelta": 2.5,
        "wrDelta": 0.3,
        "presence": 24.5,
        "previousPresence": 22,
        "wr": 50.9,
        "matches": 227296,
        "weeks": 13,
        "previousWeeks": 4
      },
      "counters": {
        "strong": [
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 56.6,
            "delta": 6.6,
            "matches": 57812,
            "confidence": "alta"
          },
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 56.3,
            "delta": 6.3,
            "matches": 56431,
            "confidence": "alta"
          },
          {
            "name": "Sinclair",
            "slug": "sinclair",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/magician_card.webp",
            "wr": 56,
            "delta": 6,
            "matches": 46599,
            "confidence": "alta"
          }
        ],
        "weak": [
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 42.7,
            "delta": -7.3,
            "matches": 175735,
            "confidence": "alta"
          },
          {
            "name": "Rat King",
            "slug": "rat-king",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp",
            "wr": 42.9,
            "delta": -7.1,
            "matches": 196592,
            "confidence": "alta"
          },
          {
            "name": "Seven",
            "slug": "seven",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp",
            "wr": 43,
            "delta": -7,
            "matches": 166666,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 59.1,
          "delta": 5.6,
          "expected": 53.6,
          "matches": 7670,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 57.1,
          "delta": 4.1,
          "expected": 53.1,
          "matches": 40611,
          "confidence": "alta",
          "name": "Paige",
          "slug": "paige",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp"
        },
        {
          "wr": 54.3,
          "delta": 3.5,
          "expected": 50.8,
          "matches": 31401,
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
          "matches": 488488,
          "wins": 217886,
          "losses": 270602,
          "bans": 22278,
          "decided": 488488,
          "wr": 44.6,
          "adjWr": 44.6,
          "pickRate": 35.3,
          "banRate": 2.2,
          "presence": 37.5,
          "confidence": "alta"
        },
        "d30": {
          "matches": 2555227,
          "wins": 1141368,
          "losses": 1413859,
          "bans": 116587,
          "decided": 2555227,
          "wr": 44.7,
          "adjWr": 44.7,
          "pickRate": 36.9,
          "banRate": 2.3,
          "presence": 39.2,
          "confidence": "alta"
        },
        "d90": {
          "matches": 6424772,
          "wins": 2893207,
          "losses": 3531565,
          "bans": 270774,
          "decided": 6424772,
          "wr": 45,
          "adjWr": 45,
          "pickRate": 38.5,
          "banRate": 2.8,
          "presence": 41.3,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-09-13",
          "bucket": 1789257600,
          "matches": 146904,
          "wr": 45.2,
          "adjWr": 45.2,
          "pickRate": 40.1,
          "banRate": 3.1,
          "presence": 43.2,
          "partial": false
        },
        {
          "week": "2026-09-20",
          "bucket": 1789862400,
          "matches": 150117,
          "wr": 45.8,
          "adjWr": 45.8,
          "pickRate": 39.7,
          "banRate": 2.8,
          "presence": 42.5,
          "partial": false
        },
        {
          "week": "2026-09-27",
          "bucket": 1790467200,
          "matches": 267962,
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
          "matches": 405462,
          "wr": 46.9,
          "adjWr": 46.9,
          "pickRate": 43.9,
          "banRate": 3.5,
          "presence": 47.4,
          "partial": false
        },
        {
          "week": "2026-10-11",
          "bucket": 1791676800,
          "matches": 511898,
          "wr": 46.2,
          "adjWr": 46.2,
          "pickRate": 41.6,
          "banRate": 4.2,
          "presence": 45.8,
          "partial": false
        },
        {
          "week": "2026-10-18",
          "bucket": 1792281600,
          "matches": 617949,
          "wr": 44.5,
          "adjWr": 44.5,
          "pickRate": 39.9,
          "banRate": 4.1,
          "presence": 44,
          "partial": false
        },
        {
          "week": "2026-10-25",
          "bucket": 1792886400,
          "matches": 638328,
          "wr": 44.8,
          "adjWr": 44.8,
          "pickRate": 37.5,
          "banRate": 3.7,
          "presence": 41.2,
          "partial": false
        },
        {
          "week": "2026-11-01",
          "bucket": 1793491200,
          "matches": 669442,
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
          "matches": 682475,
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
          "matches": 642263,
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
          "matches": 615941,
          "wr": 44.9,
          "adjWr": 44.9,
          "pickRate": 36.9,
          "banRate": 2.2,
          "presence": 39.1,
          "partial": false
        },
        {
          "week": "2026-11-29",
          "bucket": 1795910400,
          "matches": 612150,
          "wr": 44.4,
          "adjWr": 44.4,
          "pickRate": 36.4,
          "banRate": 2.2,
          "presence": 38.6,
          "partial": false
        },
        {
          "week": "2026-12-06",
          "bucket": 1796515200,
          "matches": 488488,
          "wr": 44.6,
          "adjWr": 44.6,
          "pickRate": 35.3,
          "banRate": 2.2,
          "presence": 37.5,
          "partial": false
        }
      ],
      "movement": {
        "presenceDelta": -2.2,
        "wrDelta": -0.1,
        "presence": 37.5,
        "previousPresence": 39.7,
        "wr": 44.6,
        "matches": 488488,
        "weeks": 13,
        "previousWeeks": 4
      },
      "counters": {
        "strong": [
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 51.4,
            "delta": 1.4,
            "matches": 138636,
            "confidence": "alta"
          },
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 51.1,
            "delta": 1.1,
            "matches": 256722,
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
            "matches": 536665,
            "confidence": "alta"
          },
          {
            "name": "Rat King",
            "slug": "rat-king",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp",
            "wr": 38.2,
            "delta": -11.8,
            "matches": 430341,
            "confidence": "alta"
          },
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 38.5,
            "delta": -11.5,
            "matches": 292336,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 52.8,
          "delta": 1.6,
          "expected": 51.2,
          "matches": 212690,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 51.4,
          "delta": 0.8,
          "expected": 50.7,
          "matches": 215660,
          "confidence": "alta",
          "name": "Paige",
          "slug": "paige",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp"
        },
        {
          "wr": 50.1,
          "delta": 0.7,
          "expected": 49.4,
          "matches": 67875,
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
          "matches": 182386,
          "wins": 81871,
          "losses": 100515,
          "bans": 8259,
          "decided": 182386,
          "wr": 44.9,
          "adjWr": 44.9,
          "pickRate": 13.2,
          "banRate": 0.8,
          "presence": 14,
          "confidence": "alta"
        },
        "d30": {
          "matches": 851160,
          "wins": 373890,
          "losses": 477270,
          "bans": 39623,
          "decided": 851160,
          "wr": 43.9,
          "adjWr": 43.9,
          "pickRate": 12.3,
          "banRate": 0.8,
          "presence": 13.1,
          "confidence": "alta"
        },
        "d90": {
          "matches": 2072192,
          "wins": 914094,
          "losses": 1158098,
          "bans": 94438,
          "decided": 2072192,
          "wr": 44.1,
          "adjWr": 44.1,
          "pickRate": 12.4,
          "banRate": 1,
          "presence": 13.4,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-09-13",
          "bucket": 1789257600,
          "matches": 58532,
          "wr": 43.9,
          "adjWr": 43.9,
          "pickRate": 16,
          "banRate": 1.8,
          "presence": 17.8,
          "partial": false
        },
        {
          "week": "2026-09-20",
          "bucket": 1789862400,
          "matches": 61115,
          "wr": 44.2,
          "adjWr": 44.2,
          "pickRate": 16.1,
          "banRate": 2.2,
          "presence": 18.3,
          "partial": false
        },
        {
          "week": "2026-09-27",
          "bucket": 1790467200,
          "matches": 95382,
          "wr": 44.6,
          "adjWr": 44.6,
          "pickRate": 15.5,
          "banRate": 2.1,
          "presence": 17.6,
          "partial": false
        },
        {
          "week": "2026-10-04",
          "bucket": 1791072000,
          "matches": 123424,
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
          "matches": 137408,
          "wr": 44.8,
          "adjWr": 44.8,
          "pickRate": 11.2,
          "banRate": 1.6,
          "presence": 12.8,
          "partial": false
        },
        {
          "week": "2026-10-18",
          "bucket": 1792281600,
          "matches": 160115,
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
          "matches": 190666,
          "wr": 44.2,
          "adjWr": 44.2,
          "pickRate": 11.2,
          "banRate": 1.2,
          "presence": 12.4,
          "partial": false
        },
        {
          "week": "2026-11-01",
          "bucket": 1793491200,
          "matches": 247519,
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
          "matches": 213570,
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
          "matches": 191563,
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
          "matches": 202639,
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
          "matches": 217559,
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
          "matches": 182386,
          "wr": 44.9,
          "adjWr": 44.9,
          "pickRate": 13.2,
          "banRate": 0.8,
          "presence": 14,
          "partial": false
        }
      ],
      "movement": {
        "presenceDelta": 1.1,
        "wrDelta": 1.4,
        "presence": 14,
        "previousPresence": 12.9,
        "wr": 44.9,
        "matches": 182386,
        "weeks": 13,
        "previousWeeks": 4
      },
      "counters": {
        "strong": [],
        "weak": [
          {
            "name": "Graves",
            "slug": "graves",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp",
            "wr": 36.6,
            "delta": -13.4,
            "matches": 142030,
            "confidence": "alta"
          },
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 37.8,
            "delta": -12.2,
            "matches": 122314,
            "confidence": "alta"
          },
          {
            "name": "Rat King",
            "slug": "rat-king",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp",
            "wr": 38.3,
            "delta": -11.7,
            "matches": 139052,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 51.7,
          "delta": 1.5,
          "expected": 50.2,
          "matches": 49749,
          "confidence": "alta",
          "name": "Paige",
          "slug": "paige",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp"
        },
        {
          "wr": 52,
          "delta": 1.3,
          "expected": 50.7,
          "matches": 81810,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 50.2,
          "delta": 0.2,
          "expected": 50,
          "matches": 94497,
          "confidence": "alta",
          "name": "Rat King",
          "slug": "rat-king",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp"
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
          "matches": 214965,
          "wins": 104772,
          "losses": 110193,
          "bans": 32522,
          "decided": 214965,
          "wr": 48.7,
          "adjWr": 48.7,
          "pickRate": 15.5,
          "banRate": 3.2,
          "presence": 18.7,
          "confidence": "alta"
        },
        "d30": {
          "matches": 1067200,
          "wins": 516502,
          "losses": 550698,
          "bans": 181205,
          "decided": 1067200,
          "wr": 48.4,
          "adjWr": 48.4,
          "pickRate": 15.4,
          "banRate": 3.5,
          "presence": 18.9,
          "confidence": "alta"
        },
        "d90": {
          "matches": 3025347,
          "wins": 1490762,
          "losses": 1534585,
          "bans": 506133,
          "decided": 3025347,
          "wr": 49.3,
          "adjWr": 49.3,
          "pickRate": 18.1,
          "banRate": 5.2,
          "presence": 23.3,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-09-13",
          "bucket": 1789257600,
          "matches": 119424,
          "wr": 52.5,
          "adjWr": 52.5,
          "pickRate": 32.6,
          "banRate": 10.4,
          "presence": 43,
          "partial": false
        },
        {
          "week": "2026-09-20",
          "bucket": 1789862400,
          "matches": 121095,
          "wr": 53.6,
          "adjWr": 53.6,
          "pickRate": 32,
          "banRate": 10.3,
          "presence": 42.3,
          "partial": false
        },
        {
          "week": "2026-09-27",
          "bucket": 1790467200,
          "matches": 187014,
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
          "matches": 196771,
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
          "matches": 231182,
          "wr": 49.2,
          "adjWr": 49.2,
          "pickRate": 18.8,
          "banRate": 9,
          "presence": 27.8,
          "partial": false
        },
        {
          "week": "2026-10-18",
          "bucket": 1792281600,
          "matches": 282229,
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
          "matches": 356951,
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
          "matches": 286082,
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
          "matches": 272393,
          "wr": 47.7,
          "adjWr": 47.7,
          "pickRate": 15.2,
          "banRate": 4.7,
          "presence": 19.9,
          "partial": false
        },
        {
          "week": "2026-11-15",
          "bucket": 1794700800,
          "matches": 255400,
          "wr": 47.9,
          "adjWr": 47.9,
          "pickRate": 15.2,
          "banRate": 3.8,
          "presence": 19,
          "partial": false
        },
        {
          "week": "2026-11-22",
          "bucket": 1795305600,
          "matches": 262669,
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
          "matches": 259272,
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
          "matches": 214965,
          "wr": 48.7,
          "adjWr": 48.7,
          "pickRate": 15.5,
          "banRate": 3.3,
          "presence": 18.8,
          "partial": false
        }
      ],
      "movement": {
        "presenceDelta": -0.4,
        "wrDelta": 0.5,
        "presence": 18.8,
        "previousPresence": 19.2,
        "wr": 48.7,
        "matches": 214965,
        "weeks": 13,
        "previousWeeks": 4
      },
      "counters": {
        "strong": [
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 55.7,
            "delta": 5.7,
            "matches": 93263,
            "confidence": "alta"
          },
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 55,
            "delta": 5,
            "matches": 60332,
            "confidence": "alta"
          },
          {
            "name": "Sinclair",
            "slug": "sinclair",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/magician_card.webp",
            "wr": 54.9,
            "delta": 4.9,
            "matches": 63644,
            "confidence": "alta"
          }
        ],
        "weak": [
          {
            "name": "Seven",
            "slug": "seven",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp",
            "wr": 43.2,
            "delta": -6.8,
            "matches": 178018,
            "confidence": "alta"
          },
          {
            "name": "Graves",
            "slug": "graves",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp",
            "wr": 43.2,
            "delta": -6.8,
            "matches": 235945,
            "confidence": "alta"
          },
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 43.6,
            "delta": -6.4,
            "matches": 161803,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 56.9,
          "delta": 4.3,
          "expected": 52.6,
          "matches": 76264,
          "confidence": "alta",
          "name": "Rat King",
          "slug": "rat-king",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp"
        },
        {
          "wr": 56.3,
          "delta": 3.5,
          "expected": 52.8,
          "matches": 60344,
          "confidence": "alta",
          "name": "Paige",
          "slug": "paige",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp"
        },
        {
          "wr": 56.8,
          "delta": 3.5,
          "expected": 53.3,
          "matches": 91446,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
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
          "matches": 298634,
          "wins": 152681,
          "losses": 145953,
          "bans": 71560,
          "decided": 298634,
          "wr": 51.1,
          "adjWr": 51.1,
          "pickRate": 21.6,
          "banRate": 7.2,
          "presence": 28.8,
          "confidence": "alta"
        },
        "d30": {
          "matches": 1578588,
          "wins": 809455,
          "losses": 769133,
          "bans": 354007,
          "decided": 1578588,
          "wr": 51.3,
          "adjWr": 51.3,
          "pickRate": 22.8,
          "banRate": 6.9,
          "presence": 29.7,
          "confidence": "alta"
        },
        "d90": {
          "matches": 3866072,
          "wins": 1979346,
          "losses": 1886726,
          "bans": 526852,
          "decided": 3866072,
          "wr": 51.2,
          "adjWr": 51.2,
          "pickRate": 23.2,
          "banRate": 5.4,
          "presence": 28.6,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-10-18",
          "bucket": 1792281600,
          "matches": 689994,
          "wr": 51.3,
          "adjWr": 51.3,
          "pickRate": 44.6,
          "banRate": 0,
          "presence": 44.6,
          "partial": false
        },
        {
          "week": "2026-10-25",
          "bucket": 1792886400,
          "matches": 778379,
          "wr": 52,
          "adjWr": 52,
          "pickRate": 45.8,
          "banRate": 1.2,
          "presence": 47,
          "partial": false
        },
        {
          "week": "2026-11-01",
          "bucket": 1793491200,
          "matches": 501632,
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
          "matches": 441703,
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
          "matches": 399863,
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
          "matches": 383018,
          "wr": 51.4,
          "adjWr": 51.4,
          "pickRate": 22.9,
          "banRate": 6.6,
          "presence": 29.5,
          "partial": false
        },
        {
          "week": "2026-11-29",
          "bucket": 1795910400,
          "matches": 372849,
          "wr": 51,
          "adjWr": 51,
          "pickRate": 22.2,
          "banRate": 6.9,
          "presence": 29.1,
          "partial": false
        },
        {
          "week": "2026-12-06",
          "bucket": 1796515200,
          "matches": 298634,
          "wr": 51.1,
          "adjWr": 51.1,
          "pickRate": 21.6,
          "banRate": 7.1,
          "presence": 28.7,
          "partial": false
        }
      ],
      "movement": {
        "presenceDelta": -1.6,
        "wrDelta": -0.1,
        "presence": 28.7,
        "previousPresence": 30.3,
        "wr": 51.1,
        "matches": 298634,
        "weeks": 8,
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
            "matches": 219619,
            "confidence": "alta"
          },
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 57.2,
            "delta": 7.2,
            "matches": 73888,
            "confidence": "alta"
          },
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 56.2,
            "delta": 6.2,
            "matches": 128346,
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
            "matches": 281811,
            "confidence": "alta"
          },
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 45.5,
            "delta": -4.5,
            "matches": 228348,
            "confidence": "alta"
          },
          {
            "name": "Seven",
            "slug": "seven",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp",
            "wr": 45.7,
            "delta": -4.3,
            "matches": 206097,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 56.8,
          "delta": 4.3,
          "expected": 52.5,
          "matches": 52887,
          "confidence": "alta",
          "name": "Baba",
          "slug": "baba",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/baba_card.webp"
        },
        {
          "wr": 56.3,
          "delta": 3.6,
          "expected": 52.7,
          "matches": 17197,
          "confidence": "alta",
          "name": "Kelvin",
          "slug": "kelvin",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/kelvin_card.webp"
        },
        {
          "wr": 57.9,
          "delta": 3.6,
          "expected": 54.3,
          "matches": 143448,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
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
          "matches": 438084,
          "wins": 247598,
          "losses": 190486,
          "bans": 19261,
          "decided": 438084,
          "wr": 56.5,
          "adjWr": 56.5,
          "pickRate": 31.7,
          "banRate": 1.9,
          "presence": 33.6,
          "confidence": "alta"
        },
        "d30": {
          "matches": 2105586,
          "wins": 1188592,
          "losses": 916994,
          "bans": 87024,
          "decided": 2105586,
          "wr": 56.4,
          "adjWr": 56.4,
          "pickRate": 30.4,
          "banRate": 1.7,
          "presence": 32.1,
          "confidence": "alta"
        },
        "d90": {
          "matches": 5182343,
          "wins": 2918155,
          "losses": 2264188,
          "bans": 200251,
          "decided": 5182343,
          "wr": 56.3,
          "adjWr": 56.3,
          "pickRate": 31.1,
          "banRate": 2.1,
          "presence": 33.2,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-09-20",
          "bucket": 1789862400,
          "matches": 149469,
          "wr": 55.9,
          "adjWr": 55.9,
          "pickRate": 39.5,
          "banRate": 1.8,
          "presence": 41.3,
          "partial": false
        },
        {
          "week": "2026-09-27",
          "bucket": 1790467200,
          "matches": 238403,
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
          "matches": 340409,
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
          "matches": 404578,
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
          "matches": 450724,
          "wr": 55.4,
          "adjWr": 55.4,
          "pickRate": 29.1,
          "banRate": 3.1,
          "presence": 32.2,
          "partial": false
        },
        {
          "week": "2026-10-25",
          "bucket": 1792886400,
          "matches": 464432,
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
          "matches": 522685,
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
          "matches": 545841,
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
          "matches": 501730,
          "wr": 56.3,
          "adjWr": 56.3,
          "pickRate": 29.8,
          "banRate": 1.7,
          "presence": 31.5,
          "partial": false
        },
        {
          "week": "2026-11-22",
          "bucket": 1795305600,
          "matches": 480396,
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
          "matches": 531473,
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
          "matches": 438084,
          "wr": 56.5,
          "adjWr": 56.5,
          "pickRate": 31.7,
          "banRate": 1.9,
          "presence": 33.6,
          "partial": false
        },
        {
          "week": "2026-12-13",
          "bucket": 1797120000,
          "matches": 0,
          "wr": null,
          "adjWr": null,
          "pickRate": null,
          "banRate": 33.3,
          "presence": 33.3,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": 1.8,
        "wrDelta": 0,
        "presence": 33.6,
        "previousPresence": 31.9,
        "wr": 56.5,
        "matches": 438084,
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
            "matches": 122314,
            "confidence": "alta"
          },
          {
            "name": "Mina",
            "slug": "mina",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/vampirebat_card.webp",
            "wr": 61.5,
            "delta": 11.5,
            "matches": 292336,
            "confidence": "alta"
          },
          {
            "name": "Shiv",
            "slug": "shiv",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/shiv_card.webp",
            "wr": 61.4,
            "delta": 11.4,
            "matches": 279294,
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
          "matches": 203085,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 60,
          "delta": 6,
          "expected": 54.1,
          "matches": 34551,
          "confidence": "alta",
          "name": "Dynamo",
          "slug": "dynamo",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/sumo_card.webp"
        },
        {
          "wr": 61,
          "delta": 5.8,
          "expected": 55.3,
          "matches": 22656,
          "confidence": "alta",
          "name": "Kelvin",
          "slug": "kelvin",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/kelvin_card.webp"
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
          "matches": 376719,
          "wins": 175831,
          "losses": 200888,
          "bans": 27871,
          "decided": 376719,
          "wr": 46.7,
          "adjWr": 46.7,
          "pickRate": 27.2,
          "banRate": 2.8,
          "presence": 30,
          "confidence": "alta"
        },
        "d30": {
          "matches": 2182645,
          "wins": 1021814,
          "losses": 1160831,
          "bans": 148662,
          "decided": 2182645,
          "wr": 46.8,
          "adjWr": 46.8,
          "pickRate": 31.5,
          "banRate": 2.9,
          "presence": 34.4,
          "confidence": "alta"
        },
        "d90": {
          "matches": 4828638,
          "wins": 2248216,
          "losses": 2580422,
          "bans": 226005,
          "decided": 4828638,
          "wr": 46.6,
          "adjWr": 46.6,
          "pickRate": 28.9,
          "banRate": 2.3,
          "presence": 31.2,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-09-13",
          "bucket": 1789257600,
          "matches": 129163,
          "wr": 46.3,
          "adjWr": 46.3,
          "pickRate": 35.3,
          "banRate": 2.6,
          "presence": 37.9,
          "partial": false
        },
        {
          "week": "2026-09-20",
          "bucket": 1789862400,
          "matches": 123010,
          "wr": 46,
          "adjWr": 46,
          "pickRate": 32.5,
          "banRate": 2.5,
          "presence": 35,
          "partial": false
        },
        {
          "week": "2026-09-27",
          "bucket": 1790467200,
          "matches": 187299,
          "wr": 45.8,
          "adjWr": 45.8,
          "pickRate": 30.5,
          "banRate": 2.1,
          "presence": 32.6,
          "partial": false
        },
        {
          "week": "2026-10-04",
          "bucket": 1791072000,
          "matches": 237847,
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
          "matches": 287747,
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
          "matches": 361660,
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
          "matches": 415944,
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
          "matches": 500850,
          "wr": 46.9,
          "adjWr": 46.9,
          "pickRate": 28.3,
          "banRate": 1.4,
          "presence": 29.7,
          "partial": false
        },
        {
          "week": "2026-11-08",
          "bucket": 1794096000,
          "matches": 603145,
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
          "matches": 585732,
          "wr": 47.2,
          "adjWr": 47.2,
          "pickRate": 34.8,
          "banRate": 2.7,
          "presence": 37.5,
          "partial": false
        },
        {
          "week": "2026-11-22",
          "bucket": 1795305600,
          "matches": 557519,
          "wr": 46.7,
          "adjWr": 46.7,
          "pickRate": 33.4,
          "banRate": 3.3,
          "presence": 36.7,
          "partial": false
        },
        {
          "week": "2026-11-29",
          "bucket": 1795910400,
          "matches": 484453,
          "wr": 46.4,
          "adjWr": 46.4,
          "pickRate": 28.8,
          "banRate": 3.1,
          "presence": 31.9,
          "partial": false
        },
        {
          "week": "2026-12-06",
          "bucket": 1796515200,
          "matches": 376719,
          "wr": 46.7,
          "adjWr": 46.7,
          "pickRate": 27.2,
          "banRate": 2.8,
          "presence": 30,
          "partial": false
        }
      ],
      "movement": {
        "presenceDelta": -5.4,
        "wrDelta": -0.1,
        "presence": 30,
        "previousPresence": 35.4,
        "wr": 46.7,
        "matches": 376719,
        "weeks": 13,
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
            "matches": 80474,
            "confidence": "alta"
          },
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 52.1,
            "delta": 2.1,
            "matches": 217784,
            "confidence": "alta"
          },
          {
            "name": "Mina",
            "slug": "mina",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/vampirebat_card.webp",
            "wr": 51.7,
            "delta": 1.7,
            "matches": 361128,
            "confidence": "alta"
          }
        ],
        "weak": [
          {
            "name": "Graves",
            "slug": "graves",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp",
            "wr": 38.8,
            "delta": -11.2,
            "matches": 378079,
            "confidence": "alta"
          },
          {
            "name": "Rat King",
            "slug": "rat-king",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp",
            "wr": 40.4,
            "delta": -9.6,
            "matches": 350607,
            "confidence": "alta"
          },
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 40.4,
            "delta": -9.6,
            "matches": 213453,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 54.2,
          "delta": 2.3,
          "expected": 52,
          "matches": 157517,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 51.9,
          "delta": 0.9,
          "expected": 51,
          "matches": 158289,
          "confidence": "alta",
          "name": "Seven",
          "slug": "seven",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp"
        },
        {
          "wr": 51.3,
          "delta": 0.9,
          "expected": 50.4,
          "matches": 71544,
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
          "matches": 281183,
          "wins": 125127,
          "losses": 156056,
          "bans": 10346,
          "decided": 281183,
          "wr": 44.5,
          "adjWr": 44.5,
          "pickRate": 20.3,
          "banRate": 1,
          "presence": 21.3,
          "confidence": "alta"
        },
        "d30": {
          "matches": 1370238,
          "wins": 608687,
          "losses": 761551,
          "bans": 48319,
          "decided": 1370238,
          "wr": 44.4,
          "adjWr": 44.4,
          "pickRate": 19.8,
          "banRate": 0.9,
          "presence": 20.7,
          "confidence": "alta"
        },
        "d90": {
          "matches": 3221475,
          "wins": 1434931,
          "losses": 1786544,
          "bans": 104975,
          "decided": 3221475,
          "wr": 44.5,
          "adjWr": 44.5,
          "pickRate": 19.3,
          "banRate": 1.1,
          "presence": 20.4,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-09-20",
          "bucket": 1789862400,
          "matches": 93491,
          "wr": 46.2,
          "adjWr": 46.2,
          "pickRate": 24.7,
          "banRate": 1.7,
          "presence": 26.4,
          "partial": false
        },
        {
          "week": "2026-09-27",
          "bucket": 1790467200,
          "matches": 153816,
          "wr": 45.2,
          "adjWr": 45.2,
          "pickRate": 25,
          "banRate": 1.8,
          "presence": 26.8,
          "partial": false
        },
        {
          "week": "2026-10-04",
          "bucket": 1791072000,
          "matches": 193116,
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
          "matches": 216150,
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
          "matches": 249999,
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
          "matches": 279963,
          "wr": 44.2,
          "adjWr": 44.2,
          "pickRate": 16.5,
          "banRate": 1.3,
          "presence": 17.8,
          "partial": false
        },
        {
          "week": "2026-11-01",
          "bucket": 1793491200,
          "matches": 338933,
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
          "matches": 349816,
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
          "matches": 333516,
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
          "matches": 324176,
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
          "matches": 332431,
          "wr": 44.6,
          "adjWr": 44.6,
          "pickRate": 19.8,
          "banRate": 1,
          "presence": 20.8,
          "partial": false
        },
        {
          "week": "2026-12-06",
          "bucket": 1796515200,
          "matches": 281183,
          "wr": 44.5,
          "adjWr": 44.5,
          "pickRate": 20.3,
          "banRate": 1,
          "presence": 21.3,
          "partial": false
        },
        {
          "week": "2026-12-13",
          "bucket": 1797120000,
          "matches": 0,
          "wr": null,
          "adjWr": null,
          "pickRate": null,
          "banRate": 33.3,
          "presence": 33.3,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": 0.7,
        "wrDelta": 0.1,
        "presence": 21.3,
        "previousPresence": 20.6,
        "wr": 44.5,
        "matches": 281183,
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
            "matches": 242879,
            "confidence": "alta"
          },
          {
            "name": "Rat King",
            "slug": "rat-king",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp",
            "wr": 38.5,
            "delta": -11.5,
            "matches": 250537,
            "confidence": "alta"
          },
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 38.7,
            "delta": -11.3,
            "matches": 124111,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 51.8,
          "delta": 0.9,
          "expected": 50.9,
          "matches": 124690,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 49.6,
          "delta": 0.3,
          "expected": 49.4,
          "matches": 37677,
          "confidence": "alta",
          "name": "Kelvin",
          "slug": "kelvin",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/kelvin_card.webp"
        },
        {
          "wr": 50.1,
          "delta": 0.1,
          "expected": 50,
          "matches": 92596,
          "confidence": "alta",
          "name": "Seven",
          "slug": "seven",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp"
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
          "matches": 508945,
          "wins": 284584,
          "losses": 224361,
          "bans": 20940,
          "decided": 508945,
          "wr": 55.9,
          "adjWr": 55.9,
          "pickRate": 36.8,
          "banRate": 2.1,
          "presence": 38.9,
          "confidence": "alta"
        },
        "d30": {
          "matches": 2620682,
          "wins": 1444708,
          "losses": 1175974,
          "bans": 113468,
          "decided": 2620682,
          "wr": 55.1,
          "adjWr": 55.1,
          "pickRate": 37.8,
          "banRate": 2.2,
          "presence": 40,
          "confidence": "alta"
        },
        "d90": {
          "matches": 7643982,
          "wins": 4270952,
          "losses": 3373030,
          "bans": 173996,
          "decided": 7643982,
          "wr": 55.9,
          "adjWr": 55.9,
          "pickRate": 45.8,
          "banRate": 1.8,
          "presence": 47.6,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-09-27",
          "bucket": 1790467200,
          "matches": 157132,
          "wr": 60.5,
          "adjWr": 60.5,
          "pickRate": 25.5,
          "banRate": 0,
          "presence": 25.5,
          "partial": false
        },
        {
          "week": "2026-10-04",
          "bucket": 1791072000,
          "matches": 834088,
          "wr": 58.1,
          "adjWr": 58.1,
          "pickRate": 90.4,
          "banRate": 0,
          "presence": 90.4,
          "partial": false
        },
        {
          "week": "2026-10-11",
          "bucket": 1791676800,
          "matches": 874834,
          "wr": 56.9,
          "adjWr": 56.9,
          "pickRate": 71.2,
          "banRate": 0,
          "presence": 71.2,
          "partial": false
        },
        {
          "week": "2026-10-18",
          "bucket": 1792281600,
          "matches": 881258,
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
          "matches": 941222,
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
          "matches": 791925,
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
          "matches": 744208,
          "wr": 54.6,
          "adjWr": 54.6,
          "pickRate": 41.5,
          "banRate": 2.7,
          "presence": 44.2,
          "partial": false
        },
        {
          "week": "2026-11-15",
          "bucket": 1794700800,
          "matches": 643691,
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
          "matches": 637183,
          "wr": 54.9,
          "adjWr": 54.9,
          "pickRate": 38.1,
          "banRate": 2.1,
          "presence": 40.2,
          "partial": false
        },
        {
          "week": "2026-11-29",
          "bucket": 1795910400,
          "matches": 629496,
          "wr": 55.9,
          "adjWr": 55.9,
          "pickRate": 37.4,
          "banRate": 2.1,
          "presence": 39.5,
          "partial": false
        },
        {
          "week": "2026-12-06",
          "bucket": 1796515200,
          "matches": 508945,
          "wr": 55.9,
          "adjWr": 55.9,
          "pickRate": 36.8,
          "banRate": 2.1,
          "presence": 38.9,
          "partial": false
        }
      ],
      "movement": {
        "presenceDelta": -2.2,
        "wrDelta": 1,
        "presence": 38.9,
        "previousPresence": 41.1,
        "wr": 55.9,
        "matches": 508945,
        "weeks": 11,
        "previousWeeks": 4
      },
      "counters": {
        "strong": [
          {
            "name": "Mina",
            "slug": "mina",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/vampirebat_card.webp",
            "wr": 61.8,
            "delta": 11.8,
            "matches": 430341,
            "confidence": "alta"
          },
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 61.7,
            "delta": 11.7,
            "matches": 139052,
            "confidence": "alta"
          },
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 61.5,
            "delta": 11.5,
            "matches": 250537,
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
            "matches": 373392,
            "confidence": "alta"
          },
          {
            "name": "Graves",
            "slug": "graves",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp",
            "wr": 49.9,
            "delta": -0.1,
            "matches": 549743,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 62.1,
          "delta": 7.3,
          "expected": 54.9,
          "matches": 117175,
          "confidence": "alta",
          "name": "Victor",
          "slug": "victor",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/frank_card.webp"
        },
        {
          "wr": 63.2,
          "delta": 6.6,
          "expected": 56.6,
          "matches": 355883,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 60.2,
          "delta": 5.2,
          "expected": 55.1,
          "matches": 87459,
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
          "matches": 468103,
          "wins": 219082,
          "losses": 249021,
          "bans": 19437,
          "decided": 468103,
          "wr": 46.8,
          "adjWr": 46.8,
          "pickRate": 33.8,
          "banRate": 1.9,
          "presence": 35.7,
          "confidence": "alta"
        },
        "d30": {
          "matches": 2225596,
          "wins": 1026483,
          "losses": 1199113,
          "bans": 97322,
          "decided": 2225596,
          "wr": 46.1,
          "adjWr": 46.1,
          "pickRate": 32.1,
          "banRate": 1.9,
          "presence": 34,
          "confidence": "alta"
        },
        "d90": {
          "matches": 5571592,
          "wins": 2559405,
          "losses": 3012187,
          "bans": 251133,
          "decided": 5571592,
          "wr": 45.9,
          "adjWr": 45.9,
          "pickRate": 33.4,
          "banRate": 2.6,
          "presence": 36,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-09-13",
          "bucket": 1789257600,
          "matches": 149426,
          "wr": 47.4,
          "adjWr": 47.4,
          "pickRate": 40.8,
          "banRate": 4,
          "presence": 44.8,
          "partial": false
        },
        {
          "week": "2026-09-20",
          "bucket": 1789862400,
          "matches": 149849,
          "wr": 47.5,
          "adjWr": 47.5,
          "pickRate": 39.6,
          "banRate": 3.9,
          "presence": 43.5,
          "partial": false
        },
        {
          "week": "2026-09-27",
          "bucket": 1790467200,
          "matches": 274132,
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
          "matches": 363111,
          "wr": 46.5,
          "adjWr": 46.5,
          "pickRate": 39.3,
          "banRate": 5,
          "presence": 44.3,
          "partial": false
        },
        {
          "week": "2026-10-11",
          "bucket": 1791676800,
          "matches": 430892,
          "wr": 46.7,
          "adjWr": 46.7,
          "pickRate": 35,
          "banRate": 4.7,
          "presence": 39.7,
          "partial": false
        },
        {
          "week": "2026-10-18",
          "bucket": 1792281600,
          "matches": 498542,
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
          "matches": 523678,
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
          "matches": 574071,
          "wr": 45.3,
          "adjWr": 45.3,
          "pickRate": 32.4,
          "banRate": 2.6,
          "presence": 35,
          "partial": false
        },
        {
          "week": "2026-11-08",
          "bucket": 1794096000,
          "matches": 564558,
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
          "matches": 513776,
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
          "matches": 521706,
          "wr": 45.7,
          "adjWr": 45.7,
          "pickRate": 31.2,
          "banRate": 1.8,
          "presence": 33,
          "partial": false
        },
        {
          "week": "2026-11-29",
          "bucket": 1795910400,
          "matches": 564453,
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
          "matches": 468103,
          "wr": 46.8,
          "adjWr": 46.8,
          "pickRate": 33.8,
          "banRate": 1.9,
          "presence": 35.7,
          "partial": false
        }
      ],
      "movement": {
        "presenceDelta": 2,
        "wrDelta": 1,
        "presence": 35.7,
        "previousPresence": 33.7,
        "wr": 46.8,
        "matches": 468103,
        "weeks": 13,
        "previousWeeks": 4
      },
      "counters": {
        "strong": [
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 52.4,
            "delta": 2.4,
            "matches": 109269,
            "confidence": "alta"
          },
          {
            "name": "Mina",
            "slug": "mina",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/vampirebat_card.webp",
            "wr": 51.5,
            "delta": 1.5,
            "matches": 350775,
            "confidence": "alta"
          },
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 51.4,
            "delta": 1.4,
            "matches": 191806,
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
            "matches": 439674,
            "confidence": "alta"
          },
          {
            "name": "Seven",
            "slug": "seven",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp",
            "wr": 39.6,
            "delta": -10.4,
            "matches": 333002,
            "confidence": "alta"
          },
          {
            "name": "Rat King",
            "slug": "rat-king",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp",
            "wr": 40.6,
            "delta": -9.4,
            "matches": 473456,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 52.8,
          "delta": 1.7,
          "expected": 51.1,
          "matches": 36582,
          "confidence": "alta",
          "name": "Paige",
          "slug": "paige",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp"
        },
        {
          "wr": 52.6,
          "delta": 1.7,
          "expected": 50.9,
          "matches": 236269,
          "confidence": "alta",
          "name": "Rat King",
          "slug": "rat-king",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp"
        },
        {
          "wr": 53,
          "delta": 1.4,
          "expected": 51.6,
          "matches": 224837,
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
          "matches": 542201,
          "wins": 305078,
          "losses": 237123,
          "bans": 20278,
          "decided": 542201,
          "wr": 56.3,
          "adjWr": 56.3,
          "pickRate": 39.2,
          "banRate": 2,
          "presence": 41.2,
          "confidence": "alta"
        },
        "d30": {
          "matches": 2550375,
          "wins": 1424522,
          "losses": 1125853,
          "bans": 84269,
          "decided": 2550375,
          "wr": 55.9,
          "adjWr": 55.9,
          "pickRate": 36.8,
          "banRate": 1.6,
          "presence": 38.4,
          "confidence": "alta"
        },
        "d90": {
          "matches": 5928857,
          "wins": 3287362,
          "losses": 2641495,
          "bans": 179116,
          "decided": 5928857,
          "wr": 55.4,
          "adjWr": 55.4,
          "pickRate": 35.5,
          "banRate": 1.8,
          "presence": 37.3,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-09-13",
          "bucket": 1789257600,
          "matches": 129353,
          "wr": 54.8,
          "adjWr": 54.8,
          "pickRate": 35.3,
          "banRate": 1.8,
          "presence": 37.1,
          "partial": false
        },
        {
          "week": "2026-09-20",
          "bucket": 1789862400,
          "matches": 134412,
          "wr": 55,
          "adjWr": 55,
          "pickRate": 35.5,
          "banRate": 1.4,
          "presence": 36.9,
          "partial": false
        },
        {
          "week": "2026-09-27",
          "bucket": 1790467200,
          "matches": 222365,
          "wr": 55.2,
          "adjWr": 55.2,
          "pickRate": 36.2,
          "banRate": 1.7,
          "presence": 37.9,
          "partial": false
        },
        {
          "week": "2026-10-04",
          "bucket": 1791072000,
          "matches": 334942,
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
          "matches": 421367,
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
          "matches": 534188,
          "wr": 54.3,
          "adjWr": 54.3,
          "pickRate": 34.5,
          "banRate": 2.5,
          "presence": 37,
          "partial": false
        },
        {
          "week": "2026-10-25",
          "bucket": 1792886400,
          "matches": 555673,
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
          "matches": 607684,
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
          "matches": 641721,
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
          "matches": 601030,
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
          "matches": 588104,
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
          "matches": 637597,
          "wr": 56.4,
          "adjWr": 56.4,
          "pickRate": 37.9,
          "banRate": 1.7,
          "presence": 39.6,
          "partial": false
        },
        {
          "week": "2026-12-06",
          "bucket": 1796515200,
          "matches": 542201,
          "wr": 56.3,
          "adjWr": 56.3,
          "pickRate": 39.2,
          "banRate": 2,
          "presence": 41.2,
          "partial": false
        }
      ],
      "movement": {
        "presenceDelta": 3.5,
        "wrDelta": 0.6,
        "presence": 41.2,
        "previousPresence": 37.7,
        "wr": 56.3,
        "matches": 542201,
        "weeks": 13,
        "previousWeeks": 4
      },
      "counters": {
        "strong": [
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 61.1,
            "delta": 11.1,
            "matches": 173200,
            "confidence": "alta"
          },
          {
            "name": "Rem",
            "slug": "rem",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/familiar_card.webp",
            "wr": 60.3,
            "delta": 10.3,
            "matches": 333002,
            "confidence": "alta"
          },
          {
            "name": "Shiv",
            "slug": "shiv",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/shiv_card.webp",
            "wr": 60.3,
            "delta": 10.3,
            "matches": 290359,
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
            "matches": 367325,
            "confidence": "alta"
          },
          {
            "name": "Graves",
            "slug": "graves",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp",
            "wr": 49.4,
            "delta": -0.6,
            "matches": 446873,
            "confidence": "alta"
          },
          {
            "name": "Rat King",
            "slug": "rat-king",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp",
            "wr": 49.9,
            "delta": -0.1,
            "matches": 407671,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 62.7,
          "delta": 6.4,
          "expected": 56.4,
          "matches": 242790,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 60.7,
          "delta": 6,
          "expected": 54.7,
          "matches": 141125,
          "confidence": "alta",
          "name": "Haze",
          "slug": "haze",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/haze_card.webp"
        },
        {
          "wr": 60,
          "delta": 5.4,
          "expected": 54.6,
          "matches": 138905,
          "confidence": "alta",
          "name": "Victor",
          "slug": "victor",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/frank_card.webp"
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
          "matches": 638606,
          "wins": 299779,
          "losses": 338827,
          "bans": 42744,
          "decided": 638606,
          "wr": 46.9,
          "adjWr": 46.9,
          "pickRate": 46.2,
          "banRate": 4.3,
          "presence": 50.5,
          "confidence": "alta"
        },
        "d30": {
          "matches": 2595210,
          "wins": 1198392,
          "losses": 1396818,
          "bans": 174114,
          "decided": 2595210,
          "wr": 46.2,
          "adjWr": 46.2,
          "pickRate": 37.5,
          "banRate": 3.4,
          "presence": 40.9,
          "confidence": "alta"
        },
        "d90": {
          "matches": 5237173,
          "wins": 2382505,
          "losses": 2854668,
          "bans": 396432,
          "decided": 5237173,
          "wr": 45.5,
          "adjWr": 45.5,
          "pickRate": 31.4,
          "banRate": 4.1,
          "presence": 35.5,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-09-13",
          "bucket": 1789257600,
          "matches": 133416,
          "wr": 47.3,
          "adjWr": 47.3,
          "pickRate": 36.4,
          "banRate": 5,
          "presence": 41.4,
          "partial": false
        },
        {
          "week": "2026-09-20",
          "bucket": 1789862400,
          "matches": 167789,
          "wr": 45.3,
          "adjWr": 45.3,
          "pickRate": 44.3,
          "banRate": 11.1,
          "presence": 55.4,
          "partial": false
        },
        {
          "week": "2026-09-27",
          "bucket": 1790467200,
          "matches": 188241,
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
          "matches": 206837,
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
          "matches": 269852,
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
          "matches": 349217,
          "wr": 45.1,
          "adjWr": 45.1,
          "pickRate": 22.6,
          "banRate": 5.7,
          "presence": 28.3,
          "partial": false
        },
        {
          "week": "2026-10-25",
          "bucket": 1792886400,
          "matches": 465367,
          "wr": 44.9,
          "adjWr": 44.9,
          "pickRate": 27.4,
          "banRate": 5,
          "presence": 32.4,
          "partial": false
        },
        {
          "week": "2026-11-01",
          "bucket": 1793491200,
          "matches": 501073,
          "wr": 44.8,
          "adjWr": 44.8,
          "pickRate": 28.3,
          "banRate": 3.8,
          "presence": 32.1,
          "partial": false
        },
        {
          "week": "2026-11-08",
          "bucket": 1794096000,
          "matches": 531444,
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
          "matches": 528341,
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
          "matches": 582911,
          "wr": 45.9,
          "adjWr": 45.9,
          "pickRate": 34.9,
          "banRate": 3,
          "presence": 37.9,
          "partial": false
        },
        {
          "week": "2026-11-29",
          "bucket": 1795910400,
          "matches": 694066,
          "wr": 46.9,
          "adjWr": 46.9,
          "pickRate": 41.3,
          "banRate": 3.5,
          "presence": 44.8,
          "partial": false
        },
        {
          "week": "2026-12-06",
          "bucket": 1796515200,
          "matches": 638606,
          "wr": 46.9,
          "adjWr": 46.9,
          "pickRate": 46.2,
          "banRate": 4.3,
          "presence": 50.5,
          "partial": false
        }
      ],
      "movement": {
        "presenceDelta": 13,
        "wrDelta": 1.3,
        "presence": 50.5,
        "previousPresence": 37.5,
        "wr": 46.9,
        "matches": 638606,
        "weeks": 13,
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
            "matches": 124643,
            "confidence": "alta"
          },
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 51.2,
            "delta": 1.2,
            "matches": 160597,
            "confidence": "alta"
          },
          {
            "name": "Sinclair",
            "slug": "sinclair",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/magician_card.webp",
            "wr": 50.6,
            "delta": 0.6,
            "matches": 112320,
            "confidence": "alta"
          }
        ],
        "weak": [
          {
            "name": "Graves",
            "slug": "graves",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp",
            "wr": 37.7,
            "delta": -12.3,
            "matches": 339753,
            "confidence": "alta"
          },
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 38.6,
            "delta": -11.4,
            "matches": 279294,
            "confidence": "alta"
          },
          {
            "name": "Seven",
            "slug": "seven",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp",
            "wr": 39.7,
            "delta": -10.3,
            "matches": 290359,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 52.7,
          "delta": 2,
          "expected": 50.7,
          "matches": 88909,
          "confidence": "alta",
          "name": "Rat King",
          "slug": "rat-king",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp"
        },
        {
          "wr": 52.4,
          "delta": 1.5,
          "expected": 50.9,
          "matches": 170703,
          "confidence": "alta",
          "name": "Paige",
          "slug": "paige",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp"
        },
        {
          "wr": 52.4,
          "delta": 1,
          "expected": 51.4,
          "matches": 200748,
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
          "matches": 457516,
          "wins": 216929,
          "losses": 240587,
          "bans": 33121,
          "decided": 457516,
          "wr": 47.4,
          "adjWr": 47.4,
          "pickRate": 33.1,
          "banRate": 3.3,
          "presence": 36.4,
          "confidence": "alta"
        },
        "d30": {
          "matches": 2177654,
          "wins": 1019728,
          "losses": 1157926,
          "bans": 153057,
          "decided": 2177654,
          "wr": 46.8,
          "adjWr": 46.8,
          "pickRate": 31.4,
          "banRate": 3,
          "presence": 34.4,
          "confidence": "alta"
        },
        "d90": {
          "matches": 5264919,
          "wins": 2439546,
          "losses": 2825373,
          "bans": 299604,
          "decided": 5264919,
          "wr": 46.3,
          "adjWr": 46.3,
          "pickRate": 31.6,
          "banRate": 3.1,
          "presence": 34.7,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-09-13",
          "bucket": 1789257600,
          "matches": 108448,
          "wr": 45.7,
          "adjWr": 45.7,
          "pickRate": 29.6,
          "banRate": 2.1,
          "presence": 31.7,
          "partial": false
        },
        {
          "week": "2026-09-20",
          "bucket": 1789862400,
          "matches": 122518,
          "wr": 47.1,
          "adjWr": 47.1,
          "pickRate": 32.4,
          "banRate": 3.2,
          "presence": 35.6,
          "partial": false
        },
        {
          "week": "2026-09-27",
          "bucket": 1790467200,
          "matches": 201586,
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
          "matches": 284107,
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
          "matches": 380199,
          "wr": 45.7,
          "adjWr": 45.7,
          "pickRate": 30.9,
          "banRate": 3.1,
          "presence": 34,
          "partial": false
        },
        {
          "week": "2026-10-18",
          "bucket": 1792281600,
          "matches": 461692,
          "wr": 45.9,
          "adjWr": 45.9,
          "pickRate": 29.8,
          "banRate": 3.3,
          "presence": 33.1,
          "partial": false
        },
        {
          "week": "2026-10-25",
          "bucket": 1792886400,
          "matches": 544358,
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
          "matches": 594654,
          "wr": 46.5,
          "adjWr": 46.5,
          "pickRate": 33.5,
          "banRate": 3,
          "presence": 36.5,
          "partial": false
        },
        {
          "week": "2026-11-08",
          "bucket": 1794096000,
          "matches": 557532,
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
          "matches": 508786,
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
          "matches": 518345,
          "wr": 46.5,
          "adjWr": 46.5,
          "pickRate": 31,
          "banRate": 2.8,
          "presence": 33.8,
          "partial": false
        },
        {
          "week": "2026-11-29",
          "bucket": 1795910400,
          "matches": 538559,
          "wr": 47.4,
          "adjWr": 47.4,
          "pickRate": 32,
          "banRate": 3,
          "presence": 35,
          "partial": false
        },
        {
          "week": "2026-12-06",
          "bucket": 1796515200,
          "matches": 457516,
          "wr": 47.4,
          "adjWr": 47.4,
          "pickRate": 33.1,
          "banRate": 3.3,
          "presence": 36.4,
          "partial": false
        }
      ],
      "movement": {
        "presenceDelta": 2.4,
        "wrDelta": 0.8,
        "presence": 36.4,
        "previousPresence": 34,
        "wr": 47.4,
        "matches": 457516,
        "weeks": 13,
        "previousWeeks": 4
      },
      "counters": {
        "strong": [
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 52.5,
            "delta": 2.5,
            "matches": 108010,
            "confidence": "alta"
          },
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 51.6,
            "delta": 1.6,
            "matches": 169419,
            "confidence": "alta"
          },
          {
            "name": "Mina",
            "slug": "mina",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/vampirebat_card.webp",
            "wr": 51.3,
            "delta": 1.3,
            "matches": 364426,
            "confidence": "alta"
          }
        ],
        "weak": [
          {
            "name": "Graves",
            "slug": "graves",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp",
            "wr": 37.3,
            "delta": -12.7,
            "matches": 378164,
            "confidence": "alta"
          },
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 39.7,
            "delta": -10.3,
            "matches": 272192,
            "confidence": "alta"
          },
          {
            "name": "Seven",
            "slug": "seven",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp",
            "wr": 40.3,
            "delta": -9.7,
            "matches": 319014,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 53.9,
          "delta": 2.6,
          "expected": 51.3,
          "matches": 170707,
          "confidence": "alta",
          "name": "Paige",
          "slug": "paige",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp"
        },
        {
          "wr": 53.4,
          "delta": 2.3,
          "expected": 51.1,
          "matches": 172105,
          "confidence": "alta",
          "name": "Rat King",
          "slug": "rat-king",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp"
        },
        {
          "wr": 52.9,
          "delta": 2.1,
          "expected": 50.8,
          "matches": 168504,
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
          "matches": 193737,
          "wins": 89185,
          "losses": 104552,
          "bans": 16465,
          "decided": 193737,
          "wr": 46,
          "adjWr": 46,
          "pickRate": 14,
          "banRate": 1.6,
          "presence": 15.6,
          "confidence": "alta"
        },
        "d30": {
          "matches": 918319,
          "wins": 419292,
          "losses": 499027,
          "bans": 77549,
          "decided": 918319,
          "wr": 45.7,
          "adjWr": 45.7,
          "pickRate": 13.3,
          "banRate": 1.5,
          "presence": 14.8,
          "confidence": "alta"
        },
        "d90": {
          "matches": 2084881,
          "wins": 945301,
          "losses": 1139580,
          "bans": 207261,
          "decided": 2084881,
          "wr": 45.3,
          "adjWr": 45.3,
          "pickRate": 12.5,
          "banRate": 2.1,
          "presence": 14.6,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-09-13",
          "bucket": 1789257600,
          "matches": 63619,
          "wr": 44.3,
          "adjWr": 44.3,
          "pickRate": 17.4,
          "banRate": 2.5,
          "presence": 19.9,
          "partial": false
        },
        {
          "week": "2026-09-20",
          "bucket": 1789862400,
          "matches": 69871,
          "wr": 43.9,
          "adjWr": 43.9,
          "pickRate": 18.5,
          "banRate": 2.8,
          "presence": 21.3,
          "partial": false
        },
        {
          "week": "2026-09-27",
          "bucket": 1790467200,
          "matches": 111434,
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
          "matches": 155010,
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
          "matches": 125798,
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
          "matches": 147748,
          "wr": 44.8,
          "adjWr": 44.8,
          "pickRate": 9.5,
          "banRate": 3.6,
          "presence": 13.1,
          "partial": false
        },
        {
          "week": "2026-10-25",
          "bucket": 1792886400,
          "matches": 171090,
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
          "matches": 187646,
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
          "matches": 199928,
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
          "matches": 200628,
          "wr": 45,
          "adjWr": 45,
          "pickRate": 11.9,
          "banRate": 1.5,
          "presence": 13.4,
          "partial": false
        },
        {
          "week": "2026-11-22",
          "bucket": 1795305600,
          "matches": 218377,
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
          "matches": 250449,
          "wr": 46,
          "adjWr": 46,
          "pickRate": 14.9,
          "banRate": 1.5,
          "presence": 16.4,
          "partial": false
        },
        {
          "week": "2026-12-06",
          "bucket": 1796515200,
          "matches": 193737,
          "wr": 46,
          "adjWr": 46,
          "pickRate": 14,
          "banRate": 1.6,
          "presence": 15.6,
          "partial": false
        }
      ],
      "movement": {
        "presenceDelta": 1.3,
        "wrDelta": 0.6,
        "presence": 15.6,
        "previousPresence": 14.3,
        "wr": 46,
        "matches": 193737,
        "weeks": 13,
        "previousWeeks": 4
      },
      "counters": {
        "strong": [
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 51.5,
            "delta": 1.5,
            "matches": 71141,
            "confidence": "alta"
          },
          {
            "name": "Mina",
            "slug": "mina",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/vampirebat_card.webp",
            "wr": 50.9,
            "delta": 0.9,
            "matches": 136798,
            "confidence": "alta"
          },
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 50.5,
            "delta": 0.5,
            "matches": 44770,
            "confidence": "alta"
          }
        ],
        "weak": [
          {
            "name": "Graves",
            "slug": "graves",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp",
            "wr": 39.2,
            "delta": -10.8,
            "matches": 157168,
            "confidence": "alta"
          },
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 40.5,
            "delta": -9.5,
            "matches": 116859,
            "confidence": "alta"
          },
          {
            "name": "Rat King",
            "slug": "rat-king",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp",
            "wr": 40.7,
            "delta": -9.3,
            "matches": 151259,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 53.8,
          "delta": 2.5,
          "expected": 51.3,
          "matches": 60250,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 51.8,
          "delta": 1.2,
          "expected": 50.6,
          "matches": 89097,
          "confidence": "alta",
          "name": "Rat King",
          "slug": "rat-king",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp"
        },
        {
          "wr": 51.9,
          "delta": 1.1,
          "expected": 50.8,
          "matches": 26058,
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
          "matches": 178748,
          "wins": 86549,
          "losses": 92199,
          "bans": 72937,
          "decided": 178748,
          "wr": 48.4,
          "adjWr": 48.4,
          "pickRate": 12.9,
          "banRate": 7.3,
          "presence": 20.2,
          "confidence": "alta"
        },
        "d30": {
          "matches": 873769,
          "wins": 420872,
          "losses": 452897,
          "bans": 264244,
          "decided": 873769,
          "wr": 48.2,
          "adjWr": 48.2,
          "pickRate": 12.6,
          "banRate": 5.2,
          "presence": 17.8,
          "confidence": "alta"
        },
        "d90": {
          "matches": 2625902,
          "wins": 1234098,
          "losses": 1391804,
          "bans": 334522,
          "decided": 2625902,
          "wr": 47,
          "adjWr": 47,
          "pickRate": 15.7,
          "banRate": 3.4,
          "presence": 19.1,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-10-04",
          "bucket": 1791072000,
          "matches": 162297,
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
          "matches": 610749,
          "wr": 46.5,
          "adjWr": 46.5,
          "pickRate": 49.7,
          "banRate": 0,
          "presence": 49.7,
          "partial": false
        },
        {
          "week": "2026-10-18",
          "bucket": 1792281600,
          "matches": 330549,
          "wr": 46,
          "adjWr": 46,
          "pickRate": 21.4,
          "banRate": 0,
          "presence": 21.4,
          "partial": false
        },
        {
          "week": "2026-10-25",
          "bucket": 1792886400,
          "matches": 250583,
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
          "matches": 238119,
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
          "matches": 220772,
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
          "matches": 202071,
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
          "matches": 209978,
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
          "matches": 222036,
          "wr": 48.4,
          "adjWr": 48.4,
          "pickRate": 13.2,
          "banRate": 5.7,
          "presence": 18.9,
          "partial": false
        },
        {
          "week": "2026-12-06",
          "bucket": 1796515200,
          "matches": 178748,
          "wr": 48.4,
          "adjWr": 48.4,
          "pickRate": 12.9,
          "banRate": 7.3,
          "presence": 20.2,
          "partial": false
        },
        {
          "week": "2026-12-13",
          "bucket": 1797120000,
          "matches": 0,
          "wr": null,
          "adjWr": null,
          "pickRate": null,
          "banRate": 33.3,
          "presence": 33.3,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": 3.2,
        "wrDelta": 0.3,
        "presence": 20.2,
        "previousPresence": 17,
        "wr": 48.4,
        "matches": 178748,
        "weeks": 10,
        "previousWeeks": 4
      },
      "counters": {
        "strong": [
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 53.3,
            "delta": 3.3,
            "matches": 82877,
            "confidence": "alta"
          },
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 53.2,
            "delta": 3.2,
            "matches": 52477,
            "confidence": "alta"
          },
          {
            "name": "Shiv",
            "slug": "shiv",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/shiv_card.webp",
            "wr": 52.1,
            "delta": 2.1,
            "matches": 131402,
            "confidence": "alta"
          }
        ],
        "weak": [
          {
            "name": "Rat King",
            "slug": "rat-king",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp",
            "wr": 39.6,
            "delta": -10.4,
            "matches": 238816,
            "confidence": "alta"
          },
          {
            "name": "Graves",
            "slug": "graves",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp",
            "wr": 40.4,
            "delta": -9.6,
            "matches": 190283,
            "confidence": "alta"
          },
          {
            "name": "Baba",
            "slug": "baba",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/baba_card.webp",
            "wr": 40.5,
            "delta": -9.5,
            "matches": 107391,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 55.4,
          "delta": 3.3,
          "expected": 52.2,
          "matches": 91868,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 51.8,
          "delta": 1.4,
          "expected": 50.4,
          "matches": 65913,
          "confidence": "alta",
          "name": "Baba",
          "slug": "baba",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/baba_card.webp"
        },
        {
          "wr": 49.3,
          "delta": 0.9,
          "expected": 48.4,
          "matches": 30559,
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
          "matches": 288265,
          "wins": 131285,
          "losses": 156980,
          "bans": 86021,
          "decided": 288265,
          "wr": 45.5,
          "adjWr": 45.5,
          "pickRate": 20.8,
          "banRate": 8.6,
          "presence": 29.4,
          "confidence": "alta"
        },
        "d30": {
          "matches": 1373748,
          "wins": 630856,
          "losses": 742892,
          "bans": 427774,
          "decided": 1373748,
          "wr": 45.9,
          "adjWr": 45.9,
          "pickRate": 19.8,
          "banRate": 8.3,
          "presence": 28.1,
          "confidence": "alta"
        },
        "d90": {
          "matches": 3047242,
          "wins": 1398885,
          "losses": 1648357,
          "bans": 953816,
          "decided": 3047242,
          "wr": 45.9,
          "adjWr": 45.9,
          "pickRate": 18.3,
          "banRate": 9.8,
          "presence": 28.1,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-09-13",
          "bucket": 1789257600,
          "matches": 71015,
          "wr": 46.2,
          "adjWr": 46.2,
          "pickRate": 19.4,
          "banRate": 19.5,
          "presence": 38.9,
          "partial": false
        },
        {
          "week": "2026-09-20",
          "bucket": 1789862400,
          "matches": 72282,
          "wr": 45.8,
          "adjWr": 45.8,
          "pickRate": 19.1,
          "banRate": 18.4,
          "presence": 37.5,
          "partial": false
        },
        {
          "week": "2026-09-27",
          "bucket": 1790467200,
          "matches": 122872,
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
          "matches": 185378,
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
          "matches": 207671,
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
          "matches": 229387,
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
          "matches": 253894,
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
          "matches": 303489,
          "wr": 46,
          "adjWr": 46,
          "pickRate": 17.1,
          "banRate": 9.5,
          "presence": 26.6,
          "partial": false
        },
        {
          "week": "2026-11-08",
          "bucket": 1794096000,
          "matches": 334294,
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
          "matches": 319711,
          "wr": 46,
          "adjWr": 46,
          "pickRate": 19,
          "banRate": 8.4,
          "presence": 27.4,
          "partial": false
        },
        {
          "week": "2026-11-22",
          "bucket": 1795305600,
          "matches": 324102,
          "wr": 46.1,
          "adjWr": 46.1,
          "pickRate": 19.4,
          "banRate": 8,
          "presence": 27.4,
          "partial": false
        },
        {
          "week": "2026-11-29",
          "bucket": 1795910400,
          "matches": 346545,
          "wr": 46,
          "adjWr": 46,
          "pickRate": 20.6,
          "banRate": 8.2,
          "presence": 28.8,
          "partial": false
        },
        {
          "week": "2026-12-06",
          "bucket": 1796515200,
          "matches": 288265,
          "wr": 45.5,
          "adjWr": 45.5,
          "pickRate": 20.8,
          "banRate": 8.6,
          "presence": 29.4,
          "partial": false
        }
      ],
      "movement": {
        "presenceDelta": 1.6,
        "wrDelta": -0.5,
        "presence": 29.4,
        "previousPresence": 27.8,
        "wr": 45.5,
        "matches": 288265,
        "weeks": 13,
        "previousWeeks": 4
      },
      "counters": {
        "strong": [
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 52.1,
            "delta": 2.1,
            "matches": 59058,
            "confidence": "alta"
          },
          {
            "name": "Mina",
            "slug": "mina",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/vampirebat_card.webp",
            "wr": 51.4,
            "delta": 1.4,
            "matches": 203616,
            "confidence": "alta"
          },
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 51.2,
            "delta": 1.2,
            "matches": 111471,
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
            "matches": 236098,
            "confidence": "alta"
          },
          {
            "name": "Rat King",
            "slug": "rat-king",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp",
            "wr": 39,
            "delta": -11,
            "matches": 214042,
            "confidence": "alta"
          },
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 40.7,
            "delta": -9.3,
            "matches": 145808,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 54.4,
          "delta": 2.8,
          "expected": 51.6,
          "matches": 97888,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 52.7,
          "delta": 2.1,
          "expected": 50.7,
          "matches": 96127,
          "confidence": "alta",
          "name": "Seven",
          "slug": "seven",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp"
        },
        {
          "wr": 51.3,
          "delta": 1.5,
          "expected": 49.8,
          "matches": 40910,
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
          "matches": 580585,
          "wins": 263438,
          "losses": 317147,
          "bans": 10820,
          "decided": 580585,
          "wr": 45.4,
          "adjWr": 45.4,
          "pickRate": 42,
          "banRate": 1.1,
          "presence": 43.1,
          "confidence": "alta"
        },
        "d30": {
          "matches": 2888901,
          "wins": 1318458,
          "losses": 1570443,
          "bans": 52429,
          "decided": 2888901,
          "wr": 45.6,
          "adjWr": 45.6,
          "pickRate": 41.7,
          "banRate": 1,
          "presence": 42.7,
          "confidence": "alta"
        },
        "d90": {
          "matches": 7002423,
          "wins": 3240980,
          "losses": 3761443,
          "bans": 112104,
          "decided": 7002423,
          "wr": 46.3,
          "adjWr": 46.3,
          "pickRate": 42,
          "banRate": 1.1,
          "presence": 43.1,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-09-13",
          "bucket": 1789257600,
          "matches": 165213,
          "wr": 45,
          "adjWr": 45,
          "pickRate": 45.1,
          "banRate": 2,
          "presence": 47.1,
          "partial": false
        },
        {
          "week": "2026-09-20",
          "bucket": 1789862400,
          "matches": 170032,
          "wr": 46,
          "adjWr": 46,
          "pickRate": 44.9,
          "banRate": 2,
          "presence": 46.9,
          "partial": false
        },
        {
          "week": "2026-09-27",
          "bucket": 1790467200,
          "matches": 286832,
          "wr": 46.9,
          "adjWr": 46.9,
          "pickRate": 46.6,
          "banRate": 1.3,
          "presence": 47.9,
          "partial": false
        },
        {
          "week": "2026-10-04",
          "bucket": 1791072000,
          "matches": 399585,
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
          "matches": 494107,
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
          "matches": 607237,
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
          "matches": 702535,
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
          "matches": 770920,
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
          "matches": 747374,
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
          "matches": 683213,
          "wr": 45.4,
          "adjWr": 45.4,
          "pickRate": 40.5,
          "banRate": 1,
          "presence": 41.5,
          "partial": false
        },
        {
          "week": "2026-11-22",
          "bucket": 1795305600,
          "matches": 696736,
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
          "matches": 720941,
          "wr": 45.9,
          "adjWr": 45.9,
          "pickRate": 42.9,
          "banRate": 1,
          "presence": 43.9,
          "partial": false
        },
        {
          "week": "2026-12-06",
          "bucket": 1796515200,
          "matches": 580585,
          "wr": 45.4,
          "adjWr": 45.4,
          "pickRate": 42,
          "banRate": 1.1,
          "presence": 43.1,
          "partial": false
        }
      ],
      "movement": {
        "presenceDelta": 0.4,
        "wrDelta": -0.4,
        "presence": 43.1,
        "previousPresence": 42.7,
        "wr": 45.4,
        "matches": 580585,
        "weeks": 13,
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
            "matches": 236608,
            "confidence": "alta"
          },
          {
            "name": "Mina",
            "slug": "mina",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/vampirebat_card.webp",
            "wr": 51.8,
            "delta": 1.8,
            "matches": 475181,
            "confidence": "alta"
          },
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 51.6,
            "delta": 1.6,
            "matches": 147776,
            "confidence": "alta"
          }
        ],
        "weak": [
          {
            "name": "Graves",
            "slug": "graves",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp",
            "wr": 39.2,
            "delta": -10.8,
            "matches": 532074,
            "confidence": "alta"
          },
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 39.3,
            "delta": -10.7,
            "matches": 334679,
            "confidence": "alta"
          },
          {
            "name": "Rat King",
            "slug": "rat-king",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp",
            "wr": 39.5,
            "delta": -10.5,
            "matches": 505804,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 52.7,
          "delta": 1.9,
          "expected": 50.8,
          "matches": 135381,
          "confidence": "alta",
          "name": "Seven",
          "slug": "seven",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp"
        },
        {
          "wr": 53.2,
          "delta": 1.9,
          "expected": 51.3,
          "matches": 258747,
          "confidence": "alta",
          "name": "Paige",
          "slug": "paige",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp"
        },
        {
          "wr": 53.7,
          "delta": 1.9,
          "expected": 51.8,
          "matches": 273401,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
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
          "matches": 387880,
          "wins": 205674,
          "losses": 182206,
          "bans": 89759,
          "decided": 387880,
          "wr": 53,
          "adjWr": 53,
          "pickRate": 28,
          "banRate": 9,
          "presence": 37,
          "confidence": "alta"
        },
        "d30": {
          "matches": 2060879,
          "wins": 1094896,
          "losses": 965983,
          "bans": 472438,
          "decided": 2060879,
          "wr": 53.1,
          "adjWr": 53.1,
          "pickRate": 29.7,
          "banRate": 9.2,
          "presence": 38.9,
          "confidence": "alta"
        },
        "d90": {
          "matches": 5136874,
          "wins": 2764500,
          "losses": 2372374,
          "bans": 971916,
          "decided": 5136874,
          "wr": 53.8,
          "adjWr": 53.8,
          "pickRate": 30.8,
          "banRate": 10,
          "presence": 40.8,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-09-13",
          "bucket": 1789257600,
          "matches": 123845,
          "wr": 56.3,
          "adjWr": 56.3,
          "pickRate": 33.8,
          "banRate": 10.3,
          "presence": 44.1,
          "partial": false
        },
        {
          "week": "2026-09-20",
          "bucket": 1789862400,
          "matches": 123964,
          "wr": 56.6,
          "adjWr": 56.6,
          "pickRate": 32.8,
          "banRate": 10,
          "presence": 42.8,
          "partial": false
        },
        {
          "week": "2026-09-27",
          "bucket": 1790467200,
          "matches": 202191,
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
          "matches": 257218,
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
          "matches": 356787,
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
          "matches": 475786,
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
          "matches": 569470,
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
          "matches": 579772,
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
          "matches": 565244,
          "wr": 53.5,
          "adjWr": 53.4,
          "pickRate": 31.5,
          "banRate": 10.1,
          "presence": 41.6,
          "partial": false
        },
        {
          "week": "2026-11-15",
          "bucket": 1794700800,
          "matches": 522352,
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
          "matches": 515532,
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
          "matches": 477776,
          "wr": 52.7,
          "adjWr": 52.7,
          "pickRate": 28.4,
          "banRate": 9.1,
          "presence": 37.5,
          "partial": false
        },
        {
          "week": "2026-12-06",
          "bucket": 1796515200,
          "matches": 387880,
          "wr": 53,
          "adjWr": 53,
          "pickRate": 28,
          "banRate": 9,
          "presence": 37,
          "partial": false
        }
      ],
      "movement": {
        "presenceDelta": -2.9,
        "wrDelta": -0.2,
        "presence": 37,
        "previousPresence": 39.9,
        "wr": 53,
        "matches": 387880,
        "weeks": 13,
        "previousWeeks": 4
      },
      "counters": {
        "strong": [
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 60,
            "delta": 10,
            "matches": 137127,
            "confidence": "alta"
          },
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 59.7,
            "delta": 9.7,
            "matches": 115750,
            "confidence": "alta"
          },
          {
            "name": "Mina",
            "slug": "mina",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/vampirebat_card.webp",
            "wr": 59.4,
            "delta": 9.4,
            "matches": 306146,
            "confidence": "alta"
          }
        ],
        "weak": [
          {
            "name": "Graves",
            "slug": "graves",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp",
            "wr": 46.8,
            "delta": -3.2,
            "matches": 350801,
            "confidence": "alta"
          },
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 47.7,
            "delta": -2.3,
            "matches": 296592,
            "confidence": "alta"
          },
          {
            "name": "Kelvin",
            "slug": "kelvin",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/kelvin_card.webp",
            "wr": 48.4,
            "delta": -1.6,
            "matches": 123594,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 62.1,
          "delta": 7.3,
          "expected": 54.9,
          "matches": 117175,
          "confidence": "alta",
          "name": "Rat King",
          "slug": "rat-king",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp"
        },
        {
          "wr": 60,
          "delta": 5.4,
          "expected": 54.6,
          "matches": 138905,
          "confidence": "alta",
          "name": "Seven",
          "slug": "seven",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp"
        },
        {
          "wr": 60.4,
          "delta": 5.4,
          "expected": 55.1,
          "matches": 178147,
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
          "matches": 408583,
          "wins": 200889,
          "losses": 207694,
          "bans": 80709,
          "decided": 408583,
          "wr": 49.2,
          "adjWr": 49.2,
          "pickRate": 29.5,
          "banRate": 8.1,
          "presence": 37.6,
          "confidence": "alta"
        },
        "d30": {
          "matches": 2037151,
          "wins": 1004405,
          "losses": 1032746,
          "bans": 399520,
          "decided": 2037151,
          "wr": 49.3,
          "adjWr": 49.3,
          "pickRate": 29.4,
          "banRate": 7.8,
          "presence": 37.2,
          "confidence": "alta"
        },
        "d90": {
          "matches": 5108630,
          "wins": 2520066,
          "losses": 2588564,
          "bans": 851253,
          "decided": 5108630,
          "wr": 49.3,
          "adjWr": 49.3,
          "pickRate": 30.6,
          "banRate": 8.7,
          "presence": 39.3,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-09-13",
          "bucket": 1789257600,
          "matches": 117671,
          "wr": 50.8,
          "adjWr": 50.8,
          "pickRate": 32.1,
          "banRate": 10.5,
          "presence": 42.6,
          "partial": false
        },
        {
          "week": "2026-09-20",
          "bucket": 1789862400,
          "matches": 117460,
          "wr": 50.1,
          "adjWr": 50.1,
          "pickRate": 31,
          "banRate": 10,
          "presence": 41,
          "partial": false
        },
        {
          "week": "2026-09-27",
          "bucket": 1790467200,
          "matches": 198125,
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
          "matches": 313307,
          "wr": 49.4,
          "adjWr": 49.4,
          "pickRate": 33.9,
          "banRate": 8.8,
          "presence": 42.7,
          "partial": false
        },
        {
          "week": "2026-10-11",
          "bucket": 1791676800,
          "matches": 418835,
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
          "matches": 475388,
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
          "matches": 508922,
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
          "matches": 552532,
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
          "matches": 538352,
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
          "matches": 495296,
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
          "matches": 475705,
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
          "matches": 508416,
          "wr": 49.5,
          "adjWr": 49.5,
          "pickRate": 30.2,
          "banRate": 7.7,
          "presence": 37.9,
          "partial": false
        },
        {
          "week": "2026-12-06",
          "bucket": 1796515200,
          "matches": 408583,
          "wr": 49.2,
          "adjWr": 49.2,
          "pickRate": 29.5,
          "banRate": 8.1,
          "presence": 37.6,
          "partial": false
        }
      ],
      "movement": {
        "presenceDelta": 0.2,
        "wrDelta": -0.1,
        "presence": 37.6,
        "previousPresence": 37.4,
        "wr": 49.2,
        "matches": 408583,
        "weeks": 13,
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
            "matches": 216387,
            "confidence": "alta"
          },
          {
            "name": "Shiv",
            "slug": "shiv",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/shiv_card.webp",
            "wr": 54.3,
            "delta": 4.3,
            "matches": 223699,
            "confidence": "alta"
          },
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 54.3,
            "delta": 4.3,
            "matches": 83358,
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
            "matches": 421446,
            "confidence": "alta"
          },
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 43.3,
            "delta": -6.7,
            "matches": 234935,
            "confidence": "alta"
          },
          {
            "name": "Rat King",
            "slug": "rat-king",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp",
            "wr": 44.1,
            "delta": -5.9,
            "matches": 456112,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 56.6,
          "delta": 3.3,
          "expected": 53.3,
          "matches": 178278,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 54.6,
          "delta": 3.1,
          "expected": 51.6,
          "matches": 146550,
          "confidence": "alta",
          "name": "Victor",
          "slug": "victor",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/frank_card.webp"
        },
        {
          "wr": 55.6,
          "delta": 3,
          "expected": 52.6,
          "matches": 177277,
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
          "matches": 278286,
          "wins": 136367,
          "losses": 141919,
          "bans": 35720,
          "decided": 278286,
          "wr": 49,
          "adjWr": 49,
          "pickRate": 20.1,
          "banRate": 3.6,
          "presence": 23.7,
          "confidence": "alta"
        },
        "d30": {
          "matches": 1334101,
          "wins": 642764,
          "losses": 691337,
          "bans": 177796,
          "decided": 1334101,
          "wr": 48.2,
          "adjWr": 48.2,
          "pickRate": 19.3,
          "banRate": 3.5,
          "presence": 22.8,
          "confidence": "alta"
        },
        "d90": {
          "matches": 3713162,
          "wins": 1833123,
          "losses": 1880039,
          "bans": 311313,
          "decided": 3713162,
          "wr": 49.4,
          "adjWr": 49.4,
          "pickRate": 22.3,
          "banRate": 3.2,
          "presence": 25.5,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-10-11",
          "bucket": 1791676800,
          "matches": 224818,
          "wr": 49.5,
          "adjWr": 49.5,
          "pickRate": 18.3,
          "banRate": 0,
          "presence": 18.3,
          "partial": false
        },
        {
          "week": "2026-10-18",
          "bucket": 1792281600,
          "matches": 886256,
          "wr": 51.3,
          "adjWr": 51.3,
          "pickRate": 57.3,
          "banRate": 0,
          "presence": 57.3,
          "partial": false
        },
        {
          "week": "2026-10-25",
          "bucket": 1792886400,
          "matches": 611519,
          "wr": 51.8,
          "adjWr": 51.8,
          "pickRate": 36,
          "banRate": 1.2,
          "presence": 37.2,
          "partial": false
        },
        {
          "week": "2026-11-01",
          "bucket": 1793491200,
          "matches": 403979,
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
          "matches": 348564,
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
          "matches": 312323,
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
          "matches": 306226,
          "wr": 48,
          "adjWr": 48,
          "pickRate": 18.3,
          "banRate": 3.1,
          "presence": 21.4,
          "partial": false
        },
        {
          "week": "2026-11-29",
          "bucket": 1795910400,
          "matches": 341191,
          "wr": 49,
          "adjWr": 49,
          "pickRate": 20.3,
          "banRate": 3.2,
          "presence": 23.5,
          "partial": false
        },
        {
          "week": "2026-12-06",
          "bucket": 1796515200,
          "matches": 278286,
          "wr": 49,
          "adjWr": 49,
          "pickRate": 20.1,
          "banRate": 3.6,
          "presence": 23.7,
          "partial": false
        }
      ],
      "movement": {
        "presenceDelta": 0.8,
        "wrDelta": 1.3,
        "presence": 23.7,
        "previousPresence": 22.9,
        "wr": 49,
        "matches": 278286,
        "weeks": 9,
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
            "matches": 77434,
            "confidence": "alta"
          },
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 54.7,
            "delta": 4.7,
            "matches": 124260,
            "confidence": "alta"
          },
          {
            "name": "Mina",
            "slug": "mina",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/vampirebat_card.webp",
            "wr": 54.6,
            "delta": 4.6,
            "matches": 256843,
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
            "matches": 288430,
            "confidence": "alta"
          },
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 43.2,
            "delta": -6.8,
            "matches": 194995,
            "confidence": "alta"
          },
          {
            "name": "Rat King",
            "slug": "rat-king",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp",
            "wr": 43.4,
            "delta": -6.6,
            "matches": 293836,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 57.4,
          "delta": 4.1,
          "expected": 53.4,
          "matches": 129770,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 55.7,
          "delta": 2.9,
          "expected": 52.9,
          "matches": 89274,
          "confidence": "alta",
          "name": "Paige",
          "slug": "paige",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp"
        },
        {
          "wr": 54.1,
          "delta": 2.5,
          "expected": 51.6,
          "matches": 41631,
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
          "matches": 210303,
          "wins": 98024,
          "losses": 112279,
          "bans": 15975,
          "decided": 210303,
          "wr": 46.6,
          "adjWr": 46.6,
          "pickRate": 15.2,
          "banRate": 1.6,
          "presence": 16.8,
          "confidence": "alta"
        },
        "d30": {
          "matches": 1021408,
          "wins": 470556,
          "losses": 550852,
          "bans": 81333,
          "decided": 1021408,
          "wr": 46.1,
          "adjWr": 46.1,
          "pickRate": 14.7,
          "banRate": 1.6,
          "presence": 16.3,
          "confidence": "alta"
        },
        "d90": {
          "matches": 2406368,
          "wins": 1107446,
          "losses": 1298922,
          "bans": 192661,
          "decided": 2406368,
          "wr": 46,
          "adjWr": 46,
          "pickRate": 14.4,
          "banRate": 2,
          "presence": 16.4,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-09-13",
          "bucket": 1789257600,
          "matches": 80804,
          "wr": 47.3,
          "adjWr": 47.3,
          "pickRate": 22.1,
          "banRate": 5.2,
          "presence": 27.3,
          "partial": false
        },
        {
          "week": "2026-09-20",
          "bucket": 1789862400,
          "matches": 73178,
          "wr": 46,
          "adjWr": 46,
          "pickRate": 19.3,
          "banRate": 4.6,
          "presence": 23.9,
          "partial": false
        },
        {
          "week": "2026-09-27",
          "bucket": 1790467200,
          "matches": 109449,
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
          "matches": 127431,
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
          "matches": 160707,
          "wr": 45.9,
          "adjWr": 45.9,
          "pickRate": 13.1,
          "banRate": 3.2,
          "presence": 16.3,
          "partial": false
        },
        {
          "week": "2026-10-18",
          "bucket": 1792281600,
          "matches": 184410,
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
          "matches": 215965,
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
          "matches": 258572,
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
          "matches": 262314,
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
          "matches": 241574,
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
          "matches": 242677,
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
          "matches": 253175,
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
          "matches": 210303,
          "wr": 46.6,
          "adjWr": 46.6,
          "pickRate": 15.2,
          "banRate": 1.6,
          "presence": 16.8,
          "partial": false
        }
      ],
      "movement": {
        "presenceDelta": 0.6,
        "wrDelta": 0.6,
        "presence": 16.8,
        "previousPresence": 16.3,
        "wr": 46.6,
        "matches": 210303,
        "weeks": 13,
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
            "matches": 50753,
            "confidence": "alta"
          },
          {
            "name": "Mina",
            "slug": "mina",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/vampirebat_card.webp",
            "wr": 51.3,
            "delta": 1.3,
            "matches": 144232,
            "confidence": "alta"
          },
          {
            "name": "Sinclair",
            "slug": "sinclair",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/magician_card.webp",
            "wr": 51.2,
            "delta": 1.2,
            "matches": 57065,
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
            "matches": 170305,
            "confidence": "alta"
          },
          {
            "name": "Rat King",
            "slug": "rat-king",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp",
            "wr": 39.8,
            "delta": -10.2,
            "matches": 188731,
            "confidence": "alta"
          },
          {
            "name": "Seven",
            "slug": "seven",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp",
            "wr": 40.5,
            "delta": -9.5,
            "matches": 132744,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 54,
          "delta": 2.4,
          "expected": 51.7,
          "matches": 94536,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 52.4,
          "delta": 2.3,
          "expected": 50.1,
          "matches": 13009,
          "confidence": "alta",
          "name": "Kelvin",
          "slug": "kelvin",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/kelvin_card.webp"
        },
        {
          "wr": 53.4,
          "delta": 2.3,
          "expected": 51.2,
          "matches": 21026,
          "confidence": "alta",
          "name": "Paige",
          "slug": "paige",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp"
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
          "matches": 227689,
          "wins": 108376,
          "losses": 119313,
          "bans": 20773,
          "decided": 227689,
          "wr": 47.6,
          "adjWr": 47.6,
          "pickRate": 16.5,
          "banRate": 2.1,
          "presence": 18.6,
          "confidence": "alta"
        },
        "d30": {
          "matches": 1068114,
          "wins": 499877,
          "losses": 568237,
          "bans": 86063,
          "decided": 1068114,
          "wr": 46.8,
          "adjWr": 46.8,
          "pickRate": 15.4,
          "banRate": 1.7,
          "presence": 17.1,
          "confidence": "alta"
        },
        "d90": {
          "matches": 2541236,
          "wins": 1183135,
          "losses": 1358101,
          "bans": 181550,
          "decided": 2541236,
          "wr": 46.6,
          "adjWr": 46.6,
          "pickRate": 15.2,
          "banRate": 1.9,
          "presence": 17.1,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-09-13",
          "bucket": 1789257600,
          "matches": 69149,
          "wr": 49.8,
          "adjWr": 49.8,
          "pickRate": 18.9,
          "banRate": 4.9,
          "presence": 23.8,
          "partial": false
        },
        {
          "week": "2026-09-20",
          "bucket": 1789862400,
          "matches": 69361,
          "wr": 48.6,
          "adjWr": 48.6,
          "pickRate": 18.3,
          "banRate": 4.1,
          "presence": 22.4,
          "partial": false
        },
        {
          "week": "2026-09-27",
          "bucket": 1790467200,
          "matches": 124369,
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
          "matches": 144070,
          "wr": 47,
          "adjWr": 47,
          "pickRate": 15.6,
          "banRate": 2.9,
          "presence": 18.5,
          "partial": false
        },
        {
          "week": "2026-10-11",
          "bucket": 1791676800,
          "matches": 177446,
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
          "matches": 213284,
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
          "matches": 244701,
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
          "matches": 254560,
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
          "matches": 261902,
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
          "matches": 240484,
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
          "matches": 254573,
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
          "matches": 271859,
          "wr": 47.5,
          "adjWr": 47.5,
          "pickRate": 16.2,
          "banRate": 1.8,
          "presence": 18,
          "partial": false
        },
        {
          "week": "2026-12-06",
          "bucket": 1796515200,
          "matches": 227689,
          "wr": 47.6,
          "adjWr": 47.6,
          "pickRate": 16.5,
          "banRate": 2.1,
          "presence": 18.6,
          "partial": false
        }
      ],
      "movement": {
        "presenceDelta": 1.9,
        "wrDelta": 1.2,
        "presence": 18.6,
        "previousPresence": 16.7,
        "wr": 47.6,
        "matches": 227689,
        "weeks": 13,
        "previousWeeks": 4
      },
      "counters": {
        "strong": [
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 52.5,
            "delta": 2.5,
            "matches": 64183,
            "confidence": "alta"
          },
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 52.2,
            "delta": 2.2,
            "matches": 56252,
            "confidence": "alta"
          },
          {
            "name": "Shiv",
            "slug": "shiv",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/shiv_card.webp",
            "wr": 52,
            "delta": 2,
            "matches": 139513,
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
            "matches": 179086,
            "confidence": "alta"
          },
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 40.4,
            "delta": -9.6,
            "matches": 150630,
            "confidence": "alta"
          },
          {
            "name": "Rat King",
            "slug": "rat-king",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp",
            "wr": 41.5,
            "delta": -8.5,
            "matches": 191529,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 53.9,
          "delta": 2.4,
          "expected": 51.5,
          "matches": 75294,
          "confidence": "alta",
          "name": "Paige",
          "slug": "paige",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp"
        },
        {
          "wr": 53,
          "delta": 2,
          "expected": 51,
          "matches": 61571,
          "confidence": "alta",
          "name": "Seven",
          "slug": "seven",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp"
        },
        {
          "wr": 53.7,
          "delta": 1.8,
          "expected": 52,
          "matches": 101184,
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
          "matches": 335586,
          "wins": 173448,
          "losses": 162138,
          "bans": 37450,
          "decided": 335586,
          "wr": 51.7,
          "adjWr": 51.7,
          "pickRate": 24.3,
          "banRate": 3.7,
          "presence": 28,
          "confidence": "alta"
        },
        "d30": {
          "matches": 1467581,
          "wins": 759906,
          "losses": 707675,
          "bans": 117404,
          "decided": 1467581,
          "wr": 51.8,
          "adjWr": 51.8,
          "pickRate": 21.2,
          "banRate": 2.3,
          "presence": 23.5,
          "confidence": "alta"
        },
        "d90": {
          "matches": 2887830,
          "wins": 1454216,
          "losses": 1433614,
          "bans": 198319,
          "decided": 2887830,
          "wr": 50.4,
          "adjWr": 50.4,
          "pickRate": 17.3,
          "banRate": 2,
          "presence": 19.3,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-09-13",
          "bucket": 1789257600,
          "matches": 112960,
          "wr": 51.6,
          "adjWr": 51.6,
          "pickRate": 30.9,
          "banRate": 14.6,
          "presence": 45.5,
          "partial": false
        },
        {
          "week": "2026-09-20",
          "bucket": 1789862400,
          "matches": 68649,
          "wr": 48,
          "adjWr": 48,
          "pickRate": 18.1,
          "banRate": 9.4,
          "presence": 27.5,
          "partial": false
        },
        {
          "week": "2026-09-27",
          "bucket": 1790467200,
          "matches": 95348,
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
          "matches": 103650,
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
          "matches": 122515,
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
          "matches": 170055,
          "wr": 47.4,
          "adjWr": 47.4,
          "pickRate": 11,
          "banRate": 2,
          "presence": 13,
          "partial": false
        },
        {
          "week": "2026-10-25",
          "bucket": 1792886400,
          "matches": 232139,
          "wr": 48.4,
          "adjWr": 48.4,
          "pickRate": 13.6,
          "banRate": 1.7,
          "presence": 15.3,
          "partial": false
        },
        {
          "week": "2026-11-01",
          "bucket": 1793491200,
          "matches": 322856,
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
          "matches": 297334,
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
          "matches": 267828,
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
          "matches": 335430,
          "wr": 51.9,
          "adjWr": 51.9,
          "pickRate": 20.1,
          "banRate": 1.4,
          "presence": 21.5,
          "partial": false
        },
        {
          "week": "2026-11-29",
          "bucket": 1795910400,
          "matches": 447151,
          "wr": 52.7,
          "adjWr": 52.7,
          "pickRate": 26.6,
          "banRate": 3.6,
          "presence": 30.2,
          "partial": false
        },
        {
          "week": "2026-12-06",
          "bucket": 1796515200,
          "matches": 335586,
          "wr": 51.7,
          "adjWr": 51.7,
          "pickRate": 24.3,
          "banRate": 3.7,
          "presence": 28,
          "partial": false
        }
      ],
      "movement": {
        "presenceDelta": 6.4,
        "wrDelta": 0.2,
        "presence": 28,
        "previousPresence": 21.7,
        "wr": 51.7,
        "matches": 335586,
        "weeks": 13,
        "previousWeeks": 4
      },
      "counters": {
        "strong": [
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 56.3,
            "delta": 6.3,
            "matches": 114942,
            "confidence": "alta"
          },
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 55.7,
            "delta": 5.7,
            "matches": 58961,
            "confidence": "alta"
          },
          {
            "name": "Sinclair",
            "slug": "sinclair",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/magician_card.webp",
            "wr": 55.2,
            "delta": 5.2,
            "matches": 57093,
            "confidence": "alta"
          }
        ],
        "weak": [
          {
            "name": "Graves",
            "slug": "graves",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp",
            "wr": 43.3,
            "delta": -6.7,
            "matches": 202404,
            "confidence": "alta"
          },
          {
            "name": "Rat King",
            "slug": "rat-king",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp",
            "wr": 43.9,
            "delta": -6.1,
            "matches": 218676,
            "confidence": "alta"
          },
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 44.3,
            "delta": -5.7,
            "matches": 112707,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 57.4,
          "delta": 4.5,
          "expected": 52.9,
          "matches": 72540,
          "confidence": "alta",
          "name": "Seven",
          "slug": "seven",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp"
        },
        {
          "wr": 56.8,
          "delta": 3.5,
          "expected": 53.4,
          "matches": 101917,
          "confidence": "alta",
          "name": "Paige",
          "slug": "paige",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp"
        },
        {
          "wr": 56.5,
          "delta": 3.4,
          "expected": 53.2,
          "matches": 96320,
          "confidence": "alta",
          "name": "Rat King",
          "slug": "rat-king",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp"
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
          "matches": 307719,
          "wins": 143767,
          "losses": 163952,
          "bans": 75052,
          "decided": 307719,
          "wr": 46.7,
          "adjWr": 46.7,
          "pickRate": 22.3,
          "banRate": 7.5,
          "presence": 29.8,
          "confidence": "alta"
        },
        "d30": {
          "matches": 1977041,
          "wins": 955280,
          "losses": 1021761,
          "bans": 479091,
          "decided": 1977041,
          "wr": 48.3,
          "adjWr": 48.3,
          "pickRate": 28.5,
          "banRate": 9.3,
          "presence": 37.8,
          "confidence": "alta"
        },
        "d90": {
          "matches": 5289020,
          "wins": 2620369,
          "losses": 2668651,
          "bans": 780520,
          "decided": 5289020,
          "wr": 49.5,
          "adjWr": 49.5,
          "pickRate": 31.7,
          "banRate": 8,
          "presence": 39.7,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-09-13",
          "bucket": 1789257600,
          "matches": 128805,
          "wr": 49.9,
          "adjWr": 49.9,
          "pickRate": 35.2,
          "banRate": 9.5,
          "presence": 44.7,
          "partial": false
        },
        {
          "week": "2026-09-20",
          "bucket": 1789862400,
          "matches": 124695,
          "wr": 48.6,
          "adjWr": 48.6,
          "pickRate": 32.9,
          "banRate": 8,
          "presence": 40.9,
          "partial": false
        },
        {
          "week": "2026-09-27",
          "bucket": 1790467200,
          "matches": 194911,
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
          "matches": 297573,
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
          "matches": 386262,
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
          "matches": 512575,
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
          "matches": 606033,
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
          "matches": 621748,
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
          "matches": 642396,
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
          "matches": 585960,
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
          "matches": 515005,
          "wr": 48.5,
          "adjWr": 48.5,
          "pickRate": 30.8,
          "banRate": 10.8,
          "presence": 41.6,
          "partial": false
        },
        {
          "week": "2026-11-29",
          "bucket": 1795910400,
          "matches": 387816,
          "wr": 46.3,
          "adjWr": 46.3,
          "pickRate": 23.1,
          "banRate": 8.7,
          "presence": 31.8,
          "partial": false
        },
        {
          "week": "2026-12-06",
          "bucket": 1796515200,
          "matches": 307719,
          "wr": 46.7,
          "adjWr": 46.7,
          "pickRate": 22.3,
          "banRate": 7.5,
          "presence": 29.8,
          "partial": false
        }
      ],
      "movement": {
        "presenceDelta": -10.8,
        "wrDelta": -1.9,
        "presence": 29.8,
        "previousPresence": 40.6,
        "wr": 46.7,
        "matches": 307719,
        "weeks": 13,
        "previousWeeks": 4
      },
      "counters": {
        "strong": [
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 55.4,
            "delta": 5.4,
            "matches": 137715,
            "confidence": "alta"
          },
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 55.3,
            "delta": 5.3,
            "matches": 119210,
            "confidence": "alta"
          },
          {
            "name": "Shiv",
            "slug": "shiv",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/shiv_card.webp",
            "wr": 54.9,
            "delta": 4.9,
            "matches": 274936,
            "confidence": "alta"
          }
        ],
        "weak": [
          {
            "name": "Graves",
            "slug": "graves",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp",
            "wr": 43.2,
            "delta": -6.8,
            "matches": 377793,
            "confidence": "alta"
          },
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 43.2,
            "delta": -6.8,
            "matches": 311471,
            "confidence": "alta"
          },
          {
            "name": "Rat King",
            "slug": "rat-king",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp",
            "wr": 44.8,
            "delta": -5.2,
            "matches": 388196,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 56.2,
          "delta": 3.3,
          "expected": 52.9,
          "matches": 146765,
          "confidence": "alta",
          "name": "Paige",
          "slug": "paige",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp"
        },
        {
          "wr": 56.2,
          "delta": 2.8,
          "expected": 53.4,
          "matches": 209109,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 55.4,
          "delta": 2.7,
          "expected": 52.7,
          "matches": 244784,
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
          "matches": 353345,
          "wins": 168300,
          "losses": 185045,
          "bans": 31746,
          "decided": 353345,
          "wr": 47.6,
          "adjWr": 47.6,
          "pickRate": 25.6,
          "banRate": 3.2,
          "presence": 28.8,
          "confidence": "alta"
        },
        "d30": {
          "matches": 1794231,
          "wins": 850021,
          "losses": 944210,
          "bans": 164278,
          "decided": 1794231,
          "wr": 47.4,
          "adjWr": 47.4,
          "pickRate": 25.9,
          "banRate": 3.2,
          "presence": 29.1,
          "confidence": "alta"
        },
        "d90": {
          "matches": 4448537,
          "wins": 2111450,
          "losses": 2337087,
          "bans": 373674,
          "decided": 4448537,
          "wr": 47.5,
          "adjWr": 47.5,
          "pickRate": 26.7,
          "banRate": 3.8,
          "presence": 30.5,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-09-13",
          "bucket": 1789257600,
          "matches": 93701,
          "wr": 48.8,
          "adjWr": 48.8,
          "pickRate": 25.6,
          "banRate": 2,
          "presence": 27.6,
          "partial": false
        },
        {
          "week": "2026-09-20",
          "bucket": 1789862400,
          "matches": 111350,
          "wr": 50.4,
          "adjWr": 50.4,
          "pickRate": 29.4,
          "banRate": 2.9,
          "presence": 32.3,
          "partial": false
        },
        {
          "week": "2026-09-27",
          "bucket": 1790467200,
          "matches": 176048,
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
          "matches": 240159,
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
          "matches": 325083,
          "wr": 47.5,
          "adjWr": 47.5,
          "pickRate": 26.4,
          "banRate": 4.5,
          "presence": 30.9,
          "partial": false
        },
        {
          "week": "2026-10-18",
          "bucket": 1792281600,
          "matches": 402401,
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
          "matches": 484903,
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
          "matches": 493739,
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
          "matches": 472164,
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
          "matches": 432074,
          "wr": 47.2,
          "adjWr": 47.2,
          "pickRate": 25.6,
          "banRate": 3.4,
          "presence": 29,
          "partial": false
        },
        {
          "week": "2026-11-22",
          "bucket": 1795305600,
          "matches": 429913,
          "wr": 47.3,
          "adjWr": 47.3,
          "pickRate": 25.7,
          "banRate": 3,
          "presence": 28.7,
          "partial": false
        },
        {
          "week": "2026-11-29",
          "bucket": 1795910400,
          "matches": 447737,
          "wr": 47.5,
          "adjWr": 47.5,
          "pickRate": 26.6,
          "banRate": 3.1,
          "presence": 29.7,
          "partial": false
        },
        {
          "week": "2026-12-06",
          "bucket": 1796515200,
          "matches": 353345,
          "wr": 47.6,
          "adjWr": 47.6,
          "pickRate": 25.6,
          "banRate": 3.2,
          "presence": 28.8,
          "partial": false
        }
      ],
      "movement": {
        "presenceDelta": -0.6,
        "wrDelta": 0.3,
        "presence": 28.8,
        "previousPresence": 29.4,
        "wr": 47.6,
        "matches": 353345,
        "weeks": 13,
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
            "matches": 85502,
            "confidence": "alta"
          },
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 52.8,
            "delta": 2.8,
            "matches": 168505,
            "confidence": "alta"
          },
          {
            "name": "Sinclair",
            "slug": "sinclair",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/magician_card.webp",
            "wr": 52.2,
            "delta": 2.2,
            "matches": 89167,
            "confidence": "alta"
          }
        ],
        "weak": [
          {
            "name": "Graves",
            "slug": "graves",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp",
            "wr": 39.6,
            "delta": -10.4,
            "matches": 325047,
            "confidence": "alta"
          },
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 40.4,
            "delta": -9.6,
            "matches": 197321,
            "confidence": "alta"
          },
          {
            "name": "Seven",
            "slug": "seven",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp",
            "wr": 41.6,
            "delta": -8.4,
            "matches": 245369,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 54.7,
          "delta": 3,
          "expected": 51.7,
          "matches": 108478,
          "confidence": "alta",
          "name": "Rat King",
          "slug": "rat-king",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp"
        },
        {
          "wr": 54.5,
          "delta": 2.1,
          "expected": 52.4,
          "matches": 180142,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 53.3,
          "delta": 1.8,
          "expected": 51.5,
          "matches": 169151,
          "confidence": "alta",
          "name": "Seven",
          "slug": "seven",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp"
        }
      ]
    }
  ]
};
