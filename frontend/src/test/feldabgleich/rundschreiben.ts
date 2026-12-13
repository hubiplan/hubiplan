// Erzeugt von scripts/feldabgleich.mjs aus backend/config/feldabgleich, nicht von Hand ändern.
// Echte Antworten des Servers (Demoverein, erfundene Daten). Meldet die Typprüfung
// hier einen Fehler, passen Server und Typ nicht zusammen: den Typ in
// src/api/circulars.ts anpassen (oder den Server).
import type { Circular, CircularOptions, CircularSummary, CircularTemplate, InboundEntry, MailingList, MailingLists, Recipients } from '../../api/circulars.ts'

export const auswahl: (CircularOptions)[] = [
 {
  "audiences": [
   {
    "label": "Mitglieder",
    "value": "members"
   },
   {
    "label": "Rolleninhaber in den Korps",
    "value": "departments"
   },
   {
    "label": "Rolleninhaber im Verein",
    "value": "roles"
   }
  ],
  "club_roles": [
   {
    "id": 82,
    "is_board": true,
    "name": "Vorstand"
   },
   {
    "id": 83,
    "is_board": true,
    "name": "Kassierer"
   },
   {
    "id": 84,
    "is_board": true,
    "name": "Schriftführer"
   },
   {
    "id": 85,
    "is_board": true,
    "name": "Präsident"
   },
   {
    "id": 86,
    "is_board": true,
    "name": "Vizepräsident"
   },
   {
    "id": 87,
    "is_board": true,
    "name": "Oberst"
   },
   {
    "id": 88,
    "is_board": true,
    "name": "Geschäftsführer"
   },
   {
    "id": 89,
    "is_board": true,
    "name": "Schatzmeister"
   }
  ],
  "department": null,
  "departments": [
   {
    "id": 16,
    "name": "Batterie Donnerhall"
   },
   {
    "id": 3,
    "name": "Gren"
   },
   {
    "id": 4,
    "name": "Grenadierzug Eichenlaub"
   },
   {
    "id": 8,
    "name": "Jägerzug Grünröcke"
   },
   {
    "id": 19,
    "name": "Reiterzug Steigbügel"
   },
   {
    "id": 13,
    "name": "Zug Fröhliche Runde"
   },
   {
    "id": 22,
    "name": "Zug Ins Schwarze"
   },
   {
    "id": 17,
    "name": "Batterie Pulverdampf"
   },
   {
    "id": 5,
    "name": "Grenadierzug Treue Kameraden"
   },
   {
    "id": 7,
    "name": "Jäger"
   },
   {
    "id": 9,
    "name": "Jägerzug Waldeslust"
   },
   {
    "id": 20,
    "name": "Reiterzug Hufeisen"
   },
   {
    "id": 14,
    "name": "Zug Gut Schuss"
   },
   {
    "id": 23,
    "name": "Zug Zehner"
   },
   {
    "id": 6,
    "name": "Grenadierzug Frohsinn"
   },
   {
    "id": 10,
    "name": "Jägerzug Hörnerklang"
   },
   {
    "id": 12,
    "name": "Lust"
   },
   {
    "id": 15,
    "name": "Art"
   },
   {
    "id": 11,
    "name": "Jägerzug Edelweiß"
   },
   {
    "id": 18,
    "name": "Reiter"
   },
   {
    "id": 21,
    "name": "Scheibe"
   },
   {
    "id": 24,
    "name": "Tambour"
   },
   {
    "id": 25,
    "name": "Jugendgruppe"
   }
  ],
  "honorary_titles": [
   {
    "id": 1,
    "name": "Ehrenmitgliedschaft"
   },
   {
    "id": 2,
    "name": "Ehrenoberst"
   },
   {
    "id": 3,
    "name": "Silberne Ehrennadel"
   },
   {
    "id": 4,
    "name": "Ehrenmitglied"
   }
  ],
  "kinds": [
   {
    "label": "Information",
    "value": "info"
   },
   {
    "label": "Vereinsmitteilung",
    "value": "notice"
   },
   {
    "label": "Kurzmitteilung",
    "value": "short"
   }
  ],
  "lists": [
   {
    "audience": "members",
    "id": 1,
    "name": "Festausschuss"
   }
  ],
  "max_attachment_mb": 10,
  "max_attachments": 5,
  "max_short_body": 500,
  "member_types": [
   {
    "id": 1,
    "name": "aktiv"
   },
   {
    "id": 2,
    "name": "passiv"
   },
   {
    "id": 3,
    "name": "Ehrenmitglied"
   },
   {
    "id": 4,
    "name": "Jungschütze"
   }
  ],
  "org_type": "club",
  "placeholders": [
   {
    "label": "Vorname des Empfängers",
    "name": "Vorname"
   },
   {
    "label": "Nachname des Empfängers",
    "name": "Nachname"
   },
   {
    "label": "„Sehr geehrter Herr …“ / „Sehr geehrte Frau …“ (sonst „Guten Tag …“)",
    "name": "Anrede"
   },
   {
    "label": "„Lieber …“ / „Liebe …“ mit Vorname (sonst „Hallo …“)",
    "name": "Anrede Du"
   },
   {
    "label": "Abteilung(en) des Mitglieds",
    "name": "Abteilung"
   },
   {
    "label": "Verein des Empfängers",
    "name": "Verein"
   },
   {
    "label": "Name der Organisation bei Organisationsmitgliedern (sonst leer)",
    "name": "Organisation"
   },
   {
    "label": "Name des Haushalts, z. B. „Familie Muster“ (sonst leer)",
    "name": "Haushalt"
   },
   {
    "label": "volle Jahre im Verein",
    "name": "Mitgliedsjahre"
   },
   {
    "label": "Jubiläum im gewählten Jahr (nur mit Auswahl „Jubilare“ und bei Glückwünschen)",
    "name": "Jubiläumsjahre"
   },
   {
    "label": "Alter am Geburtstag (nur bei Glückwünschen)",
    "name": "Alter"
   },
   {
    "label": "Nummer der Anmeldung (nur an Angemeldete eines Termins)",
    "name": "Anmeldenummer"
   },
   {
    "label": "angemeldete Personen mit Tarif (nur an Angemeldete eines Termins)",
    "name": "Personen"
   },
   {
    "label": "noch zu zahlen (nur an Angemeldete eines Termins)",
    "name": "Offener Betrag"
   }
  ],
  "reply_to": "vorstand@sv-musterstadt.test",
  "role_names": [
   "Adjutant",
   "Fahnenträger",
   "Kassierer",
   "Leutnant",
   "Major",
   "Oberleutnant",
   "Spieß"
  ],
  "roles": [
   {
    "department": "Batterie Donnerhall",
    "id": 52,
    "name": "Kassierer"
   },
   {
    "department": "Batterie Donnerhall",
    "id": 50,
    "name": "Leutnant"
   },
   {
    "department": "Batterie Donnerhall",
    "id": 49,
    "name": "Oberleutnant"
   },
   {
    "department": "Batterie Donnerhall",
    "id": 51,
    "name": "Spieß"
   },
   {
    "department": "Gren",
    "id": 2,
    "name": "Adjutant"
   },
   {
    "department": "Gren",
    "id": 3,
    "name": "Fahnenträger"
   },
   {
    "department": "Gren",
    "id": 1,
    "name": "Major"
   },
   {
    "department": "Grenadierzug Eichenlaub",
    "id": 7,
    "name": "Kassierer"
   },
   {
    "department": "Grenadierzug Eichenlaub",
    "id": 5,
    "name": "Leutnant"
   },
   {
    "department": "Grenadierzug Eichenlaub",
    "id": 4,
    "name": "Oberleutnant"
   },
   {
    "department": "Grenadierzug Eichenlaub",
    "id": 6,
    "name": "Spieß"
   },
   {
    "department": "Jägerzug Grünröcke",
    "id": 22,
    "name": "Kassierer"
   },
   {
    "department": "Jägerzug Grünröcke",
    "id": 20,
    "name": "Leutnant"
   },
   {
    "department": "Jägerzug Grünröcke",
    "id": 19,
    "name": "Oberleutnant"
   },
   {
    "department": "Jägerzug Grünröcke",
    "id": 21,
    "name": "Spieß"
   },
   {
    "department": "Reiterzug Steigbügel",
    "id": 63,
    "name": "Kassierer"
   },
   {
    "department": "Reiterzug Steigbügel",
    "id": 61,
    "name": "Leutnant"
   },
   {
    "department": "Reiterzug Steigbügel",
    "id": 60,
    "name": "Oberleutnant"
   },
   {
    "department": "Reiterzug Steigbügel",
    "id": 62,
    "name": "Spieß"
   },
   {
    "department": "Zug Fröhliche Runde",
    "id": 41,
    "name": "Kassierer"
   },
   {
    "department": "Zug Fröhliche Runde",
    "id": 39,
    "name": "Leutnant"
   },
   {
    "department": "Zug Fröhliche Runde",
    "id": 38,
    "name": "Oberleutnant"
   },
   {
    "department": "Zug Fröhliche Runde",
    "id": 40,
    "name": "Spieß"
   },
   {
    "department": "Zug Ins Schwarze",
    "id": 74,
    "name": "Kassierer"
   },
   {
    "department": "Zug Ins Schwarze",
    "id": 72,
    "name": "Leutnant"
   },
   {
    "department": "Zug Ins Schwarze",
    "id": 71,
    "name": "Oberleutnant"
   },
   {
    "department": "Zug Ins Schwarze",
    "id": 73,
    "name": "Spieß"
   },
   {
    "department": "Batterie Pulverdampf",
    "id": 56,
    "name": "Kassierer"
   },
   {
    "department": "Batterie Pulverdampf",
    "id": 54,
    "name": "Leutnant"
   },
   {
    "department": "Batterie Pulverdampf",
    "id": 53,
    "name": "Oberleutnant"
   },
   {
    "department": "Batterie Pulverdampf",
    "id": 55,
    "name": "Spieß"
   },
   {
    "department": "Grenadierzug Treue Kameraden",
    "id": 11,
    "name": "Kassierer"
   },
   {
    "department": "Grenadierzug Treue Kameraden",
    "id": 9,
    "name": "Leutnant"
   },
   {
    "department": "Grenadierzug Treue Kameraden",
    "id": 8,
    "name": "Oberleutnant"
   },
   {
    "department": "Grenadierzug Treue Kameraden",
    "id": 10,
    "name": "Spieß"
   },
   {
    "department": "Jäger",
    "id": 17,
    "name": "Adjutant"
   },
   {
    "department": "Jäger",
    "id": 18,
    "name": "Fahnenträger"
   },
   {
    "department": "Jäger",
    "id": 16,
    "name": "Major"
   },
   {
    "department": "Jägerzug Waldeslust",
    "id": 26,
    "name": "Kassierer"
   },
   {
    "department": "Jägerzug Waldeslust",
    "id": 24,
    "name": "Leutnant"
   },
   {
    "department": "Jägerzug Waldeslust",
    "id": 23,
    "name": "Oberleutnant"
   },
   {
    "department": "Jägerzug Waldeslust",
    "id": 25,
    "name": "Spieß"
   },
   {
    "department": "Reiterzug Hufeisen",
    "id": 67,
    "name": "Kassierer"
   },
   {
    "department": "Reiterzug Hufeisen",
    "id": 65,
    "name": "Leutnant"
   },
   {
    "department": "Reiterzug Hufeisen",
    "id": 64,
    "name": "Oberleutnant"
   },
   {
    "department": "Reiterzug Hufeisen",
    "id": 66,
    "name": "Spieß"
   },
   {
    "department": "Zug Gut Schuss",
    "id": 45,
    "name": "Kassierer"
   },
   {
    "department": "Zug Gut Schuss",
    "id": 43,
    "name": "Leutnant"
   },
   {
    "department": "Zug Gut Schuss",
    "id": 42,
    "name": "Oberleutnant"
   },
   {
    "department": "Zug Gut Schuss",
    "id": 44,
    "name": "Spieß"
   },
   {
    "department": "Zug Zehner",
    "id": 78,
    "name": "Kassierer"
   },
   {
    "department": "Zug Zehner",
    "id": 76,
    "name": "Leutnant"
   },
   {
    "department": "Zug Zehner",
    "id": 75,
    "name": "Oberleutnant"
   },
   {
    "department": "Zug Zehner",
    "id": 77,
    "name": "Spieß"
   },
   {
    "department": "Grenadierzug Frohsinn",
    "id": 15,
    "name": "Kassierer"
   },
   {
    "department": "Grenadierzug Frohsinn",
    "id": 13,
    "name": "Leutnant"
   },
   {
    "department": "Grenadierzug Frohsinn",
    "id": 12,
    "name": "Oberleutnant"
   },
   {
    "department": "Grenadierzug Frohsinn",
    "id": 14,
    "name": "Spieß"
   },
   {
    "department": "Jägerzug Hörnerklang",
    "id": 30,
    "name": "Kassierer"
   },
   {
    "department": "Jägerzug Hörnerklang",
    "id": 28,
    "name": "Leutnant"
   },
   {
    "department": "Jägerzug Hörnerklang",
    "id": 27,
    "name": "Oberleutnant"
   },
   {
    "department": "Jägerzug Hörnerklang",
    "id": 29,
    "name": "Spieß"
   },
   {
    "department": "Lust",
    "id": 36,
    "name": "Adjutant"
   },
   {
    "department": "Lust",
    "id": 37,
    "name": "Fahnenträger"
   },
   {
    "department": "Lust",
    "id": 35,
    "name": "Major"
   },
   {
    "department": "Art",
    "id": 47,
    "name": "Adjutant"
   },
   {
    "department": "Art",
    "id": 48,
    "name": "Fahnenträger"
   },
   {
    "department": "Art",
    "id": 46,
    "name": "Major"
   },
   {
    "department": "Jägerzug Edelweiß",
    "id": 34,
    "name": "Kassierer"
   },
   {
    "department": "Jägerzug Edelweiß",
    "id": 32,
    "name": "Leutnant"
   },
   {
    "department": "Jägerzug Edelweiß",
    "id": 31,
    "name": "Oberleutnant"
   },
   {
    "department": "Jägerzug Edelweiß",
    "id": 33,
    "name": "Spieß"
   },
   {
    "department": "Reiter",
    "id": 58,
    "name": "Adjutant"
   },
   {
    "department": "Reiter",
    "id": 59,
    "name": "Fahnenträger"
   },
   {
    "department": "Reiter",
    "id": 57,
    "name": "Major"
   },
   {
    "department": "Scheibe",
    "id": 69,
    "name": "Adjutant"
   },
   {
    "department": "Scheibe",
    "id": 70,
    "name": "Fahnenträger"
   },
   {
    "department": "Scheibe",
    "id": 68,
    "name": "Major"
   },
   {
    "department": "Tambour",
    "id": 80,
    "name": "Adjutant"
   },
   {
    "department": "Tambour",
    "id": 81,
    "name": "Fahnenträger"
   },
   {
    "department": "Tambour",
    "id": 79,
    "name": "Major"
   }
  ]
 }
]

