// Generado automáticamente por updateDeadlock.js el 2026-12-14T23:38:22.323Z
// Fuente: https://deadlock-api.com (proyecto no oficial)
const deadlockMetaData = {
  "updatedAt": "2026-12-14T23:38:22.323Z",
  "source": "https://deadlock-api.com",
  "heroCount": 44,
  "coverage": {
    "matches": 17040495,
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
      "matches": 699767,
      "previousWeeks": 4
    },
    "topPick": {
      "name": "Drifter",
      "slug": "drifter",
      "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/drifter_card.webp",
      "value": 48.6,
      "matches": 660517
    },
    "topBan": {
      "name": "Deadman Danny",
      "slug": "deadman-danny",
      "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/deadpack_card.webp",
      "value": 23.1,
      "matches": 247498
    },
    "topWr": {
      "name": "Graves",
      "slug": "graves",
      "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp",
      "value": 57.1,
      "matches": 2905568
    },
    "topRiser": {
      "name": "Shiv",
      "slug": "shiv",
      "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/shiv_card.webp",
      "value": 13,
      "matches": 699767
    },
    "topFaller": {
      "name": "Lady Geist",
      "slug": "lady-geist",
      "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/spectre_card.webp",
      "value": -11,
      "matches": 393608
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
          "matches": 473845,
          "wins": 244208,
          "losses": 229637,
          "bans": 36563,
          "decided": 473845,
          "wr": 51.5,
          "adjWr": 51.5,
          "pickRate": 34.9,
          "banRate": 3.1,
          "presence": 38,
          "confidence": "alta"
        },
        "d30": {
          "matches": 2383335,
          "wins": 1229922,
          "losses": 1153413,
          "bans": 184859,
          "decided": 2383335,
          "wr": 51.6,
          "adjWr": 51.6,
          "pickRate": 34.5,
          "banRate": 3.2,
          "presence": 37.7,
          "confidence": "alta"
        },
        "d90": {
          "matches": 5492663,
          "wins": 2837361,
          "losses": 2655302,
          "bans": 356179,
          "decided": 5492663,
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
          "week": "2026-09-20",
          "bucket": 1789862400,
          "matches": 123900,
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
          "matches": 198098,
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
          "matches": 246046,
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
          "matches": 326933,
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
          "matches": 415351,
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
          "matches": 527447,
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
          "matches": 615080,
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
          "matches": 608323,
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
          "matches": 586189,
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
          "matches": 569810,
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
          "matches": 586954,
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
          "matches": 528196,
          "wr": 51.6,
          "adjWr": 51.6,
          "pickRate": 34.8,
          "banRate": 3.1,
          "presence": 37.9,
          "partial": false
        },
        {
          "week": "2026-12-13",
          "bucket": 1797120000,
          "matches": 90298,
          "wr": 51.6,
          "adjWr": 51.6,
          "pickRate": 34.5,
          "banRate": 3.1,
          "presence": 37.6,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": 0.4,
        "wrDelta": 0,
        "presence": 37.9,
        "previousPresence": 37.5,
        "wr": 51.6,
        "matches": 528196,
        "weeks": 12,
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
            "matches": 117246,
            "confidence": "alta"
          },
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 57,
            "delta": 7,
            "matches": 160727,
            "confidence": "alta"
          },
          {
            "name": "Sinclair",
            "slug": "sinclair",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/magician_card.webp",
            "wr": 56.6,
            "delta": 6.6,
            "matches": 117371,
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
            "matches": 401583,
            "confidence": "alta"
          },
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 45.5,
            "delta": -4.5,
            "matches": 303467,
            "confidence": "alta"
          },
          {
            "name": "Seven",
            "slug": "seven",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp",
            "wr": 45.7,
            "delta": -4.3,
            "matches": 329835,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 58.8,
          "delta": 5,
          "expected": 53.8,
          "matches": 126769,
          "confidence": "alta",
          "name": "Rat King",
          "slug": "rat-king",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp"
        },
        {
          "wr": 58.4,
          "delta": 4.4,
          "expected": 54,
          "matches": 164354,
          "confidence": "alta",
          "name": "Paige",
          "slug": "paige",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp"
        },
        {
          "wr": 58.9,
          "delta": 4.4,
          "expected": 54.5,
          "matches": 194210,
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
          "matches": 339744,
          "wins": 168238,
          "losses": 171506,
          "bans": 121953,
          "decided": 339744,
          "wr": 49.5,
          "adjWr": 49.5,
          "pickRate": 25,
          "banRate": 10.3,
          "presence": 35.3,
          "confidence": "alta"
        },
        "d30": {
          "matches": 1888249,
          "wins": 933104,
          "losses": 955145,
          "bans": 704891,
          "decided": 1888249,
          "wr": 49.4,
          "adjWr": 49.4,
          "pickRate": 27.3,
          "banRate": 12,
          "presence": 39.3,
          "confidence": "alta"
        },
        "d90": {
          "matches": 4755360,
          "wins": 2348765,
          "losses": 2406595,
          "bans": 1259545,
          "decided": 4755360,
          "wr": 49.4,
          "adjWr": 49.4,
          "pickRate": 27.9,
          "banRate": 11.6,
          "presence": 39.5,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-09-20",
          "bucket": 1789862400,
          "matches": 103486,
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
          "matches": 180565,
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
          "matches": 263625,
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
          "matches": 346665,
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
          "matches": 427155,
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
          "matches": 508814,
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
          "matches": 467308,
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
          "matches": 527679,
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
          "matches": 514337,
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
          "matches": 506238,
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
          "matches": 407959,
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
          "matches": 376139,
          "wr": 49.4,
          "adjWr": 49.4,
          "pickRate": 24.8,
          "banRate": 10.4,
          "presence": 35.2,
          "partial": false
        },
        {
          "week": "2026-12-13",
          "bucket": 1797120000,
          "matches": 66618,
          "wr": 49.8,
          "adjWr": 49.8,
          "pickRate": 25.4,
          "banRate": 10.1,
          "presence": 35.5,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": -5.8,
        "wrDelta": -0.2,
        "presence": 35.2,
        "previousPresence": 41,
        "wr": 49.4,
        "matches": 376139,
        "weeks": 12,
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
            "matches": 97370,
            "confidence": "alta"
          },
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 54.7,
            "delta": 4.7,
            "matches": 163742,
            "confidence": "alta"
          },
          {
            "name": "Mina",
            "slug": "mina",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/vampirebat_card.webp",
            "wr": 54.3,
            "delta": 4.3,
            "matches": 338396,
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
            "matches": 370269,
            "confidence": "alta"
          },
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 42.5,
            "delta": -7.5,
            "matches": 230446,
            "confidence": "alta"
          },
          {
            "name": "Baba",
            "slug": "baba",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/baba_card.webp",
            "wr": 43.7,
            "delta": -6.3,
            "matches": 116335,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 57.4,
          "delta": 4.1,
          "expected": 53.4,
          "matches": 182454,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 56.6,
          "delta": 3.8,
          "expected": 52.9,
          "matches": 158056,
          "confidence": "alta",
          "name": "Paige",
          "slug": "paige",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp"
        },
        {
          "wr": 56,
          "delta": 3.4,
          "expected": 52.7,
          "matches": 163843,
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
          "matches": 106973,
          "wins": 57114,
          "losses": 49859,
          "bans": 53966,
          "decided": 106973,
          "wr": 53.4,
          "adjWr": 53.4,
          "pickRate": 7.9,
          "banRate": 4.5,
          "presence": 12.4,
          "confidence": "alta"
        },
        "d30": {
          "matches": 686453,
          "wins": 374226,
          "losses": 312227,
          "bans": 404108,
          "decided": 686453,
          "wr": 54.5,
          "adjWr": 54.5,
          "pickRate": 9.9,
          "banRate": 6.9,
          "presence": 16.8,
          "confidence": "alta"
        },
        "d90": {
          "matches": 2469134,
          "wins": 1329105,
          "losses": 1140029,
          "bans": 549554,
          "decided": 2469134,
          "wr": 53.8,
          "adjWr": 53.8,
          "pickRate": 14.5,
          "banRate": 5.1,
          "presence": 19.6,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-10-04",
          "bucket": 1791072000,
          "matches": 425397,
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
          "matches": 419562,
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
          "matches": 240992,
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
          "matches": 239682,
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
          "matches": 226119,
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
          "matches": 236916,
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
          "matches": 225368,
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
          "matches": 184620,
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
          "matches": 130868,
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
          "matches": 118977,
          "wr": 53.4,
          "adjWr": 53.4,
          "pickRate": 7.8,
          "banRate": 4.7,
          "presence": 12.5,
          "partial": false
        },
        {
          "week": "2026-12-13",
          "bucket": 1797120000,
          "matches": 20633,
          "wr": 53.2,
          "adjWr": 53.2,
          "pickRate": 7.9,
          "banRate": 4.3,
          "presence": 12.2,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": -6.4,
        "wrDelta": -1.2,
        "presence": 12.5,
        "previousPresence": 18.9,
        "wr": 53.4,
        "matches": 118977,
        "weeks": 10,
        "previousWeeks": 4
      },
      "counters": {
        "strong": [
          {
            "name": "Solomon",
            "slug": "solomon",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/chessmaster_card.webp",
            "wr": 59.4,
            "delta": 9.4,
            "matches": 108535,
            "confidence": "alta"
          },
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 59.4,
            "delta": 9.4,
            "matches": 54045,
            "confidence": "alta"
          },
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 59.2,
            "delta": 9.2,
            "matches": 82720,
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
            "matches": 248772,
            "confidence": "alta"
          },
          {
            "name": "Graves",
            "slug": "graves",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp",
            "wr": 47.6,
            "delta": -2.4,
            "matches": 176104,
            "confidence": "alta"
          },
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 47.6,
            "delta": -2.4,
            "matches": 133708,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 61.2,
          "delta": 5.7,
          "expected": 55.6,
          "matches": 98901,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 59.6,
          "delta": 5.6,
          "expected": 54,
          "matches": 24556,
          "confidence": "alta",
          "name": "Kelvin",
          "slug": "kelvin",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/kelvin_card.webp"
        },
        {
          "wr": 60.5,
          "delta": 5.5,
          "expected": 55.1,
          "matches": 66510,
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
          "matches": 622878,
          "wins": 299968,
          "losses": 322910,
          "bans": 149401,
          "decided": 622878,
          "wr": 48.2,
          "adjWr": 48.2,
          "pickRate": 45.9,
          "banRate": 12.6,
          "presence": 58.5,
          "confidence": "alta"
        },
        "d30": {
          "matches": 2950042,
          "wins": 1423997,
          "losses": 1526045,
          "bans": 664776,
          "decided": 2950042,
          "wr": 48.3,
          "adjWr": 48.3,
          "pickRate": 42.7,
          "banRate": 11.4,
          "presence": 54.1,
          "confidence": "alta"
        },
        "d90": {
          "matches": 6826908,
          "wins": 3292938,
          "losses": 3533970,
          "bans": 1249116,
          "decided": 6826908,
          "wr": 48.2,
          "adjWr": 48.2,
          "pickRate": 40.1,
          "banRate": 11.5,
          "presence": 51.6,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-09-20",
          "bucket": 1789862400,
          "matches": 179366,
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
          "matches": 265822,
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
          "matches": 342448,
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
          "matches": 424183,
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
          "matches": 531358,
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
          "matches": 629679,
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
          "matches": 717502,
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
          "matches": 715207,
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
          "matches": 691716,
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
          "matches": 699783,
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
          "matches": 725783,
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
          "matches": 682011,
          "wr": 48.2,
          "adjWr": 48.2,
          "pickRate": 44.9,
          "banRate": 12.4,
          "presence": 57.3,
          "partial": false
        },
        {
          "week": "2026-12-13",
          "bucket": 1797120000,
          "matches": 121736,
          "wr": 47.9,
          "adjWr": 47.9,
          "pickRate": 46.5,
          "banRate": 12.9,
          "presence": 59.4,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": 5.1,
        "wrDelta": -0.1,
        "presence": 57.3,
        "previousPresence": 52.2,
        "wr": 48.2,
        "matches": 682011,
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
            "matches": 127951,
            "confidence": "alta"
          },
          {
            "name": "Mina",
            "slug": "mina",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/vampirebat_card.webp",
            "wr": 53.1,
            "delta": 3.1,
            "matches": 488676,
            "confidence": "alta"
          },
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 53,
            "delta": 3,
            "matches": 238148,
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
            "matches": 321610,
            "confidence": "alta"
          },
          {
            "name": "Graves",
            "slug": "graves",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp",
            "wr": 42.2,
            "delta": -7.8,
            "matches": 539171,
            "confidence": "alta"
          },
          {
            "name": "Rat King",
            "slug": "rat-king",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp",
            "wr": 42.5,
            "delta": -7.5,
            "matches": 521856,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 56.3,
          "delta": 3.5,
          "expected": 52.8,
          "matches": 218857,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 53.7,
          "delta": 1.9,
          "expected": 51.9,
          "matches": 239463,
          "confidence": "alta",
          "name": "Seven",
          "slug": "seven",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp"
        },
        {
          "wr": 53.4,
          "delta": 1.4,
          "expected": 52.1,
          "matches": 247829,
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
          "matches": 514553,
          "wins": 251511,
          "losses": 263042,
          "bans": 31471,
          "decided": 514553,
          "wr": 48.9,
          "adjWr": 48.9,
          "pickRate": 37.9,
          "banRate": 2.7,
          "presence": 40.6,
          "confidence": "alta"
        },
        "d30": {
          "matches": 2675132,
          "wins": 1308586,
          "losses": 1366546,
          "bans": 158764,
          "decided": 2675132,
          "wr": 48.9,
          "adjWr": 48.9,
          "pickRate": 38.7,
          "banRate": 2.7,
          "presence": 41.4,
          "confidence": "alta"
        },
        "d90": {
          "matches": 6087864,
          "wins": 2953723,
          "losses": 3134141,
          "bans": 290094,
          "decided": 6087864,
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
          "week": "2026-09-20",
          "bucket": 1789862400,
          "matches": 132459,
          "wr": 49,
          "adjWr": 49,
          "pickRate": 34.9,
          "banRate": 2.2,
          "presence": 37.1,
          "partial": false
        },
        {
          "week": "2026-09-27",
          "bucket": 1790467200,
          "matches": 214504,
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
          "matches": 276627,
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
          "matches": 374807,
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
          "matches": 463400,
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
          "matches": 565354,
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
          "matches": 653092,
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
          "matches": 683564,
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
          "matches": 662788,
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
          "matches": 668640,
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
          "matches": 646703,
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
          "matches": 576212,
          "wr": 48.9,
          "adjWr": 48.9,
          "pickRate": 37.9,
          "banRate": 2.7,
          "presence": 40.6,
          "partial": false
        },
        {
          "week": "2026-12-13",
          "bucket": 1797120000,
          "matches": 96766,
          "wr": 49,
          "adjWr": 49,
          "pickRate": 37,
          "banRate": 2.7,
          "presence": 39.7,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": -0.9,
        "wrDelta": 0,
        "presence": 40.6,
        "previousPresence": 41.5,
        "wr": 48.9,
        "matches": 576212,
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
            "matches": 130527,
            "confidence": "alta"
          },
          {
            "name": "Sinclair",
            "slug": "sinclair",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/magician_card.webp",
            "wr": 54.3,
            "delta": 4.3,
            "matches": 130968,
            "confidence": "alta"
          },
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 53.7,
            "delta": 3.7,
            "matches": 144225,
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
            "matches": 461689,
            "confidence": "alta"
          },
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 42.1,
            "delta": -7.9,
            "matches": 375008,
            "confidence": "alta"
          },
          {
            "name": "Seven",
            "slug": "seven",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp",
            "wr": 42.7,
            "delta": -7.3,
            "matches": 427523,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 56,
          "delta": 3.6,
          "expected": 52.4,
          "matches": 191908,
          "confidence": "alta",
          "name": "Paige",
          "slug": "paige",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp"
        },
        {
          "wr": 55.2,
          "delta": 3.2,
          "expected": 52,
          "matches": 189957,
          "confidence": "alta",
          "name": "Seven",
          "slug": "seven",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp"
        },
        {
          "wr": 55.3,
          "delta": 3.1,
          "expected": 52.2,
          "matches": 171327,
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
          "matches": 296657,
          "wins": 147241,
          "losses": 149416,
          "bans": 31171,
          "decided": 296657,
          "wr": 49.6,
          "adjWr": 49.6,
          "pickRate": 21.8,
          "banRate": 2.6,
          "presence": 24.4,
          "confidence": "alta"
        },
        "d30": {
          "matches": 1306775,
          "wins": 638909,
          "losses": 667866,
          "bans": 120586,
          "decided": 1306775,
          "wr": 48.9,
          "adjWr": 48.9,
          "pickRate": 18.9,
          "banRate": 2.1,
          "presence": 21,
          "confidence": "alta"
        },
        "d90": {
          "matches": 2966528,
          "wins": 1444031,
          "losses": 1522497,
          "bans": 249464,
          "decided": 2966528,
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
          "week": "2026-09-20",
          "bucket": 1789862400,
          "matches": 100275,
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
          "matches": 141646,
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
          "matches": 159053,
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
          "matches": 178935,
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
          "matches": 206123,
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
          "matches": 248164,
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
          "matches": 291427,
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
          "matches": 290493,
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
          "matches": 268543,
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
          "matches": 281446,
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
          "matches": 350479,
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
          "matches": 339166,
          "wr": 49.6,
          "adjWr": 49.6,
          "pickRate": 22.3,
          "banRate": 2.5,
          "presence": 24.8,
          "partial": false
        },
        {
          "week": "2026-12-13",
          "bucket": 1797120000,
          "matches": 54736,
          "wr": 49.4,
          "adjWr": 49.4,
          "pickRate": 20.9,
          "banRate": 2.7,
          "presence": 23.6,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": 5.5,
        "wrDelta": 1.2,
        "presence": 24.8,
        "previousPresence": 19.3,
        "wr": 49.6,
        "matches": 339166,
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
            "matches": 62851,
            "confidence": "alta"
          },
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 54,
            "delta": 4,
            "matches": 82733,
            "confidence": "alta"
          },
          {
            "name": "Mina",
            "slug": "mina",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/vampirebat_card.webp",
            "wr": 53.4,
            "delta": 3.4,
            "matches": 200608,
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
            "matches": 216385,
            "confidence": "alta"
          },
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 42.5,
            "delta": -7.5,
            "matches": 152019,
            "confidence": "alta"
          },
          {
            "name": "Rat King",
            "slug": "rat-king",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp",
            "wr": 43.8,
            "delta": -6.2,
            "matches": 239828,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 55.2,
          "delta": 2.9,
          "expected": 52.3,
          "matches": 74283,
          "confidence": "alta",
          "name": "Rat King",
          "slug": "rat-king",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp"
        },
        {
          "wr": 55.7,
          "delta": 2.7,
          "expected": 53,
          "matches": 93865,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 54.6,
          "delta": 2.5,
          "expected": 52.1,
          "matches": 112479,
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
          "matches": 447434,
          "wins": 218417,
          "losses": 229017,
          "bans": 38906,
          "decided": 447434,
          "wr": 48.8,
          "adjWr": 48.8,
          "pickRate": 33,
          "banRate": 3.3,
          "presence": 36.3,
          "confidence": "alta"
        },
        "d30": {
          "matches": 2237156,
          "wins": 1077764,
          "losses": 1159392,
          "bans": 196948,
          "decided": 2237156,
          "wr": 48.2,
          "adjWr": 48.2,
          "pickRate": 32.4,
          "banRate": 3.4,
          "presence": 35.8,
          "confidence": "alta"
        },
        "d90": {
          "matches": 5541000,
          "wins": 2674956,
          "losses": 2866044,
          "bans": 519054,
          "decided": 5541000,
          "wr": 48.3,
          "adjWr": 48.3,
          "pickRate": 32.5,
          "banRate": 4.8,
          "presence": 37.3,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-09-20",
          "bucket": 1789862400,
          "matches": 110448,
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
          "matches": 201701,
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
          "matches": 306143,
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
          "matches": 419775,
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
          "matches": 523649,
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
          "matches": 597507,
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
          "matches": 566659,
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
          "matches": 534950,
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
          "matches": 518202,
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
          "matches": 529339,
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
          "matches": 578039,
          "wr": 48.7,
          "adjWr": 48.7,
          "pickRate": 34,
          "banRate": 3.3,
          "presence": 37.3,
          "partial": false
        },
        {
          "week": "2026-12-06",
          "bucket": 1796515200,
          "matches": 507074,
          "wr": 48.9,
          "adjWr": 48.9,
          "pickRate": 33.4,
          "banRate": 3.3,
          "presence": 36.7,
          "partial": false
        },
        {
          "week": "2026-12-13",
          "bucket": 1797120000,
          "matches": 83786,
          "wr": 48.5,
          "adjWr": 48.5,
          "pickRate": 32,
          "banRate": 3.3,
          "presence": 35.3,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": 1.5,
        "wrDelta": 1.1,
        "presence": 36.7,
        "previousPresence": 35.2,
        "wr": 48.9,
        "matches": 507074,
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
            "matches": 188160,
            "confidence": "alta"
          },
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 53.8,
            "delta": 3.8,
            "matches": 113155,
            "confidence": "alta"
          },
          {
            "name": "Mina",
            "slug": "mina",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/vampirebat_card.webp",
            "wr": 53.4,
            "delta": 3.4,
            "matches": 433156,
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
            "matches": 279147,
            "confidence": "alta"
          },
          {
            "name": "Rat King",
            "slug": "rat-king",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp",
            "wr": 42,
            "delta": -8,
            "matches": 446113,
            "confidence": "alta"
          },
          {
            "name": "Graves",
            "slug": "graves",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp",
            "wr": 42,
            "delta": -8,
            "matches": 455416,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 56,
          "delta": 3.2,
          "expected": 52.8,
          "matches": 223115,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 54.1,
          "delta": 2,
          "expected": 52.1,
          "matches": 227242,
          "confidence": "alta",
          "name": "Rat King",
          "slug": "rat-king",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp"
        },
        {
          "wr": 54,
          "delta": 1.7,
          "expected": 52.3,
          "matches": 193581,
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
          "matches": 247498,
          "wins": 126809,
          "losses": 120689,
          "bans": 273977,
          "decided": 247498,
          "wr": 51.2,
          "adjWr": 51.2,
          "pickRate": 18.2,
          "banRate": 23.1,
          "presence": 41.3,
          "confidence": "alta"
        },
        "d30": {
          "matches": 1403724,
          "wins": 734979,
          "losses": 668745,
          "bans": 1462945,
          "decided": 1403724,
          "wr": 52.4,
          "adjWr": 52.4,
          "pickRate": 20.3,
          "banRate": 25,
          "presence": 45.3,
          "confidence": "alta"
        },
        "d90": {
          "matches": 4462902,
          "wins": 2290134,
          "losses": 2172768,
          "bans": 2131886,
          "decided": 4462902,
          "wr": 51.3,
          "adjWr": 51.3,
          "pickRate": 26.2,
          "banRate": 19.6,
          "presence": 45.8,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-10-11",
          "bucket": 1791676800,
          "matches": 598039,
          "wr": 44.8,
          "adjWr": 44.8,
          "pickRate": 48.5,
          "banRate": 0,
          "presence": 48.5,
          "partial": false
        },
        {
          "week": "2026-10-18",
          "bucket": 1792281600,
          "matches": 836613,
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
          "matches": 686541,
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
          "matches": 508203,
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
          "matches": 442392,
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
          "matches": 380280,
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
          "matches": 353147,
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
          "matches": 329511,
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
          "matches": 281106,
          "wr": 51.1,
          "adjWr": 51.1,
          "pickRate": 18.5,
          "banRate": 23.4,
          "presence": 41.9,
          "partial": false
        },
        {
          "week": "2026-12-13",
          "bucket": 1797120000,
          "matches": 47070,
          "wr": 51.2,
          "adjWr": 51.2,
          "pickRate": 18,
          "banRate": 22.8,
          "presence": 40.8,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": -6.1,
        "wrDelta": -1.8,
        "presence": 41.9,
        "previousPresence": 48,
        "wr": 51.1,
        "matches": 281106,
        "weeks": 9,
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
            "matches": 88362,
            "confidence": "alta"
          },
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 57,
            "delta": 7,
            "matches": 147128,
            "confidence": "alta"
          },
          {
            "name": "Silver",
            "slug": "silver",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/werewolf_card.webp",
            "wr": 56.2,
            "delta": 6.2,
            "matches": 227660,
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
            "matches": 325996,
            "confidence": "alta"
          },
          {
            "name": "Rat King",
            "slug": "rat-king",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp",
            "wr": 45.1,
            "delta": -4.9,
            "matches": 416382,
            "confidence": "alta"
          },
          {
            "name": "Seven",
            "slug": "seven",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp",
            "wr": 45.3,
            "delta": -4.7,
            "matches": 263260,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 59.5,
          "delta": 5.2,
          "expected": 54.3,
          "matches": 154808,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 56.2,
          "delta": 3.7,
          "expected": 52.6,
          "matches": 132518,
          "confidence": "alta",
          "name": "Victor",
          "slug": "victor",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/frank_card.webp"
        },
        {
          "wr": 57.2,
          "delta": 3.4,
          "expected": 53.8,
          "matches": 125621,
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
          "matches": 660517,
          "wins": 342147,
          "losses": 318370,
          "bans": 89725,
          "decided": 660517,
          "wr": 51.8,
          "adjWr": 51.8,
          "pickRate": 48.6,
          "banRate": 7.6,
          "presence": 56.2,
          "confidence": "alta"
        },
        "d30": {
          "matches": 3095560,
          "wins": 1580121,
          "losses": 1515439,
          "bans": 388979,
          "decided": 3095560,
          "wr": 51,
          "adjWr": 51,
          "pickRate": 44.8,
          "banRate": 6.6,
          "presence": 51.4,
          "confidence": "alta"
        },
        "d90": {
          "matches": 7142647,
          "wins": 3619854,
          "losses": 3522793,
          "bans": 701086,
          "decided": 7142647,
          "wr": 50.7,
          "adjWr": 50.7,
          "pickRate": 41.9,
          "banRate": 6.4,
          "presence": 48.3,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-09-20",
          "bucket": 1789862400,
          "matches": 172729,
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
          "matches": 283673,
          "wr": 50.1,
          "adjWr": 50.1,
          "pickRate": 46,
          "banRate": 4.9,
          "presence": 50.9,
          "partial": false
        },
        {
          "week": "2026-10-04",
          "bucket": 1791072000,
          "matches": 349569,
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
          "matches": 436271,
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
          "matches": 537532,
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
          "matches": 651388,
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
          "matches": 783932,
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
          "matches": 765975,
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
          "matches": 711472,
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
          "matches": 716821,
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
          "matches": 776037,
          "wr": 51.8,
          "adjWr": 51.8,
          "pickRate": 45.7,
          "banRate": 6.7,
          "presence": 52.4,
          "partial": false
        },
        {
          "week": "2026-12-06",
          "bucket": 1796515200,
          "matches": 732056,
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
          "matches": 128301,
          "wr": 51.8,
          "adjWr": 51.8,
          "pickRate": 49,
          "banRate": 7.7,
          "presence": 56.7,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": 6.1,
        "wrDelta": 1.4,
        "presence": 55.7,
        "previousPresence": 49.7,
        "wr": 51.9,
        "matches": 732056,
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
            "matches": 165349,
            "confidence": "alta"
          },
          {
            "name": "Sinclair",
            "slug": "sinclair",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/magician_card.webp",
            "wr": 56.4,
            "delta": 6.4,
            "matches": 156135,
            "confidence": "alta"
          },
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 56,
            "delta": 6,
            "matches": 196717,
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
            "matches": 525085,
            "confidence": "alta"
          },
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 44.4,
            "delta": -5.6,
            "matches": 389889,
            "confidence": "alta"
          },
          {
            "name": "Seven",
            "slug": "seven",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp",
            "wr": 45.4,
            "delta": -4.6,
            "matches": 483005,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 57.8,
          "delta": 4.7,
          "expected": 53.1,
          "matches": 236430,
          "confidence": "alta",
          "name": "Seven",
          "slug": "seven",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp"
        },
        {
          "wr": 57.9,
          "delta": 4.6,
          "expected": 53.3,
          "matches": 214891,
          "confidence": "alta",
          "name": "Rat King",
          "slug": "rat-king",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp"
        },
        {
          "wr": 57.8,
          "delta": 4.3,
          "expected": 53.5,
          "matches": 240019,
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
          "matches": 398322,
          "wins": 209951,
          "losses": 188371,
          "bans": 41500,
          "decided": 398322,
          "wr": 52.7,
          "adjWr": 52.7,
          "pickRate": 29.3,
          "banRate": 3.5,
          "presence": 32.8,
          "confidence": "alta"
        },
        "d30": {
          "matches": 1904338,
          "wins": 987613,
          "losses": 916725,
          "bans": 170022,
          "decided": 1904338,
          "wr": 51.9,
          "adjWr": 51.9,
          "pickRate": 27.5,
          "banRate": 2.9,
          "presence": 30.4,
          "confidence": "alta"
        },
        "d90": {
          "matches": 4263880,
          "wins": 2211670,
          "losses": 2052210,
          "bans": 325760,
          "decided": 4263880,
          "wr": 51.9,
          "adjWr": 51.9,
          "pickRate": 25,
          "banRate": 3,
          "presence": 28,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-09-20",
          "bucket": 1789862400,
          "matches": 118626,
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
          "matches": 182415,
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
          "matches": 219034,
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
          "matches": 266284,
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
          "matches": 316914,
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
          "matches": 353078,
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
          "matches": 404693,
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
          "matches": 450858,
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
          "matches": 452618,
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
          "matches": 442061,
          "wr": 51.4,
          "adjWr": 51.4,
          "pickRate": 26.4,
          "banRate": 2.6,
          "presence": 29,
          "partial": false
        },
        {
          "week": "2026-11-29",
          "bucket": 1795910400,
          "matches": 470754,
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
          "matches": 443214,
          "wr": 52.6,
          "adjWr": 52.6,
          "pickRate": 29.2,
          "banRate": 3.4,
          "presence": 32.6,
          "partial": false
        },
        {
          "week": "2026-12-13",
          "bucket": 1797120000,
          "matches": 77280,
          "wr": 53,
          "adjWr": 53,
          "pickRate": 29.5,
          "banRate": 3.5,
          "presence": 33,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": 3.4,
        "wrDelta": 1.1,
        "presence": 32.6,
        "previousPresence": 29.2,
        "wr": 52.6,
        "matches": 443214,
        "weeks": 12,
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
            "matches": 101399,
            "confidence": "alta"
          },
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 57.1,
            "delta": 7.1,
            "matches": 113180,
            "confidence": "alta"
          },
          {
            "name": "The Doorman",
            "slug": "the-doorman",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/doorman_card.webp",
            "wr": 56.7,
            "delta": 6.7,
            "matches": 122864,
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
            "matches": 293322,
            "confidence": "alta"
          },
          {
            "name": "Seven",
            "slug": "seven",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp",
            "wr": 45.5,
            "delta": -4.5,
            "matches": 299277,
            "confidence": "alta"
          },
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 45.8,
            "delta": -4.2,
            "matches": 347691,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 60,
          "delta": 5.9,
          "expected": 54.1,
          "matches": 35276,
          "confidence": "alta",
          "name": "Paige",
          "slug": "paige",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp"
        },
        {
          "wr": 58.5,
          "delta": 4.8,
          "expected": 53.7,
          "matches": 124886,
          "confidence": "alta",
          "name": "Seven",
          "slug": "seven",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp"
        },
        {
          "wr": 59.4,
          "delta": 4.8,
          "expected": 54.6,
          "matches": 199130,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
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
          "matches": 559907,
          "wins": 319084,
          "losses": 240823,
          "bans": 193080,
          "decided": 559907,
          "wr": 57,
          "adjWr": 57,
          "pickRate": 41.2,
          "banRate": 16.3,
          "presence": 57.5,
          "confidence": "alta"
        },
        "d30": {
          "matches": 2905568,
          "wins": 1659737,
          "losses": 1245831,
          "bans": 927250,
          "decided": 2905568,
          "wr": 57.1,
          "adjWr": 57.1,
          "pickRate": 42,
          "banRate": 15.8,
          "presence": 57.8,
          "confidence": "alta"
        },
        "d90": {
          "matches": 7387406,
          "wins": 4229880,
          "losses": 3157526,
          "bans": 1817519,
          "decided": 7387406,
          "wr": 57.3,
          "adjWr": 57.3,
          "pickRate": 43.4,
          "banRate": 16.7,
          "presence": 60.1,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-09-20",
          "bucket": 1789862400,
          "matches": 160099,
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
          "matches": 273887,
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
          "matches": 410971,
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
          "matches": 536779,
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
          "matches": 720433,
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
          "matches": 763785,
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
          "matches": 776144,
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
          "matches": 779995,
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
          "matches": 727015,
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
          "matches": 717389,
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
          "matches": 697226,
          "wr": 56.9,
          "adjWr": 56.9,
          "pickRate": 41,
          "banRate": 15.7,
          "presence": 56.7,
          "partial": false
        },
        {
          "week": "2026-12-06",
          "bucket": 1796515200,
          "matches": 629434,
          "wr": 56.9,
          "adjWr": 56.9,
          "pickRate": 41.4,
          "banRate": 16.2,
          "presence": 57.6,
          "partial": false
        },
        {
          "week": "2026-12-13",
          "bucket": 1797120000,
          "matches": 107328,
          "wr": 56.8,
          "adjWr": 56.8,
          "pickRate": 41,
          "banRate": 16.2,
          "presence": 57.2,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": -1,
        "wrDelta": -0.3,
        "presence": 57.6,
        "previousPresence": 58.6,
        "wr": 56.9,
        "matches": 629434,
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
            "matches": 145758,
            "confidence": "alta"
          },
          {
            "name": "Silver",
            "slug": "silver",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/werewolf_card.webp",
            "wr": 62.6,
            "delta": 12.6,
            "matches": 388943,
            "confidence": "alta"
          },
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 62.5,
            "delta": 12.5,
            "matches": 248746,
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
            "matches": 416927,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 63.9,
          "delta": 7.1,
          "expected": 56.8,
          "matches": 208088,
          "confidence": "alta",
          "name": "Paige",
          "slug": "paige",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp"
        },
        {
          "wr": 63.2,
          "delta": 6.6,
          "expected": 56.6,
          "matches": 365444,
          "confidence": "alta",
          "name": "Rat King",
          "slug": "rat-king",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp"
        },
        {
          "wr": 62.8,
          "delta": 6.4,
          "expected": 56.4,
          "matches": 249895,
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
          "matches": 259479,
          "wins": 124035,
          "losses": 135444,
          "bans": 18342,
          "decided": 259479,
          "wr": 47.8,
          "adjWr": 47.8,
          "pickRate": 19.1,
          "banRate": 1.5,
          "presence": 20.6,
          "confidence": "alta"
        },
        "d30": {
          "matches": 1329124,
          "wins": 638504,
          "losses": 690620,
          "bans": 84867,
          "decided": 1329124,
          "wr": 48,
          "adjWr": 48,
          "pickRate": 19.2,
          "banRate": 1.5,
          "presence": 20.7,
          "confidence": "alta"
        },
        "d90": {
          "matches": 3111704,
          "wins": 1488047,
          "losses": 1623657,
          "bans": 164287,
          "decided": 3111704,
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
          "week": "2026-09-20",
          "bucket": 1789862400,
          "matches": 63828,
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
          "matches": 106089,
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
          "matches": 150005,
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
          "matches": 188136,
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
          "matches": 234041,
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
          "matches": 294892,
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
          "matches": 359746,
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
          "matches": 363345,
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
          "matches": 327941,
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
          "matches": 315716,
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
          "matches": 330734,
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
          "matches": 292968,
          "wr": 47.8,
          "adjWr": 47.8,
          "pickRate": 19.3,
          "banRate": 1.6,
          "presence": 20.9,
          "partial": false
        },
        {
          "week": "2026-12-13",
          "bucket": 1797120000,
          "matches": 48975,
          "wr": 47.5,
          "adjWr": 47.5,
          "pickRate": 18.7,
          "banRate": 1.6,
          "presence": 20.3,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": 0,
        "wrDelta": -0.3,
        "presence": 20.9,
        "previousPresence": 20.9,
        "wr": 47.8,
        "matches": 292968,
        "weeks": 12,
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
            "matches": 125284,
            "confidence": "alta"
          },
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 53.3,
            "delta": 3.3,
            "matches": 62000,
            "confidence": "alta"
          },
          {
            "name": "Mina",
            "slug": "mina",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/vampirebat_card.webp",
            "wr": 53,
            "delta": 3,
            "matches": 217277,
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
            "matches": 231472,
            "confidence": "alta"
          },
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 41.5,
            "delta": -8.5,
            "matches": 138919,
            "confidence": "alta"
          },
          {
            "name": "Kelvin",
            "slug": "kelvin",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/kelvin_card.webp",
            "wr": 42.3,
            "delta": -7.7,
            "matches": 77923,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 56,
          "delta": 3.5,
          "expected": 52.6,
          "matches": 96515,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 53.6,
          "delta": 1.8,
          "expected": 51.9,
          "matches": 107756,
          "confidence": "alta",
          "name": "Rat King",
          "slug": "rat-king",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp"
        },
        {
          "wr": 52.3,
          "delta": 1.6,
          "expected": 50.7,
          "matches": 87018,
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
          "matches": 604476,
          "wins": 330705,
          "losses": 273771,
          "bans": 209305,
          "decided": 604476,
          "wr": 54.7,
          "adjWr": 54.7,
          "pickRate": 44.5,
          "banRate": 17.6,
          "presence": 62.1,
          "confidence": "alta"
        },
        "d30": {
          "matches": 3061889,
          "wins": 1666503,
          "losses": 1395386,
          "bans": 891036,
          "decided": 3061889,
          "wr": 54.4,
          "adjWr": 54.4,
          "pickRate": 44.3,
          "banRate": 15.2,
          "presence": 59.5,
          "confidence": "alta"
        },
        "d90": {
          "matches": 7673284,
          "wins": 4142992,
          "losses": 3530292,
          "bans": 1596944,
          "decided": 7673284,
          "wr": 54,
          "adjWr": 54,
          "pickRate": 45,
          "banRate": 14.7,
          "presence": 59.7,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-09-20",
          "bucket": 1789862400,
          "matches": 208167,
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
          "matches": 310488,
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
          "matches": 456066,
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
          "matches": 544343,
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
          "matches": 676438,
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
          "matches": 740059,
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
          "matches": 796281,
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
          "matches": 796788,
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
          "matches": 739003,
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
          "matches": 730725,
          "wr": 54.4,
          "adjWr": 54.4,
          "pickRate": 43.6,
          "banRate": 13.4,
          "presence": 57,
          "partial": false
        },
        {
          "week": "2026-11-29",
          "bucket": 1795910400,
          "matches": 767129,
          "wr": 54.7,
          "adjWr": 54.7,
          "pickRate": 45.1,
          "banRate": 15.7,
          "presence": 60.8,
          "partial": false
        },
        {
          "week": "2026-12-06",
          "bucket": 1796515200,
          "matches": 678596,
          "wr": 54.8,
          "adjWr": 54.8,
          "pickRate": 44.7,
          "banRate": 17.4,
          "presence": 62.1,
          "partial": false
        },
        {
          "week": "2026-12-13",
          "bucket": 1797120000,
          "matches": 117759,
          "wr": 54.6,
          "adjWr": 54.6,
          "pickRate": 45,
          "banRate": 17.7,
          "presence": 62.7,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": 3.7,
        "wrDelta": 0.6,
        "presence": 62.1,
        "previousPresence": 58.4,
        "wr": 54.8,
        "matches": 678596,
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
            "matches": 334911,
            "confidence": "alta"
          },
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 59.3,
            "delta": 9.3,
            "matches": 167809,
            "confidence": "alta"
          },
          {
            "name": "Sinclair",
            "slug": "sinclair",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/magician_card.webp",
            "wr": 59.2,
            "delta": 9.2,
            "matches": 156453,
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
            "matches": 588110,
            "confidence": "alta"
          },
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 47.9,
            "delta": -2.1,
            "matches": 371235,
            "confidence": "alta"
          },
          {
            "name": "Rat King",
            "slug": "rat-king",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp",
            "wr": 48.8,
            "delta": -1.2,
            "matches": 494911,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 60.8,
          "delta": 6,
          "expected": 54.8,
          "matches": 144818,
          "confidence": "alta",
          "name": "Seven",
          "slug": "seven",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp"
        },
        {
          "wr": 60.9,
          "delta": 5.8,
          "expected": 55.2,
          "matches": 236146,
          "confidence": "alta",
          "name": "Paige",
          "slug": "paige",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp"
        },
        {
          "wr": 59.5,
          "delta": 5.7,
          "expected": 53.8,
          "matches": 180347,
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
          "matches": 278133,
          "wins": 130789,
          "losses": 147344,
          "bans": 33579,
          "decided": 278133,
          "wr": 47,
          "adjWr": 47,
          "pickRate": 20.5,
          "banRate": 2.8,
          "presence": 23.3,
          "confidence": "alta"
        },
        "d30": {
          "matches": 1573928,
          "wins": 754658,
          "losses": 819270,
          "bans": 151098,
          "decided": 1573928,
          "wr": 47.9,
          "adjWr": 47.9,
          "pickRate": 22.8,
          "banRate": 2.6,
          "presence": 25.4,
          "confidence": "alta"
        },
        "d90": {
          "matches": 3656431,
          "wins": 1743167,
          "losses": 1913264,
          "bans": 261987,
          "decided": 3656431,
          "wr": 47.7,
          "adjWr": 47.7,
          "pickRate": 21.5,
          "banRate": 2.4,
          "presence": 23.9,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-09-20",
          "bucket": 1789862400,
          "matches": 87382,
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
          "matches": 132977,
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
          "matches": 200041,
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
          "matches": 248055,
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
          "matches": 272169,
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
          "matches": 327034,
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
          "matches": 379012,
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
          "matches": 402830,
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
          "matches": 409638,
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
          "matches": 417261,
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
          "matches": 367528,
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
          "matches": 312079,
          "wr": 47,
          "adjWr": 47,
          "pickRate": 20.5,
          "banRate": 2.8,
          "presence": 23.3,
          "partial": false
        },
        {
          "week": "2026-12-13",
          "bucket": 1797120000,
          "matches": 53903,
          "wr": 46.6,
          "adjWr": 46.6,
          "pickRate": 20.6,
          "banRate": 2.9,
          "presence": 23.5,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": -2.3,
        "wrDelta": -1.2,
        "presence": 23.3,
        "previousPresence": 25.7,
        "wr": 47,
        "matches": 312079,
        "weeks": 12,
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
            "matches": 173118,
            "confidence": "alta"
          },
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 52.9,
            "delta": 2.9,
            "matches": 61891,
            "confidence": "alta"
          },
          {
            "name": "Mina",
            "slug": "mina",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/vampirebat_card.webp",
            "wr": 52.7,
            "delta": 2.7,
            "matches": 268423,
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
            "matches": 300624,
            "confidence": "alta"
          },
          {
            "name": "Rat King",
            "slug": "rat-king",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp",
            "wr": 41.6,
            "delta": -8.4,
            "matches": 285349,
            "confidence": "alta"
          },
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 41.8,
            "delta": -8.2,
            "matches": 145328,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 55.5,
          "delta": 3,
          "expected": 52.5,
          "matches": 90255,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 53.4,
          "delta": 1.8,
          "expected": 51.6,
          "matches": 114012,
          "confidence": "alta",
          "name": "Seven",
          "slug": "seven",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp"
        },
        {
          "wr": 53.2,
          "delta": 1.4,
          "expected": 51.8,
          "matches": 135577,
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
          "matches": 496203,
          "wins": 244270,
          "losses": 251933,
          "bans": 42107,
          "decided": 496203,
          "wr": 49.2,
          "adjWr": 49.2,
          "pickRate": 36.5,
          "banRate": 3.5,
          "presence": 40,
          "confidence": "alta"
        },
        "d30": {
          "matches": 2475007,
          "wins": 1210717,
          "losses": 1264290,
          "bans": 183195,
          "decided": 2475007,
          "wr": 48.9,
          "adjWr": 48.9,
          "pickRate": 35.8,
          "banRate": 3.1,
          "presence": 38.9,
          "confidence": "alta"
        },
        "d90": {
          "matches": 6337559,
          "wins": 3108233,
          "losses": 3229326,
          "bans": 372490,
          "decided": 6337559,
          "wr": 49,
          "adjWr": 49,
          "pickRate": 37.2,
          "banRate": 3.4,
          "presence": 40.6,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-09-20",
          "bucket": 1789862400,
          "matches": 172779,
          "wr": 49.3,
          "adjWr": 49.3,
          "pickRate": 45.5,
          "banRate": 4.9,
          "presence": 50.4,
          "partial": false
        },
        {
          "week": "2026-09-27",
          "bucket": 1790467200,
          "matches": 269526,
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
          "matches": 369722,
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
          "matches": 458958,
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
          "matches": 547158,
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
          "matches": 628369,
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
          "matches": 689058,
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
          "matches": 654582,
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
          "matches": 589351,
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
          "matches": 587722,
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
          "matches": 622796,
          "wr": 49.2,
          "adjWr": 49.2,
          "pickRate": 36.6,
          "banRate": 3.2,
          "presence": 39.8,
          "partial": false
        },
        {
          "week": "2026-12-06",
          "bucket": 1796515200,
          "matches": 555913,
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
          "matches": 95347,
          "wr": 49.1,
          "adjWr": 49.1,
          "pickRate": 36.4,
          "banRate": 3.6,
          "presence": 40,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": 1.2,
        "wrDelta": 0.6,
        "presence": 40,
        "previousPresence": 38.8,
        "wr": 49.3,
        "matches": 555913,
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
            "matches": 187271,
            "confidence": "alta"
          },
          {
            "name": "Sinclair",
            "slug": "sinclair",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/magician_card.webp",
            "wr": 54.2,
            "delta": 4.2,
            "matches": 137572,
            "confidence": "alta"
          },
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 54,
            "delta": 4,
            "matches": 148720,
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
            "matches": 472409,
            "confidence": "alta"
          },
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 43,
            "delta": -7,
            "matches": 385923,
            "confidence": "alta"
          },
          {
            "name": "Rat King",
            "slug": "rat-king",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp",
            "wr": 43.8,
            "delta": -6.2,
            "matches": 466151,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 55.7,
          "delta": 3.1,
          "expected": 52.7,
          "matches": 150625,
          "confidence": "alta",
          "name": "Paige",
          "slug": "paige",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp"
        },
        {
          "wr": 56.3,
          "delta": 3.1,
          "expected": 53.2,
          "matches": 249682,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 55,
          "delta": 2.5,
          "expected": 52.5,
          "matches": 277447,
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
          "matches": 265055,
          "wins": 135420,
          "losses": 129635,
          "bans": 10819,
          "decided": 265055,
          "wr": 51.1,
          "adjWr": 51.1,
          "pickRate": 19.5,
          "banRate": 0.9,
          "presence": 20.4,
          "confidence": "alta"
        },
        "d30": {
          "matches": 1464802,
          "wins": 752526,
          "losses": 712276,
          "bans": 53889,
          "decided": 1464802,
          "wr": 51.4,
          "adjWr": 51.4,
          "pickRate": 21.2,
          "banRate": 0.9,
          "presence": 22.1,
          "confidence": "alta"
        },
        "d90": {
          "matches": 3634007,
          "wins": 1893982,
          "losses": 1740025,
          "bans": 101575,
          "decided": 3634007,
          "wr": 52.1,
          "adjWr": 52.1,
          "pickRate": 21.3,
          "banRate": 0.9,
          "presence": 22.2,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-09-20",
          "bucket": 1789862400,
          "matches": 107954,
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
          "matches": 169411,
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
          "matches": 206445,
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
          "matches": 248777,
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
          "matches": 286064,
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
          "matches": 313176,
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
          "matches": 377122,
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
          "matches": 414047,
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
          "matches": 386777,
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
          "matches": 367345,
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
          "matches": 348001,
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
          "matches": 296790,
          "wr": 51,
          "adjWr": 51,
          "pickRate": 19.5,
          "banRate": 0.9,
          "presence": 20.4,
          "partial": false
        },
        {
          "week": "2026-12-13",
          "bucket": 1797120000,
          "matches": 52557,
          "wr": 51.3,
          "adjWr": 51.3,
          "pickRate": 20.1,
          "banRate": 0.9,
          "presence": 21,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": -2.6,
        "wrDelta": -0.6,
        "presence": 20.4,
        "previousPresence": 23,
        "wr": 51,
        "matches": 296790,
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
            "matches": 104428,
            "confidence": "alta"
          },
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 57.5,
            "delta": 7.5,
            "matches": 85235,
            "confidence": "alta"
          },
          {
            "name": "Sinclair",
            "slug": "sinclair",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/magician_card.webp",
            "wr": 57.1,
            "delta": 7.1,
            "matches": 79525,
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
            "matches": 240713,
            "confidence": "alta"
          },
          {
            "name": "Seven",
            "slug": "seven",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp",
            "wr": 46.4,
            "delta": -3.6,
            "matches": 238317,
            "confidence": "alta"
          },
          {
            "name": "Rat King",
            "slug": "rat-king",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp",
            "wr": 46.5,
            "delta": -3.5,
            "matches": 257682,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 59.3,
          "delta": 5.1,
          "expected": 54.2,
          "matches": 34297,
          "confidence": "alta",
          "name": "Paige",
          "slug": "paige",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp"
        },
        {
          "wr": 59.8,
          "delta": 5.1,
          "expected": 54.7,
          "matches": 150327,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 57.9,
          "delta": 4.8,
          "expected": 53.1,
          "matches": 21119,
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
          "matches": 130387,
          "wins": 64245,
          "losses": 66142,
          "bans": 71996,
          "decided": 130387,
          "wr": 49.3,
          "adjWr": 49.3,
          "pickRate": 9.6,
          "banRate": 6.1,
          "presence": 15.7,
          "confidence": "alta"
        },
        "d30": {
          "matches": 1017036,
          "wins": 543663,
          "losses": 473373,
          "bans": 401369,
          "decided": 1017036,
          "wr": 53.5,
          "adjWr": 53.5,
          "pickRate": 14.7,
          "banRate": 6.9,
          "presence": 21.6,
          "confidence": "alta"
        },
        "d90": {
          "matches": 2508548,
          "wins": 1357297,
          "losses": 1151251,
          "bans": 636968,
          "decided": 2508548,
          "wr": 54.1,
          "adjWr": 54.1,
          "pickRate": 14.7,
          "banRate": 5.9,
          "presence": 20.6,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-09-20",
          "bucket": 1789862400,
          "matches": 72769,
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
          "matches": 108283,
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
          "matches": 133013,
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
          "matches": 163644,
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
          "matches": 193999,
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
          "matches": 220636,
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
          "matches": 265682,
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
          "matches": 298953,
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
          "matches": 306434,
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
          "matches": 310689,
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
          "matches": 217859,
          "wr": 50.1,
          "adjWr": 50.1,
          "pickRate": 12.8,
          "banRate": 7.8,
          "presence": 20.6,
          "partial": false
        },
        {
          "week": "2026-12-06",
          "bucket": 1796515200,
          "matches": 150282,
          "wr": 49.2,
          "adjWr": 49.2,
          "pickRate": 9.9,
          "banRate": 6.3,
          "presence": 16.2,
          "partial": false
        },
        {
          "week": "2026-12-13",
          "bucket": 1797120000,
          "matches": 24777,
          "wr": 49.2,
          "adjWr": 49.2,
          "pickRate": 9.5,
          "banRate": 5.7,
          "presence": 15.2,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": -6.8,
        "wrDelta": -5.2,
        "presence": 16.2,
        "previousPresence": 23,
        "wr": 49.2,
        "matches": 150282,
        "weeks": 12,
        "previousWeeks": 4
      },
      "counters": {
        "strong": [
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 60.1,
            "delta": 10.1,
            "matches": 94308,
            "confidence": "alta"
          },
          {
            "name": "Mina",
            "slug": "mina",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/vampirebat_card.webp",
            "wr": 59.9,
            "delta": 9.9,
            "matches": 149094,
            "confidence": "alta"
          },
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 59.5,
            "delta": 9.5,
            "matches": 54427,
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
            "matches": 171288,
            "confidence": "alta"
          },
          {
            "name": "Seven",
            "slug": "seven",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp",
            "wr": 47.9,
            "delta": -2.1,
            "matches": 145298,
            "confidence": "alta"
          },
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 47.9,
            "delta": -2.1,
            "matches": 141197,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 61.7,
          "delta": 6,
          "expected": 55.7,
          "matches": 104986,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 60.9,
          "delta": 5.7,
          "expected": 55.2,
          "matches": 22813,
          "confidence": "alta",
          "name": "Paige",
          "slug": "paige",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp"
        },
        {
          "wr": 59.6,
          "delta": 5.6,
          "expected": 54,
          "matches": 24556,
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
          "matches": 349388,
          "wins": 183852,
          "losses": 165536,
          "bans": 93260,
          "decided": 349388,
          "wr": 52.6,
          "adjWr": 52.6,
          "pickRate": 25.7,
          "banRate": 7.9,
          "presence": 33.6,
          "confidence": "alta"
        },
        "d30": {
          "matches": 2328226,
          "wins": 1269658,
          "losses": 1058568,
          "bans": 557854,
          "decided": 2328226,
          "wr": 54.5,
          "adjWr": 54.5,
          "pickRate": 33.7,
          "banRate": 9.5,
          "presence": 43.2,
          "confidence": "alta"
        },
        "d90": {
          "matches": 5060142,
          "wins": 2711168,
          "losses": 2348974,
          "bans": 712689,
          "decided": 5060142,
          "wr": 53.6,
          "adjWr": 53.6,
          "pickRate": 29.7,
          "banRate": 6.6,
          "presence": 36.3,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-09-20",
          "bucket": 1789862400,
          "matches": 121286,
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
          "matches": 188653,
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
          "matches": 222887,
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
          "matches": 279878,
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
          "matches": 343682,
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
          "matches": 405316,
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
          "matches": 463603,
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
          "matches": 658448,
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
          "matches": 719847,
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
          "matches": 657747,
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
          "matches": 470973,
          "wr": 52.3,
          "adjWr": 52.3,
          "pickRate": 27.7,
          "banRate": 10.2,
          "presence": 37.9,
          "partial": false
        },
        {
          "week": "2026-12-06",
          "bucket": 1796515200,
          "matches": 393608,
          "wr": 52.5,
          "adjWr": 52.5,
          "pickRate": 25.9,
          "banRate": 8.2,
          "presence": 34.1,
          "partial": false
        },
        {
          "week": "2026-12-13",
          "bucket": 1797120000,
          "matches": 66890,
          "wr": 52.7,
          "adjWr": 52.7,
          "pickRate": 25.5,
          "banRate": 7.2,
          "presence": 32.7,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": -11,
        "wrDelta": -2.5,
        "presence": 34.1,
        "previousPresence": 45.1,
        "wr": 52.5,
        "matches": 393608,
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
            "matches": 139194,
            "confidence": "alta"
          },
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 59.6,
            "delta": 9.6,
            "matches": 115961,
            "confidence": "alta"
          },
          {
            "name": "Mina",
            "slug": "mina",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/vampirebat_card.webp",
            "wr": 58.8,
            "delta": 8.8,
            "matches": 345027,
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
            "matches": 281002,
            "confidence": "alta"
          },
          {
            "name": "Graves",
            "slug": "graves",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp",
            "wr": 47.2,
            "delta": -2.8,
            "matches": 337522,
            "confidence": "alta"
          },
          {
            "name": "Baba",
            "slug": "baba",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/baba_card.webp",
            "wr": 48.1,
            "delta": -1.9,
            "matches": 112745,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 59.5,
          "delta": 5.7,
          "expected": 53.8,
          "matches": 180347,
          "confidence": "alta",
          "name": "Haze",
          "slug": "haze",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/haze_card.webp"
        },
        {
          "wr": 59.9,
          "delta": 5.1,
          "expected": 54.8,
          "matches": 124162,
          "confidence": "alta",
          "name": "Rat King",
          "slug": "rat-king",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp"
        },
        {
          "wr": 60.5,
          "delta": 5,
          "expected": 55.5,
          "matches": 239407,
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
          "matches": 531054,
          "wins": 277847,
          "losses": 253207,
          "bans": 73460,
          "decided": 531054,
          "wr": 52.3,
          "adjWr": 52.3,
          "pickRate": 39.1,
          "banRate": 6.2,
          "presence": 45.3,
          "confidence": "alta"
        },
        "d30": {
          "matches": 2470839,
          "wins": 1279481,
          "losses": 1191358,
          "bans": 324003,
          "decided": 2470839,
          "wr": 51.8,
          "adjWr": 51.8,
          "pickRate": 35.7,
          "banRate": 5.5,
          "presence": 41.2,
          "confidence": "alta"
        },
        "d90": {
          "matches": 5805345,
          "wins": 2978927,
          "losses": 2826418,
          "bans": 652761,
          "decided": 5805345,
          "wr": 51.3,
          "adjWr": 51.3,
          "pickRate": 34.1,
          "banRate": 6,
          "presence": 40.1,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-09-20",
          "bucket": 1789862400,
          "matches": 175114,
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
          "matches": 273286,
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
          "matches": 329533,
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
          "matches": 381332,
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
          "matches": 454476,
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
          "matches": 505534,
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
          "matches": 553441,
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
          "matches": 589421,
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
          "matches": 562349,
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
          "matches": 566985,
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
          "matches": 626275,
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
          "matches": 586576,
          "wr": 52.2,
          "adjWr": 52.2,
          "pickRate": 38.6,
          "banRate": 6.1,
          "presence": 44.7,
          "partial": false
        },
        {
          "week": "2026-12-13",
          "bucket": 1797120000,
          "matches": 104401,
          "wr": 52.7,
          "adjWr": 52.7,
          "pickRate": 39.9,
          "banRate": 6.3,
          "presence": 46.2,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": 5.2,
        "wrDelta": 0.7,
        "presence": 44.7,
        "previousPresence": 39.6,
        "wr": 52.2,
        "matches": 586576,
        "weeks": 12,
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
            "matches": 119259,
            "confidence": "alta"
          },
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 56.5,
            "delta": 6.5,
            "matches": 222497,
            "confidence": "alta"
          },
          {
            "name": "Sinclair",
            "slug": "sinclair",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/magician_card.webp",
            "wr": 56.1,
            "delta": 6.1,
            "matches": 130089,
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
            "matches": 435030,
            "confidence": "alta"
          },
          {
            "name": "Rat King",
            "slug": "rat-king",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp",
            "wr": 44.8,
            "delta": -5.2,
            "matches": 386787,
            "confidence": "alta"
          },
          {
            "name": "Seven",
            "slug": "seven",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp",
            "wr": 45.5,
            "delta": -4.5,
            "matches": 334412,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 59.3,
          "delta": 5,
          "expected": 54.3,
          "matches": 175470,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 57.3,
          "delta": 3.9,
          "expected": 53.4,
          "matches": 175666,
          "confidence": "alta",
          "name": "Seven",
          "slug": "seven",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp"
        },
        {
          "wr": 57.4,
          "delta": 3.6,
          "expected": 53.8,
          "matches": 147867,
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
          "matches": 219146,
          "wins": 111349,
          "losses": 107797,
          "bans": 100096,
          "decided": 219146,
          "wr": 50.8,
          "adjWr": 50.8,
          "pickRate": 16.1,
          "banRate": 8.4,
          "presence": 24.5,
          "confidence": "alta"
        },
        "d30": {
          "matches": 1108077,
          "wins": 561444,
          "losses": 546633,
          "bans": 407639,
          "decided": 1108077,
          "wr": 50.7,
          "adjWr": 50.7,
          "pickRate": 16,
          "banRate": 7,
          "presence": 23,
          "confidence": "alta"
        },
        "d90": {
          "matches": 2500597,
          "wins": 1246910,
          "losses": 1253687,
          "bans": 721980,
          "decided": 2500597,
          "wr": 49.9,
          "adjWr": 49.9,
          "pickRate": 14.7,
          "banRate": 6.6,
          "presence": 21.3,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-09-20",
          "bucket": 1789862400,
          "matches": 62701,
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
          "matches": 95676,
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
          "matches": 117351,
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
          "matches": 154832,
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
          "matches": 184733,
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
          "matches": 210140,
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
          "matches": 266755,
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
          "matches": 276043,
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
          "matches": 261454,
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
          "matches": 265551,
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
          "matches": 279045,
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
          "matches": 250075,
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
          "matches": 41693,
          "wr": 50.9,
          "adjWr": 50.8,
          "pickRate": 15.9,
          "banRate": 8.8,
          "presence": 24.7,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": 2.7,
        "wrDelta": 0.3,
        "presence": 24.7,
        "previousPresence": 22,
        "wr": 50.9,
        "matches": 250075,
        "weeks": 12,
        "previousWeeks": 4
      },
      "counters": {
        "strong": [
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 56.7,
            "delta": 6.7,
            "matches": 59460,
            "confidence": "alta"
          },
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 56.3,
            "delta": 6.3,
            "matches": 57937,
            "confidence": "alta"
          },
          {
            "name": "Sinclair",
            "slug": "sinclair",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/magician_card.webp",
            "wr": 55.9,
            "delta": 5.9,
            "matches": 47979,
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
            "matches": 180478,
            "confidence": "alta"
          },
          {
            "name": "Seven",
            "slug": "seven",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp",
            "wr": 42.9,
            "delta": -7.1,
            "matches": 171808,
            "confidence": "alta"
          },
          {
            "name": "Rat King",
            "slug": "rat-king",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp",
            "wr": 42.9,
            "delta": -7.1,
            "matches": 202539,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 59.2,
          "delta": 5.6,
          "expected": 53.6,
          "matches": 7832,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 57.1,
          "delta": 4,
          "expected": 53.1,
          "matches": 41548,
          "confidence": "alta",
          "name": "Paige",
          "slug": "paige",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp"
        },
        {
          "wr": 54.4,
          "delta": 3.5,
          "expected": 50.9,
          "matches": 32168,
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
          "matches": 473174,
          "wins": 211517,
          "losses": 261657,
          "bans": 26634,
          "decided": 473174,
          "wr": 44.7,
          "adjWr": 44.7,
          "pickRate": 34.8,
          "banRate": 2.2,
          "presence": 37,
          "confidence": "alta"
        },
        "d30": {
          "matches": 2532609,
          "wins": 1131647,
          "losses": 1400962,
          "bans": 133526,
          "decided": 2532609,
          "wr": 44.7,
          "adjWr": 44.7,
          "pickRate": 36.6,
          "banRate": 2.3,
          "presence": 38.9,
          "confidence": "alta"
        },
        "d90": {
          "matches": 6545271,
          "wins": 2947164,
          "losses": 3598107,
          "bans": 297488,
          "decided": 6545271,
          "wr": 45,
          "adjWr": 45,
          "pickRate": 38.4,
          "banRate": 2.7,
          "presence": 41.1,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-09-20",
          "bucket": 1789862400,
          "matches": 150476,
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
          "matches": 268773,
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
          "matches": 406695,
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
          "matches": 513413,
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
          "matches": 619198,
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
          "matches": 639433,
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
          "matches": 670532,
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
          "matches": 683738,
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
          "matches": 644005,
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
          "matches": 618583,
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
          "matches": 619014,
          "wr": 44.5,
          "adjWr": 44.5,
          "pickRate": 36.4,
          "banRate": 2.3,
          "presence": 38.7,
          "partial": false
        },
        {
          "week": "2026-12-06",
          "bucket": 1796515200,
          "matches": 536860,
          "wr": 44.6,
          "adjWr": 44.6,
          "pickRate": 35.3,
          "banRate": 2.3,
          "presence": 37.6,
          "partial": false
        },
        {
          "week": "2026-12-13",
          "bucket": 1797120000,
          "matches": 90764,
          "wr": 44.8,
          "adjWr": 44.8,
          "pickRate": 34.7,
          "banRate": 2.3,
          "presence": 37,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": -2.1,
        "wrDelta": -0.1,
        "presence": 37.6,
        "previousPresence": 39.8,
        "wr": 44.6,
        "matches": 536860,
        "weeks": 12,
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
            "matches": 141893,
            "confidence": "alta"
          },
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 51,
            "delta": 1,
            "matches": 262168,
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
            "matches": 548891,
            "confidence": "alta"
          },
          {
            "name": "Rat King",
            "slug": "rat-king",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp",
            "wr": 38.2,
            "delta": -11.8,
            "matches": 440570,
            "confidence": "alta"
          },
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 38.5,
            "delta": -11.5,
            "matches": 298610,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 52.7,
          "delta": 1.6,
          "expected": 51.2,
          "matches": 217267,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 51.4,
          "delta": 0.8,
          "expected": 50.7,
          "matches": 220556,
          "confidence": "alta",
          "name": "Paige",
          "slug": "paige",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp"
        },
        {
          "wr": 50,
          "delta": 0.6,
          "expected": 49.4,
          "matches": 69008,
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
          "matches": 182993,
          "wins": 81738,
          "losses": 101255,
          "bans": 10106,
          "decided": 182993,
          "wr": 44.7,
          "adjWr": 44.7,
          "pickRate": 13.5,
          "banRate": 0.9,
          "presence": 14.4,
          "confidence": "alta"
        },
        "d30": {
          "matches": 861700,
          "wins": 379478,
          "losses": 482222,
          "bans": 45593,
          "decided": 861700,
          "wr": 44,
          "adjWr": 44,
          "pickRate": 12.5,
          "banRate": 0.8,
          "presence": 13.3,
          "confidence": "alta"
        },
        "d90": {
          "matches": 2118119,
          "wins": 934741,
          "losses": 1183378,
          "bans": 103652,
          "decided": 2118119,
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
          "week": "2026-09-20",
          "bucket": 1789862400,
          "matches": 61261,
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
          "matches": 95691,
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
          "matches": 123786,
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
          "matches": 137753,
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
          "matches": 160411,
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
          "matches": 191009,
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
          "matches": 247868,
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
          "matches": 213881,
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
          "matches": 192071,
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
          "matches": 203434,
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
          "matches": 219907,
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
          "matches": 200292,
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
          "matches": 37111,
          "wr": 44.4,
          "adjWr": 44.4,
          "pickRate": 14.2,
          "banRate": 0.9,
          "presence": 15.1,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": 1.1,
        "wrDelta": 1.4,
        "presence": 14,
        "previousPresence": 12.9,
        "wr": 44.9,
        "matches": 200292,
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
            "wr": 36.7,
            "delta": -13.3,
            "matches": 145758,
            "confidence": "alta"
          },
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 37.8,
            "delta": -12.2,
            "matches": 125635,
            "confidence": "alta"
          },
          {
            "name": "Rat King",
            "slug": "rat-king",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp",
            "wr": 38.3,
            "delta": -11.7,
            "matches": 143282,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 51.7,
          "delta": 1.5,
          "expected": 50.2,
          "matches": 50985,
          "confidence": "alta",
          "name": "Paige",
          "slug": "paige",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp"
        },
        {
          "wr": 52,
          "delta": 1.3,
          "expected": 50.7,
          "matches": 84013,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 50.3,
          "delta": 0.3,
          "expected": 50,
          "matches": 97248,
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
          "matches": 212584,
          "wins": 103643,
          "losses": 108941,
          "bans": 38635,
          "decided": 212584,
          "wr": 48.8,
          "adjWr": 48.8,
          "pickRate": 15.7,
          "banRate": 3.3,
          "presence": 19,
          "confidence": "alta"
        },
        "d30": {
          "matches": 1069673,
          "wins": 518431,
          "losses": 551242,
          "bans": 201974,
          "decided": 1069673,
          "wr": 48.5,
          "adjWr": 48.5,
          "pickRate": 15.5,
          "banRate": 3.5,
          "presence": 19,
          "confidence": "alta"
        },
        "d90": {
          "matches": 3065167,
          "wins": 1509051,
          "losses": 1556116,
          "bans": 543790,
          "decided": 3065167,
          "wr": 49.2,
          "adjWr": 49.2,
          "pickRate": 18,
          "banRate": 5,
          "presence": 23,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-09-20",
          "bucket": 1789862400,
          "matches": 121341,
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
          "matches": 187547,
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
          "matches": 197296,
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
          "matches": 231714,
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
          "matches": 282683,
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
          "matches": 357460,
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
          "matches": 286498,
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
          "matches": 272863,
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
          "matches": 256038,
          "wr": 47.9,
          "adjWr": 47.9,
          "pickRate": 15.2,
          "banRate": 3.9,
          "presence": 19.1,
          "partial": false
        },
        {
          "week": "2026-11-22",
          "bucket": 1795305600,
          "matches": 263694,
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
          "matches": 262074,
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
          "matches": 236146,
          "wr": 48.8,
          "adjWr": 48.8,
          "pickRate": 15.5,
          "banRate": 3.3,
          "presence": 18.8,
          "partial": false
        },
        {
          "week": "2026-12-13",
          "bucket": 1797120000,
          "matches": 41757,
          "wr": 48.5,
          "adjWr": 48.5,
          "pickRate": 15.9,
          "banRate": 3.3,
          "presence": 19.2,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": -0.4,
        "wrDelta": 0.6,
        "presence": 18.8,
        "previousPresence": 19.2,
        "wr": 48.8,
        "matches": 236146,
        "weeks": 12,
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
            "matches": 94581,
            "confidence": "alta"
          },
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 54.9,
            "delta": 4.9,
            "matches": 61508,
            "confidence": "alta"
          },
          {
            "name": "Sinclair",
            "slug": "sinclair",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/magician_card.webp",
            "wr": 54.8,
            "delta": 4.8,
            "matches": 64565,
            "confidence": "alta"
          }
        ],
        "weak": [
          {
            "name": "Seven",
            "slug": "seven",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp",
            "wr": 43.1,
            "delta": -6.9,
            "matches": 181901,
            "confidence": "alta"
          },
          {
            "name": "Graves",
            "slug": "graves",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp",
            "wr": 43.2,
            "delta": -6.8,
            "matches": 240188,
            "confidence": "alta"
          },
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 43.5,
            "delta": -6.5,
            "matches": 164291,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 56.9,
          "delta": 4.4,
          "expected": 52.6,
          "matches": 78032,
          "confidence": "alta",
          "name": "Rat King",
          "slug": "rat-king",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp"
        },
        {
          "wr": 56.3,
          "delta": 3.5,
          "expected": 52.8,
          "matches": 61224,
          "confidence": "alta",
          "name": "Paige",
          "slug": "paige",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp"
        },
        {
          "wr": 56.7,
          "delta": 3.5,
          "expected": 53.3,
          "matches": 92944,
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
          "matches": 288923,
          "wins": 148157,
          "losses": 140766,
          "bans": 88177,
          "decided": 288923,
          "wr": 51.3,
          "adjWr": 51.3,
          "pickRate": 21.3,
          "banRate": 7.4,
          "presence": 28.7,
          "confidence": "alta"
        },
        "d30": {
          "matches": 1559538,
          "wins": 800012,
          "losses": 759526,
          "bans": 413277,
          "decided": 1559538,
          "wr": 51.3,
          "adjWr": 51.3,
          "pickRate": 22.6,
          "banRate": 7.1,
          "presence": 29.7,
          "confidence": "alta"
        },
        "d90": {
          "matches": 3961012,
          "wins": 2027974,
          "losses": 1933038,
          "bans": 614113,
          "decided": 3961012,
          "wr": 51.2,
          "adjWr": 51.2,
          "pickRate": 23.2,
          "banRate": 5.6,
          "presence": 28.8,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-10-18",
          "bucket": 1792281600,
          "matches": 691051,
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
          "matches": 779434,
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
          "matches": 502289,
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
          "matches": 442455,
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
          "matches": 400876,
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
          "matches": 384486,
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
          "matches": 376805,
          "wr": 51,
          "adjWr": 51,
          "pickRate": 22.2,
          "banRate": 7.2,
          "presence": 29.4,
          "partial": false
        },
        {
          "week": "2026-12-06",
          "bucket": 1796515200,
          "matches": 327287,
          "wr": 51.1,
          "adjWr": 51.1,
          "pickRate": 21.5,
          "banRate": 7.3,
          "presence": 28.8,
          "partial": false
        },
        {
          "week": "2026-12-13",
          "bucket": 1797120000,
          "matches": 56329,
          "wr": 51.3,
          "adjWr": 51.3,
          "pickRate": 21.5,
          "banRate": 7.6,
          "presence": 29.1,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": -1.6,
        "wrDelta": -0.1,
        "presence": 28.8,
        "previousPresence": 30.4,
        "wr": 51.1,
        "matches": 327287,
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
            "matches": 225588,
            "confidence": "alta"
          },
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 57.2,
            "delta": 7.2,
            "matches": 76220,
            "confidence": "alta"
          },
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 56.2,
            "delta": 6.2,
            "matches": 132050,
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
            "matches": 289616,
            "confidence": "alta"
          },
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 45.5,
            "delta": -4.5,
            "matches": 234831,
            "confidence": "alta"
          },
          {
            "name": "Seven",
            "slug": "seven",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp",
            "wr": 45.7,
            "delta": -4.3,
            "matches": 213072,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 56.8,
          "delta": 4.3,
          "expected": 52.5,
          "matches": 53808,
          "confidence": "alta",
          "name": "Baba",
          "slug": "baba",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/baba_card.webp"
        },
        {
          "wr": 57.9,
          "delta": 3.6,
          "expected": 54.3,
          "matches": 147546,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 56.1,
          "delta": 3.4,
          "expected": 52.7,
          "matches": 17463,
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
          "matches": 422090,
          "wins": 238228,
          "losses": 183862,
          "bans": 23790,
          "decided": 422090,
          "wr": 56.4,
          "adjWr": 56.4,
          "pickRate": 31.1,
          "banRate": 2,
          "presence": 33.1,
          "confidence": "alta"
        },
        "d30": {
          "matches": 2104668,
          "wins": 1187997,
          "losses": 916671,
          "bans": 101470,
          "decided": 2104668,
          "wr": 56.4,
          "adjWr": 56.4,
          "pickRate": 30.4,
          "banRate": 1.7,
          "presence": 32.1,
          "confidence": "alta"
        },
        "d90": {
          "matches": 5289152,
          "wins": 2978955,
          "losses": 2310197,
          "bans": 221908,
          "decided": 5289152,
          "wr": 56.3,
          "adjWr": 56.3,
          "pickRate": 31,
          "banRate": 2,
          "presence": 33,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-09-20",
          "bucket": 1789862400,
          "matches": 149804,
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
          "matches": 239146,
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
          "matches": 341455,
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
          "matches": 405688,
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
          "matches": 451577,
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
          "matches": 465225,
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
          "matches": 523520,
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
          "matches": 546791,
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
          "matches": 503015,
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
          "matches": 482392,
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
          "matches": 537474,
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
          "matches": 479687,
          "wr": 56.5,
          "adjWr": 56.5,
          "pickRate": 31.6,
          "banRate": 2,
          "presence": 33.6,
          "partial": false
        },
        {
          "week": "2026-12-13",
          "bucket": 1797120000,
          "matches": 82262,
          "wr": 56.1,
          "adjWr": 56.1,
          "pickRate": 31.4,
          "banRate": 2,
          "presence": 33.4,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": 1.8,
        "wrDelta": 0,
        "presence": 33.6,
        "previousPresence": 31.9,
        "wr": 56.5,
        "matches": 479687,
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
            "matches": 125635,
            "confidence": "alta"
          },
          {
            "name": "Mina",
            "slug": "mina",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/vampirebat_card.webp",
            "wr": 61.5,
            "delta": 11.5,
            "matches": 298610,
            "confidence": "alta"
          },
          {
            "name": "Shiv",
            "slug": "shiv",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/shiv_card.webp",
            "wr": 61.3,
            "delta": 11.3,
            "matches": 289292,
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
          "matches": 208088,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 60,
          "delta": 5.9,
          "expected": 54.1,
          "matches": 35276,
          "confidence": "alta",
          "name": "Dynamo",
          "slug": "dynamo",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/sumo_card.webp"
        },
        {
          "wr": 60.9,
          "delta": 5.8,
          "expected": 55.2,
          "matches": 236146,
          "confidence": "alta",
          "name": "Haze",
          "slug": "haze",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/haze_card.webp"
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
          "matches": 363466,
          "wins": 169810,
          "losses": 193656,
          "bans": 33234,
          "decided": 363466,
          "wr": 46.7,
          "adjWr": 46.7,
          "pickRate": 26.8,
          "banRate": 2.8,
          "presence": 29.6,
          "confidence": "alta"
        },
        "d30": {
          "matches": 2136942,
          "wins": 999372,
          "losses": 1137570,
          "bans": 176344,
          "decided": 2136942,
          "wr": 46.8,
          "adjWr": 46.8,
          "pickRate": 30.9,
          "banRate": 3,
          "presence": 33.9,
          "confidence": "alta"
        },
        "d90": {
          "matches": 4913508,
          "wins": 2287883,
          "losses": 2625625,
          "bans": 262165,
          "decided": 4913508,
          "wr": 46.6,
          "adjWr": 46.6,
          "pickRate": 28.8,
          "banRate": 2.4,
          "presence": 31.2,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-09-20",
          "bucket": 1789862400,
          "matches": 123289,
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
          "matches": 187817,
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
          "matches": 238549,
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
          "matches": 288522,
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
          "matches": 362347,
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
          "matches": 416612,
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
          "matches": 501575,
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
          "matches": 604161,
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
          "matches": 587149,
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
          "matches": 559723,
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
          "matches": 489626,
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
          "matches": 412407,
          "wr": 46.7,
          "adjWr": 46.7,
          "pickRate": 27.1,
          "banRate": 2.9,
          "presence": 30,
          "partial": false
        },
        {
          "week": "2026-12-13",
          "bucket": 1797120000,
          "matches": 69733,
          "wr": 46.6,
          "adjWr": 46.6,
          "pickRate": 26.6,
          "banRate": 2.7,
          "presence": 29.3,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": -5.4,
        "wrDelta": -0.1,
        "presence": 30,
        "previousPresence": 35.4,
        "wr": 46.7,
        "matches": 412407,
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
            "matches": 82199,
            "confidence": "alta"
          },
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 52.2,
            "delta": 2.2,
            "matches": 222015,
            "confidence": "alta"
          },
          {
            "name": "Mina",
            "slug": "mina",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/vampirebat_card.webp",
            "wr": 51.7,
            "delta": 1.7,
            "matches": 368024,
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
            "matches": 385886,
            "confidence": "alta"
          },
          {
            "name": "Rat King",
            "slug": "rat-king",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp",
            "wr": 40.4,
            "delta": -9.6,
            "matches": 359380,
            "confidence": "alta"
          },
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 40.4,
            "delta": -9.6,
            "matches": 217937,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 54.2,
          "delta": 2.3,
          "expected": 52,
          "matches": 160953,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 51.9,
          "delta": 0.9,
          "expected": 51.1,
          "matches": 162549,
          "confidence": "alta",
          "name": "Seven",
          "slug": "seven",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp"
        },
        {
          "wr": 51.1,
          "delta": 0.8,
          "expected": 50.4,
          "matches": 72278,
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
          "matches": 273585,
          "wins": 121517,
          "losses": 152068,
          "bans": 12855,
          "decided": 273585,
          "wr": 44.4,
          "adjWr": 44.4,
          "pickRate": 20.1,
          "banRate": 1.1,
          "presence": 21.2,
          "confidence": "alta"
        },
        "d30": {
          "matches": 1367702,
          "wins": 607755,
          "losses": 759947,
          "bans": 57094,
          "decided": 1367702,
          "wr": 44.4,
          "adjWr": 44.4,
          "pickRate": 19.8,
          "banRate": 1,
          "presence": 20.8,
          "confidence": "alta"
        },
        "d90": {
          "matches": 3285780,
          "wins": 1463225,
          "losses": 1822555,
          "bans": 117503,
          "decided": 3285780,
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
          "matches": 93690,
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
          "matches": 154238,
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
          "matches": 193632,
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
          "matches": 216690,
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
          "matches": 250452,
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
          "matches": 280450,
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
          "matches": 339385,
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
          "matches": 350396,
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
          "matches": 334307,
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
          "matches": 325390,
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
          "matches": 335998,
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
          "matches": 307398,
          "wr": 44.5,
          "adjWr": 44.5,
          "pickRate": 20.2,
          "banRate": 1.1,
          "presence": 21.3,
          "partial": false
        },
        {
          "week": "2026-12-13",
          "bucket": 1797120000,
          "matches": 52278,
          "wr": 44.1,
          "adjWr": 44.1,
          "pickRate": 20,
          "banRate": 1.1,
          "presence": 21.1,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": 0.7,
        "wrDelta": 0.1,
        "presence": 21.3,
        "previousPresence": 20.6,
        "wr": 44.5,
        "matches": 307398,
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
            "matches": 248746,
            "confidence": "alta"
          },
          {
            "name": "Rat King",
            "slug": "rat-king",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp",
            "wr": 38.5,
            "delta": -11.5,
            "matches": 257020,
            "confidence": "alta"
          },
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 38.7,
            "delta": -11.3,
            "matches": 127157,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 51.8,
          "delta": 0.9,
          "expected": 50.9,
          "matches": 127566,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 49.5,
          "delta": 0.2,
          "expected": 49.3,
          "matches": 38133,
          "confidence": "alta",
          "name": "Kelvin",
          "slug": "kelvin",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/kelvin_card.webp"
        },
        {
          "wr": 50.1,
          "delta": 0.1,
          "expected": 50,
          "matches": 95301,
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
          "matches": 502473,
          "wins": 281305,
          "losses": 221168,
          "bans": 24172,
          "decided": 502473,
          "wr": 56,
          "adjWr": 56,
          "pickRate": 37,
          "banRate": 2,
          "presence": 39,
          "confidence": "alta"
        },
        "d30": {
          "matches": 2606416,
          "wins": 1439722,
          "losses": 1166694,
          "bans": 125812,
          "decided": 2606416,
          "wr": 55.2,
          "adjWr": 55.2,
          "pickRate": 37.7,
          "banRate": 2.2,
          "presence": 39.9,
          "confidence": "alta"
        },
        "d90": {
          "matches": 7818019,
          "wins": 4368548,
          "losses": 3449471,
          "bans": 196692,
          "decided": 7818019,
          "wr": 55.9,
          "adjWr": 55.9,
          "pickRate": 45.9,
          "banRate": 1.8,
          "presence": 47.7,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-09-27",
          "bucket": 1790467200,
          "matches": 157593,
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
          "matches": 836486,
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
          "matches": 877089,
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
          "matches": 882816,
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
          "matches": 942793,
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
          "matches": 793279,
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
          "matches": 745693,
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
          "matches": 645652,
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
          "matches": 640166,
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
          "matches": 637246,
          "wr": 55.9,
          "adjWr": 55.9,
          "pickRate": 37.5,
          "banRate": 2.1,
          "presence": 39.6,
          "partial": false
        },
        {
          "week": "2026-12-06",
          "bucket": 1796515200,
          "matches": 563324,
          "wr": 56,
          "adjWr": 56,
          "pickRate": 37.1,
          "banRate": 2.1,
          "presence": 39.2,
          "partial": false
        },
        {
          "week": "2026-12-13",
          "bucket": 1797120000,
          "matches": 95882,
          "wr": 55.9,
          "adjWr": 55.9,
          "pickRate": 36.6,
          "banRate": 2,
          "presence": 38.6,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": -1.9,
        "wrDelta": 1.1,
        "presence": 39.2,
        "previousPresence": 41.2,
        "wr": 56,
        "matches": 563324,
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
            "matches": 440570,
            "confidence": "alta"
          },
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 61.7,
            "delta": 11.7,
            "matches": 143282,
            "confidence": "alta"
          },
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 61.5,
            "delta": 11.5,
            "matches": 257020,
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
            "matches": 383222,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 62,
          "delta": 7.2,
          "expected": 54.9,
          "matches": 120172,
          "confidence": "alta",
          "name": "Victor",
          "slug": "victor",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/frank_card.webp"
        },
        {
          "wr": 63.2,
          "delta": 6.6,
          "expected": 56.6,
          "matches": 365444,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 59.9,
          "delta": 5.1,
          "expected": 54.8,
          "matches": 124162,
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
          "matches": 466992,
          "wins": 218497,
          "losses": 248495,
          "bans": 23936,
          "decided": 466992,
          "wr": 46.8,
          "adjWr": 46.8,
          "pickRate": 34.4,
          "banRate": 2,
          "presence": 36.4,
          "confidence": "alta"
        },
        "d30": {
          "matches": 2241699,
          "wins": 1035667,
          "losses": 1206032,
          "bans": 111640,
          "decided": 2241699,
          "wr": 46.2,
          "adjWr": 46.2,
          "pickRate": 32.4,
          "banRate": 1.9,
          "presence": 34.3,
          "confidence": "alta"
        },
        "d90": {
          "matches": 5691042,
          "wins": 2614614,
          "losses": 3076428,
          "bans": 273843,
          "decided": 5691042,
          "wr": 45.9,
          "adjWr": 45.9,
          "pickRate": 33.4,
          "banRate": 2.5,
          "presence": 35.9,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-09-20",
          "bucket": 1789862400,
          "matches": 150221,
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
          "matches": 274997,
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
          "matches": 364271,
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
          "matches": 432169,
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
          "matches": 499524,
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
          "matches": 524590,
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
          "matches": 575009,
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
          "matches": 565618,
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
          "matches": 515265,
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
          "matches": 523975,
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
          "matches": 570936,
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
          "matches": 517453,
          "wr": 46.8,
          "adjWr": 46.8,
          "pickRate": 34.1,
          "banRate": 2,
          "presence": 36.1,
          "partial": false
        },
        {
          "week": "2026-12-13",
          "bucket": 1797120000,
          "matches": 91350,
          "wr": 47,
          "adjWr": 47,
          "pickRate": 34.9,
          "banRate": 2.1,
          "presence": 37,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": 2.4,
        "wrDelta": 1,
        "presence": 36.1,
        "previousPresence": 33.7,
        "wr": 46.8,
        "matches": 517453,
        "weeks": 12,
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
            "matches": 112337,
            "confidence": "alta"
          },
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 51.5,
            "delta": 1.5,
            "matches": 196416,
            "confidence": "alta"
          },
          {
            "name": "Mina",
            "slug": "mina",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/vampirebat_card.webp",
            "wr": 51.5,
            "delta": 1.5,
            "matches": 358652,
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
            "matches": 450891,
            "confidence": "alta"
          },
          {
            "name": "Seven",
            "slug": "seven",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp",
            "wr": 39.6,
            "delta": -10.4,
            "matches": 342636,
            "confidence": "alta"
          },
          {
            "name": "Rat King",
            "slug": "rat-king",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp",
            "wr": 40.6,
            "delta": -9.4,
            "matches": 486452,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 52.8,
          "delta": 1.7,
          "expected": 51.1,
          "matches": 37331,
          "confidence": "alta",
          "name": "Paige",
          "slug": "paige",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp"
        },
        {
          "wr": 52.6,
          "delta": 1.7,
          "expected": 50.9,
          "matches": 243021,
          "confidence": "alta",
          "name": "Rat King",
          "slug": "rat-king",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp"
        },
        {
          "wr": 53,
          "delta": 1.4,
          "expected": 51.6,
          "matches": 230554,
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
          "matches": 535693,
          "wins": 302164,
          "losses": 233529,
          "bans": 25663,
          "decided": 535693,
          "wr": 56.4,
          "adjWr": 56.4,
          "pickRate": 39.5,
          "banRate": 2.2,
          "presence": 41.7,
          "confidence": "alta"
        },
        "d30": {
          "matches": 2565055,
          "wins": 1435278,
          "losses": 1129777,
          "bans": 100657,
          "decided": 2565055,
          "wr": 56,
          "adjWr": 56,
          "pickRate": 37.1,
          "banRate": 1.7,
          "presence": 38.8,
          "confidence": "alta"
        },
        "d90": {
          "matches": 6073928,
          "wins": 3370334,
          "losses": 2703594,
          "bans": 201870,
          "decided": 6073928,
          "wr": 55.5,
          "adjWr": 55.5,
          "pickRate": 35.6,
          "banRate": 1.9,
          "presence": 37.5,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-09-20",
          "bucket": 1789862400,
          "matches": 134740,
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
          "matches": 223059,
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
          "matches": 336051,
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
          "matches": 422594,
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
          "matches": 535259,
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
          "matches": 556665,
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
          "matches": 608758,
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
          "matches": 642998,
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
          "matches": 602730,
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
          "matches": 590669,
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
          "matches": 645007,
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
          "matches": 597139,
          "wr": 56.3,
          "adjWr": 56.3,
          "pickRate": 39.3,
          "banRate": 2.1,
          "presence": 41.4,
          "partial": false
        },
        {
          "week": "2026-12-13",
          "bucket": 1797120000,
          "matches": 104291,
          "wr": 56.7,
          "adjWr": 56.7,
          "pickRate": 39.8,
          "banRate": 2.2,
          "presence": 42,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": 3.7,
        "wrDelta": 0.6,
        "presence": 41.4,
        "previousPresence": 37.7,
        "wr": 56.3,
        "matches": 597139,
        "weeks": 12,
        "previousWeeks": 4
      },
      "counters": {
        "strong": [
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 61.2,
            "delta": 11.2,
            "matches": 178250,
            "confidence": "alta"
          },
          {
            "name": "Rem",
            "slug": "rem",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/familiar_card.webp",
            "wr": 60.4,
            "delta": 10.4,
            "matches": 342636,
            "confidence": "alta"
          },
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 60.3,
            "delta": 10.3,
            "matches": 136481,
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
            "matches": 377698,
            "confidence": "alta"
          },
          {
            "name": "Graves",
            "slug": "graves",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp",
            "wr": 49.4,
            "delta": -0.6,
            "matches": 459139,
            "confidence": "alta"
          },
          {
            "name": "Rat King",
            "slug": "rat-king",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp",
            "wr": 49.9,
            "delta": -0.1,
            "matches": 419857,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 62.8,
          "delta": 6.4,
          "expected": 56.4,
          "matches": 249895,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 60.8,
          "delta": 6,
          "expected": 54.8,
          "matches": 144818,
          "confidence": "alta",
          "name": "Haze",
          "slug": "haze",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/haze_card.webp"
        },
        {
          "wr": 60,
          "delta": 5.4,
          "expected": 54.7,
          "matches": 142226,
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
          "matches": 646877,
          "wins": 303809,
          "losses": 343068,
          "bans": 53500,
          "decided": 646877,
          "wr": 47,
          "adjWr": 47,
          "pickRate": 47.6,
          "banRate": 4.5,
          "presence": 52.1,
          "confidence": "alta"
        },
        "d30": {
          "matches": 2668866,
          "wins": 1236207,
          "losses": 1432659,
          "bans": 209103,
          "decided": 2668866,
          "wr": 46.3,
          "adjWr": 46.3,
          "pickRate": 38.6,
          "banRate": 3.6,
          "presence": 42.2,
          "confidence": "alta"
        },
        "d90": {
          "matches": 5406576,
          "wins": 2461822,
          "losses": 2944754,
          "bans": 444164,
          "decided": 5406576,
          "wr": 45.5,
          "adjWr": 45.5,
          "pickRate": 31.7,
          "banRate": 4.1,
          "presence": 35.8,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-09-20",
          "bucket": 1789862400,
          "matches": 168154,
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
          "matches": 188747,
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
          "matches": 207378,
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
          "matches": 270515,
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
          "matches": 349731,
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
          "matches": 465977,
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
          "matches": 501738,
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
          "matches": 532217,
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
          "matches": 529552,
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
          "matches": 585097,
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
          "matches": 700972,
          "wr": 46.9,
          "adjWr": 46.9,
          "pickRate": 41.2,
          "banRate": 3.7,
          "presence": 44.9,
          "partial": false
        },
        {
          "week": "2026-12-06",
          "bucket": 1796515200,
          "matches": 699767,
          "wr": 46.9,
          "adjWr": 46.9,
          "pickRate": 46.1,
          "banRate": 4.4,
          "presence": 50.5,
          "partial": false
        },
        {
          "week": "2026-12-13",
          "bucket": 1797120000,
          "matches": 125255,
          "wr": 47.1,
          "adjWr": 47.1,
          "pickRate": 47.8,
          "banRate": 4.7,
          "presence": 52.5,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": 13,
        "wrDelta": 1.3,
        "presence": 50.5,
        "previousPresence": 37.5,
        "wr": 46.9,
        "matches": 699767,
        "weeks": 12,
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
            "matches": 129985,
            "confidence": "alta"
          },
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 51.2,
            "delta": 1.2,
            "matches": 166382,
            "confidence": "alta"
          },
          {
            "name": "Sinclair",
            "slug": "sinclair",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/magician_card.webp",
            "wr": 50.6,
            "delta": 0.6,
            "matches": 116445,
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
            "matches": 352748,
            "confidence": "alta"
          },
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 38.7,
            "delta": -11.3,
            "matches": 289292,
            "confidence": "alta"
          },
          {
            "name": "Seven",
            "slug": "seven",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp",
            "wr": 39.8,
            "delta": -10.2,
            "matches": 303196,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 52.7,
          "delta": 2,
          "expected": 50.7,
          "matches": 92503,
          "confidence": "alta",
          "name": "Rat King",
          "slug": "rat-king",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp"
        },
        {
          "wr": 52.4,
          "delta": 1.5,
          "expected": 50.9,
          "matches": 177216,
          "confidence": "alta",
          "name": "Paige",
          "slug": "paige",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp"
        },
        {
          "wr": 52.4,
          "delta": 1,
          "expected": 51.4,
          "matches": 208495,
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
          "matches": 456016,
          "wins": 216309,
          "losses": 239707,
          "bans": 39890,
          "decided": 456016,
          "wr": 47.4,
          "adjWr": 47.4,
          "pickRate": 33.6,
          "banRate": 3.4,
          "presence": 37,
          "confidence": "alta"
        },
        "d30": {
          "matches": 2190237,
          "wins": 1027777,
          "losses": 1162460,
          "bans": 177395,
          "decided": 2190237,
          "wr": 46.9,
          "adjWr": 46.9,
          "pickRate": 31.7,
          "banRate": 3,
          "presence": 34.7,
          "confidence": "alta"
        },
        "d90": {
          "matches": 5396449,
          "wins": 2502652,
          "losses": 2893797,
          "bans": 335492,
          "decided": 5396449,
          "wr": 46.4,
          "adjWr": 46.4,
          "pickRate": 31.7,
          "banRate": 3.1,
          "presence": 34.8,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-09-20",
          "bucket": 1789862400,
          "matches": 122820,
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
          "matches": 202222,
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
          "matches": 285021,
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
          "matches": 381371,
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
          "matches": 462706,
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
          "matches": 545351,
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
          "matches": 595640,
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
          "matches": 558619,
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
          "matches": 510324,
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
          "matches": 520652,
          "wr": 46.6,
          "adjWr": 46.6,
          "pickRate": 31,
          "banRate": 2.8,
          "presence": 33.8,
          "partial": false
        },
        {
          "week": "2026-11-29",
          "bucket": 1795910400,
          "matches": 544886,
          "wr": 47.3,
          "adjWr": 47.3,
          "pickRate": 32.1,
          "banRate": 3.1,
          "presence": 35.2,
          "partial": false
        },
        {
          "week": "2026-12-06",
          "bucket": 1796515200,
          "matches": 504190,
          "wr": 47.4,
          "adjWr": 47.4,
          "pickRate": 33.2,
          "banRate": 3.3,
          "presence": 36.5,
          "partial": false
        },
        {
          "week": "2026-12-13",
          "bucket": 1797120000,
          "matches": 88458,
          "wr": 47.9,
          "adjWr": 47.9,
          "pickRate": 33.8,
          "banRate": 3.4,
          "presence": 37.2,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": 2.5,
        "wrDelta": 0.9,
        "presence": 36.5,
        "previousPresence": 34.1,
        "wr": 47.4,
        "matches": 504190,
        "weeks": 12,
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
            "matches": 111554,
            "confidence": "alta"
          },
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 51.6,
            "delta": 1.6,
            "matches": 174370,
            "confidence": "alta"
          },
          {
            "name": "Mina",
            "slug": "mina",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/vampirebat_card.webp",
            "wr": 51.4,
            "delta": 1.4,
            "matches": 373526,
            "confidence": "alta"
          }
        ],
        "weak": [
          {
            "name": "Graves",
            "slug": "graves",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp",
            "wr": 37.4,
            "delta": -12.6,
            "matches": 388943,
            "confidence": "alta"
          },
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 39.7,
            "delta": -10.3,
            "matches": 279939,
            "confidence": "alta"
          },
          {
            "name": "Seven",
            "slug": "seven",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp",
            "wr": 40.3,
            "delta": -9.7,
            "matches": 329539,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 53.9,
          "delta": 2.6,
          "expected": 51.4,
          "matches": 175455,
          "confidence": "alta",
          "name": "Paige",
          "slug": "paige",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp"
        },
        {
          "wr": 53.4,
          "delta": 2.3,
          "expected": 51.2,
          "matches": 177041,
          "confidence": "alta",
          "name": "Rat King",
          "slug": "rat-king",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp"
        },
        {
          "wr": 53,
          "delta": 2,
          "expected": 51,
          "matches": 173966,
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
          "matches": 185795,
          "wins": 85382,
          "losses": 100413,
          "bans": 19820,
          "decided": 185795,
          "wr": 46,
          "adjWr": 46,
          "pickRate": 13.7,
          "banRate": 1.7,
          "presence": 15.4,
          "confidence": "alta"
        },
        "d30": {
          "matches": 929232,
          "wins": 424861,
          "losses": 504371,
          "bans": 90437,
          "decided": 929232,
          "wr": 45.7,
          "adjWr": 45.7,
          "pickRate": 13.4,
          "banRate": 1.5,
          "presence": 14.9,
          "confidence": "alta"
        },
        "d90": {
          "matches": 2129231,
          "wins": 965732,
          "losses": 1163499,
          "bans": 226576,
          "decided": 2129231,
          "wr": 45.4,
          "adjWr": 45.4,
          "pickRate": 12.5,
          "banRate": 2.1,
          "presence": 14.6,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-09-20",
          "bucket": 1789862400,
          "matches": 70022,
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
          "matches": 111770,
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
          "matches": 155412,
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
          "matches": 126178,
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
          "matches": 148052,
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
          "matches": 171390,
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
          "matches": 187935,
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
          "matches": 200267,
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
          "matches": 201146,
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
          "matches": 219248,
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
          "matches": 253097,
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
          "matches": 212455,
          "wr": 46,
          "adjWr": 46,
          "pickRate": 14,
          "banRate": 1.7,
          "presence": 15.7,
          "partial": false
        },
        {
          "week": "2026-12-13",
          "bucket": 1797120000,
          "matches": 34974,
          "wr": 46,
          "adjWr": 46,
          "pickRate": 13.4,
          "banRate": 1.7,
          "presence": 15.1,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": 1.4,
        "wrDelta": 0.6,
        "presence": 15.7,
        "previousPresence": 14.3,
        "wr": 46,
        "matches": 212455,
        "weeks": 12,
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
            "matches": 72834,
            "confidence": "alta"
          },
          {
            "name": "Mina",
            "slug": "mina",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/vampirebat_card.webp",
            "wr": 50.9,
            "delta": 0.9,
            "matches": 139727,
            "confidence": "alta"
          },
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 50.5,
            "delta": 0.5,
            "matches": 45916,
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
            "matches": 161269,
            "confidence": "alta"
          },
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 40.5,
            "delta": -9.5,
            "matches": 119677,
            "confidence": "alta"
          },
          {
            "name": "Rat King",
            "slug": "rat-king",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp",
            "wr": 40.7,
            "delta": -9.3,
            "matches": 155515,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 53.8,
          "delta": 2.5,
          "expected": 51.4,
          "matches": 61653,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 51.9,
          "delta": 1.1,
          "expected": 50.8,
          "matches": 26640,
          "confidence": "alta",
          "name": "Paige",
          "slug": "paige",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp"
        },
        {
          "wr": 51.7,
          "delta": 1.1,
          "expected": 50.7,
          "matches": 91782,
          "confidence": "alta",
          "name": "Rat King",
          "slug": "rat-king",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp"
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
          "matches": 173705,
          "wins": 84000,
          "losses": 89705,
          "bans": 92369,
          "decided": 173705,
          "wr": 48.4,
          "adjWr": 48.4,
          "pickRate": 12.8,
          "banRate": 7.8,
          "presence": 20.6,
          "confidence": "alta"
        },
        "d30": {
          "matches": 875776,
          "wins": 422150,
          "losses": 453626,
          "bans": 326378,
          "decided": 875776,
          "wr": 48.2,
          "adjWr": 48.2,
          "pickRate": 12.7,
          "banRate": 5.6,
          "presence": 18.3,
          "confidence": "alta"
        },
        "d90": {
          "matches": 2684437,
          "wins": 1262258,
          "losses": 1422179,
          "bans": 411486,
          "decided": 2684437,
          "wr": 47,
          "adjWr": 47,
          "pickRate": 15.8,
          "banRate": 3.8,
          "presence": 19.6,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-10-04",
          "bucket": 1791072000,
          "matches": 162761,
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
          "matches": 612252,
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
          "matches": 331084,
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
          "matches": 250974,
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
          "matches": 238500,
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
          "matches": 221175,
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
          "matches": 202632,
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
          "matches": 210839,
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
          "matches": 224501,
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
          "matches": 196550,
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
          "matches": 33169,
          "wr": 48.2,
          "adjWr": 48.2,
          "pickRate": 12.7,
          "banRate": 8.5,
          "presence": 21.2,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": 3.3,
        "wrDelta": 0.3,
        "presence": 20.3,
        "previousPresence": 17,
        "wr": 48.4,
        "matches": 196550,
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
            "matches": 85174,
            "confidence": "alta"
          },
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 53.2,
            "delta": 3.2,
            "matches": 53988,
            "confidence": "alta"
          },
          {
            "name": "Shiv",
            "slug": "shiv",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/shiv_card.webp",
            "wr": 52.1,
            "delta": 2.1,
            "matches": 136400,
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
            "matches": 243197,
            "confidence": "alta"
          },
          {
            "name": "Graves",
            "slug": "graves",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp",
            "wr": 40.4,
            "delta": -9.6,
            "matches": 195231,
            "confidence": "alta"
          },
          {
            "name": "Baba",
            "slug": "baba",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/baba_card.webp",
            "wr": 40.6,
            "delta": -9.4,
            "matches": 108535,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 55.4,
          "delta": 3.3,
          "expected": 52.2,
          "matches": 94242,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 51.8,
          "delta": 1.4,
          "expected": 50.4,
          "matches": 66490,
          "confidence": "alta",
          "name": "Baba",
          "slug": "baba",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/baba_card.webp"
        },
        {
          "wr": 52.1,
          "delta": 0.9,
          "expected": 51.3,
          "matches": 69243,
          "confidence": "alta",
          "name": "Seven",
          "slug": "seven",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp"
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
          "matches": 283327,
          "wins": 128860,
          "losses": 154467,
          "bans": 104317,
          "decided": 283327,
          "wr": 45.5,
          "adjWr": 45.5,
          "pickRate": 20.9,
          "banRate": 8.8,
          "presence": 29.7,
          "confidence": "alta"
        },
        "d30": {
          "matches": 1380820,
          "wins": 633754,
          "losses": 747066,
          "bans": 493919,
          "decided": 1380820,
          "wr": 45.9,
          "adjWr": 45.9,
          "pickRate": 20,
          "banRate": 8.4,
          "presence": 28.4,
          "confidence": "alta"
        },
        "d90": {
          "matches": 3121446,
          "wins": 1432807,
          "losses": 1688639,
          "bans": 1053996,
          "decided": 3121446,
          "wr": 45.9,
          "adjWr": 45.9,
          "pickRate": 18.3,
          "banRate": 9.7,
          "presence": 28,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-09-20",
          "bucket": 1789862400,
          "matches": 72426,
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
          "matches": 123242,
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
          "matches": 185937,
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
          "matches": 208243,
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
          "matches": 229841,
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
          "matches": 254346,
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
          "matches": 303952,
          "wr": 46,
          "adjWr": 46.1,
          "pickRate": 17.1,
          "banRate": 9.5,
          "presence": 26.6,
          "partial": false
        },
        {
          "week": "2026-11-08",
          "bucket": 1794096000,
          "matches": 334882,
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
          "matches": 320510,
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
          "matches": 325419,
          "wr": 46.1,
          "adjWr": 46.1,
          "pickRate": 19.4,
          "banRate": 8.1,
          "presence": 27.5,
          "partial": false
        },
        {
          "week": "2026-11-29",
          "bucket": 1795910400,
          "matches": 350268,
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
          "matches": 317139,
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
          "matches": 54287,
          "wr": 45.7,
          "adjWr": 45.7,
          "pickRate": 20.7,
          "banRate": 8.9,
          "presence": 29.6,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": 1.8,
        "wrDelta": -0.4,
        "presence": 29.6,
        "previousPresence": 27.9,
        "wr": 45.6,
        "matches": 317139,
        "weeks": 12,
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
            "matches": 60998,
            "confidence": "alta"
          },
          {
            "name": "Mina",
            "slug": "mina",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/vampirebat_card.webp",
            "wr": 51.5,
            "delta": 1.5,
            "matches": 208877,
            "confidence": "alta"
          },
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 51.3,
            "delta": 1.3,
            "matches": 114468,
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
            "matches": 242923,
            "confidence": "alta"
          },
          {
            "name": "Rat King",
            "slug": "rat-king",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp",
            "wr": 39,
            "delta": -11,
            "matches": 220422,
            "confidence": "alta"
          },
          {
            "name": "Seven",
            "slug": "seven",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp",
            "wr": 40.7,
            "delta": -9.3,
            "matches": 184029,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 54.4,
          "delta": 2.8,
          "expected": 51.6,
          "matches": 100485,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 52.8,
          "delta": 2.1,
          "expected": 50.7,
          "matches": 99130,
          "confidence": "alta",
          "name": "Seven",
          "slug": "seven",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp"
        },
        {
          "wr": 51.3,
          "delta": 1.5,
          "expected": 49.8,
          "matches": 41787,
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
          "matches": 574410,
          "wins": 260056,
          "losses": 314354,
          "bans": 13165,
          "decided": 574410,
          "wr": 45.3,
          "adjWr": 45.3,
          "pickRate": 42.3,
          "banRate": 1.1,
          "presence": 43.4,
          "confidence": "alta"
        },
        "d30": {
          "matches": 2892526,
          "wins": 1318908,
          "losses": 1573618,
          "bans": 61132,
          "decided": 2892526,
          "wr": 45.6,
          "adjWr": 45.6,
          "pickRate": 41.8,
          "banRate": 1,
          "presence": 42.8,
          "confidence": "alta"
        },
        "d90": {
          "matches": 7158611,
          "wins": 3311928,
          "losses": 3846683,
          "bans": 125128,
          "decided": 7158611,
          "wr": 46.3,
          "adjWr": 46.3,
          "pickRate": 42,
          "banRate": 1.2,
          "presence": 43.2,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-09-20",
          "bucket": 1789862400,
          "matches": 170437,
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
          "matches": 287710,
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
          "matches": 400803,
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
          "matches": 495498,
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
          "matches": 608345,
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
          "matches": 703695,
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
          "matches": 772064,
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
          "matches": 748746,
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
          "matches": 685113,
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
          "matches": 699751,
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
          "matches": 728943,
          "wr": 45.9,
          "adjWr": 45.9,
          "pickRate": 42.9,
          "banRate": 1.1,
          "presence": 44,
          "partial": false
        },
        {
          "week": "2026-12-06",
          "bucket": 1796515200,
          "matches": 639003,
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
          "matches": 112155,
          "wr": 45.1,
          "adjWr": 45.1,
          "pickRate": 42.8,
          "banRate": 1.1,
          "presence": 43.9,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": 0.5,
        "wrDelta": -0.4,
        "presence": 43.2,
        "previousPresence": 42.8,
        "wr": 45.4,
        "matches": 639003,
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
            "matches": 242565,
            "confidence": "alta"
          },
          {
            "name": "Mina",
            "slug": "mina",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/vampirebat_card.webp",
            "wr": 51.8,
            "delta": 1.8,
            "matches": 486486,
            "confidence": "alta"
          },
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 51.6,
            "delta": 1.6,
            "matches": 151892,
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
            "matches": 545979,
            "confidence": "alta"
          },
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 39.3,
            "delta": -10.7,
            "matches": 343483,
            "confidence": "alta"
          },
          {
            "name": "Rat King",
            "slug": "rat-king",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp",
            "wr": 39.5,
            "delta": -10.5,
            "matches": 520018,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 53.7,
          "delta": 1.9,
          "expected": 51.8,
          "matches": 280275,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 52.7,
          "delta": 1.8,
          "expected": 50.9,
          "matches": 139372,
          "confidence": "alta",
          "name": "Seven",
          "slug": "seven",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp"
        },
        {
          "wr": 53.1,
          "delta": 1.8,
          "expected": 51.3,
          "matches": 265361,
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
          "matches": 380919,
          "wins": 201833,
          "losses": 179086,
          "bans": 105538,
          "decided": 380919,
          "wr": 53,
          "adjWr": 53,
          "pickRate": 28.1,
          "banRate": 8.9,
          "presence": 37,
          "confidence": "alta"
        },
        "d30": {
          "matches": 2043266,
          "wins": 1085272,
          "losses": 957994,
          "bans": 535164,
          "decided": 2043266,
          "wr": 53.1,
          "adjWr": 53.1,
          "pickRate": 29.6,
          "banRate": 9.1,
          "presence": 38.7,
          "confidence": "alta"
        },
        "d90": {
          "matches": 5231541,
          "wins": 2813635,
          "losses": 2417906,
          "bans": 1073032,
          "decided": 5231541,
          "wr": 53.8,
          "adjWr": 53.8,
          "pickRate": 30.7,
          "banRate": 9.9,
          "presence": 40.6,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-09-20",
          "bucket": 1789862400,
          "matches": 124245,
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
          "matches": 202805,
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
          "matches": 258028,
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
          "matches": 357775,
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
          "matches": 476673,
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
          "matches": 570409,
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
          "matches": 580668,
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
          "matches": 566244,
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
          "matches": 523784,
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
          "matches": 517668,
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
          "matches": 483170,
          "wr": 52.8,
          "adjWr": 52.8,
          "pickRate": 28.4,
          "banRate": 9.2,
          "presence": 37.6,
          "partial": false
        },
        {
          "week": "2026-12-06",
          "bucket": 1796515200,
          "matches": 427585,
          "wr": 53,
          "adjWr": 53,
          "pickRate": 28.1,
          "banRate": 9,
          "presence": 37.1,
          "partial": false
        },
        {
          "week": "2026-12-13",
          "bucket": 1797120000,
          "matches": 72751,
          "wr": 53,
          "adjWr": 53,
          "pickRate": 27.8,
          "banRate": 8.8,
          "presence": 36.6,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": -2.8,
        "wrDelta": -0.2,
        "presence": 37.1,
        "previousPresence": 39.9,
        "wr": 53,
        "matches": 427585,
        "weeks": 12,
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
            "matches": 139937,
            "confidence": "alta"
          },
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 59.7,
            "delta": 9.7,
            "matches": 118473,
            "confidence": "alta"
          },
          {
            "name": "Mina",
            "slug": "mina",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/vampirebat_card.webp",
            "wr": 59.4,
            "delta": 9.4,
            "matches": 312016,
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
            "matches": 358522,
            "confidence": "alta"
          },
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 47.6,
            "delta": -2.4,
            "matches": 302848,
            "confidence": "alta"
          },
          {
            "name": "Kelvin",
            "slug": "kelvin",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/kelvin_card.webp",
            "wr": 48.4,
            "delta": -1.6,
            "matches": 124985,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 62,
          "delta": 7.2,
          "expected": 54.9,
          "matches": 120172,
          "confidence": "alta",
          "name": "Rat King",
          "slug": "rat-king",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp"
        },
        {
          "wr": 60,
          "delta": 5.4,
          "expected": 54.7,
          "matches": 142226,
          "confidence": "alta",
          "name": "Seven",
          "slug": "seven",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp"
        },
        {
          "wr": 60.4,
          "delta": 5.4,
          "expected": 55.1,
          "matches": 181943,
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
          "matches": 398015,
          "wins": 194974,
          "losses": 203041,
          "bans": 97924,
          "decided": 398015,
          "wr": 49,
          "adjWr": 49,
          "pickRate": 29.3,
          "banRate": 8.3,
          "presence": 37.6,
          "confidence": "alta"
        },
        "d30": {
          "matches": 2032811,
          "wins": 1002085,
          "losses": 1030726,
          "bans": 460660,
          "decided": 2032811,
          "wr": 49.3,
          "adjWr": 49.3,
          "pickRate": 29.4,
          "banRate": 7.9,
          "presence": 37.3,
          "confidence": "alta"
        },
        "d90": {
          "matches": 5210086,
          "wins": 2569015,
          "losses": 2641071,
          "bans": 945069,
          "decided": 5210086,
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
          "week": "2026-09-20",
          "bucket": 1789862400,
          "matches": 117732,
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
          "matches": 198727,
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
          "matches": 314315,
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
          "matches": 420061,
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
          "matches": 476327,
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
          "matches": 509836,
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
          "matches": 553430,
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
          "matches": 539391,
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
          "matches": 496753,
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
          "matches": 477775,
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
          "matches": 514109,
          "wr": 49.5,
          "adjWr": 49.5,
          "pickRate": 30.2,
          "banRate": 7.9,
          "presence": 38.1,
          "partial": false
        },
        {
          "week": "2026-12-06",
          "bucket": 1796515200,
          "matches": 448284,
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
          "matches": 76546,
          "wr": 48.9,
          "adjWr": 48.9,
          "pickRate": 29.2,
          "banRate": 8.2,
          "presence": 37.4,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": 0.2,
        "wrDelta": -0.2,
        "presence": 37.7,
        "previousPresence": 37.5,
        "wr": 49.1,
        "matches": 448284,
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
            "matches": 221349,
            "confidence": "alta"
          },
          {
            "name": "Shiv",
            "slug": "shiv",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/shiv_card.webp",
            "wr": 54.2,
            "delta": 4.2,
            "matches": 231842,
            "confidence": "alta"
          },
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 54.2,
            "delta": 4.2,
            "matches": 85536,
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
            "matches": 431519,
            "confidence": "alta"
          },
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 43.3,
            "delta": -6.7,
            "matches": 240332,
            "confidence": "alta"
          },
          {
            "name": "Rat King",
            "slug": "rat-king",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp",
            "wr": 44,
            "delta": -6,
            "matches": 467325,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 56.6,
          "delta": 3.3,
          "expected": 53.3,
          "matches": 182401,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 54.5,
          "delta": 3,
          "expected": 51.6,
          "matches": 149640,
          "confidence": "alta",
          "name": "Victor",
          "slug": "victor",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/frank_card.webp"
        },
        {
          "wr": 55.6,
          "delta": 3,
          "expected": 52.6,
          "matches": 181867,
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
          "matches": 270568,
          "wins": 133206,
          "losses": 137362,
          "bans": 44011,
          "decided": 270568,
          "wr": 49.2,
          "adjWr": 49.2,
          "pickRate": 19.9,
          "banRate": 3.7,
          "presence": 23.6,
          "confidence": "alta"
        },
        "d30": {
          "matches": 1336645,
          "wins": 646330,
          "losses": 690315,
          "bans": 202039,
          "decided": 1336645,
          "wr": 48.4,
          "adjWr": 48.4,
          "pickRate": 19.3,
          "banRate": 3.5,
          "presence": 22.8,
          "confidence": "alta"
        },
        "d90": {
          "matches": 3803062,
          "wins": 1877559,
          "losses": 1925503,
          "bans": 352666,
          "decided": 3803062,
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
          "matches": 225284,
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
          "matches": 887642,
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
          "matches": 612385,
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
          "matches": 404543,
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
          "matches": 349199,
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
          "matches": 313153,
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
          "matches": 307493,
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
          "matches": 344943,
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
          "matches": 305521,
          "wr": 49,
          "adjWr": 49,
          "pickRate": 20.1,
          "banRate": 3.6,
          "presence": 23.7,
          "partial": false
        },
        {
          "week": "2026-12-13",
          "bucket": 1797120000,
          "matches": 52899,
          "wr": 49.6,
          "adjWr": 49.6,
          "pickRate": 20.2,
          "banRate": 3.9,
          "presence": 24.1,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": 0.8,
        "wrDelta": 1.3,
        "presence": 23.7,
        "previousPresence": 22.9,
        "wr": 49,
        "matches": 305521,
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
            "matches": 79880,
            "confidence": "alta"
          },
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 54.7,
            "delta": 4.7,
            "matches": 127854,
            "confidence": "alta"
          },
          {
            "name": "Mina",
            "slug": "mina",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/vampirebat_card.webp",
            "wr": 54.6,
            "delta": 4.6,
            "matches": 263512,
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
            "matches": 296321,
            "confidence": "alta"
          },
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 43.2,
            "delta": -6.8,
            "matches": 200509,
            "confidence": "alta"
          },
          {
            "name": "Rat King",
            "slug": "rat-king",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp",
            "wr": 43.4,
            "delta": -6.6,
            "matches": 300195,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 57.4,
          "delta": 4.1,
          "expected": 53.4,
          "matches": 133214,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 55.7,
          "delta": 2.9,
          "expected": 52.9,
          "matches": 91744,
          "confidence": "alta",
          "name": "Paige",
          "slug": "paige",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp"
        },
        {
          "wr": 54,
          "delta": 2.4,
          "expected": 51.6,
          "matches": 42234,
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
          "matches": 209290,
          "wins": 97403,
          "losses": 111887,
          "bans": 18968,
          "decided": 209290,
          "wr": 46.5,
          "adjWr": 46.5,
          "pickRate": 15.4,
          "banRate": 1.6,
          "presence": 17,
          "confidence": "alta"
        },
        "d30": {
          "matches": 1024168,
          "wins": 472171,
          "losses": 551997,
          "bans": 92927,
          "decided": 1024168,
          "wr": 46.1,
          "adjWr": 46.1,
          "pickRate": 14.8,
          "banRate": 1.6,
          "presence": 16.4,
          "confidence": "alta"
        },
        "d90": {
          "matches": 2453561,
          "wins": 1128778,
          "losses": 1324783,
          "bans": 210943,
          "decided": 2453561,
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
          "week": "2026-09-20",
          "bucket": 1789862400,
          "matches": 73354,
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
          "matches": 109790,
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
          "matches": 127795,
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
          "matches": 161166,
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
          "matches": 184756,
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
          "matches": 216355,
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
          "matches": 258945,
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
          "matches": 262768,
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
          "matches": 242205,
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
          "matches": 243683,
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
          "matches": 255977,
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
          "matches": 231007,
          "wr": 46.6,
          "adjWr": 46.6,
          "pickRate": 15.2,
          "banRate": 1.6,
          "presence": 16.8,
          "partial": false
        },
        {
          "week": "2026-12-13",
          "bucket": 1797120000,
          "matches": 41248,
          "wr": 46.5,
          "adjWr": 46.5,
          "pickRate": 15.8,
          "banRate": 1.6,
          "presence": 17.4,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": 0.6,
        "wrDelta": 0.6,
        "presence": 16.8,
        "previousPresence": 16.3,
        "wr": 46.6,
        "matches": 231007,
        "weeks": 12,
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
            "matches": 51951,
            "confidence": "alta"
          },
          {
            "name": "Mina",
            "slug": "mina",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/vampirebat_card.webp",
            "wr": 51.3,
            "delta": 1.3,
            "matches": 147202,
            "confidence": "alta"
          },
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 51.1,
            "delta": 1.1,
            "matches": 87496,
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
            "matches": 174359,
            "confidence": "alta"
          },
          {
            "name": "Rat King",
            "slug": "rat-king",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp",
            "wr": 39.8,
            "delta": -10.2,
            "matches": 194124,
            "confidence": "alta"
          },
          {
            "name": "Seven",
            "slug": "seven",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp",
            "wr": 40.5,
            "delta": -9.5,
            "matches": 136468,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 54.1,
          "delta": 2.5,
          "expected": 51.7,
          "matches": 96860,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 52.2,
          "delta": 2.2,
          "expected": 50.1,
          "matches": 13092,
          "confidence": "alta",
          "name": "Kelvin",
          "slug": "kelvin",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/kelvin_card.webp"
        },
        {
          "wr": 53.3,
          "delta": 2.1,
          "expected": 51.2,
          "matches": 21393,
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
          "matches": 228025,
          "wins": 109152,
          "losses": 118873,
          "bans": 26679,
          "decided": 228025,
          "wr": 47.9,
          "adjWr": 47.9,
          "pickRate": 16.8,
          "banRate": 2.2,
          "presence": 19,
          "confidence": "alta"
        },
        "d30": {
          "matches": 1077535,
          "wins": 505858,
          "losses": 571677,
          "bans": 105432,
          "decided": 1077535,
          "wr": 46.9,
          "adjWr": 46.9,
          "pickRate": 15.6,
          "banRate": 1.8,
          "presence": 17.4,
          "confidence": "alta"
        },
        "d90": {
          "matches": 2598317,
          "wins": 1209657,
          "losses": 1388660,
          "bans": 207031,
          "decided": 2598317,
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
          "week": "2026-09-20",
          "bucket": 1789862400,
          "matches": 69536,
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
          "matches": 124773,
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
          "matches": 144524,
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
          "matches": 177954,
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
          "matches": 213709,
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
          "matches": 245112,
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
          "matches": 254928,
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
          "matches": 262405,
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
          "matches": 241155,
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
          "matches": 255636,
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
          "matches": 274901,
          "wr": 47.4,
          "adjWr": 47.4,
          "pickRate": 16.2,
          "banRate": 2,
          "presence": 18.2,
          "partial": false
        },
        {
          "week": "2026-12-06",
          "bucket": 1796515200,
          "matches": 250905,
          "wr": 47.6,
          "adjWr": 47.6,
          "pickRate": 16.5,
          "banRate": 2.2,
          "presence": 18.7,
          "partial": false
        },
        {
          "week": "2026-12-13",
          "bucket": 1797120000,
          "matches": 44420,
          "wr": 48.1,
          "adjWr": 48.1,
          "pickRate": 17,
          "banRate": 2.4,
          "presence": 19.4,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": 2,
        "wrDelta": 1.2,
        "presence": 18.7,
        "previousPresence": 16.7,
        "wr": 47.6,
        "matches": 250905,
        "weeks": 12,
        "previousWeeks": 4
      },
      "counters": {
        "strong": [
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 52.6,
            "delta": 2.6,
            "matches": 65799,
            "confidence": "alta"
          },
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 52.2,
            "delta": 2.2,
            "matches": 57879,
            "confidence": "alta"
          },
          {
            "name": "Shiv",
            "slug": "shiv",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/shiv_card.webp",
            "wr": 51.9,
            "delta": 1.9,
            "matches": 145397,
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
            "matches": 183820,
            "confidence": "alta"
          },
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 40.4,
            "delta": -9.6,
            "matches": 154430,
            "confidence": "alta"
          },
          {
            "name": "Rat King",
            "slug": "rat-king",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp",
            "wr": 41.5,
            "delta": -8.5,
            "matches": 197314,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 53.9,
          "delta": 2.4,
          "expected": 51.5,
          "matches": 77214,
          "confidence": "alta",
          "name": "Paige",
          "slug": "paige",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp"
        },
        {
          "wr": 53,
          "delta": 2,
          "expected": 51.1,
          "matches": 63429,
          "confidence": "alta",
          "name": "Seven",
          "slug": "seven",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp"
        },
        {
          "wr": 53.6,
          "delta": 1.6,
          "expected": 52,
          "matches": 103930,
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
          "matches": 322520,
          "wins": 165484,
          "losses": 157036,
          "bans": 44992,
          "decided": 322520,
          "wr": 51.3,
          "adjWr": 51.3,
          "pickRate": 23.8,
          "banRate": 3.8,
          "presence": 27.6,
          "confidence": "alta"
        },
        "d30": {
          "matches": 1499859,
          "wins": 776708,
          "losses": 723151,
          "bans": 155537,
          "decided": 1499859,
          "wr": 51.8,
          "adjWr": 51.8,
          "pickRate": 21.7,
          "banRate": 2.7,
          "presence": 24.4,
          "confidence": "alta"
        },
        "d90": {
          "matches": 2953797,
          "wins": 1486888,
          "losses": 1466909,
          "bans": 240994,
          "decided": 2953797,
          "wr": 50.3,
          "adjWr": 50.3,
          "pickRate": 17.3,
          "banRate": 2.2,
          "presence": 19.5,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-09-20",
          "bucket": 1789862400,
          "matches": 68835,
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
          "matches": 95651,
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
          "matches": 103966,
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
          "matches": 122888,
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
          "matches": 170435,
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
          "matches": 232527,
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
          "matches": 323305,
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
          "matches": 297828,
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
          "matches": 268514,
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
          "matches": 336760,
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
          "matches": 451707,
          "wr": 52.7,
          "adjWr": 52.7,
          "pickRate": 26.6,
          "banRate": 3.8,
          "presence": 30.4,
          "partial": false
        },
        {
          "week": "2026-12-06",
          "bucket": 1796515200,
          "matches": 366654,
          "wr": 51.6,
          "adjWr": 51.6,
          "pickRate": 24.1,
          "banRate": 3.8,
          "presence": 27.9,
          "partial": false
        },
        {
          "week": "2026-12-13",
          "bucket": 1797120000,
          "matches": 62642,
          "wr": 51,
          "adjWr": 51,
          "pickRate": 23.9,
          "banRate": 3.6,
          "presence": 27.5,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": 6.2,
        "wrDelta": 0.1,
        "presence": 27.9,
        "previousPresence": 21.7,
        "wr": 51.6,
        "matches": 366654,
        "weeks": 12,
        "previousWeeks": 4
      },
      "counters": {
        "strong": [
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 56.4,
            "delta": 6.4,
            "matches": 117703,
            "confidence": "alta"
          },
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 55.6,
            "delta": 5.6,
            "matches": 60481,
            "confidence": "alta"
          },
          {
            "name": "Sinclair",
            "slug": "sinclair",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/magician_card.webp",
            "wr": 55.1,
            "delta": 5.1,
            "matches": 58484,
            "confidence": "alta"
          }
        ],
        "weak": [
          {
            "name": "Graves",
            "slug": "graves",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp",
            "wr": 43.4,
            "delta": -6.6,
            "matches": 208149,
            "confidence": "alta"
          },
          {
            "name": "Rat King",
            "slug": "rat-king",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp",
            "wr": 43.9,
            "delta": -6.1,
            "matches": 226398,
            "confidence": "alta"
          },
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 44.3,
            "delta": -5.7,
            "matches": 115805,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 57.4,
          "delta": 4.5,
          "expected": 52.9,
          "matches": 74795,
          "confidence": "alta",
          "name": "Seven",
          "slug": "seven",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp"
        },
        {
          "wr": 56.8,
          "delta": 3.5,
          "expected": 53.3,
          "matches": 104646,
          "confidence": "alta",
          "name": "Paige",
          "slug": "paige",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp"
        },
        {
          "wr": 56.6,
          "delta": 3.5,
          "expected": 53.1,
          "matches": 100052,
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
          "matches": 296833,
          "wins": 138355,
          "losses": 158478,
          "bans": 88697,
          "decided": 296833,
          "wr": 46.6,
          "adjWr": 46.6,
          "pickRate": 21.9,
          "banRate": 7.5,
          "presence": 29.4,
          "confidence": "alta"
        },
        "d30": {
          "matches": 1906699,
          "wins": 916378,
          "losses": 990321,
          "bans": 548357,
          "decided": 1906699,
          "wr": 48.1,
          "adjWr": 48.1,
          "pickRate": 27.6,
          "banRate": 9.4,
          "presence": 37,
          "confidence": "alta"
        },
        "d90": {
          "matches": 5353786,
          "wins": 2649164,
          "losses": 2704622,
          "bans": 884326,
          "decided": 5353786,
          "wr": 49.5,
          "adjWr": 49.5,
          "pickRate": 31.4,
          "banRate": 8.1,
          "presence": 39.5,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-09-20",
          "bucket": 1789862400,
          "matches": 124964,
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
          "matches": 195470,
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
          "matches": 298370,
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
          "matches": 387315,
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
          "matches": 513511,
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
          "matches": 606987,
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
          "matches": 622636,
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
          "matches": 643471,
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
          "matches": 587567,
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
          "matches": 517069,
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
          "matches": 392235,
          "wr": 46.3,
          "adjWr": 46.3,
          "pickRate": 23.1,
          "banRate": 9.2,
          "presence": 32.3,
          "partial": false
        },
        {
          "week": "2026-12-06",
          "bucket": 1796515200,
          "matches": 337440,
          "wr": 46.6,
          "adjWr": 46.6,
          "pickRate": 22.2,
          "banRate": 7.8,
          "presence": 30,
          "partial": false
        },
        {
          "week": "2026-12-13",
          "bucket": 1797120000,
          "matches": 56229,
          "wr": 46.5,
          "adjWr": 46.5,
          "pickRate": 21.5,
          "banRate": 7,
          "presence": 28.5,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": -10.8,
        "wrDelta": -2,
        "presence": 30,
        "previousPresence": 40.8,
        "wr": 46.6,
        "matches": 337440,
        "weeks": 12,
        "previousWeeks": 4
      },
      "counters": {
        "strong": [
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 55.3,
            "delta": 5.3,
            "matches": 139433,
            "confidence": "alta"
          },
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 55.2,
            "delta": 5.2,
            "matches": 120859,
            "confidence": "alta"
          },
          {
            "name": "Shiv",
            "slug": "shiv",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/shiv_card.webp",
            "wr": 54.8,
            "delta": 4.8,
            "matches": 281467,
            "confidence": "alta"
          }
        ],
        "weak": [
          {
            "name": "Graves",
            "slug": "graves",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp",
            "wr": 43.1,
            "delta": -6.9,
            "matches": 383431,
            "confidence": "alta"
          },
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 43.2,
            "delta": -6.8,
            "matches": 316052,
            "confidence": "alta"
          },
          {
            "name": "Rat King",
            "slug": "rat-king",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp",
            "wr": 44.7,
            "delta": -5.3,
            "matches": 395582,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 56.2,
          "delta": 3.3,
          "expected": 52.9,
          "matches": 149022,
          "confidence": "alta",
          "name": "Paige",
          "slug": "paige",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp"
        },
        {
          "wr": 56.2,
          "delta": 2.8,
          "expected": 53.4,
          "matches": 212326,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 55.3,
          "delta": 2.6,
          "expected": 52.7,
          "matches": 249589,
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
          "matches": 343027,
          "wins": 163870,
          "losses": 179157,
          "bans": 38217,
          "decided": 343027,
          "wr": 47.8,
          "adjWr": 47.8,
          "pickRate": 25.3,
          "banRate": 3.2,
          "presence": 28.5,
          "confidence": "alta"
        },
        "d30": {
          "matches": 1787450,
          "wins": 847704,
          "losses": 939746,
          "bans": 187023,
          "decided": 1787450,
          "wr": 47.4,
          "adjWr": 47.4,
          "pickRate": 25.9,
          "banRate": 3.2,
          "presence": 29.1,
          "confidence": "alta"
        },
        "d90": {
          "matches": 4540129,
          "wins": 2155162,
          "losses": 2384967,
          "bans": 410588,
          "decided": 4540129,
          "wr": 47.5,
          "adjWr": 47.5,
          "pickRate": 26.6,
          "banRate": 3.8,
          "presence": 30.4,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-09-20",
          "bucket": 1789862400,
          "matches": 111605,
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
          "matches": 176562,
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
          "matches": 240863,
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
          "matches": 326009,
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
          "matches": 403208,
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
          "matches": 485738,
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
          "matches": 494578,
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
          "matches": 473030,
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
          "matches": 433335,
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
          "matches": 431801,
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
          "matches": 452841,
          "wr": 47.5,
          "adjWr": 47.5,
          "pickRate": 26.6,
          "banRate": 3.2,
          "presence": 29.8,
          "partial": false
        },
        {
          "week": "2026-12-06",
          "bucket": 1796515200,
          "matches": 388122,
          "wr": 47.6,
          "adjWr": 47.6,
          "pickRate": 25.5,
          "banRate": 3.2,
          "presence": 28.7,
          "partial": false
        },
        {
          "week": "2026-12-13",
          "bucket": 1797120000,
          "matches": 64937,
          "wr": 47.8,
          "adjWr": 47.8,
          "pickRate": 24.8,
          "banRate": 3.2,
          "presence": 28,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": -0.7,
        "wrDelta": 0.3,
        "presence": 28.7,
        "previousPresence": 29.4,
        "wr": 47.6,
        "matches": 388122,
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
            "matches": 87813,
            "confidence": "alta"
          },
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 52.8,
            "delta": 2.8,
            "matches": 172445,
            "confidence": "alta"
          },
          {
            "name": "Sinclair",
            "slug": "sinclair",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/magician_card.webp",
            "wr": 52.2,
            "delta": 2.2,
            "matches": 91385,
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
            "matches": 332900,
            "confidence": "alta"
          },
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 40.4,
            "delta": -9.6,
            "matches": 202177,
            "confidence": "alta"
          },
          {
            "name": "Seven",
            "slug": "seven",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp",
            "wr": 41.6,
            "delta": -8.4,
            "matches": 252266,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 54.7,
          "delta": 3,
          "expected": 51.7,
          "matches": 111254,
          "confidence": "alta",
          "name": "Rat King",
          "slug": "rat-king",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp"
        },
        {
          "wr": 54.5,
          "delta": 2.1,
          "expected": 52.4,
          "matches": 184406,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 53.4,
          "delta": 1.9,
          "expected": 51.5,
          "matches": 173835,
          "confidence": "alta",
          "name": "Seven",
          "slug": "seven",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp"
        }
      ]
    }
  ]
};
