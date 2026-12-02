// Erzeugt von scripts/feldabgleich.mjs aus backend/config/feldabgleich, nicht von Hand ändern.
// Echte Antworten des Servers (Demoverein, erfundene Daten). Meldet die Typprüfung
// hier einen Fehler, passen Server und Typ nicht zusammen: den Typ in
// src/api/letterhead.ts anpassen (oder den Server).
import type { LetterheadState, MyLetterheads } from '../../api/letterhead.ts'

export const eigene: (MyLetterheads)[] = [
 {
  "choices": [],
  "contexts": [
   {
    "functions": [
     {
      "contact_email": "vorstand@sv-musterstadt.test",
      "key": "role:14398",
      "name": "Vorstand"
     }
    ],
    "key": "org:4609",
    "name": "Vera Vorstand",
    "organization": {
     "id": 4609,
     "name": "Schützenverein Musterstadt 1823 e.V.",
     "type": "club"
    },
    "own": {
     "address": [
      "Am Schützenplatz 3",
      "12345 Musterstadt"
     ],
     "email": "vorstand@sv-musterstadt.test",
     "phone": ""
    },
    "units": [
     {
      "contact": {
       "email": "vorstand@sv-musterstadt.test",
       "phone": ""
      },
      "id": 4609,
      "is_self": true,
      "name": "Schützenverein Musterstadt 1823 e.V."
     },
     {
      "contact": {
       "email": "vorstand@sv-musterstadt.test",
       "phone": ""
      },
      "id": 4610,
      "is_self": false,
      "name": "Grenadierkorps"
     },
     {
      "contact": {
       "email": "vorstand@sv-musterstadt.test",
       "phone": ""
      },
      "id": 4611,
      "is_self": false,
      "name": "Grenadierzug Eichenlaub"
     },
     {
      "contact": {
       "email": "vorstand@sv-musterstadt.test",
       "phone": ""
      },
      "id": 4612,
      "is_self": false,
      "name": "Grenadierzug Treue Kameraden"
     },
     {
      "contact": {
       "email": "vorstand@sv-musterstadt.test",
       "phone": ""
      },
      "id": 4613,
      "is_self": false,
      "name": "Grenadierzug Frohsinn"
     },
     {
      "contact": {
       "email": "vorstand@sv-musterstadt.test",
       "phone": ""
      },
      "id": 4614,
      "is_self": false,
      "name": "Jägerkorps"
     },
     {
      "contact": {
       "email": "vorstand@sv-musterstadt.test",
       "phone": ""
      },
      "id": 4615,
      "is_self": false,
      "name": "Jägerzug Grünröcke"
     },
     {
      "contact": {
       "email": "vorstand@sv-musterstadt.test",
       "phone": ""
      },
      "id": 4616,
      "is_self": false,
      "name": "Jägerzug Waldeslust"
     },
     {
      "contact": {
       "email": "vorstand@sv-musterstadt.test",
       "phone": ""
      },
      "id": 4617,
      "is_self": false,
      "name": "Jägerzug Hörnerklang"
     },
     {
      "contact": {
       "email": "vorstand@sv-musterstadt.test",
       "phone": ""
      },
      "id": 4618,
      "is_self": false,
      "name": "Jägerzug Edelweiß"
     },
     {
      "contact": {
       "email": "vorstand@sv-musterstadt.test",
       "phone": ""
      },
      "id": 4619,
      "is_self": false,
      "name": "Schützenlust"
     },
     {
      "contact": {
       "email": "vorstand@sv-musterstadt.test",
       "phone": ""
      },
      "id": 4620,
      "is_self": false,
      "name": "Zug Fröhliche Runde"
     },
     {
      "contact": {
       "email": "vorstand@sv-musterstadt.test",
       "phone": ""
      },
      "id": 4621,
      "is_self": false,
      "name": "Zug Gut Schuss"
     },
     {
      "contact": {
       "email": "vorstand@sv-musterstadt.test",
       "phone": ""
      },
      "id": 4622,
      "is_self": false,
      "name": "Artilleriekorps"
     },
     {
      "contact": {
       "email": "vorstand@sv-musterstadt.test",
       "phone": ""
      },
      "id": 4623,
      "is_self": false,
      "name": "Batterie Donnerhall"
     },
     {
      "contact": {
       "email": "vorstand@sv-musterstadt.test",
       "phone": ""
      },
      "id": 4624,
      "is_self": false,
      "name": "Batterie Pulverdampf"
     },
     {
      "contact": {
       "email": "vorstand@sv-musterstadt.test",
       "phone": ""
      },
      "id": 4625,
      "is_self": false,
      "name": "Reiterkorps"
     },
     {
      "contact": {
       "email": "vorstand@sv-musterstadt.test",
       "phone": ""
      },
      "id": 4626,
      "is_self": false,
      "name": "Reiterzug Steigbügel"
     },
     {
      "contact": {
       "email": "vorstand@sv-musterstadt.test",
       "phone": ""
      },
      "id": 4627,
      "is_self": false,
      "name": "Reiterzug Hufeisen"
     },
     {
      "contact": {
       "email": "vorstand@sv-musterstadt.test",
       "phone": ""
      },
      "id": 4628,
      "is_self": false,
      "name": "Scheibenschützen"
     },
     {
      "contact": {
       "email": "vorstand@sv-musterstadt.test",
       "phone": ""
      },
      "id": 4629,
      "is_self": false,
      "name": "Zug Ins Schwarze"
     },
     {
      "contact": {
       "email": "vorstand@sv-musterstadt.test",
       "phone": ""
      },
      "id": 4630,
      "is_self": false,
      "name": "Zug Zehner"
     },
     {
      "contact": {
       "email": "vorstand@sv-musterstadt.test",
       "phone": ""
      },
      "id": 4631,
      "is_self": false,
      "name": "Tambourkorps Musterstadt"
     },
     {
      "contact": {
       "email": "vorstand@sv-musterstadt.test",
       "phone": ""
      },
      "id": 4632,
      "is_self": false,
      "name": "Jugendgruppe"
     }
    ]
   }
  ],
  "notices": []
 }
]

