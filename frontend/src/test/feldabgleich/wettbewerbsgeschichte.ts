// Erzeugt von scripts/feldabgleich.mjs aus backend/config/feldabgleich, nicht von Hand ändern.
// Echte Antworten des Servers (Demoverein, erfundene Daten). Meldet die Typprüfung
// hier einen Fehler, passen Server und Typ nicht zusammen: den Typ in
// src/api/competitionHistory.ts anpassen (oder den Server).
import type { Award, Grant, MemberHistory, PortalHistory, Series, SeriesArchive, Trophy } from '../../api/competitionHistory.ts'

export const archiv: (SeriesArchive)[] = [
 {
  "description": "",
  "id": 471,
  "name": "Korpspokal",
  "on_website": true,
  "records": [
   {
    "counted_shots": 10,
    "name": "Mia Erdachtberg",
    "scoring": "Einzelwertung",
    "starter": 25478,
    "unit_label": "Ringe",
    "value_text": "100",
    "year": 2026
   },
   {
    "counted_shots": null,
    "name": "Grenadierkorps",
    "scoring": "Korpswertung",
    "starter": null,
    "unit_label": "Punkte",
    "value_text": "275",
    "year": 2026
   }
  ],
  "titles": [
   {
    "competition": 1757,
    "competition_title": "Korpspokalschießen 2026",
    "dignity": null,
    "dignity_name": "",
    "dignity_state": "",
    "full_title": "Korpspokalsieger 2026",
    "id": 422,
    "item": "",
    "manual": false,
    "membership": 109672,
    "name": "Mia Erdachtberg",
    "note": "",
    "place": null,
    "reign": null,
    "scoring_name": "",
    "series": 471,
    "title": "Korpspokalsieger",
    "trophy": 422,
    "trophy_name": "Korpspokal",
    "unit": null,
    "value_text": "",
    "year": 2026
   },
   {
    "competition": null,
    "competition_title": "",
    "dignity": null,
    "dignity_name": "",
    "dignity_state": "",
    "full_title": "Vereinsmeister 2023",
    "id": 423,
    "item": "",
    "manual": true,
    "membership": 109672,
    "name": "Mia Erdachtberg",
    "note": "",
    "place": 2,
    "reign": null,
    "scoring_name": "Luftgewehr",
    "series": 471,
    "title": "Vereinsmeister",
    "trophy": null,
    "trophy_name": "",
    "unit": null,
    "value_text": "385 Ringe",
    "year": 2023
   }
  ],
  "units": [
   {
    "name": "Artilleriekorps",
    "unit": 11661,
    "years": [
     {
      "place": 7,
      "scoring": "Korpswertung",
      "year": 2026
     },
     {
      "place": 7,
      "scoring": "Korpswertung",
      "year": 2025
     }
    ]
   },
   {
    "name": "Grenadierkorps",
    "unit": 11649,
    "years": [
     {
      "place": 1,
      "scoring": "Korpswertung",
      "year": 2026
     },
     {
      "place": 5,
      "scoring": "Korpswertung",
      "year": 2025
     }
    ]
   },
   {
    "name": "Jägerkorps",
    "unit": 11653,
    "years": [
     {
      "place": 6,
      "scoring": "Korpswertung",
      "year": 2026
     },
     {
      "place": 6,
      "scoring": "Korpswertung",
      "year": 2025
     }
    ]
   },
   {
    "name": "Reiterkorps",
    "unit": 11664,
    "years": [
     {
      "place": 2,
      "scoring": "Korpswertung",
      "year": 2026
     },
     {
      "place": 1,
      "scoring": "Korpswertung",
      "year": 2025
     }
    ]
   },
   {
    "name": "Scheibenschützen",
    "unit": 11667,
    "years": [
     {
      "place": 3,
      "scoring": "Korpswertung",
      "year": 2026
     },
     {
      "place": 4,
      "scoring": "Korpswertung",
      "year": 2025
     }
    ]
   },
   {
    "name": "Schützenlust",
    "unit": 11658,
    "years": [
     {
      "place": 4,
      "scoring": "Korpswertung",
      "year": 2026
     },
     {
      "place": 2,
      "scoring": "Korpswertung",
      "year": 2025
     }
    ]
   },
   {
    "name": "Tambourkorps Musterstadt",
    "unit": 11670,
    "years": [
     {
      "place": 5,
      "scoring": "Korpswertung",
      "year": 2026
     },
     {
      "place": 3,
      "scoring": "Korpswertung",
      "year": 2025
     }
    ]
   }
  ],
  "web_slug": "korpspokal",
  "web_slug_auto": true,
  "years": [
   {
    "competition": 1757,
    "date": "2026-05-16",
    "status": "endgueltig",
    "title": "Korpspokalschießen 2026",
    "winners": [
     {
      "field": 29,
      "kind": "einzel",
      "podium": [
       {
        "membership": null,
        "name": "Mia Erdachtberg",
        "place": 1,
        "starter": 25478,
        "unit": null,
        "unit_name": "",
        "value_text": "100"
       },
       {
        "membership": null,
        "name": "Oskar Beispielhoff",
        "place": 2,
        "starter": 25460,
        "unit": 11658,
        "unit_name": "Schützenlust",
        "value_text": "99"
       },
       {
        "membership": null,
        "name": "Gregor Erdachtberg",
        "place": 3,
        "starter": 25466,
        "unit": 11664,
        "unit_name": "Reiterkorps",
        "value_text": "97"
       },
       {
        "membership": null,
        "name": "Rita Fiktiwski",
        "place": 3,
        "starter": 25474,
        "unit": 11670,
        "unit_name": "Tambourkorps Musterstadt",
        "value_text": "97"
       }
      ],
      "scoring": "Einzelwertung"
     },
     {
      "field": 7,
      "kind": "einheit",
      "podium": [
       {
        "membership": null,
        "name": "Grenadierkorps",
        "place": 1,
        "starter": null,
        "unit": 11649,
        "unit_name": "",
        "value_text": "275"
       },
       {
        "membership": null,
        "name": "Reiterkorps",
        "place": 2,
        "starter": null,
        "unit": 11664,
        "unit_name": "",
        "value_text": "273"
       },
       {
        "membership": null,
        "name": "Scheibenschützen",
        "place": 3,
        "starter": null,
        "unit": 11667,
        "unit_name": "",
        "value_text": "272"
       }
      ],
      "scoring": "Korpswertung"
     }
    ],
    "year": 2026
   },
   {
    "competition": 1756,
    "date": "2025-05-16",
    "status": "endgueltig",
    "title": "Korpspokalschießen 2025",
    "winners": [
     {
      "field": 28,
      "kind": "einzel",
      "podium": [
       {
        "membership": null,
        "name": "Paul Entwurfner",
        "place": 1,
        "starter": 25438,
        "unit": 11664,
        "unit_name": "Reiterkorps",
        "value_text": "98"
       },
       {
        "membership": null,
        "name": "Eva Musterkötter",
        "place": 2,
        "starter": 25439,
        "unit": 11664,
        "unit_name": "Reiterkorps",
        "value_text": "95"
       },
       {
        "membership": null,
        "name": "Klara Probandt",
        "place": 2,
        "starter": 25430,
        "unit": 11658,
        "unit_name": "Schützenlust",
        "value_text": "95"
       }
      ],
      "scoring": "Einzelwertung"
     },
     {
      "field": 7,
      "kind": "einheit",
      "podium": [
       {
        "membership": null,
        "name": "Reiterkorps",
        "place": 1,
        "starter": null,
        "unit": 11664,
        "unit_name": "",
        "value_text": "269"
       },
       {
        "membership": null,
        "name": "Schützenlust",
        "place": 2,
        "starter": null,
        "unit": 11658,
        "unit_name": "",
        "value_text": "262"
       },
       {
        "membership": null,
        "name": "Tambourkorps Musterstadt",
        "place": 3,
        "starter": null,
        "unit": 11670,
        "unit_name": "",
        "value_text": "256"
       }
      ],
      "scoring": "Korpswertung"
     }
    ],
    "year": 2025
   }
  ]
 }
]

