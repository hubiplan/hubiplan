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
    "id": 1929,
    "rsvp_deadline": null,
    "rsvp_enabled": false,
    "starts_at": "2026-12-12T17:00:00Z",
    "title": "SV Beispielhausen – LG J"
   },
   {
    "id": 1921,
    "rsvp_deadline": null,
    "rsvp_enabled": false,
    "starts_at": "2026-12-16T18:30:00Z",
    "title": "LG 1 – SV Erfundenhausen"
   },
   {
    "id": 1930,
    "rsvp_deadline": null,
    "rsvp_enabled": true,
    "starts_at": "2026-12-29T17:00:00Z",
    "title": "Helferessen"
   },
   {
    "id": 1924,
    "rsvp_deadline": null,
    "rsvp_enabled": false,
    "starts_at": "2026-12-29T18:00:00Z",
    "title": "Bezirksversammlung"
   },
   {
    "id": 1928,
    "rsvp_deadline": null,
    "rsvp_enabled": false,
    "starts_at": "2026-12-30T09:45:34.663230Z",
    "title": "Platzkonzert"
   },
   {
    "id": 1922,
    "rsvp_deadline": null,
    "rsvp_enabled": false,
    "starts_at": "2026-12-30T18:30:00Z",
    "title": "BSV Musterbach – LG 1"
   },
   {
    "id": 1918,
    "rsvp_deadline": null,
    "rsvp_enabled": false,
    "starts_at": "2027-01-08T09:00:00Z",
    "title": "Bezirksschützenfest in Beispielheim"
   },
   {
    "id": 1926,
    "rsvp_deadline": null,
    "rsvp_enabled": false,
    "starts_at": "2027-01-08T18:00:00Z",
    "title": "Jahreshauptversammlung"
   },
   {
    "id": 1923,
    "rsvp_deadline": null,
    "rsvp_enabled": false,
    "starts_at": "2027-01-13T18:30:00Z",
    "title": "LG 1 – Schützenbruderschaft Testdorf"
   },
   {
    "id": 1917,
    "rsvp_deadline": null,
    "rsvp_enabled": false,
    "starts_at": "2027-01-23T10:00:00Z",
    "title": "Familienfest mit Kinderschützenfest"
   },
   {
    "id": 1900,
    "rsvp_deadline": null,
    "rsvp_enabled": true,
    "starts_at": "2027-03-06T18:00:00Z",
    "title": "Generalversammlung"
   },
   {
    "id": 1903,
    "rsvp_deadline": "2027-05-21T09:00:00Z",
    "rsvp_enabled": true,
    "starts_at": "2027-05-23T10:00:00Z",
    "title": "Biwak"
   },
   {
    "id": 1901,
    "rsvp_deadline": null,
    "rsvp_enabled": true,
    "starts_at": "2027-06-20T12:00:00Z",
    "title": "Königsschießen"
   },
   {
    "id": 1899,
    "rsvp_deadline": null,
    "rsvp_enabled": false,
    "starts_at": "2027-07-10T22:00:00Z",
    "title": "Schützenfest"
   }
  ],
  "member_types": [
   {
    "id": 267,
    "name": "Ehrenmitglied"
   },
   {
    "id": 268,
    "name": "Jungschütze"
   },
   {
    "id": 265,
    "name": "aktiv"
   },
   {
    "id": 266,
    "name": "passiv"
   }
  ],
  "units": [
   {
    "id": 1491,
    "name": "Artilleriekorps"
   },
   {
    "id": 1492,
    "name": "Batterie Donnerhall"
   },
   {
    "id": 1493,
    "name": "Batterie Pulverdampf"
   },
   {
    "id": 1479,
    "name": "Grenadierkorps"
   },
   {
    "id": 1480,
    "name": "Grenadierzug Eichenlaub"
   },
   {
    "id": 1482,
    "name": "Grenadierzug Frohsinn"
   },
   {
    "id": 1481,
    "name": "Grenadierzug Treue Kameraden"
   },
   {
    "id": 1501,
    "name": "Jugendgruppe"
   },
   {
    "id": 1483,
    "name": "Jägerkorps"
   },
   {
    "id": 1487,
    "name": "Jägerzug Edelweiß"
   },
   {
    "id": 1484,
    "name": "Jägerzug Grünröcke"
   },
   {
    "id": 1486,
    "name": "Jägerzug Hörnerklang"
   },
   {
    "id": 1485,
    "name": "Jägerzug Waldeslust"
   },
   {
    "id": 1494,
    "name": "Reiterkorps"
   },
   {
    "id": 1496,
    "name": "Reiterzug Hufeisen"
   },
   {
    "id": 1495,
    "name": "Reiterzug Steigbügel"
   },
   {
    "id": 1497,
    "name": "Scheibenschützen"
   },
   {
    "id": 1488,
    "name": "Schützenlust"
   },
   {
    "id": 1500,
    "name": "Tambourkorps Musterstadt"
   },
   {
    "id": 1489,
    "name": "Zug Fröhliche Runde"
   },
   {
    "id": 1490,
    "name": "Zug Gut Schuss"
   },
   {
    "id": 1498,
    "name": "Zug Ins Schwarze"
   },
   {
    "id": 1499,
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
   "closed_at": "2026-12-09T09:45:54.153746Z",
   "closes_at": "2026-12-19T09:45:53.637134Z",
   "description": "",
   "event": null,
   "event_starts_at": null,
   "event_title": "",
   "filters": {},
   "follow_event": 1930,
   "id": 169,
   "invited": 3,
   "keep_months": 12,
   "names": "open",
   "opened_at": "2026-12-09T09:45:53.705530Z",
   "participants": 3,
   "persons": [
    13890,
    13935,
    14021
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
   "closes_at": "2026-12-16T09:45:27.167204Z",
   "description": "",
   "event": 1900,
   "event_starts_at": "2027-03-06T18:00:00Z",
   "event_title": "Generalversammlung",
   "filters": {},
   "follow_event": null,
   "id": 168,
   "invited": null,
   "keep_months": 12,
   "names": "open",
   "opened_at": "2026-12-09T09:45:27.855908Z",
   "participants": 1,
   "persons": [],
   "purged_at": null,
   "remind_days": null,
   "results": "always",
   "status": "open",
   "title": "Ausflug im Sommer",
   "version": 2
  },
  {
   "audience": "members",
   "can_create_event": true,
   "can_edit": true,
   "closed_at": "2026-11-30T09:45:21.804515Z",
   "closes_at": null,
   "description": "",
   "event": null,
   "event_starts_at": null,
   "event_title": "",
   "filters": {},
   "follow_event": null,
   "id": 167,
   "invited": null,
   "keep_months": 12,
   "names": "managers",
   "opened_at": "2026-11-09T09:45:21.804515Z",
   "participants": 26,
   "persons": [],
   "purged_at": null,
   "remind_days": null,
   "results": "after_answer",
   "status": "closed",
   "title": "Essen beim Königsball",
   "version": 1
  },
  {
   "audience": "members",
   "can_create_event": true,
   "can_edit": true,
   "closed_at": null,
   "closes_at": "2026-12-19T09:45:21.804515Z",
   "description": "Welcher Samstag passt euch?",
   "event": null,
   "event_starts_at": null,
   "event_title": "",
   "filters": {},
   "follow_event": null,
   "id": 166,
   "invited": null,
   "keep_months": 12,
   "names": "open",
   "opened_at": "2026-12-09T09:45:21.804515Z",
   "participants": 14,
   "persons": [],
   "purged_at": null,
   "remind_days": null,
   "results": "always",
   "status": "open",
   "title": "Termin für das Grillfest",
   "version": 1
  }
 ]
]

