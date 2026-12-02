// Erzeugt von scripts/feldabgleich.mjs aus backend/config/feldabgleich, nicht von Hand ändern.
// Echte Antworten des Servers (Demoverein, erfundene Daten). Meldet die Typprüfung
// hier einen Fehler, passen Server und Typ nicht zusammen: den Typ in
// src/api/helpers.ts anpassen (oder den Server).
import type { DoneList, HelperChoice, HelperPlan, PickedMember, PlanEvent, PortalHelpers } from '../../api/helpers.ts'

export const befaehigungen: (HelperChoice[])[] = [
 [
  {
   "id": 3,
   "name": "Hygieneschulung"
  }
 ]
]

export const eigene: (PortalHelpers)[] = [
 {
  "mine": [
   {
    "duty": "Theke",
    "ends_at": "2026-12-22T17:00:00Z",
    "id": 110,
    "location": "",
    "plan": "Sommerfest",
    "starts_at": "2026-12-22T13:00:00Z"
   }
  ],
  "plans": [
   {
    "cancel_days": 2,
    "duties": [
     {
      "description": "",
      "id": 111,
      "location": "",
      "min_age": 16,
      "name": "Theke",
      "qualification": "",
      "shifts": [
       {
        "can_cancel": true,
        "ends_at": "2026-12-22T17:00:00Z",
        "id": 219,
        "mine": 110,
        "names": [
         "Mia Erdachtberg"
        ],
        "needed": 3,
        "note": "",
        "past": false,
        "starts_at": "2026-12-22T13:00:00Z",
        "taken": 1
       },
       {
        "can_cancel": false,
        "ends_at": "2026-12-22T21:00:00Z",
        "id": 220,
        "mine": null,
        "names": [],
        "needed": 3,
        "note": "",
        "past": false,
        "starts_at": "2026-12-22T17:00:00Z",
        "taken": 0
       }
      ]
     }
    ],
    "event_title": "",
    "id": 222,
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
   "id": 3785,
   "name": "Batterie Donnerhall"
  },
  {
   "id": 3772,
   "name": "Grenadierkorps"
  },
  {
   "id": 3773,
   "name": "Grenadierzug Eichenlaub"
  },
  {
   "id": 3777,
   "name": "Jägerzug Grünröcke"
  },
  {
   "id": 3788,
   "name": "Reiterzug Steigbügel"
  },
  {
   "id": 3782,
   "name": "Zug Fröhliche Runde"
  },
  {
   "id": 3791,
   "name": "Zug Ins Schwarze"
  },
  {
   "id": 3786,
   "name": "Batterie Pulverdampf"
  },
  {
   "id": 3774,
   "name": "Grenadierzug Treue Kameraden"
  },
  {
   "id": 3776,
   "name": "Jägerkorps"
  },
  {
   "id": 3778,
   "name": "Jägerzug Waldeslust"
  },
  {
   "id": 3789,
   "name": "Reiterzug Hufeisen"
  },
  {
   "id": 3783,
   "name": "Zug Gut Schuss"
  },
  {
   "id": 3792,
   "name": "Zug Zehner"
  },
  {
   "id": 3775,
   "name": "Grenadierzug Frohsinn"
  },
  {
   "id": 3779,
   "name": "Jägerzug Hörnerklang"
  },
  {
   "id": 3781,
   "name": "Schützenlust"
  },
  {
   "id": 3784,
   "name": "Artilleriekorps"
  },
  {
   "id": 3780,
   "name": "Jägerzug Edelweiß"
  },
  {
   "id": 3787,
   "name": "Reiterkorps"
  },
  {
   "id": 3790,
   "name": "Scheibenschützen"
  },
  {
   "id": 3793,
   "name": "Tambourkorps Musterstadt"
  },
  {
   "id": 3794,
   "name": "Jugendgruppe"
  }
 ]
]

export const geleistet: (DoneList)[] = [
 {
  "people": [
   {
    "external": false,
    "membership": 37420,
    "minutes": 240,
    "name": "Anke Annahmer",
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
   "id": 223,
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
   "id": 222,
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
   "event": 2849,
   "event_starts_at": "2027-05-23T10:00:00Z",
   "event_title": "Biwak",
   "id": 221,
   "max_shifts": null,
   "needed": 0,
   "open": 0,
   "remind_days": 1,
   "show_names": true,
   "signup": "self",
   "status": "draft",
   "title": "Thekendienst",
   "version": 1
  }
 ]
]

export const mitglieder: (PickedMember[])[] = [
 [
  {
   "first_name": "Anke",
   "id": 37420,
   "last_name": "Annahmer"
  },
  {
   "first_name": "Carsten",
   "id": 37506,
   "last_name": "Annahmer"
  },
  {
   "first_name": "Dennis",
   "id": 37375,
   "last_name": "Annahmer"
  },
  {
   "first_name": "Emil",
   "id": 37325,
   "last_name": "Annahmer"
  },
  {
   "first_name": "Hannes",
   "id": 37410,
   "last_name": "Annahmer"
  },
  {
   "first_name": "Jakob",
   "id": 37329,
   "last_name": "Annahmer"
  },
  {
   "first_name": "Kurt",
   "id": 37429,
   "last_name": "Annahmer"
  },
  {
   "first_name": "Nils",
   "id": 37384,
   "last_name": "Annahmer"
  },
  {
   "first_name": "Theresa",
   "id": 37332,
   "last_name": "Annahmer"
  },
  {
   "first_name": "Ulrich",
   "id": 37358,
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
    "id": 112,
    "location": "",
    "min_age": null,
    "name": "Ausschank",
    "position": 0,
    "qualification": 3,
    "qualification_name": "Hygieneschulung",
    "shifts": [
     {
      "assignments": [
       {
        "done": true,
        "external": false,
        "id": 111,
        "membership": 37420,
        "name": "Anke Annahmer",
        "origin": "assigned",
        "phone": "",
        "qualification_issue": "",
        "quota": null,
        "status": "active"
       }
      ],
      "ends_at": "2026-12-01T13:00:00Z",
      "id": 221,
      "needed": 4,
      "note": "",
      "quotas": [
       {
        "count": 2,
        "department": 3785,
        "filled": 0,
        "id": 3,
        "unit": "Batterie Donnerhall"
       }
      ],
      "starts_at": "2026-12-01T09:00:00Z",
      "taken": 1
     }
    ]
   }
  ],
  "event": null,
  "event_starts_at": null,
  "event_title": "",
  "id": 223,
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
    "id": 111,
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
        "id": 110,
        "membership": 37345,
        "name": "Mia Erdachtberg",
        "origin": "self",
        "phone": "",
        "quota": null,
        "status": "active"
       }
      ],
      "ends_at": "2026-12-22T17:00:00Z",
      "id": 219,
      "needed": 3,
      "note": "",
      "quotas": [],
      "starts_at": "2026-12-22T13:00:00Z",
      "taken": 1
     },
     {
      "assignments": [],
      "ends_at": "2026-12-22T21:00:00Z",
      "id": 220,
      "needed": 3,
      "note": "",
      "quotas": [],
      "starts_at": "2026-12-22T17:00:00Z",
      "taken": 0
     }
    ]
   }
  ],
  "event": null,
  "event_starts_at": null,
  "event_title": "",
  "id": 222,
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
  "event": 2849,
  "event_starts_at": "2027-05-23T10:00:00Z",
  "event_title": "Biwak",
  "id": 221,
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
   "id": 2861,
   "starts_at": "2026-11-08T18:30:00Z",
   "title": "Vorstandssitzung"
  },
  {
   "id": 2865,
   "starts_at": "2026-11-12T18:00:00Z",
   "title": "Jahreshauptversammlung"
  },
  {
   "id": 2862,
   "starts_at": "2026-12-22T18:00:00Z",
   "title": "Bezirksversammlung"
  },
  {
   "id": 2866,
   "starts_at": "2026-12-23T07:20:07.444951Z",
   "title": "Platzkonzert"
  },
  {
   "id": 2864,
   "starts_at": "2027-01-01T18:00:00Z",
   "title": "Jahreshauptversammlung"
  },
  {
   "id": 2846,
   "starts_at": "2027-03-06T18:00:00Z",
   "title": "Generalversammlung"
  },
  {
   "id": 2849,
   "starts_at": "2027-05-23T10:00:00Z",
   "title": "Biwak"
  },
  {
   "id": 2847,
   "starts_at": "2027-06-20T12:00:00Z",
   "title": "Königsschießen"
  },
  {
   "id": 2845,
   "starts_at": "2027-07-10T22:00:00Z",
   "title": "Schützenfest"
  }
 ]
]