export const auszeichnungen: (Award[])[] = [
 []
]

export const eigene: (PortalHistory)[] = [
 {
  "grants": [
   {
    "competition": 1757,
    "competition_title": "Korpspokalschießen 2026",
    "dignity": null,
    "dignity_name": "",
    "dignity_state": "",
    "full_title": "Korpspokalsieger 2026",
    "id": 422,
    "item": "",
    "manual": false,
    "name": "Mia Erdachtberg",
    "note": "",
    "place": null,
    "scoring_name": "",
    "series": 471,
    "title": "Korpspokalsieger",
    "trophy": 422,
    "trophy_name": "Korpspokal",
    "unit": null,
    "value_text": "",
    "year": 2026
   },
   {
    "competition": null,
    "competition_title": "",
    "dignity": null,
    "dignity_name": "",
    "dignity_state": "",
    "full_title": "Vereinsmeister 2023",
    "id": 423,
    "item": "",
    "manual": true,
    "name": "Mia Erdachtberg",
    "note": "",
    "place": 2,
    "scoring_name": "Luftgewehr",
    "series": 471,
    "title": "Vereinsmeister",
    "trophy": null,
    "trophy_name": "",
    "unit": null,
    "value_text": "385 Ringe",
    "year": 2023
   }
  ],
  "starts": [
   {
    "competition": 1759,
    "date": "2026-12-03",
    "own": true,
    "results": [
     {
      "field": null,
      "place": null,
      "scoring": "Kopf",
      "unit_label": "",
      "value_text": ""
     }
    ],
    "status": "laeuft",
    "status_label": "läuft",
    "title": "Vogelschießen",
    "unit_name": ""
   },
   {
    "competition": 1757,
    "date": "2026-05-16",
    "own": true,
    "results": [
     {
      "field": 29,
      "place": 1,
      "scoring": "Einzelwertung",
      "unit_label": "Ringe",
      "value_text": "100"
     }
    ],
    "status": "endgueltig",
    "status_label": "endgültig",
    "title": "Korpspokalschießen 2026",
    "unit_name": ""
   }
  ]
 }
]