export const mitglieder: (SurveyMember[])[] = [
 [
  {
   "first_name": "Anke",
   "id": 13935,
   "last_name": "Annahmer",
   "name": "Anke Annahmer"
  },
  {
   "first_name": "Carsten",
   "id": 14021,
   "last_name": "Annahmer",
   "name": "Carsten Annahmer"
  },
  {
   "first_name": "Dennis",
   "id": 13890,
   "last_name": "Annahmer",
   "name": "Dennis Annahmer"
  },
  {
   "first_name": "Emil",
   "id": 13840,
   "last_name": "Annahmer",
   "name": "Emil Annahmer"
  },
  {
   "first_name": "Hannes",
   "id": 13925,
   "last_name": "Annahmer",
   "name": "Hannes Annahmer"
  },
  {
   "first_name": "Jakob",
   "id": 13844,
   "last_name": "Annahmer",
   "name": "Jakob Annahmer"
  },
  {
   "first_name": "Kurt",
   "id": 13944,
   "last_name": "Annahmer",
   "name": "Kurt Annahmer"
  },
  {
   "first_name": "Nils",
   "id": 13899,
   "last_name": "Annahmer",
   "name": "Nils Annahmer"
  },
  {
   "first_name": "Theresa",
   "id": 13847,
   "last_name": "Annahmer",
   "name": "Theresa Annahmer"
  },
  {
   "first_name": "Ulrich",
   "id": 13873,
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
  "closed_at": "2026-12-09T09:45:54.153746Z",
  "closes_at": "2026-12-19T09:45:53.637134Z",
  "description": "",
  "event": null,
  "event_starts_at": null,
  "event_title": "",
  "filters": {},
  "follow_event": 1930,
  "id": 169,
  "invited": 3,
  "keep_months": 12,
  "names": "open",
  "opened_at": "2026-12-09T09:45:53.705530Z",
  "participants": 3,
  "persons": [
   13890,
   13935,
   14021
  ],
  "persons_named": [
   {
    "id": 13890,
    "name": "Dennis Annahmer"
   },
   {
    "id": 13935,
    "name": "Anke Annahmer"
   },
   {
    "id": 14021,
    "name": "Carsten Annahmer"
   }
  ],
  "purged_at": null,
  "questions": [
   {
    "allow_maybe": true,
    "id": 389,
    "kind": "yesno",
    "max_choices": null,
    "options": [],
    "required": true,
    "text": "Kommst du?"
   },
   {
    "allow_maybe": true,
    "id": 390,
    "kind": "dates",
    "max_choices": null,
    "options": [
     {
      "all_day": false,
      "capacity": null,
      "ends_at": "2026-12-29T21:00:00Z",
      "id": 769,
      "label": "",
      "starts_at": "2026-12-29T17:00:00Z"
     },
     {
      "all_day": false,
      "capacity": null,
      "ends_at": "2026-12-30T21:00:00Z",
      "id": 770,
      "label": "",
      "starts_at": "2026-12-30T17:00:00Z"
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
     "id": 389,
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
      769
     ],
     "id": 390,
     "kind": "dates",
     "options": [
      {
       "all_day": false,
       "capacity": null,
       "count": 1,
       "ends_at": "2026-12-29T21:00:00Z",
       "id": 769,
       "label": "29.12.2026 18:00",
       "maybe": 1,
       "maybe_names": [
        "Anke Annahmer"
       ],
       "names": [
        "Dennis Annahmer"
       ],
       "starts_at": "2026-12-29T17:00:00Z"
      },
      {
       "all_day": false,
       "capacity": null,
       "count": 0,
       "ends_at": "2026-12-30T21:00:00Z",
       "id": 770,
       "label": "30.12.2026 18:00",
       "maybe": 0,
       "maybe_names": [],
       "names": [],
       "starts_at": "2026-12-30T17:00:00Z"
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
  "closes_at": "2026-12-16T09:45:27.167204Z",
  "description": "",
  "event": 1900,
  "event_starts_at": "2027-03-06T18:00:00Z",
  "event_title": "Generalversammlung",
  "filters": {},
  "follow_event": null,
  "id": 168,
  "invited": 212,
  "keep_months": 12,
  "names": "open",
  "opened_at": "2026-12-09T09:45:27.855908Z",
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
    "id": 383,
    "kind": "single",
    "max_choices": null,
    "options": [
     {
      "all_day": false,
      "capacity": null,
      "ends_at": null,
      "id": 760,
      "label": "See",
      "starts_at": null
     },
     {
      "all_day": false,
      "capacity": null,
      "ends_at": null,
      "id": 761,
      "label": "Berge",
      "starts_at": null
     }
    ],
    "required": true,
    "text": "Wohin?"
   },
   {
    "allow_maybe": true,
    "id": 384,
    "kind": "multiple",
    "max_choices": 2,
    "options": [
     {
      "all_day": false,
      "capacity": 5,
      "ends_at": null,
      "id": 762,
      "label": "Salat",
      "starts_at": null
     },
     {
      "all_day": false,
      "capacity": 4,
      "ends_at": null,
      "id": 763,
      "label": "Kuchen",
      "starts_at": null
     },
     {
      "all_day": false,
      "capacity": null,
      "ends_at": null,
      "id": 764,
      "label": "Getränke",
      "starts_at": null
     }
    ],
    "required": false,
    "text": "Was bringst du mit?"
   },
   {
    "allow_maybe": true,
    "id": 385,
    "kind": "dates",
    "max_choices": null,
    "options": [
     {
      "all_day": false,
      "capacity": null,
      "ends_at": "2027-01-18T17:00:00Z",
      "id": 765,
      "label": "",
      "starts_at": "2027-01-18T09:00:00Z"
     },
     {
      "all_day": false,
      "capacity": null,
      "ends_at": "2027-01-25T17:00:00Z",
      "id": 766,
      "label": "",
      "starts_at": "2027-01-25T09:00:00Z"
     }
    ],
    "required": false,
    "text": "Wann passt es?"
   },
   {
    "allow_maybe": true,
    "id": 386,
    "kind": "yesno",
    "max_choices": null,
    "options": [],
    "required": false,
    "text": "Soll ein Bus fahren?"
   },
   {
    "allow_maybe": true,
    "id": 387,
    "kind": "quantity",
    "max_choices": 4,
    "options": [
     {
      "all_day": false,
      "capacity": null,
      "ends_at": null,
      "id": 767,
      "label": "Erwachsene",
      "starts_at": null
     },
     {
      "all_day": false,
      "capacity": null,
      "ends_at": null,
      "id": 768,
      "label": "Kinder",
      "starts_at": null
     }
    ],
    "required": false,
    "text": "Wie viele Plätze brauchst du?"
   },
   {
    "allow_maybe": true,
    "id": 388,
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
     "id": 383,
     "kind": "single",
     "options": [
      {
       "all_day": false,
       "capacity": null,
       "count": 1,
       "ends_at": null,
       "id": 760,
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
       "id": 761,
       "label": "Berge",
       "names": [],
       "starts_at": null
      }
     ],
     "text": "Wohin?"
    },
    {
     "answered": 1,
     "id": 384,
     "kind": "multiple",
     "options": [
      {
       "all_day": false,
       "capacity": 5,
       "count": 0,
       "ends_at": null,
       "id": 762,
       "label": "Salat",
       "names": [],
       "starts_at": null
      },
      {
       "all_day": false,
       "capacity": 4,
       "count": 1,
       "ends_at": null,
       "id": 763,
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
       "id": 764,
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
      765
     ],
     "id": 385,
     "kind": "dates",
     "options": [
      {
       "all_day": false,
       "capacity": null,
       "count": 1,
       "ends_at": "2027-01-18T17:00:00Z",
       "id": 765,
       "label": "18.01.2027 10:00",
       "maybe": 0,
       "maybe_names": [],
       "names": [
        "Mia Erdachtberg"
       ],
       "starts_at": "2027-01-18T09:00:00Z"
      },
      {
       "all_day": false,
       "capacity": null,
       "count": 0,
       "ends_at": "2027-01-25T17:00:00Z",
       "id": 766,
       "label": "25.01.2027 10:00",
       "maybe": 0,
       "maybe_names": [],
       "names": [],
       "starts_at": "2027-01-25T09:00:00Z"
      }
     ],
     "text": "Wann passt es?"
    },
    {
     "answered": 1,
     "id": 386,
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
     "id": 387,
     "kind": "quantity",
     "options": [
      {
       "all_day": false,
       "capacity": null,
       "count": 2,
       "ends_at": null,
       "id": 767,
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
       "id": 768,
       "label": "Kinder",
       "names": [],
       "starts_at": null
      }
     ],
     "text": "Wie viele Plätze brauchst du?"
    },
    {
     "answered": 1,
     "id": 388,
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
 },
 {
  "audience": "members",
  "can_create_event": true,
  "can_edit": true,
  "closed_at": "2026-11-30T09:45:21.804515Z",
  "closes_at": null,
  "description": "",
  "event": null,
  "event_starts_at": null,
  "event_title": "",
  "filters": {},
  "follow_event": null,
  "id": 167,
  "invited": null,
  "keep_months": 12,
  "names": "managers",
  "opened_at": "2026-11-09T09:45:21.804515Z",
  "participants": 26,
  "persons": [],
  "persons_named": [],
  "purged_at": null,
  "questions": [
   {
    "allow_maybe": true,
    "id": 382,
    "kind": "single",
    "max_choices": null,
    "options": [
     {
      "all_day": false,
      "capacity": null,
      "ends_at": null,
      "id": 757,
      "label": "Schweinebraten",
      "starts_at": null
     },
     {
      "all_day": false,
      "capacity": null,
      "ends_at": null,
      "id": 758,
      "label": "Lachs",
      "starts_at": null
     },
     {
      "all_day": false,
      "capacity": null,
      "ends_at": null,
      "id": 759,
      "label": "Gemüsestrudel (vegetarisch)",
      "starts_at": null
     }
    ],
    "required": true,
    "text": "Was möchtest du essen?"
   }
  ],
  "remind_days": null,
  "result": {
   "hidden": false,
   "participants": 26,
   "questions": [
    {
     "answered": 26,
     "id": 382,
     "kind": "single",
     "options": [
      {
       "all_day": false,
       "capacity": null,
       "count": 13,
       "ends_at": null,
       "id": 757,
       "label": "Schweinebraten",
       "names": [
        "Albert Ausgedachtler",
        "Albert Probandt",
        "Felix Skizzenbach",
        "Greta Ausdenk",
        "Hannes Exemplarius",
        "Ludwig Beispielhoff",
        "Mia Erdachtberg",
        "Nils Modellhaus",
        "Sven Exemplarius",
        "Theresa Musterkötter",
        "Timo Probst-Erfunden",
        "Viktor Pseudonymer",
        "Walter Annahmer"
       ],
       "starts_at": null
      },
      {
       "all_day": false,
       "capacity": null,
       "count": 8,
       "ends_at": null,
       "id": 758,
       "label": "Lachs",
       "names": [
        "Britta Musterfeld",
        "Nils Musterkötter",
        "Nils Probst-Erfunden",
        "Nora Beispielhoff",
        "Oskar Vorlagenberg",
        "Paul Beispielhoff",
        "Theresa Annahmer",
        "Viktor Simulanski"
       ],
       "starts_at": null
      },
      {
       "all_day": false,
       "capacity": null,
       "count": 5,
       "ends_at": null,
       "id": 759,
       "label": "Gemüsestrudel (vegetarisch)",
       "names": [
        "Dennis Pseudonymer",
        "Mia Fiktiwski",
        "Nils Exemplarius",
        "Robert Exemplarius",
        "Timo Probandt"
       ],
       "starts_at": null
      }
     ],
     "text": "Was möchtest du essen?"
    }
   ]
  },
  "results": "after_answer",
  "status": "closed",
  "title": "Essen beim Königsball",
  "version": 1
 }
]
