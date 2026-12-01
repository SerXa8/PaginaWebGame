// Generado automáticamente por updateDeadlock.js el 2026-11-17T21:22:56.013Z
// Fuente: https://deadlock-api.com (proyecto no oficial)
const deadlockMetaData = {
  "updatedAt": "2026-11-17T21:22:56.013Z",
  "source": "https://deadlock-api.com",
  "heroCount": 44,
  "coverage": {
    "matches": 11325494,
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
      "name": "Lady Geist",
      "slug": "lady-geist",
      "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/spectre_card.webp",
      "smallImage": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/spectre_sm.webp",
      "tier": "A",
      "presence": 40.5,
      "previousPresence": 26.5,
      "presenceDelta": 14,
      "wr": 55.9,
      "matches": 566176,
      "previousWeeks": 4
    },
    "topPick": {
      "name": "Haze",
      "slug": "haze",
      "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/haze_card.webp",
      "value": 44.1,
      "matches": 580850
    },
    "topBan": {
      "name": "Deadman Danny",
      "slug": "deadman-danny",
      "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/deadpack_card.webp",
      "value": 27.2,
      "matches": 310959
    },
    "topWr": {
      "name": "Graves",
      "slug": "graves",
      "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp",
      "value": 57.4,
      "matches": 2883567
    },
    "topRiser": {
      "name": "Lady Geist",
      "slug": "lady-geist",
      "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/spectre_card.webp",
      "value": 14,
      "matches": 566176
    },
    "topFaller": {
      "name": "Rat King",
      "slug": "rat-king",
      "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp",
      "value": -14.1,
      "matches": 629659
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
          "matches": 453602,
          "wins": 234787,
          "losses": 218815,
          "bans": 28965,
          "decided": 453602,
          "wr": 51.8,
          "adjWr": 51.8,
          "pickRate": 34.5,
          "banRate": 3.3,
          "presence": 37.8,
          "confidence": "alta"
        },
        "d30": {
          "matches": 2098916,
          "wins": 1092933,
          "losses": 1005983,
          "bans": 148516,
          "decided": 2098916,
          "wr": 52.1,
          "adjWr": 52.1,
          "pickRate": 32.1,
          "banRate": 3.5,
          "presence": 35.6,
          "confidence": "alta"
        },
        "d90": {
          "matches": 3551380,
          "wins": 1831605,
          "losses": 1719775,
          "bans": 172708,
          "decided": 3551380,
          "wr": 51.6,
          "adjWr": 51.6,
          "pickRate": 31.4,
          "banRate": 3.4,
          "presence": 34.8,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-08-23",
          "bucket": 1787443200,
          "matches": 139244,
          "wr": 51,
          "adjWr": 51,
          "pickRate": 35.8,
          "banRate": 1.7,
          "presence": 37.5,
          "partial": false
        },
        {
          "week": "2026-08-30",
          "bucket": 1788048000,
          "matches": 136424,
          "wr": 50.2,
          "adjWr": 50.2,
          "pickRate": 35.2,
          "banRate": 1.9,
          "presence": 37.1,
          "partial": false
        },
        {
          "week": "2026-09-06",
          "bucket": 1788652800,
          "matches": 126248,
          "wr": 50.5,
          "adjWr": 50.5,
          "pickRate": 33.1,
          "banRate": 1.9,
          "presence": 35,
          "partial": false
        },
        {
          "week": "2026-09-13",
          "bucket": 1789257600,
          "matches": 114485,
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
          "matches": 118752,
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
          "matches": 185303,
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
          "matches": 229531,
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
          "matches": 305208,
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
          "matches": 392688,
          "wr": 52,
          "adjWr": 52,
          "pickRate": 26.8,
          "banRate": 3.4,
          "presence": 30.2,
          "partial": false
        },
        {
          "week": "2026-10-25",
          "bucket": 1792886400,
          "matches": 497883,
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
          "matches": 575539,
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
          "matches": 524027,
          "wr": 51.9,
          "adjWr": 51.9,
          "pickRate": 34,
          "banRate": 3.4,
          "presence": 37.4,
          "partial": false
        },
        {
          "week": "2026-11-15",
          "bucket": 1794700800,
          "matches": 146807,
          "wr": 51.8,
          "adjWr": 51.8,
          "pickRate": 34.8,
          "banRate": 3.3,
          "presence": 38.1,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": 4.3,
        "wrDelta": 0.2,
        "presence": 37.4,
        "previousPresence": 33.2,
        "wr": 51.9,
        "matches": 524027,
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
            "matches": 78356,
            "confidence": "alta"
          },
          {
            "name": "Sinclair",
            "slug": "sinclair",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/magician_card.webp",
            "wr": 56.8,
            "delta": 6.8,
            "matches": 76593,
            "confidence": "alta"
          },
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 56.6,
            "delta": 6.6,
            "matches": 107948,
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
            "matches": 258855,
            "confidence": "alta"
          },
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 45.8,
            "delta": -4.2,
            "matches": 201990,
            "confidence": "alta"
          },
          {
            "name": "Seven",
            "slug": "seven",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp",
            "wr": 46,
            "delta": -4,
            "matches": 206634,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 59.4,
          "delta": 5.5,
          "expected": 53.9,
          "matches": 76158,
          "confidence": "alta",
          "name": "Rat King",
          "slug": "rat-king",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp"
        },
        {
          "wr": 58,
          "delta": 4.3,
          "expected": 53.8,
          "matches": 107871,
          "confidence": "alta",
          "name": "Paige",
          "slug": "paige",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp"
        },
        {
          "wr": 58.7,
          "delta": 4.3,
          "expected": 54.4,
          "matches": 126710,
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
          "matches": 384991,
          "wins": 193484,
          "losses": 191507,
          "bans": 106907,
          "decided": 384991,
          "wr": 50.3,
          "adjWr": 50.3,
          "pickRate": 29.3,
          "banRate": 12.3,
          "presence": 41.6,
          "confidence": "alta"
        },
        "d30": {
          "matches": 1849573,
          "wins": 913578,
          "losses": 935995,
          "bans": 478775,
          "decided": 1849573,
          "wr": 49.4,
          "adjWr": 49.4,
          "pickRate": 28.3,
          "banRate": 11.2,
          "presence": 39.5,
          "confidence": "alta"
        },
        "d90": {
          "matches": 3202414,
          "wins": 1587642,
          "losses": 1614772,
          "bans": 566662,
          "decided": 3202414,
          "wr": 49.6,
          "adjWr": 49.6,
          "pickRate": 28.3,
          "banRate": 11.1,
          "presence": 39.4,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-08-23",
          "bucket": 1787443200,
          "matches": 112688,
          "wr": 50,
          "adjWr": 50,
          "pickRate": 29,
          "banRate": 10.8,
          "presence": 39.8,
          "partial": false
        },
        {
          "week": "2026-08-30",
          "bucket": 1788048000,
          "matches": 110710,
          "wr": 50.3,
          "adjWr": 50.3,
          "pickRate": 28.6,
          "banRate": 10.8,
          "presence": 39.4,
          "partial": false
        },
        {
          "week": "2026-09-06",
          "bucket": 1788652800,
          "matches": 106060,
          "wr": 50.7,
          "adjWr": 50.7,
          "pickRate": 27.8,
          "banRate": 10.6,
          "presence": 38.4,
          "partial": false
        },
        {
          "week": "2026-09-13",
          "bucket": 1789257600,
          "matches": 97651,
          "wr": 50.9,
          "adjWr": 50.9,
          "pickRate": 27.8,
          "banRate": 11.4,
          "presence": 39.2,
          "partial": false
        },
        {
          "week": "2026-09-20",
          "bucket": 1789862400,
          "matches": 98736,
          "wr": 50.6,
          "adjWr": 50.6,
          "pickRate": 27.2,
          "banRate": 10.8,
          "presence": 38,
          "partial": false
        },
        {
          "week": "2026-09-27",
          "bucket": 1790467200,
          "matches": 168065,
          "wr": 50.2,
          "adjWr": 50.2,
          "pickRate": 29.1,
          "banRate": 10,
          "presence": 39.1,
          "partial": false
        },
        {
          "week": "2026-10-04",
          "bucket": 1791072000,
          "matches": 244773,
          "wr": 49,
          "adjWr": 49,
          "pickRate": 28.4,
          "banRate": 10.4,
          "presence": 38.8,
          "partial": false
        },
        {
          "week": "2026-10-11",
          "bucket": 1791676800,
          "matches": 322011,
          "wr": 49.3,
          "adjWr": 49.3,
          "pickRate": 28,
          "banRate": 10.7,
          "presence": 38.7,
          "partial": false
        },
        {
          "week": "2026-10-18",
          "bucket": 1792281600,
          "matches": 402747,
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
          "matches": 478689,
          "wr": 48.8,
          "adjWr": 48.8,
          "pickRate": 29.8,
          "banRate": 11.8,
          "presence": 41.6,
          "partial": false
        },
        {
          "week": "2026-11-01",
          "bucket": 1793491200,
          "matches": 434758,
          "wr": 49,
          "adjWr": 49,
          "pickRate": 26.2,
          "banRate": 9.8,
          "presence": 36,
          "partial": false
        },
        {
          "week": "2026-11-08",
          "bucket": 1794096000,
          "matches": 451349,
          "wr": 50.1,
          "adjWr": 50.1,
          "pickRate": 29.3,
          "banRate": 11.8,
          "presence": 41.1,
          "partial": false
        },
        {
          "week": "2026-11-15",
          "bucket": 1794700800,
          "matches": 122893,
          "wr": 50.4,
          "adjWr": 50.4,
          "pickRate": 29.1,
          "banRate": 12.8,
          "presence": 41.9,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": 2.3,
        "wrDelta": 1,
        "presence": 41.1,
        "previousPresence": 38.8,
        "wr": 50.1,
        "matches": 451349,
        "weeks": 12,
        "previousWeeks": 4
      },
      "counters": {
        "strong": [
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 55.6,
            "delta": 5.6,
            "matches": 69390,
            "confidence": "alta"
          },
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 54.5,
            "delta": 4.5,
            "matches": 114805,
            "confidence": "alta"
          },
          {
            "name": "Mina",
            "slug": "mina",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/vampirebat_card.webp",
            "wr": 54.3,
            "delta": 4.3,
            "matches": 236628,
            "confidence": "alta"
          }
        ],
        "weak": [
          {
            "name": "Graves",
            "slug": "graves",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp",
            "wr": 41.4,
            "delta": -8.6,
            "matches": 252691,
            "confidence": "alta"
          },
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 43,
            "delta": -7,
            "matches": 157211,
            "confidence": "alta"
          },
          {
            "name": "Rat King",
            "slug": "rat-king",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp",
            "wr": 43.8,
            "delta": -6.2,
            "matches": 247912,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 57.7,
          "delta": 4.3,
          "expected": 53.4,
          "matches": 123317,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 56.2,
          "delta": 3.5,
          "expected": 52.8,
          "matches": 110379,
          "confidence": "alta",
          "name": "Paige",
          "slug": "paige",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp"
        },
        {
          "wr": 56.4,
          "delta": 3.5,
          "expected": 52.9,
          "matches": 107813,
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
          "matches": 178028,
          "wins": 99335,
          "losses": 78693,
          "bans": 64982,
          "decided": 178028,
          "wr": 55.8,
          "adjWr": 55.8,
          "pickRate": 13.5,
          "banRate": 7.5,
          "presence": 21,
          "confidence": "alta"
        },
        "d30": {
          "matches": 893618,
          "wins": 487017,
          "losses": 406601,
          "bans": 151159,
          "decided": 893618,
          "wr": 54.5,
          "adjWr": 54.5,
          "pickRate": 13.7,
          "banRate": 3.5,
          "presence": 17.2,
          "confidence": "alta"
        },
        "d90": {
          "matches": 1716174,
          "wins": 921024,
          "losses": 795150,
          "bans": 151159,
          "decided": 1716174,
          "wr": 53.7,
          "adjWr": 53.7,
          "pickRate": 15.2,
          "banRate": 3,
          "presence": 18.2,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-10-04",
          "bucket": 1791072000,
          "matches": 398481,
          "wr": 49.9,
          "adjWr": 49.9,
          "pickRate": 46.2,
          "banRate": 0,
          "presence": 46.2,
          "partial": false
        },
        {
          "week": "2026-10-11",
          "bucket": 1791676800,
          "matches": 393828,
          "wr": 55.7,
          "adjWr": 55.7,
          "pickRate": 34.2,
          "banRate": 0,
          "presence": 34.2,
          "partial": false
        },
        {
          "week": "2026-10-18",
          "bucket": 1792281600,
          "matches": 228522,
          "wr": 53.2,
          "adjWr": 53.2,
          "pickRate": 15.6,
          "banRate": 0,
          "presence": 15.6,
          "partial": false
        },
        {
          "week": "2026-10-25",
          "bucket": 1792886400,
          "matches": 226538,
          "wr": 53.9,
          "adjWr": 53.9,
          "pickRate": 14.1,
          "banRate": 0.4,
          "presence": 14.5,
          "partial": false
        },
        {
          "week": "2026-11-01",
          "bucket": 1793491200,
          "matches": 210391,
          "wr": 54.8,
          "adjWr": 54.8,
          "pickRate": 12.7,
          "banRate": 4.2,
          "presence": 16.9,
          "partial": false
        },
        {
          "week": "2026-11-08",
          "bucket": 1794096000,
          "matches": 201727,
          "wr": 55.4,
          "adjWr": 55.4,
          "pickRate": 13.1,
          "banRate": 6.6,
          "presence": 19.7,
          "partial": false
        },
        {
          "week": "2026-11-15",
          "bucket": 1794700800,
          "matches": 56687,
          "wr": 56.4,
          "adjWr": 56.4,
          "pickRate": 13.4,
          "banRate": 8.2,
          "presence": 21.6,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": -0.6,
        "wrDelta": 1,
        "presence": 19.7,
        "previousPresence": 20.3,
        "wr": 55.4,
        "matches": 201727,
        "weeks": 6,
        "previousWeeks": 4
      },
      "counters": {
        "strong": [
          {
            "name": "Solomon",
            "slug": "solomon",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/chessmaster_card.webp",
            "wr": 60.1,
            "delta": 10.1,
            "matches": 88597,
            "confidence": "alta"
          },
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 59.4,
            "delta": 9.4,
            "matches": 38016,
            "confidence": "alta"
          },
          {
            "name": "Sinclair",
            "slug": "sinclair",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/magician_card.webp",
            "wr": 59.2,
            "delta": 9.2,
            "matches": 29225,
            "confidence": "alta"
          }
        ],
        "weak": [
          {
            "name": "Rat King",
            "slug": "rat-king",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp",
            "wr": 45.8,
            "delta": -4.2,
            "matches": 193980,
            "confidence": "alta"
          },
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 47.4,
            "delta": -2.6,
            "matches": 94404,
            "confidence": "alta"
          },
          {
            "name": "Seven",
            "slug": "seven",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp",
            "wr": 47.6,
            "delta": -2.4,
            "matches": 98062,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 60.5,
          "delta": 5.7,
          "expected": 54.8,
          "matches": 47286,
          "confidence": "alta",
          "name": "Paige",
          "slug": "paige",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp"
        },
        {
          "wr": 61.1,
          "delta": 5.6,
          "expected": 55.5,
          "matches": 67746,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 59.6,
          "delta": 5.5,
          "expected": 54.1,
          "matches": 16606,
          "confidence": "alta",
          "name": "Kelvin",
          "slug": "kelvin",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/kelvin_card.webp"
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
          "matches": 526054,
          "wins": 254253,
          "losses": 271801,
          "bans": 95824,
          "decided": 526054,
          "wr": 48.3,
          "adjWr": 48.3,
          "pickRate": 40,
          "banRate": 11,
          "presence": 51,
          "confidence": "alta"
        },
        "d30": {
          "matches": 2504577,
          "wins": 1212685,
          "losses": 1291892,
          "bans": 492644,
          "decided": 2504577,
          "wr": 48.4,
          "adjWr": 48.4,
          "pickRate": 38.3,
          "banRate": 11.5,
          "presence": 49.8,
          "confidence": "alta"
        },
        "d90": {
          "matches": 4507410,
          "wins": 2163020,
          "losses": 2344390,
          "bans": 594494,
          "decided": 4507410,
          "wr": 48,
          "adjWr": 48,
          "pickRate": 39.8,
          "banRate": 11.6,
          "presence": 51.4,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-08-23",
          "bucket": 1787443200,
          "matches": 190113,
          "wr": 47,
          "adjWr": 47,
          "pickRate": 48.9,
          "banRate": 13,
          "presence": 61.9,
          "partial": false
        },
        {
          "week": "2026-08-30",
          "bucket": 1788048000,
          "matches": 187818,
          "wr": 47,
          "adjWr": 47,
          "pickRate": 48.4,
          "banRate": 13,
          "presence": 61.4,
          "partial": false
        },
        {
          "week": "2026-09-06",
          "bucket": 1788652800,
          "matches": 185784,
          "wr": 47.2,
          "adjWr": 47.2,
          "pickRate": 48.7,
          "banRate": 12.3,
          "presence": 61,
          "partial": false
        },
        {
          "week": "2026-09-13",
          "bucket": 1789257600,
          "matches": 168658,
          "wr": 47.1,
          "adjWr": 47.1,
          "pickRate": 48,
          "banRate": 12.4,
          "presence": 60.4,
          "partial": false
        },
        {
          "week": "2026-09-20",
          "bucket": 1789862400,
          "matches": 171865,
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
          "matches": 248866,
          "wr": 47.5,
          "adjWr": 47.5,
          "pickRate": 43.2,
          "banRate": 12.5,
          "presence": 55.7,
          "partial": false
        },
        {
          "week": "2026-10-04",
          "bucket": 1791072000,
          "matches": 320079,
          "wr": 47.6,
          "adjWr": 47.6,
          "pickRate": 37.1,
          "banRate": 12.4,
          "presence": 49.5,
          "partial": false
        },
        {
          "week": "2026-10-11",
          "bucket": 1791676800,
          "matches": 396965,
          "wr": 48.3,
          "adjWr": 48.3,
          "pickRate": 34.5,
          "banRate": 12.2,
          "presence": 46.7,
          "partial": false
        },
        {
          "week": "2026-10-18",
          "bucket": 1792281600,
          "matches": 503141,
          "wr": 48.5,
          "adjWr": 48.5,
          "pickRate": 34.3,
          "banRate": 12.5,
          "presence": 46.8,
          "partial": false
        },
        {
          "week": "2026-10-25",
          "bucket": 1792886400,
          "matches": 595317,
          "wr": 48.3,
          "adjWr": 48.3,
          "pickRate": 37,
          "banRate": 12.5,
          "presence": 49.5,
          "partial": false
        },
        {
          "week": "2026-11-01",
          "bucket": 1793491200,
          "matches": 671012,
          "wr": 48.5,
          "adjWr": 48.5,
          "pickRate": 40.5,
          "banRate": 10.7,
          "presence": 51.2,
          "partial": false
        },
        {
          "week": "2026-11-08",
          "bucket": 1794096000,
          "matches": 615191,
          "wr": 48.4,
          "adjWr": 48.4,
          "pickRate": 40,
          "banRate": 11.1,
          "presence": 51.1,
          "partial": false
        },
        {
          "week": "2026-11-15",
          "bucket": 1794700800,
          "matches": 169587,
          "wr": 48.2,
          "adjWr": 48.2,
          "pickRate": 40.2,
          "banRate": 10.9,
          "presence": 51.1,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": 2.6,
        "wrDelta": 0,
        "presence": 51.1,
        "previousPresence": 48.6,
        "wr": 48.4,
        "matches": 615191,
        "weeks": 12,
        "previousWeeks": 4
      },
      "counters": {
        "strong": [
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 53.1,
            "delta": 3.1,
            "matches": 90281,
            "confidence": "alta"
          },
          {
            "name": "Mina",
            "slug": "mina",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/vampirebat_card.webp",
            "wr": 52.6,
            "delta": 2.6,
            "matches": 330771,
            "confidence": "alta"
          },
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 52.4,
            "delta": 2.4,
            "matches": 164056,
            "confidence": "alta"
          }
        ],
        "weak": [
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 41.7,
            "delta": -8.3,
            "matches": 214880,
            "confidence": "alta"
          },
          {
            "name": "Graves",
            "slug": "graves",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp",
            "wr": 41.9,
            "delta": -8.1,
            "matches": 352698,
            "confidence": "alta"
          },
          {
            "name": "Rat King",
            "slug": "rat-king",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp",
            "wr": 42.2,
            "delta": -7.8,
            "matches": 317063,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 56.3,
          "delta": 3.7,
          "expected": 52.6,
          "matches": 145469,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 53.2,
          "delta": 1.7,
          "expected": 51.6,
          "matches": 152871,
          "confidence": "alta",
          "name": "Seven",
          "slug": "seven",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp"
        },
        {
          "wr": 53.6,
          "delta": 1.6,
          "expected": 52.1,
          "matches": 156490,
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
          "matches": 506381,
          "wins": 247138,
          "losses": 259243,
          "bans": 22533,
          "decided": 506381,
          "wr": 48.8,
          "adjWr": 48.8,
          "pickRate": 38.5,
          "banRate": 2.6,
          "presence": 41.1,
          "confidence": "alta"
        },
        "d30": {
          "matches": 2276872,
          "wins": 1109935,
          "losses": 1166937,
          "bans": 112964,
          "decided": 2276872,
          "wr": 48.7,
          "adjWr": 48.7,
          "pickRate": 34.8,
          "banRate": 2.6,
          "presence": 37.4,
          "confidence": "alta"
        },
        "d90": {
          "matches": 3847667,
          "wins": 1855874,
          "losses": 1991793,
          "bans": 133567,
          "decided": 3847667,
          "wr": 48.2,
          "adjWr": 48.2,
          "pickRate": 34,
          "banRate": 2.6,
          "presence": 36.6,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-08-23",
          "bucket": 1787443200,
          "matches": 140869,
          "wr": 48,
          "adjWr": 48,
          "pickRate": 36.2,
          "banRate": 3.2,
          "presence": 39.4,
          "partial": false
        },
        {
          "week": "2026-08-30",
          "bucket": 1788048000,
          "matches": 138875,
          "wr": 47.7,
          "adjWr": 47.7,
          "pickRate": 35.8,
          "banRate": 2.9,
          "presence": 38.7,
          "partial": false
        },
        {
          "week": "2026-09-06",
          "bucket": 1788652800,
          "matches": 133968,
          "wr": 47.7,
          "adjWr": 47.7,
          "pickRate": 35.1,
          "banRate": 2.4,
          "presence": 37.5,
          "partial": false
        },
        {
          "week": "2026-09-13",
          "bucket": 1789257600,
          "matches": 120506,
          "wr": 48.6,
          "adjWr": 48.6,
          "pickRate": 34.3,
          "banRate": 2.2,
          "presence": 36.5,
          "partial": false
        },
        {
          "week": "2026-09-20",
          "bucket": 1789862400,
          "matches": 126602,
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
          "matches": 200083,
          "wr": 47.9,
          "adjWr": 47.9,
          "pickRate": 34.7,
          "banRate": 2,
          "presence": 36.7,
          "partial": false
        },
        {
          "week": "2026-10-04",
          "bucket": 1791072000,
          "matches": 256305,
          "wr": 46.1,
          "adjWr": 46.1,
          "pickRate": 29.7,
          "banRate": 2.3,
          "presence": 32,
          "partial": false
        },
        {
          "week": "2026-10-11",
          "bucket": 1791676800,
          "matches": 347585,
          "wr": 46.9,
          "adjWr": 46.9,
          "pickRate": 30.2,
          "banRate": 2.5,
          "presence": 32.7,
          "partial": false
        },
        {
          "week": "2026-10-18",
          "bucket": 1792281600,
          "matches": 435885,
          "wr": 48.1,
          "adjWr": 48.1,
          "pickRate": 29.7,
          "banRate": 2.6,
          "presence": 32.3,
          "partial": false
        },
        {
          "week": "2026-10-25",
          "bucket": 1792886400,
          "matches": 530699,
          "wr": 48.6,
          "adjWr": 48.6,
          "pickRate": 33,
          "banRate": 2.8,
          "presence": 35.8,
          "partial": false
        },
        {
          "week": "2026-11-01",
          "bucket": 1793491200,
          "matches": 607966,
          "wr": 49.1,
          "adjWr": 49.1,
          "pickRate": 36.7,
          "banRate": 2.6,
          "presence": 39.3,
          "partial": false
        },
        {
          "week": "2026-11-08",
          "bucket": 1794096000,
          "matches": 583160,
          "wr": 48.8,
          "adjWr": 48.8,
          "pickRate": 37.9,
          "banRate": 2.6,
          "presence": 40.5,
          "partial": false
        },
        {
          "week": "2026-11-15",
          "bucket": 1794700800,
          "matches": 161966,
          "wr": 48.9,
          "adjWr": 48.9,
          "pickRate": 38.4,
          "banRate": 2.6,
          "presence": 41,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": 5.5,
        "wrDelta": 0.6,
        "presence": 40.5,
        "previousPresence": 35,
        "wr": 48.8,
        "matches": 583160,
        "weeks": 12,
        "previousWeeks": 4
      },
      "counters": {
        "strong": [
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 54.5,
            "delta": 4.5,
            "matches": 84215,
            "confidence": "alta"
          },
          {
            "name": "Sinclair",
            "slug": "sinclair",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/magician_card.webp",
            "wr": 54.3,
            "delta": 4.3,
            "matches": 83336,
            "confidence": "alta"
          },
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 53.1,
            "delta": 3.1,
            "matches": 94591,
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
            "matches": 293168,
            "confidence": "alta"
          },
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 42.2,
            "delta": -7.8,
            "matches": 246820,
            "confidence": "alta"
          },
          {
            "name": "Seven",
            "slug": "seven",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp",
            "wr": 42.8,
            "delta": -7.2,
            "matches": 263787,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 55.7,
          "delta": 3.5,
          "expected": 52.2,
          "matches": 99583,
          "confidence": "alta",
          "name": "Rat King",
          "slug": "rat-king",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp"
        },
        {
          "wr": 55.3,
          "delta": 3.3,
          "expected": 52.1,
          "matches": 125499,
          "confidence": "alta",
          "name": "Paige",
          "slug": "paige",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp"
        },
        {
          "wr": 54.6,
          "delta": 2.9,
          "expected": 51.7,
          "matches": 118831,
          "confidence": "alta",
          "name": "Seven",
          "slug": "seven",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp"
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
          "matches": 214156,
          "wins": 103174,
          "losses": 110982,
          "bans": 17190,
          "decided": 214156,
          "wr": 48.2,
          "adjWr": 48.2,
          "pickRate": 16.3,
          "banRate": 2,
          "presence": 18.3,
          "confidence": "alta"
        },
        "d30": {
          "matches": 1004994,
          "wins": 484318,
          "losses": 520676,
          "bans": 101617,
          "decided": 1004994,
          "wr": 48.2,
          "adjWr": 48.2,
          "pickRate": 15.4,
          "banRate": 2.4,
          "presence": 17.8,
          "confidence": "alta"
        },
        "d90": {
          "matches": 2024371,
          "wins": 992827,
          "losses": 1031544,
          "bans": 132594,
          "decided": 2024371,
          "wr": 49,
          "adjWr": 49,
          "pickRate": 17.9,
          "banRate": 2.6,
          "presence": 20.5,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-08-23",
          "bucket": 1787443200,
          "matches": 108070,
          "wr": 51.1,
          "adjWr": 51.1,
          "pickRate": 27.8,
          "banRate": 5.7,
          "presence": 33.5,
          "partial": false
        },
        {
          "week": "2026-08-30",
          "bucket": 1788048000,
          "matches": 106326,
          "wr": 51,
          "adjWr": 51,
          "pickRate": 27.4,
          "banRate": 5.6,
          "presence": 33,
          "partial": false
        },
        {
          "week": "2026-09-06",
          "bucket": 1788652800,
          "matches": 100870,
          "wr": 50.7,
          "adjWr": 50.7,
          "pickRate": 26.5,
          "banRate": 5.7,
          "presence": 32.2,
          "partial": false
        },
        {
          "week": "2026-09-13",
          "bucket": 1789257600,
          "matches": 93318,
          "wr": 51.2,
          "adjWr": 51.2,
          "pickRate": 26.6,
          "banRate": 5.6,
          "presence": 32.2,
          "partial": false
        },
        {
          "week": "2026-09-20",
          "bucket": 1789862400,
          "matches": 96437,
          "wr": 51.8,
          "adjWr": 51.8,
          "pickRate": 26.6,
          "banRate": 5.5,
          "presence": 32.1,
          "partial": false
        },
        {
          "week": "2026-09-27",
          "bucket": 1790467200,
          "matches": 133128,
          "wr": 49.6,
          "adjWr": 49.6,
          "pickRate": 23.1,
          "banRate": 4.5,
          "presence": 27.6,
          "partial": false
        },
        {
          "week": "2026-10-04",
          "bucket": 1791072000,
          "matches": 149288,
          "wr": 47.5,
          "adjWr": 47.5,
          "pickRate": 17.3,
          "banRate": 3.9,
          "presence": 21.2,
          "partial": false
        },
        {
          "week": "2026-10-11",
          "bucket": 1791676800,
          "matches": 167941,
          "wr": 48.2,
          "adjWr": 48.2,
          "pickRate": 14.6,
          "banRate": 3.5,
          "presence": 18.1,
          "partial": false
        },
        {
          "week": "2026-10-18",
          "bucket": 1792281600,
          "matches": 195680,
          "wr": 47.9,
          "adjWr": 47.9,
          "pickRate": 13.3,
          "banRate": 3.1,
          "presence": 16.4,
          "partial": false
        },
        {
          "week": "2026-10-25",
          "bucket": 1792886400,
          "matches": 235093,
          "wr": 47.9,
          "adjWr": 47.9,
          "pickRate": 14.6,
          "banRate": 2.7,
          "presence": 17.3,
          "partial": false
        },
        {
          "week": "2026-11-01",
          "bucket": 1793491200,
          "matches": 273640,
          "wr": 48.6,
          "adjWr": 48.6,
          "pickRate": 16.5,
          "banRate": 2.1,
          "presence": 18.6,
          "partial": false
        },
        {
          "week": "2026-11-08",
          "bucket": 1794096000,
          "matches": 252163,
          "wr": 48.3,
          "adjWr": 48.3,
          "pickRate": 16.4,
          "banRate": 2,
          "presence": 18.4,
          "partial": false
        },
        {
          "week": "2026-11-15",
          "bucket": 1794700800,
          "matches": 67838,
          "wr": 48.1,
          "adjWr": 48.1,
          "pickRate": 16.1,
          "banRate": 1.9,
          "presence": 18,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": 0.8,
        "wrDelta": 0.1,
        "presence": 18.4,
        "previousPresence": 17.6,
        "wr": 48.3,
        "matches": 252163,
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
            "matches": 46006,
            "confidence": "alta"
          },
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 54.2,
            "delta": 4.2,
            "matches": 61324,
            "confidence": "alta"
          },
          {
            "name": "Sinclair",
            "slug": "sinclair",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/magician_card.webp",
            "wr": 54,
            "delta": 4,
            "matches": 47271,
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
            "matches": 145554,
            "confidence": "alta"
          },
          {
            "name": "Rat King",
            "slug": "rat-king",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp",
            "wr": 43.3,
            "delta": -6.7,
            "matches": 146164,
            "confidence": "alta"
          },
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 43.6,
            "delta": -6.4,
            "matches": 103567,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 55.3,
          "delta": 2.8,
          "expected": 52.6,
          "matches": 46370,
          "confidence": "alta",
          "name": "Rat King",
          "slug": "rat-king",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp"
        },
        {
          "wr": 55.8,
          "delta": 2.7,
          "expected": 53.1,
          "matches": 63264,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 54.4,
          "delta": 2.4,
          "expected": 52.1,
          "matches": 75012,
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
          "matches": 386032,
          "wins": 183505,
          "losses": 202527,
          "bans": 37388,
          "decided": 386032,
          "wr": 47.5,
          "adjWr": 47.5,
          "pickRate": 29.3,
          "banRate": 4.3,
          "presence": 33.6,
          "confidence": "alta"
        },
        "d30": {
          "matches": 2103234,
          "wins": 1008677,
          "losses": 1094557,
          "bans": 254866,
          "decided": 2103234,
          "wr": 48,
          "adjWr": 48,
          "pickRate": 32.2,
          "banRate": 6,
          "presence": 38.2,
          "confidence": "alta"
        },
        "d90": {
          "matches": 3766886,
          "wins": 1841202,
          "losses": 1925684,
          "bans": 336383,
          "decided": 3766886,
          "wr": 48.9,
          "adjWr": 48.9,
          "pickRate": 33.3,
          "banRate": 6.6,
          "presence": 39.9,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-08-23",
          "bucket": 1787443200,
          "matches": 156642,
          "wr": 52,
          "adjWr": 52,
          "pickRate": 40.3,
          "banRate": 22.9,
          "presence": 63.2,
          "partial": false
        },
        {
          "week": "2026-08-30",
          "bucket": 1788048000,
          "matches": 151342,
          "wr": 51.9,
          "adjWr": 51.9,
          "pickRate": 39,
          "banRate": 25.8,
          "presence": 64.8,
          "partial": false
        },
        {
          "week": "2026-09-06",
          "bucket": 1788652800,
          "matches": 141859,
          "wr": 51.8,
          "adjWr": 51.8,
          "pickRate": 37.2,
          "banRate": 26.4,
          "presence": 63.6,
          "partial": false
        },
        {
          "week": "2026-09-13",
          "bucket": 1789257600,
          "matches": 115186,
          "wr": 50.6,
          "adjWr": 50.6,
          "pickRate": 32.8,
          "banRate": 22.6,
          "presence": 55.4,
          "partial": false
        },
        {
          "week": "2026-09-20",
          "bucket": 1789862400,
          "matches": 105167,
          "wr": 49.5,
          "adjWr": 49.5,
          "pickRate": 29,
          "banRate": 18.1,
          "presence": 47.1,
          "partial": false
        },
        {
          "week": "2026-09-27",
          "bucket": 1790467200,
          "matches": 187656,
          "wr": 48.9,
          "adjWr": 48.9,
          "pickRate": 32.5,
          "banRate": 12.1,
          "presence": 44.6,
          "partial": false
        },
        {
          "week": "2026-10-04",
          "bucket": 1791072000,
          "matches": 283675,
          "wr": 48.7,
          "adjWr": 48.7,
          "pickRate": 32.9,
          "banRate": 9.9,
          "presence": 42.8,
          "partial": false
        },
        {
          "week": "2026-10-11",
          "bucket": 1791676800,
          "matches": 389458,
          "wr": 48.9,
          "adjWr": 48.9,
          "pickRate": 33.8,
          "banRate": 8.2,
          "presence": 42,
          "partial": false
        },
        {
          "week": "2026-10-18",
          "bucket": 1792281600,
          "matches": 492724,
          "wr": 48.5,
          "adjWr": 48.5,
          "pickRate": 33.6,
          "banRate": 7.7,
          "presence": 41.3,
          "partial": false
        },
        {
          "week": "2026-10-25",
          "bucket": 1792886400,
          "matches": 560696,
          "wr": 48.1,
          "adjWr": 48.1,
          "pickRate": 34.9,
          "banRate": 7.3,
          "presence": 42.2,
          "partial": false
        },
        {
          "week": "2026-11-01",
          "bucket": 1793491200,
          "matches": 525574,
          "wr": 47.9,
          "adjWr": 47.9,
          "pickRate": 31.7,
          "banRate": 5.4,
          "presence": 37.1,
          "partial": false
        },
        {
          "week": "2026-11-08",
          "bucket": 1794096000,
          "matches": 452629,
          "wr": 47.5,
          "adjWr": 47.5,
          "pickRate": 29.4,
          "banRate": 4.6,
          "presence": 34,
          "partial": false
        },
        {
          "week": "2026-11-15",
          "bucket": 1794700800,
          "matches": 123652,
          "wr": 47.5,
          "adjWr": 47.5,
          "pickRate": 29.3,
          "banRate": 4.1,
          "presence": 33.4,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": -6.6,
        "wrDelta": -0.9,
        "presence": 34,
        "previousPresence": 40.7,
        "wr": 47.5,
        "matches": 452629,
        "weeks": 12,
        "previousWeeks": 4
      },
      "counters": {
        "strong": [
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 54.9,
            "delta": 4.9,
            "matches": 134454,
            "confidence": "alta"
          },
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 54.6,
            "delta": 4.6,
            "matches": 82420,
            "confidence": "alta"
          },
          {
            "name": "Mina",
            "slug": "mina",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/vampirebat_card.webp",
            "wr": 53.8,
            "delta": 3.8,
            "matches": 308585,
            "confidence": "alta"
          }
        ],
        "weak": [
          {
            "name": "Rat King",
            "slug": "rat-king",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp",
            "wr": 42,
            "delta": -8,
            "matches": 278134,
            "confidence": "alta"
          },
          {
            "name": "Graves",
            "slug": "graves",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp",
            "wr": 42.4,
            "delta": -7.6,
            "matches": 310677,
            "confidence": "alta"
          },
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 42.6,
            "delta": -7.4,
            "matches": 192858,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 56.5,
          "delta": 3.5,
          "expected": 53.1,
          "matches": 153583,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 54.4,
          "delta": 1.9,
          "expected": 52.5,
          "matches": 144144,
          "confidence": "alta",
          "name": "Rat King",
          "slug": "rat-king",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp"
        },
        {
          "wr": 53.4,
          "delta": 1.7,
          "expected": 51.7,
          "matches": 50331,
          "confidence": "alta",
          "name": "Kelvin",
          "slug": "kelvin",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/kelvin_card.webp"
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
          "matches": 310959,
          "wins": 165737,
          "losses": 145222,
          "bans": 236697,
          "decided": 310959,
          "wr": 53.3,
          "adjWr": 53.3,
          "pickRate": 23.6,
          "banRate": 27.2,
          "presence": 50.8,
          "confidence": "alta"
        },
        "d30": {
          "matches": 2287673,
          "wins": 1199581,
          "losses": 1088092,
          "bans": 675360,
          "decided": 2287673,
          "wr": 52.4,
          "adjWr": 52.4,
          "pickRate": 35,
          "banRate": 15.8,
          "presence": 50.8,
          "confidence": "alta"
        },
        "d90": {
          "matches": 2963899,
          "wins": 1506980,
          "losses": 1456919,
          "bans": 675360,
          "decided": 2963899,
          "wr": 50.8,
          "adjWr": 50.8,
          "pickRate": 26.2,
          "banRate": 13.2,
          "presence": 39.4,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-10-11",
          "bucket": 1791676800,
          "matches": 563701,
          "wr": 44.8,
          "adjWr": 44.8,
          "pickRate": 49,
          "banRate": 0,
          "presence": 49,
          "partial": false
        },
        {
          "week": "2026-10-18",
          "bucket": 1792281600,
          "matches": 796426,
          "wr": 50.2,
          "adjWr": 50.2,
          "pickRate": 54.3,
          "banRate": 0,
          "presence": 54.3,
          "partial": false
        },
        {
          "week": "2026-10-25",
          "bucket": 1792886400,
          "matches": 651249,
          "wr": 52.5,
          "adjWr": 52.5,
          "pickRate": 40.5,
          "banRate": 2.7,
          "presence": 43.2,
          "partial": false
        },
        {
          "week": "2026-11-01",
          "bucket": 1793491200,
          "matches": 475183,
          "wr": 54.4,
          "adjWr": 54.4,
          "pickRate": 28.7,
          "banRate": 22.7,
          "presence": 51.4,
          "partial": false
        },
        {
          "week": "2026-11-08",
          "bucket": 1794096000,
          "matches": 380376,
          "wr": 53.3,
          "adjWr": 53.3,
          "pickRate": 24.7,
          "banRate": 26.9,
          "presence": 51.6,
          "partial": false
        },
        {
          "week": "2026-11-15",
          "bucket": 1794700800,
          "matches": 96964,
          "wr": 53.2,
          "adjWr": 53.1,
          "pickRate": 23,
          "banRate": 27.1,
          "presence": 50.1,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": 2.1,
        "wrDelta": 2.8,
        "presence": 51.6,
        "previousPresence": 49.5,
        "wr": 53.3,
        "matches": 380376,
        "weeks": 5,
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
            "matches": 57410,
            "confidence": "alta"
          },
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 56.5,
            "delta": 6.5,
            "matches": 94951,
            "confidence": "alta"
          },
          {
            "name": "Shiv",
            "slug": "shiv",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/shiv_card.webp",
            "wr": 56.3,
            "delta": 6.3,
            "matches": 141242,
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
            "matches": 216277,
            "confidence": "alta"
          },
          {
            "name": "Kelvin",
            "slug": "kelvin",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/kelvin_card.webp",
            "wr": 44.4,
            "delta": -5.6,
            "matches": 67712,
            "confidence": "alta"
          },
          {
            "name": "Rat King",
            "slug": "rat-king",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp",
            "wr": 44.5,
            "delta": -5.5,
            "matches": 310456,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 59,
          "delta": 5,
          "expected": 54,
          "matches": 104701,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 56.3,
          "delta": 3.6,
          "expected": 52.7,
          "matches": 86605,
          "confidence": "alta",
          "name": "Victor",
          "slug": "victor",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/frank_card.webp"
        },
        {
          "wr": 55.7,
          "delta": 3.1,
          "expected": 52.7,
          "matches": 40333,
          "confidence": "alta",
          "name": "Kelvin",
          "slug": "kelvin",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/kelvin_card.webp"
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
          "matches": 556271,
          "wins": 277298,
          "losses": 278973,
          "bans": 55778,
          "decided": 556271,
          "wr": 49.8,
          "adjWr": 49.8,
          "pickRate": 42.3,
          "banRate": 6.4,
          "presence": 48.7,
          "confidence": "alta"
        },
        "d30": {
          "matches": 2645451,
          "wins": 1334793,
          "losses": 1310658,
          "bans": 269541,
          "decided": 2645451,
          "wr": 50.5,
          "adjWr": 50.5,
          "pickRate": 40.5,
          "banRate": 6.3,
          "presence": 46.8,
          "confidence": "alta"
        },
        "d90": {
          "matches": 4629945,
          "wins": 2333833,
          "losses": 2296112,
          "bans": 316685,
          "decided": 4629945,
          "wr": 50.4,
          "adjWr": 50.4,
          "pickRate": 40.9,
          "banRate": 6.2,
          "presence": 47.1,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-08-23",
          "bucket": 1787443200,
          "matches": 179577,
          "wr": 50.4,
          "adjWr": 50.4,
          "pickRate": 46.2,
          "banRate": 6.4,
          "presence": 52.6,
          "partial": false
        },
        {
          "week": "2026-08-30",
          "bucket": 1788048000,
          "matches": 178602,
          "wr": 50.7,
          "adjWr": 50.7,
          "pickRate": 46.1,
          "banRate": 6,
          "presence": 52.1,
          "partial": false
        },
        {
          "week": "2026-09-06",
          "bucket": 1788652800,
          "matches": 174078,
          "wr": 50.8,
          "adjWr": 50.8,
          "pickRate": 45.6,
          "banRate": 5.5,
          "presence": 51.1,
          "partial": false
        },
        {
          "week": "2026-09-13",
          "bucket": 1789257600,
          "matches": 160405,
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
          "matches": 165471,
          "wr": 51,
          "adjWr": 51,
          "pickRate": 45.6,
          "banRate": 4.6,
          "presence": 50.2,
          "partial": false
        },
        {
          "week": "2026-09-27",
          "bucket": 1790467200,
          "matches": 265550,
          "wr": 50,
          "adjWr": 50,
          "pickRate": 46.1,
          "banRate": 4.9,
          "presence": 51,
          "partial": false
        },
        {
          "week": "2026-10-04",
          "bucket": 1791072000,
          "matches": 326611,
          "wr": 49.2,
          "adjWr": 49.2,
          "pickRate": 37.8,
          "banRate": 5.3,
          "presence": 43.1,
          "partial": false
        },
        {
          "week": "2026-10-11",
          "bucket": 1791676800,
          "matches": 407853,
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
          "matches": 508444,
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
          "matches": 615507,
          "wr": 50.4,
          "adjWr": 50.4,
          "pickRate": 38.3,
          "banRate": 6.4,
          "presence": 44.7,
          "partial": false
        },
        {
          "week": "2026-11-01",
          "bucket": 1793491200,
          "matches": 733442,
          "wr": 51,
          "adjWr": 51,
          "pickRate": 44.3,
          "banRate": 6.1,
          "presence": 50.4,
          "partial": false
        },
        {
          "week": "2026-11-08",
          "bucket": 1794096000,
          "matches": 658669,
          "wr": 50,
          "adjWr": 50,
          "pickRate": 42.8,
          "banRate": 6.5,
          "presence": 49.3,
          "partial": false
        },
        {
          "week": "2026-11-15",
          "bucket": 1794700800,
          "matches": 177753,
          "wr": 49.8,
          "adjWr": 49.8,
          "pickRate": 42.1,
          "banRate": 6.3,
          "presence": 48.4,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": 5,
        "wrDelta": -0.6,
        "presence": 49.3,
        "previousPresence": 44.3,
        "wr": 50,
        "matches": 658669,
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
            "matches": 113793,
            "confidence": "alta"
          },
          {
            "name": "Sinclair",
            "slug": "sinclair",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/magician_card.webp",
            "wr": 56.3,
            "delta": 6.3,
            "matches": 101205,
            "confidence": "alta"
          },
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 55.5,
            "delta": 5.5,
            "matches": 133000,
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
            "matches": 340003,
            "confidence": "alta"
          },
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 44.5,
            "delta": -5.5,
            "matches": 254311,
            "confidence": "alta"
          },
          {
            "name": "Rat King",
            "slug": "rat-king",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp",
            "wr": 44.9,
            "delta": -5.1,
            "matches": 374711,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 57.8,
          "delta": 4.5,
          "expected": 53.3,
          "matches": 133805,
          "confidence": "alta",
          "name": "Rat King",
          "slug": "rat-king",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp"
        },
        {
          "wr": 56.9,
          "delta": 4.1,
          "expected": 52.8,
          "matches": 149373,
          "confidence": "alta",
          "name": "Seven",
          "slug": "seven",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp"
        },
        {
          "wr": 57.2,
          "delta": 4.1,
          "expected": 53.2,
          "matches": 160688,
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
          "matches": 340809,
          "wins": 175111,
          "losses": 165698,
          "bans": 22614,
          "decided": 340809,
          "wr": 51.4,
          "adjWr": 51.4,
          "pickRate": 25.9,
          "banRate": 2.6,
          "presence": 28.5,
          "confidence": "alta"
        },
        "d30": {
          "matches": 1479602,
          "wins": 764061,
          "losses": 715541,
          "bans": 125056,
          "decided": 1479602,
          "wr": 51.6,
          "adjWr": 51.6,
          "pickRate": 22.6,
          "banRate": 2.9,
          "presence": 25.5,
          "confidence": "alta"
        },
        "d90": {
          "matches": 2757843,
          "wins": 1429967,
          "losses": 1327876,
          "bans": 159846,
          "decided": 2757843,
          "wr": 51.9,
          "adjWr": 51.9,
          "pickRate": 24.4,
          "banRate": 3.1,
          "presence": 27.5,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-08-23",
          "bucket": 1787443200,
          "matches": 116653,
          "wr": 51.8,
          "adjWr": 51.8,
          "pickRate": 30,
          "banRate": 5.7,
          "presence": 35.7,
          "partial": false
        },
        {
          "week": "2026-08-30",
          "bucket": 1788048000,
          "matches": 116133,
          "wr": 51.9,
          "adjWr": 51.9,
          "pickRate": 30,
          "banRate": 5.4,
          "presence": 35.4,
          "partial": false
        },
        {
          "week": "2026-09-06",
          "bucket": 1788652800,
          "matches": 115136,
          "wr": 51.7,
          "adjWr": 51.7,
          "pickRate": 30.2,
          "banRate": 5.1,
          "presence": 35.3,
          "partial": false
        },
        {
          "week": "2026-09-13",
          "bucket": 1789257600,
          "matches": 111064,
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
          "matches": 113586,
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
          "matches": 170582,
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
          "matches": 204136,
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
          "matches": 248366,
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
          "matches": 299697,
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
          "matches": 333505,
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
          "matches": 377860,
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
          "matches": 386679,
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
          "matches": 112853,
          "wr": 51.2,
          "adjWr": 51.2,
          "pickRate": 26.7,
          "banRate": 2.6,
          "presence": 29.3,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": 3,
        "wrDelta": -0.1,
        "presence": 27.7,
        "previousPresence": 24.7,
        "wr": 51.6,
        "matches": 386679,
        "weeks": 12,
        "previousWeeks": 4
      },
      "counters": {
        "strong": [
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 57.8,
            "delta": 7.8,
            "matches": 69037,
            "confidence": "alta"
          },
          {
            "name": "Silver",
            "slug": "silver",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/werewolf_card.webp",
            "wr": 57.1,
            "delta": 7.1,
            "matches": 136882,
            "confidence": "alta"
          },
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 57.1,
            "delta": 7.1,
            "matches": 78505,
            "confidence": "alta"
          }
        ],
        "weak": [
          {
            "name": "Graves",
            "slug": "graves",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp",
            "wr": 45.5,
            "delta": -4.5,
            "matches": 192202,
            "confidence": "alta"
          },
          {
            "name": "Seven",
            "slug": "seven",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp",
            "wr": 45.9,
            "delta": -4.1,
            "matches": 190060,
            "confidence": "alta"
          },
          {
            "name": "Rat King",
            "slug": "rat-king",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp",
            "wr": 46.1,
            "delta": -3.9,
            "matches": 174271,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 59.7,
          "delta": 5.8,
          "expected": 53.9,
          "matches": 25385,
          "confidence": "alta",
          "name": "Paige",
          "slug": "paige",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp"
        },
        {
          "wr": 58.1,
          "delta": 4.6,
          "expected": 53.5,
          "matches": 78634,
          "confidence": "alta",
          "name": "Seven",
          "slug": "seven",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp"
        },
        {
          "wr": 59.1,
          "delta": 4.6,
          "expected": 54.6,
          "matches": 126701,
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
          "matches": 559585,
          "wins": 319310,
          "losses": 240275,
          "bans": 145289,
          "decided": 559585,
          "wr": 57.1,
          "adjWr": 57.1,
          "pickRate": 42.5,
          "banRate": 16.7,
          "presence": 59.2,
          "confidence": "alta"
        },
        "d30": {
          "matches": 2883567,
          "wins": 1654560,
          "losses": 1229007,
          "bans": 774600,
          "decided": 2883567,
          "wr": 57.4,
          "adjWr": 57.4,
          "pickRate": 44.1,
          "banRate": 18.1,
          "presence": 62.2,
          "confidence": "alta"
        },
        "d90": {
          "matches": 4910424,
          "wins": 2811107,
          "losses": 2099317,
          "bans": 898770,
          "decided": 4910424,
          "wr": 57.2,
          "adjWr": 57.2,
          "pickRate": 43.4,
          "banRate": 17.6,
          "presence": 61,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-08-23",
          "bucket": 1787443200,
          "matches": 153516,
          "wr": 56.8,
          "adjWr": 56.8,
          "pickRate": 39.5,
          "banRate": 11.5,
          "presence": 51,
          "partial": false
        },
        {
          "week": "2026-08-30",
          "bucket": 1788048000,
          "matches": 155499,
          "wr": 56.8,
          "adjWr": 56.8,
          "pickRate": 40.1,
          "banRate": 11.2,
          "presence": 51.3,
          "partial": false
        },
        {
          "week": "2026-09-06",
          "bucket": 1788652800,
          "matches": 154198,
          "wr": 57,
          "adjWr": 57,
          "pickRate": 40.4,
          "banRate": 11.1,
          "presence": 51.5,
          "partial": false
        },
        {
          "week": "2026-09-13",
          "bucket": 1789257600,
          "matches": 142737,
          "wr": 56.6,
          "adjWr": 56.6,
          "pickRate": 40.6,
          "banRate": 10.8,
          "presence": 51.4,
          "partial": false
        },
        {
          "week": "2026-09-20",
          "bucket": 1789862400,
          "matches": 152492,
          "wr": 57.1,
          "adjWr": 57.1,
          "pickRate": 42,
          "banRate": 13,
          "presence": 55,
          "partial": false
        },
        {
          "week": "2026-09-27",
          "bucket": 1790467200,
          "matches": 254679,
          "wr": 56.7,
          "adjWr": 56.7,
          "pickRate": 44.2,
          "banRate": 12.7,
          "presence": 56.9,
          "partial": false
        },
        {
          "week": "2026-10-04",
          "bucket": 1791072000,
          "matches": 380004,
          "wr": 56.6,
          "adjWr": 56.6,
          "pickRate": 44,
          "banRate": 13.6,
          "presence": 57.6,
          "partial": false
        },
        {
          "week": "2026-10-11",
          "bucket": 1791676800,
          "matches": 496663,
          "wr": 57.8,
          "adjWr": 57.7,
          "pickRate": 43.1,
          "banRate": 15.7,
          "presence": 58.8,
          "partial": false
        },
        {
          "week": "2026-10-18",
          "bucket": 1792281600,
          "matches": 677491,
          "wr": 57.7,
          "adjWr": 57.7,
          "pickRate": 46.2,
          "banRate": 18.4,
          "presence": 64.6,
          "partial": false
        },
        {
          "week": "2026-10-25",
          "bucket": 1792886400,
          "matches": 717431,
          "wr": 57.6,
          "adjWr": 57.6,
          "pickRate": 44.6,
          "banRate": 20.7,
          "presence": 65.3,
          "partial": false
        },
        {
          "week": "2026-11-01",
          "bucket": 1793491200,
          "matches": 719315,
          "wr": 57.3,
          "adjWr": 57.3,
          "pickRate": 43.4,
          "banRate": 17.1,
          "presence": 60.5,
          "partial": false
        },
        {
          "week": "2026-11-08",
          "bucket": 1794096000,
          "matches": 660372,
          "wr": 57.1,
          "adjWr": 57.1,
          "pickRate": 42.9,
          "banRate": 16.9,
          "presence": 59.8,
          "partial": false
        },
        {
          "week": "2026-11-15",
          "bucket": 1794700800,
          "matches": 179079,
          "wr": 57.1,
          "adjWr": 57.1,
          "pickRate": 42.4,
          "banRate": 16.3,
          "presence": 58.7,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": -2.5,
        "wrDelta": -0.5,
        "presence": 59.8,
        "previousPresence": 62.3,
        "wr": 57.1,
        "matches": 660372,
        "weeks": 12,
        "previousWeeks": 4
      },
      "counters": {
        "strong": [
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 63.4,
            "delta": 13.4,
            "matches": 101258,
            "confidence": "alta"
          },
          {
            "name": "Silver",
            "slug": "silver",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/werewolf_card.webp",
            "wr": 63.1,
            "delta": 13.1,
            "matches": 248932,
            "confidence": "alta"
          },
          {
            "name": "Shiv",
            "slug": "shiv",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/shiv_card.webp",
            "wr": 62.6,
            "delta": 12.6,
            "matches": 206266,
            "confidence": "alta"
          }
        ],
        "weak": [
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 49.3,
            "delta": -0.7,
            "matches": 286143,
            "confidence": "alta"
          },
          {
            "name": "Rat King",
            "slug": "rat-king",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp",
            "wr": 49.8,
            "delta": -0.2,
            "matches": 358083,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 63.6,
          "delta": 7.1,
          "expected": 56.6,
          "matches": 139649,
          "confidence": "alta",
          "name": "Paige",
          "slug": "paige",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp"
        },
        {
          "wr": 63.4,
          "delta": 6.7,
          "expected": 56.7,
          "matches": 231642,
          "confidence": "alta",
          "name": "Rat King",
          "slug": "rat-king",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp"
        },
        {
          "wr": 62.3,
          "delta": 6.1,
          "expected": 56.2,
          "matches": 161857,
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
          "matches": 267110,
          "wins": 127982,
          "losses": 139128,
          "bans": 13360,
          "decided": 267110,
          "wr": 47.9,
          "adjWr": 47.9,
          "pickRate": 20.3,
          "banRate": 1.5,
          "presence": 21.8,
          "confidence": "alta"
        },
        "d30": {
          "matches": 1215080,
          "wins": 579386,
          "losses": 635694,
          "bans": 67197,
          "decided": 1215080,
          "wr": 47.7,
          "adjWr": 47.7,
          "pickRate": 18.6,
          "banRate": 1.6,
          "presence": 20.2,
          "confidence": "alta"
        },
        "d90": {
          "matches": 2006947,
          "wins": 955712,
          "losses": 1051235,
          "bans": 80491,
          "decided": 2006947,
          "wr": 47.6,
          "adjWr": 47.6,
          "pickRate": 17.7,
          "banRate": 1.6,
          "presence": 19.3,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-08-23",
          "bucket": 1787443200,
          "matches": 69064,
          "wr": 47.6,
          "adjWr": 47.6,
          "pickRate": 17.8,
          "banRate": 1.3,
          "presence": 19.1,
          "partial": false
        },
        {
          "week": "2026-08-30",
          "bucket": 1788048000,
          "matches": 69365,
          "wr": 47.8,
          "adjWr": 47.8,
          "pickRate": 17.9,
          "banRate": 1.1,
          "presence": 19,
          "partial": false
        },
        {
          "week": "2026-09-06",
          "bucket": 1788652800,
          "matches": 66681,
          "wr": 47.9,
          "adjWr": 47.9,
          "pickRate": 17.5,
          "banRate": 1.5,
          "presence": 19,
          "partial": false
        },
        {
          "week": "2026-09-13",
          "bucket": 1789257600,
          "matches": 59260,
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
          "matches": 61082,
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
          "matches": 99111,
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
          "matches": 139910,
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
          "matches": 176095,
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
          "matches": 221600,
          "wr": 46.6,
          "adjWr": 46.7,
          "pickRate": 15.1,
          "banRate": 1.7,
          "presence": 16.8,
          "partial": false
        },
        {
          "week": "2026-10-25",
          "bucket": 1792886400,
          "matches": 279189,
          "wr": 47.3,
          "adjWr": 47.3,
          "pickRate": 17.4,
          "banRate": 1.6,
          "presence": 19,
          "partial": false
        },
        {
          "week": "2026-11-01",
          "bucket": 1793491200,
          "matches": 337182,
          "wr": 48.2,
          "adjWr": 48.2,
          "pickRate": 20.4,
          "banRate": 1.5,
          "presence": 21.9,
          "partial": false
        },
        {
          "week": "2026-11-08",
          "bucket": 1794096000,
          "matches": 313429,
          "wr": 48.1,
          "adjWr": 48.1,
          "pickRate": 20.4,
          "banRate": 1.6,
          "presence": 22,
          "partial": false
        },
        {
          "week": "2026-11-15",
          "bucket": 1794700800,
          "matches": 85555,
          "wr": 47.5,
          "adjWr": 47.5,
          "pickRate": 20.3,
          "banRate": 1.5,
          "presence": 21.8,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": 3.3,
        "wrDelta": 0.6,
        "presence": 22,
        "previousPresence": 18.7,
        "wr": 48.1,
        "matches": 313429,
        "weeks": 12,
        "previousWeeks": 4
      },
      "counters": {
        "strong": [
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 53.6,
            "delta": 3.6,
            "matches": 83039,
            "confidence": "alta"
          },
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 53.4,
            "delta": 3.4,
            "matches": 41750,
            "confidence": "alta"
          },
          {
            "name": "Mina",
            "slug": "mina",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/vampirebat_card.webp",
            "wr": 52.8,
            "delta": 2.8,
            "matches": 144328,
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
            "matches": 147642,
            "confidence": "alta"
          },
          {
            "name": "Kelvin",
            "slug": "kelvin",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/kelvin_card.webp",
            "wr": 41.8,
            "delta": -8.2,
            "matches": 52336,
            "confidence": "alta"
          },
          {
            "name": "Rat King",
            "slug": "rat-king",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp",
            "wr": 41.9,
            "delta": -8.1,
            "matches": 151752,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 55.7,
          "delta": 3.3,
          "expected": 52.4,
          "matches": 63161,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 53.1,
          "delta": 2.1,
          "expected": 51.1,
          "matches": 67170,
          "confidence": "alta",
          "name": "Victor",
          "slug": "victor",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/frank_card.webp"
        },
        {
          "wr": 53.8,
          "delta": 1.9,
          "expected": 51.9,
          "matches": 65866,
          "confidence": "alta",
          "name": "Rat King",
          "slug": "rat-king",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp"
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
          "matches": 580850,
          "wins": 312980,
          "losses": 267870,
          "bans": 121691,
          "decided": 580850,
          "wr": 53.9,
          "adjWr": 53.9,
          "pickRate": 44.1,
          "banRate": 14,
          "presence": 58.1,
          "confidence": "alta"
        },
        "d30": {
          "matches": 2893946,
          "wins": 1547433,
          "losses": 1346513,
          "bans": 600843,
          "decided": 2893946,
          "wr": 53.5,
          "adjWr": 53.5,
          "pickRate": 44.3,
          "banRate": 14,
          "presence": 58.3,
          "confidence": "alta"
        },
        "d90": {
          "matches": 5099690,
          "wins": 2721854,
          "losses": 2377836,
          "bans": 713477,
          "decided": 5099690,
          "wr": 53.4,
          "adjWr": 53.4,
          "pickRate": 45,
          "banRate": 14,
          "presence": 59,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-08-23",
          "bucket": 1787443200,
          "matches": 155227,
          "wr": 50.5,
          "adjWr": 50.5,
          "pickRate": 39.9,
          "banRate": 9.1,
          "presence": 49,
          "partial": false
        },
        {
          "week": "2026-08-30",
          "bucket": 1788048000,
          "matches": 154581,
          "wr": 50.6,
          "adjWr": 50.6,
          "pickRate": 39.9,
          "banRate": 7.9,
          "presence": 47.8,
          "partial": false
        },
        {
          "week": "2026-09-06",
          "bucket": 1788652800,
          "matches": 159851,
          "wr": 51.1,
          "adjWr": 51.1,
          "pickRate": 41.9,
          "banRate": 7.6,
          "presence": 49.5,
          "partial": false
        },
        {
          "week": "2026-09-13",
          "bucket": 1789257600,
          "matches": 175917,
          "wr": 52.7,
          "adjWr": 52.7,
          "pickRate": 50.1,
          "banRate": 9.2,
          "presence": 59.3,
          "partial": false
        },
        {
          "week": "2026-09-20",
          "bucket": 1789862400,
          "matches": 199512,
          "wr": 53.1,
          "adjWr": 53.1,
          "pickRate": 54.9,
          "banRate": 11.7,
          "presence": 66.6,
          "partial": false
        },
        {
          "week": "2026-09-27",
          "bucket": 1790467200,
          "matches": 290986,
          "wr": 53.8,
          "adjWr": 53.8,
          "pickRate": 50.5,
          "banRate": 11.2,
          "presence": 61.7,
          "partial": false
        },
        {
          "week": "2026-10-04",
          "bucket": 1791072000,
          "matches": 426899,
          "wr": 55.3,
          "adjWr": 55.3,
          "pickRate": 49.5,
          "banRate": 11.9,
          "presence": 61.4,
          "partial": false
        },
        {
          "week": "2026-10-11",
          "bucket": 1791676800,
          "matches": 510083,
          "wr": 54.1,
          "adjWr": 54.1,
          "pickRate": 44.3,
          "banRate": 14.7,
          "presence": 59,
          "partial": false
        },
        {
          "week": "2026-10-18",
          "bucket": 1792281600,
          "matches": 640820,
          "wr": 52.8,
          "adjWr": 52.8,
          "pickRate": 43.7,
          "banRate": 15.3,
          "presence": 59,
          "partial": false
        },
        {
          "week": "2026-10-25",
          "bucket": 1792886400,
          "matches": 699576,
          "wr": 53.2,
          "adjWr": 53.2,
          "pickRate": 43.5,
          "banRate": 14.7,
          "presence": 58.2,
          "partial": false
        },
        {
          "week": "2026-11-01",
          "bucket": 1793491200,
          "matches": 743847,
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
          "matches": 685360,
          "wr": 53.9,
          "adjWr": 53.9,
          "pickRate": 44.5,
          "banRate": 14,
          "presence": 58.5,
          "partial": false
        },
        {
          "week": "2026-11-15",
          "bucket": 1794700800,
          "matches": 188021,
          "wr": 53.9,
          "adjWr": 53.9,
          "pickRate": 44.5,
          "banRate": 13.9,
          "presence": 58.4,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": 0,
        "wrDelta": 0.4,
        "presence": 58.5,
        "previousPresence": 58.5,
        "wr": 53.9,
        "matches": 685360,
        "weeks": 12,
        "previousWeeks": 4
      },
      "counters": {
        "strong": [
          {
            "name": "Shiv",
            "slug": "shiv",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/shiv_card.webp",
            "wr": 59.4,
            "delta": 9.4,
            "matches": 198594,
            "confidence": "alta"
          },
          {
            "name": "Sinclair",
            "slug": "sinclair",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/magician_card.webp",
            "wr": 58.7,
            "delta": 8.7,
            "matches": 103370,
            "confidence": "alta"
          },
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 58.6,
            "delta": 8.6,
            "matches": 115298,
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
            "matches": 389809,
            "confidence": "alta"
          },
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 47.6,
            "delta": -2.4,
            "matches": 252907,
            "confidence": "alta"
          },
          {
            "name": "Victor",
            "slug": "victor",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/frank_card.webp",
            "wr": 48.3,
            "delta": -1.7,
            "matches": 290626,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 59.6,
          "delta": 5.4,
          "expected": 54.3,
          "matches": 96333,
          "confidence": "alta",
          "name": "Seven",
          "slug": "seven",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp"
        },
        {
          "wr": 60.5,
          "delta": 5.2,
          "expected": 55.3,
          "matches": 178896,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 59.8,
          "delta": 5.1,
          "expected": 54.7,
          "matches": 157329,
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
          "matches": 310503,
          "wins": 150090,
          "losses": 160413,
          "bans": 18307,
          "decided": 310503,
          "wr": 48.3,
          "adjWr": 48.3,
          "pickRate": 23.6,
          "banRate": 2.1,
          "presence": 25.7,
          "confidence": "alta"
        },
        "d30": {
          "matches": 1350851,
          "wins": 641738,
          "losses": 709113,
          "bans": 92171,
          "decided": 1350851,
          "wr": 47.5,
          "adjWr": 47.5,
          "pickRate": 20.7,
          "banRate": 2.2,
          "presence": 22.9,
          "confidence": "alta"
        },
        "d90": {
          "matches": 2344406,
          "wins": 1113090,
          "losses": 1231316,
          "bans": 113766,
          "decided": 2344406,
          "wr": 47.5,
          "adjWr": 47.5,
          "pickRate": 20.7,
          "banRate": 2.2,
          "presence": 22.9,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-08-23",
          "bucket": 1787443200,
          "matches": 77928,
          "wr": 47,
          "adjWr": 47,
          "pickRate": 20.1,
          "banRate": 3.4,
          "presence": 23.5,
          "partial": false
        },
        {
          "week": "2026-08-30",
          "bucket": 1788048000,
          "matches": 76377,
          "wr": 47,
          "adjWr": 47,
          "pickRate": 19.7,
          "banRate": 2.9,
          "presence": 22.6,
          "partial": false
        },
        {
          "week": "2026-09-06",
          "bucket": 1788652800,
          "matches": 73848,
          "wr": 47.1,
          "adjWr": 47.1,
          "pickRate": 19.4,
          "banRate": 2.4,
          "presence": 21.8,
          "partial": false
        },
        {
          "week": "2026-09-13",
          "bucket": 1789257600,
          "matches": 73464,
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
          "matches": 83912,
          "wr": 47.4,
          "adjWr": 47.4,
          "pickRate": 23.1,
          "banRate": 2.9,
          "presence": 26,
          "partial": false
        },
        {
          "week": "2026-09-27",
          "bucket": 1790467200,
          "matches": 124816,
          "wr": 47.5,
          "adjWr": 47.5,
          "pickRate": 21.6,
          "banRate": 2.7,
          "presence": 24.3,
          "partial": false
        },
        {
          "week": "2026-10-04",
          "bucket": 1791072000,
          "matches": 187548,
          "wr": 47.9,
          "adjWr": 47.9,
          "pickRate": 21.7,
          "banRate": 2.6,
          "presence": 24.3,
          "partial": false
        },
        {
          "week": "2026-10-11",
          "bucket": 1791676800,
          "matches": 233121,
          "wr": 47.8,
          "adjWr": 47.8,
          "pickRate": 20.3,
          "banRate": 2.5,
          "presence": 22.8,
          "partial": false
        },
        {
          "week": "2026-10-18",
          "bucket": 1792281600,
          "matches": 258335,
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
          "matches": 310084,
          "wr": 46.9,
          "adjWr": 46.9,
          "pickRate": 19.3,
          "banRate": 2.3,
          "presence": 21.6,
          "partial": false
        },
        {
          "week": "2026-11-01",
          "bucket": 1793491200,
          "matches": 356199,
          "wr": 47.9,
          "adjWr": 47.9,
          "pickRate": 21.5,
          "banRate": 1.9,
          "presence": 23.4,
          "partial": false
        },
        {
          "week": "2026-11-08",
          "bucket": 1794096000,
          "matches": 349880,
          "wr": 48.2,
          "adjWr": 48.2,
          "pickRate": 22.7,
          "banRate": 2.1,
          "presence": 24.8,
          "partial": false
        },
        {
          "week": "2026-11-15",
          "bucket": 1794700800,
          "matches": 102310,
          "wr": 48.4,
          "adjWr": 48.4,
          "pickRate": 24.2,
          "banRate": 2.2,
          "presence": 26.4,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": 2.8,
        "wrDelta": 1,
        "presence": 24.8,
        "previousPresence": 22,
        "wr": 48.2,
        "matches": 349880,
        "weeks": 12,
        "previousWeeks": 4
      },
      "counters": {
        "strong": [
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 52.9,
            "delta": 2.9,
            "matches": 41780,
            "confidence": "alta"
          },
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 52.7,
            "delta": 2.7,
            "matches": 114198,
            "confidence": "alta"
          },
          {
            "name": "Shiv",
            "slug": "shiv",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/shiv_card.webp",
            "wr": 52.5,
            "delta": 2.5,
            "matches": 90713,
            "confidence": "alta"
          }
        ],
        "weak": [
          {
            "name": "Graves",
            "slug": "graves",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp",
            "wr": 40.3,
            "delta": -9.7,
            "matches": 191863,
            "confidence": "alta"
          },
          {
            "name": "Rat King",
            "slug": "rat-king",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp",
            "wr": 41.3,
            "delta": -8.7,
            "matches": 179948,
            "confidence": "alta"
          },
          {
            "name": "Victor",
            "slug": "victor",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/frank_card.webp",
            "wr": 41.7,
            "delta": -8.3,
            "matches": 84443,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 55.3,
          "delta": 2.9,
          "expected": 52.4,
          "matches": 59525,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 53.5,
          "delta": 1.7,
          "expected": 51.8,
          "matches": 83371,
          "confidence": "alta",
          "name": "Rat King",
          "slug": "rat-king",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp"
        },
        {
          "wr": 52.9,
          "delta": 1.6,
          "expected": 51.3,
          "matches": 71373,
          "confidence": "alta",
          "name": "Seven",
          "slug": "seven",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp"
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
          "matches": 463932,
          "wins": 224266,
          "losses": 239666,
          "bans": 27125,
          "decided": 463932,
          "wr": 48.3,
          "adjWr": 48.3,
          "pickRate": 35.3,
          "banRate": 3.1,
          "presence": 38.4,
          "confidence": "alta"
        },
        "d30": {
          "matches": 2400766,
          "wins": 1175581,
          "losses": 1225185,
          "bans": 154718,
          "decided": 2400766,
          "wr": 49,
          "adjWr": 49,
          "pickRate": 36.7,
          "banRate": 3.6,
          "presence": 40.3,
          "confidence": "alta"
        },
        "d90": {
          "matches": 4406654,
          "wins": 2164866,
          "losses": 2241788,
          "bans": 192407,
          "decided": 4406654,
          "wr": 49.1,
          "adjWr": 49.1,
          "pickRate": 38.9,
          "banRate": 3.8,
          "presence": 42.7,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-08-23",
          "bucket": 1787443200,
          "matches": 175943,
          "wr": 49.5,
          "adjWr": 49.5,
          "pickRate": 45.3,
          "banRate": 4.6,
          "presence": 49.9,
          "partial": false
        },
        {
          "week": "2026-08-30",
          "bucket": 1788048000,
          "matches": 171725,
          "wr": 49.3,
          "adjWr": 49.3,
          "pickRate": 44.3,
          "banRate": 4.7,
          "presence": 49,
          "partial": false
        },
        {
          "week": "2026-09-06",
          "bucket": 1788652800,
          "matches": 175429,
          "wr": 49.5,
          "adjWr": 49.5,
          "pickRate": 46,
          "banRate": 4.5,
          "presence": 50.5,
          "partial": false
        },
        {
          "week": "2026-09-13",
          "bucket": 1789257600,
          "matches": 162015,
          "wr": 49.5,
          "adjWr": 49.5,
          "pickRate": 46.1,
          "banRate": 4.9,
          "presence": 51,
          "partial": false
        },
        {
          "week": "2026-09-20",
          "bucket": 1789862400,
          "matches": 165326,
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
          "matches": 251666,
          "wr": 48.8,
          "adjWr": 48.8,
          "pickRate": 43.6,
          "banRate": 4.6,
          "presence": 48.2,
          "partial": false
        },
        {
          "week": "2026-10-04",
          "bucket": 1791072000,
          "matches": 344285,
          "wr": 49.3,
          "adjWr": 49.3,
          "pickRate": 39.9,
          "banRate": 4.5,
          "presence": 44.4,
          "partial": false
        },
        {
          "week": "2026-10-11",
          "bucket": 1791676800,
          "matches": 426800,
          "wr": 49.3,
          "adjWr": 49.3,
          "pickRate": 37.1,
          "banRate": 4.5,
          "presence": 41.6,
          "partial": false
        },
        {
          "week": "2026-10-18",
          "bucket": 1792281600,
          "matches": 515364,
          "wr": 49.3,
          "adjWr": 49.3,
          "pickRate": 35.2,
          "banRate": 4.4,
          "presence": 39.6,
          "partial": false
        },
        {
          "week": "2026-10-25",
          "bucket": 1792886400,
          "matches": 591527,
          "wr": 49.1,
          "adjWr": 49.1,
          "pickRate": 36.8,
          "banRate": 4,
          "presence": 40.8,
          "partial": false
        },
        {
          "week": "2026-11-01",
          "bucket": 1793491200,
          "matches": 641649,
          "wr": 49.2,
          "adjWr": 49.2,
          "pickRate": 38.7,
          "banRate": 3.3,
          "presence": 42,
          "partial": false
        },
        {
          "week": "2026-11-08",
          "bucket": 1794096000,
          "matches": 558370,
          "wr": 48.5,
          "adjWr": 48.5,
          "pickRate": 36.3,
          "banRate": 3.2,
          "presence": 39.5,
          "partial": false
        },
        {
          "week": "2026-11-15",
          "bucket": 1794700800,
          "matches": 146896,
          "wr": 48.2,
          "adjWr": 48.2,
          "pickRate": 34.8,
          "banRate": 3,
          "presence": 37.8,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": -1.5,
        "wrDelta": -0.7,
        "presence": 39.5,
        "previousPresence": 41,
        "wr": 48.5,
        "matches": 558370,
        "weeks": 12,
        "previousWeeks": 4
      },
      "counters": {
        "strong": [
          {
            "name": "Sinclair",
            "slug": "sinclair",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/magician_card.webp",
            "wr": 54.5,
            "delta": 4.5,
            "matches": 96580,
            "confidence": "alta"
          },
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 54.2,
            "delta": 4.2,
            "matches": 110372,
            "confidence": "alta"
          },
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 54,
            "delta": 4,
            "matches": 136879,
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
            "matches": 327188,
            "confidence": "alta"
          },
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 43.5,
            "delta": -6.5,
            "matches": 272983,
            "confidence": "alta"
          },
          {
            "name": "Rat King",
            "slug": "rat-king",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp",
            "wr": 43.6,
            "delta": -6.4,
            "matches": 296860,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 56.6,
          "delta": 3.4,
          "expected": 53.2,
          "matches": 172595,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 55.4,
          "delta": 2.9,
          "expected": 52.5,
          "matches": 108504,
          "confidence": "alta",
          "name": "Paige",
          "slug": "paige",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp"
        },
        {
          "wr": 55.2,
          "delta": 2.6,
          "expected": 52.6,
          "matches": 180738,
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
          "matches": 311985,
          "wins": 162846,
          "losses": 149139,
          "bans": 7889,
          "decided": 311985,
          "wr": 52.2,
          "adjWr": 52.2,
          "pickRate": 23.7,
          "banRate": 0.9,
          "presence": 24.6,
          "confidence": "alta"
        },
        "d30": {
          "matches": 1355012,
          "wins": 710341,
          "losses": 644671,
          "bans": 39315,
          "decided": 1355012,
          "wr": 52.4,
          "adjWr": 52.4,
          "pickRate": 20.7,
          "banRate": 0.9,
          "presence": 21.6,
          "confidence": "alta"
        },
        "d90": {
          "matches": 2580666,
          "wins": 1363455,
          "losses": 1217211,
          "bans": 49661,
          "decided": 2580666,
          "wr": 52.8,
          "adjWr": 52.8,
          "pickRate": 22.8,
          "banRate": 1,
          "presence": 23.8,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-08-23",
          "bucket": 1787443200,
          "matches": 122633,
          "wr": 54,
          "adjWr": 54,
          "pickRate": 31.6,
          "banRate": 2.7,
          "presence": 34.3,
          "partial": false
        },
        {
          "week": "2026-08-30",
          "bucket": 1788048000,
          "matches": 119360,
          "wr": 53.9,
          "adjWr": 53.9,
          "pickRate": 30.8,
          "banRate": 2.5,
          "presence": 33.3,
          "partial": false
        },
        {
          "week": "2026-09-06",
          "bucket": 1788652800,
          "matches": 112411,
          "wr": 53.6,
          "adjWr": 53.6,
          "pickRate": 29.5,
          "banRate": 2.1,
          "presence": 31.6,
          "partial": false
        },
        {
          "week": "2026-09-13",
          "bucket": 1789257600,
          "matches": 100935,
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
          "matches": 103470,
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
          "matches": 158805,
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
          "matches": 193194,
          "wr": 53,
          "adjWr": 53,
          "pickRate": 22.4,
          "banRate": 1.2,
          "presence": 23.6,
          "partial": false
        },
        {
          "week": "2026-10-11",
          "bucket": 1791676800,
          "matches": 233227,
          "wr": 52.9,
          "adjWr": 52.9,
          "pickRate": 20.3,
          "banRate": 1.1,
          "presence": 21.4,
          "partial": false
        },
        {
          "week": "2026-10-18",
          "bucket": 1792281600,
          "matches": 271193,
          "wr": 52.6,
          "adjWr": 52.6,
          "pickRate": 18.5,
          "banRate": 1.1,
          "presence": 19.6,
          "partial": false
        },
        {
          "week": "2026-10-25",
          "bucket": 1792886400,
          "matches": 296495,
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
          "matches": 354478,
          "wr": 52.9,
          "adjWr": 52.9,
          "pickRate": 21.4,
          "banRate": 0.8,
          "presence": 22.2,
          "partial": false
        },
        {
          "week": "2026-11-08",
          "bucket": 1794096000,
          "matches": 360674,
          "wr": 52.3,
          "adjWr": 52.3,
          "pickRate": 23.4,
          "banRate": 0.9,
          "presence": 24.3,
          "partial": false
        },
        {
          "week": "2026-11-15",
          "bucket": 1794700800,
          "matches": 101019,
          "wr": 52.3,
          "adjWr": 52.3,
          "pickRate": 23.9,
          "banRate": 0.9,
          "presence": 24.8,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": 3.7,
        "wrDelta": -0.4,
        "presence": 24.3,
        "previousPresence": 20.7,
        "wr": 52.3,
        "matches": 360674,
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
            "matches": 79374,
            "confidence": "alta"
          },
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 58.3,
            "delta": 8.3,
            "matches": 65234,
            "confidence": "alta"
          },
          {
            "name": "Sinclair",
            "slug": "sinclair",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/magician_card.webp",
            "wr": 58,
            "delta": 8,
            "matches": 58197,
            "confidence": "alta"
          }
        ],
        "weak": [
          {
            "name": "Graves",
            "slug": "graves",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp",
            "wr": 45.9,
            "delta": -4.1,
            "matches": 170680,
            "confidence": "alta"
          },
          {
            "name": "Rat King",
            "slug": "rat-king",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp",
            "wr": 46.8,
            "delta": -3.2,
            "matches": 164878,
            "confidence": "alta"
          },
          {
            "name": "Seven",
            "slug": "seven",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp",
            "wr": 47.4,
            "delta": -2.6,
            "matches": 165782,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 58.9,
          "delta": 5.3,
          "expected": 53.7,
          "matches": 16905,
          "confidence": "alta",
          "name": "Kelvin",
          "slug": "kelvin",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/kelvin_card.webp"
        },
        {
          "wr": 59.6,
          "delta": 5.3,
          "expected": 54.4,
          "matches": 26045,
          "confidence": "alta",
          "name": "Paige",
          "slug": "paige",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp"
        },
        {
          "wr": 60.2,
          "delta": 5.2,
          "expected": 55,
          "matches": 103641,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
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
          "matches": 232161,
          "wins": 129567,
          "losses": 102594,
          "bans": 45915,
          "decided": 232161,
          "wr": 55.8,
          "adjWr": 55.8,
          "pickRate": 17.6,
          "banRate": 5.3,
          "presence": 22.9,
          "confidence": "alta"
        },
        "d30": {
          "matches": 957642,
          "wins": 526059,
          "losses": 431583,
          "bans": 201338,
          "decided": 957642,
          "wr": 54.9,
          "adjWr": 54.9,
          "pickRate": 14.6,
          "banRate": 4.7,
          "presence": 19.3,
          "confidence": "alta"
        },
        "d90": {
          "matches": 1749450,
          "wins": 953843,
          "losses": 795607,
          "bans": 241527,
          "decided": 1749450,
          "wr": 54.5,
          "adjWr": 54.5,
          "pickRate": 15.4,
          "banRate": 4.7,
          "presence": 20.1,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-08-23",
          "bucket": 1787443200,
          "matches": 75782,
          "wr": 54.2,
          "adjWr": 54.1,
          "pickRate": 19.5,
          "banRate": 5.2,
          "presence": 24.7,
          "partial": false
        },
        {
          "week": "2026-08-30",
          "bucket": 1788048000,
          "matches": 73726,
          "wr": 54.4,
          "adjWr": 54.4,
          "pickRate": 19,
          "banRate": 5.1,
          "presence": 24.1,
          "partial": false
        },
        {
          "week": "2026-09-06",
          "bucket": 1788652800,
          "matches": 72946,
          "wr": 53.8,
          "adjWr": 53.8,
          "pickRate": 19.1,
          "banRate": 4.8,
          "presence": 23.9,
          "partial": false
        },
        {
          "week": "2026-09-13",
          "bucket": 1789257600,
          "matches": 67745,
          "wr": 53.6,
          "adjWr": 53.6,
          "pickRate": 19.3,
          "banRate": 4.8,
          "presence": 24.1,
          "partial": false
        },
        {
          "week": "2026-09-20",
          "bucket": 1789862400,
          "matches": 69861,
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
          "matches": 101412,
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
          "matches": 124584,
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
          "matches": 153329,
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
          "matches": 183569,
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
          "matches": 208728,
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
          "matches": 248978,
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
          "matches": 258408,
          "wr": 55.7,
          "adjWr": 55.7,
          "pickRate": 16.8,
          "banRate": 5,
          "presence": 21.8,
          "partial": false
        },
        {
          "week": "2026-11-15",
          "bucket": 1794700800,
          "matches": 77068,
          "wr": 56,
          "adjWr": 56,
          "pickRate": 18.2,
          "banRate": 5.6,
          "presence": 23.8,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": 3.7,
        "wrDelta": 1.3,
        "presence": 21.8,
        "previousPresence": 18.1,
        "wr": 55.7,
        "matches": 258408,
        "weeks": 12,
        "previousWeeks": 4
      },
      "counters": {
        "strong": [
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 60.3,
            "delta": 10.3,
            "matches": 41296,
            "confidence": "alta"
          },
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 60.2,
            "delta": 10.2,
            "matches": 69622,
            "confidence": "alta"
          },
          {
            "name": "Mina",
            "slug": "mina",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/vampirebat_card.webp",
            "wr": 59.8,
            "delta": 9.8,
            "matches": 105813,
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
            "matches": 119012,
            "confidence": "alta"
          },
          {
            "name": "Rat King",
            "slug": "rat-king",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp",
            "wr": 48.5,
            "delta": -1.5,
            "matches": 119006,
            "confidence": "alta"
          },
          {
            "name": "Seven",
            "slug": "seven",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp",
            "wr": 48.8,
            "delta": -1.2,
            "matches": 100160,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 62,
          "delta": 6.1,
          "expected": 55.9,
          "matches": 71306,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 61.2,
          "delta": 6,
          "expected": 55.2,
          "matches": 17471,
          "confidence": "alta",
          "name": "Paige",
          "slug": "paige",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp"
        },
        {
          "wr": 60.9,
          "delta": 5.6,
          "expected": 55.3,
          "matches": 59270,
          "confidence": "alta",
          "name": "Rat King",
          "slug": "rat-king",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp"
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
          "matches": 550651,
          "wins": 311016,
          "losses": 239635,
          "bans": 44502,
          "decided": 550651,
          "wr": 56.5,
          "adjWr": 56.5,
          "pickRate": 41.8,
          "banRate": 5.1,
          "presence": 46.9,
          "confidence": "alta"
        },
        "d30": {
          "matches": 1860088,
          "wins": 999730,
          "losses": 860358,
          "bans": 140025,
          "decided": 1860088,
          "wr": 53.7,
          "adjWr": 53.7,
          "pickRate": 28.4,
          "banRate": 3.3,
          "presence": 31.7,
          "confidence": "alta"
        },
        "d90": {
          "matches": 3090659,
          "wins": 1625344,
          "losses": 1465315,
          "bans": 163856,
          "decided": 3090659,
          "wr": 52.6,
          "adjWr": 52.6,
          "pickRate": 27.3,
          "banRate": 3.2,
          "presence": 30.5,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-08-23",
          "bucket": 1787443200,
          "matches": 103832,
          "wr": 49.8,
          "adjWr": 49.8,
          "pickRate": 26.7,
          "banRate": 2,
          "presence": 28.7,
          "partial": false
        },
        {
          "week": "2026-08-30",
          "bucket": 1788048000,
          "matches": 97639,
          "wr": 49.9,
          "adjWr": 49.9,
          "pickRate": 25.2,
          "banRate": 1.9,
          "presence": 27.1,
          "partial": false
        },
        {
          "week": "2026-09-06",
          "bucket": 1788652800,
          "matches": 94261,
          "wr": 50.3,
          "adjWr": 50.3,
          "pickRate": 24.7,
          "banRate": 1.8,
          "presence": 26.5,
          "partial": false
        },
        {
          "week": "2026-09-13",
          "bucket": 1789257600,
          "matches": 100641,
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
          "matches": 115993,
          "wr": 53,
          "adjWr": 53,
          "pickRate": 31.9,
          "banRate": 2.1,
          "presence": 34,
          "partial": false
        },
        {
          "week": "2026-09-27",
          "bucket": 1790467200,
          "matches": 176218,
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
          "matches": 207522,
          "wr": 49.2,
          "adjWr": 49.2,
          "pickRate": 24,
          "banRate": 2.8,
          "presence": 26.8,
          "partial": false
        },
        {
          "week": "2026-10-11",
          "bucket": 1791676800,
          "matches": 260500,
          "wr": 51.4,
          "adjWr": 51.4,
          "pickRate": 22.6,
          "banRate": 3,
          "presence": 25.6,
          "partial": false
        },
        {
          "week": "2026-10-18",
          "bucket": 1792281600,
          "matches": 324207,
          "wr": 51.6,
          "adjWr": 51.6,
          "pickRate": 22.1,
          "banRate": 3,
          "presence": 25.1,
          "partial": false
        },
        {
          "week": "2026-10-25",
          "bucket": 1792886400,
          "matches": 381998,
          "wr": 51.4,
          "adjWr": 51.4,
          "pickRate": 23.8,
          "banRate": 3,
          "presence": 26.8,
          "partial": false
        },
        {
          "week": "2026-11-01",
          "bucket": 1793491200,
          "matches": 432329,
          "wr": 53.1,
          "adjWr": 53.1,
          "pickRate": 26.1,
          "banRate": 2.5,
          "presence": 28.6,
          "partial": false
        },
        {
          "week": "2026-11-08",
          "bucket": 1794096000,
          "matches": 566176,
          "wr": 55.9,
          "adjWr": 55.9,
          "pickRate": 36.8,
          "banRate": 3.7,
          "presence": 40.5,
          "partial": false
        },
        {
          "week": "2026-11-15",
          "bucket": 1794700800,
          "matches": 182553,
          "wr": 56.5,
          "adjWr": 56.5,
          "pickRate": 43.2,
          "banRate": 6.8,
          "presence": 50,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": 14,
        "wrDelta": 4,
        "presence": 40.5,
        "previousPresence": 26.5,
        "wr": 55.9,
        "matches": 566176,
        "weeks": 12,
        "previousWeeks": 4
      },
      "counters": {
        "strong": [
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 58.5,
            "delta": 8.5,
            "matches": 73568,
            "confidence": "alta"
          },
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 58.3,
            "delta": 8.3,
            "matches": 87234,
            "confidence": "alta"
          },
          {
            "name": "Mina",
            "slug": "mina",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/vampirebat_card.webp",
            "wr": 57.8,
            "delta": 7.8,
            "matches": 220754,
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
            "matches": 208623,
            "confidence": "alta"
          },
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 46.5,
            "delta": -3.5,
            "matches": 177875,
            "confidence": "alta"
          },
          {
            "name": "Baba",
            "slug": "baba",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/baba_card.webp",
            "wr": 47.2,
            "delta": -2.8,
            "matches": 71465,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 59.6,
          "delta": 5.3,
          "expected": 54.4,
          "matches": 73264,
          "confidence": "alta",
          "name": "Rat King",
          "slug": "rat-king",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp"
        },
        {
          "wr": 57.9,
          "delta": 4.9,
          "expected": 53,
          "matches": 110558,
          "confidence": "alta",
          "name": "Haze",
          "slug": "haze",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/haze_card.webp"
        },
        {
          "wr": 59.7,
          "delta": 4.8,
          "expected": 54.9,
          "matches": 146259,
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
          "matches": 441565,
          "wins": 226651,
          "losses": 214914,
          "bans": 48340,
          "decided": 441565,
          "wr": 51.3,
          "adjWr": 51.3,
          "pickRate": 33.6,
          "banRate": 5.6,
          "presence": 39.2,
          "confidence": "alta"
        },
        "d30": {
          "matches": 2046297,
          "wins": 1041998,
          "losses": 1004299,
          "bans": 270325,
          "decided": 2046297,
          "wr": 50.9,
          "adjWr": 50.9,
          "pickRate": 31.3,
          "banRate": 6.3,
          "presence": 37.6,
          "confidence": "alta"
        },
        "d90": {
          "matches": 3917190,
          "wins": 2003183,
          "losses": 1914007,
          "bans": 335139,
          "decided": 3917190,
          "wr": 51.1,
          "adjWr": 51.1,
          "pickRate": 34.6,
          "banRate": 6.6,
          "presence": 41.2,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-08-23",
          "bucket": 1787443200,
          "matches": 173267,
          "wr": 52,
          "adjWr": 52,
          "pickRate": 44.6,
          "banRate": 9.6,
          "presence": 54.2,
          "partial": false
        },
        {
          "week": "2026-08-30",
          "bucket": 1788048000,
          "matches": 167200,
          "wr": 51.8,
          "adjWr": 51.8,
          "pickRate": 43.1,
          "banRate": 10,
          "presence": 53.1,
          "partial": false
        },
        {
          "week": "2026-09-06",
          "bucket": 1788652800,
          "matches": 160114,
          "wr": 51.9,
          "adjWr": 51.8,
          "pickRate": 42,
          "banRate": 9.5,
          "presence": 51.5,
          "partial": false
        },
        {
          "week": "2026-09-13",
          "bucket": 1789257600,
          "matches": 155683,
          "wr": 51.5,
          "adjWr": 51.5,
          "pickRate": 44.3,
          "banRate": 8.6,
          "presence": 52.9,
          "partial": false
        },
        {
          "week": "2026-09-20",
          "bucket": 1789862400,
          "matches": 168358,
          "wr": 50.9,
          "adjWr": 50.9,
          "pickRate": 46.4,
          "banRate": 8.5,
          "presence": 54.9,
          "partial": false
        },
        {
          "week": "2026-09-27",
          "bucket": 1790467200,
          "matches": 256657,
          "wr": 50.7,
          "adjWr": 50.7,
          "pickRate": 44.5,
          "banRate": 7.7,
          "presence": 52.2,
          "partial": false
        },
        {
          "week": "2026-10-04",
          "bucket": 1791072000,
          "matches": 309786,
          "wr": 51.2,
          "adjWr": 51.2,
          "pickRate": 35.9,
          "banRate": 7.6,
          "presence": 43.5,
          "partial": false
        },
        {
          "week": "2026-10-11",
          "bucket": 1791676800,
          "matches": 358980,
          "wr": 51.4,
          "adjWr": 51.4,
          "pickRate": 31.2,
          "banRate": 7.7,
          "presence": 38.9,
          "partial": false
        },
        {
          "week": "2026-10-18",
          "bucket": 1792281600,
          "matches": 432611,
          "wr": 50.5,
          "adjWr": 50.5,
          "pickRate": 29.5,
          "banRate": 7.6,
          "presence": 37.1,
          "partial": false
        },
        {
          "week": "2026-10-25",
          "bucket": 1792886400,
          "matches": 480307,
          "wr": 50.4,
          "adjWr": 50.4,
          "pickRate": 29.9,
          "banRate": 7.2,
          "presence": 37.1,
          "partial": false
        },
        {
          "week": "2026-11-01",
          "bucket": 1793491200,
          "matches": 520395,
          "wr": 51.2,
          "adjWr": 51.2,
          "pickRate": 31.4,
          "banRate": 5.7,
          "presence": 37.1,
          "partial": false
        },
        {
          "week": "2026-11-08",
          "bucket": 1794096000,
          "matches": 512556,
          "wr": 51.4,
          "adjWr": 51.4,
          "pickRate": 33.3,
          "banRate": 5.7,
          "presence": 39,
          "partial": false
        },
        {
          "week": "2026-11-15",
          "bucket": 1794700800,
          "matches": 143845,
          "wr": 51.4,
          "adjWr": 51.4,
          "pickRate": 34.1,
          "banRate": 5.3,
          "presence": 39.4,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": 1.5,
        "wrDelta": 0.5,
        "presence": 39,
        "previousPresence": 37.6,
        "wr": 51.4,
        "matches": 512556,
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
            "matches": 85787,
            "confidence": "alta"
          },
          {
            "name": "Sinclair",
            "slug": "sinclair",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/magician_card.webp",
            "wr": 56.1,
            "delta": 6.1,
            "matches": 89480,
            "confidence": "alta"
          },
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 56,
            "delta": 6,
            "matches": 158596,
            "confidence": "alta"
          }
        ],
        "weak": [
          {
            "name": "Rat King",
            "slug": "rat-king",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp",
            "wr": 44.1,
            "delta": -5.9,
            "matches": 239269,
            "confidence": "alta"
          },
          {
            "name": "Graves",
            "slug": "graves",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp",
            "wr": 44.4,
            "delta": -5.6,
            "matches": 289613,
            "confidence": "alta"
          },
          {
            "name": "Kelvin",
            "slug": "kelvin",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/kelvin_card.webp",
            "wr": 45.5,
            "delta": -4.5,
            "matches": 107320,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 59,
          "delta": 4.8,
          "expected": 54.2,
          "matches": 118179,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 56.6,
          "delta": 3.5,
          "expected": 53.1,
          "matches": 113230,
          "confidence": "alta",
          "name": "Seven",
          "slug": "seven",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp"
        },
        {
          "wr": 57,
          "delta": 3.4,
          "expected": 53.6,
          "matches": 158564,
          "confidence": "alta",
          "name": "Rat King",
          "slug": "rat-king",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp"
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
          "matches": 201544,
          "wins": 102450,
          "losses": 99094,
          "bans": 51931,
          "decided": 201544,
          "wr": 50.8,
          "adjWr": 50.8,
          "pickRate": 15.3,
          "banRate": 6,
          "presence": 21.3,
          "confidence": "alta"
        },
        "d30": {
          "matches": 899310,
          "wins": 449334,
          "losses": 449976,
          "bans": 259135,
          "decided": 899310,
          "wr": 50,
          "adjWr": 50,
          "pickRate": 13.8,
          "banRate": 6.1,
          "presence": 19.9,
          "confidence": "alta"
        },
        "d90": {
          "matches": 1619352,
          "wins": 799790,
          "losses": 819562,
          "bans": 324133,
          "decided": 1619352,
          "wr": 49.4,
          "adjWr": 49.4,
          "pickRate": 14.3,
          "banRate": 6.3,
          "presence": 20.6,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-08-23",
          "bucket": 1787443200,
          "matches": 72317,
          "wr": 50.3,
          "adjWr": 50.3,
          "pickRate": 18.6,
          "banRate": 14,
          "presence": 32.6,
          "partial": false
        },
        {
          "week": "2026-08-30",
          "bucket": 1788048000,
          "matches": 69611,
          "wr": 49.7,
          "adjWr": 49.7,
          "pickRate": 18,
          "banRate": 12.4,
          "presence": 30.4,
          "partial": false
        },
        {
          "week": "2026-09-06",
          "bucket": 1788652800,
          "matches": 66986,
          "wr": 49.8,
          "adjWr": 49.8,
          "pickRate": 17.6,
          "banRate": 10.4,
          "presence": 28,
          "partial": false
        },
        {
          "week": "2026-09-13",
          "bucket": 1789257600,
          "matches": 59207,
          "wr": 49.3,
          "adjWr": 49.3,
          "pickRate": 16.9,
          "banRate": 9,
          "presence": 25.9,
          "partial": false
        },
        {
          "week": "2026-09-20",
          "bucket": 1789862400,
          "matches": 59916,
          "wr": 49.1,
          "adjWr": 49.1,
          "pickRate": 16.5,
          "banRate": 9.2,
          "presence": 25.7,
          "partial": false
        },
        {
          "week": "2026-09-27",
          "bucket": 1790467200,
          "matches": 89131,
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
          "matches": 108683,
          "wr": 46.7,
          "adjWr": 46.7,
          "pickRate": 12.6,
          "banRate": 7.9,
          "presence": 20.5,
          "partial": false
        },
        {
          "week": "2026-10-11",
          "bucket": 1791676800,
          "matches": 143513,
          "wr": 48.4,
          "adjWr": 48.4,
          "pickRate": 12.5,
          "banRate": 7.2,
          "presence": 19.7,
          "partial": false
        },
        {
          "week": "2026-10-18",
          "bucket": 1792281600,
          "matches": 173330,
          "wr": 48.4,
          "adjWr": 48.4,
          "pickRate": 11.8,
          "banRate": 7,
          "presence": 18.8,
          "partial": false
        },
        {
          "week": "2026-10-25",
          "bucket": 1792886400,
          "matches": 196842,
          "wr": 48.6,
          "adjWr": 48.6,
          "pickRate": 12.2,
          "banRate": 6.3,
          "presence": 18.5,
          "partial": false
        },
        {
          "week": "2026-11-01",
          "bucket": 1793491200,
          "matches": 247774,
          "wr": 50.8,
          "adjWr": 50.8,
          "pickRate": 15,
          "banRate": 5.5,
          "presence": 20.5,
          "partial": false
        },
        {
          "week": "2026-11-08",
          "bucket": 1794096000,
          "matches": 234440,
          "wr": 51,
          "adjWr": 51,
          "pickRate": 15.2,
          "banRate": 5.9,
          "presence": 21.1,
          "partial": false
        },
        {
          "week": "2026-11-15",
          "bucket": 1794700800,
          "matches": 65231,
          "wr": 50.6,
          "adjWr": 50.6,
          "pickRate": 15.4,
          "banRate": 6,
          "presence": 21.4,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": 1.7,
        "wrDelta": 2,
        "presence": 21.1,
        "previousPresence": 19.4,
        "wr": 51,
        "matches": 234440,
        "weeks": 12,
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
            "matches": 41205,
            "confidence": "alta"
          },
          {
            "name": "Sinclair",
            "slug": "sinclair",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/magician_card.webp",
            "wr": 55.9,
            "delta": 5.9,
            "matches": 31067,
            "confidence": "alta"
          },
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 55.8,
            "delta": 5.8,
            "matches": 39267,
            "confidence": "alta"
          }
        ],
        "weak": [
          {
            "name": "Rat King",
            "slug": "rat-king",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp",
            "wr": 42.3,
            "delta": -7.7,
            "matches": 118884,
            "confidence": "alta"
          },
          {
            "name": "Seven",
            "slug": "seven",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp",
            "wr": 42.7,
            "delta": -7.3,
            "matches": 108926,
            "confidence": "alta"
          },
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 42.7,
            "delta": -7.3,
            "matches": 119250,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 58.9,
          "delta": 5.6,
          "expected": 53.3,
          "matches": 5237,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 56.1,
          "delta": 3.5,
          "expected": 52.7,
          "matches": 29303,
          "confidence": "alta",
          "name": "Paige",
          "slug": "paige",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp"
        },
        {
          "wr": 53.9,
          "delta": 3.3,
          "expected": 50.7,
          "matches": 21711,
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
          "matches": 501403,
          "wins": 224035,
          "losses": 277368,
          "bans": 21825,
          "decided": 501403,
          "wr": 44.7,
          "adjWr": 44.7,
          "pickRate": 38.1,
          "banRate": 2.5,
          "presence": 40.6,
          "confidence": "alta"
        },
        "d30": {
          "matches": 2494413,
          "wins": 1114394,
          "losses": 1380019,
          "bans": 133747,
          "decided": 2494413,
          "wr": 44.7,
          "adjWr": 44.7,
          "pickRate": 38.1,
          "banRate": 3.1,
          "presence": 41.2,
          "confidence": "alta"
        },
        "d90": {
          "matches": 4506614,
          "wins": 2038298,
          "losses": 2468316,
          "bans": 165844,
          "decided": 4506614,
          "wr": 45.2,
          "adjWr": 45.2,
          "pickRate": 39.8,
          "banRate": 3.2,
          "presence": 43,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-08-23",
          "bucket": 1787443200,
          "matches": 167219,
          "wr": 45.2,
          "adjWr": 45.2,
          "pickRate": 43,
          "banRate": 2.8,
          "presence": 45.8,
          "partial": false
        },
        {
          "week": "2026-08-30",
          "bucket": 1788048000,
          "matches": 165361,
          "wr": 45.3,
          "adjWr": 45.3,
          "pickRate": 42.7,
          "banRate": 3,
          "presence": 45.7,
          "partial": false
        },
        {
          "week": "2026-09-06",
          "bucket": 1788652800,
          "matches": 160483,
          "wr": 44.8,
          "adjWr": 44.8,
          "pickRate": 42.1,
          "banRate": 3,
          "presence": 45.1,
          "partial": false
        },
        {
          "week": "2026-09-13",
          "bucket": 1789257600,
          "matches": 140683,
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
          "matches": 143833,
          "wr": 45.8,
          "adjWr": 45.8,
          "pickRate": 39.6,
          "banRate": 2.8,
          "presence": 42.4,
          "partial": false
        },
        {
          "week": "2026-09-27",
          "bucket": 1790467200,
          "matches": 250865,
          "wr": 46.3,
          "adjWr": 46.3,
          "pickRate": 43.5,
          "banRate": 3.1,
          "presence": 46.6,
          "partial": false
        },
        {
          "week": "2026-10-04",
          "bucket": 1791072000,
          "matches": 378178,
          "wr": 47,
          "adjWr": 47,
          "pickRate": 43.8,
          "banRate": 3.5,
          "presence": 47.3,
          "partial": false
        },
        {
          "week": "2026-10-11",
          "bucket": 1791676800,
          "matches": 477572,
          "wr": 46.2,
          "adjWr": 46.2,
          "pickRate": 41.5,
          "banRate": 4.2,
          "presence": 45.7,
          "partial": false
        },
        {
          "week": "2026-10-18",
          "bucket": 1792281600,
          "matches": 583302,
          "wr": 44.5,
          "adjWr": 44.5,
          "pickRate": 39.8,
          "banRate": 4.1,
          "presence": 43.9,
          "partial": false
        },
        {
          "week": "2026-10-25",
          "bucket": 1792886400,
          "matches": 601604,
          "wr": 44.8,
          "adjWr": 44.8,
          "pickRate": 37.4,
          "banRate": 3.7,
          "presence": 41.1,
          "partial": false
        },
        {
          "week": "2026-11-01",
          "bucket": 1793491200,
          "matches": 623788,
          "wr": 44.7,
          "adjWr": 44.7,
          "pickRate": 37.7,
          "banRate": 2.7,
          "presence": 40.4,
          "partial": false
        },
        {
          "week": "2026-11-08",
          "bucket": 1794096000,
          "matches": 583700,
          "wr": 44.7,
          "adjWr": 44.7,
          "pickRate": 37.9,
          "banRate": 2.6,
          "presence": 40.5,
          "partial": false
        },
        {
          "week": "2026-11-15",
          "bucket": 1794700800,
          "matches": 162492,
          "wr": 44.7,
          "adjWr": 44.7,
          "pickRate": 38.5,
          "banRate": 2.5,
          "presence": 41,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": -2.3,
        "wrDelta": -0.3,
        "presence": 40.5,
        "previousPresence": 42.8,
        "wr": 44.7,
        "matches": 583700,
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
            "matches": 103488,
            "confidence": "alta"
          },
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 50.9,
            "delta": 0.9,
            "matches": 188118,
            "confidence": "alta"
          },
          {
            "name": "Shiv",
            "slug": "shiv",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/shiv_card.webp",
            "wr": 50.3,
            "delta": 0.3,
            "matches": 203978,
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
            "matches": 376318,
            "confidence": "alta"
          },
          {
            "name": "Rat King",
            "slug": "rat-king",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp",
            "wr": 38.3,
            "delta": -11.7,
            "matches": 287340,
            "confidence": "alta"
          },
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 39,
            "delta": -11,
            "matches": 211780,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 52.7,
          "delta": 1.5,
          "expected": 51.2,
          "matches": 152139,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 51.5,
          "delta": 0.8,
          "expected": 50.7,
          "matches": 207781,
          "confidence": "alta",
          "name": "Rat King",
          "slug": "rat-king",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp"
        },
        {
          "wr": 51.1,
          "delta": 0.6,
          "expected": 50.6,
          "matches": 152525,
          "confidence": "alta",
          "name": "Paige",
          "slug": "paige",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp"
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
          "matches": 150316,
          "wins": 64247,
          "losses": 86069,
          "bans": 7341,
          "decided": 150316,
          "wr": 42.7,
          "adjWr": 42.7,
          "pickRate": 11.4,
          "banRate": 0.8,
          "presence": 12.2,
          "confidence": "alta"
        },
        "d30": {
          "matches": 780899,
          "wins": 342032,
          "losses": 438867,
          "bans": 45107,
          "decided": 780899,
          "wr": 43.8,
          "adjWr": 43.8,
          "pickRate": 11.9,
          "banRate": 1.1,
          "presence": 13,
          "confidence": "alta"
        },
        "d90": {
          "matches": 1474894,
          "wins": 650086,
          "losses": 824808,
          "bans": 59802,
          "decided": 1474894,
          "wr": 44.1,
          "adjWr": 44.1,
          "pickRate": 13,
          "banRate": 1.2,
          "presence": 14.2,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-08-23",
          "bucket": 1787443200,
          "matches": 69694,
          "wr": 44.4,
          "adjWr": 44.4,
          "pickRate": 17.9,
          "banRate": 3,
          "presence": 20.9,
          "partial": false
        },
        {
          "week": "2026-08-30",
          "bucket": 1788048000,
          "matches": 65708,
          "wr": 43.7,
          "adjWr": 43.7,
          "pickRate": 16.9,
          "banRate": 2.6,
          "presence": 19.5,
          "partial": false
        },
        {
          "week": "2026-09-06",
          "bucket": 1788652800,
          "matches": 63807,
          "wr": 43.6,
          "adjWr": 43.6,
          "pickRate": 16.7,
          "banRate": 2.2,
          "presence": 18.9,
          "partial": false
        },
        {
          "week": "2026-09-13",
          "bucket": 1789257600,
          "matches": 56138,
          "wr": 43.8,
          "adjWr": 43.8,
          "pickRate": 16,
          "banRate": 1.8,
          "presence": 17.8,
          "partial": false
        },
        {
          "week": "2026-09-20",
          "bucket": 1789862400,
          "matches": 58636,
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
          "matches": 89511,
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
          "matches": 115756,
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
          "matches": 128832,
          "wr": 44.7,
          "adjWr": 44.7,
          "pickRate": 11.2,
          "banRate": 1.6,
          "presence": 12.8,
          "partial": false
        },
        {
          "week": "2026-10-18",
          "bucket": 1792281600,
          "matches": 151654,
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
          "matches": 180560,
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
          "matches": 232392,
          "wr": 43.6,
          "adjWr": 43.6,
          "pickRate": 14,
          "banRate": 1,
          "presence": 15,
          "partial": false
        },
        {
          "week": "2026-11-08",
          "bucket": 1794096000,
          "matches": 184364,
          "wr": 43.1,
          "adjWr": 43.1,
          "pickRate": 12,
          "banRate": 0.9,
          "presence": 12.9,
          "partial": false
        },
        {
          "week": "2026-11-15",
          "bucket": 1794700800,
          "matches": 47026,
          "wr": 42.6,
          "adjWr": 42.6,
          "pickRate": 11.1,
          "banRate": 0.9,
          "presence": 12,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": -0.1,
        "wrDelta": -1.3,
        "presence": 12.9,
        "previousPresence": 13,
        "wr": 43.1,
        "matches": 184364,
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
            "wr": 36.6,
            "delta": -13.4,
            "matches": 101258,
            "confidence": "alta"
          },
          {
            "name": "Rat King",
            "slug": "rat-king",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp",
            "wr": 37.9,
            "delta": -12.1,
            "matches": 89042,
            "confidence": "alta"
          },
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 37.9,
            "delta": -12.1,
            "matches": 88951,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 51.8,
          "delta": 1.1,
          "expected": 50.7,
          "matches": 58193,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 51,
          "delta": 1,
          "expected": 50,
          "matches": 37336,
          "confidence": "alta",
          "name": "Paige",
          "slug": "paige",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp"
        },
        {
          "wr": 50.4,
          "delta": 0.3,
          "expected": 50.1,
          "matches": 61310,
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
          "matches": 198231,
          "wins": 94802,
          "losses": 103429,
          "bans": 38245,
          "decided": 198231,
          "wr": 47.8,
          "adjWr": 47.8,
          "pickRate": 15.1,
          "banRate": 4.4,
          "presence": 19.5,
          "confidence": "alta"
        },
        "d30": {
          "matches": 1143629,
          "wins": 561180,
          "losses": 582449,
          "bans": 270700,
          "decided": 1143629,
          "wr": 49.1,
          "adjWr": 49.1,
          "pickRate": 17.5,
          "banRate": 6.3,
          "presence": 23.8,
          "confidence": "alta"
        },
        "d90": {
          "matches": 2415942,
          "wins": 1213255,
          "losses": 1202687,
          "bans": 347393,
          "decided": 2415942,
          "wr": 50.2,
          "adjWr": 50.2,
          "pickRate": 21.3,
          "banRate": 6.8,
          "presence": 28.1,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-08-23",
          "bucket": 1787443200,
          "matches": 126774,
          "wr": 52.5,
          "adjWr": 52.5,
          "pickRate": 32.6,
          "banRate": 9.1,
          "presence": 41.7,
          "partial": false
        },
        {
          "week": "2026-08-30",
          "bucket": 1788048000,
          "matches": 125959,
          "wr": 52.6,
          "adjWr": 52.6,
          "pickRate": 32.5,
          "banRate": 9.5,
          "presence": 42,
          "partial": false
        },
        {
          "week": "2026-09-06",
          "bucket": 1788652800,
          "matches": 125364,
          "wr": 52.7,
          "adjWr": 52.7,
          "pickRate": 32.9,
          "banRate": 10.2,
          "presence": 43.1,
          "partial": false
        },
        {
          "week": "2026-09-13",
          "bucket": 1789257600,
          "matches": 114906,
          "wr": 52.5,
          "adjWr": 52.5,
          "pickRate": 32.7,
          "banRate": 10.4,
          "presence": 43.1,
          "partial": false
        },
        {
          "week": "2026-09-20",
          "bucket": 1789862400,
          "matches": 116547,
          "wr": 53.6,
          "adjWr": 53.6,
          "pickRate": 32.1,
          "banRate": 10.3,
          "presence": 42.4,
          "partial": false
        },
        {
          "week": "2026-09-27",
          "bucket": 1790467200,
          "matches": 176228,
          "wr": 51.3,
          "adjWr": 51.3,
          "pickRate": 30.6,
          "banRate": 10.3,
          "presence": 40.9,
          "partial": false
        },
        {
          "week": "2026-10-04",
          "bucket": 1791072000,
          "matches": 185008,
          "wr": 48.3,
          "adjWr": 48.3,
          "pickRate": 21.4,
          "banRate": 10.1,
          "presence": 31.5,
          "partial": false
        },
        {
          "week": "2026-10-11",
          "bucket": 1791676800,
          "matches": 217584,
          "wr": 49.3,
          "adjWr": 49.3,
          "pickRate": 18.9,
          "banRate": 9,
          "presence": 27.9,
          "partial": false
        },
        {
          "week": "2026-10-18",
          "bucket": 1792281600,
          "matches": 268434,
          "wr": 51,
          "adjWr": 51,
          "pickRate": 18.3,
          "banRate": 8.6,
          "presence": 26.9,
          "partial": false
        },
        {
          "week": "2026-10-25",
          "bucket": 1792886400,
          "matches": 338822,
          "wr": 50.4,
          "adjWr": 50.4,
          "pickRate": 21.1,
          "banRate": 8.1,
          "presence": 29.2,
          "partial": false
        },
        {
          "week": "2026-11-01",
          "bucket": 1793491200,
          "matches": 267859,
          "wr": 47,
          "adjWr": 47,
          "pickRate": 16.2,
          "banRate": 5.6,
          "presence": 21.8,
          "partial": false
        },
        {
          "week": "2026-11-08",
          "bucket": 1794096000,
          "matches": 235154,
          "wr": 47.8,
          "adjWr": 47.8,
          "pickRate": 15.3,
          "banRate": 4.7,
          "presence": 20,
          "partial": false
        },
        {
          "week": "2026-11-15",
          "bucket": 1794700800,
          "matches": 62836,
          "wr": 47.9,
          "adjWr": 47.9,
          "pickRate": 14.9,
          "banRate": 4.2,
          "presence": 19.1,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": -6.4,
        "wrDelta": -1.6,
        "presence": 20,
        "previousPresence": 26.5,
        "wr": 47.8,
        "matches": 235154,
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
            "matches": 78438,
            "confidence": "alta"
          },
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 56.1,
            "delta": 6.1,
            "matches": 50471,
            "confidence": "alta"
          },
          {
            "name": "Sinclair",
            "slug": "sinclair",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/magician_card.webp",
            "wr": 56.1,
            "delta": 6.1,
            "matches": 54483,
            "confidence": "alta"
          }
        ],
        "weak": [
          {
            "name": "Baba",
            "slug": "baba",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/baba_card.webp",
            "wr": 44.1,
            "delta": -5.9,
            "matches": 52930,
            "confidence": "alta"
          },
          {
            "name": "Graves",
            "slug": "graves",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp",
            "wr": 44.1,
            "delta": -5.9,
            "matches": 185558,
            "confidence": "alta"
          },
          {
            "name": "Seven",
            "slug": "seven",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp",
            "wr": 44.5,
            "delta": -5.5,
            "matches": 138379,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 57.9,
          "delta": 4.7,
          "expected": 53.2,
          "matches": 52881,
          "confidence": "alta",
          "name": "Rat King",
          "slug": "rat-king",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp"
        },
        {
          "wr": 56.9,
          "delta": 3.9,
          "expected": 53.1,
          "matches": 50514,
          "confidence": "alta",
          "name": "Paige",
          "slug": "paige",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp"
        },
        {
          "wr": 57.6,
          "delta": 3.9,
          "expected": 53.7,
          "matches": 73451,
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
          "matches": 320554,
          "wins": 163684,
          "losses": 156870,
          "bans": 63924,
          "decided": 320554,
          "wr": 51.1,
          "adjWr": 51.1,
          "pickRate": 24.4,
          "banRate": 7.4,
          "presence": 31.8,
          "confidence": "alta"
        },
        "d30": {
          "matches": 2362816,
          "wins": 1208872,
          "losses": 1153944,
          "bans": 202962,
          "decided": 2362816,
          "wr": 51.2,
          "adjWr": 51.2,
          "pickRate": 36.1,
          "banRate": 4.7,
          "presence": 40.8,
          "confidence": "alta"
        },
        "d90": {
          "matches": 2354191,
          "wins": 1204387,
          "losses": 1149804,
          "bans": 202962,
          "decided": 2354191,
          "wr": 51.2,
          "adjWr": 51.2,
          "pickRate": 20.8,
          "banRate": 4,
          "presence": 24.8,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-10-18",
          "bucket": 1792281600,
          "matches": 657831,
          "wr": 51.3,
          "adjWr": 51.3,
          "pickRate": 44.9,
          "banRate": 0,
          "presence": 44.9,
          "partial": false
        },
        {
          "week": "2026-10-25",
          "bucket": 1792886400,
          "matches": 741167,
          "wr": 52,
          "adjWr": 52,
          "pickRate": 46.1,
          "banRate": 1.2,
          "presence": 47.3,
          "partial": false
        },
        {
          "week": "2026-11-01",
          "bucket": 1793491200,
          "matches": 470345,
          "wr": 49.9,
          "adjWr": 49.9,
          "pickRate": 28.4,
          "banRate": 7.2,
          "presence": 35.6,
          "partial": false
        },
        {
          "week": "2026-11-08",
          "bucket": 1794096000,
          "matches": 381200,
          "wr": 50.7,
          "adjWr": 50.7,
          "pickRate": 24.8,
          "banRate": 7.5,
          "presence": 32.3,
          "partial": false
        },
        {
          "week": "2026-11-15",
          "bucket": 1794700800,
          "matches": 103648,
          "wr": 51.3,
          "adjWr": 51.3,
          "pickRate": 24.5,
          "banRate": 7.3,
          "presence": 31.8,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": -10.3,
        "wrDelta": -0.4,
        "presence": 32.3,
        "previousPresence": 42.6,
        "wr": 50.7,
        "matches": 381200,
        "weeks": 4,
        "previousWeeks": 3
      },
      "counters": {
        "strong": [
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 57.5,
            "delta": 7.5,
            "matches": 44094,
            "confidence": "alta"
          },
          {
            "name": "Mina",
            "slug": "mina",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/vampirebat_card.webp",
            "wr": 57.1,
            "delta": 7.1,
            "matches": 132838,
            "confidence": "alta"
          },
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 56.5,
            "delta": 6.5,
            "matches": 75783,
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
            "matches": 174566,
            "confidence": "alta"
          },
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 45.7,
            "delta": -4.3,
            "matches": 141230,
            "confidence": "alta"
          },
          {
            "name": "Baba",
            "slug": "baba",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/baba_card.webp",
            "wr": 45.8,
            "delta": -4.2,
            "matches": 59996,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 56.4,
          "delta": 3.9,
          "expected": 52.5,
          "matches": 36785,
          "confidence": "alta",
          "name": "Baba",
          "slug": "baba",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/baba_card.webp"
        },
        {
          "wr": 56.6,
          "delta": 3.8,
          "expected": 52.9,
          "matches": 10993,
          "confidence": "alta",
          "name": "Kelvin",
          "slug": "kelvin",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/kelvin_card.webp"
        },
        {
          "wr": 58,
          "delta": 3.8,
          "expected": 54.2,
          "matches": 88076,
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
          "matches": 399860,
          "wins": 225012,
          "losses": 174848,
          "bans": 16290,
          "decided": 399860,
          "wr": 56.3,
          "adjWr": 56.3,
          "pickRate": 30.4,
          "banRate": 1.9,
          "presence": 32.3,
          "confidence": "alta"
        },
        "d30": {
          "matches": 1902753,
          "wins": 1065317,
          "losses": 837436,
          "bans": 98308,
          "decided": 1902753,
          "wr": 56,
          "adjWr": 56,
          "pickRate": 29.1,
          "banRate": 2.3,
          "presence": 31.4,
          "confidence": "alta"
        },
        "d90": {
          "matches": 3595442,
          "wins": 2010379,
          "losses": 1585063,
          "bans": 121197,
          "decided": 3595442,
          "wr": 55.9,
          "adjWr": 55.9,
          "pickRate": 31.7,
          "banRate": 2.4,
          "presence": 34.1,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-08-23",
          "bucket": 1787443200,
          "matches": 128963,
          "wr": 53.8,
          "adjWr": 53.8,
          "pickRate": 33.2,
          "banRate": 1.3,
          "presence": 34.5,
          "partial": false
        },
        {
          "week": "2026-08-30",
          "bucket": 1788048000,
          "matches": 130699,
          "wr": 54.3,
          "adjWr": 54.3,
          "pickRate": 33.7,
          "banRate": 1.2,
          "presence": 34.9,
          "partial": false
        },
        {
          "week": "2026-09-06",
          "bucket": 1788652800,
          "matches": 131565,
          "wr": 54.3,
          "adjWr": 54.3,
          "pickRate": 34.5,
          "banRate": 1.2,
          "presence": 35.7,
          "partial": false
        },
        {
          "week": "2026-09-13",
          "bucket": 1789257600,
          "matches": 129347,
          "wr": 55.1,
          "adjWr": 55.1,
          "pickRate": 36.8,
          "banRate": 1,
          "presence": 37.8,
          "partial": false
        },
        {
          "week": "2026-09-20",
          "bucket": 1789862400,
          "matches": 143440,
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
          "matches": 223584,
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
          "matches": 318812,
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
          "matches": 379152,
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
          "matches": 426692,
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
          "matches": 438811,
          "wr": 55.3,
          "adjWr": 55.3,
          "pickRate": 27.3,
          "banRate": 2.6,
          "presence": 29.9,
          "partial": false
        },
        {
          "week": "2026-11-01",
          "bucket": 1793491200,
          "matches": 488671,
          "wr": 56.5,
          "adjWr": 56.5,
          "pickRate": 29.5,
          "banRate": 2,
          "presence": 31.5,
          "partial": false
        },
        {
          "week": "2026-11-08",
          "bucket": 1794096000,
          "matches": 468944,
          "wr": 56.4,
          "adjWr": 56.4,
          "pickRate": 30.5,
          "banRate": 2,
          "presence": 32.5,
          "partial": false
        },
        {
          "week": "2026-11-15",
          "bucket": 1794700800,
          "matches": 129784,
          "wr": 56.2,
          "adjWr": 56.2,
          "pickRate": 30.7,
          "banRate": 1.8,
          "presence": 32.5,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": 0.1,
        "wrDelta": 0.4,
        "presence": 32.5,
        "previousPresence": 32.4,
        "wr": 56.4,
        "matches": 468944,
        "weeks": 12,
        "previousWeeks": 4
      },
      "counters": {
        "strong": [
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 62.1,
            "delta": 12.1,
            "matches": 88951,
            "confidence": "alta"
          },
          {
            "name": "Shiv",
            "slug": "shiv",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/shiv_card.webp",
            "wr": 61.3,
            "delta": 11.3,
            "matches": 175190,
            "confidence": "alta"
          },
          {
            "name": "Mina",
            "slug": "mina",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/vampirebat_card.webp",
            "wr": 61,
            "delta": 11,
            "matches": 211780,
            "confidence": "alta"
          }
        ],
        "weak": []
      },
      "synergies": [
        {
          "wr": 63.6,
          "delta": 7.1,
          "expected": 56.6,
          "matches": 139649,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 61.2,
          "delta": 6,
          "expected": 55.2,
          "matches": 17471,
          "confidence": "alta",
          "name": "Kelvin",
          "slug": "kelvin",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/kelvin_card.webp"
        },
        {
          "wr": 59.7,
          "delta": 5.8,
          "expected": 53.9,
          "matches": 25385,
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
          "matches": 458902,
          "wins": 216500,
          "losses": 242402,
          "bans": 19312,
          "decided": 458902,
          "wr": 47.2,
          "adjWr": 47.2,
          "pickRate": 34.9,
          "banRate": 2.2,
          "presence": 37.1,
          "confidence": "alta"
        },
        "d30": {
          "matches": 1846318,
          "wins": 859465,
          "losses": 986853,
          "bans": 74066,
          "decided": 1846318,
          "wr": 46.6,
          "adjWr": 46.6,
          "pickRate": 28.2,
          "banRate": 1.7,
          "presence": 29.9,
          "confidence": "alta"
        },
        "d90": {
          "matches": 3287693,
          "wins": 1528457,
          "losses": 1759236,
          "bans": 89121,
          "decided": 3287693,
          "wr": 46.5,
          "adjWr": 46.5,
          "pickRate": 29,
          "banRate": 1.7,
          "presence": 30.7,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-08-23",
          "bucket": 1787443200,
          "matches": 144541,
          "wr": 47,
          "adjWr": 47,
          "pickRate": 37.2,
          "banRate": 2.2,
          "presence": 39.4,
          "partial": false
        },
        {
          "week": "2026-08-30",
          "bucket": 1788048000,
          "matches": 147322,
          "wr": 47.3,
          "adjWr": 47.3,
          "pickRate": 38,
          "banRate": 2.8,
          "presence": 40.8,
          "partial": false
        },
        {
          "week": "2026-09-06",
          "bucket": 1788652800,
          "matches": 149654,
          "wr": 46.7,
          "adjWr": 46.7,
          "pickRate": 39.2,
          "banRate": 3.3,
          "presence": 42.5,
          "partial": false
        },
        {
          "week": "2026-09-13",
          "bucket": 1789257600,
          "matches": 124124,
          "wr": 46.2,
          "adjWr": 46.2,
          "pickRate": 35.3,
          "banRate": 2.6,
          "presence": 37.9,
          "partial": false
        },
        {
          "week": "2026-09-20",
          "bucket": 1789862400,
          "matches": 118095,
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
          "matches": 175994,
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
          "matches": 222938,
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
          "matches": 269738,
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
          "matches": 343278,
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
          "matches": 393975,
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
          "matches": 469373,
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
          "matches": 521998,
          "wr": 47,
          "adjWr": 47,
          "pickRate": 33.9,
          "banRate": 2,
          "presence": 35.9,
          "partial": false
        },
        {
          "week": "2026-11-15",
          "bucket": 1794700800,
          "matches": 149891,
          "wr": 47.2,
          "adjWr": 47.2,
          "pickRate": 35.5,
          "banRate": 2.6,
          "presence": 38.1,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": 9.4,
        "wrDelta": 0.7,
        "presence": 35.9,
        "previousPresence": 26.5,
        "wr": 47,
        "matches": 521998,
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
            "matches": 59303,
            "confidence": "alta"
          },
          {
            "name": "Sinclair",
            "slug": "sinclair",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/magician_card.webp",
            "wr": 51.8,
            "delta": 1.8,
            "matches": 68105,
            "confidence": "alta"
          },
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 51.7,
            "delta": 1.7,
            "matches": 157867,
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
            "matches": 255462,
            "confidence": "alta"
          },
          {
            "name": "Rat King",
            "slug": "rat-king",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp",
            "wr": 40,
            "delta": -10,
            "matches": 218957,
            "confidence": "alta"
          },
          {
            "name": "Victor",
            "slug": "victor",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/frank_card.webp",
            "wr": 40.5,
            "delta": -9.5,
            "matches": 126980,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 54.4,
          "delta": 2.5,
          "expected": 51.9,
          "matches": 106978,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 51.5,
          "delta": 1,
          "expected": 50.5,
          "matches": 117894,
          "confidence": "alta",
          "name": "Victor",
          "slug": "victor",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/frank_card.webp"
        },
        {
          "wr": 51.6,
          "delta": 0.8,
          "expected": 50.8,
          "matches": 104051,
          "confidence": "alta",
          "name": "Seven",
          "slug": "seven",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp"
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
          "matches": 260786,
          "wins": 115007,
          "losses": 145779,
          "bans": 8276,
          "decided": 260786,
          "wr": 44.1,
          "adjWr": 44.1,
          "pickRate": 19.8,
          "banRate": 1,
          "presence": 20.8,
          "confidence": "alta"
        },
        "d30": {
          "matches": 1184952,
          "wins": 524490,
          "losses": 660462,
          "bans": 48297,
          "decided": 1184952,
          "wr": 44.3,
          "adjWr": 44.3,
          "pickRate": 18.1,
          "banRate": 1.1,
          "presence": 19.2,
          "confidence": "alta"
        },
        "d90": {
          "matches": 2267014,
          "wins": 1014816,
          "losses": 1252198,
          "bans": 62161,
          "decided": 2267014,
          "wr": 44.8,
          "adjWr": 44.8,
          "pickRate": 20,
          "banRate": 1.2,
          "presence": 21.2,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-08-23",
          "bucket": 1787443200,
          "matches": 105290,
          "wr": 45.8,
          "adjWr": 45.8,
          "pickRate": 27.1,
          "banRate": 3.1,
          "presence": 30.2,
          "partial": false
        },
        {
          "week": "2026-08-30",
          "bucket": 1788048000,
          "matches": 102954,
          "wr": 45.6,
          "adjWr": 45.6,
          "pickRate": 26.6,
          "banRate": 2.9,
          "presence": 29.5,
          "partial": false
        },
        {
          "week": "2026-09-06",
          "bucket": 1788652800,
          "matches": 98826,
          "wr": 45.8,
          "adjWr": 45.8,
          "pickRate": 25.9,
          "banRate": 2.4,
          "presence": 28.3,
          "partial": false
        },
        {
          "week": "2026-09-13",
          "bucket": 1789257600,
          "matches": 86354,
          "wr": 46.1,
          "adjWr": 46.1,
          "pickRate": 24.6,
          "banRate": 2.2,
          "presence": 26.8,
          "partial": false
        },
        {
          "week": "2026-09-20",
          "bucket": 1789862400,
          "matches": 89974,
          "wr": 46.3,
          "adjWr": 46.3,
          "pickRate": 24.8,
          "banRate": 1.7,
          "presence": 26.5,
          "partial": false
        },
        {
          "week": "2026-09-27",
          "bucket": 1790467200,
          "matches": 144682,
          "wr": 45.2,
          "adjWr": 45.2,
          "pickRate": 25.1,
          "banRate": 1.8,
          "presence": 26.9,
          "partial": false
        },
        {
          "week": "2026-10-04",
          "bucket": 1791072000,
          "matches": 181322,
          "wr": 44.5,
          "adjWr": 44.5,
          "pickRate": 21,
          "banRate": 1.7,
          "presence": 22.7,
          "partial": false
        },
        {
          "week": "2026-10-11",
          "bucket": 1791676800,
          "matches": 202821,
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
          "matches": 237124,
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
          "matches": 265290,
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
          "matches": 318567,
          "wr": 44.4,
          "adjWr": 44.4,
          "pickRate": 19.2,
          "banRate": 1,
          "presence": 20.2,
          "partial": false
        },
        {
          "week": "2026-11-08",
          "bucket": 1794096000,
          "matches": 303994,
          "wr": 44.2,
          "adjWr": 44.2,
          "pickRate": 19.7,
          "banRate": 1,
          "presence": 20.7,
          "partial": false
        },
        {
          "week": "2026-11-15",
          "bucket": 1794700800,
          "matches": 84127,
          "wr": 43.9,
          "adjWr": 43.9,
          "pickRate": 19.9,
          "banRate": 0.9,
          "presence": 20.8,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": 2,
        "wrDelta": -0.2,
        "presence": 20.7,
        "previousPresence": 18.7,
        "wr": 44.2,
        "matches": 303994,
        "weeks": 12,
        "previousWeeks": 4
      },
      "counters": {
        "strong": [
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 50.4,
            "delta": 0.4,
            "matches": 52580,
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
            "matches": 170502,
            "confidence": "alta"
          },
          {
            "name": "Rat King",
            "slug": "rat-king",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp",
            "wr": 38.3,
            "delta": -11.7,
            "matches": 163329,
            "confidence": "alta"
          },
          {
            "name": "Seven",
            "slug": "seven",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp",
            "wr": 39.4,
            "delta": -10.6,
            "matches": 119027,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 52,
          "delta": 1,
          "expected": 51,
          "matches": 87551,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 49.7,
          "delta": 0.1,
          "expected": 49.7,
          "matches": 27558,
          "confidence": "alta",
          "name": "Kelvin",
          "slug": "kelvin",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/kelvin_card.webp"
        },
        {
          "wr": 50.5,
          "delta": 0,
          "expected": 50.5,
          "matches": 82934,
          "confidence": "alta",
          "name": "Rat King",
          "slug": "rat-king",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp"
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
          "matches": 511960,
          "wins": 278072,
          "losses": 233888,
          "bans": 22554,
          "decided": 511960,
          "wr": 54.3,
          "adjWr": 54.3,
          "pickRate": 38.9,
          "banRate": 2.6,
          "presence": 41.5,
          "confidence": "alta"
        },
        "d30": {
          "matches": 3142413,
          "wins": 1734038,
          "losses": 1408375,
          "bans": 70888,
          "decided": 3142413,
          "wr": 55.2,
          "adjWr": 55.2,
          "pickRate": 48,
          "banRate": 1.7,
          "presence": 49.7,
          "confidence": "alta"
        },
        "d90": {
          "matches": 4994793,
          "wins": 2802474,
          "losses": 2192319,
          "bans": 70888,
          "decided": 4994793,
          "wr": 56.1,
          "adjWr": 56.1,
          "pickRate": 44.1,
          "banRate": 1.4,
          "presence": 45.5,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-09-27",
          "bucket": 1790467200,
          "matches": 146935,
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
          "matches": 781621,
          "wr": 58,
          "adjWr": 58,
          "pickRate": 90.6,
          "banRate": 0,
          "presence": 90.6,
          "partial": false
        },
        {
          "week": "2026-10-11",
          "bucket": 1791676800,
          "matches": 821193,
          "wr": 56.9,
          "adjWr": 56.9,
          "pickRate": 71.3,
          "banRate": 0,
          "presence": 71.3,
          "partial": false
        },
        {
          "week": "2026-10-18",
          "bucket": 1792281600,
          "matches": 835537,
          "wr": 56.3,
          "adjWr": 56.3,
          "pickRate": 57,
          "banRate": 0,
          "presence": 57,
          "partial": false
        },
        {
          "week": "2026-10-25",
          "bucket": 1792886400,
          "matches": 888753,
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
          "matches": 734654,
          "wr": 54.5,
          "adjWr": 54.5,
          "pickRate": 44.3,
          "banRate": 2.5,
          "presence": 46.8,
          "partial": false
        },
        {
          "week": "2026-11-08",
          "bucket": 1794096000,
          "matches": 629659,
          "wr": 54.6,
          "adjWr": 54.6,
          "pickRate": 40.9,
          "banRate": 2.7,
          "presence": 43.6,
          "partial": false
        },
        {
          "week": "2026-11-15",
          "bucket": 1794700800,
          "matches": 156441,
          "wr": 54.3,
          "adjWr": 54.3,
          "pickRate": 37,
          "banRate": 2.4,
          "presence": 39.4,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": -14.1,
        "wrDelta": -1.2,
        "presence": 43.6,
        "previousPresence": 57.7,
        "wr": 54.6,
        "matches": 629659,
        "weeks": 7,
        "previousWeeks": 4
      },
      "counters": {
        "strong": [
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 62.1,
            "delta": 12.1,
            "matches": 89042,
            "confidence": "alta"
          },
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 61.7,
            "delta": 11.7,
            "matches": 163329,
            "confidence": "alta"
          },
          {
            "name": "Mina",
            "slug": "mina",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/vampirebat_card.webp",
            "wr": 61.7,
            "delta": 11.7,
            "matches": 287340,
            "confidence": "alta"
          }
        ],
        "weak": [
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 49.9,
            "delta": -0.1,
            "matches": 247233,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 63,
          "delta": 7.7,
          "expected": 55.3,
          "matches": 76058,
          "confidence": "alta",
          "name": "Victor",
          "slug": "victor",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/frank_card.webp"
        },
        {
          "wr": 63.4,
          "delta": 6.7,
          "expected": 56.7,
          "matches": 231642,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 60.9,
          "delta": 5.6,
          "expected": 55.3,
          "matches": 59270,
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
          "matches": 404308,
          "wins": 184280,
          "losses": 220028,
          "bans": 18533,
          "decided": 404308,
          "wr": 45.6,
          "adjWr": 45.6,
          "pickRate": 30.7,
          "banRate": 2.1,
          "presence": 32.8,
          "confidence": "alta"
        },
        "d30": {
          "matches": 2053695,
          "wins": 929232,
          "losses": 1124463,
          "bans": 125622,
          "decided": 2053695,
          "wr": 45.2,
          "adjWr": 45.2,
          "pickRate": 31.4,
          "banRate": 2.9,
          "presence": 34.3,
          "confidence": "alta"
        },
        "d90": {
          "matches": 3911210,
          "wins": 1802541,
          "losses": 2108669,
          "bans": 163920,
          "decided": 3911210,
          "wr": 46.1,
          "adjWr": 46.1,
          "pickRate": 34.5,
          "banRate": 3.2,
          "presence": 37.7,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-08-23",
          "bucket": 1787443200,
          "matches": 147626,
          "wr": 47.4,
          "adjWr": 47.4,
          "pickRate": 38,
          "banRate": 3,
          "presence": 41,
          "partial": false
        },
        {
          "week": "2026-08-30",
          "bucket": 1788048000,
          "matches": 153861,
          "wr": 47.8,
          "adjWr": 47.8,
          "pickRate": 39.7,
          "banRate": 3.2,
          "presence": 42.9,
          "partial": false
        },
        {
          "week": "2026-09-06",
          "bucket": 1788652800,
          "matches": 156829,
          "wr": 47.9,
          "adjWr": 47.9,
          "pickRate": 41.1,
          "banRate": 3.8,
          "presence": 44.9,
          "partial": false
        },
        {
          "week": "2026-09-13",
          "bucket": 1789257600,
          "matches": 143030,
          "wr": 47.3,
          "adjWr": 47.3,
          "pickRate": 40.7,
          "banRate": 4,
          "presence": 44.7,
          "partial": false
        },
        {
          "week": "2026-09-20",
          "bucket": 1789862400,
          "matches": 143260,
          "wr": 47.4,
          "adjWr": 47.4,
          "pickRate": 39.5,
          "banRate": 3.9,
          "presence": 43.4,
          "partial": false
        },
        {
          "week": "2026-09-27",
          "bucket": 1790467200,
          "matches": 256068,
          "wr": 46.5,
          "adjWr": 46.5,
          "pickRate": 44.4,
          "banRate": 4.8,
          "presence": 49.2,
          "partial": false
        },
        {
          "week": "2026-10-04",
          "bucket": 1791072000,
          "matches": 337942,
          "wr": 46.6,
          "adjWr": 46.6,
          "pickRate": 39.2,
          "banRate": 5,
          "presence": 44.2,
          "partial": false
        },
        {
          "week": "2026-10-11",
          "bucket": 1791676800,
          "matches": 401625,
          "wr": 46.7,
          "adjWr": 46.7,
          "pickRate": 34.9,
          "banRate": 4.7,
          "presence": 39.6,
          "partial": false
        },
        {
          "week": "2026-10-18",
          "bucket": 1792281600,
          "matches": 470280,
          "wr": 45.1,
          "adjWr": 45.1,
          "pickRate": 32.1,
          "banRate": 4.3,
          "presence": 36.4,
          "partial": false
        },
        {
          "week": "2026-10-25",
          "bucket": 1792886400,
          "matches": 492936,
          "wr": 45,
          "adjWr": 45,
          "pickRate": 30.7,
          "banRate": 3.5,
          "presence": 34.2,
          "partial": false
        },
        {
          "week": "2026-11-01",
          "bucket": 1793491200,
          "matches": 534591,
          "wr": 45.3,
          "adjWr": 45.3,
          "pickRate": 32.3,
          "banRate": 2.6,
          "presence": 34.9,
          "partial": false
        },
        {
          "week": "2026-11-08",
          "bucket": 1794096000,
          "matches": 481414,
          "wr": 45.4,
          "adjWr": 45.4,
          "pickRate": 31.3,
          "banRate": 2.3,
          "presence": 33.6,
          "partial": false
        },
        {
          "week": "2026-11-15",
          "bucket": 1794700800,
          "matches": 128242,
          "wr": 45.7,
          "adjWr": 45.7,
          "pickRate": 30.4,
          "banRate": 2,
          "presence": 32.4,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": -2.7,
        "wrDelta": -0.1,
        "presence": 33.6,
        "previousPresence": 36.3,
        "wr": 45.4,
        "matches": 481414,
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
            "matches": 80640,
            "confidence": "alta"
          },
          {
            "name": "Sinclair",
            "slug": "sinclair",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/magician_card.webp",
            "wr": 51.7,
            "delta": 1.7,
            "matches": 88219,
            "confidence": "alta"
          },
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 51.5,
            "delta": 1.5,
            "matches": 141943,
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
            "matches": 311436,
            "confidence": "alta"
          },
          {
            "name": "Seven",
            "slug": "seven",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp",
            "wr": 40,
            "delta": -10,
            "matches": 228838,
            "confidence": "alta"
          },
          {
            "name": "Rat King",
            "slug": "rat-king",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp",
            "wr": 40.3,
            "delta": -9.7,
            "matches": 312343,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 53,
          "delta": 1.9,
          "expected": 51.1,
          "matches": 153499,
          "confidence": "alta",
          "name": "Rat King",
          "slug": "rat-king",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp"
        },
        {
          "wr": 52.7,
          "delta": 1.7,
          "expected": 51,
          "matches": 26645,
          "confidence": "alta",
          "name": "Paige",
          "slug": "paige",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp"
        },
        {
          "wr": 51.8,
          "delta": 1.5,
          "expected": 50.3,
          "matches": 19551,
          "confidence": "alta",
          "name": "Kelvin",
          "slug": "kelvin",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/kelvin_card.webp"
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
          "matches": 465606,
          "wins": 256374,
          "losses": 209232,
          "bans": 13966,
          "decided": 465606,
          "wr": 55.1,
          "adjWr": 55.1,
          "pickRate": 35.4,
          "banRate": 1.6,
          "presence": 37,
          "confidence": "alta"
        },
        "d30": {
          "matches": 2233806,
          "wins": 1228113,
          "losses": 1005693,
          "bans": 83240,
          "decided": 2233806,
          "wr": 55,
          "adjWr": 55,
          "pickRate": 34.2,
          "banRate": 1.9,
          "presence": 36.1,
          "confidence": "alta"
        },
        "d90": {
          "matches": 3933022,
          "wins": 2165789,
          "losses": 1767233,
          "bans": 102420,
          "decided": 3933022,
          "wr": 55.1,
          "adjWr": 55.1,
          "pickRate": 34.7,
          "banRate": 2,
          "presence": 36.7,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-08-23",
          "bucket": 1787443200,
          "matches": 145160,
          "wr": 55.1,
          "adjWr": 55.1,
          "pickRate": 37.4,
          "banRate": 2.3,
          "presence": 39.7,
          "partial": false
        },
        {
          "week": "2026-08-30",
          "bucket": 1788048000,
          "matches": 140111,
          "wr": 54.8,
          "adjWr": 54.8,
          "pickRate": 36.1,
          "banRate": 1.6,
          "presence": 37.7,
          "partial": false
        },
        {
          "week": "2026-09-06",
          "bucket": 1788652800,
          "matches": 135156,
          "wr": 54.7,
          "adjWr": 54.7,
          "pickRate": 35.4,
          "banRate": 1.6,
          "presence": 37,
          "partial": false
        },
        {
          "week": "2026-09-13",
          "bucket": 1789257600,
          "matches": 123721,
          "wr": 54.7,
          "adjWr": 54.7,
          "pickRate": 35.2,
          "banRate": 1.8,
          "presence": 37,
          "partial": false
        },
        {
          "week": "2026-09-20",
          "bucket": 1789862400,
          "matches": 128685,
          "wr": 55,
          "adjWr": 55,
          "pickRate": 35.4,
          "banRate": 1.4,
          "presence": 36.8,
          "partial": false
        },
        {
          "week": "2026-09-27",
          "bucket": 1790467200,
          "matches": 207827,
          "wr": 55.2,
          "adjWr": 55.2,
          "pickRate": 36,
          "banRate": 1.7,
          "presence": 37.7,
          "partial": false
        },
        {
          "week": "2026-10-04",
          "bucket": 1791072000,
          "matches": 311128,
          "wr": 55.9,
          "adjWr": 55.9,
          "pickRate": 36.1,
          "banRate": 2,
          "presence": 38.1,
          "partial": false
        },
        {
          "week": "2026-10-11",
          "bucket": 1791676800,
          "matches": 391547,
          "wr": 55.3,
          "adjWr": 55.3,
          "pickRate": 34,
          "banRate": 2.5,
          "presence": 36.5,
          "partial": false
        },
        {
          "week": "2026-10-18",
          "bucket": 1792281600,
          "matches": 502688,
          "wr": 54.2,
          "adjWr": 54.2,
          "pickRate": 34.3,
          "banRate": 2.5,
          "presence": 36.8,
          "partial": false
        },
        {
          "week": "2026-10-25",
          "bucket": 1792886400,
          "matches": 521706,
          "wr": 54.6,
          "adjWr": 54.6,
          "pickRate": 32.4,
          "banRate": 2.2,
          "presence": 34.6,
          "partial": false
        },
        {
          "week": "2026-11-01",
          "bucket": 1793491200,
          "matches": 563971,
          "wr": 55.6,
          "adjWr": 55.6,
          "pickRate": 34,
          "banRate": 1.8,
          "presence": 35.8,
          "partial": false
        },
        {
          "week": "2026-11-08",
          "bucket": 1794096000,
          "matches": 544941,
          "wr": 55.3,
          "adjWr": 55.3,
          "pickRate": 35.4,
          "banRate": 1.7,
          "presence": 37.1,
          "partial": false
        },
        {
          "week": "2026-11-15",
          "bucket": 1794700800,
          "matches": 151137,
          "wr": 54.9,
          "adjWr": 54.9,
          "pickRate": 35.8,
          "banRate": 1.6,
          "presence": 37.4,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": 1.2,
        "wrDelta": 0.4,
        "presence": 37.1,
        "previousPresence": 35.9,
        "wr": 55.3,
        "matches": 544941,
        "weeks": 12,
        "previousWeeks": 4
      },
      "counters": {
        "strong": [
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 60.6,
            "delta": 10.6,
            "matches": 119027,
            "confidence": "alta"
          },
          {
            "name": "Rem",
            "slug": "rem",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/familiar_card.webp",
            "wr": 60,
            "delta": 10,
            "matches": 228838,
            "confidence": "alta"
          },
          {
            "name": "Shiv",
            "slug": "shiv",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/shiv_card.webp",
            "wr": 60,
            "delta": 10,
            "matches": 168871,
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
            "matches": 252162,
            "confidence": "alta"
          },
          {
            "name": "Graves",
            "slug": "graves",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp",
            "wr": 49.1,
            "delta": -0.9,
            "matches": 300877,
            "confidence": "alta"
          },
          {
            "name": "Rat King",
            "slug": "rat-king",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp",
            "wr": 49.2,
            "delta": -0.8,
            "matches": 257052,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 62.3,
          "delta": 6.1,
          "expected": 56.2,
          "matches": 161857,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 59.6,
          "delta": 5.4,
          "expected": 54.3,
          "matches": 96333,
          "confidence": "alta",
          "name": "Haze",
          "slug": "haze",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/haze_card.webp"
        },
        {
          "wr": 60.2,
          "delta": 5.4,
          "expected": 54.8,
          "matches": 97001,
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
          "matches": 408393,
          "wins": 183014,
          "losses": 225379,
          "bans": 28332,
          "decided": 408393,
          "wr": 44.8,
          "adjWr": 44.8,
          "pickRate": 31,
          "banRate": 3.3,
          "presence": 34.3,
          "confidence": "alta"
        },
        "d30": {
          "matches": 1819248,
          "wins": 816990,
          "losses": 1002258,
          "bans": 181023,
          "decided": 1819248,
          "wr": 44.9,
          "adjWr": 44.9,
          "pickRate": 27.8,
          "banRate": 4.2,
          "presence": 32,
          "confidence": "alta"
        },
        "d90": {
          "matches": 3170789,
          "wins": 1432864,
          "losses": 1737925,
          "bans": 238245,
          "decided": 3170789,
          "wr": 45.2,
          "adjWr": 45.2,
          "pickRate": 28,
          "banRate": 4.7,
          "presence": 32.7,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-08-23",
          "bucket": 1787443200,
          "matches": 115489,
          "wr": 47.3,
          "adjWr": 47.3,
          "pickRate": 29.7,
          "banRate": 5.5,
          "presence": 35.2,
          "partial": false
        },
        {
          "week": "2026-08-30",
          "bucket": 1788048000,
          "matches": 114000,
          "wr": 47.7,
          "adjWr": 47.7,
          "pickRate": 29.4,
          "banRate": 4.9,
          "presence": 34.3,
          "partial": false
        },
        {
          "week": "2026-09-06",
          "bucket": 1788652800,
          "matches": 123421,
          "wr": 47.3,
          "adjWr": 47.3,
          "pickRate": 32.4,
          "banRate": 4.4,
          "presence": 36.8,
          "partial": false
        },
        {
          "week": "2026-09-13",
          "bucket": 1789257600,
          "matches": 128450,
          "wr": 47.3,
          "adjWr": 47.3,
          "pickRate": 36.6,
          "banRate": 5,
          "presence": 41.6,
          "partial": false
        },
        {
          "week": "2026-09-20",
          "bucket": 1789862400,
          "matches": 161469,
          "wr": 45.4,
          "adjWr": 45.4,
          "pickRate": 44.5,
          "banRate": 11.1,
          "presence": 55.6,
          "partial": false
        },
        {
          "week": "2026-09-27",
          "bucket": 1790467200,
          "matches": 177207,
          "wr": 44.9,
          "adjWr": 44.9,
          "pickRate": 30.7,
          "banRate": 11.3,
          "presence": 42,
          "partial": false
        },
        {
          "week": "2026-10-04",
          "bucket": 1791072000,
          "matches": 194607,
          "wr": 42.9,
          "adjWr": 42.9,
          "pickRate": 22.6,
          "banRate": 8.6,
          "presence": 31.2,
          "partial": false
        },
        {
          "week": "2026-10-11",
          "bucket": 1791676800,
          "matches": 255051,
          "wr": 44.4,
          "adjWr": 44.4,
          "pickRate": 22.2,
          "banRate": 6.4,
          "presence": 28.6,
          "partial": false
        },
        {
          "week": "2026-10-18",
          "bucket": 1792281600,
          "matches": 333670,
          "wr": 45.1,
          "adjWr": 45.1,
          "pickRate": 22.8,
          "banRate": 5.7,
          "presence": 28.5,
          "partial": false
        },
        {
          "week": "2026-10-25",
          "bucket": 1792886400,
          "matches": 443761,
          "wr": 44.9,
          "adjWr": 44.9,
          "pickRate": 27.6,
          "banRate": 5,
          "presence": 32.6,
          "partial": false
        },
        {
          "week": "2026-11-01",
          "bucket": 1793491200,
          "matches": 472986,
          "wr": 44.8,
          "adjWr": 44.8,
          "pickRate": 28.6,
          "banRate": 3.8,
          "presence": 32.4,
          "partial": false
        },
        {
          "week": "2026-11-08",
          "bucket": 1794096000,
          "matches": 464102,
          "wr": 44.8,
          "adjWr": 44.8,
          "pickRate": 30.1,
          "banRate": 3.4,
          "presence": 33.5,
          "partial": false
        },
        {
          "week": "2026-11-15",
          "bucket": 1794700800,
          "matches": 133300,
          "wr": 45,
          "adjWr": 45,
          "pickRate": 31.6,
          "banRate": 3.1,
          "presence": 34.7,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": 3,
        "wrDelta": 0,
        "presence": 33.5,
        "previousPresence": 30.5,
        "wr": 44.8,
        "matches": 464102,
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
            "matches": 76987,
            "confidence": "alta"
          },
          {
            "name": "Sinclair",
            "slug": "sinclair",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/magician_card.webp",
            "wr": 50.9,
            "delta": 0.9,
            "matches": 68591,
            "confidence": "alta"
          },
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 50.5,
            "delta": 0.5,
            "matches": 101966,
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
            "matches": 206266,
            "confidence": "alta"
          },
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 38.7,
            "delta": -11.3,
            "matches": 175190,
            "confidence": "alta"
          },
          {
            "name": "Seven",
            "slug": "seven",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp",
            "wr": 40,
            "delta": -10,
            "matches": 168871,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 52.5,
          "delta": 1.8,
          "expected": 50.7,
          "matches": 51185,
          "confidence": "alta",
          "name": "Rat King",
          "slug": "rat-king",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp"
        },
        {
          "wr": 51.7,
          "delta": 1.2,
          "expected": 50.6,
          "matches": 106542,
          "confidence": "alta",
          "name": "Paige",
          "slug": "paige",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp"
        },
        {
          "wr": 52.4,
          "delta": 1.2,
          "expected": 51.2,
          "matches": 121271,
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
          "matches": 396964,
          "wins": 183849,
          "losses": 213115,
          "bans": 25452,
          "decided": 396964,
          "wr": 46.3,
          "adjWr": 46.3,
          "pickRate": 30.2,
          "banRate": 2.9,
          "presence": 33.1,
          "confidence": "alta"
        },
        "d30": {
          "matches": 2053315,
          "wins": 948591,
          "losses": 1104724,
          "bans": 134420,
          "decided": 2053315,
          "wr": 46.2,
          "adjWr": 46.2,
          "pickRate": 31.4,
          "banRate": 3.1,
          "presence": 34.5,
          "confidence": "alta"
        },
        "d90": {
          "matches": 3424869,
          "wins": 1572969,
          "losses": 1851900,
          "bans": 159242,
          "decided": 3424869,
          "wr": 45.9,
          "adjWr": 45.9,
          "pickRate": 30.2,
          "banRate": 3.1,
          "presence": 33.3,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-08-23",
          "bucket": 1787443200,
          "matches": 87975,
          "wr": 44.6,
          "adjWr": 44.6,
          "pickRate": 22.6,
          "banRate": 2,
          "presence": 24.6,
          "partial": false
        },
        {
          "week": "2026-08-30",
          "bucket": 1788048000,
          "matches": 86249,
          "wr": 44.8,
          "adjWr": 44.8,
          "pickRate": 22.2,
          "banRate": 1.8,
          "presence": 24,
          "partial": false
        },
        {
          "week": "2026-09-06",
          "bucket": 1788652800,
          "matches": 86815,
          "wr": 44.4,
          "adjWr": 44.4,
          "pickRate": 22.8,
          "banRate": 1.5,
          "presence": 24.3,
          "partial": false
        },
        {
          "week": "2026-09-13",
          "bucket": 1789257600,
          "matches": 103728,
          "wr": 45.8,
          "adjWr": 45.8,
          "pickRate": 29.5,
          "banRate": 2.1,
          "presence": 31.6,
          "partial": false
        },
        {
          "week": "2026-09-20",
          "bucket": 1789862400,
          "matches": 117365,
          "wr": 47.2,
          "adjWr": 47.2,
          "pickRate": 32.3,
          "banRate": 3.2,
          "presence": 35.5,
          "partial": false
        },
        {
          "week": "2026-09-27",
          "bucket": 1790467200,
          "matches": 188234,
          "wr": 46.5,
          "adjWr": 46.5,
          "pickRate": 32.6,
          "banRate": 2.9,
          "presence": 35.5,
          "partial": false
        },
        {
          "week": "2026-10-04",
          "bucket": 1791072000,
          "matches": 263661,
          "wr": 44.8,
          "adjWr": 44.8,
          "pickRate": 30.6,
          "banRate": 3,
          "presence": 33.6,
          "partial": false
        },
        {
          "week": "2026-10-11",
          "bucket": 1791676800,
          "matches": 353009,
          "wr": 45.7,
          "adjWr": 45.7,
          "pickRate": 30.7,
          "banRate": 3.1,
          "presence": 33.8,
          "partial": false
        },
        {
          "week": "2026-10-18",
          "bucket": 1792281600,
          "matches": 434640,
          "wr": 45.9,
          "adjWr": 45.9,
          "pickRate": 29.6,
          "banRate": 3.3,
          "presence": 32.9,
          "partial": false
        },
        {
          "week": "2026-10-25",
          "bucket": 1792886400,
          "matches": 512000,
          "wr": 45.9,
          "adjWr": 45.9,
          "pickRate": 31.8,
          "banRate": 3.4,
          "presence": 35.2,
          "partial": false
        },
        {
          "week": "2026-11-01",
          "bucket": 1793491200,
          "matches": 553915,
          "wr": 46.5,
          "adjWr": 46.5,
          "pickRate": 33.4,
          "banRate": 3,
          "presence": 36.4,
          "partial": false
        },
        {
          "week": "2026-11-08",
          "bucket": 1794096000,
          "matches": 474389,
          "wr": 46.2,
          "adjWr": 46.2,
          "pickRate": 30.8,
          "banRate": 3,
          "presence": 33.8,
          "partial": false
        },
        {
          "week": "2026-11-15",
          "bucket": 1794700800,
          "matches": 123592,
          "wr": 46.5,
          "adjWr": 46.5,
          "pickRate": 29.3,
          "banRate": 2.8,
          "presence": 32.1,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": -0.8,
        "wrDelta": 0.2,
        "presence": 33.8,
        "previousPresence": 34.6,
        "wr": 46.2,
        "matches": 474389,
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
            "matches": 72490,
            "confidence": "alta"
          },
          {
            "name": "Shiv",
            "slug": "shiv",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/shiv_card.webp",
            "wr": 51.2,
            "delta": 1.2,
            "matches": 172853,
            "confidence": "alta"
          },
          {
            "name": "Sinclair",
            "slug": "sinclair",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/magician_card.webp",
            "wr": 51.1,
            "delta": 1.1,
            "matches": 68879,
            "confidence": "alta"
          }
        ],
        "weak": [
          {
            "name": "Graves",
            "slug": "graves",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp",
            "wr": 36.9,
            "delta": -13.1,
            "matches": 248932,
            "confidence": "alta"
          },
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 39.5,
            "delta": -10.5,
            "matches": 181987,
            "confidence": "alta"
          },
          {
            "name": "Seven",
            "slug": "seven",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp",
            "wr": 40.2,
            "delta": -9.8,
            "matches": 203657,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 53.5,
          "delta": 2.5,
          "expected": 51,
          "matches": 110240,
          "confidence": "alta",
          "name": "Rat King",
          "slug": "rat-king",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp"
        },
        {
          "wr": 53.2,
          "delta": 2.3,
          "expected": 50.9,
          "matches": 114455,
          "confidence": "alta",
          "name": "Paige",
          "slug": "paige",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp"
        },
        {
          "wr": 52.3,
          "delta": 1.8,
          "expected": 50.5,
          "matches": 107700,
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
          "matches": 147639,
          "wins": 66550,
          "losses": 81089,
          "bans": 14494,
          "decided": 147639,
          "wr": 45.1,
          "adjWr": 45.1,
          "pickRate": 11.2,
          "banRate": 1.7,
          "presence": 12.9,
          "confidence": "alta"
        },
        "d30": {
          "matches": 683707,
          "wins": 306011,
          "losses": 377696,
          "bans": 100718,
          "decided": 683707,
          "wr": 44.8,
          "adjWr": 44.8,
          "pickRate": 10.5,
          "banRate": 2.4,
          "presence": 12.9,
          "confidence": "alta"
        },
        "d90": {
          "matches": 1422426,
          "wins": 641186,
          "losses": 781240,
          "bans": 137820,
          "decided": 1422426,
          "wr": 45.1,
          "adjWr": 45.1,
          "pickRate": 12.6,
          "banRate": 2.7,
          "presence": 15.3,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-08-23",
          "bucket": 1787443200,
          "matches": 64622,
          "wr": 44.8,
          "adjWr": 44.8,
          "pickRate": 16.6,
          "banRate": 2.5,
          "presence": 19.1,
          "partial": false
        },
        {
          "week": "2026-08-30",
          "bucket": 1788048000,
          "matches": 66335,
          "wr": 45.1,
          "adjWr": 45.1,
          "pickRate": 17.1,
          "banRate": 2.5,
          "presence": 19.6,
          "partial": false
        },
        {
          "week": "2026-09-06",
          "bucket": 1788652800,
          "matches": 69156,
          "wr": 45.1,
          "adjWr": 45.1,
          "pickRate": 18.1,
          "banRate": 2.7,
          "presence": 20.8,
          "partial": false
        },
        {
          "week": "2026-09-13",
          "bucket": 1789257600,
          "matches": 61126,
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
          "matches": 67129,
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
          "matches": 104848,
          "wr": 46.4,
          "adjWr": 46.4,
          "pickRate": 18.2,
          "banRate": 3.1,
          "presence": 21.3,
          "partial": false
        },
        {
          "week": "2026-10-04",
          "bucket": 1791072000,
          "matches": 145656,
          "wr": 46.9,
          "adjWr": 46.9,
          "pickRate": 16.9,
          "banRate": 6.5,
          "presence": 23.4,
          "partial": false
        },
        {
          "week": "2026-10-11",
          "bucket": 1791676800,
          "matches": 117608,
          "wr": 44.9,
          "adjWr": 44.9,
          "pickRate": 10.2,
          "banRate": 4.3,
          "presence": 14.5,
          "partial": false
        },
        {
          "week": "2026-10-18",
          "bucket": 1792281600,
          "matches": 139858,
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
          "matches": 161601,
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
          "matches": 175427,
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
          "matches": 172029,
          "wr": 44.9,
          "adjWr": 44.9,
          "pickRate": 11.2,
          "banRate": 1.7,
          "presence": 12.9,
          "partial": false
        },
        {
          "week": "2026-11-15",
          "bucket": 1794700800,
          "matches": 48918,
          "wr": 44.9,
          "adjWr": 44.9,
          "pickRate": 11.6,
          "banRate": 1.6,
          "presence": 13.2,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": -0.4,
        "wrDelta": 0.1,
        "presence": 12.9,
        "previousPresence": 13.3,
        "wr": 44.9,
        "matches": 172029,
        "weeks": 12,
        "previousWeeks": 4
      },
      "counters": {
        "strong": [
          {
            "name": "Mina",
            "slug": "mina",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/vampirebat_card.webp",
            "wr": 50.6,
            "delta": 0.6,
            "matches": 97772,
            "confidence": "alta"
          },
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 50.5,
            "delta": 0.5,
            "matches": 51935,
            "confidence": "alta"
          },
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 50.4,
            "delta": 0.4,
            "matches": 32272,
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
            "matches": 107523,
            "confidence": "alta"
          },
          {
            "name": "Kelvin",
            "slug": "kelvin",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/kelvin_card.webp",
            "wr": 40.3,
            "delta": -9.7,
            "matches": 39680,
            "confidence": "alta"
          },
          {
            "name": "Rat King",
            "slug": "rat-king",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp",
            "wr": 40.5,
            "delta": -9.5,
            "matches": 94436,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 53.3,
          "delta": 2.1,
          "expected": 51.2,
          "matches": 42031,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 51.9,
          "delta": 1.3,
          "expected": 50.6,
          "matches": 54686,
          "confidence": "alta",
          "name": "Rat King",
          "slug": "rat-king",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp"
        },
        {
          "wr": 50.8,
          "delta": 0.3,
          "expected": 50.5,
          "matches": 18557,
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
          "matches": 157803,
          "wins": 75523,
          "losses": 82280,
          "bans": 32890,
          "decided": 157803,
          "wr": 47.9,
          "adjWr": 47.9,
          "pickRate": 12,
          "banRate": 3.8,
          "presence": 15.8,
          "confidence": "alta"
        },
        "d30": {
          "matches": 962153,
          "wins": 451224,
          "losses": 510929,
          "bans": 86476,
          "decided": 962153,
          "wr": 46.9,
          "adjWr": 46.9,
          "pickRate": 14.7,
          "banRate": 2,
          "presence": 16.7,
          "confidence": "alta"
        },
        "d90": {
          "matches": 1739413,
          "wins": 808431,
          "losses": 930982,
          "bans": 86476,
          "decided": 1739413,
          "wr": 46.5,
          "adjWr": 46.5,
          "pickRate": 15.4,
          "banRate": 1.7,
          "presence": 17.1,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-10-04",
          "bucket": 1791072000,
          "matches": 151860,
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
          "matches": 574854,
          "wr": 46.5,
          "adjWr": 46.5,
          "pickRate": 49.9,
          "banRate": 0,
          "presence": 49.9,
          "partial": false
        },
        {
          "week": "2026-10-18",
          "bucket": 1792281600,
          "matches": 314269,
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
          "matches": 237093,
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
          "matches": 222171,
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
          "matches": 189357,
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
          "matches": 49809,
          "wr": 48,
          "adjWr": 48,
          "pickRate": 11.8,
          "banRate": 3.9,
          "presence": 15.7,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": -9.6,
        "wrDelta": 1.2,
        "presence": 16,
        "previousPresence": 25.6,
        "wr": 47.8,
        "matches": 189357,
        "weeks": 6,
        "previousWeeks": 4
      },
      "counters": {
        "strong": [
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 53,
            "delta": 3,
            "matches": 33935,
            "confidence": "alta"
          },
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 52.7,
            "delta": 2.7,
            "matches": 53753,
            "confidence": "alta"
          },
          {
            "name": "Shiv",
            "slug": "shiv",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/shiv_card.webp",
            "wr": 52.2,
            "delta": 2.2,
            "matches": 77360,
            "confidence": "alta"
          }
        ],
        "weak": [
          {
            "name": "Rat King",
            "slug": "rat-king",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp",
            "wr": 39,
            "delta": -11,
            "matches": 179451,
            "confidence": "alta"
          },
          {
            "name": "Graves",
            "slug": "graves",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp",
            "wr": 39.7,
            "delta": -10.3,
            "matches": 124435,
            "confidence": "alta"
          },
          {
            "name": "Baba",
            "slug": "baba",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/baba_card.webp",
            "wr": 39.9,
            "delta": -10.1,
            "matches": 88597,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 54.8,
          "delta": 2.9,
          "expected": 51.9,
          "matches": 61517,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 51.7,
          "delta": 1.6,
          "expected": 50.1,
          "matches": 55341,
          "confidence": "alta",
          "name": "Baba",
          "slug": "baba",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/baba_card.webp"
        },
        {
          "wr": 50.9,
          "delta": 0.4,
          "expected": 50.5,
          "matches": 13198,
          "confidence": "alta",
          "name": "Kelvin",
          "slug": "kelvin",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/kelvin_card.webp"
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
          "matches": 246331,
          "wins": 113205,
          "losses": 133126,
          "bans": 75744,
          "decided": 246331,
          "wr": 46,
          "adjWr": 46,
          "pickRate": 18.7,
          "banRate": 8.7,
          "presence": 27.4,
          "confidence": "alta"
        },
        "d30": {
          "matches": 1082276,
          "wins": 495258,
          "losses": 587018,
          "bans": 446503,
          "decided": 1082276,
          "wr": 45.8,
          "adjWr": 45.8,
          "pickRate": 16.5,
          "banRate": 10.4,
          "presence": 26.9,
          "confidence": "alta"
        },
        "d90": {
          "matches": 1982884,
          "wins": 910890,
          "losses": 1071994,
          "bans": 573433,
          "decided": 1982884,
          "wr": 45.9,
          "adjWr": 45.9,
          "pickRate": 17.5,
          "banRate": 11.2,
          "presence": 28.7,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-08-23",
          "bucket": 1787443200,
          "matches": 73384,
          "wr": 46.1,
          "adjWr": 46.1,
          "pickRate": 18.9,
          "banRate": 20.1,
          "presence": 39,
          "partial": false
        },
        {
          "week": "2026-08-30",
          "bucket": 1788048000,
          "matches": 76473,
          "wr": 46.3,
          "adjWr": 46.3,
          "pickRate": 19.7,
          "banRate": 20.3,
          "presence": 40,
          "partial": false
        },
        {
          "week": "2026-09-06",
          "bucket": 1788652800,
          "matches": 76354,
          "wr": 46.4,
          "adjWr": 46.4,
          "pickRate": 20,
          "banRate": 19.2,
          "presence": 39.2,
          "partial": false
        },
        {
          "week": "2026-09-13",
          "bucket": 1789257600,
          "matches": 68184,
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
          "matches": 69401,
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
          "matches": 115464,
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
          "matches": 173427,
          "wr": 46.3,
          "adjWr": 46.3,
          "pickRate": 20.1,
          "banRate": 15.7,
          "presence": 35.8,
          "partial": false
        },
        {
          "week": "2026-10-11",
          "bucket": 1791676800,
          "matches": 194064,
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
          "matches": 216962,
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
          "matches": 239708,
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
          "matches": 283877,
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
          "matches": 286899,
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
          "matches": 78150,
          "wr": 45.9,
          "adjWr": 45.9,
          "pickRate": 18.5,
          "banRate": 8.7,
          "presence": 27.2,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": -0.8,
        "wrDelta": 0,
        "presence": 27.5,
        "previousPresence": 28.3,
        "wr": 45.9,
        "matches": 286899,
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
            "matches": 40498,
            "confidence": "alta"
          },
          {
            "name": "Mina",
            "slug": "mina",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/vampirebat_card.webp",
            "wr": 51.4,
            "delta": 1.4,
            "matches": 138942,
            "confidence": "alta"
          },
          {
            "name": "Shiv",
            "slug": "shiv",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/shiv_card.webp",
            "wr": 50.8,
            "delta": 0.8,
            "matches": 83124,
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
            "matches": 153402,
            "confidence": "alta"
          },
          {
            "name": "Rat King",
            "slug": "rat-king",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp",
            "wr": 38.7,
            "delta": -11.3,
            "matches": 132060,
            "confidence": "alta"
          },
          {
            "name": "Seven",
            "slug": "seven",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp",
            "wr": 41,
            "delta": -9,
            "matches": 113207,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 54.5,
          "delta": 3,
          "expected": 51.6,
          "matches": 63984,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 52.3,
          "delta": 1.8,
          "expected": 50.5,
          "matches": 61285,
          "confidence": "alta",
          "name": "Seven",
          "slug": "seven",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp"
        },
        {
          "wr": 52,
          "delta": 1.1,
          "expected": 50.9,
          "matches": 18888,
          "confidence": "alta",
          "name": "Paige",
          "slug": "paige",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp"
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
          "matches": 537065,
          "wins": 246480,
          "losses": 290585,
          "bans": 9667,
          "decided": 537065,
          "wr": 45.9,
          "adjWr": 45.9,
          "pickRate": 40.8,
          "banRate": 1.1,
          "presence": 41.9,
          "confidence": "alta"
        },
        "d30": {
          "matches": 2712222,
          "wins": 1260488,
          "losses": 1451734,
          "bans": 53229,
          "decided": 2712222,
          "wr": 46.5,
          "adjWr": 46.5,
          "pickRate": 41.5,
          "banRate": 1.2,
          "presence": 42.7,
          "confidence": "alta"
        },
        "d90": {
          "matches": 4723952,
          "wins": 2195380,
          "losses": 2528572,
          "bans": 64429,
          "decided": 4723952,
          "wr": 46.5,
          "adjWr": 46.5,
          "pickRate": 41.7,
          "banRate": 1.3,
          "presence": 43,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-08-23",
          "bucket": 1787443200,
          "matches": 156130,
          "wr": 45.5,
          "adjWr": 45.5,
          "pickRate": 40.2,
          "banRate": 0.6,
          "presence": 40.8,
          "partial": false
        },
        {
          "week": "2026-08-30",
          "bucket": 1788048000,
          "matches": 156923,
          "wr": 45,
          "adjWr": 45,
          "pickRate": 40.5,
          "banRate": 0.7,
          "presence": 41.2,
          "partial": false
        },
        {
          "week": "2026-09-06",
          "bucket": 1788652800,
          "matches": 148004,
          "wr": 44.8,
          "adjWr": 44.8,
          "pickRate": 38.8,
          "banRate": 0.7,
          "presence": 39.5,
          "partial": false
        },
        {
          "week": "2026-09-13",
          "bucket": 1789257600,
          "matches": 158301,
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
          "matches": 162935,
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
          "matches": 268693,
          "wr": 46.9,
          "adjWr": 47,
          "pickRate": 46.6,
          "banRate": 1.3,
          "presence": 47.9,
          "partial": false
        },
        {
          "week": "2026-10-04",
          "bucket": 1791072000,
          "matches": 373263,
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
          "matches": 462279,
          "wr": 47.6,
          "adjWr": 47.6,
          "pickRate": 40.2,
          "banRate": 1.4,
          "presence": 41.6,
          "partial": false
        },
        {
          "week": "2026-10-18",
          "bucket": 1792281600,
          "matches": 574853,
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
          "matches": 664043,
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
          "matches": 720282,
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
          "matches": 640460,
          "wr": 46.1,
          "adjWr": 46.1,
          "pickRate": 41.6,
          "banRate": 1.2,
          "presence": 42.8,
          "partial": false
        },
        {
          "week": "2026-11-15",
          "bucket": 1794700800,
          "matches": 169631,
          "wr": 45.6,
          "adjWr": 45.6,
          "pickRate": 40.2,
          "banRate": 1.1,
          "presence": 41.3,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": 0.4,
        "wrDelta": -0.9,
        "presence": 42.8,
        "previousPresence": 42.4,
        "wr": 46.1,
        "matches": 640460,
        "weeks": 12,
        "previousWeeks": 4
      },
      "counters": {
        "strong": [
          {
            "name": "Sinclair",
            "slug": "sinclair",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/magician_card.webp",
            "wr": 52,
            "delta": 2,
            "matches": 90058,
            "confidence": "alta"
          },
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 51.9,
            "delta": 1.9,
            "matches": 105987,
            "confidence": "alta"
          },
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 51.7,
            "delta": 1.7,
            "matches": 166114,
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
            "matches": 359872,
            "confidence": "alta"
          },
          {
            "name": "Rat King",
            "slug": "rat-king",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp",
            "wr": 39.6,
            "delta": -10.4,
            "matches": 324460,
            "confidence": "alta"
          },
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 39.8,
            "delta": -10.2,
            "matches": 228180,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 53.9,
          "delta": 2,
          "expected": 51.9,
          "matches": 187125,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 53.1,
          "delta": 1.8,
          "expected": 51.3,
          "matches": 210668,
          "confidence": "alta",
          "name": "Rat King",
          "slug": "rat-king",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp"
        },
        {
          "wr": 52.9,
          "delta": 1.7,
          "expected": 51.2,
          "matches": 181598,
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
          "matches": 403461,
          "wins": 214957,
          "losses": 188504,
          "bans": 85941,
          "decided": 403461,
          "wr": 53.3,
          "adjWr": 53.3,
          "pickRate": 30.7,
          "banRate": 9.9,
          "presence": 40.6,
          "confidence": "alta"
        },
        "d30": {
          "matches": 2095712,
          "wins": 1133861,
          "losses": 961851,
          "bans": 454302,
          "decided": 2095712,
          "wr": 54.1,
          "adjWr": 54.1,
          "pickRate": 32,
          "banRate": 10.6,
          "presence": 42.6,
          "confidence": "alta"
        },
        "d90": {
          "matches": 3596248,
          "wins": 1960568,
          "losses": 1635680,
          "bans": 544860,
          "decided": 3596248,
          "wr": 54.5,
          "adjWr": 54.5,
          "pickRate": 31.8,
          "banRate": 10.7,
          "presence": 42.5,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-08-23",
          "bucket": 1787443200,
          "matches": 132260,
          "wr": 56.9,
          "adjWr": 56.9,
          "pickRate": 34,
          "banRate": 10.5,
          "presence": 44.5,
          "partial": false
        },
        {
          "week": "2026-08-30",
          "bucket": 1788048000,
          "matches": 133115,
          "wr": 56.6,
          "adjWr": 56.6,
          "pickRate": 34.3,
          "banRate": 10.4,
          "presence": 44.7,
          "partial": false
        },
        {
          "week": "2026-09-06",
          "bucket": 1788652800,
          "matches": 133153,
          "wr": 56,
          "adjWr": 56,
          "pickRate": 34.9,
          "banRate": 10.7,
          "presence": 45.6,
          "partial": false
        },
        {
          "week": "2026-09-13",
          "bucket": 1789257600,
          "matches": 118834,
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
          "matches": 118804,
          "wr": 56.6,
          "adjWr": 56.6,
          "pickRate": 32.7,
          "banRate": 10,
          "presence": 42.7,
          "partial": false
        },
        {
          "week": "2026-09-27",
          "bucket": 1790467200,
          "matches": 189495,
          "wr": 55.6,
          "adjWr": 55.6,
          "pickRate": 32.9,
          "banRate": 10.2,
          "presence": 43.1,
          "partial": false
        },
        {
          "week": "2026-10-04",
          "bucket": 1791072000,
          "matches": 240295,
          "wr": 52.2,
          "adjWr": 52.2,
          "pickRate": 27.8,
          "banRate": 10.8,
          "presence": 38.6,
          "partial": false
        },
        {
          "week": "2026-10-11",
          "bucket": 1791676800,
          "matches": 333214,
          "wr": 54,
          "adjWr": 54,
          "pickRate": 28.9,
          "banRate": 11,
          "presence": 39.9,
          "partial": false
        },
        {
          "week": "2026-10-18",
          "bucket": 1792281600,
          "matches": 450153,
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
          "matches": 537727,
          "wr": 54.2,
          "adjWr": 54.2,
          "pickRate": 33.4,
          "banRate": 11.6,
          "presence": 45,
          "partial": false
        },
        {
          "week": "2026-11-01",
          "bucket": 1793491200,
          "matches": 541093,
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
          "matches": 484005,
          "wr": 53.4,
          "adjWr": 53.4,
          "pickRate": 31.4,
          "banRate": 10.1,
          "presence": 41.5,
          "partial": false
        },
        {
          "week": "2026-11-15",
          "bucket": 1794700800,
          "matches": 126825,
          "wr": 53.4,
          "adjWr": 53.4,
          "pickRate": 30,
          "banRate": 9.7,
          "presence": 39.7,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": -0.9,
        "wrDelta": -0.9,
        "presence": 41.5,
        "previousPresence": 42.4,
        "wr": 53.4,
        "matches": 484005,
        "weeks": 12,
        "previousWeeks": 4
      },
      "counters": {
        "strong": [
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 60.5,
            "delta": 10.5,
            "matches": 100236,
            "confidence": "alta"
          },
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 60.5,
            "delta": 10.5,
            "matches": 85171,
            "confidence": "alta"
          },
          {
            "name": "Mina",
            "slug": "mina",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/vampirebat_card.webp",
            "wr": 59.8,
            "delta": 9.8,
            "matches": 223949,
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
            "matches": 245086,
            "confidence": "alta"
          },
          {
            "name": "Kelvin",
            "slug": "kelvin",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/kelvin_card.webp",
            "wr": 48.7,
            "delta": -1.3,
            "matches": 88906,
            "confidence": "alta"
          },
          {
            "name": "Baba",
            "slug": "baba",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/baba_card.webp",
            "wr": 48.8,
            "delta": -1.2,
            "matches": 87760,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 63,
          "delta": 7.7,
          "expected": 55.3,
          "matches": 76058,
          "confidence": "alta",
          "name": "Rat King",
          "slug": "rat-king",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp"
        },
        {
          "wr": 60.8,
          "delta": 5.6,
          "expected": 55.2,
          "matches": 128734,
          "confidence": "alta",
          "name": "Paige",
          "slug": "paige",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp"
        },
        {
          "wr": 60.2,
          "delta": 5.4,
          "expected": 54.8,
          "matches": 97001,
          "confidence": "alta",
          "name": "Seven",
          "slug": "seven",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp"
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
          "matches": 387049,
          "wins": 190771,
          "losses": 196278,
          "bans": 73378,
          "decided": 387049,
          "wr": 49.3,
          "adjWr": 49.3,
          "pickRate": 29.4,
          "banRate": 8.4,
          "presence": 37.8,
          "confidence": "alta"
        },
        "d30": {
          "matches": 1978048,
          "wins": 972098,
          "losses": 1005950,
          "bans": 408143,
          "decided": 1978048,
          "wr": 49.1,
          "adjWr": 49.1,
          "pickRate": 30.2,
          "banRate": 9.5,
          "presence": 39.7,
          "confidence": "alta"
        },
        "d90": {
          "matches": 3577864,
          "wins": 1774543,
          "losses": 1803321,
          "bans": 491972,
          "decided": 3577864,
          "wr": 49.6,
          "adjWr": 49.6,
          "pickRate": 31.6,
          "banRate": 9.6,
          "presence": 41.2,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-08-23",
          "bucket": 1787443200,
          "matches": 136409,
          "wr": 51.2,
          "adjWr": 51.2,
          "pickRate": 35.1,
          "banRate": 11.2,
          "presence": 46.3,
          "partial": false
        },
        {
          "week": "2026-08-30",
          "bucket": 1788048000,
          "matches": 133368,
          "wr": 51,
          "adjWr": 51,
          "pickRate": 34.4,
          "banRate": 11.1,
          "presence": 45.5,
          "partial": false
        },
        {
          "week": "2026-09-06",
          "bucket": 1788652800,
          "matches": 128465,
          "wr": 50.9,
          "adjWr": 50.9,
          "pickRate": 33.7,
          "banRate": 10.7,
          "presence": 44.4,
          "partial": false
        },
        {
          "week": "2026-09-13",
          "bucket": 1789257600,
          "matches": 112686,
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
          "matches": 112545,
          "wr": 50.2,
          "adjWr": 50.2,
          "pickRate": 31,
          "banRate": 10,
          "presence": 41,
          "partial": false
        },
        {
          "week": "2026-09-27",
          "bucket": 1790467200,
          "matches": 185395,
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
          "matches": 291888,
          "wr": 49.4,
          "adjWr": 49.4,
          "pickRate": 33.8,
          "banRate": 8.8,
          "presence": 42.6,
          "partial": false
        },
        {
          "week": "2026-10-11",
          "bucket": 1791676800,
          "matches": 390625,
          "wr": 49.6,
          "adjWr": 49.6,
          "pickRate": 33.9,
          "banRate": 10.4,
          "presence": 44.3,
          "partial": false
        },
        {
          "week": "2026-10-18",
          "bucket": 1792281600,
          "matches": 448566,
          "wr": 48.4,
          "adjWr": 48.4,
          "pickRate": 30.6,
          "banRate": 11.1,
          "presence": 41.7,
          "partial": false
        },
        {
          "week": "2026-10-25",
          "bucket": 1792886400,
          "matches": 479522,
          "wr": 49.1,
          "adjWr": 49.1,
          "pickRate": 29.8,
          "banRate": 10.7,
          "presence": 40.5,
          "partial": false
        },
        {
          "week": "2026-11-01",
          "bucket": 1793491200,
          "matches": 514922,
          "wr": 49.5,
          "adjWr": 49.5,
          "pickRate": 31.1,
          "banRate": 8.8,
          "presence": 39.9,
          "partial": false
        },
        {
          "week": "2026-11-08",
          "bucket": 1794096000,
          "matches": 459747,
          "wr": 49.3,
          "adjWr": 49.3,
          "pickRate": 29.9,
          "banRate": 8.7,
          "presence": 38.6,
          "partial": false
        },
        {
          "week": "2026-11-15",
          "bucket": 1794700800,
          "matches": 124428,
          "wr": 49.4,
          "adjWr": 49.4,
          "pickRate": 29.5,
          "banRate": 8.2,
          "presence": 37.7,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": -3,
        "wrDelta": 0.1,
        "presence": 38.6,
        "previousPresence": 41.6,
        "wr": 49.3,
        "matches": 459747,
        "weeks": 12,
        "previousWeeks": 4
      },
      "counters": {
        "strong": [
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 55.8,
            "delta": 5.8,
            "matches": 157632,
            "confidence": "alta"
          },
          {
            "name": "Shiv",
            "slug": "shiv",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/shiv_card.webp",
            "wr": 54.9,
            "delta": 4.9,
            "matches": 141965,
            "confidence": "alta"
          },
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 54.7,
            "delta": 4.7,
            "matches": 62218,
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
            "matches": 293878,
            "confidence": "alta"
          },
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 43.8,
            "delta": -6.2,
            "matches": 169011,
            "confidence": "alta"
          },
          {
            "name": "Rat King",
            "slug": "rat-king",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp",
            "wr": 44,
            "delta": -6,
            "matches": 307168,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 55.5,
          "delta": 3.5,
          "expected": 52.1,
          "matches": 104775,
          "confidence": "alta",
          "name": "Victor",
          "slug": "victor",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/frank_card.webp"
        },
        {
          "wr": 56.8,
          "delta": 3.4,
          "expected": 53.4,
          "matches": 125293,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 56,
          "delta": 3.1,
          "expected": 52.9,
          "matches": 116133,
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
          "matches": 250387,
          "wins": 117326,
          "losses": 133061,
          "bans": 39108,
          "decided": 250387,
          "wr": 46.9,
          "adjWr": 46.9,
          "pickRate": 19,
          "banRate": 4.5,
          "presence": 23.5,
          "confidence": "alta"
        },
        "d30": {
          "matches": 2049668,
          "wins": 1021670,
          "losses": 1027998,
          "bans": 150352,
          "decided": 2049668,
          "wr": 49.8,
          "adjWr": 49.8,
          "pickRate": 31.3,
          "banRate": 3.5,
          "presence": 34.8,
          "confidence": "alta"
        },
        "d90": {
          "matches": 2397280,
          "wins": 1194851,
          "losses": 1202429,
          "bans": 150352,
          "decided": 2397280,
          "wr": 49.8,
          "adjWr": 49.8,
          "pickRate": 21.2,
          "banRate": 2.9,
          "presence": 24.1,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-10-11",
          "bucket": 1791676800,
          "matches": 212801,
          "wr": 49.4,
          "adjWr": 49.4,
          "pickRate": 18.5,
          "banRate": 0,
          "presence": 18.5,
          "partial": false
        },
        {
          "week": "2026-10-18",
          "bucket": 1792281600,
          "matches": 845338,
          "wr": 51.3,
          "adjWr": 51.3,
          "pickRate": 57.7,
          "banRate": 0,
          "presence": 57.7,
          "partial": false
        },
        {
          "week": "2026-10-25",
          "bucket": 1792886400,
          "matches": 581746,
          "wr": 51.8,
          "adjWr": 51.8,
          "pickRate": 36.2,
          "banRate": 1.2,
          "presence": 37.4,
          "partial": false
        },
        {
          "week": "2026-11-01",
          "bucket": 1793491200,
          "matches": 377939,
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
          "matches": 299505,
          "wr": 46.9,
          "adjWr": 46.9,
          "pickRate": 19.5,
          "banRate": 5,
          "presence": 24.5,
          "partial": false
        },
        {
          "week": "2026-11-15",
          "bucket": 1794700800,
          "matches": 79951,
          "wr": 46.6,
          "adjWr": 46.6,
          "pickRate": 18.9,
          "banRate": 4,
          "presence": 22.9,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": -11.1,
        "wrDelta": -3,
        "presence": 24.5,
        "previousPresence": 35.6,
        "wr": 46.9,
        "matches": 299505,
        "weeks": 5,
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
            "matches": 49503,
            "confidence": "alta"
          },
          {
            "name": "The Doorman",
            "slug": "the-doorman",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/doorman_card.webp",
            "wr": 55.2,
            "delta": 5.2,
            "matches": 62176,
            "confidence": "alta"
          },
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 55.2,
            "delta": 5.2,
            "matches": 77987,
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
            "matches": 187460,
            "confidence": "alta"
          },
          {
            "name": "Rat King",
            "slug": "rat-king",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp",
            "wr": 43.7,
            "delta": -6.3,
            "matches": 212144,
            "confidence": "alta"
          },
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 44,
            "delta": -6,
            "matches": 126701,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 57.9,
          "delta": 4.4,
          "expected": 53.5,
          "matches": 85749,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 55.9,
          "delta": 3.1,
          "expected": 52.9,
          "matches": 57162,
          "confidence": "alta",
          "name": "Paige",
          "slug": "paige",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp"
        },
        {
          "wr": 54.3,
          "delta": 2.5,
          "expected": 51.8,
          "matches": 31507,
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
          "matches": 190733,
          "wins": 87617,
          "losses": 103116,
          "bans": 14988,
          "decided": 190733,
          "wr": 45.9,
          "adjWr": 45.9,
          "pickRate": 14.5,
          "banRate": 1.7,
          "presence": 16.2,
          "confidence": "alta"
        },
        "d30": {
          "matches": 886556,
          "wins": 408009,
          "losses": 478547,
          "bans": 93026,
          "decided": 886556,
          "wr": 46,
          "adjWr": 46,
          "pickRate": 13.6,
          "banRate": 2.2,
          "presence": 15.8,
          "confidence": "alta"
        },
        "d90": {
          "matches": 1753230,
          "wins": 815008,
          "losses": 938222,
          "bans": 121763,
          "decided": 1753230,
          "wr": 46.5,
          "adjWr": 46.5,
          "pickRate": 15.5,
          "banRate": 2.4,
          "presence": 17.9,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-08-23",
          "bucket": 1787443200,
          "matches": 94642,
          "wr": 49.1,
          "adjWr": 49.1,
          "pickRate": 24.4,
          "banRate": 6.1,
          "presence": 30.5,
          "partial": false
        },
        {
          "week": "2026-08-30",
          "bucket": 1788048000,
          "matches": 98089,
          "wr": 48,
          "adjWr": 48,
          "pickRate": 25.3,
          "banRate": 6,
          "presence": 31.3,
          "partial": false
        },
        {
          "week": "2026-09-06",
          "bucket": 1788652800,
          "matches": 94145,
          "wr": 48.4,
          "adjWr": 48.4,
          "pickRate": 24.7,
          "banRate": 5.9,
          "presence": 30.6,
          "partial": false
        },
        {
          "week": "2026-09-13",
          "bucket": 1789257600,
          "matches": 77464,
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
          "matches": 70165,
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
          "matches": 102411,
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
          "matches": 118898,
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
          "matches": 149635,
          "wr": 45.9,
          "adjWr": 45.9,
          "pickRate": 13,
          "banRate": 3.2,
          "presence": 16.2,
          "partial": false
        },
        {
          "week": "2026-10-18",
          "bucket": 1792281600,
          "matches": 173910,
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
          "matches": 203539,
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
          "matches": 241899,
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
          "matches": 225138,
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
          "matches": 61377,
          "wr": 45.8,
          "adjWr": 45.8,
          "pickRate": 14.5,
          "banRate": 1.7,
          "presence": 16.2,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": 0.7,
        "wrDelta": 0.2,
        "presence": 16.4,
        "previousPresence": 15.7,
        "wr": 46.1,
        "matches": 225138,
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
            "matches": 40707,
            "confidence": "alta"
          },
          {
            "name": "Sinclair",
            "slug": "sinclair",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/magician_card.webp",
            "wr": 52.2,
            "delta": 2.2,
            "matches": 43160,
            "confidence": "alta"
          },
          {
            "name": "Mina",
            "slug": "mina",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/vampirebat_card.webp",
            "wr": 51.7,
            "delta": 1.7,
            "matches": 107436,
            "confidence": "alta"
          }
        ],
        "weak": [
          {
            "name": "Graves",
            "slug": "graves",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp",
            "wr": 39,
            "delta": -11,
            "matches": 123263,
            "confidence": "alta"
          },
          {
            "name": "Rat King",
            "slug": "rat-king",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp",
            "wr": 39.5,
            "delta": -10.5,
            "matches": 120208,
            "confidence": "alta"
          },
          {
            "name": "Seven",
            "slug": "seven",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp",
            "wr": 41.5,
            "delta": -8.5,
            "matches": 94978,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 54.5,
          "delta": 2.6,
          "expected": 51.9,
          "matches": 67497,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 53,
          "delta": 2.5,
          "expected": 50.5,
          "matches": 10825,
          "confidence": "alta",
          "name": "Kelvin",
          "slug": "kelvin",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/kelvin_card.webp"
        },
        {
          "wr": 53.2,
          "delta": 2,
          "expected": 51.2,
          "matches": 16731,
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
          "matches": 190542,
          "wins": 87576,
          "losses": 102966,
          "bans": 14019,
          "decided": 190542,
          "wr": 46,
          "adjWr": 46,
          "pickRate": 14.5,
          "banRate": 1.6,
          "presence": 16.1,
          "confidence": "alta"
        },
        "d30": {
          "matches": 933127,
          "wins": 427958,
          "losses": 505169,
          "bans": 80937,
          "decided": 933127,
          "wr": 45.9,
          "adjWr": 45.9,
          "pickRate": 14.3,
          "banRate": 1.9,
          "presence": 16.2,
          "confidence": "alta"
        },
        "d90": {
          "matches": 1773380,
          "wins": 834582,
          "losses": 938798,
          "bans": 104486,
          "decided": 1773380,
          "wr": 47.1,
          "adjWr": 47.1,
          "pickRate": 15.7,
          "banRate": 2,
          "presence": 17.7,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-08-23",
          "bucket": 1787443200,
          "matches": 80626,
          "wr": 50.5,
          "adjWr": 50.5,
          "pickRate": 20.7,
          "banRate": 4.6,
          "presence": 25.3,
          "partial": false
        },
        {
          "week": "2026-08-30",
          "bucket": 1788048000,
          "matches": 78365,
          "wr": 50.1,
          "adjWr": 50.1,
          "pickRate": 20.2,
          "banRate": 4.2,
          "presence": 24.4,
          "partial": false
        },
        {
          "week": "2026-09-06",
          "bucket": 1788652800,
          "matches": 76410,
          "wr": 50.5,
          "adjWr": 50.5,
          "pickRate": 20,
          "banRate": 4.3,
          "presence": 24.3,
          "partial": false
        },
        {
          "week": "2026-09-13",
          "bucket": 1789257600,
          "matches": 66335,
          "wr": 49.9,
          "adjWr": 49.9,
          "pickRate": 18.9,
          "banRate": 4.9,
          "presence": 23.8,
          "partial": false
        },
        {
          "week": "2026-09-20",
          "bucket": 1789862400,
          "matches": 66441,
          "wr": 48.7,
          "adjWr": 48.7,
          "pickRate": 18.3,
          "banRate": 4.1,
          "presence": 22.4,
          "partial": false
        },
        {
          "week": "2026-09-27",
          "bucket": 1790467200,
          "matches": 116289,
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
          "matches": 134149,
          "wr": 47.1,
          "adjWr": 47.1,
          "pickRate": 15.5,
          "banRate": 2.9,
          "presence": 18.4,
          "partial": false
        },
        {
          "week": "2026-10-11",
          "bucket": 1791676800,
          "matches": 165265,
          "wr": 46.2,
          "adjWr": 46.2,
          "pickRate": 14.4,
          "banRate": 2.6,
          "presence": 17,
          "partial": false
        },
        {
          "week": "2026-10-18",
          "bucket": 1792281600,
          "matches": 201108,
          "wr": 45.8,
          "adjWr": 45.8,
          "pickRate": 13.7,
          "banRate": 2.4,
          "presence": 16.1,
          "partial": false
        },
        {
          "week": "2026-10-25",
          "bucket": 1792886400,
          "matches": 230586,
          "wr": 45.9,
          "adjWr": 45.9,
          "pickRate": 14.3,
          "banRate": 2.2,
          "presence": 16.5,
          "partial": false
        },
        {
          "week": "2026-11-01",
          "bucket": 1793491200,
          "matches": 237448,
          "wr": 45.8,
          "adjWr": 45.8,
          "pickRate": 14.3,
          "banRate": 1.7,
          "presence": 16,
          "partial": false
        },
        {
          "week": "2026-11-08",
          "bucket": 1794096000,
          "matches": 223707,
          "wr": 45.8,
          "adjWr": 45.8,
          "pickRate": 14.5,
          "banRate": 1.7,
          "presence": 16.2,
          "partial": false
        },
        {
          "week": "2026-11-15",
          "bucket": 1794700800,
          "matches": 60183,
          "wr": 46.3,
          "adjWr": 46.3,
          "pickRate": 14.3,
          "banRate": 1.5,
          "presence": 15.8,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": -0.2,
        "wrDelta": -0.1,
        "presence": 16.2,
        "previousPresence": 16.4,
        "wr": 45.8,
        "matches": 223707,
        "weeks": 12,
        "previousWeeks": 4
      },
      "counters": {
        "strong": [
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 53,
            "delta": 3,
            "matches": 42250,
            "confidence": "alta"
          },
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 52.9,
            "delta": 2.9,
            "matches": 47460,
            "confidence": "alta"
          },
          {
            "name": "Shiv",
            "slug": "shiv",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/shiv_card.webp",
            "wr": 52.7,
            "delta": 2.7,
            "matches": 85733,
            "confidence": "alta"
          }
        ],
        "weak": [
          {
            "name": "Graves",
            "slug": "graves",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp",
            "wr": 39,
            "delta": -11,
            "matches": 125825,
            "confidence": "alta"
          },
          {
            "name": "Rat King",
            "slug": "rat-king",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp",
            "wr": 41.1,
            "delta": -8.9,
            "matches": 121209,
            "confidence": "alta"
          },
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 41.4,
            "delta": -8.6,
            "matches": 108640,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 53.9,
          "delta": 2.4,
          "expected": 51.5,
          "matches": 54627,
          "confidence": "alta",
          "name": "Paige",
          "slug": "paige",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp"
        },
        {
          "wr": 54.1,
          "delta": 1.9,
          "expected": 52.2,
          "matches": 69928,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 52.5,
          "delta": 1.7,
          "expected": 50.8,
          "matches": 28417,
          "confidence": "alta",
          "name": "Kelvin",
          "slug": "kelvin",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/kelvin_card.webp"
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
          "matches": 215165,
          "wins": 109124,
          "losses": 106041,
          "bans": 10490,
          "decided": 215165,
          "wr": 50.7,
          "adjWr": 50.7,
          "pickRate": 16.4,
          "banRate": 1.2,
          "presence": 17.6,
          "confidence": "alta"
        },
        "d30": {
          "matches": 996586,
          "wins": 496520,
          "losses": 500066,
          "bans": 64065,
          "decided": 996586,
          "wr": 49.8,
          "adjWr": 49.8,
          "pickRate": 15.2,
          "banRate": 1.5,
          "presence": 16.7,
          "confidence": "alta"
        },
        "d90": {
          "matches": 1939065,
          "wins": 969624,
          "losses": 969441,
          "bans": 88142,
          "decided": 1939065,
          "wr": 50,
          "adjWr": 50,
          "pickRate": 17.1,
          "banRate": 1.7,
          "presence": 18.8,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-08-23",
          "bucket": 1787443200,
          "matches": 106452,
          "wr": 51.7,
          "adjWr": 51.7,
          "pickRate": 27.4,
          "banRate": 1.6,
          "presence": 29,
          "partial": false
        },
        {
          "week": "2026-08-30",
          "bucket": 1788048000,
          "matches": 148902,
          "wr": 53.4,
          "adjWr": 53.4,
          "pickRate": 38.4,
          "banRate": 5,
          "presence": 43.4,
          "partial": false
        },
        {
          "week": "2026-09-06",
          "bucket": 1788652800,
          "matches": 161946,
          "wr": 53.9,
          "adjWr": 53.9,
          "pickRate": 42.5,
          "banRate": 13.7,
          "presence": 56.2,
          "partial": false
        },
        {
          "week": "2026-09-13",
          "bucket": 1789257600,
          "matches": 108311,
          "wr": 51.6,
          "adjWr": 51.6,
          "pickRate": 30.8,
          "banRate": 14.6,
          "presence": 45.4,
          "partial": false
        },
        {
          "week": "2026-09-20",
          "bucket": 1789862400,
          "matches": 65676,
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
          "matches": 89139,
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
          "matches": 96187,
          "wr": 45.6,
          "adjWr": 45.6,
          "pickRate": 11.1,
          "banRate": 3.3,
          "presence": 14.4,
          "partial": false
        },
        {
          "week": "2026-10-11",
          "bucket": 1791676800,
          "matches": 113633,
          "wr": 46.5,
          "adjWr": 46.5,
          "pickRate": 9.9,
          "banRate": 2.4,
          "presence": 12.3,
          "partial": false
        },
        {
          "week": "2026-10-18",
          "bucket": 1792281600,
          "matches": 160691,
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
          "matches": 219426,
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
          "matches": 303527,
          "wr": 50.9,
          "adjWr": 50.9,
          "pickRate": 18.3,
          "banRate": 1.4,
          "presence": 19.7,
          "partial": false
        },
        {
          "week": "2026-11-08",
          "bucket": 1794096000,
          "matches": 256394,
          "wr": 50.9,
          "adjWr": 50.9,
          "pickRate": 16.7,
          "banRate": 1.3,
          "presence": 18,
          "partial": false
        },
        {
          "week": "2026-11-15",
          "bucket": 1794700800,
          "matches": 68438,
          "wr": 50.5,
          "adjWr": 50.5,
          "pickRate": 16.2,
          "banRate": 1.1,
          "presence": 17.3,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": 2.9,
        "wrDelta": 2.6,
        "presence": 18,
        "previousPresence": 15.1,
        "wr": 50.9,
        "matches": 256394,
        "weeks": 12,
        "previousWeeks": 4
      },
      "counters": {
        "strong": [
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 56.1,
            "delta": 6.1,
            "matches": 84680,
            "confidence": "alta"
          },
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 55.8,
            "delta": 5.8,
            "matches": 43735,
            "confidence": "alta"
          },
          {
            "name": "Sinclair",
            "slug": "sinclair",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/magician_card.webp",
            "wr": 55.1,
            "delta": 5.1,
            "matches": 39954,
            "confidence": "alta"
          }
        ],
        "weak": [
          {
            "name": "Rat King",
            "slug": "rat-king",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp",
            "wr": 42.4,
            "delta": -7.6,
            "matches": 122901,
            "confidence": "alta"
          },
          {
            "name": "Graves",
            "slug": "graves",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp",
            "wr": 43,
            "delta": -7,
            "matches": 135857,
            "confidence": "alta"
          },
          {
            "name": "Baba",
            "slug": "baba",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/baba_card.webp",
            "wr": 44.3,
            "delta": -5.7,
            "matches": 34463,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 56.2,
          "delta": 3.7,
          "expected": 52.6,
          "matches": 47692,
          "confidence": "alta",
          "name": "Seven",
          "slug": "seven",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp"
        },
        {
          "wr": 55.6,
          "delta": 3.4,
          "expected": 52.3,
          "matches": 36771,
          "confidence": "alta",
          "name": "Victor",
          "slug": "victor",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/frank_card.webp"
        },
        {
          "wr": 55,
          "delta": 2.8,
          "expected": 52.3,
          "matches": 29590,
          "confidence": "alta",
          "name": "Kelvin",
          "slug": "kelvin",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/kelvin_card.webp"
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
          "matches": 470614,
          "wins": 235127,
          "losses": 235487,
          "bans": 79002,
          "decided": 470614,
          "wr": 50,
          "adjWr": 50,
          "pickRate": 35.8,
          "banRate": 9.1,
          "presence": 44.9,
          "confidence": "alta"
        },
        "d30": {
          "matches": 2302685,
          "wins": 1155918,
          "losses": 1146767,
          "bans": 299003,
          "decided": 2302685,
          "wr": 50.2,
          "adjWr": 50.2,
          "pickRate": 35.2,
          "banRate": 7,
          "presence": 42.2,
          "confidence": "alta"
        },
        "d90": {
          "matches": 3932376,
          "wins": 1980188,
          "losses": 1952188,
          "bans": 349952,
          "decided": 3932376,
          "wr": 50.4,
          "adjWr": 50.4,
          "pickRate": 34.7,
          "banRate": 6.9,
          "presence": 41.6,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-08-23",
          "bucket": 1787443200,
          "matches": 154268,
          "wr": 51.2,
          "adjWr": 51.2,
          "pickRate": 39.7,
          "banRate": 13.6,
          "presence": 53.3,
          "partial": false
        },
        {
          "week": "2026-08-30",
          "bucket": 1788048000,
          "matches": 149902,
          "wr": 50.7,
          "adjWr": 50.7,
          "pickRate": 38.7,
          "banRate": 13,
          "presence": 51.7,
          "partial": false
        },
        {
          "week": "2026-09-06",
          "bucket": 1788652800,
          "matches": 143642,
          "wr": 50.7,
          "adjWr": 50.7,
          "pickRate": 37.7,
          "banRate": 12,
          "presence": 49.7,
          "partial": false
        },
        {
          "week": "2026-09-13",
          "bucket": 1789257600,
          "matches": 123599,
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
          "matches": 119735,
          "wr": 48.6,
          "adjWr": 48.6,
          "pickRate": 33,
          "banRate": 8,
          "presence": 41,
          "partial": false
        },
        {
          "week": "2026-09-27",
          "bucket": 1790467200,
          "matches": 182867,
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
          "matches": 278719,
          "wr": 51.3,
          "adjWr": 51.3,
          "pickRate": 32.3,
          "banRate": 5.4,
          "presence": 37.7,
          "partial": false
        },
        {
          "week": "2026-10-11",
          "bucket": 1791676800,
          "matches": 361952,
          "wr": 51,
          "adjWr": 51,
          "pickRate": 31.4,
          "banRate": 5.6,
          "presence": 37,
          "partial": false
        },
        {
          "week": "2026-10-18",
          "bucket": 1792281600,
          "matches": 485943,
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
          "matches": 573901,
          "wr": 50.6,
          "adjWr": 50.6,
          "pickRate": 35.7,
          "banRate": 6.4,
          "presence": 42.1,
          "partial": false
        },
        {
          "week": "2026-11-01",
          "bucket": 1793491200,
          "matches": 582509,
          "wr": 49.9,
          "adjWr": 49.9,
          "pickRate": 35.2,
          "banRate": 6.2,
          "presence": 41.4,
          "partial": false
        },
        {
          "week": "2026-11-08",
          "bucket": 1794096000,
          "matches": 555017,
          "wr": 49.9,
          "adjWr": 49.9,
          "pickRate": 36,
          "banRate": 8.4,
          "presence": 44.4,
          "partial": false
        },
        {
          "week": "2026-11-15",
          "bucket": 1794700800,
          "matches": 151254,
          "wr": 50,
          "adjWr": 50,
          "pickRate": 35.8,
          "banRate": 9.8,
          "presence": 45.6,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": 4.5,
        "wrDelta": -0.6,
        "presence": 44.4,
        "previousPresence": 39.9,
        "wr": 49.9,
        "matches": 555017,
        "weeks": 12,
        "previousWeeks": 4
      },
      "counters": {
        "strong": [
          {
            "name": "Shiv",
            "slug": "shiv",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/shiv_card.webp",
            "wr": 56,
            "delta": 6,
            "matches": 188649,
            "confidence": "alta"
          },
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 56,
            "delta": 6,
            "matches": 95203,
            "confidence": "alta"
          },
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 55.9,
            "delta": 5.9,
            "matches": 107606,
            "confidence": "alta"
          }
        ],
        "weak": [
          {
            "name": "Graves",
            "slug": "graves",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp",
            "wr": 43.9,
            "delta": -6.1,
            "matches": 280610,
            "confidence": "alta"
          },
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 44.4,
            "delta": -5.6,
            "matches": 237237,
            "confidence": "alta"
          },
          {
            "name": "Rat King",
            "slug": "rat-king",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp",
            "wr": 45.3,
            "delta": -4.7,
            "matches": 270404,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 56.7,
          "delta": 3.6,
          "expected": 53.2,
          "matches": 111518,
          "confidence": "alta",
          "name": "Paige",
          "slug": "paige",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp"
        },
        {
          "wr": 57,
          "delta": 3.2,
          "expected": 53.8,
          "matches": 152285,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 56.4,
          "delta": 3.1,
          "expected": 53.3,
          "matches": 167567,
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
          "matches": 339104,
          "wins": 160364,
          "losses": 178740,
          "bans": 31554,
          "decided": 339104,
          "wr": 47.3,
          "adjWr": 47.3,
          "pickRate": 25.8,
          "banRate": 3.6,
          "presence": 29.4,
          "confidence": "alta"
        },
        "d30": {
          "matches": 1771364,
          "wins": 838093,
          "losses": 933271,
          "bans": 189941,
          "decided": 1771364,
          "wr": 47.3,
          "adjWr": 47.3,
          "pickRate": 27.1,
          "banRate": 4.4,
          "presence": 31.5,
          "confidence": "alta"
        },
        "d90": {
          "matches": 3037904,
          "wins": 1446583,
          "losses": 1591321,
          "bans": 225866,
          "decided": 3037904,
          "wr": 47.6,
          "adjWr": 47.6,
          "pickRate": 26.8,
          "banRate": 4.4,
          "presence": 31.2,
          "confidence": "alta"
        }
      },
      "weekly": [
        {
          "week": "2026-08-23",
          "bucket": 1787443200,
          "matches": 102751,
          "wr": 48.6,
          "adjWr": 48.6,
          "pickRate": 26.4,
          "banRate": 3.7,
          "presence": 30.1,
          "partial": false
        },
        {
          "week": "2026-08-30",
          "bucket": 1788048000,
          "matches": 97325,
          "wr": 48.3,
          "adjWr": 48.3,
          "pickRate": 25.1,
          "banRate": 3.3,
          "presence": 28.4,
          "partial": false
        },
        {
          "week": "2026-09-06",
          "bucket": 1788652800,
          "matches": 92198,
          "wr": 48.1,
          "adjWr": 48.1,
          "pickRate": 24.2,
          "banRate": 2.9,
          "presence": 27.1,
          "partial": false
        },
        {
          "week": "2026-09-13",
          "bucket": 1789257600,
          "matches": 89722,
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
          "matches": 106827,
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
          "matches": 165241,
          "wr": 48.7,
          "adjWr": 48.7,
          "pickRate": 28.7,
          "banRate": 3.7,
          "presence": 32.4,
          "partial": false
        },
        {
          "week": "2026-10-04",
          "bucket": 1791072000,
          "matches": 224573,
          "wr": 46.5,
          "adjWr": 46.5,
          "pickRate": 26,
          "banRate": 4.1,
          "presence": 30.1,
          "partial": false
        },
        {
          "week": "2026-10-11",
          "bucket": 1791676800,
          "matches": 303777,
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
          "matches": 380660,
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
          "matches": 457598,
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
          "matches": 460545,
          "wr": 47.4,
          "adjWr": 47.4,
          "pickRate": 27.8,
          "banRate": 4.1,
          "presence": 31.9,
          "partial": false
        },
        {
          "week": "2026-11-08",
          "bucket": 1794096000,
          "matches": 403648,
          "wr": 47.4,
          "adjWr": 47.4,
          "pickRate": 26.2,
          "banRate": 3.8,
          "presence": 30,
          "partial": false
        },
        {
          "week": "2026-11-15",
          "bucket": 1794700800,
          "matches": 107800,
          "wr": 47.3,
          "adjWr": 47.3,
          "pickRate": 25.5,
          "banRate": 3.5,
          "presence": 29,
          "partial": true
        }
      ],
      "movement": {
        "presenceDelta": -1.9,
        "wrDelta": 0,
        "presence": 30,
        "previousPresence": 31.9,
        "wr": 47.4,
        "matches": 403648,
        "weeks": 12,
        "previousWeeks": 4
      },
      "counters": {
        "strong": [
          {
            "name": "Mirage",
            "slug": "mirage",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/mirage_card.webp",
            "wr": 53.7,
            "delta": 3.7,
            "matches": 60752,
            "confidence": "alta"
          },
          {
            "name": "Pocket",
            "slug": "pocket",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/synth_card.webp",
            "wr": 52.7,
            "delta": 2.7,
            "matches": 120548,
            "confidence": "alta"
          },
          {
            "name": "Sinclair",
            "slug": "sinclair",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/magician_card.webp",
            "wr": 52.6,
            "delta": 2.6,
            "matches": 61106,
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
            "matches": 221695,
            "confidence": "alta"
          },
          {
            "name": "Paige",
            "slug": "paige",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/bookworm_card.webp",
            "wr": 41.1,
            "delta": -8.9,
            "matches": 136750,
            "confidence": "alta"
          },
          {
            "name": "Seven",
            "slug": "seven",
            "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp",
            "wr": 42,
            "delta": -8,
            "matches": 163789,
            "confidence": "alta"
          }
        ]
      },
      "synergies": [
        {
          "wr": 55.1,
          "delta": 3.3,
          "expected": 51.9,
          "matches": 71789,
          "confidence": "alta",
          "name": "Rat King",
          "slug": "rat-king",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/ratking_card.webp"
        },
        {
          "wr": 54.6,
          "delta": 2.2,
          "expected": 52.4,
          "matches": 123384,
          "confidence": "alta",
          "name": "Graves",
          "slug": "graves",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/necro_card.webp"
        },
        {
          "wr": 53.1,
          "delta": 1.8,
          "expected": 51.4,
          "matches": 113664,
          "confidence": "alta",
          "name": "Seven",
          "slug": "seven",
          "image": "https://assets-bucket.deadlock-api.com/assets-api-res/images/heroes/gigawatt_card.webp"
        }
      ]
    }
  ]
};
