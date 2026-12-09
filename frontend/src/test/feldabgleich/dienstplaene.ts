// Erzeugt von scripts/feldabgleich.mjs aus backend/config/feldabgleich, nicht von Hand ändern.
// Echte Antworten des Servers (Demoverein, erfundene Daten). Meldet die Typprüfung
// hier einen Fehler, passen Server und Typ nicht zusammen: den Typ in
// src/api/helpers.ts anpassen (oder den Server).
import type { DoneList, HelperChoice, HelperPlan, PickedMember, PlanEvent, PortalHelpers } from '../../api/helpers.ts'

export const befaehigungen: (HelperChoice[])[] = [
 [
  {
   "id": 310,
   "name": "Ersthelfer"
  },
  {
   "id": 309,
   "name": "Standaufsicht"
  },
  {
   "id": 311,
   "name": "Jugendbasislizenz"
  },
  {
   "id": 312,
   "name": "Erweitertes Führungszeugnis"
  },
  {
   "id": 313,
   "name": "Spielerpass"
  },
  {
   "id": 314,
   "name": "Hygieneschulung"
  }
 ]
]

export const eigene: (PortalHelpers)[] = [
 {
  "mine": [
   {
    "duty": "Theke",
    "ends_at": "2026-12-29T17:00:00Z",
    "id": 1776,
    "location": "",
    "plan": "Sommerfest",
    "starts_at": "2026-12-29T13:00:00Z"
   }
  ],
  "plans": [
   {
    "cancel_days": 2,
    "duties": [
     {
      "description": "",
      "id": 426,
      "location": "Festzelt",
      "min_age": null,
      "name": "Theke",
      "qualification": "",
      "shifts": [
       {
        "can_cancel": false,
        "ends_at": "2027-07-11T16:00:00Z",
        "id": 849,
        "mine": null,
        "names": [
         "Dennis Pseudonymer",
         "Ulrich Annahmer"
        ],
        "needed": 4,
        "note": "",
        "past": false,
        "starts_at": "2027-07-11T12:00:00Z",
        "taken": 2
       },
       {
        "can_cancel": false,
        "ends_at": "2027-07-11T20:00:00Z",
        "id": 850,
        "mine": null,
        "names": [],
        "needed": 4,
        "note": "",
        "past": false,
        "starts_at": "2027-07-11T16:00:00Z",
        "taken": 0
       },
       {
        "can_cancel": false,
        "ends_at": "2027-07-12T00:00:00Z",
        "id": 851,
        "mine": null,
        "names": [],
        "needed": 4,
        "note": "",
        "past": false,
        "starts_at": "2027-07-11T20:00:00Z",
        "taken": 0
       }
      ]
     },
     {
      "description": "",
      "id": 427,
      "location": "Eingang",
      "min_age": null,
      "name": "Kasse",
      "qualification": "",
      "shifts": [
       {
        "can_cancel": false,
        "ends_at": "2027-07-11T16:00:00Z",
        "id": 852,
        "mine": null,
        "names": [
         "Robert Exemplarius",
         "Ludwig Skizzenbach"
        ],
        "needed": 2,
        "note": "",
        "past": false,
        "starts_at": "2027-07-11T12:00:00Z",
        "taken": 2
       },
       {
        "can_cancel": false,
        "ends_at": "2027-07-11T20:00:00Z",
        "id": 853,
        "mine": null,
        "names": [
         "Nils Modellhaus",
         "Carsten Ausgedachtler"
        ],
        "needed": 2,
        "note": "",
        "past": false,
        "starts_at": "2027-07-11T16:00:00Z",
        "taken": 2
       },
       {
        "can_cancel": false,
        "ends_at": "2027-07-12T00:00:00Z",
        "id": 854,
        "mine": null,
        "names": [
         "Theresa Musterkötter",
         "Nils Modellhaus"
        ],
        "needed": 2,
        "note": "",
        "past": false,
        "starts_at": "2027-07-11T20:00:00Z",
        "taken": 2
       }
      ]
     },
     {
      "description": "",
      "id": 428,
      "location": "Festplatz",
      "min_age": null,
      "name": "Grill",
      "qualification": "",
      "shifts": [
       {
        "can_cancel": false,
        "ends_at": "2027-07-11T16:00:00Z",
        "id": 855,
        "mine": null,
        "names": [],
        "needed": 3,
        "note": "",
        "past": false,
        "starts_at": "2027-07-11T12:00:00Z",
        "taken": 0
       },
       {
        "can_cancel": false,
        "ends_at": "2027-07-11T20:00:00Z",
        "id": 856,
        "mine": null,
        "names": [
         "Ulrich Annahmer",
         "Ludwig Beispielhoff",
         "Oskar Vorlagenberg"
        ],
        "needed": 3,
        "note": "",
        "past": false,
        "starts_at": "2027-07-11T16:00:00Z",
        "taken": 3
       },
       {
        "can_cancel": false,
        "ends_at": "2027-07-12T00:00:00Z",
        "id": 857,
        "mine": null,
        "names": [],
        "needed": 3,
        "note": "",
        "past": false,
        "starts_at": "2027-07-11T20:00:00Z",
        "taken": 0
       }
      ]
     },
     {
      "description": "",
      "id": 429,
      "location": "Festplatz",
      "min_age": null,
      "name": "Aufbau",
      "qualification": "",
      "shifts": [
       {
        "can_cancel": false,
        "ends_at": "2027-07-10T12:00:00Z",
        "id": 858,
        "mine": null,
        "names": [
         "Ulrich Annahmer",
         "Nils Modellhaus",
         "Ludwig Simulanski",
         "Gregor Platzhalter-Berg"
        ],
        "needed": 6,
        "note": "",
        "past": false,
        "starts_at": "2027-07-10T08:00:00Z",
        "taken": 4
       }
      ]
     }
    ],
    "event_title": "Schützenfest",
    "id": 222,
    "max_shifts": 3,
    "note": "Bitte tragt euch für mindestens eine Schicht ein.",
    "signup": "self",
    "title": "Helfer Schützenfest",
    "unit": ""
   },
   {
    "cancel_days": 2,
    "duties": [
     {
      "description": "",
      "id": 432,
      "location": "",
      "min_age": 16,
      "name": "Theke",
      "qualification": "",
      "shifts": [
       {
        "can_cancel": true,
        "ends_at": "2026-12-29T17:00:00Z",
        "id": 861,
        "mine": 1776,
        "names": [
         "Mia Erdachtberg"
        ],
        "needed": 3,
        "note": "",
        "past": false,
        "starts_at": "2026-12-29T13:00:00Z",
        "taken": 1
       },
       {
        "can_cancel": false,
        "ends_at": "2026-12-29T21:00:00Z",
        "id": 862,
        "mine": null,
        "names": [],
        "needed": 3,
        "note": "",
        "past": false,
        "starts_at": "2026-12-29T17:00:00Z",
        "taken": 0
       }
      ]
     }
    ],
    "event_title": "",
    "id": 225,
    "max_shifts": 2,
    "note": "",
    "signup": "self",
    "title": "Sommerfest",
    "unit": ""
   }
  ]
 }
]