export const eingang: (InboundEntry[])[] = [
 [
  {
   "circular_id": 5,
   "event_id": null,
   "id": 1,
   "is_event": false,
   "reason": "",
   "received_at": "2026-12-13T19:22:59.547420Z",
   "sender": "vorstand@sv-musterstadt.test",
   "status": "draft",
   "status_label": "als Entwurf abgelegt",
   "subject": "Zeltaufbau"
  }
 ]
]

export const empfaenger: (Recipients)[] = [
 {
  "counts": {
   "app": 0,
   "excluded": 0,
   "letter": 0,
   "mail": 212,
   "merged": 0,
   "opted_out": 0,
   "portal": 0,
   "total": 212
  },
  "items": [
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Batterie Donnerhall"
    ],
    "email": "anke.annahmer2106@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Anke",
    "household": "",
    "included": false,
    "key": "m106",
    "last_name": "Annahmer",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Tambourkorps Musterstadt"
    ],
    "email": "carsten.annahmer2192@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Carsten",
    "household": "",
    "included": false,
    "key": "m192",
    "last_name": "Annahmer",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Jägerzug Hörnerklang"
    ],
    "email": "dennis.annahmer2061@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Dennis",
    "household": "",
    "included": false,
    "key": "m61",
    "last_name": "Annahmer",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Grenadierzug Eichenlaub"
    ],
    "email": "emil.annahmer2011@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Emil",
    "household": "",
    "included": false,
    "key": "m11",
    "last_name": "Annahmer",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Zug Gut Schuss"
    ],
    "email": "hannes.annahmer2096@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Hannes",
    "household": "",
    "included": false,
    "key": "m96",
    "last_name": "Annahmer",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Grenadierzug Treue Kameraden"
    ],
    "email": "jakob.annahmer2015@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Jakob",
    "household": "",
    "included": false,
    "key": "m15",
    "last_name": "Annahmer",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Batterie Donnerhall"
    ],
    "email": "kurt.annahmer2115@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Kurt",
    "household": "",
    "included": false,
    "key": "m115",
    "last_name": "Annahmer",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Jägerzug Hörnerklang"
    ],
    "email": "nils.annahmer2070@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Nils",
    "household": "",
    "included": false,
    "key": "m70",
    "last_name": "Annahmer",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Grenadierzug Treue Kameraden"
    ],
    "email": "theresa.annahmer2018@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Theresa",
    "household": "",
    "included": false,
    "key": "m18",
    "last_name": "Annahmer",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Jägerzug Grünröcke"
    ],
    "email": "ulrich.annahmer2044@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Ulrich",
    "household": "",
    "included": false,
    "key": "m44",
    "last_name": "Annahmer",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Jägerzug Waldeslust"
    ],
    "email": "ulrich.annahmer2045@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Ulrich",
    "household": "",
    "included": false,
    "key": "m45",
    "last_name": "Annahmer",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Batterie Pulverdampf"
    ],
    "email": "viktor.annahmer2121@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Viktor",
    "household": "",
    "included": false,
    "key": "m121",
    "last_name": "Annahmer",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Tambourkorps Musterstadt"
    ],
    "email": "viktor.annahmer2187@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Viktor",
    "household": "",
    "included": false,
    "key": "m187",
    "last_name": "Annahmer",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Tambourkorps Musterstadt"
    ],
    "email": "viktor.annahmer2202@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Viktor",
    "household": "",
    "included": false,
    "key": "m202",
    "last_name": "Annahmer",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Grenadierzug Frohsinn"
    ],
    "email": "walter.annahmer2029@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Walter",
    "household": "",
    "included": false,
    "key": "m29",
    "last_name": "Annahmer",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Jägerzug Hörnerklang"
    ],
    "email": "bruno.ausdenk2064@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Bruno",
    "household": "",
    "included": false,
    "key": "m64",
    "last_name": "Ausdenk",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Batterie Donnerhall"
    ],
    "email": "carsten.ausdenk2110@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Carsten",
    "household": "",
    "included": false,
    "key": "m110",
    "last_name": "Ausdenk",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Jägerzug Waldeslust"
    ],
    "email": "felix.ausdenk2048@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Felix",
    "household": "",
    "included": false,
    "key": "m48",
    "last_name": "Ausdenk",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Grenadierzug Treue Kameraden"
    ],
    "email": "greta.ausdenk2020@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Greta",
    "household": "",
    "included": false,
    "key": "m20",
    "last_name": "Ausdenk",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Batterie Donnerhall"
    ],
    "email": "luise.ausdenk2108@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Luise",
    "household": "",
    "included": false,
    "key": "m108",
    "last_name": "Ausdenk",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Grenadierzug Treue Kameraden"
    ],
    "email": "albert.ausgedachtler2021@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Albert",
    "household": "",
    "included": false,
    "key": "m21",
    "last_name": "Ausgedachtler",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Reiterzug Hufeisen"
    ],
    "email": "bruno.ausgedachtler2150@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Bruno",
    "household": "",
    "included": false,
    "key": "m150",
    "last_name": "Ausgedachtler",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Grenadierzug Treue Kameraden"
    ],
    "email": "carsten.ausgedachtler2014@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Carsten",
    "household": "",
    "included": false,
    "key": "m14",
    "last_name": "Ausgedachtler",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Jägerzug Hörnerklang"
    ],
    "email": "carsten.ausgedachtler2063@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Carsten",
    "household": "",
    "included": false,
    "key": "m63",
    "last_name": "Ausgedachtler",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Batterie Pulverdampf"
    ],
    "email": "dennis.ausgedachtler2119@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Dennis",
    "household": "",
    "included": false,
    "key": "m119",
    "last_name": "Ausgedachtler",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Tambourkorps Musterstadt"
    ],
    "email": "hanna.ausgedachtler2183@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Hanna",
    "household": "",
    "included": false,
    "key": "m183",
    "last_name": "Ausgedachtler",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Jägerzug Hörnerklang"
    ],
    "email": "hannes.ausgedachtler2058@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Hannes",
    "household": "",
    "included": false,
    "key": "m58",
    "last_name": "Ausgedachtler",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Zug Zehner"
    ],
    "email": "hannes.ausgedachtler2173@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Hannes",
    "household": "",
    "included": false,
    "key": "m173",
    "last_name": "Ausgedachtler",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Grenadierzug Eichenlaub"
    ],
    "email": "ida.ausgedachtler2003@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Ida",
    "household": "",
    "included": false,
    "key": "m3",
    "last_name": "Ausgedachtler",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Jägerzug Waldeslust"
    ],
    "email": "klara.ausgedachtler2047@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Klara",
    "household": "",
    "included": false,
    "key": "m47",
    "last_name": "Ausgedachtler",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Tambourkorps Musterstadt"
    ],
    "email": "kurt.ausgedachtler2177@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Kurt",
    "household": "",
    "included": false,
    "key": "m177",
    "last_name": "Ausgedachtler",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Zug Fröhliche Runde"
    ],
    "email": "paula.ausgedachtler2089@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Paula",
    "household": "",
    "included": false,
    "key": "m89",
    "last_name": "Ausgedachtler",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [],
    "email": "sven.ausgedachtler2205@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Sven",
    "household": "",
    "included": false,
    "key": "m205",
    "last_name": "Ausgedachtler",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Grenadierzug Eichenlaub"
    ],
    "email": "walter.ausgedachtler2009@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Walter",
    "household": "",
    "included": false,
    "key": "m9",
    "last_name": "Ausgedachtler",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Tambourkorps Musterstadt"
    ],
    "email": "bruno.beispielhoff2200@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Bruno",
    "household": "",
    "included": false,
    "key": "m200",
    "last_name": "Beispielhoff",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Reiterzug Hufeisen"
    ],
    "email": "dennis.beispielhoff2139@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Dennis",
    "household": "",
    "included": false,
    "key": "m139",
    "last_name": "Beispielhoff",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Zug Fröhliche Runde"
    ],
    "email": "frieda.beispielhoff2086@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Frieda",
    "household": "",
    "included": false,
    "key": "m86",
    "last_name": "Beispielhoff",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Jägerzug Edelweiß"
    ],
    "email": "hannes.beispielhoff2072@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Hannes",
    "household": "",
    "included": false,
    "key": "m72",
    "last_name": "Beispielhoff",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Zug Ins Schwarze"
    ],
    "email": "klara.beispielhoff2162@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Klara",
    "household": "",
    "included": false,
    "key": "m162",
    "last_name": "Beispielhoff",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Tambourkorps Musterstadt"
    ],
    "email": "klara.beispielhoff2191@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Klara",
    "household": "",
    "included": false,
    "key": "m191",
    "last_name": "Beispielhoff",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Jägerzug Grünröcke"
    ],
    "email": "ludwig.beispielhoff2034@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Ludwig",
    "household": "",
    "included": false,
    "key": "m34",
    "last_name": "Beispielhoff",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Grenadierzug Treue Kameraden"
    ],
    "email": "nora.beispielhoff2023@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Nora",
    "household": "",
    "included": false,
    "key": "m23",
    "last_name": "Beispielhoff",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Zug Gut Schuss"
    ],
    "email": "oskar.beispielhoff2104@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Oskar",
    "household": "",
    "included": false,
    "key": "m104",
    "last_name": "Beispielhoff",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Jägerzug Grünröcke"
    ],
    "email": "paul.beispielhoff2037@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Paul",
    "household": "",
    "included": false,
    "key": "m37",
    "last_name": "Beispielhoff",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [],
    "email": "robert.beispielhoff2209@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Robert",
    "household": "",
    "included": false,
    "key": "m209",
    "last_name": "Beispielhoff",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Tambourkorps Musterstadt"
    ],
    "email": "sven.beispielhoff2203@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Sven",
    "household": "",
    "included": false,
    "key": "m203",
    "last_name": "Beispielhoff",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Zug Fröhliche Runde"
    ],
    "email": "yannick.beispielhoff2091@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Yannick",
    "household": "",
    "included": false,
    "key": "m91",
    "last_name": "Beispielhoff",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [],
    "email": "anke.entwurfner2219@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Anke",
    "household": "",
    "included": false,
    "key": "m219",
    "last_name": "Entwurfner",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Tambourkorps Musterstadt"
    ],
    "email": "carsten.entwurfner2184@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Carsten",
    "household": "",
    "included": false,
    "key": "m184",
    "last_name": "Entwurfner",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Jägerzug Hörnerklang"
    ],
    "email": "jakob.entwurfner2062@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Jakob",
    "household": "",
    "included": false,
    "key": "m62",
    "last_name": "Entwurfner",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Batterie Donnerhall"
    ],
    "email": "nils.entwurfner2114@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Nils",
    "household": "",
    "included": false,
    "key": "m114",
    "last_name": "Entwurfner",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Grenadierzug Eichenlaub"
    ],
    "email": "oskar.entwurfner2006@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Oskar",
    "household": "",
    "included": false,
    "key": "m6",
    "last_name": "Entwurfner",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Reiterzug Steigbügel"
    ],
    "email": "paul.entwurfner2134@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Paul",
    "household": "",
    "included": false,
    "key": "m134",
    "last_name": "Entwurfner",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Jägerzug Edelweiß"
    ],
    "email": "rita.entwurfner2082@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Rita",
    "household": "",
    "included": false,
    "key": "m82",
    "last_name": "Entwurfner",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Tambourkorps Musterstadt"
    ],
    "email": "sven.entwurfner2188@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Sven",
    "household": "",
    "included": false,
    "key": "m188",
    "last_name": "Entwurfner",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Jägerzug Waldeslust"
    ],
    "email": "ulrich.entwurfner2046@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Ulrich",
    "household": "",
    "included": false,
    "key": "m46",
    "last_name": "Entwurfner",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Reiterzug Hufeisen"
    ],
    "email": "gregor.erdachtberg2147@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Gregor",
    "household": "",
    "included": false,
    "key": "m147",
    "last_name": "Erdachtberg",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Batterie Donnerhall"
    ],
    "email": "hannes.erdachtberg2113@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Hannes",
    "household": "",
    "included": false,
    "key": "m113",
    "last_name": "Erdachtberg",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Batterie Donnerhall"
    ],
    "email": "hannes.erdachtberg2117@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Hannes",
    "household": "",
    "included": false,
    "key": "m117",
    "last_name": "Erdachtberg",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Jägerzug Grünröcke"
    ],
    "email": "mia.erdachtberg2031@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Mia",
    "household": "",
    "included": false,
    "key": "m31",
    "last_name": "Erdachtberg",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Zug Fröhliche Runde"
    ],
    "email": "felix.exemplarius2088@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Felix",
    "household": "",
    "included": false,
    "key": "m88",
    "last_name": "Exemplarius",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Jägerzug Hörnerklang"
    ],
    "email": "hanna.exemplarius2067@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Hanna",
    "household": "",
    "included": false,
    "key": "m67",
    "last_name": "Exemplarius",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Zug Zehner"
    ],
    "email": "hanna.exemplarius2164@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Hanna",
    "household": "",
    "included": false,
    "key": "m164",
    "last_name": "Exemplarius",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Grenadierzug Treue Kameraden"
    ],
    "email": "hannes.exemplarius2016@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Hannes",
    "household": "",
    "included": false,
    "key": "m16",
    "last_name": "Exemplarius",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [],
    "email": "jakob.exemplarius2208@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Jakob",
    "household": "",
    "included": false,
    "key": "m208",
    "last_name": "Exemplarius",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Reiterzug Hufeisen"
    ],
    "email": "malte.exemplarius2140@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Malte",
    "household": "",
    "included": false,
    "key": "m140",
    "last_name": "Exemplarius",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Grenadierzug Frohsinn"
    ],
    "email": "nils.exemplarius2025@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Nils",
    "household": "",
    "included": false,
    "key": "m25",
    "last_name": "Exemplarius",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Jägerzug Grünröcke"
    ],
    "email": "robert.exemplarius2035@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Robert",
    "household": "",
    "included": false,
    "key": "m35",
    "last_name": "Exemplarius",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Jägerzug Grünröcke"
    ],
    "email": "sven.exemplarius2040@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Sven",
    "household": "",
    "included": false,
    "key": "m40",
    "last_name": "Exemplarius",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Reiterzug Steigbügel"
    ],
    "email": "sven.exemplarius2133@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Sven",
    "household": "",
    "included": false,
    "key": "m133",
    "last_name": "Exemplarius",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Reiterzug Hufeisen"
    ],
    "email": "bruno.fiktiwski2146@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Bruno",
    "household": "",
    "included": false,
    "key": "m146",
    "last_name": "Fiktiwski",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Jägerzug Waldeslust"
    ],
    "email": "carsten.fiktiwski2056@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Carsten",
    "household": "",
    "included": false,
    "key": "m56",
    "last_name": "Fiktiwski",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Jägerzug Edelweiß"
    ],
    "email": "dana.fiktiwski2076@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Dana",
    "household": "",
    "included": false,
    "key": "m76",
    "last_name": "Fiktiwski",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Batterie Pulverdampf"
    ],
    "email": "felix.fiktiwski2126@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Felix",
    "household": "",
    "included": false,
    "key": "m126",
    "last_name": "Fiktiwski",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Zug Zehner"
    ],
    "email": "ingo.fiktiwski2175@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Ingo",
    "household": "",
    "included": false,
    "key": "m175",
    "last_name": "Fiktiwski",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Batterie Pulverdampf"
    ],
    "email": "jakob.fiktiwski2118@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Jakob",
    "household": "",
    "included": false,
    "key": "m118",
    "last_name": "Fiktiwski",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Tambourkorps Musterstadt"
    ],
    "email": "jakob.fiktiwski2204@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Jakob",
    "household": "",
    "included": false,
    "key": "m204",
    "last_name": "Fiktiwski",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Grenadierzug Frohsinn"
    ],
    "email": "mia.fiktiwski2024@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Mia",
    "household": "",
    "included": false,
    "key": "m24",
    "last_name": "Fiktiwski",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Reiterzug Steigbügel"
    ],
    "email": "paul.fiktiwski2130@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Paul",
    "household": "",
    "included": false,
    "key": "m130",
    "last_name": "Fiktiwski",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Tambourkorps Musterstadt"
    ],
    "email": "rita.fiktiwski2198@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Rita",
    "household": "",
    "included": false,
    "key": "m198",
    "last_name": "Fiktiwski",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Batterie Pulverdampf"
    ],
    "email": "robert.fiktiwski2124@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Robert",
    "household": "",
    "included": false,
    "key": "m124",
    "last_name": "Fiktiwski",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Jägerzug Hörnerklang"
    ],
    "email": "viktor.fiktiwski2066@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Viktor",
    "household": "",
    "included": false,
    "key": "m66",
    "last_name": "Fiktiwski",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Grenadierzug Eichenlaub"
    ],
    "email": "kasse@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Karl",
    "household": "",
    "included": false,
    "key": "m221",
    "last_name": "Kassenprüfer",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Zug Fröhliche Runde"
    ],
    "email": "albert.modellhaus2084@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Albert",
    "household": "",
    "included": false,
    "key": "m84",
    "last_name": "Modellhaus",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Zug Zehner"
    ],
    "email": "carsten.modellhaus2170@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Carsten",
    "household": "",
    "included": false,
    "key": "m170",
    "last_name": "Modellhaus",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Zug Fröhliche Runde"
    ],
    "email": "gregor.modellhaus2085@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Gregor",
    "household": "",
    "included": false,
    "key": "m85",
    "last_name": "Modellhaus",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Tambourkorps Musterstadt"
    ],
    "email": "gregor.modellhaus2190@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Gregor",
    "household": "",
    "included": false,
    "key": "m190",
    "last_name": "Modellhaus",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Reiterzug Hufeisen"
    ],
    "email": "hannes.modellhaus2142@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Hannes",
    "household": "",
    "included": false,
    "key": "m142",
    "last_name": "Modellhaus",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Zug Gut Schuss"
    ],
    "email": "ingo.modellhaus2094@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Ingo",
    "household": "",
    "included": false,
    "key": "m94",
    "last_name": "Modellhaus",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Jägerzug Grünröcke"
    ],
    "email": "nils.modellhaus2033@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Nils",
    "household": "",
    "included": false,
    "key": "m33",
    "last_name": "Modellhaus",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Tambourkorps Musterstadt"
    ],
    "email": "oskar.modellhaus2194@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Oskar",
    "household": "",
    "included": false,
    "key": "m194",
    "last_name": "Modellhaus",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [],
    "email": "robert.modellhaus2217@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Robert",
    "household": "",
    "included": false,
    "key": "m217",
    "last_name": "Modellhaus",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Tambourkorps Musterstadt"
    ],
    "email": "viktor.modellhaus2185@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Viktor",
    "household": "",
    "included": false,
    "key": "m185",
    "last_name": "Modellhaus",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Grenadierzug Frohsinn"
    ],
    "email": "britta.musterfeld2027@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Britta",
    "household": "",
    "included": false,
    "key": "m27",
    "last_name": "Musterfeld",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Zug Gut Schuss"
    ],
    "email": "britta.musterfeld2098@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Britta",
    "household": "",
    "included": false,
    "key": "m98",
    "last_name": "Musterfeld",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Zug Gut Schuss"
    ],
    "email": "carsten.musterfeld2099@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Carsten",
    "household": "",
    "included": false,
    "key": "m99",
    "last_name": "Musterfeld",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Zug Gut Schuss"
    ],
    "email": "felix.musterfeld2102@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Felix",
    "household": "",
    "included": false,
    "key": "m102",
    "last_name": "Musterfeld",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Zug Ins Schwarze"
    ],
    "email": "frieda.musterfeld2159@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Frieda",
    "household": "",
    "included": false,
    "key": "m159",
    "last_name": "Musterfeld",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Zug Fröhliche Runde"
    ],
    "email": "greta.musterfeld2090@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Greta",
    "household": "",
    "included": false,
    "key": "m90",
    "last_name": "Musterfeld",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Jägerzug Waldeslust"
    ],
    "email": "mia.musterfeld2053@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Mia",
    "household": "",
    "included": false,
    "key": "m53",
    "last_name": "Musterfeld",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Reiterzug Steigbügel"
    ],
    "email": "anke.musterkoetter2132@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Anke",
    "household": "",
    "included": false,
    "key": "m132",
    "last_name": "Musterkötter",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Zug Ins Schwarze"
    ],
    "email": "britta.musterkoetter2158@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Britta",
    "household": "",
    "included": false,
    "key": "m158",
    "last_name": "Musterkötter",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Zug Zehner"
    ],
    "email": "carsten.musterkoetter2163@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Carsten",
    "household": "",
    "included": false,
    "key": "m163",
    "last_name": "Musterkötter",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Zug Zehner"
    ],
    "email": "dana.musterkoetter2169@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Dana",
    "household": "",
    "included": false,
    "key": "m169",
    "last_name": "Musterkötter",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Reiterzug Hufeisen"
    ],
    "email": "eva.musterkoetter2145@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Eva",
    "household": "",
    "included": false,
    "key": "m145",
    "last_name": "Musterkötter",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Batterie Donnerhall"
    ],
    "email": "ida.musterkoetter2105@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Ida",
    "household": "",
    "included": false,
    "key": "m105",
    "last_name": "Musterkötter",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Jägerzug Hörnerklang"
    ],
    "email": "julia.musterkoetter2065@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Julia",
    "household": "",
    "included": false,
    "key": "m65",
    "last_name": "Musterkötter",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [],
    "email": "kurt.musterkoetter2218@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Kurt",
    "household": "",
    "included": false,
    "key": "m218",
    "last_name": "Musterkötter",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Jägerzug Waldeslust"
    ],
    "email": "malte.musterkoetter2052@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Malte",
    "household": "",
    "included": false,
    "key": "m52",
    "last_name": "Musterkötter",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Batterie Donnerhall"
    ],
    "email": "malte.musterkoetter2107@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Malte",
    "household": "",
    "included": false,
    "key": "m107",
    "last_name": "Musterkötter",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Grenadierzug Treue Kameraden"
    ],
    "email": "nils.musterkoetter2022@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Nils",
    "household": "",
    "included": false,
    "key": "m22",
    "last_name": "Musterkötter",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Reiterzug Steigbügel"
    ],
    "email": "nils.musterkoetter2135@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Nils",
    "household": "",
    "included": false,
    "key": "m135",
    "last_name": "Musterkötter",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Jägerzug Hörnerklang"
    ],
    "email": "nora.musterkoetter2071@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Nora",
    "household": "",
    "included": false,
    "key": "m71",
    "last_name": "Musterkötter",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Reiterzug Hufeisen"
    ],
    "email": "paul.musterkoetter2148@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Paul",
    "household": "",
    "included": false,
    "key": "m148",
    "last_name": "Musterkötter",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Batterie Pulverdampf"
    ],
    "email": "rita.musterkoetter2127@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Rita",
    "household": "",
    "included": false,
    "key": "m127",
    "last_name": "Musterkötter",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Jägerzug Grünröcke"
    ],
    "email": "sven.musterkoetter2042@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Sven",
    "household": "",
    "included": false,
    "key": "m42",
    "last_name": "Musterkötter",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Jägerzug Grünröcke"
    ],
    "email": "theresa.musterkoetter2038@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Theresa",
    "household": "",
    "included": false,
    "key": "m38",
    "last_name": "Musterkötter",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [],
    "email": "anke.platzhalterberg2213@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Anke",
    "household": "",
    "included": false,
    "key": "m213",
    "last_name": "Platzhalter-Berg",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Batterie Pulverdampf"
    ],
    "email": "emil.platzhalterberg2128@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Emil",
    "household": "",
    "included": false,
    "key": "m128",
    "last_name": "Platzhalter-Berg",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Zug Zehner"
    ],
    "email": "felix.platzhalterberg2174@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Felix",
    "household": "",
    "included": false,
    "key": "m174",
    "last_name": "Platzhalter-Berg",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Jägerzug Waldeslust"
    ],
    "email": "gregor.platzhalterberg2051@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Gregor",
    "household": "",
    "included": false,
    "key": "m51",
    "last_name": "Platzhalter-Berg",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Batterie Donnerhall"
    ],
    "email": "gregor.platzhalterberg2116@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Gregor",
    "household": "",
    "included": false,
    "key": "m116",
    "last_name": "Platzhalter-Berg",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Zug Zehner"
    ],
    "email": "klara.platzhalterberg2172@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Klara",
    "household": "",
    "included": false,
    "key": "m172",
    "last_name": "Platzhalter-Berg",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Jägerzug Edelweiß"
    ],
    "email": "malte.platzhalterberg2073@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Malte",
    "household": "",
    "included": false,
    "key": "m73",
    "last_name": "Platzhalter-Berg",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Tambourkorps Musterstadt"
    ],
    "email": "viktor.platzhalterberg2178@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Viktor",
    "household": "",
    "included": false,
    "key": "m178",
    "last_name": "Platzhalter-Berg",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Grenadierzug Eichenlaub"
    ],
    "email": "walter.platzhalterberg2001@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Walter",
    "household": "",
    "included": false,
    "key": "m1",
    "last_name": "Platzhalter-Berg",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Grenadierzug Treue Kameraden"
    ],
    "email": "albert.probandt2017@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Albert",
    "household": "",
    "included": false,
    "key": "m17",
    "last_name": "Probandt",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Batterie Donnerhall"
    ],
    "email": "britta.probandt2109@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Britta",
    "household": "",
    "included": false,
    "key": "m109",
    "last_name": "Probandt",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Grenadierzug Eichenlaub"
    ],
    "email": "eva.probandt2005@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Eva",
    "household": "",
    "included": false,
    "key": "m5",
    "last_name": "Probandt",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [],
    "email": "hannes.probandt2212@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Hannes",
    "household": "",
    "included": false,
    "key": "m212",
    "last_name": "Probandt",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Zug Gut Schuss"
    ],
    "email": "ida.probandt2095@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Ida",
    "household": "",
    "included": false,
    "key": "m95",
    "last_name": "Probandt",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Jägerzug Edelweiß"
    ],
    "email": "ingo.probandt2079@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Ingo",
    "household": "",
    "included": false,
    "key": "m79",
    "last_name": "Probandt",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Tambourkorps Musterstadt"
    ],
    "email": "ingo.probandt2201@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Ingo",
    "household": "",
    "included": false,
    "key": "m201",
    "last_name": "Probandt",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Jägerzug Hörnerklang"
    ],
    "email": "klara.probandt2059@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Klara",
    "household": "",
    "included": false,
    "key": "m59",
    "last_name": "Probandt",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Zug Gut Schuss"
    ],
    "email": "klara.probandt2101@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Klara",
    "household": "",
    "included": false,
    "key": "m101",
    "last_name": "Probandt",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Zug Fröhliche Runde"
    ],
    "email": "nils.probandt2092@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Nils",
    "household": "",
    "included": false,
    "key": "m92",
    "last_name": "Probandt",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Jägerzug Grünröcke"
    ],
    "email": "timo.probandt2041@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Timo",
    "household": "",
    "included": false,
    "key": "m41",
    "last_name": "Probandt",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Reiterzug Hufeisen"
    ],
    "email": "timo.probandt2138@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Timo",
    "household": "",
    "included": false,
    "key": "m138",
    "last_name": "Probandt",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Jägerzug Edelweiß"
    ],
    "email": "ulrich.probandt2080@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Ulrich",
    "household": "",
    "included": false,
    "key": "m80",
    "last_name": "Probandt",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [],
    "email": "dennis.probsterfunden2211@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Dennis",
    "household": "",
    "included": false,
    "key": "m211",
    "last_name": "Probst-Erfunden",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Tambourkorps Musterstadt"
    ],
    "email": "julia.probsterfunden2199@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Julia",
    "household": "",
    "included": false,
    "key": "m199",
    "last_name": "Probst-Erfunden",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Tambourkorps Musterstadt"
    ],
    "email": "luise.probsterfunden2179@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Luise",
    "household": "",
    "included": false,
    "key": "m179",
    "last_name": "Probst-Erfunden",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Zug Ins Schwarze"
    ],
    "email": "malte.probsterfunden2153@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Malte",
    "household": "",
    "included": false,
    "key": "m153",
    "last_name": "Probst-Erfunden",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Jägerzug Grünröcke"
    ],
    "email": "nils.probsterfunden2032@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Nils",
    "household": "",
    "included": false,
    "key": "m32",
    "last_name": "Probst-Erfunden",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Batterie Pulverdampf"
    ],
    "email": "nils.probsterfunden2123@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Nils",
    "household": "",
    "included": false,
    "key": "m123",
    "last_name": "Probst-Erfunden",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Grenadierzug Frohsinn"
    ],
    "email": "timo.probsterfunden2030@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Timo",
    "household": "",
    "included": false,
    "key": "m30",
    "last_name": "Probst-Erfunden",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Grenadierzug Eichenlaub"
    ],
    "email": "viktor.probsterfunden2010@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Viktor",
    "household": "",
    "included": false,
    "key": "m10",
    "last_name": "Probst-Erfunden",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Grenadierzug Eichenlaub"
    ],
    "email": "albert.pseudonymer2007@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Albert",
    "household": "",
    "included": false,
    "key": "m7",
    "last_name": "Pseudonymer",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [],
    "email": "albert.pseudonymer2214@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Albert",
    "household": "",
    "included": false,
    "key": "m214",
    "last_name": "Pseudonymer",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Jägerzug Grünröcke"
    ],
    "email": "dennis.pseudonymer2036@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Dennis",
    "household": "",
    "included": false,
    "key": "m36",
    "last_name": "Pseudonymer",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Grenadierzug Treue Kameraden"
    ],
    "email": "jakob.pseudonymer2012@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Jakob",
    "household": "",
    "included": false,
    "key": "m12",
    "last_name": "Pseudonymer",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Grenadierzug Treue Kameraden"
    ],
    "email": "jakob.pseudonymer2013@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Jakob",
    "household": "",
    "included": false,
    "key": "m13",
    "last_name": "Pseudonymer",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Reiterzug Hufeisen"
    ],
    "email": "kurt.pseudonymer2149@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Kurt",
    "household": "",
    "included": false,
    "key": "m149",
    "last_name": "Pseudonymer",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Zug Zehner"
    ],
    "email": "rita.pseudonymer2166@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Rita",
    "household": "",
    "included": false,
    "key": "m166",
    "last_name": "Pseudonymer",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Grenadierzug Treue Kameraden"
    ],
    "email": "viktor.pseudonymer2019@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Viktor",
    "household": "",
    "included": false,
    "key": "m19",
    "last_name": "Pseudonymer",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Zug Ins Schwarze"
    ],
    "email": "yannick.pseudonymer2152@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Yannick",
    "household": "",
    "included": false,
    "key": "m152",
    "last_name": "Pseudonymer",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Reiterzug Hufeisen"
    ],
    "email": "albert.schablonenkamp2143@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Albert",
    "household": "",
    "included": false,
    "key": "m143",
    "last_name": "Schablonenkamp",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Reiterzug Steigbügel"
    ],
    "email": "carsten.schablonenkamp2136@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Carsten",
    "household": "",
    "included": false,
    "key": "m136",
    "last_name": "Schablonenkamp",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Zug Ins Schwarze"
    ],
    "email": "frieda.schablonenkamp2151@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Frieda",
    "household": "",
    "included": false,
    "key": "m151",
    "last_name": "Schablonenkamp",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Tambourkorps Musterstadt"
    ],
    "email": "frieda.schablonenkamp2197@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Frieda",
    "household": "",
    "included": false,
    "key": "m197",
    "last_name": "Schablonenkamp",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Zug Ins Schwarze"
    ],
    "email": "gregor.schablonenkamp2156@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Gregor",
    "household": "",
    "included": false,
    "key": "m156",
    "last_name": "Schablonenkamp",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Zug Gut Schuss"
    ],
    "email": "ingo.schablonenkamp2100@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Ingo",
    "household": "",
    "included": false,
    "key": "m100",
    "last_name": "Schablonenkamp",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Grenadierzug Eichenlaub"
    ],
    "email": "jakob.schablonenkamp2004@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Jakob",
    "household": "",
    "included": false,
    "key": "m4",
    "last_name": "Schablonenkamp",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Tambourkorps Musterstadt"
    ],
    "email": "jakob.schablonenkamp2193@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Jakob",
    "household": "",
    "included": false,
    "key": "m193",
    "last_name": "Schablonenkamp",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Zug Fröhliche Runde"
    ],
    "email": "ludwig.schablonenkamp2087@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Ludwig",
    "household": "",
    "included": false,
    "key": "m87",
    "last_name": "Schablonenkamp",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Batterie Donnerhall"
    ],
    "email": "ludwig.schablonenkamp2111@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Ludwig",
    "household": "",
    "included": false,
    "key": "m111",
    "last_name": "Schablonenkamp",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Zug Gut Schuss"
    ],
    "email": "malte.schablonenkamp2097@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Malte",
    "household": "",
    "included": false,
    "key": "m97",
    "last_name": "Schablonenkamp",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Jägerzug Waldeslust"
    ],
    "email": "mia.schablonenkamp2049@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Mia",
    "household": "",
    "included": false,
    "key": "m49",
    "last_name": "Schablonenkamp",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Batterie Pulverdampf"
    ],
    "email": "nora.schablonenkamp2125@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Nora",
    "household": "",
    "included": false,
    "key": "m125",
    "last_name": "Schablonenkamp",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [],
    "email": "oskar.schablonenkamp2210@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Oskar",
    "household": "",
    "included": false,
    "key": "m210",
    "last_name": "Schablonenkamp",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Jägerzug Waldeslust"
    ],
    "email": "theresa.schablonenkamp2055@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Theresa",
    "household": "",
    "included": false,
    "key": "m55",
    "last_name": "Schablonenkamp",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Grenadierzug Eichenlaub"
    ],
    "email": "schriftfuehrer@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Sonja",
    "household": "",
    "included": false,
    "key": "m222",
    "last_name": "Schreiber",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Tambourkorps Musterstadt"
    ],
    "email": "albert.simulanski2195@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Albert",
    "household": "",
    "included": false,
    "key": "m195",
    "last_name": "Simulanski",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Zug Ins Schwarze"
    ],
    "email": "anke.simulanski2154@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Anke",
    "household": "",
    "included": false,
    "key": "m154",
    "last_name": "Simulanski",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Jägerzug Edelweiß"
    ],
    "email": "bruno.simulanski2081@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Bruno",
    "household": "",
    "included": false,
    "key": "m81",
    "last_name": "Simulanski",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Batterie Pulverdampf"
    ],
    "email": "carsten.simulanski2120@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Carsten",
    "household": "",
    "included": false,
    "key": "m120",
    "last_name": "Simulanski",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Jägerzug Edelweiß"
    ],
    "email": "emil.simulanski2074@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Emil",
    "household": "",
    "included": false,
    "key": "m74",
    "last_name": "Simulanski",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Zug Zehner"
    ],
    "email": "emil.simulanski2171@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Emil",
    "household": "",
    "included": false,
    "key": "m171",
    "last_name": "Simulanski",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [],
    "email": "emil.simulanski2207@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Emil",
    "household": "",
    "included": false,
    "key": "m207",
    "last_name": "Simulanski",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Jägerzug Hörnerklang"
    ],
    "email": "felix.simulanski2068@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Felix",
    "household": "",
    "included": false,
    "key": "m68",
    "last_name": "Simulanski",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Grenadierzug Eichenlaub"
    ],
    "email": "hanna.simulanski2002@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Hanna",
    "household": "",
    "included": false,
    "key": "m2",
    "last_name": "Simulanski",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Reiterzug Steigbügel"
    ],
    "email": "hannes.simulanski2131@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Hannes",
    "household": "",
    "included": false,
    "key": "m131",
    "last_name": "Simulanski",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Zug Ins Schwarze"
    ],
    "email": "hannes.simulanski2161@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Hannes",
    "household": "",
    "included": false,
    "key": "m161",
    "last_name": "Simulanski",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Zug Gut Schuss"
    ],
    "email": "klara.simulanski2093@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Klara",
    "household": "",
    "included": false,
    "key": "m93",
    "last_name": "Simulanski",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Jägerzug Hörnerklang"
    ],
    "email": "ludwig.simulanski2060@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Ludwig",
    "household": "",
    "included": false,
    "key": "m60",
    "last_name": "Simulanski",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Reiterzug Hufeisen"
    ],
    "email": "sven.simulanski2144@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Sven",
    "household": "",
    "included": false,
    "key": "m144",
    "last_name": "Simulanski",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Grenadierzug Frohsinn"
    ],
    "email": "viktor.simulanski2026@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Viktor",
    "household": "",
    "included": false,
    "key": "m26",
    "last_name": "Simulanski",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Jägerzug Hörnerklang"
    ],
    "email": "bruno.skizzenbach2069@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Bruno",
    "household": "",
    "included": false,
    "key": "m69",
    "last_name": "Skizzenbach",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Grenadierzug Frohsinn"
    ],
    "email": "felix.skizzenbach2028@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Felix",
    "household": "",
    "included": false,
    "key": "m28",
    "last_name": "Skizzenbach",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Jägerzug Edelweiß"
    ],
    "email": "gregor.skizzenbach2077@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Gregor",
    "household": "",
    "included": false,
    "key": "m77",
    "last_name": "Skizzenbach",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Batterie Pulverdampf"
    ],
    "email": "julia.skizzenbach2129@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Julia",
    "household": "",
    "included": false,
    "key": "m129",
    "last_name": "Skizzenbach",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Jägerzug Grünröcke"
    ],
    "email": "ludwig.skizzenbach2043@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Ludwig",
    "household": "",
    "included": false,
    "key": "m43",
    "last_name": "Skizzenbach",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [],
    "email": "timo.skizzenbach2215@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Timo",
    "household": "",
    "included": false,
    "key": "m215",
    "last_name": "Skizzenbach",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Zug Zehner"
    ],
    "email": "gregor.testermann2168@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Gregor",
    "household": "",
    "included": false,
    "key": "m168",
    "last_name": "Testermann",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Batterie Pulverdampf"
    ],
    "email": "hannes.testermann2122@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Hannes",
    "household": "",
    "included": false,
    "key": "m122",
    "last_name": "Testermann",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Tambourkorps Musterstadt"
    ],
    "email": "klara.testermann2182@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Klara",
    "household": "",
    "included": false,
    "key": "m182",
    "last_name": "Testermann",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Jägerzug Edelweiß"
    ],
    "email": "nils.testermann2083@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Nils",
    "household": "",
    "included": false,
    "key": "m83",
    "last_name": "Testermann",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Tambourkorps Musterstadt"
    ],
    "email": "nora.testermann2181@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Nora",
    "household": "",
    "included": false,
    "key": "m181",
    "last_name": "Testermann",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Jägerzug Waldeslust"
    ],
    "email": "oskar.testermann2057@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Oskar",
    "household": "",
    "included": false,
    "key": "m57",
    "last_name": "Testermann",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Reiterzug Hufeisen"
    ],
    "email": "paula.testermann2137@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Paula",
    "household": "",
    "included": false,
    "key": "m137",
    "last_name": "Testermann",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Zug Gut Schuss"
    ],
    "email": "svenja.testermann2103@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Svenja",
    "household": "",
    "included": false,
    "key": "m103",
    "last_name": "Testermann",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Zug Zehner"
    ],
    "email": "walter.testermann2165@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Walter",
    "household": "",
    "included": false,
    "key": "m165",
    "last_name": "Testermann",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Zug Ins Schwarze"
    ],
    "email": "dennis.vorlagenberg2157@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Dennis",
    "household": "",
    "included": false,
    "key": "m157",
    "last_name": "Vorlagenberg",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Reiterzug Hufeisen"
    ],
    "email": "ida.vorlagenberg2141@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Ida",
    "household": "",
    "included": false,
    "key": "m141",
    "last_name": "Vorlagenberg",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Jägerzug Edelweiß"
    ],
    "email": "klara.vorlagenberg2078@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Klara",
    "household": "",
    "included": false,
    "key": "m78",
    "last_name": "Vorlagenberg",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [],
    "email": "ludwig.vorlagenberg2206@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Ludwig",
    "household": "",
    "included": false,
    "key": "m206",
    "last_name": "Vorlagenberg",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Jägerzug Edelweiß"
    ],
    "email": "luise.vorlagenberg2075@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Luise",
    "household": "",
    "included": false,
    "key": "m75",
    "last_name": "Vorlagenberg",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Jägerzug Grünröcke"
    ],
    "email": "oskar.vorlagenberg2039@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Oskar",
    "household": "",
    "included": false,
    "key": "m39",
    "last_name": "Vorlagenberg",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Zug Ins Schwarze"
    ],
    "email": "oskar.vorlagenberg2160@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Oskar",
    "household": "",
    "included": false,
    "key": "m160",
    "last_name": "Vorlagenberg",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Zug Zehner"
    ],
    "email": "sven.vorlagenberg2167@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Sven",
    "household": "",
    "included": false,
    "key": "m167",
    "last_name": "Vorlagenberg",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Zug Ins Schwarze"
    ],
    "email": "ulrich.vorlagenberg2155@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Ulrich",
    "household": "",
    "included": false,
    "key": "m155",
    "last_name": "Vorlagenberg",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "departments": [
     "Grenadierzug Eichenlaub"
    ],
    "email": "vorstand@sv-musterstadt.test",
    "excluded": false,
    "first_name": "Vera",
    "household": "",
    "included": false,
    "key": "m220",
    "last_name": "Vorstand",
    "merged_into": "",
    "note": "",
    "opted_out": false,
    "organization": ""
   }
  ]
 },
 {
  "counts": {
   "app": 0,
   "failed": 0,
   "letter": 0,
   "mail": 212,
   "pending": 212,
   "portal": 0,
   "read": 1,
   "sent": 0,
   "unclear": 0
  },
  "items": [
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "anke.annahmer2106@sv-musterstadt.test",
    "error": "",
    "first_name": "Anke",
    "key": "r1",
    "last_name": "Annahmer",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "carsten.annahmer2192@sv-musterstadt.test",
    "error": "",
    "first_name": "Carsten",
    "key": "r2",
    "last_name": "Annahmer",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "dennis.annahmer2061@sv-musterstadt.test",
    "error": "",
    "first_name": "Dennis",
    "key": "r3",
    "last_name": "Annahmer",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "emil.annahmer2011@sv-musterstadt.test",
    "error": "",
    "first_name": "Emil",
    "key": "r4",
    "last_name": "Annahmer",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "hannes.annahmer2096@sv-musterstadt.test",
    "error": "",
    "first_name": "Hannes",
    "key": "r5",
    "last_name": "Annahmer",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "jakob.annahmer2015@sv-musterstadt.test",
    "error": "",
    "first_name": "Jakob",
    "key": "r6",
    "last_name": "Annahmer",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "kurt.annahmer2115@sv-musterstadt.test",
    "error": "",
    "first_name": "Kurt",
    "key": "r7",
    "last_name": "Annahmer",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "nils.annahmer2070@sv-musterstadt.test",
    "error": "",
    "first_name": "Nils",
    "key": "r8",
    "last_name": "Annahmer",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "theresa.annahmer2018@sv-musterstadt.test",
    "error": "",
    "first_name": "Theresa",
    "key": "r9",
    "last_name": "Annahmer",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "ulrich.annahmer2044@sv-musterstadt.test",
    "error": "",
    "first_name": "Ulrich",
    "key": "r10",
    "last_name": "Annahmer",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "ulrich.annahmer2045@sv-musterstadt.test",
    "error": "",
    "first_name": "Ulrich",
    "key": "r11",
    "last_name": "Annahmer",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "viktor.annahmer2121@sv-musterstadt.test",
    "error": "",
    "first_name": "Viktor",
    "key": "r12",
    "last_name": "Annahmer",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "viktor.annahmer2187@sv-musterstadt.test",
    "error": "",
    "first_name": "Viktor",
    "key": "r13",
    "last_name": "Annahmer",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "viktor.annahmer2202@sv-musterstadt.test",
    "error": "",
    "first_name": "Viktor",
    "key": "r14",
    "last_name": "Annahmer",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "walter.annahmer2029@sv-musterstadt.test",
    "error": "",
    "first_name": "Walter",
    "key": "r15",
    "last_name": "Annahmer",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "bruno.ausdenk2064@sv-musterstadt.test",
    "error": "",
    "first_name": "Bruno",
    "key": "r16",
    "last_name": "Ausdenk",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "carsten.ausdenk2110@sv-musterstadt.test",
    "error": "",
    "first_name": "Carsten",
    "key": "r17",
    "last_name": "Ausdenk",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "felix.ausdenk2048@sv-musterstadt.test",
    "error": "",
    "first_name": "Felix",
    "key": "r18",
    "last_name": "Ausdenk",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "greta.ausdenk2020@sv-musterstadt.test",
    "error": "",
    "first_name": "Greta",
    "key": "r19",
    "last_name": "Ausdenk",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "luise.ausdenk2108@sv-musterstadt.test",
    "error": "",
    "first_name": "Luise",
    "key": "r20",
    "last_name": "Ausdenk",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "albert.ausgedachtler2021@sv-musterstadt.test",
    "error": "",
    "first_name": "Albert",
    "key": "r21",
    "last_name": "Ausgedachtler",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "bruno.ausgedachtler2150@sv-musterstadt.test",
    "error": "",
    "first_name": "Bruno",
    "key": "r22",
    "last_name": "Ausgedachtler",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "carsten.ausgedachtler2014@sv-musterstadt.test",
    "error": "",
    "first_name": "Carsten",
    "key": "r23",
    "last_name": "Ausgedachtler",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "carsten.ausgedachtler2063@sv-musterstadt.test",
    "error": "",
    "first_name": "Carsten",
    "key": "r24",
    "last_name": "Ausgedachtler",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "dennis.ausgedachtler2119@sv-musterstadt.test",
    "error": "",
    "first_name": "Dennis",
    "key": "r25",
    "last_name": "Ausgedachtler",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "hanna.ausgedachtler2183@sv-musterstadt.test",
    "error": "",
    "first_name": "Hanna",
    "key": "r26",
    "last_name": "Ausgedachtler",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "hannes.ausgedachtler2058@sv-musterstadt.test",
    "error": "",
    "first_name": "Hannes",
    "key": "r27",
    "last_name": "Ausgedachtler",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "hannes.ausgedachtler2173@sv-musterstadt.test",
    "error": "",
    "first_name": "Hannes",
    "key": "r28",
    "last_name": "Ausgedachtler",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "ida.ausgedachtler2003@sv-musterstadt.test",
    "error": "",
    "first_name": "Ida",
    "key": "r29",
    "last_name": "Ausgedachtler",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "klara.ausgedachtler2047@sv-musterstadt.test",
    "error": "",
    "first_name": "Klara",
    "key": "r30",
    "last_name": "Ausgedachtler",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "kurt.ausgedachtler2177@sv-musterstadt.test",
    "error": "",
    "first_name": "Kurt",
    "key": "r31",
    "last_name": "Ausgedachtler",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "paula.ausgedachtler2089@sv-musterstadt.test",
    "error": "",
    "first_name": "Paula",
    "key": "r32",
    "last_name": "Ausgedachtler",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "sven.ausgedachtler2205@sv-musterstadt.test",
    "error": "",
    "first_name": "Sven",
    "key": "r33",
    "last_name": "Ausgedachtler",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "walter.ausgedachtler2009@sv-musterstadt.test",
    "error": "",
    "first_name": "Walter",
    "key": "r34",
    "last_name": "Ausgedachtler",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "bruno.beispielhoff2200@sv-musterstadt.test",
    "error": "",
    "first_name": "Bruno",
    "key": "r35",
    "last_name": "Beispielhoff",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "dennis.beispielhoff2139@sv-musterstadt.test",
    "error": "",
    "first_name": "Dennis",
    "key": "r36",
    "last_name": "Beispielhoff",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "frieda.beispielhoff2086@sv-musterstadt.test",
    "error": "",
    "first_name": "Frieda",
    "key": "r37",
    "last_name": "Beispielhoff",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "hannes.beispielhoff2072@sv-musterstadt.test",
    "error": "",
    "first_name": "Hannes",
    "key": "r38",
    "last_name": "Beispielhoff",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "klara.beispielhoff2162@sv-musterstadt.test",
    "error": "",
    "first_name": "Klara",
    "key": "r39",
    "last_name": "Beispielhoff",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "klara.beispielhoff2191@sv-musterstadt.test",
    "error": "",
    "first_name": "Klara",
    "key": "r40",
    "last_name": "Beispielhoff",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "ludwig.beispielhoff2034@sv-musterstadt.test",
    "error": "",
    "first_name": "Ludwig",
    "key": "r41",
    "last_name": "Beispielhoff",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "nora.beispielhoff2023@sv-musterstadt.test",
    "error": "",
    "first_name": "Nora",
    "key": "r42",
    "last_name": "Beispielhoff",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "oskar.beispielhoff2104@sv-musterstadt.test",
    "error": "",
    "first_name": "Oskar",
    "key": "r43",
    "last_name": "Beispielhoff",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "paul.beispielhoff2037@sv-musterstadt.test",
    "error": "",
    "first_name": "Paul",
    "key": "r44",
    "last_name": "Beispielhoff",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "robert.beispielhoff2209@sv-musterstadt.test",
    "error": "",
    "first_name": "Robert",
    "key": "r45",
    "last_name": "Beispielhoff",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "sven.beispielhoff2203@sv-musterstadt.test",
    "error": "",
    "first_name": "Sven",
    "key": "r46",
    "last_name": "Beispielhoff",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "yannick.beispielhoff2091@sv-musterstadt.test",
    "error": "",
    "first_name": "Yannick",
    "key": "r47",
    "last_name": "Beispielhoff",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "anke.entwurfner2219@sv-musterstadt.test",
    "error": "",
    "first_name": "Anke",
    "key": "r48",
    "last_name": "Entwurfner",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "carsten.entwurfner2184@sv-musterstadt.test",
    "error": "",
    "first_name": "Carsten",
    "key": "r49",
    "last_name": "Entwurfner",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "jakob.entwurfner2062@sv-musterstadt.test",
    "error": "",
    "first_name": "Jakob",
    "key": "r50",
    "last_name": "Entwurfner",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "nils.entwurfner2114@sv-musterstadt.test",
    "error": "",
    "first_name": "Nils",
    "key": "r51",
    "last_name": "Entwurfner",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "oskar.entwurfner2006@sv-musterstadt.test",
    "error": "",
    "first_name": "Oskar",
    "key": "r52",
    "last_name": "Entwurfner",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "paul.entwurfner2134@sv-musterstadt.test",
    "error": "",
    "first_name": "Paul",
    "key": "r53",
    "last_name": "Entwurfner",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "rita.entwurfner2082@sv-musterstadt.test",
    "error": "",
    "first_name": "Rita",
    "key": "r54",
    "last_name": "Entwurfner",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "sven.entwurfner2188@sv-musterstadt.test",
    "error": "",
    "first_name": "Sven",
    "key": "r55",
    "last_name": "Entwurfner",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "ulrich.entwurfner2046@sv-musterstadt.test",
    "error": "",
    "first_name": "Ulrich",
    "key": "r56",
    "last_name": "Entwurfner",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "gregor.erdachtberg2147@sv-musterstadt.test",
    "error": "",
    "first_name": "Gregor",
    "key": "r57",
    "last_name": "Erdachtberg",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "hannes.erdachtberg2113@sv-musterstadt.test",
    "error": "",
    "first_name": "Hannes",
    "key": "r58",
    "last_name": "Erdachtberg",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "hannes.erdachtberg2117@sv-musterstadt.test",
    "error": "",
    "first_name": "Hannes",
    "key": "r59",
    "last_name": "Erdachtberg",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "mia.erdachtberg2031@sv-musterstadt.test",
    "error": "",
    "first_name": "Mia",
    "key": "r60",
    "last_name": "Erdachtberg",
    "read_at": "2026-12-13T19:22:57.557934Z",
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "felix.exemplarius2088@sv-musterstadt.test",
    "error": "",
    "first_name": "Felix",
    "key": "r61",
    "last_name": "Exemplarius",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "hanna.exemplarius2067@sv-musterstadt.test",
    "error": "",
    "first_name": "Hanna",
    "key": "r62",
    "last_name": "Exemplarius",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "hanna.exemplarius2164@sv-musterstadt.test",
    "error": "",
    "first_name": "Hanna",
    "key": "r63",
    "last_name": "Exemplarius",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "hannes.exemplarius2016@sv-musterstadt.test",
    "error": "",
    "first_name": "Hannes",
    "key": "r64",
    "last_name": "Exemplarius",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "jakob.exemplarius2208@sv-musterstadt.test",
    "error": "",
    "first_name": "Jakob",
    "key": "r65",
    "last_name": "Exemplarius",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "malte.exemplarius2140@sv-musterstadt.test",
    "error": "",
    "first_name": "Malte",
    "key": "r66",
    "last_name": "Exemplarius",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "nils.exemplarius2025@sv-musterstadt.test",
    "error": "",
    "first_name": "Nils",
    "key": "r67",
    "last_name": "Exemplarius",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "robert.exemplarius2035@sv-musterstadt.test",
    "error": "",
    "first_name": "Robert",
    "key": "r68",
    "last_name": "Exemplarius",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "sven.exemplarius2040@sv-musterstadt.test",
    "error": "",
    "first_name": "Sven",
    "key": "r69",
    "last_name": "Exemplarius",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "sven.exemplarius2133@sv-musterstadt.test",
    "error": "",
    "first_name": "Sven",
    "key": "r70",
    "last_name": "Exemplarius",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "bruno.fiktiwski2146@sv-musterstadt.test",
    "error": "",
    "first_name": "Bruno",
    "key": "r71",
    "last_name": "Fiktiwski",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "carsten.fiktiwski2056@sv-musterstadt.test",
    "error": "",
    "first_name": "Carsten",
    "key": "r72",
    "last_name": "Fiktiwski",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "dana.fiktiwski2076@sv-musterstadt.test",
    "error": "",
    "first_name": "Dana",
    "key": "r73",
    "last_name": "Fiktiwski",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "felix.fiktiwski2126@sv-musterstadt.test",
    "error": "",
    "first_name": "Felix",
    "key": "r74",
    "last_name": "Fiktiwski",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "ingo.fiktiwski2175@sv-musterstadt.test",
    "error": "",
    "first_name": "Ingo",
    "key": "r75",
    "last_name": "Fiktiwski",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "jakob.fiktiwski2118@sv-musterstadt.test",
    "error": "",
    "first_name": "Jakob",
    "key": "r76",
    "last_name": "Fiktiwski",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "jakob.fiktiwski2204@sv-musterstadt.test",
    "error": "",
    "first_name": "Jakob",
    "key": "r77",
    "last_name": "Fiktiwski",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "mia.fiktiwski2024@sv-musterstadt.test",
    "error": "",
    "first_name": "Mia",
    "key": "r78",
    "last_name": "Fiktiwski",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "paul.fiktiwski2130@sv-musterstadt.test",
    "error": "",
    "first_name": "Paul",
    "key": "r79",
    "last_name": "Fiktiwski",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "rita.fiktiwski2198@sv-musterstadt.test",
    "error": "",
    "first_name": "Rita",
    "key": "r80",
    "last_name": "Fiktiwski",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "robert.fiktiwski2124@sv-musterstadt.test",
    "error": "",
    "first_name": "Robert",
    "key": "r81",
    "last_name": "Fiktiwski",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "viktor.fiktiwski2066@sv-musterstadt.test",
    "error": "",
    "first_name": "Viktor",
    "key": "r82",
    "last_name": "Fiktiwski",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "kasse@sv-musterstadt.test",
    "error": "",
    "first_name": "Karl",
    "key": "r83",
    "last_name": "Kassenprüfer",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "albert.modellhaus2084@sv-musterstadt.test",
    "error": "",
    "first_name": "Albert",
    "key": "r84",
    "last_name": "Modellhaus",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "carsten.modellhaus2170@sv-musterstadt.test",
    "error": "",
    "first_name": "Carsten",
    "key": "r85",
    "last_name": "Modellhaus",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "gregor.modellhaus2085@sv-musterstadt.test",
    "error": "",
    "first_name": "Gregor",
    "key": "r86",
    "last_name": "Modellhaus",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "gregor.modellhaus2190@sv-musterstadt.test",
    "error": "",
    "first_name": "Gregor",
    "key": "r87",
    "last_name": "Modellhaus",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "hannes.modellhaus2142@sv-musterstadt.test",
    "error": "",
    "first_name": "Hannes",
    "key": "r88",
    "last_name": "Modellhaus",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "ingo.modellhaus2094@sv-musterstadt.test",
    "error": "",
    "first_name": "Ingo",
    "key": "r89",
    "last_name": "Modellhaus",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "nils.modellhaus2033@sv-musterstadt.test",
    "error": "",
    "first_name": "Nils",
    "key": "r90",
    "last_name": "Modellhaus",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "oskar.modellhaus2194@sv-musterstadt.test",
    "error": "",
    "first_name": "Oskar",
    "key": "r91",
    "last_name": "Modellhaus",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "robert.modellhaus2217@sv-musterstadt.test",
    "error": "",
    "first_name": "Robert",
    "key": "r92",
    "last_name": "Modellhaus",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "viktor.modellhaus2185@sv-musterstadt.test",
    "error": "",
    "first_name": "Viktor",
    "key": "r93",
    "last_name": "Modellhaus",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "britta.musterfeld2027@sv-musterstadt.test",
    "error": "",
    "first_name": "Britta",
    "key": "r94",
    "last_name": "Musterfeld",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "britta.musterfeld2098@sv-musterstadt.test",
    "error": "",
    "first_name": "Britta",
    "key": "r95",
    "last_name": "Musterfeld",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "carsten.musterfeld2099@sv-musterstadt.test",
    "error": "",
    "first_name": "Carsten",
    "key": "r96",
    "last_name": "Musterfeld",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "felix.musterfeld2102@sv-musterstadt.test",
    "error": "",
    "first_name": "Felix",
    "key": "r97",
    "last_name": "Musterfeld",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "frieda.musterfeld2159@sv-musterstadt.test",
    "error": "",
    "first_name": "Frieda",
    "key": "r98",
    "last_name": "Musterfeld",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "greta.musterfeld2090@sv-musterstadt.test",
    "error": "",
    "first_name": "Greta",
    "key": "r99",
    "last_name": "Musterfeld",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "mia.musterfeld2053@sv-musterstadt.test",
    "error": "",
    "first_name": "Mia",
    "key": "r100",
    "last_name": "Musterfeld",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "anke.musterkoetter2132@sv-musterstadt.test",
    "error": "",
    "first_name": "Anke",
    "key": "r101",
    "last_name": "Musterkötter",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "britta.musterkoetter2158@sv-musterstadt.test",
    "error": "",
    "first_name": "Britta",
    "key": "r102",
    "last_name": "Musterkötter",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "carsten.musterkoetter2163@sv-musterstadt.test",
    "error": "",
    "first_name": "Carsten",
    "key": "r103",
    "last_name": "Musterkötter",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "dana.musterkoetter2169@sv-musterstadt.test",
    "error": "",
    "first_name": "Dana",
    "key": "r104",
    "last_name": "Musterkötter",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "eva.musterkoetter2145@sv-musterstadt.test",
    "error": "",
    "first_name": "Eva",
    "key": "r105",
    "last_name": "Musterkötter",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "ida.musterkoetter2105@sv-musterstadt.test",
    "error": "",
    "first_name": "Ida",
    "key": "r106",
    "last_name": "Musterkötter",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "julia.musterkoetter2065@sv-musterstadt.test",
    "error": "",
    "first_name": "Julia",
    "key": "r107",
    "last_name": "Musterkötter",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "kurt.musterkoetter2218@sv-musterstadt.test",
    "error": "",
    "first_name": "Kurt",
    "key": "r108",
    "last_name": "Musterkötter",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "malte.musterkoetter2052@sv-musterstadt.test",
    "error": "",
    "first_name": "Malte",
    "key": "r109",
    "last_name": "Musterkötter",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "malte.musterkoetter2107@sv-musterstadt.test",
    "error": "",
    "first_name": "Malte",
    "key": "r110",
    "last_name": "Musterkötter",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "nils.musterkoetter2022@sv-musterstadt.test",
    "error": "",
    "first_name": "Nils",
    "key": "r111",
    "last_name": "Musterkötter",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "nils.musterkoetter2135@sv-musterstadt.test",
    "error": "",
    "first_name": "Nils",
    "key": "r112",
    "last_name": "Musterkötter",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "nora.musterkoetter2071@sv-musterstadt.test",
    "error": "",
    "first_name": "Nora",
    "key": "r113",
    "last_name": "Musterkötter",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "paul.musterkoetter2148@sv-musterstadt.test",
    "error": "",
    "first_name": "Paul",
    "key": "r114",
    "last_name": "Musterkötter",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "rita.musterkoetter2127@sv-musterstadt.test",
    "error": "",
    "first_name": "Rita",
    "key": "r115",
    "last_name": "Musterkötter",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "sven.musterkoetter2042@sv-musterstadt.test",
    "error": "",
    "first_name": "Sven",
    "key": "r116",
    "last_name": "Musterkötter",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "theresa.musterkoetter2038@sv-musterstadt.test",
    "error": "",
    "first_name": "Theresa",
    "key": "r117",
    "last_name": "Musterkötter",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "anke.platzhalterberg2213@sv-musterstadt.test",
    "error": "",
    "first_name": "Anke",
    "key": "r118",
    "last_name": "Platzhalter-Berg",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "emil.platzhalterberg2128@sv-musterstadt.test",
    "error": "",
    "first_name": "Emil",
    "key": "r119",
    "last_name": "Platzhalter-Berg",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "felix.platzhalterberg2174@sv-musterstadt.test",
    "error": "",
    "first_name": "Felix",
    "key": "r120",
    "last_name": "Platzhalter-Berg",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "gregor.platzhalterberg2051@sv-musterstadt.test",
    "error": "",
    "first_name": "Gregor",
    "key": "r121",
    "last_name": "Platzhalter-Berg",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "gregor.platzhalterberg2116@sv-musterstadt.test",
    "error": "",
    "first_name": "Gregor",
    "key": "r122",
    "last_name": "Platzhalter-Berg",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "klara.platzhalterberg2172@sv-musterstadt.test",
    "error": "",
    "first_name": "Klara",
    "key": "r123",
    "last_name": "Platzhalter-Berg",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "malte.platzhalterberg2073@sv-musterstadt.test",
    "error": "",
    "first_name": "Malte",
    "key": "r124",
    "last_name": "Platzhalter-Berg",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "viktor.platzhalterberg2178@sv-musterstadt.test",
    "error": "",
    "first_name": "Viktor",
    "key": "r125",
    "last_name": "Platzhalter-Berg",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "walter.platzhalterberg2001@sv-musterstadt.test",
    "error": "",
    "first_name": "Walter",
    "key": "r126",
    "last_name": "Platzhalter-Berg",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "albert.probandt2017@sv-musterstadt.test",
    "error": "",
    "first_name": "Albert",
    "key": "r127",
    "last_name": "Probandt",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "britta.probandt2109@sv-musterstadt.test",
    "error": "",
    "first_name": "Britta",
    "key": "r128",
    "last_name": "Probandt",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "eva.probandt2005@sv-musterstadt.test",
    "error": "",
    "first_name": "Eva",
    "key": "r129",
    "last_name": "Probandt",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "hannes.probandt2212@sv-musterstadt.test",
    "error": "",
    "first_name": "Hannes",
    "key": "r130",
    "last_name": "Probandt",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "ida.probandt2095@sv-musterstadt.test",
    "error": "",
    "first_name": "Ida",
    "key": "r131",
    "last_name": "Probandt",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "ingo.probandt2079@sv-musterstadt.test",
    "error": "",
    "first_name": "Ingo",
    "key": "r132",
    "last_name": "Probandt",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "ingo.probandt2201@sv-musterstadt.test",
    "error": "",
    "first_name": "Ingo",
    "key": "r133",
    "last_name": "Probandt",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "klara.probandt2059@sv-musterstadt.test",
    "error": "",
    "first_name": "Klara",
    "key": "r134",
    "last_name": "Probandt",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "klara.probandt2101@sv-musterstadt.test",
    "error": "",
    "first_name": "Klara",
    "key": "r135",
    "last_name": "Probandt",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "nils.probandt2092@sv-musterstadt.test",
    "error": "",
    "first_name": "Nils",
    "key": "r136",
    "last_name": "Probandt",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "timo.probandt2041@sv-musterstadt.test",
    "error": "",
    "first_name": "Timo",
    "key": "r137",
    "last_name": "Probandt",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "timo.probandt2138@sv-musterstadt.test",
    "error": "",
    "first_name": "Timo",
    "key": "r138",
    "last_name": "Probandt",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "ulrich.probandt2080@sv-musterstadt.test",
    "error": "",
    "first_name": "Ulrich",
    "key": "r139",
    "last_name": "Probandt",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "dennis.probsterfunden2211@sv-musterstadt.test",
    "error": "",
    "first_name": "Dennis",
    "key": "r140",
    "last_name": "Probst-Erfunden",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "julia.probsterfunden2199@sv-musterstadt.test",
    "error": "",
    "first_name": "Julia",
    "key": "r141",
    "last_name": "Probst-Erfunden",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "luise.probsterfunden2179@sv-musterstadt.test",
    "error": "",
    "first_name": "Luise",
    "key": "r142",
    "last_name": "Probst-Erfunden",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "malte.probsterfunden2153@sv-musterstadt.test",
    "error": "",
    "first_name": "Malte",
    "key": "r143",
    "last_name": "Probst-Erfunden",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "nils.probsterfunden2032@sv-musterstadt.test",
    "error": "",
    "first_name": "Nils",
    "key": "r144",
    "last_name": "Probst-Erfunden",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "nils.probsterfunden2123@sv-musterstadt.test",
    "error": "",
    "first_name": "Nils",
    "key": "r145",
    "last_name": "Probst-Erfunden",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "timo.probsterfunden2030@sv-musterstadt.test",
    "error": "",
    "first_name": "Timo",
    "key": "r146",
    "last_name": "Probst-Erfunden",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "viktor.probsterfunden2010@sv-musterstadt.test",
    "error": "",
    "first_name": "Viktor",
    "key": "r147",
    "last_name": "Probst-Erfunden",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "albert.pseudonymer2007@sv-musterstadt.test",
    "error": "",
    "first_name": "Albert",
    "key": "r148",
    "last_name": "Pseudonymer",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "albert.pseudonymer2214@sv-musterstadt.test",
    "error": "",
    "first_name": "Albert",
    "key": "r149",
    "last_name": "Pseudonymer",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "dennis.pseudonymer2036@sv-musterstadt.test",
    "error": "",
    "first_name": "Dennis",
    "key": "r150",
    "last_name": "Pseudonymer",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "jakob.pseudonymer2012@sv-musterstadt.test",
    "error": "",
    "first_name": "Jakob",
    "key": "r151",
    "last_name": "Pseudonymer",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "jakob.pseudonymer2013@sv-musterstadt.test",
    "error": "",
    "first_name": "Jakob",
    "key": "r152",
    "last_name": "Pseudonymer",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "kurt.pseudonymer2149@sv-musterstadt.test",
    "error": "",
    "first_name": "Kurt",
    "key": "r153",
    "last_name": "Pseudonymer",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "rita.pseudonymer2166@sv-musterstadt.test",
    "error": "",
    "first_name": "Rita",
    "key": "r154",
    "last_name": "Pseudonymer",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "viktor.pseudonymer2019@sv-musterstadt.test",
    "error": "",
    "first_name": "Viktor",
    "key": "r155",
    "last_name": "Pseudonymer",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "yannick.pseudonymer2152@sv-musterstadt.test",
    "error": "",
    "first_name": "Yannick",
    "key": "r156",
    "last_name": "Pseudonymer",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "albert.schablonenkamp2143@sv-musterstadt.test",
    "error": "",
    "first_name": "Albert",
    "key": "r157",
    "last_name": "Schablonenkamp",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "carsten.schablonenkamp2136@sv-musterstadt.test",
    "error": "",
    "first_name": "Carsten",
    "key": "r158",
    "last_name": "Schablonenkamp",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "frieda.schablonenkamp2151@sv-musterstadt.test",
    "error": "",
    "first_name": "Frieda",
    "key": "r159",
    "last_name": "Schablonenkamp",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "frieda.schablonenkamp2197@sv-musterstadt.test",
    "error": "",
    "first_name": "Frieda",
    "key": "r160",
    "last_name": "Schablonenkamp",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "gregor.schablonenkamp2156@sv-musterstadt.test",
    "error": "",
    "first_name": "Gregor",
    "key": "r161",
    "last_name": "Schablonenkamp",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "ingo.schablonenkamp2100@sv-musterstadt.test",
    "error": "",
    "first_name": "Ingo",
    "key": "r162",
    "last_name": "Schablonenkamp",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "jakob.schablonenkamp2004@sv-musterstadt.test",
    "error": "",
    "first_name": "Jakob",
    "key": "r163",
    "last_name": "Schablonenkamp",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "jakob.schablonenkamp2193@sv-musterstadt.test",
    "error": "",
    "first_name": "Jakob",
    "key": "r164",
    "last_name": "Schablonenkamp",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "ludwig.schablonenkamp2087@sv-musterstadt.test",
    "error": "",
    "first_name": "Ludwig",
    "key": "r165",
    "last_name": "Schablonenkamp",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "ludwig.schablonenkamp2111@sv-musterstadt.test",
    "error": "",
    "first_name": "Ludwig",
    "key": "r166",
    "last_name": "Schablonenkamp",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "malte.schablonenkamp2097@sv-musterstadt.test",
    "error": "",
    "first_name": "Malte",
    "key": "r167",
    "last_name": "Schablonenkamp",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "mia.schablonenkamp2049@sv-musterstadt.test",
    "error": "",
    "first_name": "Mia",
    "key": "r168",
    "last_name": "Schablonenkamp",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "nora.schablonenkamp2125@sv-musterstadt.test",
    "error": "",
    "first_name": "Nora",
    "key": "r169",
    "last_name": "Schablonenkamp",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "oskar.schablonenkamp2210@sv-musterstadt.test",
    "error": "",
    "first_name": "Oskar",
    "key": "r170",
    "last_name": "Schablonenkamp",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "theresa.schablonenkamp2055@sv-musterstadt.test",
    "error": "",
    "first_name": "Theresa",
    "key": "r171",
    "last_name": "Schablonenkamp",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "schriftfuehrer@sv-musterstadt.test",
    "error": "",
    "first_name": "Sonja",
    "key": "r172",
    "last_name": "Schreiber",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "albert.simulanski2195@sv-musterstadt.test",
    "error": "",
    "first_name": "Albert",
    "key": "r173",
    "last_name": "Simulanski",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "anke.simulanski2154@sv-musterstadt.test",
    "error": "",
    "first_name": "Anke",
    "key": "r174",
    "last_name": "Simulanski",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "bruno.simulanski2081@sv-musterstadt.test",
    "error": "",
    "first_name": "Bruno",
    "key": "r175",
    "last_name": "Simulanski",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "carsten.simulanski2120@sv-musterstadt.test",
    "error": "",
    "first_name": "Carsten",
    "key": "r176",
    "last_name": "Simulanski",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "emil.simulanski2074@sv-musterstadt.test",
    "error": "",
    "first_name": "Emil",
    "key": "r177",
    "last_name": "Simulanski",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "emil.simulanski2171@sv-musterstadt.test",
    "error": "",
    "first_name": "Emil",
    "key": "r178",
    "last_name": "Simulanski",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "emil.simulanski2207@sv-musterstadt.test",
    "error": "",
    "first_name": "Emil",
    "key": "r179",
    "last_name": "Simulanski",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "felix.simulanski2068@sv-musterstadt.test",
    "error": "",
    "first_name": "Felix",
    "key": "r180",
    "last_name": "Simulanski",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "hanna.simulanski2002@sv-musterstadt.test",
    "error": "",
    "first_name": "Hanna",
    "key": "r181",
    "last_name": "Simulanski",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "hannes.simulanski2131@sv-musterstadt.test",
    "error": "",
    "first_name": "Hannes",
    "key": "r182",
    "last_name": "Simulanski",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "hannes.simulanski2161@sv-musterstadt.test",
    "error": "",
    "first_name": "Hannes",
    "key": "r183",
    "last_name": "Simulanski",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "klara.simulanski2093@sv-musterstadt.test",
    "error": "",
    "first_name": "Klara",
    "key": "r184",
    "last_name": "Simulanski",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "ludwig.simulanski2060@sv-musterstadt.test",
    "error": "",
    "first_name": "Ludwig",
    "key": "r185",
    "last_name": "Simulanski",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "sven.simulanski2144@sv-musterstadt.test",
    "error": "",
    "first_name": "Sven",
    "key": "r186",
    "last_name": "Simulanski",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "viktor.simulanski2026@sv-musterstadt.test",
    "error": "",
    "first_name": "Viktor",
    "key": "r187",
    "last_name": "Simulanski",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "bruno.skizzenbach2069@sv-musterstadt.test",
    "error": "",
    "first_name": "Bruno",
    "key": "r188",
    "last_name": "Skizzenbach",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "felix.skizzenbach2028@sv-musterstadt.test",
    "error": "",
    "first_name": "Felix",
    "key": "r189",
    "last_name": "Skizzenbach",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "gregor.skizzenbach2077@sv-musterstadt.test",
    "error": "",
    "first_name": "Gregor",
    "key": "r190",
    "last_name": "Skizzenbach",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "julia.skizzenbach2129@sv-musterstadt.test",
    "error": "",
    "first_name": "Julia",
    "key": "r191",
    "last_name": "Skizzenbach",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "ludwig.skizzenbach2043@sv-musterstadt.test",
    "error": "",
    "first_name": "Ludwig",
    "key": "r192",
    "last_name": "Skizzenbach",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "timo.skizzenbach2215@sv-musterstadt.test",
    "error": "",
    "first_name": "Timo",
    "key": "r193",
    "last_name": "Skizzenbach",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "gregor.testermann2168@sv-musterstadt.test",
    "error": "",
    "first_name": "Gregor",
    "key": "r194",
    "last_name": "Testermann",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "hannes.testermann2122@sv-musterstadt.test",
    "error": "",
    "first_name": "Hannes",
    "key": "r195",
    "last_name": "Testermann",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "klara.testermann2182@sv-musterstadt.test",
    "error": "",
    "first_name": "Klara",
    "key": "r196",
    "last_name": "Testermann",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "nils.testermann2083@sv-musterstadt.test",
    "error": "",
    "first_name": "Nils",
    "key": "r197",
    "last_name": "Testermann",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "nora.testermann2181@sv-musterstadt.test",
    "error": "",
    "first_name": "Nora",
    "key": "r198",
    "last_name": "Testermann",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "oskar.testermann2057@sv-musterstadt.test",
    "error": "",
    "first_name": "Oskar",
    "key": "r199",
    "last_name": "Testermann",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "paula.testermann2137@sv-musterstadt.test",
    "error": "",
    "first_name": "Paula",
    "key": "r200",
    "last_name": "Testermann",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "svenja.testermann2103@sv-musterstadt.test",
    "error": "",
    "first_name": "Svenja",
    "key": "r201",
    "last_name": "Testermann",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "walter.testermann2165@sv-musterstadt.test",
    "error": "",
    "first_name": "Walter",
    "key": "r202",
    "last_name": "Testermann",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "dennis.vorlagenberg2157@sv-musterstadt.test",
    "error": "",
    "first_name": "Dennis",
    "key": "r203",
    "last_name": "Vorlagenberg",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "ida.vorlagenberg2141@sv-musterstadt.test",
    "error": "",
    "first_name": "Ida",
    "key": "r204",
    "last_name": "Vorlagenberg",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "klara.vorlagenberg2078@sv-musterstadt.test",
    "error": "",
    "first_name": "Klara",
    "key": "r205",
    "last_name": "Vorlagenberg",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "ludwig.vorlagenberg2206@sv-musterstadt.test",
    "error": "",
    "first_name": "Ludwig",
    "key": "r206",
    "last_name": "Vorlagenberg",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "luise.vorlagenberg2075@sv-musterstadt.test",
    "error": "",
    "first_name": "Luise",
    "key": "r207",
    "last_name": "Vorlagenberg",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "oskar.vorlagenberg2039@sv-musterstadt.test",
    "error": "",
    "first_name": "Oskar",
    "key": "r208",
    "last_name": "Vorlagenberg",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "oskar.vorlagenberg2160@sv-musterstadt.test",
    "error": "",
    "first_name": "Oskar",
    "key": "r209",
    "last_name": "Vorlagenberg",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "sven.vorlagenberg2167@sv-musterstadt.test",
    "error": "",
    "first_name": "Sven",
    "key": "r210",
    "last_name": "Vorlagenberg",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "ulrich.vorlagenberg2155@sv-musterstadt.test",
    "error": "",
    "first_name": "Ulrich",
    "key": "r211",
    "last_name": "Vorlagenberg",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   },
   {
    "channel": "mail",
    "club": "SV Musterstadt",
    "email": "vorstand@sv-musterstadt.test",
    "error": "",
    "first_name": "Vera",
    "key": "r212",
    "last_name": "Vorstand",
    "read_at": null,
    "sent_at": null,
    "status": "pending",
    "status_label": "wartet"
   }
  ]
 }
]

