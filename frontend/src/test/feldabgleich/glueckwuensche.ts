// Erzeugt von scripts/feldabgleich.mjs aus backend/config/feldabgleich, nicht von Hand ändern.
// Echte Antworten des Servers (Demoverein, erfundene Daten). Meldet die Typprüfung
// hier einen Fehler, passen Server und Typ nicht zusammen: den Typ in
// src/api/greetings.ts anpassen (oder den Server).
import type { GreetingOverview } from '../../api/greetings.ts'

export const ueberblick: (GreetingOverview)[] = [
 {
  "batches": [
   {
    "circular": 374,
    "count": 4,
    "date": "2026-12-02",
    "id": 15,
    "kind": "birthday",
    "kind_label": "Geburtstag",
    "letters": 0,
    "letters_url": "/api/orgs/3914/circulars/374/letters/",
    "note": "",
    "recipients": [],
    "sent_at": "2026-12-02T07:22:06.219941Z",
    "status": "sent"
   },
   {
    "circular": 375,
    "count": 1,
    "date": "2026-12-02",
    "id": 16,
    "kind": "jubilee",
    "kind_label": "Jubiläum",
    "letters": 0,
    "letters_url": "/api/orgs/3914/circulars/375/letters/",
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
    "circular": 376,
    "count": 1,
    "date": "2026-12-05",
    "id": 17,
    "kind": "birthday",
    "kind_label": "Geburtstag",
    "letters": 0,
    "letters_url": "/api/orgs/3914/circulars/376/letters/",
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
    "circular": 377,
    "count": 1,
    "date": "2026-12-05",
    "id": 18,
    "kind": "jubilee",
    "kind_label": "Jubiläum",
    "letters": 0,
    "letters_url": "/api/orgs/3914/circulars/377/letters/",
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
    "circular": 378,
    "count": 3,
    "date": "2026-12-06",
    "id": 19,
    "kind": "birthday",
    "kind_label": "Geburtstag",
    "letters": 0,
    "letters_url": "/api/orgs/3914/circulars/378/letters/",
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
    "circular": 379,
    "count": 1,
    "date": "2026-12-07",
    "id": 20,
    "kind": "birthday",
    "kind_label": "Geburtstag",
    "letters": 0,
    "letters_url": "/api/orgs/3914/circulars/379/letters/",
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
   },
   {
    "circular": 380,
    "count": 1,
    "date": "2026-12-09",
    "id": 21,
    "kind": "birthday",
    "kind_label": "Geburtstag",
    "letters": 0,
    "letters_url": "/api/orgs/3914/circulars/380/letters/",
    "note": "",
    "recipients": [
     {
      "channel": "mail",
      "name": "Sven Beispielhoff",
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
    "date": "2026-12-02",
    "kind": "birthday",
    "member_id": 38752,
    "name": "Anke Annahmer",
    "opted_out": false,
    "years": null
   },
   {
    "age": 57,
    "date": "2026-12-02",
    "kind": "birthday",
    "member_id": 38690,
    "name": "Ulrich Annahmer",
    "opted_out": false,
    "years": null
   },
   {
    "age": 42,
    "date": "2026-12-02",
    "kind": "birthday",
    "member_id": 38810,
    "name": "Hanna Exemplarius",
    "opted_out": false,
    "years": null
   },
   {
    "age": 75,
    "date": "2026-12-02",
    "kind": "birthday",
    "member_id": 38794,
    "name": "Paul Musterkötter",
    "opted_out": false,
    "years": null
   },
   {
    "age": null,
    "date": "2026-12-02",
    "kind": "jubilee",
    "member_id": 38870,
    "name": "Jubilarin Musterfrau",
    "opted_out": false,
    "years": 25
   },
   {
    "age": 66,
    "date": "2026-12-05",
    "kind": "birthday",
    "member_id": 38838,
    "name": "Carsten Annahmer",
    "opted_out": false,
    "years": null
   },
   {
    "age": null,
    "date": "2026-12-05",
    "kind": "jubilee",
    "member_id": 38869,
    "name": "Jubilar Musterfrau",
    "opted_out": false,
    "years": 25
   },
   {
    "age": 26,
    "date": "2026-12-06",
    "kind": "birthday",
    "member_id": 38666,
    "name": "Greta Ausdenk",
    "opted_out": false,
    "years": null
   },
   {
    "age": 45,
    "date": "2026-12-06",
    "kind": "birthday",
    "member_id": 38765,
    "name": "Dennis Ausgedachtler",
    "opted_out": false,
    "years": null
   },
   {
    "age": 43,
    "date": "2026-12-06",
    "kind": "birthday",
    "member_id": 38712,
    "name": "Viktor Fiktiwski",
    "opted_out": false,
    "years": null
   },
   {
    "age": 55,
    "date": "2026-12-07",
    "kind": "birthday",
    "member_id": 38845,
    "name": "Julia Probst-Erfunden",
    "opted_out": false,
    "years": null
   },
   {
    "age": 72,
    "date": "2026-12-09",
    "kind": "birthday",
    "member_id": 38849,
    "name": "Sven Beispielhoff",
    "opted_out": false,
    "years": null
   },
   {
    "age": 55,
    "date": "2026-12-10",
    "kind": "birthday",
    "member_id": 38863,
    "name": "Robert Modellhaus",
    "opted_out": false,
    "years": null
   },
   {
    "age": 52,
    "date": "2026-12-10",
    "kind": "birthday",
    "member_id": 38714,
    "name": "Felix Simulanski",
    "opted_out": false,
    "years": null
   },
   {
    "age": 47,
    "date": "2026-12-11",
    "kind": "birthday",
    "member_id": 38747,
    "name": "Klara Probandt",
    "opted_out": false,
    "years": null
   },
   {
    "age": 35,
    "date": "2026-12-14",
    "kind": "birthday",
    "member_id": 38855,
    "name": "Robert Beispielhoff",
    "opted_out": false,
    "years": null
   },
   {
    "age": 49,
    "date": "2026-12-14",
    "kind": "birthday",
    "member_id": 38821,
    "name": "Ingo Fiktiwski",
    "opted_out": false,
    "years": null
   },
   {
    "age": 60,
    "date": "2026-12-16",
    "kind": "birthday",
    "member_id": 38837,
    "name": "Klara Beispielhoff",
    "opted_out": false,
    "years": null
   },
   {
    "age": 72,
    "date": "2026-12-18",
    "kind": "birthday",
    "member_id": 38675,
    "name": "Walter Annahmer",
    "opted_out": false,
    "years": null
   },
   {
    "age": 41,
    "date": "2026-12-19",
    "kind": "birthday",
    "member_id": 38757,
    "name": "Ludwig Schablonenkamp",
    "opted_out": false,
    "years": null
   },
   {
    "age": 42,
    "date": "2026-12-19",
    "kind": "birthday",
    "member_id": 38695,
    "name": "Mia Schablonenkamp",
    "opted_out": false,
    "years": null
   },
   {
    "age": 70,
    "date": "2026-12-22",
    "kind": "birthday",
    "member_id": 38762,
    "name": "Gregor Platzhalter-Berg",
    "opted_out": false,
    "years": null
   },
   {
    "age": 36,
    "date": "2026-12-23",
    "kind": "birthday",
    "member_id": 38727,
    "name": "Bruno Simulanski",
    "opted_out": false,
    "years": null
   },
   {
    "age": 38,
    "date": "2026-12-24",
    "kind": "birthday",
    "member_id": 38647,
    "name": "Walter Platzhalter-Berg",
    "opted_out": false,
    "years": null
   },
   {
    "age": 62,
    "date": "2026-12-25",
    "kind": "birthday",
    "member_id": 38804,
    "name": "Britta Musterkötter",
    "opted_out": false,
    "years": null
   },
   {
    "age": 42,
    "date": "2026-12-26",
    "kind": "birthday",
    "member_id": 38677,
    "name": "Mia Erdachtberg",
    "opted_out": false,
    "years": null
   },
   {
    "age": 32,
    "date": "2026-12-27",
    "kind": "birthday",
    "member_id": 38698,
    "name": "Malte Musterkötter",
    "opted_out": false,
    "years": null
   },
   {
    "age": 63,
    "date": "2027-01-02",
    "kind": "birthday",
    "member_id": 38841,
    "name": "Albert Simulanski",
    "opted_out": false,
    "years": null
   },
   {
    "age": 18,
    "date": "2027-01-03",
    "kind": "birthday",
    "member_id": 38655,
    "name": "Walter Ausgedachtler",
    "opted_out": false,
    "years": null
   },
   {
    "age": 46,
    "date": "2027-01-03",
    "kind": "birthday",
    "member_id": 38729,
    "name": "Nils Testermann",
    "opted_out": false,
    "years": null
   },
   {
    "age": 35,
    "date": "2027-01-04",
    "kind": "birthday",
    "member_id": 38761,
    "name": "Kurt Annahmer",
    "opted_out": false,
    "years": null
   },
   {
    "age": 41,
    "date": "2027-01-06",
    "kind": "birthday",
    "member_id": 38737,
    "name": "Yannick Beispielhoff",
    "opted_out": false,
    "years": null
   },
   {
    "age": 80,
    "date": "2027-01-07",
    "kind": "birthday",
    "member_id": 38815,
    "name": "Dana Musterkötter",
    "opted_out": false,
    "years": null
   },
   {
    "age": 28,
    "date": "2027-01-08",
    "kind": "birthday",
    "member_id": 38791,
    "name": "Eva Musterkötter",
    "opted_out": false,
    "years": null
   },
   {
    "age": 38,
    "date": "2027-01-10",
    "kind": "birthday",
    "member_id": 38865,
    "name": "Anke Entwurfner",
    "opted_out": false,
    "years": null
   },
   {
    "age": 69,
    "date": "2027-01-14",
    "kind": "birthday",
    "member_id": 38736,
    "name": "Greta Musterfeld",
    "opted_out": false,
    "years": null
   },
   {
    "age": 55,
    "date": "2027-01-18",
    "kind": "birthday",
    "member_id": 38679,
    "name": "Nils Modellhaus",
    "opted_out": false,
    "years": null
   },
   {
    "age": 55,
    "date": "2027-01-18",
    "kind": "birthday",
    "member_id": 38697,
    "name": "Gregor Platzhalter-Berg",
    "opted_out": false,
    "years": null
   },
   {
    "age": 43,
    "date": "2027-01-20",
    "kind": "birthday",
    "member_id": 38803,
    "name": "Dennis Vorlagenberg",
    "opted_out": false,
    "years": null
   },
   {
    "age": 32,
    "date": "2027-01-21",
    "kind": "birthday",
    "member_id": 38768,
    "name": "Hannes Testermann",
    "opted_out": false,
    "years": null
   },
   {
    "age": 78,
    "date": "2027-01-23",
    "kind": "birthday",
    "member_id": 38847,
    "name": "Ingo Probandt",
    "opted_out": false,
    "years": null
   },
   {
    "age": 59,
    "date": "2027-01-24",
    "kind": "birthday",
    "member_id": 38724,
    "name": "Klara Vorlagenberg",
    "opted_out": false,
    "years": null
   },
   {
    "age": 65,
    "date": "2027-01-26",
    "kind": "birthday",
    "member_id": 38685,
    "name": "Oskar Vorlagenberg",
    "opted_out": false,
    "years": null
   },
   {
    "age": 73,
    "date": "2027-01-27",
    "kind": "birthday",
    "member_id": 38751,
    "name": "Ida Musterkötter",
    "opted_out": false,
    "years": null
   },
   {
    "age": 61,
    "date": "2027-01-27",
    "kind": "birthday",
    "member_id": 38668,
    "name": "Nils Musterkötter",
    "opted_out": false,
    "years": null
   },
   {
    "age": 59,
    "date": "2027-01-27",
    "kind": "birthday",
    "member_id": 38749,
    "name": "Svenja Testermann",
    "opted_out": false,
    "years": null
   }
  ]
 }
]