export const einheiten: (HelperChoice[])[] = [
 [
  {
   "id": 1540,
   "name": "Batterie Donnerhall"
  },
  {
   "id": 1527,
   "name": "Grenadierkorps"
  },
  {
   "id": 1528,
   "name": "Grenadierzug Eichenlaub"
  },
  {
   "id": 1532,
   "name": "Jägerzug Grünröcke"
  },
  {
   "id": 1543,
   "name": "Reiterzug Steigbügel"
  },
  {
   "id": 1537,
   "name": "Zug Fröhliche Runde"
  },
  {
   "id": 1546,
   "name": "Zug Ins Schwarze"
  },
  {
   "id": 1541,
   "name": "Batterie Pulverdampf"
  },
  {
   "id": 1529,
   "name": "Grenadierzug Treue Kameraden"
  },
  {
   "id": 1531,
   "name": "Jägerkorps"
  },
  {
   "id": 1533,
   "name": "Jägerzug Waldeslust"
  },
  {
   "id": 1544,
   "name": "Reiterzug Hufeisen"
  },
  {
   "id": 1538,
   "name": "Zug Gut Schuss"
  },
  {
   "id": 1547,
   "name": "Zug Zehner"
  },
  {
   "id": 1530,
   "name": "Grenadierzug Frohsinn"
  },
  {
   "id": 1534,
   "name": "Jägerzug Hörnerklang"
  },
  {
   "id": 1536,
   "name": "Schützenlust"
  },
  {
   "id": 1539,
   "name": "Artilleriekorps"
  },
  {
   "id": 1535,
   "name": "Jägerzug Edelweiß"
  },
  {
   "id": 1542,
   "name": "Reiterkorps"
  },
  {
   "id": 1545,
   "name": "Scheibenschützen"
  },
  {
   "id": 1548,
   "name": "Tambourkorps Musterstadt"
  },
  {
   "id": 1549,
   "name": "Jugendgruppe"
  }
 ]
]