export const mitglied: (MemberHistory)[] = [
 {
  "can_open": true,
  "grants": [
   {
    "competition": 1757,
    "competition_title": "Korpspokalschießen 2026",
    "dignity": null,
    "dignity_name": "",
    "dignity_state": "",
    "full_title": "Korpspokalsieger 2026",
    "id": 422,
    "item": "",
    "manual": false,
    "membership": 109672,
    "name": "Mia Erdachtberg",
    "note": "",
    "place": null,
    "reign": null,
    "scoring_name": "",
    "series": 471,
    "title": "Korpspokalsieger",
    "trophy": 422,
    "trophy_name": "Korpspokal",
    "unit": null,
    "value_text": "",
    "year": 2026
   },
   {
    "competition": null,
    "competition_title": "",
    "dignity": null,
    "dignity_name": "",
    "dignity_state": "",
    "full_title": "Vereinsmeister 2023",
    "id": 423,
    "item": "",
    "manual": true,
    "membership": 109672,
    "name": "Mia Erdachtberg",
    "note": "",
    "place": 2,
    "reign": null,
    "scoring_name": "Luftgewehr",
    "series": 471,
    "title": "Vereinsmeister",
    "trophy": null,
    "trophy_name": "",
    "unit": null,
    "value_text": "385 Ringe",
    "year": 2023
   }
  ],
  "starts": [
   {
    "competition": 1759,
    "date": "2026-12-03",
    "own": true,
    "results": [
     {
      "field": null,
      "place": null,
      "scoring": "Kopf",
      "unit_label": "",
      "value_text": ""
     }
    ],
    "status": "laeuft",
    "status_label": "läuft",
    "title": "Vogelschießen",
    "unit_name": ""
   },
   {
    "competition": 1757,
    "date": "2026-05-16",
    "own": true,
    "results": [
     {
      "field": 29,
      "place": 1,
      "scoring": "Einzelwertung",
      "unit_label": "Ringe",
      "value_text": "100"
     }
    ],
    "status": "endgueltig",
    "status_label": "endgültig",
    "title": "Korpspokalschießen 2026",
    "unit_name": ""
   }
  ]
 }
]

export const pokale: (Trophy[])[] = [
 [
  {
   "description": "Silber",
   "holders": [
    {
     "competition": 1757,
     "id": 422,
     "kept": false,
     "manual": false,
     "membership": 109672,
     "name": "Mia Erdachtberg",
     "streak": 1,
     "unit": null,
     "year": 2026
    }
   ],
   "id": 422,
   "is_archived": false,
   "keep_after": null,
   "name": "Korpspokal",
   "on_website": true,
   "version": 1
  }
 ]
]

export const reihen: (Series[])[] = [
 [
  {
   "competition_count": 2,
   "description": "",
   "id": 471,
   "name": "Korpspokal",
   "on_website": true,
   "web_slug": "korpspokal",
   "web_slug_auto": true
  }
 ]
]

export const titel: (Grant[])[] = [
 [
  {
   "competition": 1757,
   "competition_title": "Korpspokalschießen 2026",
   "dignity": null,
   "dignity_name": "",
   "dignity_state": "",
   "full_title": "Korpspokalsieger 2026",
   "id": 422,
   "item": "",
   "manual": false,
   "membership": 109672,
   "name": "Mia Erdachtberg",
   "note": "",
   "place": null,
   "reign": null,
   "scoring_name": "",
   "series": 471,
   "title": "Korpspokalsieger",
   "trophy": 422,
   "trophy_name": "Korpspokal",
   "unit": null,
   "value_text": "",
   "year": 2026
  },
  {
   "competition": null,
   "competition_title": "",
   "dignity": null,
   "dignity_name": "",
   "dignity_state": "",
   "full_title": "Vereinsmeister 2023",
   "id": 423,
   "item": "",
   "manual": true,
   "membership": 109672,
   "name": "Mia Erdachtberg",
   "note": "",
   "place": 2,
   "reign": null,
   "scoring_name": "Luftgewehr",
   "series": 471,
   "title": "Vereinsmeister",
   "trophy": null,
   "trophy_name": "",
   "unit": null,
   "value_text": "385 Ringe",
   "year": 2023
  }
 ]
]
