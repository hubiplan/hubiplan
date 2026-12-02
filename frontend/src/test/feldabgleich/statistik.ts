// Erzeugt von scripts/feldabgleich.mjs aus backend/config/feldabgleich, nicht von Hand ändern.
// Echte Antworten des Servers (Demoverein, erfundene Daten). Meldet die Typprüfung
// hier einen Fehler, passen Server und Typ nicht zusammen: den Typ in
// src/api/statistics.ts anpassen (oder den Server).
import type { FinanceStats, MemberStats } from '../../api/statistics.ts'

export const finanzen: (FinanceStats)[] = [
 {
  "accounts": [
   {
    "id": 551,
    "is_active": true,
    "kind_label": "Bankkonto",
    "name": "Girokonto",
    "start": null,
    "values": [
     "7665.04",
     "20071.85",
     "19870.82",
     "19330.31",
     "19360.54",
     "16590.67",
     "15776.19",
     "16988.86",
     "12286.72",
     "11229.44",
     "11089.17",
     "11049.17"
    ]
   },
   {
    "id": 552,
    "is_active": true,
    "kind_label": "Barkasse",
    "name": "Barkasse",
    "start": null,
    "values": [
     "526.20",
     "485.05",
     "485.05",
     "466.15",
     "466.15",
     "466.15",
     "1266.15",
     "2261.65",
     "2229.25",
     "2229.25",
     "2229.25",
     "2229.25"
    ]
   },
   {
    "id": 553,
    "is_active": true,
    "kind_label": "Sparkonto",
    "name": "Sparkonto Rücklage",
    "start": null,
    "values": [
     "15000.00",
     "15000.00",
     "15000.00",
     "15000.00",
     "15000.00",
     "15037.50",
     "15037.50",
     "15037.50",
     "20037.50",
     "20037.50",
     "20037.50",
     "20037.50"
    ]
   }
  ],
  "bis": "2026-12-02",
  "buckets": [
   {
    "balance": "23191.24",
    "end": "2026-01-31",
    "expense": "829.13",
    "income": "250.00",
    "label": "Jan. 2026",
    "result": "-579.13",
    "start": "2026-01-01"
   },
   {
    "balance": "35556.90",
    "end": "2026-02-28",
    "expense": "234.34",
    "income": "12600.00",
    "label": "Feb. 2026",
    "result": "12365.66",
    "start": "2026-02-01"
   },
   {
    "balance": "35355.87",
    "end": "2026-03-31",
    "expense": "345.03",
    "income": "144.00",
    "label": "März 2026",
    "result": "-201.03",
    "start": "2026-03-01"
   },
   {
    "balance": "34796.46",
    "end": "2026-04-30",
    "expense": "631.41",
    "income": "72.00",
    "label": "Apr. 2026",
    "result": "-559.41",
    "start": "2026-04-01"
   },
   {
    "balance": "34826.69",
    "end": "2026-05-31",
    "expense": "541.77",
    "income": "572.00",
    "label": "Mai 2026",
    "result": "30.23",
    "start": "2026-05-01"
   },
   {
    "balance": "32094.32",
    "end": "2026-06-30",
    "expense": "2841.87",
    "income": "109.50",
    "label": "Juni 2026",
    "result": "-2732.37",
    "start": "2026-06-01"
   },
   {
    "balance": "32079.84",
    "end": "2026-07-31",
    "expense": "14.48",
    "income": "0.00",
    "label": "Juli 2026",
    "result": "-14.48",
    "start": "2026-07-01"
   },
   {
    "balance": "34288.01",
    "end": "2026-08-31",
    "expense": "10587.33",
    "income": "12795.50",
    "label": "Aug. 2026",
    "result": "2208.17",
    "start": "2026-08-01"
   },
   {
    "balance": "34553.47",
    "end": "2026-09-30",
    "expense": "374.54",
    "income": "640.00",
    "label": "Sept. 2026",
    "result": "265.46",
    "start": "2026-09-01"
   },
   {
    "balance": "33496.19",
    "end": "2026-10-31",
    "expense": "1057.28",
    "income": "0.00",
    "label": "Okt. 2026",
    "result": "-1057.28",
    "start": "2026-10-01"
   },
   {
    "balance": "33355.92",
    "end": "2026-11-30",
    "expense": "290.27",
    "income": "150.00",
    "label": "Nov. 2026",
    "result": "-140.27",
    "start": "2026-11-01"
   },
   {
    "balance": "33315.92",
    "end": "2026-12-02",
    "expense": "40.00",
    "income": "0.00",
    "label": "Dez. 2026",
    "result": "-40.00",
    "start": "2026-12-01"
   }
  ],
  "categories": [
   {
    "expense": "184.70",
    "id": 2187,
    "income": "0.00",
    "name": "Bankgebühren",
    "previous_expense": "0.00",
    "previous_income": "0.00"
   },
   {
    "expense": "116.25",
    "id": 2188,
    "income": "0.00",
    "name": "Bürobedarf und Porto",
    "previous_expense": "0.00",
    "previous_income": "0.00"
   },
   {
    "expense": "633.50",
    "id": 2185,
    "income": "0.00",
    "name": "Ehrungen und Orden",
    "previous_expense": "0.00",
    "previous_income": "0.00"
   },
   {
    "expense": "0.00",
    "id": 2178,
    "income": "12960.00",
    "name": "Mitgliedsbeiträge",
    "previous_expense": "0.00",
    "previous_income": "0.00"
   },
   {
    "expense": "3485.00",
    "id": 2183,
    "income": "0.00",
    "name": "Musik und Tambourkorps",
    "previous_expense": "0.00",
    "previous_income": "0.00"
   },
   {
    "expense": "1620.00",
    "id": 2184,
    "income": "0.00",
    "name": "Saalmiete",
    "previous_expense": "0.00",
    "previous_income": "0.00"
   },
   {
    "expense": "6470.00",
    "id": 2181,
    "income": "4330.00",
    "name": "Schützenfest Festzelt",
    "previous_expense": "0.00",
    "previous_income": "0.00"
   },
   {
    "expense": "4215.60",
    "id": 2182,
    "income": "8805.50",
    "name": "Schützenfest Getränke",
    "previous_expense": "0.00",
    "previous_income": "0.00"
   },
   {
    "expense": "0.00",
    "id": 2179,
    "income": "1200.00",
    "name": "Spenden",
    "previous_expense": "0.00",
    "previous_income": "0.00"
   },
   {
    "expense": "612.40",
    "id": 2186,
    "income": "0.00",
    "name": "Versicherungen",
    "previous_expense": "0.00",
    "previous_income": "0.00"
   },
   {
    "expense": "0.00",
    "id": 2180,
    "income": "37.50",
    "name": "Zinsen",
    "previous_expense": "0.00",
    "previous_income": "0.00"
   },
   {
    "expense": "450.00",
    "id": 2189,
    "income": "0.00",
    "name": "Zuschüsse Korps und Züge",
    "previous_expense": "0.00",
    "previous_income": "0.00"
   }
  ],
  "earliest": "2026-01-01",
  "previous": {
   "bis": "2025-12-02",
   "von": "2025-01-01"
  },
  "raster": "monat",
  "summary": {
   "balance_end": "33315.92",
   "balance_start": "0.00",
   "expense": "17787.45",
   "income": "27333.00",
   "previous_expense": "0.00",
   "previous_income": "0.00",
   "previous_result": "0.00",
   "result": "9545.55"
  },
  "von": "2026-01-01"
 }
]