export const geleistet: (DoneList)[] = [
 {
  "people": [
   {
    "external": false,
    "membership": 14381,
    "minutes": 240,
    "name": "Anke Annahmer",
    "shifts": 1
   },
   {
    "external": false,
    "membership": 14311,
    "minutes": 240,
    "name": "Dennis Pseudonymer",
    "shifts": 1
   },
   {
    "external": false,
    "membership": 14309,
    "minutes": 240,
    "name": "Ludwig Beispielhoff",
    "shifts": 1
   },
   {
    "external": false,
    "membership": 14318,
    "minutes": 240,
    "name": "Ludwig Skizzenbach",
    "shifts": 1
   },
   {
    "external": false,
    "membership": 14308,
    "minutes": 240,
    "name": "Nils Modellhaus",
    "shifts": 1
   },
   {
    "external": false,
    "membership": 14307,
    "minutes": 240,
    "name": "Nils Probst-Erfunden",
    "shifts": 1
   },
   {
    "external": false,
    "membership": 14314,
    "minutes": 240,
    "name": "Oskar Vorlagenberg",
    "shifts": 1
   },
   {
    "external": false,
    "membership": 14312,
    "minutes": 240,
    "name": "Paul Beispielhoff",
    "shifts": 1
   },
   {
    "external": false,
    "membership": 14310,
    "minutes": 240,
    "name": "Robert Exemplarius",
    "shifts": 1
   },
   {
    "external": false,
    "membership": 14315,
    "minutes": 240,
    "name": "Sven Exemplarius",
    "shifts": 1
   },
   {
    "external": false,
    "membership": 14317,
    "minutes": 240,
    "name": "Sven Musterkötter",
    "shifts": 1
   },
   {
    "external": false,
    "membership": 14313,
    "minutes": 240,
    "name": "Theresa Musterkötter",
    "shifts": 1
   },
   {
    "external": false,
    "membership": 14316,
    "minutes": 240,
    "name": "Timo Probandt",
    "shifts": 1
   }
  ],
  "year": 2026
 }
]