export const liste: (CircularSummary[])[] = [
 [
  {
   "audience": "members",
   "created_at": "2026-12-13T19:22:59.569727Z",
   "created_by": "Vera Vorstand",
   "department": null,
   "event": null,
   "id": 6,
   "kind": "info",
   "kind_label": "Information",
   "sent_at": null,
   "sent_by": "",
   "status": "draft",
   "status_label": "Entwurf",
   "subject": "Sitzung des Festausschusses",
   "updated_at": "2026-12-13T19:22:59.569736Z",
   "version": 1
  },
  {
   "audience": "members",
   "created_at": "2026-12-13T19:22:59.105147Z",
   "created_by": "",
   "department": null,
   "event": null,
   "id": 5,
   "kind": "info",
   "kind_label": "Information",
   "sent_at": null,
   "sent_by": "",
   "status": "draft",
   "status_label": "Entwurf",
   "subject": "Zeltaufbau",
   "updated_at": "2026-12-13T19:22:59.105155Z",
   "version": 1
  },
  {
   "audience": "members",
   "created_at": "2026-12-13T19:22:56.533067Z",
   "created_by": "Vera Vorstand",
   "department": null,
   "event": null,
   "id": 3,
   "kind": "info",
   "kind_label": "Information",
   "sent_at": "2026-12-13T19:22:56.690336Z",
   "sent_by": "Vera Vorstand",
   "status": "sending",
   "status_label": "wird versendet",
   "subject": "Einladung zum Sommerfest",
   "updated_at": "2026-12-13T19:22:57.371004Z",
   "version": 2
  },
  {
   "audience": "members",
   "created_at": "2026-12-13T19:22:52.147824Z",
   "created_by": "Vera Vorstand",
   "department": null,
   "event": {
    "id": 5,
    "rsvp_enabled": true,
    "starts_at": "2027-05-23T10:00:00Z",
    "title": "Biwak"
   },
   "id": 2,
   "kind": "notice",
   "kind_label": "Vereinsmitteilung",
   "sent_at": null,
   "sent_by": "",
   "status": "draft",
   "status_label": "Entwurf",
   "subject": "Biwak am 23.05.2027",
   "updated_at": "2026-12-13T19:22:52.147830Z",
   "version": 1
  },
  {
   "audience": "members",
   "created_at": "2026-12-13T19:22:42.344891Z",
   "created_by": "Sonja Schreiber",
   "department": null,
   "event": null,
   "id": 1,
   "kind": "notice",
   "kind_label": "Vereinsmitteilung",
   "sent_at": null,
   "sent_by": "",
   "status": "draft",
   "status_label": "Entwurf",
   "subject": "Antreten zum Schützenfest",
   "updated_at": "2026-12-13T19:22:42.344900Z",
   "version": 1
  }
 ]
]

