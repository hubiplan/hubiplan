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
    "id": 3363,
    "rsvp_deadline": null,
    "rsvp_enabled": true,
    "starts_at": "2026-12-22T17:00:00Z",
    "title": "Helferessen"
   },
   {
    "id": 3358,
    "rsvp_deadline": null,
    "rsvp_enabled": false,
    "starts_at": "2026-12-22T18:00:00Z",
    "title": "Bezirksversammlung"
   },
   {
    "id": 3362,
    "rsvp_deadline": null,
    "rsvp_enabled": false,
    "starts_at": "2026-12-23T07:28:35.832419Z",
    "title": "Platzkonzert"
   },
   {
    "id": 3360,
    "rsvp_deadline": null,
    "rsvp_enabled": false,
    "starts_at": "2027-01-01T18:00:00Z",
    "title": "Jahreshauptversammlung"
   },
   {
    "id": 3342,
    "rsvp_deadline": null,
    "rsvp_enabled": true,
    "starts_at": "2027-03-06T18:00:00Z",
    "title": "Generalversammlung"
   },
   {
    "id": 3345,
    "rsvp_deadline": "2027-05-21T09:00:00Z",
    "rsvp_enabled": true,
    "starts_at": "2027-05-23T10:00:00Z",
    "title": "Biwak"
   },
   {
    "id": 3343,
    "rsvp_deadline": null,
    "rsvp_enabled": true,
    "starts_at": "2027-06-20T12:00:00Z",
    "title": "Königsschießen"
   },
   {
    "id": 3341,
    "rsvp_deadline": null,
    "rsvp_enabled": false,
    "starts_at": "2027-07-10T22:00:00Z",
    "title": "Schützenfest"
   }
  ],
  "member_types": [
   {
    "id": 685,
    "name": "Ehrenmitglied"
   },
   {
    "id": 686,
    "name": "Jungschütze"
   },
   {
    "id": 683,
    "name": "aktiv"
   },
   {
    "id": 684,
    "name": "passiv"
   }
  ],
  "units": [
   {
    "id": 4334,
    "name": "Artilleriekorps"
   },
   {
    "id": 4335,
    "name": "Batterie Donnerhall"
   },
   {
    "id": 4336,
    "name": "Batterie Pulverdampf"
   },
   {
    "id": 4322,
    "name": "Grenadierkorps"
   },
   {
    "id": 4323,
    "name": "Grenadierzug Eichenlaub"
   },
   {
    "id": 4325,
    "name": "Grenadierzug Frohsinn"
   },
   {
    "id": 4324,
    "name": "Grenadierzug Treue Kameraden"
   },
   {
    "id": 4344,
    "name": "Jugendgruppe"
   },
   {
    "id": 4326,
    "name": "Jägerkorps"
   },
   {
    "id": 4330,
    "name": "Jägerzug Edelweiß"
   },
   {
    "id": 4327,
    "name": "Jägerzug Grünröcke"
   },
   {
    "id": 4329,
    "name": "Jägerzug Hörnerklang"
   },
   {
    "id": 4328,
    "name": "Jägerzug Waldeslust"
   },
   {
    "id": 4337,
    "name": "Reiterkorps"
   },
   {
    "id": 4339,
    "name": "Reiterzug Hufeisen"
   },
   {
    "id": 4338,
    "name": "Reiterzug Steigbügel"
   },
   {
    "id": 4340,
    "name": "Scheibenschützen"
   },
   {
    "id": 4331,
    "name": "Schützenlust"
   },
   {
    "id": 4343,
    "name": "Tambourkorps Musterstadt"
   },
   {
    "id": 4332,
    "name": "Zug Fröhliche Runde"
   },
   {
    "id": 4333,
    "name": "Zug Gut Schuss"
   },
   {
    "id": 4341,
    "name": "Zug Ins Schwarze"
   },
   {
    "id": 4342,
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
   "closed_at": "2026-12-02T07:28:36.238151Z",
   "closes_at": "2026-12-12T07:28:35.897162Z",
   "description": "",
   "event": null,
   "event_starts_at": null,
   "event_title": "",
   "filters": {},
   "follow_event": 3363,
   "id": 132,
   "invited": 3,
   "keep_months": 12,
   "names": "open",
   "opened_at": "2026-12-02T07:28:35.954153Z",
   "participants": 3,
   "persons": [
    42484,
    42529,
    42615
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
   "closes_at": "2026-12-09T07:28:29.705744Z",
   "description": "",
   "event": 3342,
   "event_starts_at": "2027-03-06T18:00:00Z",
   "event_title": "Generalversammlung",
   "filters": {},
   "follow_event": null,
   "id": 131,
   "invited": null,
   "keep_months": 12,
   "names": "open",
   "opened_at": "2026-12-02T07:28:30.286548Z",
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
   "id": 42529,
   "last_name": "Annahmer",
   "name": "Anke Annahmer"
  },
  {
   "first_name": "Carsten",
   "id": 42615,
   "last_name": "Annahmer",
   "name": "Carsten Annahmer"
  },
  {
   "first_name": "Dennis",
   "id": 42484,
   "last_name": "Annahmer",
   "name": "Dennis Annahmer"
  },
  {
   "first_name": "Emil",
   "id": 42434,
   "last_name": "Annahmer",
   "name": "Emil Annahmer"
  },
  {
   "first_name": "Hannes",
   "id": 42519,
   "last_name": "Annahmer",
   "name": "Hannes Annahmer"
  },
  {
   "first_name": "Jakob",
   "id": 42438,
   "last_name": "Annahmer",
   "name": "Jakob Annahmer"
  },
  {
   "first_name": "Kurt",
   "id": 42538,
   "last_name": "Annahmer",
   "name": "Kurt Annahmer"
  },
  {
   "first_name": "Nils",
   "id": 42493,
   "last_name": "Annahmer",
   "name": "Nils Annahmer"
  },
  {
   "first_name": "Theresa",
   "id": 42441,
   "last_name": "Annahmer",
   "name": "Theresa Annahmer"
  },
  {
   "first_name": "Ulrich",
   "id": 42467,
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
  "closed_at": "2026-12-02T07:28:36.238151Z",
  "closes_at": "2026-12-12T07:28:35.897162Z",
  "description": "",
  "event": null,
  "event_starts_at": null,
  "event_title": "",
  "filters": {},
  "follow_event": 3363,
  "id": 132,
  "invited": 3,
  "keep_months": 12,
  "names": "open",
  "opened_at": "2026-12-02T07:28:35.954153Z",
  "participants": 3,
  "persons": [
   42484,
   42529,
   42615
  ],
  "persons_named": [
   {
    "id": 42484,
    "name": "Dennis Annahmer"
   },
   {
    "id": 42529,
    "name": "Anke Annahmer"
   },
   {
    "id": 42615,
    "name": "Carsten Annahmer"
   }
  ],
  "purged_at": null,
  "questions": [
   {
    "allow_maybe": true,
    "id": 779,
    "kind": "yesno",
    "max_choices": null,
    "options": [],
    "required": true,
    "text": "Kommst du?"
   },
   {
    "allow_maybe": true,
    "id": 780,
    "kind": "dates",
    "max_choices": null,
    "options": [
     {
      "all_day": false,
      "capacity": null,
      "ends_at": "2026-12-22T21:00:00Z",
      "id": 1166,
      "label": "",
      "starts_at": "2026-12-22T17:00:00Z"
     },
     {
      "all_day": false,
      "capacity": null,
      "ends_at": "2026-12-23T21:00:00Z",
      "id": 1167,
      "label": "",
      "starts_at": "2026-12-23T17:00:00Z"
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
     "id": 779,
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
      1166
     ],
     "id": 780,
     "kind": "dates",
     "options": [
      {
       "all_day": false,
       "capacity": null,
       "count": 1,
       "ends_at": "2026-12-22T21:00:00Z",
       "id": 1166,
       "label": "22.12.2026 18:00",
       "maybe": 1,
       "maybe_names": [
        "Anke Annahmer"
       ],
       "names": [
        "Dennis Annahmer"
       ],
       "starts_at": "2026-12-22T17:00:00Z"
      },
      {
       "all_day": false,
       "capacity": null,
       "count": 0,
       "ends_at": "2026-12-23T21:00:00Z",
       "id": 1167,
       "label": "23.12.2026 18:00",
       "maybe": 0,
       "maybe_names": [],
       "names": [],
       "starts_at": "2026-12-23T17:00:00Z"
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
  "closes_at": "2026-12-09T07:28:29.705744Z",
  "description": "",
  "event": 3342,
  "event_starts_at": "2027-03-06T18:00:00Z",
  "event_title": "Generalversammlung",
  "filters": {},
  "follow_event": null,
  "id": 131,
  "invited": 212,
  "keep_months": 12,
  "names": "open",
  "opened_at": "2026-12-02T07:28:30.286548Z",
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
    "id": 773,
    "kind": "single",
    "max_choices": null,
    "options": [
     {
      "all_day": false,
      "capacity": null,
      "ends_at": null,
      "id": 1157,
      "label": "See",
      "starts_at": null
     },
     {
      "all_day": false,
      "capacity": null,
      "ends_at": null,
      "id": 1158,
      "label": "Berge",
      "starts_at": null
     }
    ],
    "required": true,
    "text": "Wohin?"
   },
   {
    "allow_maybe": true,
    "id": 774,
    "kind": "multiple",
    "max_choices": 2,
    "options": [
     {
      "all_day": false,
      "capacity": 5,
      "ends_at": null,
      "id": 1159,
      "label": "Salat",
      "starts_at": null
     },
     {
      "all_day": false,
      "capacity": 4,
      "ends_at": null,
      "id": 1160,
      "label": "Kuchen",
      "starts_at": null
     },
     {
      "all_day": false,
      "capacity": null,
      "ends_at": null,
      "id": 1161,
      "label": "Getränke",
      "starts_at": null
     }
    ],
    "required": false,
    "text": "Was bringst du mit?"
   },
   {
    "allow_maybe": true,
    "id": 775,
    "kind": "dates",
    "max_choices": null,
    "options": [
     {
      "all_day": false,
      "capacity": null,
      "ends_at": "2027-01-11T17:00:00Z",
      "id": 1162,
      "label": "",
      "starts_at": "2027-01-11T09:00:00Z"
     },
     {
      "all_day": false,
      "capacity": null,
      "ends_at": "2027-01-18T17:00:00Z",
      "id": 1163,
      "label": "",
      "starts_at": "2027-01-18T09:00:00Z"
     }
    ],
    "required": false,
    "text": "Wann passt es?"
   },
   {
    "allow_maybe": true,
    "id": 776,
    "kind": "yesno",
    "max_choices": null,
    "options": [],
    "required": false,
    "text": "Soll ein Bus fahren?"
   },
   {
    "allow_maybe": true,
    "id": 777,
    "kind": "quantity",
    "max_choices": 4,
    "options": [
     {
      "all_day": false,
      "capacity": null,
      "ends_at": null,
      "id": 1164,
      "label": "Erwachsene",
      "starts_at": null
     },
     {
      "all_day": false,
      "capacity": null,
      "ends_at": null,
      "id": 1165,
      "label": "Kinder",
      "starts_at": null
     }
    ],
    "required": false,
    "text": "Wie viele Plätze brauchst du?"
   },
   {
    "allow_maybe": true,
    "id": 778,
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
     "id": 773,
     "kind": "single",
     "options": [
      {
       "all_day": false,
       "capacity": null,
       "count": 1,
       "ends_at": null,
       "id": 1157,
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
       "id": 1158,
       "label": "Berge",
       "names": [],
       "starts_at": null
      }
     ],
     "text": "Wohin?"
    },
    {
     "answered": 1,
     "id": 774,
     "kind": "multiple",
     "options": [
      {
       "all_day": false,
       "capacity": 5,
       "count": 0,
       "ends_at": null,
       "id": 1159,
       "label": "Salat",
       "names": [],
       "starts_at": null
      },
      {
       "all_day": false,
       "capacity": 4,
       "count": 1,
       "ends_at": null,
       "id": 1160,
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
       "id": 1161,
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
      1162
     ],
     "id": 775,
     "kind": "dates",
     "options": [
      {
       "all_day": false,
       "capacity": null,
       "count": 1,
       "ends_at": "2027-01-11T17:00:00Z",
       "id": 1162,
       "label": "11.01.2027 10:00",
       "maybe": 0,
       "maybe_names": [],
       "names": [
        "Mia Erdachtberg"
       ],
       "starts_at": "2027-01-11T09:00:00Z"
      },
      {
       "all_day": false,
       "capacity": null,
       "count": 0,
       "ends_at": "2027-01-18T17:00:00Z",
       "id": 1163,
       "label": "18.01.2027 10:00",
       "maybe": 0,
       "maybe_names": [],
       "names": [],
       "starts_at": "2027-01-18T09:00:00Z"
      }
     ],
     "text": "Wann passt es?"
    },
    {
     "answered": 1,
     "id": 776,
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
     "id": 777,
     "kind": "quantity",
     "options": [
      {
       "all_day": false,
       "capacity": null,
       "count": 2,
       "ends_at": null,
       "id": 1164,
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
       "id": 1165,
       "label": "Kinder",
       "names": [],
       "starts_at": null
      }
     ],
     "text": "Wie viele Plätze brauchst du?"
    },
    {
     "answered": 1,
     "id": 778,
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