export const liste: (HelperPlan[])[] = [
 [
  {
   "can_callout": true,
   "can_edit": true,
   "cancel_days": 2,
   "event": null,
   "event_starts_at": null,
   "event_title": "",
   "id": 226,
   "max_shifts": 2,
   "needed": 4,
   "open": 3,
   "remind_days": 1,
   "show_names": true,
   "signup": "self",
   "status": "draft",
   "title": "Herbstfest",
   "version": 1
  },
  {
   "can_callout": true,
   "can_edit": true,
   "cancel_days": 2,
   "event": null,
   "event_starts_at": null,
   "event_title": "",
   "id": 225,
   "max_shifts": 2,
   "needed": 6,
   "open": 5,
   "remind_days": 1,
   "show_names": true,
   "signup": "self",
   "status": "published",
   "title": "Sommerfest",
   "version": 2
  },
  {
   "can_callout": true,
   "can_edit": true,
   "cancel_days": 2,
   "event": 1969,
   "event_starts_at": "2027-05-23T10:00:00Z",
   "event_title": "Biwak",
   "id": 224,
   "max_shifts": null,
   "needed": 0,
   "open": 0,
   "remind_days": 1,
   "show_names": true,
   "signup": "self",
   "status": "draft",
   "title": "Thekendienst",
   "version": 1
  },
  {
   "can_callout": true,
   "can_edit": true,
   "cancel_days": 2,
   "event": 1982,
   "event_starts_at": "2026-10-30T08:00:00Z",
   "event_title": "Arbeitseinsatz Schützenhaus",
   "id": 223,
   "max_shifts": null,
   "needed": 12,
   "open": 0,
   "remind_days": 1,
   "show_names": true,
   "signup": "assign",
   "status": "closed",
   "title": "Arbeitseinsatz Schützenhaus",
   "version": 1
  },
  {
   "can_callout": true,
   "can_edit": true,
   "cancel_days": 2,
   "event": 1965,
   "event_starts_at": "2027-07-10T22:00:00Z",
   "event_title": "Schützenfest",
   "id": 222,
   "max_shifts": 3,
   "needed": 33,
   "open": 18,
   "remind_days": 1,
   "show_names": true,
   "signup": "self",
   "status": "published",
   "title": "Helfer Schützenfest",
   "version": 1
  }
 ]
]

export const mitglieder: (PickedMember[])[] = [
 [
  {
   "first_name": "Anke",
   "id": 14381,
   "last_name": "Annahmer"
  },
  {
   "first_name": "Carsten",
   "id": 14467,
   "last_name": "Annahmer"
  },
  {
   "first_name": "Dennis",
   "id": 14336,
   "last_name": "Annahmer"
  },
  {
   "first_name": "Emil",
   "id": 14286,
   "last_name": "Annahmer"
  },
  {
   "first_name": "Hannes",
   "id": 14371,
   "last_name": "Annahmer"
  },
  {
   "first_name": "Jakob",
   "id": 14290,
   "last_name": "Annahmer"
  },
  {
   "first_name": "Kurt",
   "id": 14390,
   "last_name": "Annahmer"
  },
  {
   "first_name": "Nils",
   "id": 14345,
   "last_name": "Annahmer"
  },
  {
   "first_name": "Theresa",
   "id": 14293,
   "last_name": "Annahmer"
  },
  {
   "first_name": "Ulrich",
   "id": 14319,
   "last_name": "Annahmer"
  }
 ]
]

export const plan: (HelperPlan)[] = [
 {
  "can_callout": true,
  "can_edit": true,
  "cancel_days": 2,
  "duties": [
   {
    "description": "",
    "id": 433,
    "location": "",
    "min_age": null,
    "name": "Ausschank",
    "position": 0,
    "qualification": 314,
    "qualification_name": "Hygieneschulung",
    "shifts": [
     {
      "assignments": [
       {
        "done": true,
        "external": false,
        "id": 1777,
        "membership": 14381,
        "name": "Anke Annahmer",
        "origin": "assigned",
        "phone": "",
        "qualification_issue": "",
        "quota": null,
        "status": "active"
       }
      ],
      "ends_at": "2026-12-08T13:00:00Z",
      "id": 863,
      "needed": 4,
      "note": "",
      "quotas": [
       {
        "count": 2,
        "department": 1540,
        "filled": 0,
        "id": 3,
        "unit": "Batterie Donnerhall"
       }
      ],
      "starts_at": "2026-12-08T09:00:00Z",
      "taken": 1
     }
    ]
   }
  ],
  "event": null,
  "event_starts_at": null,
  "event_title": "",
  "id": 226,
  "max_shifts": 2,
  "needed": 4,
  "note": "",
  "open": 3,
  "remind_days": 1,
  "show_names": true,
  "signup": "self",
  "status": "draft",
  "title": "Herbstfest",
  "version": 1
 },
 {
  "can_callout": true,
  "can_edit": true,
  "cancel_days": 2,
  "duties": [
   {
    "description": "",
    "id": 432,
    "location": "",
    "min_age": 16,
    "name": "Theke",
    "position": 0,
    "qualification": null,
    "qualification_name": "",
    "shifts": [
     {
      "assignments": [
       {
        "done": null,
        "external": false,
        "id": 1776,
        "membership": 14306,
        "name": "Mia Erdachtberg",
        "origin": "self",
        "phone": "",
        "quota": null,
        "status": "active"
       }
      ],
      "ends_at": "2026-12-29T17:00:00Z",
      "id": 861,
      "needed": 3,
      "note": "",
      "quotas": [],
      "starts_at": "2026-12-29T13:00:00Z",
      "taken": 1
     },
     {
      "assignments": [],
      "ends_at": "2026-12-29T21:00:00Z",
      "id": 862,
      "needed": 3,
      "note": "",
      "quotas": [],
      "starts_at": "2026-12-29T17:00:00Z",
      "taken": 0
     }
    ]
   }
  ],
  "event": null,
  "event_starts_at": null,
  "event_title": "",
  "id": 225,
  "max_shifts": 2,
  "needed": 6,
  "note": "",
  "open": 5,
  "remind_days": 1,
  "show_names": true,
  "signup": "self",
  "status": "published",
  "title": "Sommerfest",
  "version": 2
 },
 {
  "can_callout": true,
  "can_edit": true,
  "cancel_days": 2,
  "duties": [],
  "event": 1969,
  "event_starts_at": "2027-05-23T10:00:00Z",
  "event_title": "Biwak",
  "id": 224,
  "max_shifts": null,
  "needed": 0,
  "note": "",
  "open": 0,
  "remind_days": 1,
  "show_names": true,
  "signup": "self",
  "status": "draft",
  "title": "Thekendienst",
  "version": 1
 }
]