export const rundschreiben: (Circular)[] = [
 {
  "also_mail": false,
  "attachments": [],
  "audience": "members",
  "body": "Hallo {Vorname},\n\nwir treffen uns am Donnerstag.",
  "can_edit": true,
  "counts": null,
  "created_at": "2026-12-13T19:22:59.569727Z",
  "created_by": "Vera Vorstand",
  "department": null,
  "event": null,
  "filters": {},
  "id": 6,
  "kind": "info",
  "kind_label": "Information",
  "mailing_list": 1,
  "reply_to": "",
  "sent_at": null,
  "sent_by": "",
  "status": "draft",
  "status_label": "Entwurf",
  "subject": "Sitzung des Festausschusses",
  "updated_at": "2026-12-13T19:22:59.569736Z",
  "version": 1,
  "via_app": true
 },
 {
  "also_mail": false,
  "attachments": [],
  "audience": "members",
  "body": "Wer hilft am Freitag beim Aufbau?",
  "can_edit": true,
  "counts": null,
  "created_at": "2026-12-13T19:22:59.105147Z",
  "created_by": "",
  "department": null,
  "event": null,
  "filters": {},
  "id": 5,
  "kind": "info",
  "kind_label": "Information",
  "mailing_list": null,
  "reply_to": "vorstand@sv-musterstadt.test",
  "sent_at": null,
  "sent_by": "",
  "status": "draft",
  "status_label": "Entwurf",
  "subject": "Zeltaufbau",
  "updated_at": "2026-12-13T19:22:59.105155Z",
  "version": 1,
  "via_app": true
 },
 {
  "also_mail": false,
  "attachments": [],
  "audience": "members",
  "body": "Hallo {Vorname},\n\nbis bald!",
  "can_edit": false,
  "counts": {
   "app": 0,
   "failed": 0,
   "letter": 0,
   "mail": 212,
   "pending": 212,
   "portal": 0,
   "read": 1,
   "sent": 0,
   "unclear": 0
  },
  "created_at": "2026-12-13T19:22:56.533067Z",
  "created_by": "Vera Vorstand",
  "department": null,
  "event": null,
  "filters": {},
  "id": 3,
  "kind": "info",
  "kind_label": "Information",
  "mailing_list": null,
  "reply_to": "vorstand@sv-musterstadt.test",
  "sent_at": "2026-12-13T19:22:56.690336Z",
  "sent_by": "Vera Vorstand",
  "status": "sending",
  "status_label": "wird versendet",
  "subject": "Einladung zum Sommerfest",
  "updated_at": "2026-12-13T19:22:57.371004Z",
  "version": 2,
  "via_app": true
 },
 {
  "also_mail": false,
  "attachments": [
   {
    "id": 1,
    "name": "Antreteplan-Parade.pdf",
    "size": 1786,
    "url": "/api/orgs/2/circulars/2/attachments/1/"
   }
  ],
  "audience": "members",
  "body": "Hallo {Vorname},\n\nwir laden dich herzlich ein: **Biwak**\n\n- Wann: 23.05.2027, 12:00 bis 15:00 Uhr\n- Wo: Festwiese\n- Route: [OpenStreetMap](https://www.openstreetmap.org/directions?route=%3B51.20000%2C6.70000) · [Google Maps](https://www.google.com/maps/dir/?api=1&destination=51.20000%2C6.70000)\n\nBitte gib bis 21.05.2027 Bescheid, ob du kommst.",
  "can_edit": true,
  "counts": null,
  "created_at": "2026-12-13T19:22:52.147824Z",
  "created_by": "Vera Vorstand",
  "department": null,
  "event": {
   "id": 5,
   "rsvp_enabled": true,
   "starts_at": "2027-05-23T10:00:00Z",
   "title": "Biwak"
  },
  "filters": {},
  "id": 2,
  "kind": "notice",
  "kind_label": "Vereinsmitteilung",
  "mailing_list": null,
  "reply_to": "",
  "sent_at": null,
  "sent_by": "",
  "status": "draft",
  "status_label": "Entwurf",
  "subject": "Biwak am 23.05.2027",
  "updated_at": "2026-12-13T19:22:52.147830Z",
  "version": 1,
  "via_app": true
 }
]

