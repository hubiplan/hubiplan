// Erzeugt von scripts/feldabgleich.mjs aus backend/config/feldabgleich, nicht von Hand ändern.
// Echte Antworten des Servers (Demoverein, erfundene Daten). Meldet die Typprüfung
// hier einen Fehler, passen Server und Typ nicht zusammen: den Typ in
// src/api/helpers.ts anpassen (oder den Server).
import type { DoneList, HelperChoice, HelperPlan, PickedMember, PlanEvent, PortalHelpers } from '../../api/helpers.ts'

export const befaehigungen: (HelperChoice[])[] = [
 [
  {
   "id": 67,
   "name": "Ersthelfer"
  },
  {
   "id": 66,
   "name": "Standaufsicht"
  },
  {
   "id": 68,
   "name": "Jugendbasislizenz"
  },
  {
   "id": 69,
   "name": "Erweitertes Führungszeugnis"
  },
  {
   "id": 70,
   "name": "Spielerpass"
  },
  {
   "id": 71,
   "name": "Hygieneschulung"
  }
 ]
]

export const eigene: (PortalHelpers)[] = [
 {
  "mine": [
   {
    "duty": "Theke",
    "ends_at": "2027-01-11T17:00:00Z",
    "id": 431,
    "location": "",
    "plan": "Sommerfest",
    "starts_at": "2027-01-11T13:00:00Z"
   }
  ],
  "plans": [
   {
    "cancel_days": 2,
    "duties": [
     {
      "description": "",
      "id": 107,
      "location": "Festzelt",
      "min_age": null,
      "name": "Theke",
      "qualification": "",
      "shifts": [
       {
        "can_cancel": false,
        "ends_at": "2027-07-11T16:00:00Z",
        "id": 205,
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
        "id": 206,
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
        "id": 207,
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
      "id": 108,
      "location": "Eingang",
      "min_age": null,
      "name": "Kasse",
      "qualification": "",
      "shifts": [
       {
        "can_cancel": false,
        "ends_at": "2027-07-11T16:00:00Z",
        "id": 208,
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
        "id": 209,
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
        "id": 210,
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
      "id": 109,
      "location": "Festplatz",
      "min_age": null,
      "name": "Grill",
      "qualification": "",
      "shifts": [
       {
        "can_cancel": false,
        "ends_at": "2027-07-11T16:00:00Z",
        "id": 211,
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
        "id": 212,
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
        "id": 213,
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
      "id": 110,
      "location": "Festplatz",
      "min_age": null,
      "name": "Aufbau",
      "qualification": "",
      "shifts": [
       {
        "can_cancel": false,
        "ends_at": "2027-07-10T12:00:00Z",
        "id": 214,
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
    "id": 59,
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
      "id": 113,
      "location": "",
      "min_age": 16,
      "name": "Theke",
      "qualification": "",
      "shifts": [
       {
        "can_cancel": true,
        "ends_at": "2027-01-11T17:00:00Z",
        "id": 217,
        "mine": 431,
        "names": [
         "Mia Erdachtberg"
        ],
        "needed": 3,
        "note": "",
        "past": false,
        "starts_at": "2027-01-11T13:00:00Z",
        "taken": 1
       },
       {
        "can_cancel": false,
        "ends_at": "2027-01-11T21:00:00Z",
        "id": 218,
        "mine": null,
        "names": [],
        "needed": 3,
        "note": "",
        "past": false,
        "starts_at": "2027-01-11T17:00:00Z",
        "taken": 0
       }
      ]
     }
    ],
    "event_title": "",
    "id": 62,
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
   "id": 6040,
   "name": "Batterie Donnerhall"
  },
  {
   "id": 6027,
   "name": "Grenadierkorps"
  },
  {
   "id": 6028,
   "name": "Grenadierzug Eichenlaub"
  },
  {
   "id": 6032,
   "name": "Jägerzug Grünröcke"
  },
  {
   "id": 6043,
   "name": "Reiterzug Steigbügel"
  },
  {
   "id": 6037,
   "name": "Zug Fröhliche Runde"
  },
  {
   "id": 6046,
   "name": "Zug Ins Schwarze"
  },
  {
   "id": 6041,
   "name": "Batterie Pulverdampf"
  },
  {
   "id": 6029,
   "name": "Grenadierzug Treue Kameraden"
  },
  {
   "id": 6031,
   "name": "Jägerkorps"
  },
  {
   "id": 6033,
   "name": "Jägerzug Waldeslust"
  },
  {
   "id": 6044,
   "name": "Reiterzug Hufeisen"
  },
  {
   "id": 6038,
   "name": "Zug Gut Schuss"
  },
  {
   "id": 6047,
   "name": "Zug Zehner"
  },
  {
   "id": 6030,
   "name": "Grenadierzug Frohsinn"
  },
  {
   "id": 6034,
   "name": "Jägerzug Hörnerklang"
  },
  {
   "id": 6036,
   "name": "Schützenlust"
  },
  {
   "id": 6039,
   "name": "Artilleriekorps"
  },
  {
   "id": 6035,
   "name": "Jägerzug Edelweiß"
  },
  {
   "id": 6042,
   "name": "Reiterkorps"
  },
  {
   "id": 6045,
   "name": "Scheibenschützen"
  },
  {
   "id": 6048,
   "name": "Tambourkorps Musterstadt"
  },
  {
   "id": 6049,
   "name": "Jugendgruppe"
  }
 ]
]

export const geleistet: (DoneList)[] = [
 {
  "people": [
   {
    "external": false,
    "membership": 7560,
    "minutes": 240,
    "name": "Anke Annahmer",
    "shifts": 1
   },
   {
    "external": false,
    "membership": 7490,
    "minutes": 240,
    "name": "Dennis Pseudonymer",
    "shifts": 1
   },
   {
    "external": false,
    "membership": 7488,
    "minutes": 240,
    "name": "Ludwig Beispielhoff",
    "shifts": 1
   },
   {
    "external": false,
    "membership": 7497,
    "minutes": 240,
    "name": "Ludwig Skizzenbach",
    "shifts": 1
   },
   {
    "external": false,
    "membership": 7487,
    "minutes": 240,
    "name": "Nils Modellhaus",
    "shifts": 1
   },
   {
    "external": false,
    "membership": 7486,
    "minutes": 240,
    "name": "Nils Probst-Erfunden",
    "shifts": 1
   },
   {
    "external": false,
    "membership": 7493,
    "minutes": 240,
    "name": "Oskar Vorlagenberg",
    "shifts": 1
   },
   {
    "external": false,
    "membership": 7491,
    "minutes": 240,
    "name": "Paul Beispielhoff",
    "shifts": 1
   },
   {
    "external": false,
    "membership": 7489,
    "minutes": 240,
    "name": "Robert Exemplarius",
    "shifts": 1
   },
   {
    "external": false,
    "membership": 7494,
    "minutes": 240,
    "name": "Sven Exemplarius",
    "shifts": 1
   },
   {
    "external": false,
    "membership": 7496,
    "minutes": 240,
    "name": "Sven Musterkötter",
    "shifts": 1
   },
   {
    "external": false,
    "membership": 7492,
    "minutes": 240,
    "name": "Theresa Musterkötter",
    "shifts": 1
   },
   {
    "external": false,
    "membership": 7495,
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
   "id": 63,
   "max_shifts": 2,
   "needed": 4,
   "open": 2,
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
   "id": 62,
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
   "event": 855,
   "event_starts_at": "2027-05-23T10:00:00Z",
   "event_title": "Biwak",
   "id": 61,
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
   "event": 868,
   "event_starts_at": "2026-11-12T08:00:00Z",
   "event_title": "Arbeitseinsatz Schützenhaus",
   "id": 60,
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
   "event": 851,
   "event_starts_at": "2027-07-10T22:00:00Z",
   "event_title": "Schützenfest",
   "id": 59,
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
   "id": 7560,
   "last_name": "Annahmer"
  },
  {
   "first_name": "Carsten",
   "id": 7646,
   "last_name": "Annahmer"
  },
  {
   "first_name": "Dennis",
   "id": 7515,
   "last_name": "Annahmer"
  },
  {
   "first_name": "Emil",
   "id": 7465,
   "last_name": "Annahmer"
  },
  {
   "first_name": "Hannes",
   "id": 7550,
   "last_name": "Annahmer"
  },
  {
   "first_name": "Jakob",
   "id": 7469,
   "last_name": "Annahmer"
  },
  {
   "first_name": "Kurt",
   "id": 7569,
   "last_name": "Annahmer"
  },
  {
   "first_name": "Nils",
   "id": 7524,
   "last_name": "Annahmer"
  },
  {
   "first_name": "Theresa",
   "id": 7472,
   "last_name": "Annahmer"
  },
  {
   "first_name": "Ulrich",
   "id": 7498,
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
    "id": 114,
    "location": "",
    "min_age": null,
    "name": "Ausschank",
    "position": 0,
    "qualification": 71,
    "qualification_name": "Hygieneschulung",
    "shifts": [
     {
      "assignments": [
       {
        "done": true,
        "employment": null,
        "external": false,
        "id": 432,
        "membership": 7560,
        "name": "Anke Annahmer",
        "origin": "assigned",
        "phone": "",
        "qualification_issue": "",
        "quota": null,
        "status": "active"
       },
       {
        "done": null,
        "employment": 73,
        "external": false,
        "id": 433,
        "membership": null,
        "name": "Petra Beispiel",
        "origin": "assigned",
        "phone": "",
        "qualification_issue": "",
        "quota": null,
        "status": "active"
       }
      ],
      "ends_at": "2026-12-21T13:00:00Z",
      "id": 219,
      "needed": 4,
      "note": "",
      "quotas": [
       {
        "count": 2,
        "department": 6040,
        "filled": 0,
        "id": 3,
        "unit": "Batterie Donnerhall"
       }
      ],
      "starts_at": "2026-12-21T09:00:00Z",
      "taken": 2
     }
    ]
   }
  ],
  "event": null,
  "event_starts_at": null,
  "event_title": "",
  "id": 63,
  "max_shifts": 2,
  "needed": 4,
  "note": "",
  "open": 2,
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
    "id": 113,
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
        "employment": null,
        "external": false,
        "id": 431,
        "membership": 7485,
        "name": "Mia Erdachtberg",
        "origin": "self",
        "phone": "",
        "quota": null,
        "status": "active"
       }
      ],
      "ends_at": "2027-01-11T17:00:00Z",
      "id": 217,
      "needed": 3,
      "note": "",
      "quotas": [],
      "starts_at": "2027-01-11T13:00:00Z",
      "taken": 1
     },
     {
      "assignments": [],
      "ends_at": "2027-01-11T21:00:00Z",
      "id": 218,
      "needed": 3,
      "note": "",
      "quotas": [],
      "starts_at": "2027-01-11T17:00:00Z",
      "taken": 0
     }
    ]
   }
  ],
  "event": null,
  "event_starts_at": null,
  "event_title": "",
  "id": 62,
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
  "event": 855,
  "event_starts_at": "2027-05-23T10:00:00Z",
  "event_title": "Biwak",
  "id": 61,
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
   "id": 867,
   "starts_at": "2026-11-28T18:30:00Z",
   "title": "Vorstandssitzung"
  },
  {
   "id": 871,
   "starts_at": "2026-12-01T18:30:00Z",
   "title": "LG 1 – SSV Beispielheim"
  },
  {
   "id": 879,
   "starts_at": "2026-12-02T18:00:00Z",
   "title": "Jahreshauptversammlung"
  },
  {
   "id": 872,
   "starts_at": "2026-12-15T18:30:00Z",
   "title": "Schützengilde Probstein – LG 1"
  },
  {
   "id": 883,
   "starts_at": "2026-12-17T14:05:21.495467Z",
   "title": "LG J – TV Beispieldorf"
  },
  {
   "id": 882,
   "starts_at": "2026-12-22T13:05:21.495467Z",
   "title": "LG J – TV Beispieldorf"
  },
  {
   "id": 881,
   "starts_at": "2026-12-25T17:00:00Z",
   "title": "SV Beispielhausen – LG J"
  },
  {
   "id": 873,
   "starts_at": "2026-12-29T18:30:00Z",
   "title": "LG 1 – SV Erfundenhausen"
  },
  {
   "id": 876,
   "starts_at": "2027-01-11T18:00:00Z",
   "title": "Bezirksversammlung"
  },
  {
   "id": 880,
   "starts_at": "2027-01-12T14:05:21.382385Z",
   "title": "Platzkonzert"
  },
  {
   "id": 874,
   "starts_at": "2027-01-12T18:30:00Z",
   "title": "BSV Musterbach – LG 1"
  },
  {
   "id": 870,
   "starts_at": "2027-01-21T09:00:00Z",
   "title": "Bezirksschützenfest in Beispielheim"
  },
  {
   "id": 878,
   "starts_at": "2027-01-21T18:00:00Z",
   "title": "Jahreshauptversammlung"
  },
  {
   "id": 875,
   "starts_at": "2027-01-26T18:30:00Z",
   "title": "LG 1 – Schützenbruderschaft Testdorf"
  },
  {
   "id": 869,
   "starts_at": "2027-02-05T10:00:00Z",
   "title": "Familienfest mit Kinderschützenfest"
  },
  {
   "id": 852,
   "starts_at": "2027-03-06T18:00:00Z",
   "title": "Generalversammlung"
  },
  {
   "id": 855,
   "starts_at": "2027-05-23T10:00:00Z",
   "title": "Biwak"
  },
  {
   "id": 853,
   "starts_at": "2027-06-20T12:00:00Z",
   "title": "Königsschießen"
  },
  {
   "id": 851,
   "starts_at": "2027-07-10T22:00:00Z",
   "title": "Schützenfest"
  }
 ]
]