export const termine: (PlanEvent[])[] = [
 [
  {
   "id": 1981,
   "starts_at": "2026-11-15T18:30:00Z",
   "title": "Vorstandssitzung"
  },
  {
   "id": 1985,
   "starts_at": "2026-11-18T18:30:00Z",
   "title": "LG 1 – SSV Beispielheim"
  },
  {
   "id": 1993,
   "starts_at": "2026-11-19T18:00:00Z",
   "title": "Jahreshauptversammlung"
  },
  {
   "id": 1986,
   "starts_at": "2026-12-02T18:30:00Z",
   "title": "Schützengilde Probstein – LG 1"
  },
  {
   "id": 1995,
   "starts_at": "2026-12-12T17:00:00Z",
   "title": "SV Beispielhausen – LG J"
  },
  {
   "id": 1987,
   "starts_at": "2026-12-16T18:30:00Z",
   "title": "LG 1 – SV Erfundenhausen"
  },
  {
   "id": 1990,
   "starts_at": "2026-12-29T18:00:00Z",
   "title": "Bezirksversammlung"
  },
  {
   "id": 1994,
   "starts_at": "2026-12-30T09:47:02.994318Z",
   "title": "Platzkonzert"
  },
  {
   "id": 1988,
   "starts_at": "2026-12-30T18:30:00Z",
   "title": "BSV Musterbach – LG 1"
  },
  {
   "id": 1984,
   "starts_at": "2027-01-08T09:00:00Z",
   "title": "Bezirksschützenfest in Beispielheim"
  },
  {
   "id": 1992,
   "starts_at": "2027-01-08T18:00:00Z",
   "title": "Jahreshauptversammlung"
  },
  {
   "id": 1989,
   "starts_at": "2027-01-13T18:30:00Z",
   "title": "LG 1 – Schützenbruderschaft Testdorf"
  },
  {
   "id": 1983,
   "starts_at": "2027-01-23T10:00:00Z",
   "title": "Familienfest mit Kinderschützenfest"
  },
  {
   "id": 1966,
   "starts_at": "2027-03-06T18:00:00Z",
   "title": "Generalversammlung"
  },
  {
   "id": 1969,
   "starts_at": "2027-05-23T10:00:00Z",
   "title": "Biwak"
  },
  {
   "id": 1967,
   "starts_at": "2027-06-20T12:00:00Z",
   "title": "Königsschießen"
  },
  {
   "id": 1965,
   "starts_at": "2027-07-10T22:00:00Z",
   "title": "Schützenfest"
  }
 ]
]
