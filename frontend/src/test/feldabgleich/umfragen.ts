// Erzeugt von scripts/feldabgleich.mjs aus backend/config/feldabgleich, nicht von Hand ändern.
// Echte Antworten des Servers (Demoverein, erfundene Daten). Meldet die Typprüfung
// hier einen Fehler, passen Server und Typ nicht zusammen: den Typ in
// src/api/surveys.ts anpassen (oder den Server).
import type { Survey, SurveyChoices, SurveyMember } from '../../api/surveys.ts'

export const auswahl: (SurveyChoices)[] = [
 {
  "board": true,
  "events": [
   {
    "id": 2228,
    "rsvp_deadline": null,
    "rsvp_enabled": true,
    "starts_at": "2026-12-21T17:00:00Z",
    "title": "Helferessen"
   },
   {
    "id": 2224,
    "rsvp_deadline": null,
    "rsvp_enabled": false,
    "starts_at": "2026-12-21T18:00:00Z",
    "title": "Bezirksversammlung"
   },
   {
    "id": 2226,
    "rsvp_deadline": null,
    "rsvp_enabled": false,
    "starts_at": "2026-12-31T18:00:00Z",
    "title": "Jahreshauptversammlung"
   },
   {
    "id": 2208,
    "rsvp_deadline": null,
    "rsvp_enabled": true,
    "starts_at": "2027-03-06T18:00:00Z",
    "title": "Generalversammlung"
   },
   {
    "id": 2211,
    "rsvp_deadline": "2027-05-21T09:00:00Z",
    "rsvp_enabled": true,
    "starts_at": "2027-05-23T10:00:00Z",
    "title": "Biwak"
   },
   {
    "id": 2209,
    "rsvp_deadline": null,
    "rsvp_enabled": true,
    "starts_at": "2027-06-20T12:00:00Z",
    "title": "Königsschießen"
   },
   {
    "id": 2207,
    "rsvp_deadline": null,
    "rsvp_enabled": false,
    "starts_at": "2027-07-10T22:00:00Z",
    "title": "Schützenfest"
   }
  ],
  "member_types": [
   {
    "id": 883,
    "name": "Ehrenmitglied"
   },
   {
    "id": 884,
    "name": "Jungschütze"
   },
   {
    "id": 881,
    "name": "aktiv"
   },
   {
    "id": 882,
    "name": "passiv"
   }
  ],
  "units": [
   {
    "id": 4855,
    "name": "Artilleriekorps"
   },
   {
    "id": 4856,
    "name": "Batterie Donnerhall"
   },
   {
    "id": 4857,
    "name": "Batterie Pulverdampf"
   },
   {
    "id": 4843,
    "name": "Grenadierkorps"
   },
   {
    "id": 4844,
    "name": "Grenadierzug Eichenlaub"
   },
   {
    "id": 4846,
    "name": "Grenadierzug Frohsinn"
   },
   {
    "id": 4845,
    "name": "Grenadierzug Treue Kameraden"
   },
   {
    "id": 4865,
    "name": "Jugendgruppe"
   },
   {
    "id": 4847,
    "name": "Jägerkorps"
   },
   {
    "id": 4851,
    "name": "Jägerzug Edelweiß"
   },
   {
    "id": 4848,
    "name": "Jägerzug Grünröcke"
   },
   {
    "id": 4850,
    "name": "Jägerzug Hörnerklang"
   },
   {
    "id": 4849,
    "name": "Jägerzug Waldeslust"
   },
   {
    "id": 4858,
    "name": "Reiterkorps"
   },
   {
    "id": 4860,
    "name": "Reiterzug Hufeisen"
   },
   {
    "id": 4859,
    "name": "Reiterzug Steigbügel"
   },
   {
    "id": 4861,
    "name": "Scheibenschützen"
   },
   {
    "id": 4852,
    "name": "Schützenlust"
   },
   {
    "id": 4864,
    "name": "Tambourkorps Musterstadt"
   },
   {
    "id": 4853,
    "name": "Zug Fröhliche Runde"
   },
   {
    "id": 4854,
    "name": "Zug Gut Schuss"
   },
   {
    "id": 4862,
    "name": "Zug Ins Schwarze"
   },
   {
    "id": 4863,
    "name": "Zug Zehner"
   }
  ]
 }
]