export const verteiler: (MailingLists)[] = [
 {
  "items": [
   {
    "address": "festausschuss@verteiler.invalid",
    "alias_addresses": [
     "feste@verteiler.invalid"
    ],
    "aliases": [
     "feste"
    ],
    "audience": "members",
    "department": null,
    "event_rsvp": true,
    "event_video": false,
    "id": 1,
    "is_active": true,
    "kind": "info",
    "kind_label": "Information",
    "last_inbound": {
     "circular_id": 5,
     "event_id": null,
     "id": 1,
     "is_event": false,
     "reason": "",
     "received_at": "2026-12-13T19:22:59.547420Z",
     "sender": "vorstand@sv-musterstadt.test",
     "status": "draft",
     "status_label": "als Entwurf abgelegt",
     "subject": "Zeltaufbau"
    },
    "local_part": "festausschuss",
    "mode": "draft",
    "mode_label": "als Entwurf in HUBIplan ablegen",
    "name": "Festausschuss",
    "open_direct_max": 50,
    "open_senders": true,
    "pattern_id": 4,
    "recipients": 212,
    "senders": [
     3
    ],
    "version": 2
   }
  ],
  "settings": {
   "domain": "verteiler.invalid",
   "receiving": false,
   "simulation": true
  }
 }
]