export const mitglieder: (MemberStats)[] = [
 {
  "ages": {
   "end": [
    2,
    38,
    31,
    42,
    32,
    28,
    32,
    7
   ],
   "end_summary": {
    "count": 212,
    "mean": 49.1,
    "sd": 18.2
   },
   "groups": [
    "unter 18",
    "18 bis 29",
    "30 bis 39",
    "40 bis 49",
    "50 bis 59",
    "60 bis 69",
    "70 bis 79",
    "80 und älter"
   ],
   "start": [
    3,
    40,
    35,
    35,
    33,
    30,
    31,
    5
   ],
   "start_on": "2025-12-31",
   "start_summary": {
    "count": 212,
    "mean": 48.2,
    "sd": 18.2
   }
  },
  "bis": "2026-12-02",
  "buckets": [
   {
    "count": 212,
    "end": "2026-01-31",
    "entries": 0,
    "exits": 0,
    "label": "Jan. 2026",
    "start": "2026-01-01"
   },
   {
    "count": 212,
    "end": "2026-02-28",
    "entries": 0,
    "exits": 0,
    "label": "Feb. 2026",
    "start": "2026-02-01"
   },
   {
    "count": 212,
    "end": "2026-03-31",
    "entries": 0,
    "exits": 0,
    "label": "März 2026",
    "start": "2026-03-01"
   },
   {
    "count": 212,
    "end": "2026-04-30",
    "entries": 0,
    "exits": 0,
    "label": "Apr. 2026",
    "start": "2026-04-01"
   },
   {
    "count": 212,
    "end": "2026-05-31",
    "entries": 0,
    "exits": 0,
    "label": "Mai 2026",
    "start": "2026-05-01"
   },
   {
    "count": 212,
    "end": "2026-06-30",
    "entries": 0,
    "exits": 0,
    "label": "Juni 2026",
    "start": "2026-06-01"
   },
   {
    "count": 212,
    "end": "2026-07-31",
    "entries": 0,
    "exits": 0,
    "label": "Juli 2026",
    "start": "2026-07-01"
   },
   {
    "count": 212,
    "end": "2026-08-31",
    "entries": 0,
    "exits": 0,
    "label": "Aug. 2026",
    "start": "2026-08-01"
   },
   {
    "count": 212,
    "end": "2026-09-30",
    "entries": 0,
    "exits": 0,
    "label": "Sept. 2026",
    "start": "2026-09-01"
   },
   {
    "count": 212,
    "end": "2026-10-31",
    "entries": 0,
    "exits": 0,
    "label": "Okt. 2026",
    "start": "2026-10-01"
   },
   {
    "count": 212,
    "end": "2026-11-30",
    "entries": 0,
    "exits": 0,
    "label": "Nov. 2026",
    "start": "2026-11-01"
   },
   {
    "count": 212,
    "end": "2026-12-02",
    "entries": 0,
    "exits": 0,
    "label": "Dez. 2026",
    "start": "2026-12-01"
   }
  ],
  "earliest": "1967-03-01",
  "exit_reasons": [],
  "groups": [
   {
    "id": 5031,
    "name": "Batterie Donnerhall",
    "values": [
     12,
     12,
     12,
     12,
     12,
     12,
     12,
     12,
     12,
     12,
     12,
     12
    ]
   },
   {
    "id": 5019,
    "name": "Grenadierzug Eichenlaub",
    "values": [
     13,
     13,
     13,
     13,
     13,
     13,
     13,
     13,
     13,
     13,
     13,
     13
    ]
   },
   {
    "id": 5023,
    "name": "Jägerzug Grünröcke",
    "values": [
     14,
     14,
     14,
     14,
     14,
     14,
     14,
     14,
     14,
     14,
     14,
     14
    ]
   },
   {
    "id": 5034,
    "name": "Reiterzug Steigbügel",
    "values": [
     7,
     7,
     7,
     7,
     7,
     7,
     7,
     7,
     7,
     7,
     7,
     7
    ]
   },
   {
    "id": 5028,
    "name": "Zug Fröhliche Runde",
    "values": [
     9,
     9,
     9,
     9,
     9,
     9,
     9,
     9,
     9,
     9,
     9,
     9
    ]
   },
   {
    "id": 5037,
    "name": "Zug Ins Schwarze",
    "values": [
     12,
     12,
     12,
     12,
     12,
     12,
     12,
     12,
     12,
     12,
     12,
     12
    ]
   },
   {
    "id": 5032,
    "name": "Batterie Pulverdampf",
    "values": [
     12,
     12,
     12,
     12,
     12,
     12,
     12,
     12,
     12,
     12,
     12,
     12
    ]
   },
   {
    "id": 5020,
    "name": "Grenadierzug Treue Kameraden",
    "values": [
     12,
     12,
     12,
     12,
     12,
     12,
     12,
     12,
     12,
     12,
     12,
     12
    ]
   },
   {
    "id": 5024,
    "name": "Jägerzug Waldeslust",
    "values": [
     11,
     11,
     11,
     11,
     11,
     11,
     11,
     11,
     11,
     11,
     11,
     11
    ]
   },
   {
    "id": 5035,
    "name": "Reiterzug Hufeisen",
    "values": [
     14,
     14,
     14,
     14,
     14,
     14,
     14,
     14,
     14,
     14,
     14,
     14
    ]
   },
   {
    "id": 5029,
    "name": "Zug Gut Schuss",
    "values": [
     12,
     12,
     12,
     12,
     12,
     12,
     12,
     12,
     12,
     12,
     12,
     12
    ]
   },
   {
    "id": 5038,
    "name": "Zug Zehner",
    "values": [
     13,
     13,
     13,
     13,
     13,
     13,
     13,
     13,
     13,
     13,
     13,
     13
    ]
   },
   {
    "id": 5021,
    "name": "Grenadierzug Frohsinn",
    "values": [
     7,
     7,
     7,
     7,
     7,
     7,
     7,
     7,
     7,
     7,
     7,
     7
    ]
   },
   {
    "id": 5025,
    "name": "Jägerzug Hörnerklang",
    "values": [
     14,
     14,
     14,
     14,
     14,
     14,
     14,
     14,
     14,
     14,
     14,
     14
    ]
   },
   {
    "id": 5026,
    "name": "Jägerzug Edelweiß",
    "values": [
     12,
     12,
     12,
     12,
     12,
     12,
     12,
     12,
     12,
     12,
     12,
     12
    ]
   },
   {
    "id": 5039,
    "name": "Tambour",
    "values": [
     24,
     24,
     24,
     24,
     24,
     24,
     24,
     24,
     24,
     24,
     24,
     24
    ]
   },
   {
    "id": null,
    "name": "ohne Korps",
    "values": [
     14,
     14,
     14,
     14,
     14,
     14,
     14,
     14,
     14,
     14,
     14,
     14
    ]
   }
  ],
  "groups_title": "Korps",
  "raster": "monat",
  "summary": {
   "end": 212,
   "entries": 0,
   "exits": 0,
   "start": 212
  },
  "types": [
   {
    "id": 799,
    "name": "aktiv",
    "values": [
     154,
     154,
     154,
     154,
     154,
     154,
     154,
     154,
     154,
     154,
     154,
     154
    ]
   },
   {
    "id": 800,
    "name": "passiv",
    "values": [
     44,
     44,
     44,
     44,
     44,
     44,
     44,
     44,
     44,
     44,
     44,
     44
    ]
   },
   {
    "id": 801,
    "name": "Ehrenmitglied",
    "values": [
     4,
     4,
     4,
     4,
     4,
     4,
     4,
     4,
     4,
     4,
     4,
     4
    ]
   },
   {
    "id": 802,
    "name": "Jungschütze",
    "values": [
     10,
     10,
     10,
     10,
     10,
     10,
     10,
     10,
     10,
     10,
     10,
     10
    ]
   }
  ],
  "von": "2026-01-01"
 }
]