export const liste: (Survey[])[] = [
 [
  {
   "audience": "persons",
   "can_create_event": true,
   "can_edit": true,
   "closed_at": "2026-12-01T21:13:55.617278Z",
   "closes_at": "2026-12-11T21:13:55.147781Z",
   "description": "",
   "event": null,
   "event_starts_at": null,
   "event_title": "",
   "filters": {},
   "follow_event": 2228,
   "id": 102,
   "invited": 3,
   "keep_months": 12,
   "names": "open",
   "opened_at": "2026-12-01T21:13:55.218239Z",
   "participants": 3,
   "persons": [
    20974,
    21019,
    21105
   ],
   "purged_at": null,
   "remind_days": 2,
   "results": "always",
   "status": "closed",
   "title": "Helferessen",
   "version": 4
  },
  {
   "audience": "members",
   "can_create_event": true,
   "can_edit": true,
   "closed_at": null,
   "closes_at": "2026-12-08T21:13:48.775460Z",
   "description": "",
   "event": 2208,
   "event_starts_at": "2027-03-06T18:00:00Z",
   "event_title": "Generalversammlung",
   "filters": {},
   "follow_event": null,
   "id": 101,
   "invited": null,
   "keep_months": 12,
   "names": "open",
   "opened_at": "2026-12-01T21:13:49.348549Z",
   "participants": 1,
   "persons": [],
   "purged_at": null,
   "remind_days": null,
   "results": "always",
   "status": "open",
   "title": "Ausflug im Sommer",
   "version": 2
  }
 ]
]

export const mitglieder: (SurveyMember[])[] = [
 [
  {
   "first_name": "Anke",
   "id": 21019,
   "last_name": "Annahmer",
   "name": "Anke Annahmer"
  },
  {
   "first_name": "Carsten",
   "id": 21105,
   "last_name": "Annahmer",
   "name": "Carsten Annahmer"
  },
  {
   "first_name": "Dennis",
   "id": 20974,
   "last_name": "Annahmer",
   "name": "Dennis Annahmer"
  },
  {
   "first_name": "Emil",
   "id": 20924,
   "last_name": "Annahmer",
   "name": "Emil Annahmer"
  },
  {
   "first_name": "Hannes",
   "id": 21009,
   "last_name": "Annahmer",
   "name": "Hannes Annahmer"
  },
  {
   "first_name": "Jakob",
   "id": 20928,
   "last_name": "Annahmer",
   "name": "Jakob Annahmer"
  },
  {
   "first_name": "Kurt",
   "id": 21028,
   "last_name": "Annahmer",
   "name": "Kurt Annahmer"
  },
  {
   "first_name": "Nils",
   "id": 20983,
   "last_name": "Annahmer",
   "name": "Nils Annahmer"
  },
  {
   "first_name": "Theresa",
   "id": 20931,
   "last_name": "Annahmer",
   "name": "Theresa Annahmer"
  },
  {
   "first_name": "Ulrich",
   "id": 20957,
   "last_name": "Annahmer",
   "name": "Ulrich Annahmer"
  }
 ]
]