export const verteiler_einzeln: (MailingList)[] = [
 {
  "address": "festausschuss@verteiler.invalid",
  "alias_addresses": [
   "feste@verteiler.invalid"
  ],
  "aliases": [
   "feste"
  ],
  "audience": "members",
  "department": null,
  "event_rsvp": true,
  "event_video": false,
  "id": 1,
  "is_active": true,
  "kind": "info",
  "kind_label": "Information",
  "last_inbound": {
   "circular_id": 5,
   "event_id": null,
   "id": 1,
   "is_event": false,
   "reason": "",
   "received_at": "2026-12-13T19:22:59.547420Z",
   "sender": "vorstand@sv-musterstadt.test",
   "status": "draft",
   "status_label": "als Entwurf abgelegt",
   "subject": "Zeltaufbau"
  },
  "local_part": "festausschuss",
  "mode": "draft",
  "mode_label": "als Entwurf in HUBIplan ablegen",
  "name": "Festausschuss",
  "open_direct_max": 50,
  "open_senders": true,
  "pattern_id": 4,
  "sender_options": [
   {
    "email": "schriftfuehrer@sv-musterstadt.test",
    "id": 3,
    "name": "Sonja Schreiber"
   },
   {
    "email": "vorstand@sv-musterstadt.test",
    "id": 1,
    "name": "Vera Vorstand"
   }
  ],
  "senders": [
   3
  ],
  "talk_available": false,
  "version": 2
 }
]

export const vorlagen: (CircularTemplate[])[] = [
 [
  {
   "body": "Liebe Schützenschwestern und Schützenbrüder,\n\nwir laden herzlich ein …",
   "id": 1,
   "kind": "info",
   "name": "Einladung Generalversammlung",
   "subject": "Einladung zur Generalversammlung"
  }
 ]
]