export const verein: (LetterheadState)[] = [
 {
  "accounts": [
   {
    "bank": "Musterbank (erfunden)",
    "iban": "DE14 1234 5678 0000 0047 11",
    "id": 500,
    "name": "Girokonto"
   }
  ],
  "board": [
   {
    "name": "Vera Vorstand",
    "role": "Vorstand"
   },
   {
    "name": "Sonja Schreiber",
    "role": "Schriftführer"
   }
  ],
  "hints": [
   "Es ist kein Logo/Wappen hinterlegt (Einstellungen › Erscheinungsbild).",
   "Die Linienfarbe hebt sich auf Weiß kaum ab (Kontrast 2,4:1, empfohlen mindestens 3:1)."
  ],
  "letterhead": {
   "account": null,
   "closing": "Mit freundlichen Grüßen",
   "font": "Arial",
   "font_fallback": "Arial",
   "footer_line": true,
   "form": "b",
   "head_line": true,
   "head_name": "",
   "head_name_small": false,
   "heading_font": "",
   "heading_font_fallback": "Georgia",
   "line_color": "1",
   "logo_position": "right",
   "logo_size": "medium",
   "mode": "own",
   "salutation": "Sehr geehrte Damen und Herren,",
   "show_bank": true,
   "show_board": true,
   "show_email": true,
   "show_name": true,
   "show_phone": true,
   "show_register": true,
   "show_social": true,
   "show_website": true,
   "table_line_color": "0",
   "table_stripe": "grey",
   "tagline": "",
   "title_color": "black",
   "updated_at": "2026-12-02T08:33:43.167422+01:00"
  },
  "logo_url": null,
  "may_have_own": true,
  "organization": {
   "id": 4609,
   "name": "Schützenverein Musterstadt 1823 e.V.",
   "type": "club"
  },
  "owner": {
   "id": 4609,
   "is_self": true,
   "name": "Schützenverein Musterstadt 1823 e.V."
  },
  "palette": [
   {
    "color": "#14365d",
    "contrast": 12.24,
    "slot": 0
   },
   {
    "color": "#c8a13a",
    "contrast": 2.44,
    "slot": 1
   }
  ],
  "proposals": [],
  "web_fonts": [
   "Atkinson Hyperlegible",
   "Crimson Pro",
   "Open Sans",
   "Oswald",
   "Roboto",
   "Source Sans 3",
   "UnifrakturMaguntia"
  ]
 }
]
