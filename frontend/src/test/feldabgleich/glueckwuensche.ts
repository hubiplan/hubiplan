// Erzeugt von scripts/feldabgleich.mjs aus backend/config/feldabgleich, nicht von Hand ändern.
// Echte Antworten des Servers (Demoverein, erfundene Daten). Meldet die Typprüfung
// hier einen Fehler, passen Server und Typ nicht zusammen: den Typ in
// src/api/greetings.ts anpassen (oder den Server).
import type { GreetingOverview } from '../../api/greetings.ts'

export const ueberblick: (GreetingOverview)[] = [
 {
  "batches": [
   {
    "circular": 270,
    "count": 2,
    "date": "2026-12-01",
    "id": 20,
    "kind": "birthday",
    "kind_label": "Geburtstag",
    "letters": 0,
    "letters_url": "/api/orgs/4543/circulars/270/letters/",
    "note": "",
    "recipients": [],
    "sent_at": "2026-12-01T21:09:12.450067Z",
    "status": "sent"
   },
   {
    "circular": 271,
    "count": 1,
    "date": "2026-12-01",
    "id": 21,
    "kind": "jubilee",
    "kind_label": "Jubiläum",
    "letters": 0,
    "letters_url": "/api/orgs/4543/circulars/271/letters/",
    "note": "",
    "recipients": [
     {
      "channel": "mail",
      "name": "Jubilarin Musterfrau",
      "note": ""
     }
    ],
    "sent_at": null,
    "status": "draft"
   },
   {
    "circular": 272,
    "count": 3,
    "date": "2026-12-02",
    "id": 22,
    "kind": "birthday",
    "kind_label": "Geburtstag",
    "letters": 0,
    "letters_url": "/api/orgs/4543/circulars/272/letters/",
    "note": "",
    "recipients": [
     {
      "channel": "mail",
      "name": "Ulrich Annahmer",
      "note": ""
     },
     {
      "channel": "mail",
      "name": "Hanna Exemplarius",
      "note": ""
     },
     {
      "channel": "mail",
      "name": "Paul Musterkötter",
      "note": ""
     }
    ],
    "sent_at": null,
    "status": "draft"
   },
   {
    "circular": 273,
    "count": 1,
    "date": "2026-12-04",
    "id": 23,
    "kind": "birthday",
    "kind_label": "Geburtstag",
    "letters": 0,
    "letters_url": "/api/orgs/4543/circulars/273/letters/",
    "note": "",
    "recipients": [
     {
      "channel": "mail",
      "name": "Carsten Annahmer",
      "note": ""
     }
    ],
    "sent_at": null,
    "status": "draft"
   },
   {
    "circular": 274,
    "count": 1,
    "date": "2026-12-04",
    "id": 24,
    "kind": "jubilee",
    "kind_label": "Jubiläum",
    "letters": 0,
    "letters_url": "/api/orgs/4543/circulars/274/letters/",
    "note": "",
    "recipients": [
     {
      "channel": "mail",
      "name": "Jubilar Musterfrau",
      "note": ""
     }
    ],
    "sent_at": null,
    "status": "draft"
   },
   {
    "circular": 275,
    "count": 3,
    "date": "2026-12-06",
    "id": 25,
    "kind": "birthday",
    "kind_label": "Geburtstag",
    "letters": 0,
    "letters_url": "/api/orgs/4543/circulars/275/letters/",
    "note": "",
    "recipients": [
     {
      "channel": "mail",
      "name": "Greta Ausdenk",
      "note": ""
     },
     {
      "channel": "mail",
      "name": "Dennis Ausgedachtler",
      "note": ""
     },
     {
      "channel": "mail",
      "name": "Viktor Fiktiwski",
      "note": ""
     }
    ],
    "sent_at": null,
    "status": "draft"
   },
   {
    "circular": 276,
    "count": 1,
    "date": "2026-12-07",
    "id": 26,
    "kind": "birthday",
    "kind_label": "Geburtstag",
    "letters": 0,
    "letters_url": "/api/orgs/4543/circulars/276/letters/",
    "note": "",
    "recipients": [
     {
      "channel": "mail",
      "name": "Julia Probst-Erfunden",
      "note": ""
     }
    ],
    "sent_at": null,
    "status": "draft"
   }
  ],
  "can_edit": true,
  "settings": {
   "active": true,
   "also_mail": true,
   "approval": true,
   "birthday_body": "{Anrede Du},\n\nherzlichen Glückwunsch zu deinem {Alter}. Geburtstag! Wir wünschen dir alles Gute, Gesundheit und viele schöne Stunden.\n\nHerzliche Grüße\n{Verein}",
   "birthday_subject": "Herzlichen Glückwunsch zum Geburtstag",
   "birthdays": "all",
   "defaults": {
    "birthday_body": "{Anrede Du},\n\nherzlichen Glückwunsch zu deinem {Alter}. Geburtstag! Wir wünschen dir alles Gute, Gesundheit und viele schöne Stunden.\n\nHerzliche Grüße\n{Verein}",
    "birthday_subject": "Herzlichen Glückwunsch zum Geburtstag",
    "jubilee_body": "{Anrede Du},\n\nseit {Jubiläumsjahre} Jahren bist du Mitglied bei uns. Dafür sagen wir herzlich Danke und gratulieren dir zu deinem Jubiläum!\n\nHerzliche Grüße\n{Verein}",
    "jubilee_subject": "Herzlichen Glückwunsch zum Vereinsjubiläum"
   },
   "every_year_from": 80,
   "jubilee_body": "{Anrede Du},\n\nseit {Jubiläumsjahre} Jahren bist du Mitglied bei uns. Dafür sagen wir herzlich Danke und gratulieren dir zu deinem Jubiläum!\n\nHerzliche Grüße\n{Verein}",
   "jubilee_subject": "Herzlichen Glückwunsch zum Vereinsjubiläum",
   "jubilees": true,
   "lead_days": 7,
   "reply_to": "",
   "round_ages": "18, 30, 40, 50, 60, 65, 70, 75",
   "send_hour": 9,
   "via_app": true
  },
  "upcoming": [
   {
    "age": 66,
    "date": "2026-12-01",
    "kind": "birthday",
    "member_id": 18352,
    "name": "Anke Annahmer",
    "opted_out": false,
    "years": null
   },
   {
    "age": 59,
    "date": "2026-12-01",
    "kind": "birthday",
    "member_id": 18256,
    "name": "Viktor Probst-Erfunden",
    "opted_out": false,
    "years": null
   },
   {
    "age": null,
    "date": "2026-12-01",
    "kind": "jubilee",
    "member_id": 18470,
    "name": "Jubilarin Musterfrau",
    "opted_out": false,
    "years": 25
   },
   {
    "age": 57,
    "date": "2026-12-02",
    "kind": "birthday",
    "member_id": 18290,
    "name": "Ulrich Annahmer",
    "opted_out": false,
    "years": null
   },
   {
    "age": 42,
    "date": "2026-12-02",
    "kind": "birthday",
    "member_id": 18410,
    "name": "Hanna Exemplarius",
    "opted_out": false,
    "years": null
   },
   {
    "age": 75,
    "date": "2026-12-02",
    "kind": "birthday",
    "member_id": 18394,
    "name": "Paul Musterkötter",
    "opted_out": false,
    "years": null
   },
   {
    "age": 66,
    "date": "2026-12-04",
    "kind": "birthday",
    "member_id": 18438,
    "name": "Carsten Annahmer",
    "opted_out": false,
    "years": null
   },
   {
    "age": null,
    "date": "2026-12-04",
    "kind": "jubilee",
    "member_id": 18469,
    "name": "Jubilar Musterfrau",
    "opted_out": false,
    "years": 25
   },
   {
    "age": 26,
    "date": "2026-12-06",
    "kind": "birthday",
    "member_id": 18266,
    "name": "Greta Ausdenk",
    "opted_out": false,
    "years": null
   },
   {
    "age": 45,
    "date": "2026-12-06",
    "kind": "birthday",
    "member_id": 18365,
    "name": "Dennis Ausgedachtler",
    "opted_out": false,
    "years": null
   },
   {
    "age": 43,
    "date": "2026-12-06",
    "kind": "birthday",
    "member_id": 18312,
    "name": "Viktor Fiktiwski",
    "opted_out": false,
    "years": null
   },
   {
    "age": 55,
    "date": "2026-12-07",
    "kind": "birthday",
    "member_id": 18445,
    "name": "Julia Probst-Erfunden",
    "opted_out": false,
    "years": null
   },
   {
    "age": 72,
    "date": "2026-12-09",
    "kind": "birthday",
    "member_id": 18449,
    "name": "Sven Beispielhoff",
    "opted_out": false,
    "years": null
   },
   {
    "age": 55,
    "date": "2026-12-10",
    "kind": "birthday",
    "member_id": 18463,
    "name": "Robert Modellhaus",
    "opted_out": false,
    "years": null
   },
   {
    "age": 52,
    "date": "2026-12-10",
    "kind": "birthday",
    "member_id": 18314,
    "name": "Felix Simulanski",
    "opted_out": false,
    "years": null
   },
   {
    "age": 47,
    "date": "2026-12-11",
    "kind": "birthday",
    "member_id": 18347,
    "name": "Klara Probandt",
    "opted_out": false,
    "years": null
   },
   {
    "age": 35,
    "date": "2026-12-14",
    "kind": "birthday",
    "member_id": 18455,
    "name": "Robert Beispielhoff",
    "opted_out": false,
    "years": null
   },
   {
    "age": 49,
    "date": "2026-12-14",
    "kind": "birthday",
    "member_id": 18421,
    "name": "Ingo Fiktiwski",
    "opted_out": false,
    "years": null
   },
   {
    "age": 60,
    "date": "2026-12-16",
    "kind": "birthday",
    "member_id": 18437,
    "name": "Klara Beispielhoff",
    "opted_out": false,
    "years": null
   },
   {
    "age": 72,
    "date": "2026-12-18",
    "kind": "birthday",
    "member_id": 18275,
    "name": "Walter Annahmer",
    "opted_out": false,
    "years": null
   },
   {
    "age": 41,
    "date": "2026-12-19",
    "kind": "birthday",
    "member_id": 18357,
    "name": "Ludwig Schablonenkamp",
    "opted_out": false,
    "years": null
   },
   {
    "age": 42,
    "date": "2026-12-19",
    "kind": "birthday",
    "member_id": 18295,
    "name": "Mia Schablonenkamp",
    "opted_out": false,
    "years": null
   },
   {
    "age": 70,
    "date": "2026-12-22",
    "kind": "birthday",
    "member_id": 18362,
    "name": "Gregor Platzhalter-Berg",
    "opted_out": false,
    "years": null
   },
   {
    "age": 36,
    "date": "2026-12-23",
    "kind": "birthday",
    "member_id": 18327,
    "name": "Bruno Simulanski",
    "opted_out": false,
    "years": null
   },
   {
    "age": 38,
    "date": "2026-12-24",
    "kind": "birthday",
    "member_id": 18247,
    "name": "Walter Platzhalter-Berg",
    "opted_out": false,
    "years": null
   },
   {
    "age": 62,
    "date": "2026-12-25",
    "kind": "birthday",
    "member_id": 18404,
    "name": "Britta Musterkötter",
    "opted_out": false,
    "years": null
   },
   {
    "age": 42,
    "date": "2026-12-26",
    "kind": "birthday",
    "member_id": 18277,
    "name": "Mia Erdachtberg",
    "opted_out": false,
    "years": null
   },
   {
    "age": 32,
    "date": "2026-12-27",
    "kind": "birthday",
    "member_id": 18298,
    "name": "Malte Musterkötter",
    "opted_out": false,
    "years": null
   },
   {
    "age": 63,
    "date": "2027-01-02",
    "kind": "birthday",
    "member_id": 18441,
    "name": "Albert Simulanski",
    "opted_out": false,
    "years": null
   },
   {
    "age": 18,
    "date": "2027-01-03",
    "kind": "birthday",
    "member_id": 18255,
    "name": "Walter Ausgedachtler",
    "opted_out": false,
    "years": null
   },
   {
    "age": 46,
    "date": "2027-01-03",
    "kind": "birthday",
    "member_id": 18329,
    "name": "Nils Testermann",
    "opted_out": false,
    "years": null
   },
   {
    "age": 35,
    "date": "2027-01-04",
    "kind": "birthday",
    "member_id": 18361,
    "name": "Kurt Annahmer",
    "opted_out": false,
    "years": null
   },
   {
    "age": 41,
    "date": "2027-01-06",
    "kind": "birthday",
    "member_id": 18337,
    "name": "Yannick Beispielhoff",
    "opted_out": false,
    "years": null
   },
   {
    "age": 80,
    "date": "2027-01-07",
    "kind": "birthday",
    "member_id": 18415,
    "name": "Dana Musterkötter",
    "opted_out": false,
    "years": null
   },
   {
    "age": 28,
    "date": "2027-01-08",
    "kind": "birthday",
    "member_id": 18391,
    "name": "Eva Musterkötter",
    "opted_out": false,
    "years": null
   },
   {
    "age": 38,
    "date": "2027-01-10",
    "kind": "birthday",
    "member_id": 18465,
    "name": "Anke Entwurfner",
    "opted_out": false,
    "years": null
   },
   {
    "age": 69,
    "date": "2027-01-14",
    "kind": "birthday",
    "member_id": 18336,
    "name": "Greta Musterfeld",
    "opted_out": false,
    "years": null
   },
   {
    "age": 55,
    "date": "2027-01-18",
    "kind": "birthday",
    "member_id": 18279,
    "name": "Nils Modellhaus",
    "opted_out": false,
    "years": null
   },
   {
    "age": 55,
    "date": "2027-01-18",
    "kind": "birthday",
    "member_id": 18297,
    "name": "Gregor Platzhalter-Berg",
    "opted_out": false,
    "years": null
   },
   {
    "age": 43,
    "date": "2027-01-20",
    "kind": "birthday",
    "member_id": 18403,
    "name": "Dennis Vorlagenberg",
    "opted_out": false,
    "years": null
   },
   {
    "age": 32,
    "date": "2027-01-21",
    "kind": "birthday",
    "member_id": 18368,
    "name": "Hannes Testermann",
    "opted_out": false,
    "years": null
   },
   {
    "age": 78,
    "date": "2027-01-23",
    "kind": "birthday",
    "member_id": 18447,
    "name": "Ingo Probandt",
    "opted_out": false,
    "years": null
   },
   {
    "age": 59,
    "date": "2027-01-24",
    "kind": "birthday",
    "member_id": 18324,
    "name": "Klara Vorlagenberg",
    "opted_out": false,
    "years": null
   },
   {
    "age": 65,
    "date": "2027-01-26",
    "kind": "birthday",
    "member_id": 18285,
    "name": "Oskar Vorlagenberg",
    "opted_out": false,
    "years": null
   },
   {
    "age": 73,
    "date": "2027-01-27",
    "kind": "birthday",
    "member_id": 18351,
    "name": "Ida Musterkötter",
    "opted_out": false,
    "years": null
   },
   {
    "age": 61,
    "date": "2027-01-27",
    "kind": "birthday",
    "member_id": 18268,
    "name": "Nils Musterkötter",
    "opted_out": false,
    "years": null
   },
   {
    "age": 59,
    "date": "2027-01-27",
    "kind": "birthday",
    "member_id": 18349,
    "name": "Svenja Testermann",
    "opted_out": false,
    "years": null
   }
  ]
 }
]
