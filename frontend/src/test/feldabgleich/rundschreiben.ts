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
    "id": 8592,
    "is_board": true,
    "name": "Vorstand"
   },
   {
    "id": 8593,
    "is_board": true,
    "name": "Kassierer"
   },
   {
    "id": 8594,
    "is_board": true,
    "name": "Schriftführer"
   },
   {
    "id": 8595,
    "is_board": true,
    "name": "Präsident"
   },
   {
    "id": 8596,
    "is_board": true,
    "name": "Vizepräsident"
   },
   {
    "id": 8597,
    "is_board": true,
    "name": "Oberst"
   },
   {
    "id": 8598,
    "is_board": true,
    "name": "Geschäftsführer"
   },
   {
    "id": 8599,
    "is_board": true,
    "name": "Schatzmeister"
   }
  ],
  "department": null,
  "departments": [
   {
    "id": 4756,
    "name": "Batterie Donnerhall"
   },
   {
    "id": 4743,
    "name": "Gren"
   },
   {
    "id": 4744,
    "name": "Grenadierzug Eichenlaub"
   },
   {
    "id": 4748,
    "name": "Jägerzug Grünröcke"
   },
   {
    "id": 4759,
    "name": "Reiterzug Steigbügel"
   },
   {
    "id": 4753,
    "name": "Zug Fröhliche Runde"
   },
   {
    "id": 4762,
    "name": "Zug Ins Schwarze"
   },
   {
    "id": 4757,
    "name": "Batterie Pulverdampf"
   },
   {
    "id": 4745,
    "name": "Grenadierzug Treue Kameraden"
   },
   {
    "id": 4747,
    "name": "Jäger"
   },
   {
    "id": 4749,
    "name": "Jägerzug Waldeslust"
   },
   {
    "id": 4760,
    "name": "Reiterzug Hufeisen"
   },
   {
    "id": 4754,
    "name": "Zug Gut Schuss"
   },
   {
    "id": 4763,
    "name": "Zug Zehner"
   },
   {
    "id": 4746,
    "name": "Grenadierzug Frohsinn"
   },
   {
    "id": 4750,
    "name": "Jägerzug Hörnerklang"
   },
   {
    "id": 4752,
    "name": "Lust"
   },
   {
    "id": 4755,
    "name": "Art"
   },
   {
    "id": 4751,
    "name": "Jägerzug Edelweiß"
   },
   {
    "id": 4758,
    "name": "Reiter"
   },
   {
    "id": 4761,
    "name": "Scheibe"
   },
   {
    "id": 4764,
    "name": "Tambour"
   },
   {
    "id": 4765,
    "name": "Jugendgruppe"
   }
  ],
  "honorary_titles": [
   {
    "id": 41,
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
    "id": 5,
    "name": "Festausschuss"
   }
  ],
  "max_attachment_mb": 10,
  "max_attachments": 5,
  "max_short_body": 500,
  "member_types": [
   {
    "id": 865,
    "name": "aktiv"
   },
   {
    "id": 866,
    "name": "passiv"
   },
   {
    "id": 867,
    "name": "Ehrenmitglied"
   },
   {
    "id": 868,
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
    "id": 8562,
    "name": "Kassierer"
   },
   {
    "department": "Batterie Donnerhall",
    "id": 8560,
    "name": "Leutnant"
   },
   {
    "department": "Batterie Donnerhall",
    "id": 8559,
    "name": "Oberleutnant"
   },
   {
    "department": "Batterie Donnerhall",
    "id": 8561,
    "name": "Spieß"
   },
   {
    "department": "Gren",
    "id": 8512,
    "name": "Adjutant"
   },
   {
    "department": "Gren",
    "id": 8513,
    "name": "Fahnenträger"
   },
   {
    "department": "Gren",
    "id": 8511,
    "name": "Major"
   },
   {
    "department": "Grenadierzug Eichenlaub",
    "id": 8517,
    "name": "Kassierer"
   },
   {
    "department": "Grenadierzug Eichenlaub",
    "id": 8515,
    "name": "Leutnant"
   },
   {
    "department": "Grenadierzug Eichenlaub",
    "id": 8514,
    "name": "Oberleutnant"
   },
   {
    "department": "Grenadierzug Eichenlaub",
    "id": 8516,
    "name": "Spieß"
   },
   {
    "department": "Jägerzug Grünröcke",
    "id": 8532,
    "name": "Kassierer"
   },
   {
    "department": "Jägerzug Grünröcke",
    "id": 8530,
    "name": "Leutnant"
   },
   {
    "department": "Jägerzug Grünröcke",
    "id": 8529,
    "name": "Oberleutnant"
   },
   {
    "department": "Jägerzug Grünröcke",
    "id": 8531,
    "name": "Spieß"
   },
   {
    "department": "Reiterzug Steigbügel",
    "id": 8573,
    "name": "Kassierer"
   },
   {
    "department": "Reiterzug Steigbügel",
    "id": 8571,
    "name": "Leutnant"
   },
   {
    "department": "Reiterzug Steigbügel",
    "id": 8570,
    "name": "Oberleutnant"
   },
   {
    "department": "Reiterzug Steigbügel",
    "id": 8572,
    "name": "Spieß"
   },
   {
    "department": "Zug Fröhliche Runde",
    "id": 8551,
    "name": "Kassierer"
   },
   {
    "department": "Zug Fröhliche Runde",
    "id": 8549,
    "name": "Leutnant"
   },
   {
    "department": "Zug Fröhliche Runde",
    "id": 8548,
    "name": "Oberleutnant"
   },
   {
    "department": "Zug Fröhliche Runde",
    "id": 8550,
    "name": "Spieß"
   },
   {
    "department": "Zug Ins Schwarze",
    "id": 8584,
    "name": "Kassierer"
   },
   {
    "department": "Zug Ins Schwarze",
    "id": 8582,
    "name": "Leutnant"
   },
   {
    "department": "Zug Ins Schwarze",
    "id": 8581,
    "name": "Oberleutnant"
   },
   {
    "department": "Zug Ins Schwarze",
    "id": 8583,
    "name": "Spieß"
   },
   {
    "department": "Batterie Pulverdampf",
    "id": 8566,
    "name": "Kassierer"
   },
   {
    "department": "Batterie Pulverdampf",
    "id": 8564,
    "name": "Leutnant"
   },
   {
    "department": "Batterie Pulverdampf",
    "id": 8563,
    "name": "Oberleutnant"
   },
   {
    "department": "Batterie Pulverdampf",
    "id": 8565,
    "name": "Spieß"
   },
   {
    "department": "Grenadierzug Treue Kameraden",
    "id": 8521,
    "name": "Kassierer"
   },
   {
    "department": "Grenadierzug Treue Kameraden",
    "id": 8519,
    "name": "Leutnant"
   },
   {
    "department": "Grenadierzug Treue Kameraden",
    "id": 8518,
    "name": "Oberleutnant"
   },
   {
    "department": "Grenadierzug Treue Kameraden",
    "id": 8520,
    "name": "Spieß"
   },
   {
    "department": "Jäger",
    "id": 8527,
    "name": "Adjutant"
   },
   {
    "department": "Jäger",
    "id": 8528,
    "name": "Fahnenträger"
   },
   {
    "department": "Jäger",
    "id": 8526,
    "name": "Major"
   },
   {
    "department": "Jägerzug Waldeslust",
    "id": 8536,
    "name": "Kassierer"
   },
   {
    "department": "Jägerzug Waldeslust",
    "id": 8534,
    "name": "Leutnant"
   },
   {
    "department": "Jägerzug Waldeslust",
    "id": 8533,
    "name": "Oberleutnant"
   },
   {
    "department": "Jägerzug Waldeslust",
    "id": 8535,
    "name": "Spieß"
   },
   {
    "department": "Reiterzug Hufeisen",
    "id": 8577,
    "name": "Kassierer"
   },
   {
    "department": "Reiterzug Hufeisen",
    "id": 8575,
    "name": "Leutnant"
   },
   {
    "department": "Reiterzug Hufeisen",
    "id": 8574,
    "name": "Oberleutnant"
   },
   {
    "department": "Reiterzug Hufeisen",
    "id": 8576,
    "name": "Spieß"
   },
   {
    "department": "Zug Gut Schuss",
    "id": 8555,
    "name": "Kassierer"
   },
   {
    "department": "Zug Gut Schuss",
    "id": 8553,
    "name": "Leutnant"
   },
   {
    "department": "Zug Gut Schuss",
    "id": 8552,
    "name": "Oberleutnant"
   },
   {
    "department": "Zug Gut Schuss",
    "id": 8554,
    "name": "Spieß"
   },
   {
    "department": "Zug Zehner",
    "id": 8588,
    "name": "Kassierer"
   },
   {
    "department": "Zug Zehner",
    "id": 8586,
    "name": "Leutnant"
   },
   {
    "department": "Zug Zehner",
    "id": 8585,
    "name": "Oberleutnant"
   },
   {
    "department": "Zug Zehner",
    "id": 8587,
    "name": "Spieß"
   },
   {
    "department": "Grenadierzug Frohsinn",
    "id": 8525,
    "name": "Kassierer"
   },
   {
    "department": "Grenadierzug Frohsinn",
    "id": 8523,
    "name": "Leutnant"
   },
   {
    "department": "Grenadierzug Frohsinn",
    "id": 8522,
    "name": "Oberleutnant"
   },
   {
    "department": "Grenadierzug Frohsinn",
    "id": 8524,
    "name": "Spieß"
   },
   {
    "department": "Jägerzug Hörnerklang",
    "id": 8540,
    "name": "Kassierer"
   },
   {
    "department": "Jägerzug Hörnerklang",
    "id": 8538,
    "name": "Leutnant"
   },
   {
    "department": "Jägerzug Hörnerklang",
    "id": 8537,
    "name": "Oberleutnant"
   },
   {
    "department": "Jägerzug Hörnerklang",
    "id": 8539,
    "name": "Spieß"
   },
   {
    "department": "Lust",
    "id": 8546,
    "name": "Adjutant"
   },
   {
    "department": "Lust",
    "id": 8547,
    "name": "Fahnenträger"
   },
   {
    "department": "Lust",
    "id": 8545,
    "name": "Major"
   },
   {
    "department": "Art",
    "id": 8557,
    "name": "Adjutant"
   },
   {
    "department": "Art",
    "id": 8558,
    "name": "Fahnenträger"
   },
   {
    "department": "Art",
    "id": 8556,
    "name": "Major"
   },
   {
    "department": "Jägerzug Edelweiß",
    "id": 8544,
    "name": "Kassierer"
   },
   {
    "department": "Jägerzug Edelweiß",
    "id": 8542,
    "name": "Leutnant"
   },
   {
    "department": "Jägerzug Edelweiß",
    "id": 8541,
    "name": "Oberleutnant"
   },
   {
    "department": "Jägerzug Edelweiß",
    "id": 8543,
    "name": "Spieß"
   },
   {
    "department": "Reiter",
    "id": 8568,
    "name": "Adjutant"
   },
   {
    "department": "Reiter",
    "id": 8569,
    "name": "Fahnenträger"
   },
   {
    "department": "Reiter",
    "id": 8567,
    "name": "Major"
   },
   {
    "department": "Scheibe",
    "id": 8579,
    "name": "Adjutant"
   },
   {
    "department": "Scheibe",
    "id": 8580,
    "name": "Fahnenträger"
   },
   {
    "department": "Scheibe",
    "id": 8578,
    "name": "Major"
   },
   {
    "department": "Tambour",
    "id": 8590,
    "name": "Adjutant"
   },
   {
    "department": "Tambour",
    "id": 8591,
    "name": "Fahnenträger"
   },
   {
    "department": "Tambour",
    "id": 8589,
    "name": "Major"
   }
  ]
 }
]