export const umfrage: (Survey)[] = [
 {
  "audience": "persons",
  "can_create_event": true,
  "can_edit": true,
  "closed_at": "2026-12-01T21:13:55.617278Z",
  "closes_at": "2026-12-11T21:13:55.147781Z",
  "description": "",
  "event": null,
  "event_starts_at": null,
  "event_title": "",
  "filters": {},
  "follow_event": 2228,
  "id": 102,
  "invited": 3,
  "keep_months": 12,
  "names": "open",
  "opened_at": "2026-12-01T21:13:55.218239Z",
  "participants": 3,
  "persons": [
   20974,
   21019,
   21105
  ],
  "persons_named": [
   {
    "id": 21019,
    "name": "Anke Annahmer"
   },
   {
    "id": 21105,
    "name": "Carsten Annahmer"
   },
   {
    "id": 20974,
    "name": "Dennis Annahmer"
   }
  ],
  "purged_at": null,
  "questions": [
   {
    "allow_maybe": true,
    "id": 540,
    "kind": "yesno",
    "max_choices": null,
    "options": [],
    "required": true,
    "text": "Kommst du?"
   },
   {
    "allow_maybe": true,
    "id": 541,
    "kind": "dates",
    "max_choices": null,
    "options": [
     {
      "all_day": false,
      "capacity": null,
      "ends_at": "2026-12-21T21:00:00Z",
      "id": 809,
      "label": "",
      "starts_at": "2026-12-21T17:00:00Z"
     },
     {
      "all_day": false,
      "capacity": null,
      "ends_at": "2026-12-22T21:00:00Z",
      "id": 810,
      "label": "",
      "starts_at": "2026-12-22T17:00:00Z"
     }
    ],
    "required": false,
    "text": "Welcher Abend passt?"
   }
  ],
  "remind_days": 2,
  "result": {
   "hidden": false,
   "participants": 3,
   "questions": [
    {
     "answered": 3,
     "id": 540,
     "kind": "yesno",
     "text": "Kommst du?",
     "values": {
      "abstain": {
       "count": 1,
       "names": [
        "Carsten Annahmer"
       ]
      },
      "no": {
       "count": 1,
       "names": [
        "Anke Annahmer"
       ]
      },
      "yes": {
       "count": 1,
       "names": [
        "Dennis Annahmer"
       ]
      }
     }
    },
    {
     "answered": 3,
     "best": [
      809
     ],
     "id": 541,
     "kind": "dates",
     "options": [
      {
       "all_day": false,
       "capacity": null,
       "count": 1,
       "ends_at": "2026-12-21T21:00:00Z",
       "id": 809,
       "label": "21.12.2026 18:00",
       "maybe": 1,
       "maybe_names": [
        "Anke Annahmer"
       ],
       "names": [
        "Dennis Annahmer"
       ],
       "starts_at": "2026-12-21T17:00:00Z"
      },
      {
       "all_day": false,
       "capacity": null,
       "count": 0,
       "ends_at": "2026-12-22T21:00:00Z",
       "id": 810,
       "label": "22.12.2026 18:00",
       "maybe": 0,
       "maybe_names": [],
       "names": [],
       "starts_at": "2026-12-22T17:00:00Z"
      }
     ],
     "text": "Welcher Abend passt?"
    }
   ]
  },
  "results": "always",
  "status": "closed",
  "title": "Helferessen",
  "version": 4
 },
 {
  "audience": "members",
  "can_create_event": true,
  "can_edit": true,
  "closed_at": null,
  "closes_at": "2026-12-08T21:13:48.775460Z",
  "description": "",
  "event": 2208,
  "event_starts_at": "2027-03-06T18:00:00Z",
  "event_title": "Generalversammlung",
  "filters": {},
  "follow_event": null,
  "id": 101,
  "invited": 212,
  "keep_months": 12,
  "names": "open",
  "opened_at": "2026-12-01T21:13:49.348549Z",
  "participants": 1,
  "pending": [
   "Anke Annahmer",
   "Carsten Annahmer",
   "Dennis Annahmer",
   "Emil Annahmer",
   "Hannes Annahmer",
   "Jakob Annahmer",
   "Kurt Annahmer",
   "Nils Annahmer",
   "Theresa Annahmer",
   "Ulrich Annahmer",
   "Ulrich Annahmer",
   "Viktor Annahmer",
   "Viktor Annahmer",
   "Viktor Annahmer",
   "Walter Annahmer",
   "Bruno Ausdenk",
   "Carsten Ausdenk",
   "Felix Ausdenk",
   "Greta Ausdenk",
   "Luise Ausdenk",
   "Albert Ausgedachtler",
   "Bruno Ausgedachtler",
   "Carsten Ausgedachtler",
   "Carsten Ausgedachtler",
   "Dennis Ausgedachtler",
   "Hanna Ausgedachtler",
   "Hannes Ausgedachtler",
   "Hannes Ausgedachtler",
   "Ida Ausgedachtler",
   "Klara Ausgedachtler",
   "Kurt Ausgedachtler",
   "Paula Ausgedachtler",
   "Sven Ausgedachtler",
   "Walter Ausgedachtler",
   "Bruno Beispielhoff",
   "Dennis Beispielhoff",
   "Frieda Beispielhoff",
   "Hannes Beispielhoff",
   "Klara Beispielhoff",
   "Klara Beispielhoff",
   "Ludwig Beispielhoff",
   "Nora Beispielhoff",
   "Oskar Beispielhoff",
   "Paul Beispielhoff",
   "Robert Beispielhoff",
   "Sven Beispielhoff",
   "Yannick Beispielhoff",
   "Anke Entwurfner",
   "Carsten Entwurfner",
   "Jakob Entwurfner",
   "Nils Entwurfner",
   "Oskar Entwurfner",
   "Paul Entwurfner",
   "Rita Entwurfner",
   "Sven Entwurfner",
   "Ulrich Entwurfner",
   "Gregor Erdachtberg",
   "Hannes Erdachtberg",
   "Hannes Erdachtberg",
   "Felix Exemplarius",
   "Hanna Exemplarius",
   "Hanna Exemplarius",
   "Hannes Exemplarius",
   "Jakob Exemplarius",
   "Malte Exemplarius",
   "Nils Exemplarius",
   "Robert Exemplarius",
   "Sven Exemplarius",
   "Sven Exemplarius",
   "Bruno Fiktiwski",
   "Carsten Fiktiwski",
   "Dana Fiktiwski",
   "Felix Fiktiwski",
   "Ingo Fiktiwski",
   "Jakob Fiktiwski",
   "Jakob Fiktiwski",
   "Mia Fiktiwski",
   "Paul Fiktiwski",
   "Rita Fiktiwski",
   "Robert Fiktiwski",
   "Viktor Fiktiwski",
   "Karl Kassenprüfer",
   "Albert Modellhaus",
   "Carsten Modellhaus",
   "Gregor Modellhaus",
   "Gregor Modellhaus",
   "Hannes Modellhaus",
   "Ingo Modellhaus",
   "Nils Modellhaus",
   "Oskar Modellhaus",
   "Robert Modellhaus",
   "Viktor Modellhaus",
   "Britta Musterfeld",
   "Britta Musterfeld",
   "Carsten Musterfeld",
   "Felix Musterfeld",
   "Frieda Musterfeld",
   "Greta Musterfeld",
   "Mia Musterfeld",
   "Anke Musterkötter",
   "Britta Musterkötter",
   "Carsten Musterkötter",
   "Dana Musterkötter",
   "Eva Musterkötter",
   "Ida Musterkötter",
   "Julia Musterkötter",
   "Kurt Musterkötter",
   "Malte Musterkötter",
   "Malte Musterkötter",
   "Nils Musterkötter",
   "Nils Musterkötter",
   "Nora Musterkötter",
   "Paul Musterkötter",
   "Rita Musterkötter",
   "Sven Musterkötter",
   "Theresa Musterkötter",
   "Anke Platzhalter-Berg",
   "Emil Platzhalter-Berg",
   "Felix Platzhalter-Berg",
   "Gregor Platzhalter-Berg",
   "Gregor Platzhalter-Berg",
   "Klara Platzhalter-Berg",
   "Malte Platzhalter-Berg",
   "Viktor Platzhalter-Berg",
   "Walter Platzhalter-Berg",
   "Albert Probandt",
   "Britta Probandt",
   "Eva Probandt",
   "Hannes Probandt",
   "Ida Probandt",
   "Ingo Probandt",
   "Ingo Probandt",
   "Klara Probandt",
   "Klara Probandt",
   "Nils Probandt",
   "Timo Probandt",
   "Timo Probandt",
   "Ulrich Probandt",
   "Dennis Probst-Erfunden",
   "Julia Probst-Erfunden",
   "Luise Probst-Erfunden",
   "Malte Probst-Erfunden",
   "Nils Probst-Erfunden",
   "Nils Probst-Erfunden",
   "Timo Probst-Erfunden",
   "Viktor Probst-Erfunden",
   "Albert Pseudonymer",
   "Albert Pseudonymer",
   "Dennis Pseudonymer",
   "Jakob Pseudonymer",
   "Jakob Pseudonymer",
   "Kurt Pseudonymer",
   "Rita Pseudonymer",
   "Viktor Pseudonymer",
   "Yannick Pseudonymer",
   "Albert Schablonenkamp",
   "Carsten Schablonenkamp",
   "Frieda Schablonenkamp",
   "Frieda Schablonenkamp",
   "Gregor Schablonenkamp",
   "Ingo Schablonenkamp",
   "Jakob Schablonenkamp",
   "Jakob Schablonenkamp",
   "Ludwig Schablonenkamp",
   "Ludwig Schablonenkamp",
   "Malte Schablonenkamp",
   "Mia Schablonenkamp",
   "Nora Schablonenkamp",
   "Oskar Schablonenkamp",
   "Theresa Schablonenkamp",
   "Sonja Schreiber",
   "Albert Simulanski",
   "Anke Simulanski",
   "Bruno Simulanski",
   "Carsten Simulanski",
   "Emil Simulanski",
   "Emil Simulanski",
   "Emil Simulanski",
   "Felix Simulanski",
   "Hanna Simulanski",
   "Hannes Simulanski",
   "Hannes Simulanski",
   "Klara Simulanski",
   "Ludwig Simulanski",
   "Sven Simulanski",
   "Viktor Simulanski",
   "Bruno Skizzenbach",
   "Felix Skizzenbach",
   "Gregor Skizzenbach",
   "Julia Skizzenbach",
   "Ludwig Skizzenbach",
   "Timo Skizzenbach",
   "Gregor Testermann",
   "Hannes Testermann",
   "Klara Testermann",
   "Nils Testermann",
   "Nora Testermann",
   "Oskar Testermann",
   "Paula Testermann",
   "Svenja Testermann",
   "Walter Testermann",
   "Dennis Vorlagenberg",
   "Ida Vorlagenberg",
   "Klara Vorlagenberg",
   "Ludwig Vorlagenberg",
   "Luise Vorlagenberg",
   "Oskar Vorlagenberg",
   "Oskar Vorlagenberg",
   "Sven Vorlagenberg",
   "Ulrich Vorlagenberg",
   "Vera Vorstand"
  ],
  "persons": [],
  "persons_named": [],
  "purged_at": null,
  "questions": [
   {
    "allow_maybe": true,
    "id": 534,
    "kind": "single",
    "max_choices": null,
    "options": [
     {
      "all_day": false,
      "capacity": null,
      "ends_at": null,
      "id": 800,
      "label": "See",
      "starts_at": null
     },
     {
      "all_day": false,
      "capacity": null,
      "ends_at": null,
      "id": 801,
      "label": "Berge",
      "starts_at": null
     }
    ],
    "required": true,
    "text": "Wohin?"
   },
   {
    "allow_maybe": true,
    "id": 535,
    "kind": "multiple",
    "max_choices": 2,
    "options": [
     {
      "all_day": false,
      "capacity": 5,
      "ends_at": null,
      "id": 802,
      "label": "Salat",
      "starts_at": null
     },
     {
      "all_day": false,
      "capacity": 4,
      "ends_at": null,
      "id": 803,
      "label": "Kuchen",
      "starts_at": null
     },
     {
      "all_day": false,
      "capacity": null,
      "ends_at": null,
      "id": 804,
      "label": "Getränke",
      "starts_at": null
     }
    ],
    "required": false,
    "text": "Was bringst du mit?"
   },
   {
    "allow_maybe": true,
    "id": 536,
    "kind": "dates",
    "max_choices": null,
    "options": [
     {
      "all_day": false,
      "capacity": null,
      "ends_at": "2027-01-10T17:00:00Z",
      "id": 805,
      "label": "",
      "starts_at": "2027-01-10T09:00:00Z"
     },
     {
      "all_day": false,
      "capacity": null,
      "ends_at": "2027-01-17T17:00:00Z",
      "id": 806,
      "label": "",
      "starts_at": "2027-01-17T09:00:00Z"
     }
    ],
    "required": false,
    "text": "Wann passt es?"
   },
   {
    "allow_maybe": true,
    "id": 537,
    "kind": "yesno",
    "max_choices": null,
    "options": [],
    "required": false,
    "text": "Soll ein Bus fahren?"
   },
   {
    "allow_maybe": true,
    "id": 538,
    "kind": "quantity",
    "max_choices": 4,
    "options": [
     {
      "all_day": false,
      "capacity": null,
      "ends_at": null,
      "id": 807,
      "label": "Erwachsene",
      "starts_at": null
     },
     {
      "all_day": false,
      "capacity": null,
      "ends_at": null,
      "id": 808,
      "label": "Kinder",
      "starts_at": null
     }
    ],
    "required": false,
    "text": "Wie viele Plätze brauchst du?"
   },
   {
    "allow_maybe": true,
    "id": 539,
    "kind": "text",
    "max_choices": null,
    "options": [],
    "required": false,
    "text": "Was sollen wir noch wissen?"
   }
  ],
  "remind_days": null,
  "result": {
   "hidden": false,
   "participants": 1,
   "questions": [
    {
     "answered": 1,
     "id": 534,
     "kind": "single",
     "options": [
      {
       "all_day": false,
       "capacity": null,
       "count": 1,
       "ends_at": null,
       "id": 800,
       "label": "See",
       "names": [
        "Mia Erdachtberg"
       ],
       "starts_at": null
      },
      {
       "all_day": false,
       "capacity": null,
       "count": 0,
       "ends_at": null,
       "id": 801,
       "label": "Berge",
       "names": [],
       "starts_at": null
      }
     ],
     "text": "Wohin?"
    },
    {
     "answered": 1,
     "id": 535,
     "kind": "multiple",
     "options": [
      {
       "all_day": false,
       "capacity": 5,
       "count": 0,
       "ends_at": null,
       "id": 802,
       "label": "Salat",
       "names": [],
       "starts_at": null
      },
      {
       "all_day": false,
       "capacity": 4,
       "count": 1,
       "ends_at": null,
       "id": 803,
       "label": "Kuchen",
       "names": [
        "Mia Erdachtberg"
       ],
       "starts_at": null
      },
      {
       "all_day": false,
       "capacity": null,
       "count": 0,
       "ends_at": null,
       "id": 804,
       "label": "Getränke",
       "names": [],
       "starts_at": null
      }
     ],
     "text": "Was bringst du mit?"
    },
    {
     "answered": 1,
     "best": [
      805
     ],
     "id": 536,
     "kind": "dates",
     "options": [
      {
       "all_day": false,
       "capacity": null,
       "count": 1,
       "ends_at": "2027-01-10T17:00:00Z",
       "id": 805,
       "label": "10.01.2027 10:00",
       "maybe": 0,
       "maybe_names": [],
       "names": [
        "Mia Erdachtberg"
       ],
       "starts_at": "2027-01-10T09:00:00Z"
      },
      {
       "all_day": false,
       "capacity": null,
       "count": 0,
       "ends_at": "2027-01-17T17:00:00Z",
       "id": 806,
       "label": "17.01.2027 10:00",
       "maybe": 0,
       "maybe_names": [],
       "names": [],
       "starts_at": "2027-01-17T09:00:00Z"
      }
     ],
     "text": "Wann passt es?"
    },
    {
     "answered": 1,
     "id": 537,
     "kind": "yesno",
     "text": "Soll ein Bus fahren?",
     "values": {
      "abstain": {
       "count": 0,
       "names": []
      },
      "no": {
       "count": 0,
       "names": []
      },
      "yes": {
       "count": 1,
       "names": [
        "Mia Erdachtberg"
       ]
      }
     }
    },
    {
     "answered": 1,
     "id": 538,
     "kind": "quantity",
     "options": [
      {
       "all_day": false,
       "capacity": null,
       "count": 2,
       "ends_at": null,
       "id": 807,
       "label": "Erwachsene",
       "names": [
        "Mia Erdachtberg (2)"
       ],
       "starts_at": null
      },
      {
       "all_day": false,
       "capacity": null,
       "count": 0,
       "ends_at": null,
       "id": 808,
       "label": "Kinder",
       "names": [],
       "starts_at": null
      }
     ],
     "text": "Wie viele Plätze brauchst du?"
    },
    {
     "answered": 1,
     "id": 539,
     "kind": "text",
     "text": "Was sollen wir noch wissen?",
     "texts": [
      {
       "name": "Mia Erdachtberg",
       "text": "Ich komme etwas später."
      }
     ]
    }
   ]
  },
  "results": "always",
  "status": "open",
  "title": "Ausflug im Sommer",
  "version": 2
 }
]
