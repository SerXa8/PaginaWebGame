// Generado automáticamente por updateDeadlock.js el 2026-12-28T14:58:29.796Z
// Fuente: https://deadlock-api.com (proyecto no oficial)
const deadlockMetaData = {
  "updatedAt": "2026-12-28T14:58:29.796Z",
  "source": "https://deadlock-api.com",
  "heroCount": 44,
  "coverage": {
    "matches": 19753449,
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
      "presence": 62.8,
      "previousPresence": 47.3,
      "presenceDelta": 15.5,
      "wr": 46.8,
      "matches": 832040,
      "previousWeeks": 4
    },
    "topPick": {
      "name": "Shiv",
      "slug": "shiv",
      "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/shiv_card.webp",
      "value": 57.1,
      "matches": 755144
    },
    "topBan": {
      "name": "Deadman Danny",
      "slug": "deadman-danny",
      "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/deadpack_card.webp",
      "value": 20.9,
      "matches": 236449
    },
    "topWr": {
      "name": "Graves",
      "slug": "graves",
      "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp",
      "value": 56.8,
      "matches": 2861630
    },
    "topRiser": {
      "name": "Shiv",
      "slug": "shiv",
      "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/shiv_card.webp",
      "value": 15.5,
      "matches": 832040
    },
    "topFaller": {
      "name": "Lady Geist",
      "slug": "lady-geist",
      "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/spectre_card.webp",
      "value": -7.7,
      "matches": 368391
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
          "matches": 463811,
          "wins": 241915,
          "losses": 221896,
          "bans": 35353,
          "decided": 463811,
          "wr": 52.2,
          "adjWr": 52.2,
          "pickRate": 35.1,
          "banRate": 3,
          "presence": 38.1,
          "confidence": "alta"
        },
        "d30": {
          "matches": 2373112,
          "wins": 1227208,
          "losses": 1145904,
          "bans": 199131,
          "decided": 2373112,
          "wr": 51.7,
          "adjWr": 51.7,
          "pickRate": 34.3,
          "banRate": 3.1,
          "presence": 37.4,
          "confidence": "alta"
        },
        "d90": {
          "matches": 6418821,
          "wins": 3315674,
          "losses": 3103147,
          "bans": 452509,
          "decided": 6418821,
          "wr": 51.7,
          "adjWr": 51.7,
          "pickRate": 32.5,
          "banRate": 3.2,
          "presence": 35.7,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-10-04",
          "bucket": 1791072000,
          "matches": 250497,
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
          "matches": 332405,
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
          "matches": 420081,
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
          "matches": 532329,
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
          "matches": 619906,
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
          "matches": 613640,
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
          "matches": 592905,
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
          "matches": 578346,
          "wr": 51.3,
          "adjWr": 51.3,
          "pickRate": 33.9,
          "banRate": 3.1,
          "presence": 37,
          "partial": false
        },
        {
          "week": "2026-11-29",
          "bucket": 1795910400,
          "matches": 605031,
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
          "matches": 587942,
          "wr": 51.6,
          "adjWr": 51.6,
          "pickRate": 34.6,
          "banRate": 3.1,
          "presence": 37.7,
          "partial": false
        },
        {
          "week": "2026-12-13",
          "bucket": 1797120000,
          "matches": 550555,
          "wr": 51.5,
          "adjWr": 51.5,
          "pickRate": 33.5,
          "banRate": 3.1,
          "presence": 36.6,
          "partial": false
        },
        {
          "week": "2026-12-20",
          "bucket": 1797724800,
          "matches": 504026,
          "wr": 52.1,
          "adjWr": 52.1,
          "pickRate": 34.7,
          "banRate": 3,
          "presence": 37.7,
          "partial": false
        },
        {
          "week": "2026-12-27",
          "bucket": 1798329600,
          "matches": 76827,
          "wr": 52,
          "adjWr": 52,
          "pickRate": 34.5,
          "banRate": 3.1,
          "presence": 37.6,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": 0.5,
        "wrDelta": 0.6,
        "presence": 37.7,
        "previousPresence": 37.3,
        "wr": 52.1,
        "matches": 504026,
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
            "matches": 139186,
            "confidence": "alta"
          },
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 57.1,
            "delta": 7.1,
            "matches": 184462,
            "confidence": "alta"
          },
          {
            "name": "Sinclair",
            "slug": "sinclair",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/magician_card.webp",
            "wr": 56.4,
            "delta": 6.4,
            "matches": 134545,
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
            "matches": 465920,
            "confidence": "alta"
          },
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 45.4,
            "delta": -4.6,
            "matches": 350131,
            "confidence": "alta"
          },
          {
            "name": "Seven",
            "slug": "seven",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp",
            "wr": 45.5,
            "delta": -4.5,
            "matches": 392830,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 58.8,
          "delta": 5,
          "expected": 53.8,
          "matches": 150070,
          "confidence": "alta",
          "name": "Rat King",
          "slug": "rat-king",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp"
        },
        {
          "wr": 58.9,
          "delta": 4.4,
          "expected": 54.5,
          "matches": 224304,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 58.3,
          "delta": 4.3,
          "expected": 54.1,
          "matches": 190014,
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
          "matches": 360449,
          "wins": 181871,
          "losses": 178578,
          "bans": 115129,
          "decided": 360449,
          "wr": 50.5,
          "adjWr": 50.5,
          "pickRate": 27.2,
          "banRate": 9.7,
          "presence": 36.9,
          "confidence": "alta"
        },
        "d30": {
          "matches": 1768930,
          "wins": 879316,
          "losses": 889614,
          "bans": 675553,
          "decided": 1768930,
          "wr": 49.7,
          "adjWr": 49.7,
          "pickRate": 25.6,
          "banRate": 10.5,
          "presence": 36.1,
          "confidence": "alta"
        },
        "d90": {
          "matches": 5485340,
          "wins": 2713836,
          "losses": 2771504,
          "bans": 1573588,
          "decided": 5485340,
          "wr": 49.5,
          "adjWr": 49.5,
          "pickRate": 27.8,
          "banRate": 11.2,
          "presence": 39,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-10-04",
          "bucket": 1791072000,
          "matches": 268734,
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
          "matches": 352820,
          "wr": 49.2,
          "adjWr": 49.2,
          "pickRate": 28.2,
          "banRate": 10.7,
          "presence": 38.9,
          "partial": false
        },
        {
          "week": "2026-10-18",
          "bucket": 1792281600,
          "matches": 432315,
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
          "matches": 513997,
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
          "matches": 471391,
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
          "matches": 532764,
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
          "matches": 520677,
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
          "matches": 514170,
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
          "matches": 421793,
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
          "matches": 421573,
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
          "matches": 433590,
          "wr": 50.1,
          "adjWr": 50.1,
          "pickRate": 26.4,
          "banRate": 10,
          "presence": 36.4,
          "partial": false
        },
        {
          "week": "2026-12-20",
          "bucket": 1797724800,
          "matches": 397439,
          "wr": 50.4,
          "adjWr": 50.4,
          "pickRate": 27.3,
          "banRate": 9.6,
          "presence": 36.9,
          "partial": false
        },
        {
          "week": "2026-12-27",
          "bucket": 1798329600,
          "matches": 60049,
          "wr": 50.7,
          "adjWr": 50.7,
          "pickRate": 26.9,
          "banRate": 10,
          "presence": 36.9,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": -0.9,
        "wrDelta": 1,
        "presence": 36.9,
        "previousPresence": 37.8,
        "wr": 50.4,
        "matches": 397439,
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
            "matches": 113516,
            "confidence": "alta"
          },
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 55,
            "delta": 5,
            "matches": 185354,
            "confidence": "alta"
          },
          {
            "name": "Mina",
            "slug": "mina",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/vampirebat_card.webp",
            "wr": 54.4,
            "delta": 4.4,
            "matches": 382533,
            "confidence": "alta"
          }
        ],
        "weak": [
          {
            "name": "Graves",
            "slug": "graves",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp",
            "wr": 41.5,
            "delta": -8.5,
            "matches": 422479,
            "confidence": "alta"
          },
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 42.6,
            "delta": -7.4,
            "matches": 264140,
            "confidence": "alta"
          },
          {
            "name": "Seven",
            "slug": "seven",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp",
            "wr": 43.8,
            "delta": -6.2,
            "matches": 322295,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 57.4,
          "delta": 4,
          "expected": 53.4,
          "matches": 208533,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 56.7,
          "delta": 3.8,
          "expected": 53,
          "matches": 178977,
          "confidence": "alta",
          "name": "Paige",
          "slug": "paige",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp"
        },
        {
          "wr": 56.2,
          "delta": 3.5,
          "expected": 52.7,
          "matches": 188631,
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
          "matches": 113697,
          "wins": 60800,
          "losses": 52897,
          "bans": 43268,
          "decided": 113697,
          "wr": 53.5,
          "adjWr": 53.5,
          "pickRate": 8.6,
          "banRate": 3.6,
          "presence": 12.2,
          "confidence": "alta"
        },
        "d30": {
          "matches": 556876,
          "wins": 296709,
          "losses": 260167,
          "bans": 298327,
          "decided": 556876,
          "wr": 53.3,
          "adjWr": 53.3,
          "pickRate": 8.1,
          "banRate": 4.6,
          "presence": 12.7,
          "confidence": "alta"
        },
        "d90": {
          "matches": 2772376,
          "wins": 1491458,
          "losses": 1280918,
          "bans": 674633,
          "decided": 2772376,
          "wr": 53.8,
          "adjWr": 53.8,
          "pickRate": 14,
          "banRate": 4.8,
          "presence": 18.8,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-10-04",
          "bucket": 1791072000,
          "matches": 432206,
          "wr": 50,
          "adjWr": 50,
          "pickRate": 45.9,
          "banRate": 0,
          "presence": 45.9,
          "partial": false
        },
        {
          "week": "2026-10-11",
          "bucket": 1791676800,
          "matches": 425579,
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
          "matches": 243440,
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
          "matches": 241809,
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
          "matches": 228100,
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
          "matches": 239245,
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
          "matches": 228146,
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
          "matches": 187560,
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
          "matches": 135414,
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
          "matches": 134146,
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
          "matches": 133506,
          "wr": 53.7,
          "adjWr": 53.7,
          "pickRate": 8.1,
          "banRate": 4,
          "presence": 12.1,
          "partial": false
        },
        {
          "week": "2026-12-20",
          "bucket": 1797724800,
          "matches": 122909,
          "wr": 53.4,
          "adjWr": 53.4,
          "pickRate": 8.4,
          "banRate": 3.6,
          "presence": 12,
          "partial": false
        },
        {
          "week": "2026-12-27",
          "bucket": 1798329600,
          "matches": 20316,
          "wr": 54,
          "adjWr": 54,
          "pickRate": 9.1,
          "banRate": 3.8,
          "presence": 12.9,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": -2.6,
        "wrDelta": -0.2,
        "presence": 12,
        "previousPresence": 14.6,
        "wr": 53.4,
        "matches": 122909,
        "weeks": 12,
        "previousWeeks": 4
      },
      "counters": {
        "strong": [
          {
            "name": "Solomon",
            "slug": "solomon",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/chessmaster_card.webp",
            "wr": 59.2,
            "delta": 9.2,
            "matches": 115602,
            "confidence": "alta"
          },
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 59.2,
            "delta": 9.2,
            "matches": 92277,
            "confidence": "alta"
          },
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 59.2,
            "delta": 9.2,
            "matches": 61352,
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
            "matches": 268819,
            "confidence": "alta"
          },
          {
            "name": "Seven",
            "slug": "seven",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp",
            "wr": 47.5,
            "delta": -2.5,
            "matches": 165208,
            "confidence": "alta"
          },
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 47.5,
            "delta": -2.5,
            "matches": 150179,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 61.1,
          "delta": 5.6,
          "expected": 55.5,
          "matches": 111092,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 59.2,
          "delta": 5.5,
          "expected": 53.7,
          "matches": 26413,
          "confidence": "alta",
          "name": "Kelvin",
          "slug": "kelvin",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/kelvin_card.webp"
        },
        {
          "wr": 60.6,
          "delta": 5.5,
          "expected": 55.1,
          "matches": 74399,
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
          "matches": 604728,
          "wins": 290589,
          "losses": 314139,
          "bans": 161673,
          "decided": 604728,
          "wr": 48.1,
          "adjWr": 48.1,
          "pickRate": 45.7,
          "banRate": 13.6,
          "presence": 59.3,
          "confidence": "alta"
        },
        "d30": {
          "matches": 3087205,
          "wins": 1488080,
          "losses": 1599125,
          "bans": 811803,
          "decided": 3087205,
          "wr": 48.2,
          "adjWr": 48.2,
          "pickRate": 44.7,
          "banRate": 12.6,
          "presence": 57.3,
          "confidence": "alta"
        },
        "d90": {
          "matches": 8037334,
          "wins": 3881430,
          "losses": 4155904,
          "bans": 1667817,
          "decided": 8037334,
          "wr": 48.3,
          "adjWr": 48.3,
          "pickRate": 40.7,
          "banRate": 11.9,
          "presence": 52.6,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-10-04",
          "bucket": 1791072000,
          "matches": 348484,
          "wr": 47.7,
          "adjWr": 47.7,
          "pickRate": 37,
          "banRate": 12.4,
          "presence": 49.4,
          "partial": false
        },
        {
          "week": "2026-10-11",
          "bucket": 1791676800,
          "matches": 431020,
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
          "matches": 537313,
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
          "matches": 635480,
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
          "matches": 723347,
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
          "matches": 721768,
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
          "matches": 699851,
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
          "matches": 710536,
          "wr": 48.4,
          "adjWr": 48.4,
          "pickRate": 41.7,
          "banRate": 10.6,
          "presence": 52.3,
          "partial": false
        },
        {
          "week": "2026-11-29",
          "bucket": 1795910400,
          "matches": 748631,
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
          "matches": 761156,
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
          "matches": 751683,
          "wr": 48.2,
          "adjWr": 48.2,
          "pickRate": 45.8,
          "banRate": 13.1,
          "presence": 58.9,
          "partial": false
        },
        {
          "week": "2026-12-20",
          "bucket": 1797724800,
          "matches": 665260,
          "wr": 48.1,
          "adjWr": 48.1,
          "pickRate": 45.7,
          "banRate": 13.5,
          "presence": 59.2,
          "partial": false
        },
        {
          "week": "2026-12-27",
          "bucket": 1798329600,
          "matches": 101426,
          "wr": 48.1,
          "adjWr": 48.1,
          "pickRate": 45.5,
          "banRate": 14.2,
          "presence": 59.7,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": 3.6,
        "wrDelta": -0.2,
        "presence": 59.2,
        "previousPresence": 55.7,
        "wr": 48.1,
        "matches": 665260,
        "weeks": 12,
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
            "matches": 151723,
            "confidence": "alta"
          },
          {
            "name": "Mina",
            "slug": "mina",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/vampirebat_card.webp",
            "wr": 53.3,
            "delta": 3.3,
            "matches": 567183,
            "confidence": "alta"
          },
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 53.2,
            "delta": 3.2,
            "matches": 274498,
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
            "matches": 375210,
            "confidence": "alta"
          },
          {
            "name": "Graves",
            "slug": "graves",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp",
            "wr": 42.3,
            "delta": -7.7,
            "matches": 630650,
            "confidence": "alta"
          },
          {
            "name": "Rat King",
            "slug": "rat-king",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp",
            "wr": 42.5,
            "delta": -7.5,
            "matches": 621380,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 56.4,
          "delta": 3.6,
          "expected": 52.8,
          "matches": 254205,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 53.9,
          "delta": 1.9,
          "expected": 52,
          "matches": 288189,
          "confidence": "alta",
          "name": "Seven",
          "slug": "seven",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp"
        },
        {
          "wr": 53.5,
          "delta": 1.4,
          "expected": 52.1,
          "matches": 291695,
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
          "matches": 482303,
          "wins": 235578,
          "losses": 246725,
          "bans": 30049,
          "decided": 482303,
          "wr": 48.8,
          "adjWr": 48.8,
          "pickRate": 36.4,
          "banRate": 2.5,
          "presence": 38.9,
          "confidence": "alta"
        },
        "d30": {
          "matches": 2588083,
          "wins": 1265288,
          "losses": 1322795,
          "bans": 171876,
          "decided": 2588083,
          "wr": 48.9,
          "adjWr": 48.9,
          "pickRate": 37.5,
          "banRate": 2.7,
          "presence": 40.2,
          "confidence": "alta"
        },
        "d90": {
          "matches": 7107776,
          "wins": 3451183,
          "losses": 3656593,
          "bans": 372148,
          "decided": 7107776,
          "wr": 48.6,
          "adjWr": 48.6,
          "pickRate": 36,
          "banRate": 2.6,
          "presence": 38.6,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-10-04",
          "bucket": 1791072000,
          "matches": 282016,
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
          "matches": 381682,
          "wr": 46.8,
          "adjWr": 46.8,
          "pickRate": 30.5,
          "banRate": 2.5,
          "presence": 33,
          "partial": false
        },
        {
          "week": "2026-10-18",
          "bucket": 1792281600,
          "matches": 469270,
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
          "matches": 571229,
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
          "matches": 658818,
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
          "matches": 690331,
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
          "matches": 670991,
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
          "matches": 679365,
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
          "matches": 668143,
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
          "matches": 645157,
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
          "matches": 611557,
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
          "matches": 532370,
          "wr": 48.8,
          "adjWr": 48.8,
          "pickRate": 36.6,
          "banRate": 2.5,
          "presence": 39.1,
          "partial": false
        },
        {
          "week": "2026-12-27",
          "bucket": 1798329600,
          "matches": 79135,
          "wr": 48.9,
          "adjWr": 48.9,
          "pickRate": 35.5,
          "banRate": 2.4,
          "presence": 37.9,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": -1.9,
        "wrDelta": -0.1,
        "presence": 39.1,
        "previousPresence": 41,
        "wr": 48.8,
        "matches": 532370,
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
            "matches": 155258,
            "confidence": "alta"
          },
          {
            "name": "Sinclair",
            "slug": "sinclair",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/magician_card.webp",
            "wr": 54,
            "delta": 4,
            "matches": 149958,
            "confidence": "alta"
          },
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 53.8,
            "delta": 3.8,
            "matches": 165300,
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
            "matches": 534773,
            "confidence": "alta"
          },
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 42.2,
            "delta": -7.8,
            "matches": 431543,
            "confidence": "alta"
          },
          {
            "name": "Seven",
            "slug": "seven",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp",
            "wr": 42.6,
            "delta": -7.4,
            "matches": 506946,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 56.1,
          "delta": 3.6,
          "expected": 52.5,
          "matches": 220344,
          "confidence": "alta",
          "name": "Paige",
          "slug": "paige",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp"
        },
        {
          "wr": 55.4,
          "delta": 3.2,
          "expected": 52.2,
          "matches": 223923,
          "confidence": "alta",
          "name": "Seven",
          "slug": "seven",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp"
        },
        {
          "wr": 55.3,
          "delta": 3,
          "expected": 52.3,
          "matches": 203594,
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
          "matches": 256431,
          "wins": 126337,
          "losses": 130094,
          "bans": 31385,
          "decided": 256431,
          "wr": 49.3,
          "adjWr": 49.3,
          "pickRate": 19.4,
          "banRate": 2.6,
          "presence": 22,
          "confidence": "alta"
        },
        "d30": {
          "matches": 1419442,
          "wins": 702060,
          "losses": 717382,
          "bans": 157331,
          "decided": 1419442,
          "wr": 49.5,
          "adjWr": 49.5,
          "pickRate": 20.5,
          "banRate": 2.4,
          "presence": 22.9,
          "confidence": "alta"
        },
        "d90": {
          "matches": 3444384,
          "wins": 1674981,
          "losses": 1769403,
          "bans": 330887,
          "decided": 3444384,
          "wr": 48.6,
          "adjWr": 48.6,
          "pickRate": 17.4,
          "banRate": 2.4,
          "presence": 19.8,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-10-04",
          "bucket": 1791072000,
          "matches": 161673,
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
          "matches": 181664,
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
          "matches": 208293,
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
          "matches": 250458,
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
          "matches": 293627,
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
          "matches": 293062,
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
          "matches": 271596,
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
          "matches": 285603,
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
          "matches": 360930,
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
          "matches": 375250,
          "wr": 49.6,
          "adjWr": 49.6,
          "pickRate": 22.1,
          "banRate": 2.5,
          "presence": 24.6,
          "partial": false
        },
        {
          "week": "2026-12-13",
          "bucket": 1797120000,
          "matches": 329690,
          "wr": 49.5,
          "adjWr": 49.5,
          "pickRate": 20.1,
          "banRate": 2.6,
          "presence": 22.7,
          "partial": false
        },
        {
          "week": "2026-12-20",
          "bucket": 1797724800,
          "matches": 282252,
          "wr": 49.2,
          "adjWr": 49.2,
          "pickRate": 19.4,
          "banRate": 2.6,
          "presence": 22,
          "partial": false
        },
        {
          "week": "2026-12-27",
          "bucket": 1798329600,
          "matches": 43494,
          "wr": 49.8,
          "adjWr": 49.8,
          "pickRate": 19.5,
          "banRate": 2.7,
          "presence": 22.2,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": -0.1,
        "wrDelta": 0,
        "presence": 22,
        "previousPresence": 22.1,
        "wr": 49.2,
        "matches": 282252,
        "weeks": 12,
        "previousWeeks": 4
      },
      "counters": {
        "strong": [
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 55.3,
            "delta": 5.3,
            "matches": 73522,
            "confidence": "alta"
          },
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 54,
            "delta": 4,
            "matches": 93215,
            "confidence": "alta"
          },
          {
            "name": "Mina",
            "slug": "mina",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/vampirebat_card.webp",
            "wr": 53.4,
            "delta": 3.4,
            "matches": 228454,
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
            "matches": 249233,
            "confidence": "alta"
          },
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 42.4,
            "delta": -7.6,
            "matches": 174852,
            "confidence": "alta"
          },
          {
            "name": "Seven",
            "slug": "seven",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp",
            "wr": 43.6,
            "delta": -6.4,
            "matches": 202302,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 55.3,
          "delta": 3,
          "expected": 52.3,
          "matches": 87596,
          "confidence": "alta",
          "name": "Rat King",
          "slug": "rat-king",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp"
        },
        {
          "wr": 55.5,
          "delta": 2.6,
          "expected": 52.9,
          "matches": 108372,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 54.7,
          "delta": 2.5,
          "expected": 52.2,
          "matches": 133262,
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
          "matches": 436723,
          "wins": 215126,
          "losses": 221597,
          "bans": 35881,
          "decided": 436723,
          "wr": 49.3,
          "adjWr": 49.3,
          "pickRate": 33,
          "banRate": 3,
          "presence": 36,
          "confidence": "alta"
        },
        "d30": {
          "matches": 2290174,
          "wins": 1117306,
          "losses": 1172868,
          "bans": 205056,
          "decided": 2290174,
          "wr": 48.8,
          "adjWr": 48.8,
          "pickRate": 33.1,
          "banRate": 3.2,
          "presence": 36.3,
          "confidence": "alta"
        },
        "d90": {
          "matches": 6457395,
          "wins": 3120264,
          "losses": 3337131,
          "bans": 615084,
          "decided": 6457395,
          "wr": 48.3,
          "adjWr": 48.3,
          "pickRate": 32.7,
          "banRate": 4.4,
          "presence": 37.1,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-10-04",
          "bucket": 1791072000,
          "matches": 312103,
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
          "matches": 427261,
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
          "matches": 530275,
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
          "matches": 603817,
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
          "matches": 571918,
          "wr": 47.9,
          "adjWr": 47.9,
          "pickRate": 32,
          "banRate": 5.4,
          "presence": 37.4,
          "partial": false
        },
        {
          "week": "2026-11-08",
          "bucket": 1794096000,
          "matches": 540665,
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
          "matches": 525234,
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
          "matches": 538496,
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
          "matches": 597982,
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
          "matches": 569517,
          "wr": 48.8,
          "adjWr": 48.8,
          "pickRate": 33.6,
          "banRate": 3.2,
          "presence": 36.8,
          "partial": false
        },
        {
          "week": "2026-12-13",
          "bucket": 1797120000,
          "matches": 528028,
          "wr": 48.5,
          "adjWr": 48.5,
          "pickRate": 32.2,
          "banRate": 3.2,
          "presence": 35.4,
          "partial": false
        },
        {
          "week": "2026-12-20",
          "bucket": 1797724800,
          "matches": 475867,
          "wr": 49.2,
          "adjWr": 49.2,
          "pickRate": 32.7,
          "banRate": 3,
          "presence": 35.7,
          "partial": false
        },
        {
          "week": "2026-12-27",
          "bucket": 1798329600,
          "matches": 74702,
          "wr": 48.8,
          "adjWr": 48.8,
          "pickRate": 33.5,
          "banRate": 3.1,
          "presence": 36.6,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": -0.4,
        "wrDelta": 0.8,
        "presence": 35.7,
        "previousPresence": 36.1,
        "wr": 49.2,
        "matches": 475867,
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
            "matches": 215771,
            "confidence": "alta"
          },
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 53.8,
            "delta": 3.8,
            "matches": 132808,
            "confidence": "alta"
          },
          {
            "name": "Mina",
            "slug": "mina",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/vampirebat_card.webp",
            "wr": 53.5,
            "delta": 3.5,
            "matches": 493201,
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
            "matches": 322235,
            "confidence": "alta"
          },
          {
            "name": "Rat King",
            "slug": "rat-king",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp",
            "wr": 42.1,
            "delta": -7.9,
            "matches": 521635,
            "confidence": "alta"
          },
          {
            "name": "Graves",
            "slug": "graves",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp",
            "wr": 42.2,
            "delta": -7.8,
            "matches": 525318,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 55.8,
          "delta": 3,
          "expected": 52.8,
          "matches": 256235,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 54.1,
          "delta": 2,
          "expected": 52.1,
          "matches": 264487,
          "confidence": "alta",
          "name": "Rat King",
          "slug": "rat-king",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp"
        },
        {
          "wr": 54.1,
          "delta": 1.8,
          "expected": 52.4,
          "matches": 222292,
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
          "matches": 236449,
          "wins": 120591,
          "losses": 115858,
          "bans": 248593,
          "decided": 236449,
          "wr": 51,
          "adjWr": 51,
          "pickRate": 17.9,
          "banRate": 20.9,
          "presence": 38.8,
          "confidence": "alta"
        },
        "d30": {
          "matches": 1281555,
          "wins": 657531,
          "losses": 624024,
          "bans": 1479857,
          "decided": 1281555,
          "wr": 51.3,
          "adjWr": 51.3,
          "pickRate": 18.6,
          "banRate": 22.9,
          "presence": 41.5,
          "confidence": "alta"
        },
        "d90": {
          "matches": 5100218,
          "wins": 2616528,
          "losses": 2483690,
          "bans": 2828197,
          "decided": 5100218,
          "wr": 51.3,
          "adjWr": 51.3,
          "pickRate": 25.8,
          "banRate": 20.1,
          "presence": 45.9,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-10-11",
          "bucket": 1791676800,
          "matches": 606093,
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
          "matches": 844629,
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
          "matches": 692359,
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
          "matches": 512307,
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
          "matches": 446460,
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
          "matches": 384901,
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
          "matches": 358697,
          "wr": 53.1,
          "adjWr": 53.1,
          "pickRate": 21.1,
          "banRate": 25.7,
          "presence": 46.8,
          "partial": false
        },
        {
          "week": "2026-11-29",
          "bucket": 1795910400,
          "matches": 340400,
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
          "matches": 315292,
          "wr": 51.1,
          "adjWr": 51.1,
          "pickRate": 18.6,
          "banRate": 23.3,
          "presence": 41.9,
          "partial": false
        },
        {
          "week": "2026-12-13",
          "bucket": 1797120000,
          "matches": 298699,
          "wr": 51.4,
          "adjWr": 51.4,
          "pickRate": 18.2,
          "banRate": 22.4,
          "presence": 40.6,
          "partial": false
        },
        {
          "week": "2026-12-20",
          "bucket": 1797724800,
          "matches": 262014,
          "wr": 51,
          "adjWr": 51,
          "pickRate": 18,
          "banRate": 21.1,
          "presence": 39.1,
          "partial": false
        },
        {
          "week": "2026-12-27",
          "bucket": 1798329600,
          "matches": 38367,
          "wr": 51.2,
          "adjWr": 51.2,
          "pickRate": 17.2,
          "banRate": 20.7,
          "presence": 37.9,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": -4.2,
        "wrDelta": -0.8,
        "presence": 39.1,
        "previousPresence": 43.3,
        "wr": 51,
        "matches": 262014,
        "weeks": 11,
        "previousWeeks": 4
      },
      "counters": {
        "strong": [
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 57.2,
            "delta": 7.2,
            "matches": 103109,
            "confidence": "alta"
          },
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 57,
            "delta": 7,
            "matches": 168111,
            "confidence": "alta"
          },
          {
            "name": "The Doorman",
            "slug": "the-doorman",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/doorman_card.webp",
            "wr": 56.1,
            "delta": 6.1,
            "matches": 154767,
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
            "matches": 371702,
            "confidence": "alta"
          },
          {
            "name": "Rat King",
            "slug": "rat-king",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp",
            "wr": 45.1,
            "delta": -4.9,
            "matches": 458189,
            "confidence": "alta"
          },
          {
            "name": "Seven",
            "slug": "seven",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp",
            "wr": 45.2,
            "delta": -4.8,
            "matches": 306480,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 59.4,
          "delta": 5.1,
          "expected": 54.3,
          "matches": 175010,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 56.1,
          "delta": 3.6,
          "expected": 52.5,
          "matches": 150829,
          "confidence": "alta",
          "name": "Victor",
          "slug": "victor",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/frank_card.webp"
        },
        {
          "wr": 56.9,
          "delta": 3.4,
          "expected": 53.5,
          "matches": 133574,
          "confidence": "alta",
          "name": "Seven",
          "slug": "seven",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp"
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
          "matches": 647649,
          "wins": 337991,
          "losses": 309658,
          "bans": 98171,
          "decided": 647649,
          "wr": 52.2,
          "adjWr": 52.2,
          "pickRate": 48.9,
          "banRate": 8.2,
          "presence": 57.1,
          "confidence": "alta"
        },
        "d30": {
          "matches": 3292005,
          "wins": 1709266,
          "losses": 1582739,
          "bans": 487494,
          "decided": 3292005,
          "wr": 51.9,
          "adjWr": 51.9,
          "pickRate": 47.7,
          "banRate": 7.6,
          "presence": 55.3,
          "confidence": "alta"
        },
        "d90": {
          "matches": 8464952,
          "wins": 4309925,
          "losses": 4155027,
          "bans": 956255,
          "decided": 8464952,
          "wr": 50.9,
          "adjWr": 50.9,
          "pickRate": 42.9,
          "banRate": 6.8,
          "presence": 49.7,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-10-04",
          "bucket": 1791072000,
          "matches": 355739,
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
          "matches": 443486,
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
          "matches": 543622,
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
          "matches": 657591,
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
          "matches": 790309,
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
          "matches": 772982,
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
          "matches": 719827,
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
          "matches": 727885,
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
          "matches": 800683,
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
          "matches": 817067,
          "wr": 51.9,
          "adjWr": 51.9,
          "pickRate": 48.1,
          "banRate": 7.5,
          "presence": 55.6,
          "partial": false
        },
        {
          "week": "2026-12-13",
          "bucket": 1797120000,
          "matches": 798903,
          "wr": 51.9,
          "adjWr": 51.9,
          "pickRate": 48.7,
          "banRate": 8,
          "presence": 56.7,
          "partial": false
        },
        {
          "week": "2026-12-20",
          "bucket": 1797724800,
          "matches": 704270,
          "wr": 52.1,
          "adjWr": 52.1,
          "pickRate": 48.4,
          "banRate": 8.2,
          "presence": 56.6,
          "partial": false
        },
        {
          "week": "2026-12-27",
          "bucket": 1798329600,
          "matches": 110730,
          "wr": 52.3,
          "adjWr": 52.3,
          "pickRate": 49.7,
          "banRate": 8.3,
          "presence": 58,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": 3.3,
        "wrDelta": 0.6,
        "presence": 56.6,
        "previousPresence": 53.3,
        "wr": 52.1,
        "matches": 704270,
        "weeks": 12,
        "previousWeeks": 4
      },
      "counters": {
        "strong": [
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 57.2,
            "delta": 7.2,
            "matches": 197082,
            "confidence": "alta"
          },
          {
            "name": "Sinclair",
            "slug": "sinclair",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/magician_card.webp",
            "wr": 56.4,
            "delta": 6.4,
            "matches": 181678,
            "confidence": "alta"
          },
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 56.3,
            "delta": 6.3,
            "matches": 228464,
            "confidence": "alta"
          }
        ],
        "weak": [
          {
            "name": "Graves",
            "slug": "graves",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp",
            "wr": 43.8,
            "delta": -6.2,
            "matches": 615139,
            "confidence": "alta"
          },
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 44.7,
            "delta": -5.3,
            "matches": 457569,
            "confidence": "alta"
          },
          {
            "name": "Seven",
            "slug": "seven",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp",
            "wr": 45.4,
            "delta": -4.6,
            "matches": 584408,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 58.3,
          "delta": 5,
          "expected": 53.3,
          "matches": 284567,
          "confidence": "alta",
          "name": "Seven",
          "slug": "seven",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp"
        },
        {
          "wr": 58.1,
          "delta": 4.7,
          "expected": 53.4,
          "matches": 255523,
          "confidence": "alta",
          "name": "Rat King",
          "slug": "rat-king",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp"
        },
        {
          "wr": 58,
          "delta": 4.4,
          "expected": 53.7,
          "matches": 280064,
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
          "matches": 378198,
          "wins": 197316,
          "losses": 180882,
          "bans": 45045,
          "decided": 378198,
          "wr": 52.2,
          "adjWr": 52.2,
          "pickRate": 28.6,
          "banRate": 3.8,
          "presence": 32.4,
          "confidence": "alta"
        },
        "d30": {
          "matches": 1980045,
          "wins": 1037887,
          "losses": 942158,
          "bans": 219133,
          "decided": 1980045,
          "wr": 52.4,
          "adjWr": 52.4,
          "pickRate": 28.7,
          "banRate": 3.4,
          "presence": 32.1,
          "confidence": "alta"
        },
        "d90": {
          "matches": 5022037,
          "wins": 2608711,
          "losses": 2413326,
          "bans": 440096,
          "decided": 5022037,
          "wr": 51.9,
          "adjWr": 51.9,
          "pickRate": 25.4,
          "banRate": 3.1,
          "presence": 28.5,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-10-04",
          "bucket": 1791072000,
          "matches": 222905,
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
          "matches": 270476,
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
          "matches": 320452,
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
          "matches": 356461,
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
          "matches": 407985,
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
          "matches": 455035,
          "wr": 51.6,
          "adjWr": 51.6,
          "pickRate": 25.1,
          "banRate": 2.6,
          "presence": 27.7,
          "partial": false
        },
        {
          "week": "2026-11-15",
          "bucket": 1794700800,
          "matches": 457997,
          "wr": 51,
          "adjWr": 51,
          "pickRate": 26.8,
          "banRate": 2.6,
          "presence": 29.4,
          "partial": false
        },
        {
          "week": "2026-11-22",
          "bucket": 1795305600,
          "matches": 448918,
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
          "matches": 486219,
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
          "matches": 494165,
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
          "matches": 480408,
          "wr": 52.7,
          "adjWr": 52.7,
          "pickRate": 29.3,
          "banRate": 3.6,
          "presence": 32.9,
          "partial": false
        },
        {
          "week": "2026-12-20",
          "bucket": 1797724800,
          "matches": 414511,
          "wr": 52.2,
          "adjWr": 52.2,
          "pickRate": 28.5,
          "banRate": 3.7,
          "presence": 32.2,
          "partial": false
        },
        {
          "week": "2026-12-27",
          "bucket": 1798329600,
          "matches": 67420,
          "wr": 53,
          "adjWr": 53,
          "pickRate": 30.3,
          "banRate": 4.2,
          "presence": 34.5,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": 1,
        "wrDelta": 0,
        "presence": 32.2,
        "previousPresence": 31.2,
        "wr": 52.2,
        "matches": 414511,
        "weeks": 12,
        "previousWeeks": 4
      },
      "counters": {
        "strong": [
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 58.3,
            "delta": 8.3,
            "matches": 116536,
            "confidence": "alta"
          },
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 57.1,
            "delta": 7.1,
            "matches": 134307,
            "confidence": "alta"
          },
          {
            "name": "The Doorman",
            "slug": "the-doorman",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/doorman_card.webp",
            "wr": 56.7,
            "delta": 6.7,
            "matches": 148808,
            "confidence": "alta"
          }
        ],
        "weak": [
          {
            "name": "Seven",
            "slug": "seven",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp",
            "wr": 45.4,
            "delta": -4.6,
            "matches": 357861,
            "confidence": "alta"
          },
          {
            "name": "Graves",
            "slug": "graves",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp",
            "wr": 45.4,
            "delta": -4.6,
            "matches": 340306,
            "confidence": "alta"
          },
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 45.9,
            "delta": -4.1,
            "matches": 403955,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 59.7,
          "delta": 5.6,
          "expected": 54.2,
          "matches": 39501,
          "confidence": "alta",
          "name": "Paige",
          "slug": "paige",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp"
        },
        {
          "wr": 59.5,
          "delta": 5,
          "expected": 54.6,
          "matches": 234164,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 58.7,
          "delta": 4.9,
          "expected": 53.8,
          "matches": 149410,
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
          "matches": 544417,
          "wins": 307565,
          "losses": 236852,
          "bans": 190599,
          "decided": 544417,
          "wr": 56.5,
          "adjWr": 56.5,
          "pickRate": 41.1,
          "banRate": 16,
          "presence": 57.1,
          "confidence": "alta"
        },
        "d30": {
          "matches": 2861630,
          "wins": 1625713,
          "losses": 1235917,
          "bans": 1038379,
          "decided": 2861630,
          "wr": 56.8,
          "adjWr": 56.8,
          "pickRate": 41.4,
          "banRate": 16.1,
          "presence": 57.5,
          "confidence": "alta"
        },
        "d90": {
          "matches": 8525808,
          "wins": 4875546,
          "losses": 3650262,
          "bans": 2333972,
          "decided": 8525808,
          "wr": 57.2,
          "adjWr": 57.2,
          "pickRate": 43.2,
          "banRate": 16.6,
          "presence": 59.8,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-10-04",
          "bucket": 1791072000,
          "matches": 419189,
          "wr": 56.6,
          "adjWr": 56.6,
          "pickRate": 44.5,
          "banRate": 13.6,
          "presence": 58.1,
          "partial": false
        },
        {
          "week": "2026-10-11",
          "bucket": 1791676800,
          "matches": 546789,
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
          "matches": 729391,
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
          "matches": 771805,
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
          "matches": 783357,
          "wr": 57.3,
          "adjWr": 57.3,
          "pickRate": 43.8,
          "banRate": 17.1,
          "presence": 60.9,
          "partial": false
        },
        {
          "week": "2026-11-08",
          "bucket": 1794096000,
          "matches": 788092,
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
          "matches": 736673,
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
          "matches": 729963,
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
          "matches": 722007,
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
          "matches": 708697,
          "wr": 57,
          "adjWr": 57,
          "pickRate": 41.8,
          "banRate": 16.2,
          "presence": 58,
          "partial": false
        },
        {
          "week": "2026-12-13",
          "bucket": 1797120000,
          "matches": 683095,
          "wr": 56.9,
          "adjWr": 56.9,
          "pickRate": 41.6,
          "banRate": 16.5,
          "presence": 58.1,
          "partial": false
        },
        {
          "week": "2026-12-20",
          "bucket": 1797724800,
          "matches": 600393,
          "wr": 56.6,
          "adjWr": 56.6,
          "pickRate": 41.3,
          "banRate": 16.1,
          "presence": 57.4,
          "partial": false
        },
        {
          "week": "2026-12-27",
          "bucket": 1798329600,
          "matches": 89826,
          "wr": 56.1,
          "adjWr": 56.1,
          "pickRate": 40.3,
          "banRate": 15.9,
          "presence": 56.2,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": -0.4,
        "wrDelta": -0.5,
        "presence": 57.4,
        "previousPresence": 57.8,
        "wr": 56.6,
        "matches": 600393,
        "weeks": 12,
        "previousWeeks": 4
      },
      "counters": {
        "strong": [
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 63.2,
            "delta": 13.2,
            "matches": 169863,
            "confidence": "alta"
          },
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 62.5,
            "delta": 12.5,
            "matches": 282762,
            "confidence": "alta"
          },
          {
            "name": "Silver",
            "slug": "silver",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/werewolf_card.webp",
            "wr": 62.4,
            "delta": 12.4,
            "matches": 451214,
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
            "matches": 473311,
            "confidence": "alta"
          },
          {
            "name": "Rat King",
            "slug": "rat-king",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp",
            "wr": 49.9,
            "delta": -0.1,
            "matches": 656024,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 63.9,
          "delta": 7.1,
          "expected": 56.8,
          "matches": 237805,
          "confidence": "alta",
          "name": "Paige",
          "slug": "paige",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp"
        },
        {
          "wr": 63.1,
          "delta": 6.6,
          "expected": 56.6,
          "matches": 425304,
          "confidence": "alta",
          "name": "Rat King",
          "slug": "rat-king",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp"
        },
        {
          "wr": 62.8,
          "delta": 6.3,
          "expected": 56.5,
          "matches": 292521,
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
          "matches": 235144,
          "wins": 112063,
          "losses": 123081,
          "bans": 18411,
          "decided": 235144,
          "wr": 47.7,
          "adjWr": 47.7,
          "pickRate": 17.8,
          "banRate": 1.5,
          "presence": 19.3,
          "confidence": "alta"
        },
        "d30": {
          "matches": 1294811,
          "wins": 620387,
          "losses": 674424,
          "bans": 98491,
          "decided": 1294811,
          "wr": 47.9,
          "adjWr": 47.9,
          "pickRate": 18.7,
          "banRate": 1.5,
          "presence": 20.2,
          "confidence": "alta"
        },
        "d90": {
          "matches": 3609153,
          "wins": 1725934,
          "losses": 1883219,
          "bans": 213560,
          "decided": 3609153,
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
          "week": "2026-10-04",
          "bucket": 1791072000,
          "matches": 152633,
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
          "matches": 191038,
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
          "matches": 236563,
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
          "matches": 297478,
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
          "matches": 362558,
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
          "matches": 366510,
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
          "matches": 331800,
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
          "matches": 320613,
          "wr": 48.2,
          "adjWr": 48.2,
          "pickRate": 18.8,
          "banRate": 1.4,
          "presence": 20.2,
          "partial": false
        },
        {
          "week": "2026-11-29",
          "bucket": 1795910400,
          "matches": 341284,
          "wr": 48.2,
          "adjWr": 48.2,
          "pickRate": 19.4,
          "banRate": 1.4,
          "presence": 20.8,
          "partial": false
        },
        {
          "week": "2026-12-06",
          "bucket": 1796515200,
          "matches": 326237,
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
          "matches": 301829,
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
          "matches": 258071,
          "wr": 47.8,
          "adjWr": 47.8,
          "pickRate": 17.7,
          "banRate": 1.5,
          "presence": 19.2,
          "partial": false
        },
        {
          "week": "2026-12-27",
          "bucket": 1798329600,
          "matches": 39656,
          "wr": 47.3,
          "adjWr": 47.4,
          "pickRate": 17.8,
          "banRate": 1.5,
          "presence": 19.3,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": -1.2,
        "wrDelta": -0.2,
        "presence": 19.2,
        "previousPresence": 20.4,
        "wr": 47.8,
        "matches": 258071,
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
            "matches": 143096,
            "confidence": "alta"
          },
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 53.1,
            "delta": 3.1,
            "matches": 72667,
            "confidence": "alta"
          },
          {
            "name": "Mina",
            "slug": "mina",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/vampirebat_card.webp",
            "wr": 53.1,
            "delta": 3.1,
            "matches": 248665,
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
            "matches": 267365,
            "confidence": "alta"
          },
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 41.5,
            "delta": -8.5,
            "matches": 159367,
            "confidence": "alta"
          },
          {
            "name": "Rat King",
            "slug": "rat-king",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp",
            "wr": 42.2,
            "delta": -7.8,
            "matches": 280111,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 55.8,
          "delta": 3.3,
          "expected": 52.5,
          "matches": 110443,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 53.8,
          "delta": 2,
          "expected": 51.9,
          "matches": 126016,
          "confidence": "alta",
          "name": "Rat King",
          "slug": "rat-king",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp"
        },
        {
          "wr": 52.3,
          "delta": 1.6,
          "expected": 50.7,
          "matches": 117632,
          "confidence": "alta",
          "name": "Victor",
          "slug": "victor",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/frank_card.webp"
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
          "matches": 600387,
          "wins": 325525,
          "losses": 274862,
          "bans": 220737,
          "decided": 600387,
          "wr": 54.2,
          "adjWr": 54.2,
          "pickRate": 45.4,
          "banRate": 18.5,
          "presence": 63.9,
          "confidence": "alta"
        },
        "d30": {
          "matches": 3098220,
          "wins": 1690003,
          "losses": 1408217,
          "bans": 1112203,
          "decided": 3098220,
          "wr": 54.5,
          "adjWr": 54.5,
          "pickRate": 44.8,
          "banRate": 17.2,
          "presence": 62,
          "confidence": "alta"
        },
        "d90": {
          "matches": 8818428,
          "wins": 4769989,
          "losses": 4048439,
          "bans": 2167398,
          "decided": 8818428,
          "wr": 54.1,
          "adjWr": 54.1,
          "pickRate": 44.6,
          "banRate": 15.4,
          "presence": 60,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-10-04",
          "bucket": 1791072000,
          "matches": 463878,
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
          "matches": 552873,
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
          "matches": 683782,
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
          "matches": 746921,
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
          "matches": 802700,
          "wr": 53.7,
          "adjWr": 53.7,
          "pickRate": 44.8,
          "banRate": 12.9,
          "presence": 57.7,
          "partial": false
        },
        {
          "week": "2026-11-08",
          "bucket": 1794096000,
          "matches": 804253,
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
          "matches": 747640,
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
          "matches": 741954,
          "wr": 54.4,
          "adjWr": 54.4,
          "pickRate": 43.5,
          "banRate": 13.5,
          "presence": 57,
          "partial": false
        },
        {
          "week": "2026-11-29",
          "bucket": 1795910400,
          "matches": 791161,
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
          "matches": 754644,
          "wr": 54.7,
          "adjWr": 54.7,
          "pickRate": 44.5,
          "banRate": 17.3,
          "presence": 61.8,
          "partial": false
        },
        {
          "week": "2026-12-13",
          "bucket": 1797120000,
          "matches": 732956,
          "wr": 54.5,
          "adjWr": 54.5,
          "pickRate": 44.6,
          "banRate": 17.9,
          "presence": 62.5,
          "partial": false
        },
        {
          "week": "2026-12-20",
          "bucket": 1797724800,
          "matches": 657289,
          "wr": 54.3,
          "adjWr": 54.3,
          "pickRate": 45.2,
          "banRate": 18.2,
          "presence": 63.4,
          "partial": false
        },
        {
          "week": "2026-12-27",
          "bucket": 1798329600,
          "matches": 100862,
          "wr": 54.4,
          "adjWr": 54.4,
          "pickRate": 45.3,
          "banRate": 19.5,
          "presence": 64.8,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": 2.9,
        "wrDelta": -0.3,
        "presence": 63.4,
        "previousPresence": 60.5,
        "wr": 54.3,
        "matches": 657289,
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
            "matches": 417710,
            "confidence": "alta"
          },
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 59.4,
            "delta": 9.4,
            "matches": 195411,
            "confidence": "alta"
          },
          {
            "name": "Sinclair",
            "slug": "sinclair",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/magician_card.webp",
            "wr": 59,
            "delta": 9,
            "matches": 175663,
            "confidence": "alta"
          }
        ],
        "weak": [
          {
            "name": "Graves",
            "slug": "graves",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp",
            "wr": 47.6,
            "delta": -2.4,
            "matches": 671678,
            "confidence": "alta"
          },
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 48,
            "delta": -2,
            "matches": 418588,
            "confidence": "alta"
          },
          {
            "name": "Rat King",
            "slug": "rat-king",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp",
            "wr": 48.9,
            "delta": -1.1,
            "matches": 575996,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 61.1,
          "delta": 6.2,
          "expected": 54.9,
          "matches": 167035,
          "confidence": "alta",
          "name": "Seven",
          "slug": "seven",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp"
        },
        {
          "wr": 61.1,
          "delta": 5.9,
          "expected": 55.3,
          "matches": 269785,
          "confidence": "alta",
          "name": "Paige",
          "slug": "paige",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp"
        },
        {
          "wr": 59.5,
          "delta": 5.7,
          "expected": 53.8,
          "matches": 200554,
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
          "matches": 266650,
          "wins": 124432,
          "losses": 142218,
          "bans": 31723,
          "decided": 266650,
          "wr": 46.7,
          "adjWr": 46.7,
          "pickRate": 20.2,
          "banRate": 2.7,
          "presence": 22.9,
          "confidence": "alta"
        },
        "d30": {
          "matches": 1426908,
          "wins": 668504,
          "losses": 758404,
          "bans": 175150,
          "decided": 1426908,
          "wr": 46.8,
          "adjWr": 46.8,
          "pickRate": 20.7,
          "banRate": 2.7,
          "presence": 23.4,
          "confidence": "alta"
        },
        "d90": {
          "matches": 4182809,
          "wins": 1987873,
          "losses": 2194936,
          "bans": 346647,
          "decided": 4182809,
          "wr": 47.5,
          "adjWr": 47.5,
          "pickRate": 21.2,
          "banRate": 2.5,
          "presence": 23.7,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-10-04",
          "bucket": 1791072000,
          "matches": 203288,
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
          "matches": 251679,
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
          "matches": 275006,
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
          "matches": 329827,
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
          "matches": 381751,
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
          "matches": 406100,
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
          "matches": 413747,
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
          "matches": 422920,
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
          "matches": 378451,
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
          "matches": 345077,
          "wr": 46.9,
          "adjWr": 46.9,
          "pickRate": 20.3,
          "banRate": 2.7,
          "presence": 23,
          "partial": false
        },
        {
          "week": "2026-12-13",
          "bucket": 1797120000,
          "matches": 333587,
          "wr": 46.7,
          "adjWr": 46.7,
          "pickRate": 20.3,
          "banRate": 2.7,
          "presence": 23,
          "partial": false
        },
        {
          "week": "2026-12-20",
          "bucket": 1797724800,
          "matches": 293546,
          "wr": 46.7,
          "adjWr": 46.7,
          "pickRate": 20.2,
          "banRate": 2.7,
          "presence": 22.9,
          "partial": false
        },
        {
          "week": "2026-12-27",
          "bucket": 1798329600,
          "matches": 45692,
          "wr": 46.6,
          "adjWr": 46.6,
          "pickRate": 20.5,
          "banRate": 2.8,
          "presence": 23.3,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": -1.5,
        "wrDelta": -0.7,
        "presence": 22.9,
        "previousPresence": 24.4,
        "wr": 46.7,
        "matches": 293546,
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
            "matches": 194323,
            "confidence": "alta"
          },
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 52.7,
            "delta": 2.7,
            "matches": 71583,
            "confidence": "alta"
          },
          {
            "name": "Mina",
            "slug": "mina",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/vampirebat_card.webp",
            "wr": 52.7,
            "delta": 2.7,
            "matches": 302555,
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
            "matches": 342517,
            "confidence": "alta"
          },
          {
            "name": "Rat King",
            "slug": "rat-king",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp",
            "wr": 41.4,
            "delta": -8.6,
            "matches": 328637,
            "confidence": "alta"
          },
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 41.7,
            "delta": -8.3,
            "matches": 164637,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 55.2,
          "delta": 2.9,
          "expected": 52.4,
          "matches": 101183,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 53.4,
          "delta": 1.8,
          "expected": 51.6,
          "matches": 132649,
          "confidence": "alta",
          "name": "Seven",
          "slug": "seven",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp"
        },
        {
          "wr": 51.9,
          "delta": 1.4,
          "expected": 50.5,
          "matches": 158090,
          "confidence": "alta",
          "name": "Lady Geist",
          "slug": "lady-geist",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/spectre_card.webp"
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
          "matches": 488166,
          "wins": 242263,
          "losses": 245903,
          "bans": 44536,
          "decided": 488166,
          "wr": 49.6,
          "adjWr": 49.6,
          "pickRate": 36.9,
          "banRate": 3.7,
          "presence": 40.6,
          "confidence": "alta"
        },
        "d30": {
          "matches": 2530261,
          "wins": 1247830,
          "losses": 1282431,
          "bans": 223683,
          "decided": 2530261,
          "wr": 49.3,
          "adjWr": 49.3,
          "pickRate": 36.6,
          "banRate": 3.5,
          "presence": 40.1,
          "confidence": "alta"
        },
        "d90": {
          "matches": 7270391,
          "wins": 3569534,
          "losses": 3700857,
          "bans": 487402,
          "decided": 7270391,
          "wr": 49.1,
          "adjWr": 49.1,
          "pickRate": 36.8,
          "banRate": 3.5,
          "presence": 40.3,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-10-04",
          "bucket": 1791072000,
          "matches": 376607,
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
          "matches": 466961,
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
          "matches": 553837,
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
          "matches": 634711,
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
          "matches": 695087,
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
          "matches": 661003,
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
          "matches": 596847,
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
          "matches": 597598,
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
          "matches": 643983,
          "wr": 49.3,
          "adjWr": 49.3,
          "pickRate": 36.7,
          "banRate": 3.2,
          "presence": 39.9,
          "partial": false
        },
        {
          "week": "2026-12-06",
          "bucket": 1796515200,
          "matches": 622433,
          "wr": 49.3,
          "adjWr": 49.3,
          "pickRate": 36.7,
          "banRate": 3.4,
          "presence": 40.1,
          "partial": false
        },
        {
          "week": "2026-12-13",
          "bucket": 1797120000,
          "matches": 598322,
          "wr": 49.2,
          "adjWr": 49.2,
          "pickRate": 36.4,
          "banRate": 3.6,
          "presence": 40,
          "partial": false
        },
        {
          "week": "2026-12-20",
          "bucket": 1797724800,
          "matches": 532807,
          "wr": 49.6,
          "adjWr": 49.6,
          "pickRate": 36.6,
          "banRate": 3.7,
          "presence": 40.3,
          "partial": false
        },
        {
          "week": "2026-12-27",
          "bucket": 1798329600,
          "matches": 82681,
          "wr": 49.1,
          "adjWr": 49.1,
          "pickRate": 37.1,
          "banRate": 3.8,
          "presence": 40.9,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": 0.8,
        "wrDelta": 0.5,
        "presence": 40.3,
        "previousPresence": 39.5,
        "wr": 49.6,
        "matches": 532807,
        "weeks": 12,
        "previousWeeks": 4
      },
      "counters": {
        "strong": [
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 54.5,
            "delta": 4.5,
            "matches": 209838,
            "confidence": "alta"
          },
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 54,
            "delta": 4,
            "matches": 171568,
            "confidence": "alta"
          },
          {
            "name": "Sinclair",
            "slug": "sinclair",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/magician_card.webp",
            "wr": 54,
            "delta": 4,
            "matches": 154736,
            "confidence": "alta"
          }
        ],
        "weak": [
          {
            "name": "Graves",
            "slug": "graves",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp",
            "wr": 42.1,
            "delta": -7.9,
            "matches": 537841,
            "confidence": "alta"
          },
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 42.9,
            "delta": -7.1,
            "matches": 437863,
            "confidence": "alta"
          },
          {
            "name": "Rat King",
            "slug": "rat-king",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp",
            "wr": 43.8,
            "delta": -6.2,
            "matches": 543462,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 56.3,
          "delta": 3.1,
          "expected": 53.2,
          "matches": 284331,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 55.7,
          "delta": 3,
          "expected": 52.8,
          "matches": 169573,
          "confidence": "alta",
          "name": "Paige",
          "slug": "paige",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp"
        },
        {
          "wr": 55,
          "delta": 2.5,
          "expected": 52.5,
          "matches": 321019,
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
          "matches": 256326,
          "wins": 131839,
          "losses": 124487,
          "bans": 9357,
          "decided": 256326,
          "wr": 51.4,
          "adjWr": 51.4,
          "pickRate": 19.4,
          "banRate": 0.8,
          "presence": 20.2,
          "confidence": "alta"
        },
        "d30": {
          "matches": 1359971,
          "wins": 695333,
          "losses": 664638,
          "bans": 56471,
          "decided": 1359971,
          "wr": 51.1,
          "adjWr": 51.1,
          "pickRate": 19.7,
          "banRate": 0.9,
          "presence": 20.6,
          "confidence": "alta"
        },
        "d90": {
          "matches": 4091809,
          "wins": 2126488,
          "losses": 1965321,
          "bans": 127320,
          "decided": 4091809,
          "wr": 52,
          "adjWr": 52,
          "pickRate": 20.7,
          "banRate": 0.9,
          "presence": 21.6,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-10-04",
          "bucket": 1791072000,
          "matches": 210033,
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
          "matches": 252694,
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
          "matches": 289130,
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
          "matches": 315972,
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
          "matches": 379877,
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
          "matches": 417353,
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
          "matches": 390829,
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
          "matches": 372608,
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
          "matches": 358231,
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
          "matches": 329694,
          "wr": 51.1,
          "adjWr": 51.1,
          "pickRate": 19.4,
          "banRate": 0.9,
          "presence": 20.3,
          "partial": false
        },
        {
          "week": "2026-12-13",
          "bucket": 1797120000,
          "matches": 319315,
          "wr": 51.2,
          "adjWr": 51.2,
          "pickRate": 19.4,
          "banRate": 0.8,
          "presence": 20.2,
          "partial": false
        },
        {
          "week": "2026-12-20",
          "bucket": 1797724800,
          "matches": 282186,
          "wr": 51.5,
          "adjWr": 51.5,
          "pickRate": 19.4,
          "banRate": 0.8,
          "presence": 20.2,
          "partial": false
        },
        {
          "week": "2026-12-27",
          "bucket": 1798329600,
          "matches": 42810,
          "wr": 50.8,
          "adjWr": 50.8,
          "pickRate": 19.2,
          "banRate": 0.8,
          "presence": 20,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": -1,
        "wrDelta": 0.3,
        "presence": 20.2,
        "previousPresence": 21.2,
        "wr": 51.5,
        "matches": 282186,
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
            "matches": 113828,
            "confidence": "alta"
          },
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 57.2,
            "delta": 7.2,
            "matches": 96428,
            "confidence": "alta"
          },
          {
            "name": "Sinclair",
            "slug": "sinclair",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/magician_card.webp",
            "wr": 56.7,
            "delta": 6.7,
            "matches": 87057,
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
            "matches": 268498,
            "confidence": "alta"
          },
          {
            "name": "Seven",
            "slug": "seven",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp",
            "wr": 46.2,
            "delta": -3.8,
            "matches": 272796,
            "confidence": "alta"
          },
          {
            "name": "Rat King",
            "slug": "rat-king",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp",
            "wr": 46.4,
            "delta": -3.6,
            "matches": 296664,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 59.4,
          "delta": 5.2,
          "expected": 54.2,
          "matches": 37147,
          "confidence": "alta",
          "name": "Paige",
          "slug": "paige",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp"
        },
        {
          "wr": 59.6,
          "delta": 5,
          "expected": 54.6,
          "matches": 169879,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 57.5,
          "delta": 4.7,
          "expected": 52.8,
          "matches": 21484,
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
          "matches": 108630,
          "wins": 54026,
          "losses": 54604,
          "bans": 52218,
          "decided": 108630,
          "wr": 49.7,
          "adjWr": 49.7,
          "pickRate": 8.2,
          "banRate": 4.4,
          "presence": 12.6,
          "confidence": "alta"
        },
        "d30": {
          "matches": 699304,
          "wins": 347654,
          "losses": 351650,
          "bans": 385942,
          "decided": 699304,
          "wr": 49.7,
          "adjWr": 49.7,
          "pickRate": 10.1,
          "banRate": 6,
          "presence": 16.1,
          "confidence": "alta"
        },
        "d90": {
          "matches": 2673186,
          "wins": 1433130,
          "losses": 1240056,
          "bans": 794296,
          "decided": 2673186,
          "wr": 53.6,
          "adjWr": 53.6,
          "pickRate": 13.5,
          "banRate": 5.7,
          "presence": 19.2,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-10-04",
          "bucket": 1791072000,
          "matches": 135237,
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
          "matches": 166125,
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
          "matches": 195986,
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
          "matches": 222679,
          "wr": 53.9,
          "adjWr": 53.9,
          "pickRate": 12.9,
          "banRate": 4.7,
          "presence": 17.6,
          "partial": false
        },
        {
          "week": "2026-11-01",
          "bucket": 1793491200,
          "matches": 267736,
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
          "matches": 301485,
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
          "matches": 309765,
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
          "matches": 314996,
          "wr": 55.7,
          "adjWr": 55.7,
          "pickRate": 18.5,
          "banRate": 7.6,
          "presence": 26.1,
          "partial": false
        },
        {
          "week": "2026-11-29",
          "bucket": 1795910400,
          "matches": 224391,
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
          "matches": 167688,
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
          "matches": 146271,
          "wr": 49.2,
          "adjWr": 49.2,
          "pickRate": 8.9,
          "banRate": 5.2,
          "presence": 14.1,
          "partial": false
        },
        {
          "week": "2026-12-20",
          "bucket": 1797724800,
          "matches": 120356,
          "wr": 49.6,
          "adjWr": 49.6,
          "pickRate": 8.3,
          "banRate": 4.5,
          "presence": 12.8,
          "partial": false
        },
        {
          "week": "2026-12-27",
          "bucket": 1798329600,
          "matches": 18332,
          "wr": 49.6,
          "adjWr": 49.6,
          "pickRate": 8.2,
          "banRate": 4.2,
          "presence": 12.4,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": -6.4,
        "wrDelta": -1.4,
        "presence": 12.8,
        "previousPresence": 19.2,
        "wr": 49.6,
        "matches": 120356,
        "weeks": 12,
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
            "matches": 98345,
            "confidence": "alta"
          },
          {
            "name": "Mina",
            "slug": "mina",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/vampirebat_card.webp",
            "wr": 59.5,
            "delta": 9.5,
            "matches": 157704,
            "confidence": "alta"
          },
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 58.9,
            "delta": 8.9,
            "matches": 57531,
            "confidence": "alta"
          }
        ],
        "weak": [
          {
            "name": "Graves",
            "slug": "graves",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp",
            "wr": 46.4,
            "delta": -3.6,
            "matches": 182071,
            "confidence": "alta"
          },
          {
            "name": "Seven",
            "slug": "seven",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp",
            "wr": 47.2,
            "delta": -2.8,
            "matches": 156988,
            "confidence": "alta"
          },
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 47.4,
            "delta": -2.6,
            "matches": 147263,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 61.1,
          "delta": 5.7,
          "expected": 55.4,
          "matches": 112415,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 59.2,
          "delta": 5.5,
          "expected": 53.7,
          "matches": 26413,
          "confidence": "alta",
          "name": "Baba",
          "slug": "baba",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/baba_card.webp"
        },
        {
          "wr": 60.4,
          "delta": 5.4,
          "expected": 55,
          "matches": 23328,
          "confidence": "alta",
          "name": "Paige",
          "slug": "paige",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp"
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
          "matches": 333594,
          "wins": 176735,
          "losses": 156859,
          "bans": 68954,
          "decided": 333594,
          "wr": 53,
          "adjWr": 53,
          "pickRate": 25.2,
          "banRate": 5.8,
          "presence": 31,
          "confidence": "alta"
        },
        "d30": {
          "matches": 1820430,
          "wins": 958793,
          "losses": 861637,
          "bans": 507067,
          "decided": 1820430,
          "wr": 52.7,
          "adjWr": 52.7,
          "pickRate": 26.4,
          "banRate": 7.9,
          "presence": 34.3,
          "confidence": "alta"
        },
        "d90": {
          "matches": 5718349,
          "wins": 3060553,
          "losses": 2657796,
          "bans": 921319,
          "decided": 5718349,
          "wr": 53.5,
          "adjWr": 53.5,
          "pickRate": 28.9,
          "banRate": 6.6,
          "presence": 35.5,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-10-04",
          "bucket": 1791072000,
          "matches": 227042,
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
          "matches": 284648,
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
          "matches": 347706,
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
          "matches": 409318,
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
          "matches": 467534,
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
          "matches": 664217,
          "wr": 55.9,
          "adjWr": 55.9,
          "pickRate": 36.6,
          "banRate": 3.8,
          "presence": 40.4,
          "partial": false
        },
        {
          "week": "2026-11-15",
          "bucket": 1794700800,
          "matches": 727660,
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
          "matches": 667798,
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
          "matches": 486777,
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
          "matches": 440516,
          "wr": 52.6,
          "adjWr": 52.6,
          "pickRate": 26,
          "banRate": 8.1,
          "presence": 34.1,
          "partial": false
        },
        {
          "week": "2026-12-13",
          "bucket": 1797120000,
          "matches": 425773,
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
          "matches": 368391,
          "wr": 53,
          "adjWr": 53,
          "pickRate": 25.3,
          "banRate": 5.9,
          "presence": 31.2,
          "partial": false
        },
        {
          "week": "2026-12-27",
          "bucket": 1798329600,
          "matches": 55995,
          "wr": 53.1,
          "adjWr": 53.1,
          "pickRate": 25.1,
          "banRate": 5.4,
          "presence": 30.5,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": -7.7,
        "wrDelta": -0.3,
        "presence": 31.2,
        "previousPresence": 38.9,
        "wr": 53,
        "matches": 368391,
        "weeks": 12,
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
            "matches": 153753,
            "confidence": "alta"
          },
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 59.6,
            "delta": 9.6,
            "matches": 131862,
            "confidence": "alta"
          },
          {
            "name": "Mina",
            "slug": "mina",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/vampirebat_card.webp",
            "wr": 58.8,
            "delta": 8.8,
            "matches": 382825,
            "confidence": "alta"
          }
        ],
        "weak": [
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 46.8,
            "delta": -3.2,
            "matches": 314512,
            "confidence": "alta"
          },
          {
            "name": "Graves",
            "slug": "graves",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp",
            "wr": 47.2,
            "delta": -2.8,
            "matches": 379113,
            "confidence": "alta"
          },
          {
            "name": "Baba",
            "slug": "baba",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/baba_card.webp",
            "wr": 48.1,
            "delta": -1.9,
            "matches": 124903,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 59.5,
          "delta": 5.7,
          "expected": 53.8,
          "matches": 200554,
          "confidence": "alta",
          "name": "Haze",
          "slug": "haze",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/haze_card.webp"
        },
        {
          "wr": 59.9,
          "delta": 5.2,
          "expected": 54.7,
          "matches": 143138,
          "confidence": "alta",
          "name": "Rat King",
          "slug": "rat-king",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp"
        },
        {
          "wr": 60.4,
          "delta": 5,
          "expected": 55.4,
          "matches": 269496,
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
          "matches": 506112,
          "wins": 264927,
          "losses": 241185,
          "bans": 83950,
          "decided": 506112,
          "wr": 52.3,
          "adjWr": 52.3,
          "pickRate": 38.2,
          "banRate": 7,
          "presence": 45.2,
          "confidence": "alta"
        },
        "d30": {
          "matches": 2627110,
          "wins": 1373298,
          "losses": 1253812,
          "bans": 404339,
          "decided": 2627110,
          "wr": 52.3,
          "adjWr": 52.3,
          "pickRate": 38,
          "banRate": 6.3,
          "presence": 44.3,
          "confidence": "alta"
        },
        "d90": {
          "matches": 6776615,
          "wins": 3493239,
          "losses": 3283376,
          "bans": 864537,
          "decided": 6776615,
          "wr": 51.5,
          "adjWr": 51.5,
          "pickRate": 34.3,
          "banRate": 6.2,
          "presence": 40.5,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-10-04",
          "bucket": 1791072000,
          "matches": 334845,
          "wr": 51.2,
          "adjWr": 51.2,
          "pickRate": 35.5,
          "banRate": 7.6,
          "presence": 43.1,
          "partial": false
        },
        {
          "week": "2026-10-11",
          "bucket": 1791676800,
          "matches": 386694,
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
          "matches": 458923,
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
          "matches": 509795,
          "wr": 50.3,
          "adjWr": 50.3,
          "pickRate": 29.6,
          "banRate": 7.2,
          "presence": 36.8,
          "partial": false
        },
        {
          "week": "2026-11-01",
          "bucket": 1793491200,
          "matches": 557419,
          "wr": 51.2,
          "adjWr": 51.2,
          "pickRate": 31.1,
          "banRate": 5.7,
          "presence": 36.8,
          "partial": false
        },
        {
          "week": "2026-11-08",
          "bucket": 1794096000,
          "matches": 594250,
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
          "matches": 568291,
          "wr": 51.3,
          "adjWr": 51.3,
          "pickRate": 33.2,
          "banRate": 5.2,
          "presence": 38.4,
          "partial": false
        },
        {
          "week": "2026-11-22",
          "bucket": 1795305600,
          "matches": 574970,
          "wr": 51.5,
          "adjWr": 51.5,
          "pickRate": 33.7,
          "banRate": 5.1,
          "presence": 38.8,
          "partial": false
        },
        {
          "week": "2026-11-29",
          "bucket": 1795910400,
          "matches": 644317,
          "wr": 51.9,
          "adjWr": 51.9,
          "pickRate": 36.7,
          "banRate": 5.6,
          "presence": 42.3,
          "partial": false
        },
        {
          "week": "2026-12-06",
          "bucket": 1796515200,
          "matches": 649554,
          "wr": 52.2,
          "adjWr": 52.2,
          "pickRate": 38.3,
          "banRate": 6.1,
          "presence": 44.4,
          "partial": false
        },
        {
          "week": "2026-12-13",
          "bucket": 1797120000,
          "matches": 641754,
          "wr": 52.7,
          "adjWr": 52.7,
          "pickRate": 39.1,
          "banRate": 6.5,
          "presence": 45.6,
          "partial": false
        },
        {
          "week": "2026-12-20",
          "bucket": 1797724800,
          "matches": 556421,
          "wr": 52.3,
          "adjWr": 52.3,
          "pickRate": 38.3,
          "banRate": 6.9,
          "presence": 45.2,
          "partial": false
        },
        {
          "week": "2026-12-27",
          "bucket": 1798329600,
          "matches": 87394,
          "wr": 53.3,
          "adjWr": 53.3,
          "pickRate": 39.2,
          "banRate": 7.7,
          "presence": 46.9,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": 2.4,
        "wrDelta": 0.2,
        "presence": 45.2,
        "previousPresence": 42.8,
        "wr": 52.3,
        "matches": 556421,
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
            "matches": 140039,
            "confidence": "alta"
          },
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 56.9,
            "delta": 6.9,
            "matches": 253554,
            "confidence": "alta"
          },
          {
            "name": "Sinclair",
            "slug": "sinclair",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/magician_card.webp",
            "wr": 56.1,
            "delta": 6.1,
            "matches": 147193,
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
            "matches": 504074,
            "confidence": "alta"
          },
          {
            "name": "Rat King",
            "slug": "rat-king",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp",
            "wr": 45,
            "delta": -5,
            "matches": 459271,
            "confidence": "alta"
          },
          {
            "name": "Seven",
            "slug": "seven",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp",
            "wr": 45.5,
            "delta": -4.5,
            "matches": 397469,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 59.5,
          "delta": 5.1,
          "expected": 54.4,
          "matches": 203021,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 57.7,
          "delta": 4.1,
          "expected": 53.6,
          "matches": 210889,
          "confidence": "alta",
          "name": "Seven",
          "slug": "seven",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp"
        },
        {
          "wr": 56.4,
          "delta": 3.6,
          "expected": 52.8,
          "matches": 252543,
          "confidence": "alta",
          "name": "Haze",
          "slug": "haze",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/haze_card.webp"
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
          "matches": 216426,
          "wins": 110796,
          "losses": 105630,
          "bans": 112182,
          "decided": 216426,
          "wr": 51.2,
          "adjWr": 51.2,
          "pickRate": 16.4,
          "banRate": 9.4,
          "presence": 25.8,
          "confidence": "alta"
        },
        "d30": {
          "matches": 1124583,
          "wins": 573957,
          "losses": 550626,
          "bans": 537287,
          "decided": 1124583,
          "wr": 51,
          "adjWr": 51,
          "pickRate": 16.3,
          "banRate": 8.3,
          "presence": 24.6,
          "confidence": "alta"
        },
        "d90": {
          "matches": 2935839,
          "wins": 1471260,
          "losses": 1464579,
          "bans": 1006878,
          "decided": 2935839,
          "wr": 50.1,
          "adjWr": 50.1,
          "pickRate": 14.9,
          "banRate": 7.2,
          "presence": 22.1,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-10-04",
          "bucket": 1791072000,
          "matches": 119662,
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
          "matches": 157664,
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
          "matches": 187101,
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
          "matches": 212457,
          "wr": 48.6,
          "adjWr": 48.6,
          "pickRate": 12.4,
          "banRate": 6.3,
          "presence": 18.7,
          "partial": false
        },
        {
          "week": "2026-11-01",
          "bucket": 1793491200,
          "matches": 269078,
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
          "matches": 278773,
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
          "matches": 264726,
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
          "matches": 270083,
          "wr": 50.2,
          "adjWr": 50.2,
          "pickRate": 15.9,
          "banRate": 6.2,
          "presence": 22.1,
          "partial": false
        },
        {
          "week": "2026-11-29",
          "bucket": 1795910400,
          "matches": 288666,
          "wr": 51.1,
          "adjWr": 51.1,
          "pickRate": 16.5,
          "banRate": 7.1,
          "presence": 23.6,
          "partial": false
        },
        {
          "week": "2026-12-06",
          "bucket": 1796515200,
          "matches": 280092,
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
          "matches": 260953,
          "wr": 51,
          "adjWr": 51,
          "pickRate": 15.9,
          "banRate": 8.9,
          "presence": 24.8,
          "partial": false
        },
        {
          "week": "2026-12-20",
          "bucket": 1797724800,
          "matches": 236536,
          "wr": 51.2,
          "adjWr": 51.2,
          "pickRate": 16.3,
          "banRate": 9.3,
          "presence": 25.6,
          "partial": false
        },
        {
          "week": "2026-12-27",
          "bucket": 1798329600,
          "matches": 36470,
          "wr": 51.3,
          "adjWr": 51.3,
          "pickRate": 16.4,
          "banRate": 9.9,
          "presence": 26.3,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": 1.8,
        "wrDelta": 0.4,
        "presence": 25.6,
        "previousPresence": 23.8,
        "wr": 51.2,
        "matches": 236536,
        "weeks": 12,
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
            "matches": 70994,
            "confidence": "alta"
          },
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 56.8,
            "delta": 6.8,
            "matches": 66783,
            "confidence": "alta"
          },
          {
            "name": "Mina",
            "slug": "mina",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/vampirebat_card.webp",
            "wr": 56,
            "delta": 6,
            "matches": 142669,
            "confidence": "alta"
          }
        ],
        "weak": [
          {
            "name": "Rat King",
            "slug": "rat-king",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp",
            "wr": 42.9,
            "delta": -7.1,
            "matches": 240038,
            "confidence": "alta"
          },
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 42.9,
            "delta": -7.1,
            "matches": 209347,
            "confidence": "alta"
          },
          {
            "name": "Seven",
            "slug": "seven",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp",
            "wr": 43,
            "delta": -7,
            "matches": 204913,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 59.2,
          "delta": 5.5,
          "expected": 53.7,
          "matches": 8687,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 57.5,
          "delta": 4.3,
          "expected": 53.3,
          "matches": 47038,
          "confidence": "alta",
          "name": "Paige",
          "slug": "paige",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp"
        },
        {
          "wr": 54.7,
          "delta": 3.7,
          "expected": 51,
          "matches": 37481,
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
          "matches": 458139,
          "wins": 205219,
          "losses": 252920,
          "bans": 24697,
          "decided": 458139,
          "wr": 44.8,
          "adjWr": 44.8,
          "pickRate": 34.6,
          "banRate": 2.1,
          "presence": 36.7,
          "confidence": "alta"
        },
        "d30": {
          "matches": 2445403,
          "wins": 1090572,
          "losses": 1354831,
          "bans": 143145,
          "decided": 2445403,
          "wr": 44.6,
          "adjWr": 44.6,
          "pickRate": 35.4,
          "banRate": 2.2,
          "presence": 37.6,
          "confidence": "alta"
        },
        "d90": {
          "matches": 7469088,
          "wins": 3357002,
          "losses": 4112086,
          "bans": 365631,
          "decided": 7469088,
          "wr": 44.9,
          "adjWr": 44.9,
          "pickRate": 37.8,
          "banRate": 2.6,
          "presence": 40.4,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-10-04",
          "bucket": 1791072000,
          "matches": 414373,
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
          "matches": 522271,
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
          "matches": 626629,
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
          "matches": 645892,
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
          "matches": 676590,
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
          "matches": 690392,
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
          "matches": 651908,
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
          "matches": 628388,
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
          "matches": 639774,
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
          "matches": 601133,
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
          "matches": 571381,
          "wr": 44.6,
          "adjWr": 44.6,
          "pickRate": 34.8,
          "banRate": 2.2,
          "presence": 37,
          "partial": false
        },
        {
          "week": "2026-12-20",
          "bucket": 1797724800,
          "matches": 506212,
          "wr": 44.7,
          "adjWr": 44.7,
          "pickRate": 34.8,
          "banRate": 2.1,
          "presence": 36.9,
          "partial": false
        },
        {
          "week": "2026-12-27",
          "bucket": 1798329600,
          "matches": 78125,
          "wr": 44.8,
          "adjWr": 44.8,
          "pickRate": 35.1,
          "banRate": 2,
          "presence": 37.1,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": -1.3,
        "wrDelta": 0.1,
        "presence": 36.9,
        "previousPresence": 38.2,
        "wr": 44.7,
        "matches": 506212,
        "weeks": 12,
        "previousWeeks": 4
      },
      "counters": {
        "strong": [
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 51.2,
            "delta": 1.2,
            "matches": 163519,
            "confidence": "alta"
          },
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 51.1,
            "delta": 1.1,
            "matches": 294322,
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
            "matches": 623022,
            "confidence": "alta"
          },
          {
            "name": "Rat King",
            "slug": "rat-king",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp",
            "wr": 38.1,
            "delta": -11.9,
            "matches": 506358,
            "confidence": "alta"
          },
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 38.4,
            "delta": -11.6,
            "matches": 334510,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 52.6,
          "delta": 1.6,
          "expected": 51.1,
          "matches": 243428,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 51.4,
          "delta": 0.8,
          "expected": 50.7,
          "matches": 249875,
          "confidence": "alta",
          "name": "Paige",
          "slug": "paige",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp"
        },
        {
          "wr": 49.9,
          "delta": 0.6,
          "expected": 49.3,
          "matches": 76634,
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
          "matches": 193050,
          "wins": 86750,
          "losses": 106300,
          "bans": 11441,
          "decided": 193050,
          "wr": 44.9,
          "adjWr": 44.9,
          "pickRate": 14.6,
          "banRate": 1,
          "presence": 15.6,
          "confidence": "alta"
        },
        "d30": {
          "matches": 951112,
          "wins": 425520,
          "losses": 525592,
          "bans": 55528,
          "decided": 951112,
          "wr": 44.7,
          "adjWr": 44.7,
          "pickRate": 13.8,
          "banRate": 0.9,
          "presence": 14.7,
          "confidence": "alta"
        },
        "d90": {
          "matches": 2495153,
          "wins": 1103064,
          "losses": 1392089,
          "bans": 132761,
          "decided": 2495153,
          "wr": 44.2,
          "adjWr": 44.2,
          "pickRate": 12.6,
          "banRate": 0.9,
          "presence": 13.5,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-10-04",
          "bucket": 1791072000,
          "matches": 125912,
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
          "matches": 140019,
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
          "matches": 162142,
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
          "matches": 192763,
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
          "matches": 249717,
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
          "matches": 215779,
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
          "matches": 194317,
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
          "matches": 206459,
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
          "matches": 226624,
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
          "matches": 223659,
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
          "matches": 240028,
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
          "matches": 211803,
          "wr": 44.9,
          "adjWr": 44.9,
          "pickRate": 14.6,
          "banRate": 1,
          "presence": 15.6,
          "partial": false
        },
        {
          "week": "2026-12-27",
          "bucket": 1798329600,
          "matches": 31706,
          "wr": 43.9,
          "adjWr": 43.9,
          "pickRate": 14.2,
          "banRate": 0.9,
          "presence": 15.1,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": 1.6,
        "wrDelta": 0.6,
        "presence": 15.6,
        "previousPresence": 14,
        "wr": 44.9,
        "matches": 211803,
        "weeks": 12,
        "previousWeeks": 4
      },
      "counters": {
        "strong": [
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 50.2,
            "delta": 0.2,
            "matches": 81643,
            "confidence": "alta"
          }
        ],
        "weak": [
          {
            "name": "Graves",
            "slug": "graves",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp",
            "wr": 36.8,
            "delta": -13.2,
            "matches": 169863,
            "confidence": "alta"
          },
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 37.8,
            "delta": -12.2,
            "matches": 145767,
            "confidence": "alta"
          },
          {
            "name": "Rat King",
            "slug": "rat-king",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp",
            "wr": 38.4,
            "delta": -11.6,
            "matches": 171443,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 51.7,
          "delta": 1.4,
          "expected": 50.3,
          "matches": 58486,
          "confidence": "alta",
          "name": "Paige",
          "slug": "paige",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp"
        },
        {
          "wr": 52,
          "delta": 1.3,
          "expected": 50.7,
          "matches": 98246,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 50.4,
          "delta": 0.4,
          "expected": 50,
          "matches": 59131,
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
          "matches": 204815,
          "wins": 99332,
          "losses": 105483,
          "bans": 37020,
          "decided": 204815,
          "wr": 48.5,
          "adjWr": 48.5,
          "pickRate": 15.5,
          "banRate": 3.1,
          "presence": 18.6,
          "confidence": "alta"
        },
        "d30": {
          "matches": 1076910,
          "wins": 523235,
          "losses": 553675,
          "bans": 208694,
          "decided": 1076910,
          "wr": 48.6,
          "adjWr": 48.6,
          "pickRate": 15.6,
          "banRate": 3.2,
          "presence": 18.8,
          "confidence": "alta"
        },
        "d90": {
          "matches": 3370966,
          "wins": 1645898,
          "losses": 1725068,
          "bans": 643307,
          "decided": 3370966,
          "wr": 48.8,
          "adjWr": 48.8,
          "pickRate": 17.1,
          "banRate": 4.6,
          "presence": 21.7,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-10-04",
          "bucket": 1791072000,
          "matches": 200547,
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
          "matches": 235115,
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
          "matches": 285628,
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
          "matches": 360484,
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
          "matches": 288793,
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
          "matches": 275301,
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
          "matches": 259035,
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
          "matches": 267745,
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
          "matches": 270540,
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
          "matches": 263910,
          "wr": 48.7,
          "adjWr": 48.7,
          "pickRate": 15.6,
          "banRate": 3.3,
          "presence": 18.9,
          "partial": false
        },
        {
          "week": "2026-12-13",
          "bucket": 1797120000,
          "matches": 259753,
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
          "matches": 226137,
          "wr": 48.5,
          "adjWr": 48.5,
          "pickRate": 15.5,
          "banRate": 3.1,
          "presence": 18.6,
          "partial": false
        },
        {
          "week": "2026-12-27",
          "bucket": 1798329600,
          "matches": 34617,
          "wr": 48.1,
          "adjWr": 48.1,
          "pickRate": 15.5,
          "banRate": 3,
          "presence": 18.5,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": -0.3,
        "wrDelta": -0.1,
        "presence": 18.6,
        "previousPresence": 18.9,
        "wr": 48.5,
        "matches": 226137,
        "weeks": 12,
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
            "matches": 101881,
            "confidence": "alta"
          },
          {
            "name": "Mina",
            "slug": "mina",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/vampirebat_card.webp",
            "wr": 54.5,
            "delta": 4.5,
            "matches": 195438,
            "confidence": "alta"
          },
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 54.3,
            "delta": 4.3,
            "matches": 68555,
            "confidence": "alta"
          }
        ],
        "weak": [
          {
            "name": "Seven",
            "slug": "seven",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp",
            "wr": 42.5,
            "delta": -7.5,
            "matches": 203918,
            "confidence": "alta"
          },
          {
            "name": "Graves",
            "slug": "graves",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp",
            "wr": 42.8,
            "delta": -7.2,
            "matches": 263401,
            "confidence": "alta"
          },
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 43,
            "delta": -7,
            "matches": 175908,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 56.7,
          "delta": 4.4,
          "expected": 52.4,
          "matches": 89682,
          "confidence": "alta",
          "name": "Rat King",
          "slug": "rat-king",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp"
        },
        {
          "wr": 56.3,
          "delta": 3.3,
          "expected": 53,
          "matches": 100926,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 55.8,
          "delta": 3.2,
          "expected": 52.6,
          "matches": 65150,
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
          "matches": 287328,
          "wins": 146825,
          "losses": 140503,
          "bans": 91355,
          "decided": 287328,
          "wr": 51.1,
          "adjWr": 51.1,
          "pickRate": 21.7,
          "banRate": 7.7,
          "presence": 29.4,
          "confidence": "alta"
        },
        "d30": {
          "matches": 1493286,
          "wins": 763470,
          "losses": 729816,
          "bans": 473906,
          "decided": 1493286,
          "wr": 51.1,
          "adjWr": 51.1,
          "pickRate": 21.6,
          "banRate": 7.3,
          "presence": 28.9,
          "confidence": "alta"
        },
        "d90": {
          "matches": 4694460,
          "wins": 2403223,
          "losses": 2291237,
          "bans": 850770,
          "decided": 4694460,
          "wr": 51.2,
          "adjWr": 51.2,
          "pickRate": 23.8,
          "banRate": 6.1,
          "presence": 29.9,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-10-18",
          "bucket": 1792281600,
          "matches": 697363,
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
          "matches": 785712,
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
          "matches": 506250,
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
          "matches": 446380,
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
          "matches": 405422,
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
          "matches": 390140,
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
          "matches": 388192,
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
          "matches": 363443,
          "wr": 51.1,
          "adjWr": 51.1,
          "pickRate": 21.4,
          "banRate": 7.2,
          "presence": 28.6,
          "partial": false
        },
        {
          "week": "2026-12-13",
          "bucket": 1797120000,
          "matches": 349176,
          "wr": 51.3,
          "adjWr": 51.3,
          "pickRate": 21.3,
          "banRate": 7.4,
          "presence": 28.7,
          "partial": false
        },
        {
          "week": "2026-12-20",
          "bucket": 1797724800,
          "matches": 313909,
          "wr": 51,
          "adjWr": 51,
          "pickRate": 21.6,
          "banRate": 7.5,
          "presence": 29.1,
          "partial": false
        },
        {
          "week": "2026-12-27",
          "bucket": 1798329600,
          "matches": 48473,
          "wr": 51.6,
          "adjWr": 51.6,
          "pickRate": 21.8,
          "banRate": 8.6,
          "presence": 30.4,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": 0.1,
        "wrDelta": -0.2,
        "presence": 29.1,
        "previousPresence": 29,
        "wr": 51,
        "matches": 313909,
        "weeks": 10,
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
            "matches": 265036,
            "confidence": "alta"
          },
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 57.1,
            "delta": 7.1,
            "matches": 92837,
            "confidence": "alta"
          },
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 56.2,
            "delta": 6.2,
            "matches": 156086,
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
            "matches": 340047,
            "confidence": "alta"
          },
          {
            "name": "Seven",
            "slug": "seven",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp",
            "wr": 45.4,
            "delta": -4.6,
            "matches": 259250,
            "confidence": "alta"
          },
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 45.5,
            "delta": -4.5,
            "matches": 278230,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 56.7,
          "delta": 4.2,
          "expected": 52.5,
          "matches": 60278,
          "confidence": "alta",
          "name": "Baba",
          "slug": "baba",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/baba_card.webp"
        },
        {
          "wr": 57.8,
          "delta": 3.6,
          "expected": 54.2,
          "matches": 173887,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 56.9,
          "delta": 3.4,
          "expected": 53.6,
          "matches": 196734,
          "confidence": "alta",
          "name": "Rat King",
          "slug": "rat-king",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp"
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
          "matches": 414727,
          "wins": 233055,
          "losses": 181672,
          "bans": 22800,
          "decided": 414727,
          "wr": 56.2,
          "adjWr": 56.2,
          "pickRate": 31.3,
          "banRate": 1.9,
          "presence": 33.2,
          "confidence": "alta"
        },
        "d30": {
          "matches": 2169520,
          "wins": 1224845,
          "losses": 944675,
          "bans": 121918,
          "decided": 2169520,
          "wr": 56.5,
          "adjWr": 56.5,
          "pickRate": 31.4,
          "banRate": 1.9,
          "presence": 33.3,
          "confidence": "alta"
        },
        "d90": {
          "matches": 6078705,
          "wins": 3425843,
          "losses": 2652862,
          "bans": 283331,
          "decided": 6078705,
          "wr": 56.4,
          "adjWr": 56.4,
          "pickRate": 30.8,
          "banRate": 2,
          "presence": 32.8,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-10-04",
          "bucket": 1791072000,
          "matches": 347441,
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
          "matches": 412184,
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
          "matches": 456749,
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
          "matches": 469619,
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
          "matches": 527847,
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
          "matches": 551892,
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
          "matches": 508948,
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
          "matches": 489980,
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
          "matches": 554446,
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
          "matches": 534162,
          "wr": 56.6,
          "adjWr": 56.6,
          "pickRate": 31.5,
          "banRate": 1.9,
          "presence": 33.4,
          "partial": false
        },
        {
          "week": "2026-12-13",
          "bucket": 1797120000,
          "matches": 511916,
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
          "matches": 457209,
          "wr": 56.3,
          "adjWr": 56.3,
          "pickRate": 31.4,
          "banRate": 1.9,
          "presence": 33.3,
          "partial": false
        },
        {
          "week": "2026-12-27",
          "bucket": 1798329600,
          "matches": 70506,
          "wr": 56.1,
          "adjWr": 56.1,
          "pickRate": 31.6,
          "banRate": 1.9,
          "presence": 33.5,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": 0.8,
        "wrDelta": -0.2,
        "presence": 33.3,
        "previousPresence": 32.6,
        "wr": 56.3,
        "matches": 457209,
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
            "matches": 145767,
            "confidence": "alta"
          },
          {
            "name": "Mina",
            "slug": "mina",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/vampirebat_card.webp",
            "wr": 61.6,
            "delta": 11.6,
            "matches": 334510,
            "confidence": "alta"
          },
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 61.5,
            "delta": 11.5,
            "matches": 143127,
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
          "matches": 237805,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 61.1,
          "delta": 5.9,
          "expected": 55.3,
          "matches": 269785,
          "confidence": "alta",
          "name": "Haze",
          "slug": "haze",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/haze_card.webp"
        },
        {
          "wr": 59.7,
          "delta": 5.6,
          "expected": 54.2,
          "matches": 39501,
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
          "matches": 371078,
          "wins": 173640,
          "losses": 197438,
          "bans": 27386,
          "decided": 371078,
          "wr": 46.8,
          "adjWr": 46.8,
          "pickRate": 28,
          "banRate": 2.3,
          "presence": 30.3,
          "confidence": "alta"
        },
        "d30": {
          "matches": 1912824,
          "wins": 891107,
          "losses": 1021717,
          "bans": 176907,
          "decided": 1912824,
          "wr": 46.6,
          "adjWr": 46.6,
          "pickRate": 27.7,
          "banRate": 2.7,
          "presence": 30.4,
          "confidence": "alta"
        },
        "d90": {
          "matches": 5616479,
          "wins": 2617285,
          "losses": 2999194,
          "bans": 339580,
          "decided": 5616479,
          "wr": 46.6,
          "adjWr": 46.6,
          "pickRate": 28.4,
          "banRate": 2.4,
          "presence": 30.8,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-10-04",
          "bucket": 1791072000,
          "matches": 242639,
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
          "matches": 293165,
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
          "matches": 366360,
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
          "matches": 420491,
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
          "matches": 505472,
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
          "matches": 609433,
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
          "matches": 593720,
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
          "matches": 568097,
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
          "matches": 505036,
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
          "matches": 458923,
          "wr": 46.7,
          "adjWr": 46.7,
          "pickRate": 27,
          "banRate": 2.8,
          "presence": 29.8,
          "partial": false
        },
        {
          "week": "2026-12-13",
          "bucket": 1797120000,
          "matches": 439247,
          "wr": 46.5,
          "adjWr": 46.5,
          "pickRate": 26.7,
          "banRate": 2.5,
          "presence": 29.2,
          "partial": false
        },
        {
          "week": "2026-12-20",
          "bucket": 1797724800,
          "matches": 405225,
          "wr": 46.8,
          "adjWr": 46.8,
          "pickRate": 27.9,
          "banRate": 2.3,
          "presence": 30.2,
          "partial": false
        },
        {
          "week": "2026-12-27",
          "bucket": 1798329600,
          "matches": 64081,
          "wr": 46.8,
          "adjWr": 46.8,
          "pickRate": 28.8,
          "banRate": 2.3,
          "presence": 31.1,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": -1.7,
        "wrDelta": 0.2,
        "presence": 30.2,
        "previousPresence": 31.9,
        "wr": 46.8,
        "matches": 405225,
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
            "matches": 94152,
            "confidence": "alta"
          },
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 52.3,
            "delta": 2.3,
            "matches": 248617,
            "confidence": "alta"
          },
          {
            "name": "Mina",
            "slug": "mina",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/vampirebat_card.webp",
            "wr": 51.8,
            "delta": 1.8,
            "matches": 414039,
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
            "matches": 438379,
            "confidence": "alta"
          },
          {
            "name": "Rat King",
            "slug": "rat-king",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp",
            "wr": 40.3,
            "delta": -9.7,
            "matches": 417246,
            "confidence": "alta"
          },
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 40.4,
            "delta": -9.6,
            "matches": 245899,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 54,
          "delta": 2.1,
          "expected": 51.9,
          "matches": 182663,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 52.2,
          "delta": 1,
          "expected": 51.2,
          "matches": 190325,
          "confidence": "alta",
          "name": "Seven",
          "slug": "seven",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp"
        },
        {
          "wr": 50.6,
          "delta": 0.5,
          "expected": 50.1,
          "matches": 189146,
          "confidence": "alta",
          "name": "Victor",
          "slug": "victor",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/frank_card.webp"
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
          "matches": 247056,
          "wins": 109575,
          "losses": 137481,
          "bans": 12630,
          "decided": 247056,
          "wr": 44.4,
          "adjWr": 44.4,
          "pickRate": 18.7,
          "banRate": 1.1,
          "presence": 19.8,
          "confidence": "alta"
        },
        "d30": {
          "matches": 1341764,
          "wins": 596777,
          "losses": 744987,
          "bans": 67771,
          "decided": 1341764,
          "wr": 44.5,
          "adjWr": 44.5,
          "pickRate": 19.4,
          "banRate": 1,
          "presence": 20.4,
          "confidence": "alta"
        },
        "d90": {
          "matches": 3752968,
          "wins": 1667543,
          "losses": 2085425,
          "bans": 151147,
          "decided": 3752968,
          "wr": 44.4,
          "adjWr": 44.4,
          "pickRate": 19,
          "banRate": 1.1,
          "presence": 20.1,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-10-04",
          "bucket": 1791072000,
          "matches": 196863,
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
          "matches": 220036,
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
          "matches": 253271,
          "wr": 44.3,
          "adjWr": 44.3,
          "pickRate": 16.2,
          "banRate": 1.4,
          "presence": 17.6,
          "partial": false
        },
        {
          "week": "2026-10-25",
          "bucket": 1792886400,
          "matches": 282950,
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
          "matches": 341877,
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
          "matches": 353411,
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
          "matches": 337873,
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
          "matches": 329926,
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
          "matches": 345829,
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
          "matches": 341355,
          "wr": 44.6,
          "adjWr": 44.6,
          "pickRate": 20.1,
          "banRate": 1,
          "presence": 21.1,
          "partial": false
        },
        {
          "week": "2026-12-13",
          "bucket": 1797120000,
          "matches": 314692,
          "wr": 44.4,
          "adjWr": 44.4,
          "pickRate": 19.2,
          "banRate": 1.1,
          "presence": 20.3,
          "partial": false
        },
        {
          "week": "2026-12-20",
          "bucket": 1797724800,
          "matches": 269330,
          "wr": 44.4,
          "adjWr": 44.4,
          "pickRate": 18.5,
          "banRate": 1.1,
          "presence": 19.6,
          "partial": false
        },
        {
          "week": "2026-12-27",
          "bucket": 1798329600,
          "matches": 44769,
          "wr": 43.9,
          "adjWr": 43.9,
          "pickRate": 20.1,
          "banRate": 1.1,
          "presence": 21.2,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": -1,
        "wrDelta": -0.1,
        "presence": 19.6,
        "previousPresence": 20.6,
        "wr": 44.4,
        "matches": 269330,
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
            "matches": 282762,
            "confidence": "alta"
          },
          {
            "name": "Rat King",
            "slug": "rat-king",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp",
            "wr": 38.4,
            "delta": -11.6,
            "matches": 297650,
            "confidence": "alta"
          },
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 38.5,
            "delta": -11.5,
            "matches": 143127,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 51.6,
          "delta": 0.8,
          "expected": 50.8,
          "matches": 144847,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 50.1,
          "delta": 0.1,
          "expected": 50.1,
          "matches": 111046,
          "confidence": "alta",
          "name": "Seven",
          "slug": "seven",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp"
        },
        {
          "wr": 48.9,
          "delta": -0.1,
          "expected": 49,
          "matches": 39775,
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
          "matches": 476585,
          "wins": 264753,
          "losses": 211832,
          "bans": 23796,
          "decided": 476585,
          "wr": 55.6,
          "adjWr": 55.6,
          "pickRate": 36,
          "banRate": 2,
          "presence": 38,
          "confidence": "alta"
        },
        "d30": {
          "matches": 2565920,
          "wins": 1434692,
          "losses": 1131228,
          "bans": 132880,
          "decided": 2565920,
          "wr": 55.9,
          "adjWr": 55.9,
          "pickRate": 37.1,
          "banRate": 2.1,
          "presence": 39.2,
          "confidence": "alta"
        },
        "d90": {
          "matches": 9119351,
          "wins": 5097230,
          "losses": 4022121,
          "bans": 261122,
          "decided": 9119351,
          "wr": 55.9,
          "adjWr": 55.9,
          "pickRate": 46.2,
          "banRate": 1.9,
          "presence": 48.1,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-10-04",
          "bucket": 1791072000,
          "matches": 851008,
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
          "matches": 890817,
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
          "matches": 892496,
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
          "matches": 951844,
          "wr": 55.6,
          "adjWr": 55.6,
          "pickRate": 55.4,
          "banRate": 0.4,
          "presence": 55.8,
          "partial": false
        },
        {
          "week": "2026-11-01",
          "bucket": 1793491200,
          "matches": 800651,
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
          "matches": 753590,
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
          "matches": 654468,
          "wr": 54.3,
          "adjWr": 54.3,
          "pickRate": 38.3,
          "banRate": 2.3,
          "presence": 40.6,
          "partial": false
        },
        {
          "week": "2026-11-22",
          "bucket": 1795305600,
          "matches": 651579,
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
          "matches": 660298,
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
          "matches": 636710,
          "wr": 56,
          "adjWr": 56,
          "pickRate": 37.5,
          "banRate": 2.1,
          "presence": 39.6,
          "partial": false
        },
        {
          "week": "2026-12-13",
          "bucket": 1797120000,
          "matches": 608336,
          "wr": 56,
          "adjWr": 56,
          "pickRate": 37,
          "banRate": 2,
          "presence": 39,
          "partial": false
        },
        {
          "week": "2026-12-20",
          "bucket": 1797724800,
          "matches": 527202,
          "wr": 55.6,
          "adjWr": 55.6,
          "pickRate": 36.2,
          "banRate": 2,
          "presence": 38.2,
          "partial": false
        },
        {
          "week": "2026-12-27",
          "bucket": 1798329600,
          "matches": 79613,
          "wr": 55.8,
          "adjWr": 55.8,
          "pickRate": 35.7,
          "banRate": 2,
          "presence": 37.7,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": -1.4,
        "wrDelta": -0.1,
        "presence": 38.2,
        "previousPresence": 39.7,
        "wr": 55.6,
        "matches": 527202,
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
            "matches": 506358,
            "confidence": "alta"
          },
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 61.6,
            "delta": 11.6,
            "matches": 171443,
            "confidence": "alta"
          },
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 61.5,
            "delta": 11.5,
            "matches": 297650,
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
            "matches": 446940,
            "confidence": "alta"
          },
          {
            "name": "Seven",
            "slug": "seven",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp",
            "wr": 49.9,
            "delta": -0.1,
            "matches": 499517,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 61.7,
          "delta": 7,
          "expected": 54.8,
          "matches": 139126,
          "confidence": "alta",
          "name": "Victor",
          "slug": "victor",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/frank_card.webp"
        },
        {
          "wr": 63.1,
          "delta": 6.6,
          "expected": 56.6,
          "matches": 425304,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 59.9,
          "delta": 5.2,
          "expected": 54.7,
          "matches": 143138,
          "confidence": "alta",
          "name": "Lady Geist",
          "slug": "lady-geist",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/spectre_card.webp"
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
          "matches": 497910,
          "wins": 233559,
          "losses": 264351,
          "bans": 32159,
          "decided": 497910,
          "wr": 46.9,
          "adjWr": 46.9,
          "pickRate": 37.6,
          "banRate": 2.7,
          "presence": 40.3,
          "confidence": "alta"
        },
        "d30": {
          "matches": 2430265,
          "wins": 1136478,
          "losses": 1293787,
          "bans": 137296,
          "decided": 2430265,
          "wr": 46.8,
          "adjWr": 46.8,
          "pickRate": 35.2,
          "banRate": 2.1,
          "presence": 37.3,
          "confidence": "alta"
        },
        "d90": {
          "matches": 6659873,
          "wins": 3065350,
          "losses": 3594523,
          "bans": 347132,
          "decided": 6659873,
          "wr": 46,
          "adjWr": 46,
          "pickRate": 33.7,
          "banRate": 2.5,
          "presence": 36.2,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-10-04",
          "bucket": 1791072000,
          "matches": 371317,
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
          "matches": 439820,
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
          "matches": 505544,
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
          "matches": 529916,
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
          "matches": 580049,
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
          "matches": 571338,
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
          "matches": 521919,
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
          "matches": 532743,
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
          "matches": 590180,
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
          "matches": 581668,
          "wr": 46.7,
          "adjWr": 46.7,
          "pickRate": 34.3,
          "banRate": 2,
          "presence": 36.3,
          "partial": false
        },
        {
          "week": "2026-12-13",
          "bucket": 1797120000,
          "matches": 587889,
          "wr": 46.8,
          "adjWr": 46.8,
          "pickRate": 35.8,
          "banRate": 2.1,
          "presence": 37.9,
          "partial": false
        },
        {
          "week": "2026-12-20",
          "bucket": 1797724800,
          "matches": 544090,
          "wr": 46.9,
          "adjWr": 46.9,
          "pickRate": 37.4,
          "banRate": 2.5,
          "presence": 39.9,
          "partial": false
        },
        {
          "week": "2026-12-27",
          "bucket": 1798329600,
          "matches": 81716,
          "wr": 46.6,
          "adjWr": 46.6,
          "pickRate": 36.7,
          "banRate": 3,
          "presence": 39.7,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": 4.2,
        "wrDelta": 0.4,
        "presence": 39.9,
        "previousPresence": 35.7,
        "wr": 46.9,
        "matches": 544090,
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
            "matches": 133010,
            "confidence": "alta"
          },
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 51.7,
            "delta": 1.7,
            "matches": 225365,
            "confidence": "alta"
          },
          {
            "name": "Mina",
            "slug": "mina",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/vampirebat_card.webp",
            "wr": 51.6,
            "delta": 1.6,
            "matches": 409997,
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
            "matches": 521577,
            "confidence": "alta"
          },
          {
            "name": "Seven",
            "slug": "seven",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp",
            "wr": 39.5,
            "delta": -10.5,
            "matches": 406793,
            "confidence": "alta"
          },
          {
            "name": "Rat King",
            "slug": "rat-king",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp",
            "wr": 40.7,
            "delta": -9.3,
            "matches": 572850,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 52.7,
          "delta": 1.8,
          "expected": 51,
          "matches": 287729,
          "confidence": "alta",
          "name": "Rat King",
          "slug": "rat-king",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp"
        },
        {
          "wr": 52.8,
          "delta": 1.6,
          "expected": 51.2,
          "matches": 42225,
          "confidence": "alta",
          "name": "Paige",
          "slug": "paige",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp"
        },
        {
          "wr": 53.1,
          "delta": 1.5,
          "expected": 51.6,
          "matches": 267018,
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
          "matches": 522468,
          "wins": 292618,
          "losses": 229850,
          "bans": 28063,
          "decided": 522468,
          "wr": 56,
          "adjWr": 56,
          "pickRate": 39.5,
          "banRate": 2.4,
          "presence": 41.9,
          "confidence": "alta"
        },
        "d30": {
          "matches": 2705667,
          "wins": 1525781,
          "losses": 1179886,
          "bans": 133967,
          "decided": 2705667,
          "wr": 56.4,
          "adjWr": 56.4,
          "pickRate": 39.2,
          "banRate": 2.1,
          "presence": 41.3,
          "confidence": "alta"
        },
        "d90": {
          "matches": 7185078,
          "wins": 4000177,
          "losses": 3184901,
          "bans": 273376,
          "decided": 7185078,
          "wr": 55.7,
          "adjWr": 55.7,
          "pickRate": 36.4,
          "banRate": 1.9,
          "presence": 38.3,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-10-04",
          "bucket": 1791072000,
          "matches": 342691,
          "wr": 56,
          "adjWr": 56,
          "pickRate": 36.4,
          "banRate": 2,
          "presence": 38.4,
          "partial": false
        },
        {
          "week": "2026-10-11",
          "bucket": 1791676800,
          "matches": 430396,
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
          "matches": 542260,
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
          "matches": 562723,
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
          "matches": 614388,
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
          "matches": 649612,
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
          "matches": 610688,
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
          "matches": 600549,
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
          "matches": 667126,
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
          "matches": 668829,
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
          "matches": 655973,
          "wr": 56.6,
          "adjWr": 56.6,
          "pickRate": 39.9,
          "banRate": 2.2,
          "presence": 42.1,
          "partial": false
        },
        {
          "week": "2026-12-20",
          "bucket": 1797724800,
          "matches": 575783,
          "wr": 56.1,
          "adjWr": 56.1,
          "pickRate": 39.6,
          "banRate": 2.3,
          "presence": 41.9,
          "partial": false
        },
        {
          "week": "2026-12-27",
          "bucket": 1798329600,
          "matches": 88235,
          "wr": 56.3,
          "adjWr": 56.3,
          "pickRate": 39.6,
          "banRate": 2.6,
          "presence": 42.2,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": 1.9,
        "wrDelta": -0.1,
        "presence": 41.9,
        "previousPresence": 40,
        "wr": 56.1,
        "matches": 575783,
        "weeks": 12,
        "previousWeeks": 4
      },
      "counters": {
        "strong": [
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 61.4,
            "delta": 11.4,
            "matches": 207278,
            "confidence": "alta"
          },
          {
            "name": "Rem",
            "slug": "rem",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/familiar_card.webp",
            "wr": 60.5,
            "delta": 10.5,
            "matches": 406793,
            "confidence": "alta"
          },
          {
            "name": "Shiv",
            "slug": "shiv",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/shiv_card.webp",
            "wr": 60.3,
            "delta": 10.3,
            "matches": 397301,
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
            "matches": 439569,
            "confidence": "alta"
          },
          {
            "name": "Graves",
            "slug": "graves",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp",
            "wr": 49.7,
            "delta": -0.3,
            "matches": 535717,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 62.8,
          "delta": 6.3,
          "expected": 56.5,
          "matches": 292521,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 61.1,
          "delta": 6.2,
          "expected": 54.9,
          "matches": 167035,
          "confidence": "alta",
          "name": "Haze",
          "slug": "haze",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/haze_card.webp"
        },
        {
          "wr": 61.4,
          "delta": 5.4,
          "expected": 56.1,
          "matches": 184412,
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
          "matches": 755144,
          "wins": 352809,
          "losses": 402335,
          "bans": 68784,
          "decided": 755144,
          "wr": 46.7,
          "adjWr": 46.7,
          "pickRate": 57.1,
          "banRate": 5.8,
          "presence": 62.9,
          "confidence": "alta"
        },
        "d30": {
          "matches": 3352350,
          "wins": 1570713,
          "losses": 1781637,
          "bans": 296751,
          "decided": 3352350,
          "wr": 46.9,
          "adjWr": 46.9,
          "pickRate": 48.5,
          "banRate": 4.6,
          "presence": 53.1,
          "confidence": "alta"
        },
        "d90": {
          "matches": 6915203,
          "wins": 3169622,
          "losses": 3745581,
          "bans": 607841,
          "decided": 6915203,
          "wr": 45.8,
          "adjWr": 45.8,
          "pickRate": 35,
          "banRate": 4.3,
          "presence": 39.3,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-10-04",
          "bucket": 1791072000,
          "matches": 210631,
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
          "matches": 274239,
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
          "matches": 352972,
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
          "matches": 469718,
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
          "matches": 505230,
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
          "matches": 536510,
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
          "matches": 534838,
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
          "matches": 593097,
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
          "matches": 720522,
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
          "matches": 775122,
          "wr": 46.9,
          "adjWr": 46.9,
          "pickRate": 45.7,
          "banRate": 4.3,
          "presence": 50,
          "partial": false
        },
        {
          "week": "2026-12-13",
          "bucket": 1797120000,
          "matches": 846642,
          "wr": 46.9,
          "adjWr": 46.9,
          "pickRate": 51.6,
          "banRate": 4.9,
          "presence": 56.5,
          "partial": false
        },
        {
          "week": "2026-12-20",
          "bucket": 1797724800,
          "matches": 832040,
          "wr": 46.8,
          "adjWr": 46.8,
          "pickRate": 57.2,
          "banRate": 5.6,
          "presence": 62.8,
          "partial": false
        },
        {
          "week": "2026-12-27",
          "bucket": 1798329600,
          "matches": 125219,
          "wr": 46.6,
          "adjWr": 46.6,
          "pickRate": 56.2,
          "banRate": 6.3,
          "presence": 62.5,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": 15.5,
        "wrDelta": 0.1,
        "presence": 62.8,
        "previousPresence": 47.3,
        "wr": 46.8,
        "matches": 832040,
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
            "matches": 206669,
            "confidence": "alta"
          },
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 51.5,
            "delta": 1.5,
            "matches": 173122,
            "confidence": "alta"
          },
          {
            "name": "Mina",
            "slug": "mina",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/vampirebat_card.webp",
            "wr": 50.7,
            "delta": 0.7,
            "matches": 411699,
            "confidence": "alta"
          }
        ],
        "weak": [
          {
            "name": "Graves",
            "slug": "graves",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp",
            "wr": 38.1,
            "delta": -11.9,
            "matches": 446426,
            "confidence": "alta"
          },
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 38.9,
            "delta": -11.1,
            "matches": 361777,
            "confidence": "alta"
          },
          {
            "name": "Seven",
            "slug": "seven",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp",
            "wr": 39.7,
            "delta": -10.3,
            "matches": 397301,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 53,
          "delta": 2.2,
          "expected": 50.8,
          "matches": 120054,
          "confidence": "alta",
          "name": "Rat King",
          "slug": "rat-king",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp"
        },
        {
          "wr": 52.6,
          "delta": 1.5,
          "expected": 51.1,
          "matches": 223710,
          "confidence": "alta",
          "name": "Paige",
          "slug": "paige",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp"
        },
        {
          "wr": 52.6,
          "delta": 1.1,
          "expected": 51.5,
          "matches": 266645,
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
          "matches": 443710,
          "wins": 210714,
          "losses": 232996,
          "bans": 42502,
          "decided": 443710,
          "wr": 47.5,
          "adjWr": 47.5,
          "pickRate": 33.5,
          "banRate": 3.6,
          "presence": 37.1,
          "confidence": "alta"
        },
        "d30": {
          "matches": 2304119,
          "wins": 1093392,
          "losses": 1210727,
          "bans": 215514,
          "decided": 2304119,
          "wr": 47.5,
          "adjWr": 47.5,
          "pickRate": 33.4,
          "banRate": 3.3,
          "presence": 36.7,
          "confidence": "alta"
        },
        "d90": {
          "matches": 6332909,
          "wins": 2947850,
          "losses": 3385059,
          "bans": 446203,
          "decided": 6332909,
          "wr": 46.5,
          "adjWr": 46.5,
          "pickRate": 32.1,
          "banRate": 3.2,
          "presence": 35.3,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-10-04",
          "bucket": 1791072000,
          "matches": 290736,
          "wr": 44.7,
          "adjWr": 44.7,
          "pickRate": 30.9,
          "banRate": 3,
          "presence": 33.9,
          "partial": false
        },
        {
          "week": "2026-10-11",
          "bucket": 1791676800,
          "matches": 388482,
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
          "matches": 468677,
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
          "matches": 551033,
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
          "matches": 600843,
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
          "matches": 564479,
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
          "matches": 517140,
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
          "matches": 529637,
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
          "matches": 563471,
          "wr": 47.3,
          "adjWr": 47.3,
          "pickRate": 32.1,
          "banRate": 3,
          "presence": 35.1,
          "partial": false
        },
        {
          "week": "2026-12-06",
          "bucket": 1796515200,
          "matches": 565326,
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
          "matches": 563082,
          "wr": 47.6,
          "adjWr": 47.6,
          "pickRate": 34.3,
          "banRate": 3.5,
          "presence": 37.8,
          "partial": false
        },
        {
          "week": "2026-12-20",
          "bucket": 1797724800,
          "matches": 495204,
          "wr": 47.5,
          "adjWr": 47.5,
          "pickRate": 34,
          "banRate": 3.5,
          "presence": 37.5,
          "partial": false
        },
        {
          "week": "2026-12-27",
          "bucket": 1798329600,
          "matches": 73922,
          "wr": 47.8,
          "adjWr": 47.8,
          "pickRate": 33.2,
          "banRate": 3.7,
          "presence": 36.9,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": 1.7,
        "wrDelta": 0.3,
        "presence": 37.5,
        "previousPresence": 35.8,
        "wr": 47.5,
        "matches": 495204,
        "weeks": 12,
        "previousWeeks": 4
      },
      "counters": {
        "strong": [
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 52.8,
            "delta": 2.8,
            "matches": 132174,
            "confidence": "alta"
          },
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 51.8,
            "delta": 1.8,
            "matches": 200364,
            "confidence": "alta"
          },
          {
            "name": "Mina",
            "slug": "mina",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/vampirebat_card.webp",
            "wr": 51.6,
            "delta": 1.6,
            "matches": 426781,
            "confidence": "alta"
          }
        ],
        "weak": [
          {
            "name": "Graves",
            "slug": "graves",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp",
            "wr": 37.6,
            "delta": -12.4,
            "matches": 451214,
            "confidence": "alta"
          },
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 39.9,
            "delta": -10.1,
            "matches": 324247,
            "confidence": "alta"
          },
          {
            "name": "Seven",
            "slug": "seven",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp",
            "wr": 40.2,
            "delta": -9.8,
            "matches": 392436,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 54.2,
          "delta": 2.8,
          "expected": 51.5,
          "matches": 203084,
          "confidence": "alta",
          "name": "Paige",
          "slug": "paige",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp"
        },
        {
          "wr": 53.5,
          "delta": 2.3,
          "expected": 51.2,
          "matches": 209054,
          "confidence": "alta",
          "name": "Rat King",
          "slug": "rat-king",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp"
        },
        {
          "wr": 53.3,
          "delta": 2.2,
          "expected": 51.1,
          "matches": 207358,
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
          "matches": 163210,
          "wins": 76069,
          "losses": 87141,
          "bans": 19471,
          "decided": 163210,
          "wr": 46.6,
          "adjWr": 46.6,
          "pickRate": 12.3,
          "banRate": 1.6,
          "presence": 13.9,
          "confidence": "alta"
        },
        "d30": {
          "matches": 934703,
          "wins": 431058,
          "losses": 503645,
          "bans": 105732,
          "decided": 934703,
          "wr": 46.1,
          "adjWr": 46.1,
          "pickRate": 13.5,
          "banRate": 1.6,
          "presence": 15.1,
          "confidence": "alta"
        },
        "d90": {
          "matches": 2428475,
          "wins": 1107228,
          "losses": 1321247,
          "bans": 278594,
          "decided": 2428475,
          "wr": 45.6,
          "adjWr": 45.6,
          "pickRate": 12.3,
          "banRate": 2,
          "presence": 14.3,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-10-04",
          "bucket": 1791072000,
          "matches": 157947,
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
          "matches": 128301,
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
          "matches": 149796,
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
          "matches": 173083,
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
          "matches": 189520,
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
          "matches": 202152,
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
          "matches": 203540,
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
          "matches": 222652,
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
          "matches": 261081,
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
          "matches": 236413,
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
          "matches": 211057,
          "wr": 46.1,
          "adjWr": 46.1,
          "pickRate": 12.9,
          "banRate": 1.7,
          "presence": 14.6,
          "partial": false
        },
        {
          "week": "2026-12-20",
          "bucket": 1797724800,
          "matches": 178715,
          "wr": 46.3,
          "adjWr": 46.3,
          "pickRate": 12.3,
          "banRate": 1.6,
          "presence": 13.9,
          "partial": false
        },
        {
          "week": "2026-12-27",
          "bucket": 1798329600,
          "matches": 27452,
          "wr": 46.6,
          "adjWr": 46.6,
          "pickRate": 12.3,
          "banRate": 1.7,
          "presence": 14,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": -1.4,
        "wrDelta": 0.4,
        "presence": 13.9,
        "previousPresence": 15.3,
        "wr": 46.3,
        "matches": 178715,
        "weeks": 12,
        "previousWeeks": 4
      },
      "counters": {
        "strong": [
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 51.9,
            "delta": 1.9,
            "matches": 80752,
            "confidence": "alta"
          },
          {
            "name": "Mina",
            "slug": "mina",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/vampirebat_card.webp",
            "wr": 51.2,
            "delta": 1.2,
            "matches": 156019,
            "confidence": "alta"
          },
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 50.9,
            "delta": 0.9,
            "matches": 52713,
            "confidence": "alta"
          }
        ],
        "weak": [
          {
            "name": "Graves",
            "slug": "graves",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp",
            "wr": 39.5,
            "delta": -10.5,
            "matches": 182374,
            "confidence": "alta"
          },
          {
            "name": "Rat King",
            "slug": "rat-king",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp",
            "wr": 40.7,
            "delta": -9.3,
            "matches": 181199,
            "confidence": "alta"
          },
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 40.7,
            "delta": -9.3,
            "matches": 133558,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 53.9,
          "delta": 2.5,
          "expected": 51.4,
          "matches": 69274,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 52,
          "delta": 1.3,
          "expected": 50.8,
          "matches": 107476,
          "confidence": "alta",
          "name": "Rat King",
          "slug": "rat-king",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp"
        },
        {
          "wr": 52.1,
          "delta": 1.1,
          "expected": 51,
          "matches": 29414,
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
          "matches": 147653,
          "wins": 72573,
          "losses": 75080,
          "bans": 124362,
          "decided": 147653,
          "wr": 49.2,
          "adjWr": 49.2,
          "pickRate": 11.2,
          "banRate": 10.4,
          "presence": 21.6,
          "confidence": "alta"
        },
        "d30": {
          "matches": 868464,
          "wins": 422182,
          "losses": 446282,
          "bans": 516164,
          "decided": 868464,
          "wr": 48.6,
          "adjWr": 48.6,
          "pickRate": 12.6,
          "banRate": 8,
          "presence": 20.6,
          "confidence": "alta"
        },
        "d90": {
          "matches": 3108784,
          "wins": 1468987,
          "losses": 1639797,
          "bans": 710400,
          "decided": 3108784,
          "wr": 47.3,
          "adjWr": 47.3,
          "pickRate": 15.7,
          "banRate": 5.1,
          "presence": 20.8,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-10-04",
          "bucket": 1791072000,
          "matches": 165473,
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
          "matches": 621327,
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
          "matches": 334524,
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
          "matches": 253425,
          "wr": 46.1,
          "adjWr": 46.1,
          "pickRate": 14.7,
          "banRate": 0.3,
          "presence": 15,
          "partial": false
        },
        {
          "week": "2026-11-01",
          "bucket": 1793491200,
          "matches": 240570,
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
          "matches": 223327,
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
          "matches": 205157,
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
          "matches": 214169,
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
          "matches": 231896,
          "wr": 48.5,
          "adjWr": 48.5,
          "pickRate": 13.2,
          "banRate": 5.8,
          "presence": 19,
          "partial": false
        },
        {
          "week": "2026-12-06",
          "bucket": 1796515200,
          "matches": 219723,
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
          "matches": 208412,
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
          "matches": 167558,
          "wr": 49,
          "adjWr": 49,
          "pickRate": 11.5,
          "banRate": 10.2,
          "presence": 21.7,
          "partial": false
        },
        {
          "week": "2026-12-27",
          "bucket": 1798329600,
          "matches": 23223,
          "wr": 49.1,
          "adjWr": 49.1,
          "pickRate": 10.4,
          "banRate": 11.2,
          "presence": 21.6,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": 2.2,
        "wrDelta": 0.6,
        "presence": 21.7,
        "previousPresence": 19.5,
        "wr": 49,
        "matches": 167558,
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
            "matches": 64002,
            "confidence": "alta"
          },
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 53.4,
            "delta": 3.4,
            "matches": 98488,
            "confidence": "alta"
          },
          {
            "name": "Sinclair",
            "slug": "sinclair",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/magician_card.webp",
            "wr": 52.2,
            "delta": 2.2,
            "matches": 56323,
            "confidence": "alta"
          }
        ],
        "weak": [
          {
            "name": "Rat King",
            "slug": "rat-king",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp",
            "wr": 39.9,
            "delta": -10.1,
            "matches": 269750,
            "confidence": "alta"
          },
          {
            "name": "Graves",
            "slug": "graves",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp",
            "wr": 40.7,
            "delta": -9.3,
            "matches": 225763,
            "confidence": "alta"
          },
          {
            "name": "Baba",
            "slug": "baba",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/baba_card.webp",
            "wr": 40.8,
            "delta": -9.2,
            "matches": 115602,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 55.5,
          "delta": 3.3,
          "expected": 52.3,
          "matches": 108435,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 51.9,
          "delta": 1.4,
          "expected": 50.6,
          "matches": 70424,
          "confidence": "alta",
          "name": "Baba",
          "slug": "baba",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/baba_card.webp"
        },
        {
          "wr": 49.9,
          "delta": 1.2,
          "expected": 48.7,
          "matches": 37760,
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
          "matches": 270387,
          "wins": 123471,
          "losses": 146916,
          "bans": 105987,
          "decided": 270387,
          "wr": 45.7,
          "adjWr": 45.7,
          "pickRate": 20.4,
          "banRate": 8.9,
          "presence": 29.3,
          "confidence": "alta"
        },
        "d30": {
          "matches": 1436065,
          "wins": 656321,
          "losses": 779744,
          "bans": 560864,
          "decided": 1436065,
          "wr": 45.7,
          "adjWr": 45.7,
          "pickRate": 20.8,
          "banRate": 8.7,
          "presence": 29.5,
          "confidence": "alta"
        },
        "d90": {
          "matches": 3696538,
          "wins": 1694309,
          "losses": 2002229,
          "bans": 1332145,
          "decided": 3696538,
          "wr": 45.8,
          "adjWr": 45.8,
          "pickRate": 18.7,
          "banRate": 9.5,
          "presence": 28.2,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-10-04",
          "bucket": 1791072000,
          "matches": 189242,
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
          "matches": 211666,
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
          "matches": 232503,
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
          "matches": 256836,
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
          "matches": 306519,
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
          "matches": 338020,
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
          "matches": 324333,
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
          "matches": 330365,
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
          "matches": 361155,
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
          "matches": 354044,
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
          "matches": 350406,
          "wr": 45.4,
          "adjWr": 45.4,
          "pickRate": 21.3,
          "banRate": 8.8,
          "presence": 30.1,
          "partial": false
        },
        {
          "week": "2026-12-20",
          "bucket": 1797724800,
          "matches": 297388,
          "wr": 45.7,
          "adjWr": 45.7,
          "pickRate": 20.4,
          "banRate": 8.9,
          "presence": 29.3,
          "partial": false
        },
        {
          "week": "2026-12-27",
          "bucket": 1798329600,
          "matches": 45888,
          "wr": 45.3,
          "adjWr": 45.3,
          "pickRate": 20.6,
          "banRate": 8.9,
          "presence": 29.5,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": 0.3,
        "wrDelta": -0.1,
        "presence": 29.3,
        "previousPresence": 29.1,
        "wr": 45.7,
        "matches": 297388,
        "weeks": 12,
        "previousWeeks": 4
      },
      "counters": {
        "strong": [
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 52,
            "delta": 2,
            "matches": 73439,
            "confidence": "alta"
          },
          {
            "name": "Mina",
            "slug": "mina",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/vampirebat_card.webp",
            "wr": 51.5,
            "delta": 1.5,
            "matches": 241042,
            "confidence": "alta"
          },
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 51.4,
            "delta": 1.4,
            "matches": 133035,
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
            "matches": 285496,
            "confidence": "alta"
          },
          {
            "name": "Rat King",
            "slug": "rat-king",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp",
            "wr": 38.9,
            "delta": -11.1,
            "matches": 262744,
            "confidence": "alta"
          },
          {
            "name": "Seven",
            "slug": "seven",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp",
            "wr": 40.5,
            "delta": -9.5,
            "matches": 221598,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 54.3,
          "delta": 2.8,
          "expected": 51.5,
          "matches": 118012,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 52.8,
          "delta": 2,
          "expected": 50.8,
          "matches": 118755,
          "confidence": "alta",
          "name": "Seven",
          "slug": "seven",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp"
        },
        {
          "wr": 51.2,
          "delta": 1.4,
          "expected": 49.8,
          "matches": 47684,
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
          "matches": 581193,
          "wins": 262155,
          "losses": 319038,
          "bans": 12772,
          "decided": 581193,
          "wr": 45.1,
          "adjWr": 45.1,
          "pickRate": 43.9,
          "banRate": 1.1,
          "presence": 45,
          "confidence": "alta"
        },
        "d30": {
          "matches": 2979713,
          "wins": 1352244,
          "losses": 1627469,
          "bans": 69774,
          "decided": 2979713,
          "wr": 45.4,
          "adjWr": 45.4,
          "pickRate": 43.1,
          "banRate": 1.1,
          "presence": 44.2,
          "confidence": "alta"
        },
        "d90": {
          "matches": 8323397,
          "wins": 3835828,
          "losses": 4487569,
          "bans": 158741,
          "decided": 8323397,
          "wr": 46.1,
          "adjWr": 46.1,
          "pickRate": 42.1,
          "banRate": 1.1,
          "presence": 43.2,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-10-04",
          "bucket": 1791072000,
          "matches": 407955,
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
          "matches": 503674,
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
          "matches": 615346,
          "wr": 47.2,
          "adjWr": 47.2,
          "pickRate": 39.3,
          "banRate": 1.4,
          "presence": 40.7,
          "partial": false
        },
        {
          "week": "2026-10-25",
          "bucket": 1792886400,
          "matches": 710382,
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
          "matches": 778565,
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
          "matches": 755824,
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
          "matches": 693609,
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
          "matches": 711080,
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
          "matches": 752729,
          "wr": 45.8,
          "adjWr": 45.8,
          "pickRate": 42.9,
          "banRate": 1.1,
          "presence": 44,
          "partial": false
        },
        {
          "week": "2026-12-06",
          "bucket": 1796515200,
          "matches": 715763,
          "wr": 45.4,
          "adjWr": 45.4,
          "pickRate": 42.2,
          "banRate": 1.1,
          "presence": 43.3,
          "partial": false
        },
        {
          "week": "2026-12-13",
          "bucket": 1797120000,
          "matches": 712990,
          "wr": 45.1,
          "adjWr": 45.1,
          "pickRate": 43.4,
          "banRate": 1.1,
          "presence": 44.5,
          "partial": false
        },
        {
          "week": "2026-12-20",
          "bucket": 1797724800,
          "matches": 639181,
          "wr": 45.1,
          "adjWr": 45.1,
          "pickRate": 43.9,
          "banRate": 1.1,
          "presence": 45,
          "partial": false
        },
        {
          "week": "2026-12-27",
          "bucket": 1798329600,
          "matches": 98621,
          "wr": 45.1,
          "adjWr": 45.1,
          "pickRate": 44.3,
          "banRate": 1.1,
          "presence": 45.4,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": 1.4,
        "wrDelta": -0.4,
        "presence": 45,
        "previousPresence": 43.6,
        "wr": 45.1,
        "matches": 639181,
        "weeks": 12,
        "previousWeeks": 4
      },
      "counters": {
        "strong": [
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 51.7,
            "delta": 1.7,
            "matches": 276256,
            "confidence": "alta"
          },
          {
            "name": "Mina",
            "slug": "mina",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/vampirebat_card.webp",
            "wr": 51.7,
            "delta": 1.7,
            "matches": 553507,
            "confidence": "alta"
          },
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 51.4,
            "delta": 1.4,
            "matches": 178081,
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
            "matches": 630149,
            "confidence": "alta"
          },
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 39.1,
            "delta": -10.9,
            "matches": 396235,
            "confidence": "alta"
          },
          {
            "name": "Rat King",
            "slug": "rat-king",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp",
            "wr": 39.3,
            "delta": -10.7,
            "matches": 612649,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 52.7,
          "delta": 1.8,
          "expected": 50.9,
          "matches": 163823,
          "confidence": "alta",
          "name": "Seven",
          "slug": "seven",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp"
        },
        {
          "wr": 53,
          "delta": 1.8,
          "expected": 51.3,
          "matches": 303116,
          "confidence": "alta",
          "name": "Paige",
          "slug": "paige",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp"
        },
        {
          "wr": 53.5,
          "delta": 1.8,
          "expected": 51.7,
          "matches": 322118,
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
          "matches": 356104,
          "wins": 189654,
          "losses": 166450,
          "bans": 97669,
          "decided": 356104,
          "wr": 53.3,
          "adjWr": 53.3,
          "pickRate": 26.9,
          "banRate": 8.2,
          "presence": 35.1,
          "confidence": "alta"
        },
        "d30": {
          "matches": 1921190,
          "wins": 1017469,
          "losses": 903721,
          "bans": 566365,
          "decided": 1921190,
          "wr": 53,
          "adjWr": 53,
          "pickRate": 27.8,
          "banRate": 8.8,
          "presence": 36.6,
          "confidence": "alta"
        },
        "d90": {
          "matches": 5936310,
          "wins": 3179574,
          "losses": 2756736,
          "bans": 1342168,
          "decided": 5936310,
          "wr": 53.6,
          "adjWr": 53.6,
          "pickRate": 30.1,
          "banRate": 9.6,
          "presence": 39.7,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-10-04",
          "bucket": 1791072000,
          "matches": 262729,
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
          "matches": 363904,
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
          "matches": 481988,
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
          "matches": 575860,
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
          "matches": 585707,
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
          "matches": 571575,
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
          "matches": 530312,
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
          "matches": 526008,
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
          "matches": 499400,
          "wr": 52.7,
          "adjWr": 52.7,
          "pickRate": 28.5,
          "banRate": 9.2,
          "presence": 37.7,
          "partial": false
        },
        {
          "week": "2026-12-06",
          "bucket": 1796515200,
          "matches": 479656,
          "wr": 53,
          "adjWr": 53,
          "pickRate": 28.3,
          "banRate": 9,
          "presence": 37.3,
          "partial": false
        },
        {
          "week": "2026-12-13",
          "bucket": 1797120000,
          "matches": 451674,
          "wr": 53,
          "adjWr": 53,
          "pickRate": 27.5,
          "banRate": 8.6,
          "presence": 36.1,
          "partial": false
        },
        {
          "week": "2026-12-20",
          "bucket": 1797724800,
          "matches": 391941,
          "wr": 53.2,
          "adjWr": 53.2,
          "pickRate": 26.9,
          "banRate": 8.3,
          "presence": 35.2,
          "partial": false
        },
        {
          "week": "2026-12-27",
          "bucket": 1798329600,
          "matches": 58320,
          "wr": 53,
          "adjWr": 53,
          "pickRate": 26.2,
          "banRate": 8.2,
          "presence": 34.4,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": -2.6,
        "wrDelta": 0.2,
        "presence": 35.2,
        "previousPresence": 37.8,
        "wr": 53.2,
        "matches": 391941,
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
            "matches": 155644,
            "confidence": "alta"
          },
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 59.4,
            "delta": 9.4,
            "matches": 135455,
            "confidence": "alta"
          },
          {
            "name": "Mina",
            "slug": "mina",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/vampirebat_card.webp",
            "wr": 59.3,
            "delta": 9.3,
            "matches": 346332,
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
            "matches": 403817,
            "confidence": "alta"
          },
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 47.4,
            "delta": -2.6,
            "matches": 339115,
            "confidence": "alta"
          },
          {
            "name": "Seven",
            "slug": "seven",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp",
            "wr": 48.2,
            "delta": -1.8,
            "matches": 432854,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 61.7,
          "delta": 7,
          "expected": 54.8,
          "matches": 139126,
          "confidence": "alta",
          "name": "Rat King",
          "slug": "rat-king",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp"
        },
        {
          "wr": 59.9,
          "delta": 5.2,
          "expected": 54.7,
          "matches": 162323,
          "confidence": "alta",
          "name": "Seven",
          "slug": "seven",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp"
        },
        {
          "wr": 60.1,
          "delta": 5.1,
          "expected": 55,
          "matches": 203687,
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
          "matches": 410608,
          "wins": 201917,
          "losses": 208691,
          "bans": 98640,
          "decided": 410608,
          "wr": 49.2,
          "adjWr": 49.2,
          "pickRate": 31,
          "banRate": 8.3,
          "presence": 39.3,
          "confidence": "alta"
        },
        "d30": {
          "matches": 2080423,
          "wins": 1023479,
          "losses": 1056944,
          "bans": 522428,
          "decided": 2080423,
          "wr": 49.2,
          "adjWr": 49.2,
          "pickRate": 30.1,
          "banRate": 8.1,
          "presence": 38.2,
          "confidence": "alta"
        },
        "d90": {
          "matches": 6032636,
          "wins": 2969294,
          "losses": 3063342,
          "bans": 1203086,
          "decided": 6032636,
          "wr": 49.2,
          "adjWr": 49.2,
          "pickRate": 30.5,
          "banRate": 8.6,
          "presence": 39.1,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-10-04",
          "bucket": 1791072000,
          "matches": 320385,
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
          "matches": 427331,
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
          "matches": 482248,
          "wr": 48.4,
          "adjWr": 48.4,
          "pickRate": 30.8,
          "banRate": 11.1,
          "presence": 41.9,
          "partial": false
        },
        {
          "week": "2026-10-25",
          "bucket": 1792886400,
          "matches": 515067,
          "wr": 49.1,
          "adjWr": 49.1,
          "pickRate": 30,
          "banRate": 10.7,
          "presence": 40.7,
          "partial": false
        },
        {
          "week": "2026-11-01",
          "bucket": 1793491200,
          "matches": 558333,
          "wr": 49.4,
          "adjWr": 49.4,
          "pickRate": 31.2,
          "banRate": 8.8,
          "presence": 40,
          "partial": false
        },
        {
          "week": "2026-11-08",
          "bucket": 1794096000,
          "matches": 544844,
          "wr": 49.2,
          "adjWr": 49.2,
          "pickRate": 30.1,
          "banRate": 8.6,
          "presence": 38.7,
          "partial": false
        },
        {
          "week": "2026-11-15",
          "bucket": 1794700800,
          "matches": 503148,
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
          "matches": 485942,
          "wr": 49.4,
          "adjWr": 49.4,
          "pickRate": 28.5,
          "banRate": 7.4,
          "presence": 35.9,
          "partial": false
        },
        {
          "week": "2026-11-29",
          "bucket": 1795910400,
          "matches": 531053,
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
          "matches": 500820,
          "wr": 49,
          "adjWr": 49,
          "pickRate": 29.5,
          "banRate": 8.2,
          "presence": 37.7,
          "partial": false
        },
        {
          "week": "2026-12-13",
          "bucket": 1797120000,
          "matches": 490067,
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
          "matches": 448778,
          "wr": 49.2,
          "adjWr": 49.2,
          "pickRate": 30.9,
          "banRate": 8.2,
          "presence": 39.1,
          "partial": false
        },
        {
          "week": "2026-12-27",
          "bucket": 1798329600,
          "matches": 67862,
          "wr": 49.2,
          "adjWr": 49.2,
          "pickRate": 30.5,
          "banRate": 8.7,
          "presence": 39.2,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": 1.7,
        "wrDelta": 0,
        "presence": 39.1,
        "previousPresence": 37.4,
        "wr": 49.2,
        "matches": 448778,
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
            "matches": 253126,
            "confidence": "alta"
          },
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 54,
            "delta": 4,
            "matches": 100134,
            "confidence": "alta"
          },
          {
            "name": "Shiv",
            "slug": "shiv",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/shiv_card.webp",
            "wr": 53.8,
            "delta": 3.8,
            "matches": 293895,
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
            "matches": 496555,
            "confidence": "alta"
          },
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 43.2,
            "delta": -6.8,
            "matches": 274280,
            "confidence": "alta"
          },
          {
            "name": "Rat King",
            "slug": "rat-king",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp",
            "wr": 43.9,
            "delta": -6.1,
            "matches": 540528,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 56.5,
          "delta": 3.3,
          "expected": 53.2,
          "matches": 208201,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 54.2,
          "delta": 2.9,
          "expected": 51.4,
          "matches": 127297,
          "confidence": "alta",
          "name": "Lady Geist",
          "slug": "lady-geist",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/spectre_card.webp"
        },
        {
          "wr": 54.3,
          "delta": 2.9,
          "expected": 51.4,
          "matches": 169440,
          "confidence": "alta",
          "name": "Victor",
          "slug": "victor",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/frank_card.webp"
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
          "matches": 262916,
          "wins": 129833,
          "losses": 133083,
          "bans": 47806,
          "decided": 262916,
          "wr": 49.4,
          "adjWr": 49.4,
          "pickRate": 19.9,
          "banRate": 4,
          "presence": 23.9,
          "confidence": "alta"
        },
        "d30": {
          "matches": 1386380,
          "wins": 682354,
          "losses": 704026,
          "bans": 237498,
          "decided": 1386380,
          "wr": 49.2,
          "adjWr": 49.2,
          "pickRate": 20.1,
          "banRate": 3.7,
          "presence": 23.8,
          "confidence": "alta"
        },
        "d90": {
          "matches": 4490637,
          "wins": 2217313,
          "losses": 2273324,
          "bans": 476559,
          "decided": 4490637,
          "wr": 49.4,
          "adjWr": 49.4,
          "pickRate": 22.7,
          "banRate": 3.4,
          "presence": 26.1,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-10-11",
          "bucket": 1791676800,
          "matches": 228059,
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
          "matches": 896143,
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
          "matches": 617438,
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
          "matches": 407829,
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
          "matches": 352540,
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
          "matches": 316924,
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
          "matches": 312292,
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
          "matches": 355917,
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
          "matches": 340825,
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
          "matches": 328611,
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
          "matches": 291155,
          "wr": 49.5,
          "adjWr": 49.5,
          "pickRate": 20,
          "banRate": 4,
          "presence": 24,
          "partial": false
        },
        {
          "week": "2026-12-27",
          "bucket": 1798329600,
          "matches": 42904,
          "wr": 49.2,
          "adjWr": 49.2,
          "pickRate": 19.3,
          "banRate": 4.2,
          "presence": 23.5,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": 0.9,
        "wrDelta": 0.6,
        "presence": 24,
        "previousPresence": 23.2,
        "wr": 49.5,
        "matches": 291155,
        "weeks": 11,
        "previousWeeks": 4
      },
      "counters": {
        "strong": [
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 55,
            "delta": 5,
            "matches": 96775,
            "confidence": "alta"
          },
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 54.7,
            "delta": 4.7,
            "matches": 150876,
            "confidence": "alta"
          },
          {
            "name": "Mina",
            "slug": "mina",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/vampirebat_card.webp",
            "wr": 54.6,
            "delta": 4.6,
            "matches": 306802,
            "confidence": "alta"
          }
        ],
        "weak": [
          {
            "name": "Graves",
            "slug": "graves",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp",
            "wr": 42.6,
            "delta": -7.4,
            "matches": 348051,
            "confidence": "alta"
          },
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 43.1,
            "delta": -6.9,
            "matches": 236676,
            "confidence": "alta"
          },
          {
            "name": "Rat King",
            "slug": "rat-king",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp",
            "wr": 43.4,
            "delta": -6.6,
            "matches": 339796,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 57.3,
          "delta": 4,
          "expected": 53.3,
          "matches": 155543,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 55.8,
          "delta": 2.9,
          "expected": 52.9,
          "matches": 108511,
          "confidence": "alta",
          "name": "Paige",
          "slug": "paige",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp"
        },
        {
          "wr": 54,
          "delta": 2.4,
          "expected": 51.6,
          "matches": 46483,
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
          "matches": 187788,
          "wins": 87733,
          "losses": 100055,
          "bans": 19078,
          "decided": 187788,
          "wr": 46.7,
          "adjWr": 46.7,
          "pickRate": 14.2,
          "banRate": 1.6,
          "presence": 15.8,
          "confidence": "alta"
        },
        "d30": {
          "matches": 1034083,
          "wins": 480768,
          "losses": 553315,
          "bans": 102548,
          "decided": 1034083,
          "wr": 46.5,
          "adjWr": 46.5,
          "pickRate": 15,
          "banRate": 1.6,
          "presence": 16.6,
          "confidence": "alta"
        },
        "d90": {
          "matches": 2815710,
          "wins": 1297548,
          "losses": 1518162,
          "bans": 260669,
          "decided": 2815710,
          "wr": 46.1,
          "adjWr": 46.1,
          "pickRate": 14.3,
          "banRate": 1.9,
          "presence": 16.2,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-10-04",
          "bucket": 1791072000,
          "matches": 130202,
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
          "matches": 163963,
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
          "matches": 187081,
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
          "matches": 218527,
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
          "matches": 261190,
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
          "matches": 265233,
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
          "matches": 245103,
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
          "matches": 247640,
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
          "matches": 264154,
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
          "matches": 257803,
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
          "matches": 251480,
          "wr": 46.4,
          "adjWr": 46.4,
          "pickRate": 15.3,
          "banRate": 1.6,
          "presence": 16.9,
          "partial": false
        },
        {
          "week": "2026-12-20",
          "bucket": 1797724800,
          "matches": 208445,
          "wr": 46.6,
          "adjWr": 46.6,
          "pickRate": 14.3,
          "banRate": 1.6,
          "presence": 15.9,
          "partial": false
        },
        {
          "week": "2026-12-27",
          "bucket": 1798329600,
          "matches": 31612,
          "wr": 46.6,
          "adjWr": 46.6,
          "pickRate": 14.2,
          "banRate": 1.6,
          "presence": 15.8,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": -0.7,
        "wrDelta": 0.4,
        "presence": 15.9,
        "previousPresence": 16.6,
        "wr": 46.6,
        "matches": 208445,
        "weeks": 12,
        "previousWeeks": 4
      },
      "counters": {
        "strong": [
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 51.7,
            "delta": 1.7,
            "matches": 59818,
            "confidence": "alta"
          },
          {
            "name": "Mina",
            "slug": "mina",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/vampirebat_card.webp",
            "wr": 51.5,
            "delta": 1.5,
            "matches": 166184,
            "confidence": "alta"
          },
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 51.4,
            "delta": 1.4,
            "matches": 97888,
            "confidence": "alta"
          }
        ],
        "weak": [
          {
            "name": "Graves",
            "slug": "graves",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp",
            "wr": 38.4,
            "delta": -11.6,
            "matches": 198476,
            "confidence": "alta"
          },
          {
            "name": "Rat King",
            "slug": "rat-king",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp",
            "wr": 39.9,
            "delta": -10.1,
            "matches": 226939,
            "confidence": "alta"
          },
          {
            "name": "Seven",
            "slug": "seven",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp",
            "wr": 40.4,
            "delta": -9.6,
            "matches": 158846,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 54,
          "delta": 2.3,
          "expected": 51.7,
          "matches": 111028,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 53.4,
          "delta": 2.1,
          "expected": 51.3,
          "matches": 23368,
          "confidence": "alta",
          "name": "Paige",
          "slug": "paige",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp"
        },
        {
          "wr": 52.8,
          "delta": 1.8,
          "expected": 51,
          "matches": 86166,
          "confidence": "alta",
          "name": "Rat King",
          "slug": "rat-king",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp"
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
          "matches": 224155,
          "wins": 109381,
          "losses": 114774,
          "bans": 31699,
          "decided": 224155,
          "wr": 48.8,
          "adjWr": 48.8,
          "pickRate": 16.9,
          "banRate": 2.7,
          "presence": 19.6,
          "confidence": "alta"
        },
        "d30": {
          "matches": 1142346,
          "wins": 546538,
          "losses": 595808,
          "bans": 144067,
          "decided": 1142346,
          "wr": 47.8,
          "adjWr": 47.8,
          "pickRate": 16.5,
          "banRate": 2.2,
          "presence": 18.7,
          "confidence": "alta"
        },
        "d90": {
          "matches": 3034247,
          "wins": 1418380,
          "losses": 1615867,
          "bans": 283048,
          "decided": 3034247,
          "wr": 46.7,
          "adjWr": 46.7,
          "pickRate": 15.4,
          "banRate": 2,
          "presence": 17.4,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-10-04",
          "bucket": 1791072000,
          "matches": 147357,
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
          "matches": 181085,
          "wr": 46.1,
          "adjWr": 46.1,
          "pickRate": 14.5,
          "banRate": 2.6,
          "presence": 17.1,
          "partial": false
        },
        {
          "week": "2026-10-18",
          "bucket": 1792281600,
          "matches": 216304,
          "wr": 45.6,
          "adjWr": 45.7,
          "pickRate": 13.8,
          "banRate": 2.4,
          "presence": 16.2,
          "partial": false
        },
        {
          "week": "2026-10-25",
          "bucket": 1792886400,
          "matches": 247598,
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
          "matches": 257159,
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
          "matches": 265006,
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
          "matches": 244164,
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
          "matches": 259696,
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
          "matches": 283761,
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
          "matches": 280742,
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
          "matches": 271926,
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
          "matches": 246627,
          "wr": 48.7,
          "adjWr": 48.7,
          "pickRate": 17,
          "banRate": 2.6,
          "presence": 19.6,
          "partial": false
        },
        {
          "week": "2026-12-27",
          "bucket": 1798329600,
          "matches": 37311,
          "wr": 48.3,
          "adjWr": 48.3,
          "pickRate": 16.7,
          "banRate": 2.9,
          "presence": 19.6,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": 1.5,
        "wrDelta": 1.4,
        "presence": 19.6,
        "previousPresence": 18.1,
        "wr": 48.7,
        "matches": 246627,
        "weeks": 12,
        "previousWeeks": 4
      },
      "counters": {
        "strong": [
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 52.9,
            "delta": 2.9,
            "matches": 75199,
            "confidence": "alta"
          },
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 52.4,
            "delta": 2.4,
            "matches": 68500,
            "confidence": "alta"
          },
          {
            "name": "Shiv",
            "slug": "shiv",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/shiv_card.webp",
            "wr": 51.8,
            "delta": 1.8,
            "matches": 188972,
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
            "matches": 211323,
            "confidence": "alta"
          },
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 40.6,
            "delta": -9.4,
            "matches": 177692,
            "confidence": "alta"
          },
          {
            "name": "Rat King",
            "slug": "rat-king",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp",
            "wr": 41.7,
            "delta": -8.3,
            "matches": 233188,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 54,
          "delta": 2.5,
          "expected": 51.6,
          "matches": 88245,
          "confidence": "alta",
          "name": "Paige",
          "slug": "paige",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp"
        },
        {
          "wr": 53.4,
          "delta": 2.2,
          "expected": 51.2,
          "matches": 74876,
          "confidence": "alta",
          "name": "Seven",
          "slug": "seven",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp"
        },
        {
          "wr": 53.6,
          "delta": 1.6,
          "expected": 52,
          "matches": 120566,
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
          "matches": 285391,
          "wins": 144918,
          "losses": 140473,
          "bans": 36166,
          "decided": 285391,
          "wr": 50.8,
          "adjWr": 50.8,
          "pickRate": 21.6,
          "banRate": 3,
          "presence": 24.6,
          "confidence": "alta"
        },
        "d30": {
          "matches": 1642352,
          "wins": 849622,
          "losses": 792730,
          "bans": 226890,
          "decided": 1642352,
          "wr": 51.7,
          "adjWr": 51.7,
          "pickRate": 23.8,
          "banRate": 3.5,
          "presence": 27.3,
          "confidence": "alta"
        },
        "d90": {
          "matches": 3552043,
          "wins": 1796171,
          "losses": 1755872,
          "bans": 343204,
          "decided": 3552043,
          "wr": 50.6,
          "adjWr": 50.6,
          "pickRate": 18,
          "banRate": 2.4,
          "presence": 20.4,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-10-04",
          "bucket": 1791072000,
          "matches": 105959,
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
          "matches": 125095,
          "wr": 46.5,
          "adjWr": 46.5,
          "pickRate": 10,
          "banRate": 2.4,
          "presence": 12.4,
          "partial": false
        },
        {
          "week": "2026-10-18",
          "bucket": 1792281600,
          "matches": 172494,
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
          "matches": 234715,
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
          "matches": 325775,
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
          "matches": 300540,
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
          "matches": 271650,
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
          "matches": 341894,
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
          "matches": 465192,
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
          "matches": 406857,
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
          "matches": 366939,
          "wr": 51.3,
          "adjWr": 51.3,
          "pickRate": 22.3,
          "banRate": 3.4,
          "presence": 25.7,
          "partial": false
        },
        {
          "week": "2026-12-20",
          "bucket": 1797724800,
          "matches": 311904,
          "wr": 50.9,
          "adjWr": 50.9,
          "pickRate": 21.4,
          "banRate": 3.1,
          "presence": 24.5,
          "partial": false
        },
        {
          "week": "2026-12-27",
          "bucket": 1798329600,
          "matches": 50172,
          "wr": 51.4,
          "adjWr": 51.4,
          "pickRate": 22.5,
          "banRate": 3.1,
          "presence": 25.6,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": -1.9,
        "wrDelta": -0.9,
        "presence": 24.5,
        "previousPresence": 26.4,
        "wr": 50.9,
        "matches": 311904,
        "weeks": 12,
        "previousWeeks": 4
      },
      "counters": {
        "strong": [
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 56.7,
            "delta": 6.7,
            "matches": 138532,
            "confidence": "alta"
          },
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 55.7,
            "delta": 5.7,
            "matches": 73817,
            "confidence": "alta"
          },
          {
            "name": "Mina",
            "slug": "mina",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/vampirebat_card.webp",
            "wr": 55.4,
            "delta": 5.4,
            "matches": 247736,
            "confidence": "alta"
          }
        ],
        "weak": [
          {
            "name": "Graves",
            "slug": "graves",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp",
            "wr": 43.7,
            "delta": -6.3,
            "matches": 247496,
            "confidence": "alta"
          },
          {
            "name": "Rat King",
            "slug": "rat-king",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp",
            "wr": 44,
            "delta": -6,
            "matches": 273494,
            "confidence": "alta"
          },
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 44.5,
            "delta": -5.5,
            "matches": 137682,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 57.8,
          "delta": 4.6,
          "expected": 53.2,
          "matches": 90667,
          "confidence": "alta",
          "name": "Seven",
          "slug": "seven",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp"
        },
        {
          "wr": 57.1,
          "delta": 3.6,
          "expected": 53.5,
          "matches": 124460,
          "confidence": "alta",
          "name": "Paige",
          "slug": "paige",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp"
        },
        {
          "wr": 56.9,
          "delta": 3.6,
          "expected": 53.3,
          "matches": 121612,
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
          "matches": 275804,
          "wins": 128957,
          "losses": 146847,
          "bans": 63880,
          "decided": 275804,
          "wr": 46.8,
          "adjWr": 46.8,
          "pickRate": 20.8,
          "banRate": 5.4,
          "presence": 26.2,
          "confidence": "alta"
        },
        "d30": {
          "matches": 1512046,
          "wins": 703071,
          "losses": 808975,
          "bans": 467261,
          "decided": 1512046,
          "wr": 46.5,
          "adjWr": 46.5,
          "pickRate": 21.9,
          "banRate": 7.2,
          "presence": 29.1,
          "confidence": "alta"
        },
        "d90": {
          "matches": 5855750,
          "wins": 2879467,
          "losses": 2976283,
          "bans": 1075589,
          "decided": 5855750,
          "wr": 49.2,
          "adjWr": 49.2,
          "pickRate": 29.6,
          "banRate": 7.7,
          "presence": 37.3,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-10-04",
          "bucket": 1791072000,
          "matches": 303652,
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
          "matches": 393572,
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
          "matches": 519222,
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
          "matches": 612607,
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
          "matches": 627700,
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
          "matches": 649335,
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
          "matches": 594185,
          "wr": 49.8,
          "adjWr": 49.8,
          "pickRate": 34.7,
          "banRate": 10.1,
          "presence": 44.8,
          "partial": false
        },
        {
          "week": "2026-11-22",
          "bucket": 1795305600,
          "matches": 524961,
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
          "matches": 405233,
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
          "matches": 377391,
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
          "matches": 347173,
          "wr": 46.6,
          "adjWr": 46.6,
          "pickRate": 21.1,
          "banRate": 6.4,
          "presence": 27.5,
          "partial": false
        },
        {
          "week": "2026-12-20",
          "bucket": 1797724800,
          "matches": 303009,
          "wr": 46.7,
          "adjWr": 46.7,
          "pickRate": 20.8,
          "banRate": 5.4,
          "presence": 26.2,
          "partial": false
        },
        {
          "week": "2026-12-27",
          "bucket": 1798329600,
          "matches": 46002,
          "wr": 46.4,
          "adjWr": 46.4,
          "pickRate": 20.6,
          "banRate": 5.4,
          "presence": 26,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": -6.6,
        "wrDelta": -0.3,
        "presence": 26.2,
        "previousPresence": 32.8,
        "wr": 46.7,
        "matches": 303009,
        "weeks": 12,
        "previousWeeks": 4
      },
      "counters": {
        "strong": [
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 55.1,
            "delta": 5.1,
            "matches": 149323,
            "confidence": "alta"
          },
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 54.8,
            "delta": 4.8,
            "matches": 132276,
            "confidence": "alta"
          },
          {
            "name": "Shiv",
            "slug": "shiv",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/shiv_card.webp",
            "wr": 54.1,
            "delta": 4.1,
            "matches": 327665,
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
            "matches": 341343,
            "confidence": "alta"
          },
          {
            "name": "Graves",
            "slug": "graves",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp",
            "wr": 42.9,
            "delta": -7.1,
            "matches": 417551,
            "confidence": "alta"
          },
          {
            "name": "Rat King",
            "slug": "rat-king",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp",
            "wr": 44.3,
            "delta": -5.7,
            "matches": 440522,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 55.9,
          "delta": 3.1,
          "expected": 52.8,
          "matches": 161075,
          "confidence": "alta",
          "name": "Paige",
          "slug": "paige",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp"
        },
        {
          "wr": 55.8,
          "delta": 2.6,
          "expected": 53.2,
          "matches": 231953,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 55.1,
          "delta": 2.6,
          "expected": 52.6,
          "matches": 278920,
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
          "matches": 305783,
          "wins": 145836,
          "losses": 159947,
          "bans": 35943,
          "decided": 305783,
          "wr": 47.7,
          "adjWr": 47.7,
          "pickRate": 23.1,
          "banRate": 3,
          "presence": 26.1,
          "confidence": "alta"
        },
        "d30": {
          "matches": 1736191,
          "wins": 828059,
          "losses": 908132,
          "bans": 203279,
          "decided": 1736191,
          "wr": 47.7,
          "adjWr": 47.7,
          "pickRate": 25.1,
          "banRate": 3.1,
          "presence": 28.2,
          "confidence": "alta"
        },
        "d90": {
          "matches": 5163613,
          "wins": 2448510,
          "losses": 2715103,
          "bans": 509030,
          "decided": 5163613,
          "wr": 47.4,
          "adjWr": 47.4,
          "pickRate": 26.1,
          "banRate": 3.6,
          "presence": 29.7,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-10-04",
          "bucket": 1791072000,
          "matches": 245265,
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
          "matches": 331518,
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
          "matches": 407982,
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
          "matches": 490644,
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
          "matches": 498871,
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
          "matches": 477678,
          "wr": 47.4,
          "adjWr": 47.4,
          "pickRate": 26.4,
          "banRate": 3.8,
          "presence": 30.2,
          "partial": false
        },
        {
          "week": "2026-11-15",
          "bucket": 1794700800,
          "matches": 438779,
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
          "matches": 439024,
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
          "matches": 468142,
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
          "matches": 434470,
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
          "matches": 405812,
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
          "matches": 339010,
          "wr": 47.9,
          "adjWr": 47.9,
          "pickRate": 23.3,
          "banRate": 3,
          "presence": 26.3,
          "partial": false
        },
        {
          "week": "2026-12-27",
          "bucket": 1798329600,
          "matches": 51509,
          "wr": 47.9,
          "adjWr": 47.9,
          "pickRate": 23.1,
          "banRate": 2.9,
          "presence": 26,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": -2.6,
        "wrDelta": 0.3,
        "presence": 26.3,
        "previousPresence": 28.9,
        "wr": 47.9,
        "matches": 339010,
        "weeks": 12,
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
            "matches": 100581,
            "confidence": "alta"
          },
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 52.9,
            "delta": 2.9,
            "matches": 191471,
            "confidence": "alta"
          },
          {
            "name": "Sinclair",
            "slug": "sinclair",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/magician_card.webp",
            "wr": 51.9,
            "delta": 1.9,
            "matches": 101920,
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
            "matches": 375724,
            "confidence": "alta"
          },
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 40.3,
            "delta": -9.7,
            "matches": 227776,
            "confidence": "alta"
          },
          {
            "name": "Seven",
            "slug": "seven",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp",
            "wr": 41.4,
            "delta": -8.6,
            "matches": 292124,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 54.7,
          "delta": 3.1,
          "expected": 51.7,
          "matches": 127794,
          "confidence": "alta",
          "name": "Rat King",
          "slug": "rat-king",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp"
        },
        {
          "wr": 54.4,
          "delta": 2.1,
          "expected": 52.3,
          "matches": 208361,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 53.5,
          "delta": 2,
          "expected": 51.6,
          "matches": 200633,
          "confidence": "alta",
          "name": "Seven",
          "slug": "seven",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp"
        }
      ]
    }
  ]
};