export const eingang: (InboundEntry[])[] = [
 [
  {
   "circular_id": 300,
   "event_id": null,
   "id": 4,
   "is_event": false,
   "reason": "",
   "received_at": "2026-12-01T21:12:29.525579Z",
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
    "key": "m20131",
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
    "key": "m20217",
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
    "key": "m20086",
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
    "key": "m20036",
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
    "key": "m20121",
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
    "key": "m20040",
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
    "key": "m20140",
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
    "key": "m20095",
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
    "key": "m20043",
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
    "key": "m20069",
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
    "key": "m20070",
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
    "key": "m20146",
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
    "key": "m20212",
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
    "key": "m20227",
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
    "key": "m20054",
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
    "key": "m20089",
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
    "key": "m20135",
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
    "key": "m20073",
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
    "key": "m20045",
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
    "key": "m20133",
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
    "key": "m20046",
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
    "key": "m20175",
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
    "key": "m20039",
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
    "key": "m20088",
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
    "key": "m20144",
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
    "key": "m20208",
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
    "key": "m20083",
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
    "key": "m20198",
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
    "key": "m20028",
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
    "key": "m20072",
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
    "key": "m20202",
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
    "key": "m20114",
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
    "key": "m20230",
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
    "key": "m20034",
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
    "key": "m20225",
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
    "key": "m20164",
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
    "key": "m20111",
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
    "key": "m20097",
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
    "key": "m20187",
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
    "key": "m20216",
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
    "key": "m20059",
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
    "key": "m20048",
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
    "key": "m20129",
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
    "key": "m20062",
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
    "key": "m20234",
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
    "key": "m20228",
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
    "key": "m20116",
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
    "key": "m20244",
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
    "key": "m20209",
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
    "key": "m20087",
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
    "key": "m20139",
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
    "key": "m20031",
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
    "key": "m20159",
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
    "key": "m20107",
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
    "key": "m20213",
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
    "key": "m20071",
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
    "key": "m20172",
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
    "key": "m20138",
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
    "key": "m20142",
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
    "key": "m20056",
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
    "key": "m20113",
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
    "key": "m20092",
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
    "key": "m20189",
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
    "key": "m20041",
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
    "key": "m20233",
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
    "key": "m20165",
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
    "key": "m20050",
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
    "key": "m20060",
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
    "key": "m20065",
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
    "key": "m20158",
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
    "key": "m20171",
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
    "key": "m20081",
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
    "key": "m20101",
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
    "key": "m20151",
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
    "key": "m20200",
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
    "key": "m20143",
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
    "key": "m20229",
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
    "key": "m20049",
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
    "key": "m20155",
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
    "key": "m20223",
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
    "key": "m20149",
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
    "key": "m20091",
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
    "key": "m20246",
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
    "key": "m20109",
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
    "key": "m20195",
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
    "key": "m20110",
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
    "key": "m20215",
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
    "key": "m20167",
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
    "key": "m20119",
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
    "key": "m20058",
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
    "key": "m20219",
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
    "key": "m20242",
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
    "key": "m20210",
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
    "key": "m20052",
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
    "key": "m20123",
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
    "key": "m20124",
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
    "key": "m20127",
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
    "key": "m20184",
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
    "key": "m20115",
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
    "key": "m20078",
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
    "key": "m20157",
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
    "key": "m20183",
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
    "key": "m20188",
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
    "key": "m20194",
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
    "key": "m20170",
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
    "key": "m20130",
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
    "key": "m20090",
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
    "key": "m20243",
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
    "key": "m20077",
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
    "key": "m20132",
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
    "key": "m20047",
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
    "key": "m20160",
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
    "key": "m20096",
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
    "key": "m20173",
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
    "key": "m20152",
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
    "key": "m20067",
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
    "key": "m20063",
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
    "key": "m20238",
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
    "key": "m20153",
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
    "key": "m20199",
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
    "key": "m20076",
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
    "key": "m20141",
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
    "key": "m20197",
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
    "key": "m20098",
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
    "key": "m20203",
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
    "key": "m20026",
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
    "key": "m20042",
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
    "key": "m20134",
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
    "key": "m20030",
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
    "key": "m20237",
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
    "key": "m20120",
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
    "key": "m20104",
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
    "key": "m20226",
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
    "key": "m20084",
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
    "key": "m20126",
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
    "key": "m20117",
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
    "key": "m20066",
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
    "key": "m20163",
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
    "key": "m20105",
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
    "key": "m20236",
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
    "key": "m20224",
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
    "key": "m20204",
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
    "key": "m20178",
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
    "key": "m20057",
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
    "key": "m20148",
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
    "key": "m20055",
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
    "key": "m20035",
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
    "key": "m20032",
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
    "key": "m20239",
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
    "key": "m20061",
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
    "key": "m20037",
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
    "key": "m20038",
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
    "key": "m20174",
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
    "key": "m20191",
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
    "key": "m20044",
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
    "key": "m20177",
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
    "key": "m20168",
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
    "key": "m20161",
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
    "key": "m20176",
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
    "key": "m20222",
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
    "key": "m20181",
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
    "key": "m20125",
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
    "key": "m20029",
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
    "key": "m20218",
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
    "key": "m20112",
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
    "key": "m20136",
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
    "key": "m20122",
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
    "key": "m20074",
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
    "key": "m20150",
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
    "key": "m20235",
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
    "key": "m20080",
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
    "key": "m20247",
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
    "key": "m20220",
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
    "key": "m20179",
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
    "key": "m20106",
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
    "key": "m20145",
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
    "key": "m20099",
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
    "key": "m20196",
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
    "key": "m20232",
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
    "key": "m20093",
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
    "key": "m20027",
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
    "key": "m20156",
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
    "key": "m20186",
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
    "key": "m20118",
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
    "key": "m20085",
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
    "key": "m20169",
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
    "key": "m20051",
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
    "key": "m20094",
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
    "key": "m20053",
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
    "key": "m20102",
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
    "key": "m20154",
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
    "key": "m20068",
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
    "key": "m20240",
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
    "key": "m20193",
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
    "key": "m20147",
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
    "key": "m20207",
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
    "key": "m20108",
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
    "key": "m20206",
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
    "key": "m20082",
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
    "key": "m20162",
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
    "key": "m20128",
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
    "key": "m20190",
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
    "key": "m20182",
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
    "key": "m20166",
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
    "key": "m20103",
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
    "key": "m20231",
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
    "key": "m20100",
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
    "key": "m20064",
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
    "key": "m20185",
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
    "key": "m20192",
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
    "key": "m20180",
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
    "key": "m20245",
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
    "key": "r17603",
    "last_name": "Annahmer",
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
    "key": "r17604",
    "last_name": "Annahmer",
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
    "key": "r17605",
    "last_name": "Annahmer",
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
    "key": "r17606",
    "last_name": "Annahmer",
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
    "key": "r17607",
    "last_name": "Annahmer",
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
    "key": "r17608",
    "last_name": "Annahmer",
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
    "key": "r17609",
    "last_name": "Annahmer",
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
    "key": "r17610",
    "last_name": "Annahmer",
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
    "key": "r17611",
    "last_name": "Annahmer",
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
    "key": "r17612",
    "last_name": "Annahmer",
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
    "key": "r17613",
    "last_name": "Annahmer",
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
    "key": "r17614",
    "last_name": "Annahmer",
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
    "key": "r17615",
    "last_name": "Annahmer",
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
    "key": "r17616",
    "last_name": "Annahmer",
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
    "key": "r17617",
    "last_name": "Annahmer",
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
    "key": "r17618",
    "last_name": "Ausdenk",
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
    "key": "r17619",
    "last_name": "Ausdenk",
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
    "key": "r17620",
    "last_name": "Ausdenk",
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
    "key": "r17621",
    "last_name": "Ausdenk",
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
    "key": "r17622",
    "last_name": "Ausdenk",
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
    "key": "r17623",
    "last_name": "Ausgedachtler",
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
    "key": "r17624",
    "last_name": "Ausgedachtler",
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
    "key": "r17625",
    "last_name": "Ausgedachtler",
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
    "key": "r17626",
    "last_name": "Ausgedachtler",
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
    "key": "r17627",
    "last_name": "Ausgedachtler",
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
    "key": "r17628",
    "last_name": "Ausgedachtler",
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
    "key": "r17629",
    "last_name": "Ausgedachtler",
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
    "key": "r17630",
    "last_name": "Ausgedachtler",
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
    "key": "r17631",
    "last_name": "Ausgedachtler",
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
    "key": "r17632",
    "last_name": "Ausgedachtler",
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
    "key": "r17633",
    "last_name": "Ausgedachtler",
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
    "key": "r17634",
    "last_name": "Ausgedachtler",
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
    "key": "r17635",
    "last_name": "Ausgedachtler",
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
    "key": "r17636",
    "last_name": "Ausgedachtler",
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
    "key": "r17637",
    "last_name": "Beispielhoff",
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
    "key": "r17638",
    "last_name": "Beispielhoff",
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
    "key": "r17639",
    "last_name": "Beispielhoff",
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
    "key": "r17640",
    "last_name": "Beispielhoff",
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
    "key": "r17641",
    "last_name": "Beispielhoff",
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
    "key": "r17642",
    "last_name": "Beispielhoff",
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
    "key": "r17643",
    "last_name": "Beispielhoff",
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
    "key": "r17644",
    "last_name": "Beispielhoff",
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
    "key": "r17645",
    "last_name": "Beispielhoff",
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
    "key": "r17646",
    "last_name": "Beispielhoff",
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
    "key": "r17647",
    "last_name": "Beispielhoff",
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
    "key": "r17648",
    "last_name": "Beispielhoff",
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
    "key": "r17649",
    "last_name": "Beispielhoff",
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
    "key": "r17650",
    "last_name": "Entwurfner",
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
    "key": "r17651",
    "last_name": "Entwurfner",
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
    "key": "r17652",
    "last_name": "Entwurfner",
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
    "key": "r17653",
    "last_name": "Entwurfner",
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
    "key": "r17654",
    "last_name": "Entwurfner",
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
    "key": "r17655",
    "last_name": "Entwurfner",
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
    "key": "r17656",
    "last_name": "Entwurfner",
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
    "key": "r17657",
    "last_name": "Entwurfner",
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
    "key": "r17658",
    "last_name": "Entwurfner",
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
    "key": "r17659",
    "last_name": "Erdachtberg",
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
    "key": "r17660",
    "last_name": "Erdachtberg",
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
    "key": "r17661",
    "last_name": "Erdachtberg",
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
    "key": "r17662",
    "last_name": "Erdachtberg",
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
    "key": "r17663",
    "last_name": "Exemplarius",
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
    "key": "r17664",
    "last_name": "Exemplarius",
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
    "key": "r17665",
    "last_name": "Exemplarius",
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
    "key": "r17666",
    "last_name": "Exemplarius",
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
    "key": "r17667",
    "last_name": "Exemplarius",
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
    "key": "r17668",
    "last_name": "Exemplarius",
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
    "key": "r17669",
    "last_name": "Exemplarius",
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
    "key": "r17670",
    "last_name": "Exemplarius",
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
    "key": "r17671",
    "last_name": "Exemplarius",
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
    "key": "r17672",
    "last_name": "Exemplarius",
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
    "key": "r17673",
    "last_name": "Fiktiwski",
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
    "key": "r17674",
    "last_name": "Fiktiwski",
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
    "key": "r17675",
    "last_name": "Fiktiwski",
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
    "key": "r17676",
    "last_name": "Fiktiwski",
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
    "key": "r17677",
    "last_name": "Fiktiwski",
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
    "key": "r17678",
    "last_name": "Fiktiwski",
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
    "key": "r17679",
    "last_name": "Fiktiwski",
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
    "key": "r17680",
    "last_name": "Fiktiwski",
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
    "key": "r17681",
    "last_name": "Fiktiwski",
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
    "key": "r17682",
    "last_name": "Fiktiwski",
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
    "key": "r17683",
    "last_name": "Fiktiwski",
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
    "key": "r17684",
    "last_name": "Fiktiwski",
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
    "key": "r17685",
    "last_name": "Kassenprüfer",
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
    "key": "r17686",
    "last_name": "Modellhaus",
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
    "key": "r17687",
    "last_name": "Modellhaus",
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
    "key": "r17688",
    "last_name": "Modellhaus",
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
    "key": "r17689",
    "last_name": "Modellhaus",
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
    "key": "r17690",
    "last_name": "Modellhaus",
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
    "key": "r17691",
    "last_name": "Modellhaus",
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
    "key": "r17692",
    "last_name": "Modellhaus",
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
    "key": "r17693",
    "last_name": "Modellhaus",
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
    "key": "r17694",
    "last_name": "Modellhaus",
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
    "key": "r17695",
    "last_name": "Modellhaus",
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
    "key": "r17696",
    "last_name": "Musterfeld",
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
    "key": "r17697",
    "last_name": "Musterfeld",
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
    "key": "r17698",
    "last_name": "Musterfeld",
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
    "key": "r17699",
    "last_name": "Musterfeld",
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
    "key": "r17700",
    "last_name": "Musterfeld",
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
    "key": "r17701",
    "last_name": "Musterfeld",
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
    "key": "r17702",
    "last_name": "Musterfeld",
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
    "key": "r17703",
    "last_name": "Musterkötter",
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
    "key": "r17704",
    "last_name": "Musterkötter",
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
    "key": "r17705",
    "last_name": "Musterkötter",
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
    "key": "r17706",
    "last_name": "Musterkötter",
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
    "key": "r17707",
    "last_name": "Musterkötter",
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
    "key": "r17708",
    "last_name": "Musterkötter",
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
    "key": "r17709",
    "last_name": "Musterkötter",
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
    "key": "r17710",
    "last_name": "Musterkötter",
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
    "key": "r17711",
    "last_name": "Musterkötter",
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
    "key": "r17712",
    "last_name": "Musterkötter",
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
    "key": "r17713",
    "last_name": "Musterkötter",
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
    "key": "r17714",
    "last_name": "Musterkötter",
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
    "key": "r17715",
    "last_name": "Musterkötter",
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
    "key": "r17716",
    "last_name": "Musterkötter",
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
    "key": "r17717",
    "last_name": "Musterkötter",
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
    "key": "r17718",
    "last_name": "Musterkötter",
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
    "key": "r17719",
    "last_name": "Musterkötter",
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
    "key": "r17720",
    "last_name": "Platzhalter-Berg",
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
    "key": "r17721",
    "last_name": "Platzhalter-Berg",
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
    "key": "r17722",
    "last_name": "Platzhalter-Berg",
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
    "key": "r17723",
    "last_name": "Platzhalter-Berg",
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
    "key": "r17724",
    "last_name": "Platzhalter-Berg",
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
    "key": "r17725",
    "last_name": "Platzhalter-Berg",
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
    "key": "r17726",
    "last_name": "Platzhalter-Berg",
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
    "key": "r17727",
    "last_name": "Platzhalter-Berg",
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
    "key": "r17728",
    "last_name": "Platzhalter-Berg",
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
    "key": "r17729",
    "last_name": "Probandt",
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
    "key": "r17730",
    "last_name": "Probandt",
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
    "key": "r17731",
    "last_name": "Probandt",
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
    "key": "r17732",
    "last_name": "Probandt",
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
    "key": "r17733",
    "last_name": "Probandt",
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
    "key": "r17734",
    "last_name": "Probandt",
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
    "key": "r17735",
    "last_name": "Probandt",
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
    "key": "r17736",
    "last_name": "Probandt",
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
    "key": "r17737",
    "last_name": "Probandt",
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
    "key": "r17738",
    "last_name": "Probandt",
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
    "key": "r17739",
    "last_name": "Probandt",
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
    "key": "r17740",
    "last_name": "Probandt",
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
    "key": "r17741",
    "last_name": "Probandt",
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
    "key": "r17742",
    "last_name": "Probst-Erfunden",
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
    "key": "r17743",
    "last_name": "Probst-Erfunden",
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
    "key": "r17744",
    "last_name": "Probst-Erfunden",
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
    "key": "r17745",
    "last_name": "Probst-Erfunden",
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
    "key": "r17746",
    "last_name": "Probst-Erfunden",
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
    "key": "r17747",
    "last_name": "Probst-Erfunden",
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
    "key": "r17748",
    "last_name": "Probst-Erfunden",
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
    "key": "r17749",
    "last_name": "Probst-Erfunden",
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
    "key": "r17750",
    "last_name": "Pseudonymer",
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
    "key": "r17751",
    "last_name": "Pseudonymer",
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
    "key": "r17752",
    "last_name": "Pseudonymer",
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
    "key": "r17753",
    "last_name": "Pseudonymer",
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
    "key": "r17754",
    "last_name": "Pseudonymer",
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
    "key": "r17755",
    "last_name": "Pseudonymer",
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
    "key": "r17756",
    "last_name": "Pseudonymer",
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
    "key": "r17757",
    "last_name": "Pseudonymer",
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
    "key": "r17758",
    "last_name": "Pseudonymer",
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
    "key": "r17759",
    "last_name": "Schablonenkamp",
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
    "key": "r17760",
    "last_name": "Schablonenkamp",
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
    "key": "r17761",
    "last_name": "Schablonenkamp",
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
    "key": "r17762",
    "last_name": "Schablonenkamp",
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
    "key": "r17763",
    "last_name": "Schablonenkamp",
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
    "key": "r17764",
    "last_name": "Schablonenkamp",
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
    "key": "r17765",
    "last_name": "Schablonenkamp",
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
    "key": "r17766",
    "last_name": "Schablonenkamp",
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
    "key": "r17767",
    "last_name": "Schablonenkamp",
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
    "key": "r17768",
    "last_name": "Schablonenkamp",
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
    "key": "r17769",
    "last_name": "Schablonenkamp",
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
    "key": "r17770",
    "last_name": "Schablonenkamp",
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
    "key": "r17771",
    "last_name": "Schablonenkamp",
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
    "key": "r17772",
    "last_name": "Schablonenkamp",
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
    "key": "r17773",
    "last_name": "Schablonenkamp",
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
    "key": "r17774",
    "last_name": "Schreiber",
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
    "key": "r17775",
    "last_name": "Simulanski",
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
    "key": "r17776",
    "last_name": "Simulanski",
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
    "key": "r17777",
    "last_name": "Simulanski",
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
    "key": "r17778",
    "last_name": "Simulanski",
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
    "key": "r17779",
    "last_name": "Simulanski",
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
    "key": "r17780",
    "last_name": "Simulanski",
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
    "key": "r17781",
    "last_name": "Simulanski",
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
    "key": "r17782",
    "last_name": "Simulanski",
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
    "key": "r17783",
    "last_name": "Simulanski",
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
    "key": "r17784",
    "last_name": "Simulanski",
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
    "key": "r17785",
    "last_name": "Simulanski",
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
    "key": "r17786",
    "last_name": "Simulanski",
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
    "key": "r17787",
    "last_name": "Simulanski",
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
    "key": "r17788",
    "last_name": "Simulanski",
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
    "key": "r17789",
    "last_name": "Simulanski",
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
    "key": "r17790",
    "last_name": "Skizzenbach",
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
    "key": "r17791",
    "last_name": "Skizzenbach",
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
    "key": "r17792",
    "last_name": "Skizzenbach",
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
    "key": "r17793",
    "last_name": "Skizzenbach",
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
    "key": "r17794",
    "last_name": "Skizzenbach",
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
    "key": "r17795",
    "last_name": "Skizzenbach",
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
    "key": "r17796",
    "last_name": "Testermann",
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
    "key": "r17797",
    "last_name": "Testermann",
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
    "key": "r17798",
    "last_name": "Testermann",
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
    "key": "r17799",
    "last_name": "Testermann",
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
    "key": "r17800",
    "last_name": "Testermann",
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
    "key": "r17801",
    "last_name": "Testermann",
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
    "key": "r17802",
    "last_name": "Testermann",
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
    "key": "r17803",
    "last_name": "Testermann",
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
    "key": "r17804",
    "last_name": "Testermann",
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
    "key": "r17805",
    "last_name": "Vorlagenberg",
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
    "key": "r17806",
    "last_name": "Vorlagenberg",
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
    "key": "r17807",
    "last_name": "Vorlagenberg",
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
    "key": "r17808",
    "last_name": "Vorlagenberg",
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
    "key": "r17809",
    "last_name": "Vorlagenberg",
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
    "key": "r17810",
    "last_name": "Vorlagenberg",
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
    "key": "r17811",
    "last_name": "Vorlagenberg",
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
    "key": "r17812",
    "last_name": "Vorlagenberg",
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
    "key": "r17813",
    "last_name": "Vorlagenberg",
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
    "key": "r17814",
    "last_name": "Vorstand",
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
   "created_at": "2026-12-01T21:12:29.547918Z",
   "created_by": "Vera Vorstand",
   "department": null,
   "event": null,
   "id": 301,
   "kind": "info",
   "kind_label": "Information",
   "sent_at": null,
   "sent_by": "",
   "status": "draft",
   "status_label": "Entwurf",
   "subject": "Sitzung des Festausschusses",
   "updated_at": "2026-12-01T21:12:29.547927Z",
   "version": 1
  },
  {
   "audience": "members",
   "created_at": "2026-12-01T21:12:29.353726Z",
   "created_by": "",
   "department": null,
   "event": null,
   "id": 300,
   "kind": "info",
   "kind_label": "Information",
   "sent_at": null,
   "sent_by": "",
   "status": "draft",
   "status_label": "Entwurf",
   "subject": "Zeltaufbau",
   "updated_at": "2026-12-01T21:12:29.353734Z",
   "version": 1
  },
  {
   "audience": "members",
   "created_at": "2026-12-01T21:12:26.977795Z",
   "created_by": "Vera Vorstand",
   "department": null,
   "event": null,
   "id": 298,
   "kind": "info",
   "kind_label": "Information",
   "sent_at": "2026-12-01T21:12:27.174520Z",
   "sent_by": "Vera Vorstand",
   "status": "sending",
   "status_label": "wird versendet",
   "subject": "Einladung zum Sommerfest",
   "updated_at": "2026-12-01T21:12:28.098111Z",
   "version": 2
  },
  {
   "audience": "members",
   "created_at": "2026-12-01T21:12:22.790008Z",
   "created_by": "Vera Vorstand",
   "department": null,
   "event": {
    "id": 2127,
    "rsvp_enabled": true,
    "starts_at": "2027-05-23T10:00:00Z",
    "title": "Biwak"
   },
   "id": 297,
   "kind": "notice",
   "kind_label": "Vereinsmitteilung",
   "sent_at": null,
   "sent_by": "",
   "status": "draft",
   "status_label": "Entwurf",
   "subject": "Biwak am 23.05.2027",
   "updated_at": "2026-12-01T21:12:22.790016Z",
   "version": 1
  },
  {
   "audience": "members",
   "created_at": "2026-12-01T21:12:18.812380Z",
   "created_by": "Sonja Schreiber",
   "department": null,
   "event": null,
   "id": 296,
   "kind": "notice",
   "kind_label": "Vereinsmitteilung",
   "sent_at": null,
   "sent_by": "",
   "status": "draft",
   "status_label": "Entwurf",
   "subject": "Antreten zum Schützenfest",
   "updated_at": "2026-12-01T21:12:18.812387Z",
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
  "created_at": "2026-12-01T21:12:29.547918Z",
  "created_by": "Vera Vorstand",
  "department": null,
  "event": null,
  "filters": {},
  "id": 301,
  "kind": "info",
  "kind_label": "Information",
  "mailing_list": 5,
  "reply_to": "",
  "sent_at": null,
  "sent_by": "",
  "status": "draft",
  "status_label": "Entwurf",
  "subject": "Sitzung des Festausschusses",
  "updated_at": "2026-12-01T21:12:29.547927Z",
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
  "created_at": "2026-12-01T21:12:29.353726Z",
  "created_by": "",
  "department": null,
  "event": null,
  "filters": {},
  "id": 300,
  "kind": "info",
  "kind_label": "Information",
  "mailing_list": null,
  "reply_to": "vorstand@sv-musterstadt.test",
  "sent_at": null,
  "sent_by": "",
  "status": "draft",
  "status_label": "Entwurf",
  "subject": "Zeltaufbau",
  "updated_at": "2026-12-01T21:12:29.353734Z",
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
   "sent": 0,
   "unclear": 0
  },
  "created_at": "2026-12-01T21:12:26.977795Z",
  "created_by": "Vera Vorstand",
  "department": null,
  "event": null,
  "filters": {},
  "id": 298,
  "kind": "info",
  "kind_label": "Information",
  "mailing_list": null,
  "reply_to": "vorstand@sv-musterstadt.test",
  "sent_at": "2026-12-01T21:12:27.174520Z",
  "sent_by": "Vera Vorstand",
  "status": "sending",
  "status_label": "wird versendet",
  "subject": "Einladung zum Sommerfest",
  "updated_at": "2026-12-01T21:12:28.098111Z",
  "version": 2,
  "via_app": true
 },
 {
  "also_mail": false,
  "attachments": [
   {
    "id": 84,
    "name": "Antreteplan-Parade.pdf",
    "size": 1786,
    "url": "/api/orgs/4742/circulars/297/attachments/84/"
   }
  ],
  "audience": "members",
  "body": "Hallo {Vorname},\n\nwir laden dich herzlich ein: **Biwak**\n\n- Wann: 23.05.2027, 12:00 bis 15:00 Uhr\n- Wo: Festwiese\n- Route: [OpenStreetMap](https://www.openstreetmap.org/directions?route=%3B51.20000%2C6.70000) · [Google Maps](https://www.google.com/maps/dir/?api=1&destination=51.20000%2C6.70000)\n\nBitte gib bis 21.05.2027 Bescheid, ob du kommst.",
  "can_edit": true,
  "counts": null,
  "created_at": "2026-12-01T21:12:22.790008Z",
  "created_by": "Vera Vorstand",
  "department": null,
  "event": {
   "id": 2127,
   "rsvp_enabled": true,
   "starts_at": "2027-05-23T10:00:00Z",
   "title": "Biwak"
  },
  "filters": {},
  "id": 297,
  "kind": "notice",
  "kind_label": "Vereinsmitteilung",
  "mailing_list": null,
  "reply_to": "",
  "sent_at": null,
  "sent_by": "",
  "status": "draft",
  "status_label": "Entwurf",
  "subject": "Biwak am 23.05.2027",
  "updated_at": "2026-12-01T21:12:22.790016Z",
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
    "id": 5,
    "is_active": true,
    "kind": "info",
    "kind_label": "Information",
    "last_inbound": {
     "circular_id": 300,
     "event_id": null,
     "id": 4,
     "is_event": false,
     "reason": "",
     "received_at": "2026-12-01T21:12:29.525579Z",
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
    "pattern_id": 299,
    "recipients": 212,
    "senders": [
     1394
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
  "id": 5,
  "is_active": true,
  "kind": "info",
  "kind_label": "Information",
  "last_inbound": {
   "circular_id": 300,
   "event_id": null,
   "id": 4,
   "is_event": false,
   "reason": "",
   "received_at": "2026-12-01T21:12:29.525579Z",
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
  "pattern_id": 299,
  "sender_options": [
   {
    "email": "schriftfuehrer@sv-musterstadt.test",
    "id": 1394,
    "name": "Sonja Schreiber"
   },
   {
    "email": "vorstand@sv-musterstadt.test",
    "id": 1392,
    "name": "Vera Vorstand"
   }
  ],
  "senders": [
   1394
  ],
  "talk_available": false,
  "version": 2
 }
]

export const vorlagen: (CircularTemplate[])[] = [
 [
  {
   "body": "Liebe Schützenschwestern und Schützenbrüder,\n\nwir laden herzlich ein …",
   "id": 88,
   "kind": "info",
   "name": "Einladung Generalversammlung",
   "subject": "Einladung zur Generalversammlung"
  }
 ]
]
