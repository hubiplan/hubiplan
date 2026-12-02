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
    "id": 12885,
    "is_board": true,
    "name": "Vorstand"
   },
   {
    "id": 12886,
    "is_board": true,
    "name": "Kassierer"
   },
   {
    "id": 12887,
    "is_board": true,
    "name": "Schriftführer"
   },
   {
    "id": 12888,
    "is_board": true,
    "name": "Präsident"
   },
   {
    "id": 12889,
    "is_board": true,
    "name": "Vizepräsident"
   },
   {
    "id": 12890,
    "is_board": true,
    "name": "Oberst"
   },
   {
    "id": 12891,
    "is_board": true,
    "name": "Geschäftsführer"
   },
   {
    "id": 12892,
    "is_board": true,
    "name": "Schatzmeister"
   }
  ],
  "department": null,
  "departments": [
   {
    "id": 4215,
    "name": "Batterie Donnerhall"
   },
   {
    "id": 4202,
    "name": "Gren"
   },
   {
    "id": 4203,
    "name": "Grenadierzug Eichenlaub"
   },
   {
    "id": 4207,
    "name": "Jägerzug Grünröcke"
   },
   {
    "id": 4218,
    "name": "Reiterzug Steigbügel"
   },
   {
    "id": 4212,
    "name": "Zug Fröhliche Runde"
   },
   {
    "id": 4221,
    "name": "Zug Ins Schwarze"
   },
   {
    "id": 4216,
    "name": "Batterie Pulverdampf"
   },
   {
    "id": 4204,
    "name": "Grenadierzug Treue Kameraden"
   },
   {
    "id": 4206,
    "name": "Jäger"
   },
   {
    "id": 4208,
    "name": "Jägerzug Waldeslust"
   },
   {
    "id": 4219,
    "name": "Reiterzug Hufeisen"
   },
   {
    "id": 4213,
    "name": "Zug Gut Schuss"
   },
   {
    "id": 4222,
    "name": "Zug Zehner"
   },
   {
    "id": 4205,
    "name": "Grenadierzug Frohsinn"
   },
   {
    "id": 4209,
    "name": "Jägerzug Hörnerklang"
   },
   {
    "id": 4211,
    "name": "Lust"
   },
   {
    "id": 4214,
    "name": "Art"
   },
   {
    "id": 4210,
    "name": "Jägerzug Edelweiß"
   },
   {
    "id": 4217,
    "name": "Reiter"
   },
   {
    "id": 4220,
    "name": "Scheibe"
   },
   {
    "id": 4223,
    "name": "Tambour"
   },
   {
    "id": 4224,
    "name": "Jugendgruppe"
   }
  ],
  "honorary_titles": [
   {
    "id": 6,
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
    "id": 3,
    "name": "Festausschuss"
   }
  ],
  "max_attachment_mb": 10,
  "max_attachments": 5,
  "max_short_body": 500,
  "member_types": [
   {
    "id": 663,
    "name": "aktiv"
   },
   {
    "id": 664,
    "name": "passiv"
   },
   {
    "id": 665,
    "name": "Ehrenmitglied"
   },
   {
    "id": 666,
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
    "id": 12855,
    "name": "Kassierer"
   },
   {
    "department": "Batterie Donnerhall",
    "id": 12853,
    "name": "Leutnant"
   },
   {
    "department": "Batterie Donnerhall",
    "id": 12852,
    "name": "Oberleutnant"
   },
   {
    "department": "Batterie Donnerhall",
    "id": 12854,
    "name": "Spieß"
   },
   {
    "department": "Gren",
    "id": 12805,
    "name": "Adjutant"
   },
   {
    "department": "Gren",
    "id": 12806,
    "name": "Fahnenträger"
   },
   {
    "department": "Gren",
    "id": 12804,
    "name": "Major"
   },
   {
    "department": "Grenadierzug Eichenlaub",
    "id": 12810,
    "name": "Kassierer"
   },
   {
    "department": "Grenadierzug Eichenlaub",
    "id": 12808,
    "name": "Leutnant"
   },
   {
    "department": "Grenadierzug Eichenlaub",
    "id": 12807,
    "name": "Oberleutnant"
   },
   {
    "department": "Grenadierzug Eichenlaub",
    "id": 12809,
    "name": "Spieß"
   },
   {
    "department": "Jägerzug Grünröcke",
    "id": 12825,
    "name": "Kassierer"
   },
   {
    "department": "Jägerzug Grünröcke",
    "id": 12823,
    "name": "Leutnant"
   },
   {
    "department": "Jägerzug Grünröcke",
    "id": 12822,
    "name": "Oberleutnant"
   },
   {
    "department": "Jägerzug Grünröcke",
    "id": 12824,
    "name": "Spieß"
   },
   {
    "department": "Reiterzug Steigbügel",
    "id": 12866,
    "name": "Kassierer"
   },
   {
    "department": "Reiterzug Steigbügel",
    "id": 12864,
    "name": "Leutnant"
   },
   {
    "department": "Reiterzug Steigbügel",
    "id": 12863,
    "name": "Oberleutnant"
   },
   {
    "department": "Reiterzug Steigbügel",
    "id": 12865,
    "name": "Spieß"
   },
   {
    "department": "Zug Fröhliche Runde",
    "id": 12844,
    "name": "Kassierer"
   },
   {
    "department": "Zug Fröhliche Runde",
    "id": 12842,
    "name": "Leutnant"
   },
   {
    "department": "Zug Fröhliche Runde",
    "id": 12841,
    "name": "Oberleutnant"
   },
   {
    "department": "Zug Fröhliche Runde",
    "id": 12843,
    "name": "Spieß"
   },
   {
    "department": "Zug Ins Schwarze",
    "id": 12877,
    "name": "Kassierer"
   },
   {
    "department": "Zug Ins Schwarze",
    "id": 12875,
    "name": "Leutnant"
   },
   {
    "department": "Zug Ins Schwarze",
    "id": 12874,
    "name": "Oberleutnant"
   },
   {
    "department": "Zug Ins Schwarze",
    "id": 12876,
    "name": "Spieß"
   },
   {
    "department": "Batterie Pulverdampf",
    "id": 12859,
    "name": "Kassierer"
   },
   {
    "department": "Batterie Pulverdampf",
    "id": 12857,
    "name": "Leutnant"
   },
   {
    "department": "Batterie Pulverdampf",
    "id": 12856,
    "name": "Oberleutnant"
   },
   {
    "department": "Batterie Pulverdampf",
    "id": 12858,
    "name": "Spieß"
   },
   {
    "department": "Grenadierzug Treue Kameraden",
    "id": 12814,
    "name": "Kassierer"
   },
   {
    "department": "Grenadierzug Treue Kameraden",
    "id": 12812,
    "name": "Leutnant"
   },
   {
    "department": "Grenadierzug Treue Kameraden",
    "id": 12811,
    "name": "Oberleutnant"
   },
   {
    "department": "Grenadierzug Treue Kameraden",
    "id": 12813,
    "name": "Spieß"
   },
   {
    "department": "Jäger",
    "id": 12820,
    "name": "Adjutant"
   },
   {
    "department": "Jäger",
    "id": 12821,
    "name": "Fahnenträger"
   },
   {
    "department": "Jäger",
    "id": 12819,
    "name": "Major"
   },
   {
    "department": "Jägerzug Waldeslust",
    "id": 12829,
    "name": "Kassierer"
   },
   {
    "department": "Jägerzug Waldeslust",
    "id": 12827,
    "name": "Leutnant"
   },
   {
    "department": "Jägerzug Waldeslust",
    "id": 12826,
    "name": "Oberleutnant"
   },
   {
    "department": "Jägerzug Waldeslust",
    "id": 12828,
    "name": "Spieß"
   },
   {
    "department": "Reiterzug Hufeisen",
    "id": 12870,
    "name": "Kassierer"
   },
   {
    "department": "Reiterzug Hufeisen",
    "id": 12868,
    "name": "Leutnant"
   },
   {
    "department": "Reiterzug Hufeisen",
    "id": 12867,
    "name": "Oberleutnant"
   },
   {
    "department": "Reiterzug Hufeisen",
    "id": 12869,
    "name": "Spieß"
   },
   {
    "department": "Zug Gut Schuss",
    "id": 12848,
    "name": "Kassierer"
   },
   {
    "department": "Zug Gut Schuss",
    "id": 12846,
    "name": "Leutnant"
   },
   {
    "department": "Zug Gut Schuss",
    "id": 12845,
    "name": "Oberleutnant"
   },
   {
    "department": "Zug Gut Schuss",
    "id": 12847,
    "name": "Spieß"
   },
   {
    "department": "Zug Zehner",
    "id": 12881,
    "name": "Kassierer"
   },
   {
    "department": "Zug Zehner",
    "id": 12879,
    "name": "Leutnant"
   },
   {
    "department": "Zug Zehner",
    "id": 12878,
    "name": "Oberleutnant"
   },
   {
    "department": "Zug Zehner",
    "id": 12880,
    "name": "Spieß"
   },
   {
    "department": "Grenadierzug Frohsinn",
    "id": 12818,
    "name": "Kassierer"
   },
   {
    "department": "Grenadierzug Frohsinn",
    "id": 12816,
    "name": "Leutnant"
   },
   {
    "department": "Grenadierzug Frohsinn",
    "id": 12815,
    "name": "Oberleutnant"
   },
   {
    "department": "Grenadierzug Frohsinn",
    "id": 12817,
    "name": "Spieß"
   },
   {
    "department": "Jägerzug Hörnerklang",
    "id": 12833,
    "name": "Kassierer"
   },
   {
    "department": "Jägerzug Hörnerklang",
    "id": 12831,
    "name": "Leutnant"
   },
   {
    "department": "Jägerzug Hörnerklang",
    "id": 12830,
    "name": "Oberleutnant"
   },
   {
    "department": "Jägerzug Hörnerklang",
    "id": 12832,
    "name": "Spieß"
   },
   {
    "department": "Lust",
    "id": 12839,
    "name": "Adjutant"
   },
   {
    "department": "Lust",
    "id": 12840,
    "name": "Fahnenträger"
   },
   {
    "department": "Lust",
    "id": 12838,
    "name": "Major"
   },
   {
    "department": "Art",
    "id": 12850,
    "name": "Adjutant"
   },
   {
    "department": "Art",
    "id": 12851,
    "name": "Fahnenträger"
   },
   {
    "department": "Art",
    "id": 12849,
    "name": "Major"
   },
   {
    "department": "Jägerzug Edelweiß",
    "id": 12837,
    "name": "Kassierer"
   },
   {
    "department": "Jägerzug Edelweiß",
    "id": 12835,
    "name": "Leutnant"
   },
   {
    "department": "Jägerzug Edelweiß",
    "id": 12834,
    "name": "Oberleutnant"
   },
   {
    "department": "Jägerzug Edelweiß",
    "id": 12836,
    "name": "Spieß"
   },
   {
    "department": "Reiter",
    "id": 12861,
    "name": "Adjutant"
   },
   {
    "department": "Reiter",
    "id": 12862,
    "name": "Fahnenträger"
   },
   {
    "department": "Reiter",
    "id": 12860,
    "name": "Major"
   },
   {
    "department": "Scheibe",
    "id": 12872,
    "name": "Adjutant"
   },
   {
    "department": "Scheibe",
    "id": 12873,
    "name": "Fahnenträger"
   },
   {
    "department": "Scheibe",
    "id": 12871,
    "name": "Major"
   },
   {
    "department": "Tambour",
    "id": 12883,
    "name": "Adjutant"
   },
   {
    "department": "Tambour",
    "id": 12884,
    "name": "Fahnenträger"
   },
   {
    "department": "Tambour",
    "id": 12882,
    "name": "Major"
   }
  ]
 }
]

export const eingang: (InboundEntry[])[] = [
 [
  {
   "circular_id": 416,
   "event_id": null,
   "id": 3,
   "is_event": false,
   "reason": "",
   "received_at": "2026-12-02T07:26:10.941098Z",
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
    "key": "m41419",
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
    "key": "m41505",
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
    "key": "m41374",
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
    "key": "m41324",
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
    "key": "m41409",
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
    "key": "m41328",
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
    "key": "m41428",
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
    "key": "m41383",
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
    "key": "m41331",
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
    "key": "m41357",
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
    "key": "m41358",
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
    "key": "m41434",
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
    "key": "m41500",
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
    "key": "m41515",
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
    "key": "m41342",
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
    "key": "m41377",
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
    "key": "m41423",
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
    "key": "m41361",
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
    "key": "m41333",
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
    "key": "m41421",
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
    "key": "m41334",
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
    "key": "m41463",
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
    "key": "m41327",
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
    "key": "m41376",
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
    "key": "m41432",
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
    "key": "m41496",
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
    "key": "m41371",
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
    "key": "m41486",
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
    "key": "m41316",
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
    "key": "m41360",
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
    "key": "m41490",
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
    "key": "m41402",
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
    "key": "m41518",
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
    "key": "m41322",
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
    "key": "m41513",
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
    "key": "m41452",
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
    "key": "m41399",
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
    "key": "m41385",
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
    "key": "m41475",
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
    "key": "m41504",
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
    "key": "m41347",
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
    "key": "m41336",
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
    "key": "m41417",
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
    "key": "m41350",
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
    "key": "m41522",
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
    "key": "m41516",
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
    "key": "m41404",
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
    "key": "m41532",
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
    "key": "m41497",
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
    "key": "m41375",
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
    "key": "m41427",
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
    "key": "m41319",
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
    "key": "m41447",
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
    "key": "m41395",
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
    "key": "m41501",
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
    "key": "m41359",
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
    "key": "m41460",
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
    "key": "m41426",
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
    "key": "m41430",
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
    "key": "m41344",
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
    "key": "m41401",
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
    "key": "m41380",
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
    "key": "m41477",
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
    "key": "m41329",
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
    "key": "m41521",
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
    "key": "m41453",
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
    "key": "m41338",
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
    "key": "m41348",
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
    "key": "m41353",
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
    "key": "m41446",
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
    "key": "m41459",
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
    "key": "m41369",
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
    "key": "m41389",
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
    "key": "m41439",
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
    "key": "m41488",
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
    "key": "m41431",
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
    "key": "m41517",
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
    "key": "m41337",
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
    "key": "m41443",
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
    "key": "m41511",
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
    "key": "m41437",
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
    "key": "m41379",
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
    "key": "m41534",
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
    "key": "m41397",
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
    "key": "m41483",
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
    "key": "m41398",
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
    "key": "m41503",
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
    "key": "m41455",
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
    "key": "m41407",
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
    "key": "m41346",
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
    "key": "m41507",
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
    "key": "m41530",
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
    "key": "m41498",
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
    "key": "m41340",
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
    "key": "m41411",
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
    "key": "m41412",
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
    "key": "m41415",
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
    "key": "m41472",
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
    "key": "m41403",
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
    "key": "m41366",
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
    "key": "m41445",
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
    "key": "m41471",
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
    "key": "m41476",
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
    "key": "m41482",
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
    "key": "m41458",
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
    "key": "m41418",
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
    "key": "m41378",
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
    "key": "m41531",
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
    "key": "m41365",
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
    "key": "m41420",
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
    "key": "m41335",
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
    "key": "m41448",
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
    "key": "m41384",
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
    "key": "m41461",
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
    "key": "m41440",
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
    "key": "m41355",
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
    "key": "m41351",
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
    "key": "m41526",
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
    "key": "m41441",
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
    "key": "m41487",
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
    "key": "m41364",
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
    "key": "m41429",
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
    "key": "m41485",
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
    "key": "m41386",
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
    "key": "m41491",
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
    "key": "m41314",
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
    "key": "m41330",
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
    "key": "m41422",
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
    "key": "m41318",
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
    "key": "m41525",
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
    "key": "m41408",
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
    "key": "m41392",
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
    "key": "m41514",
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
    "key": "m41372",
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
    "key": "m41414",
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
    "key": "m41405",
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
    "key": "m41354",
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
    "key": "m41451",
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
    "key": "m41393",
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
    "key": "m41524",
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
    "key": "m41512",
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
    "key": "m41492",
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
    "key": "m41466",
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
    "key": "m41345",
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
    "key": "m41436",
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
    "key": "m41343",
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
    "key": "m41323",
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
    "key": "m41320",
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
    "key": "m41527",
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
    "key": "m41349",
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
    "key": "m41325",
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
    "key": "m41326",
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
    "key": "m41462",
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
    "key": "m41479",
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
    "key": "m41332",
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
    "key": "m41465",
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
    "key": "m41456",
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
    "key": "m41449",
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
    "key": "m41464",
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
    "key": "m41510",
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
    "key": "m41469",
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
    "key": "m41413",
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
    "key": "m41317",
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
    "key": "m41506",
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
    "key": "m41400",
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
    "key": "m41424",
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
    "key": "m41410",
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
    "key": "m41362",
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
    "key": "m41438",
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
    "key": "m41523",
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
    "key": "m41368",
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
    "key": "m41535",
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
    "key": "m41508",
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
    "key": "m41467",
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
    "key": "m41394",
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
    "key": "m41433",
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
    "key": "m41387",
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
    "key": "m41484",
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
    "key": "m41520",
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
    "key": "m41381",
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
    "key": "m41315",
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
    "key": "m41444",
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
    "key": "m41474",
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
    "key": "m41406",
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
    "key": "m41373",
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
    "key": "m41457",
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
    "key": "m41339",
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
    "key": "m41382",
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
    "key": "m41341",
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
    "key": "m41390",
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
    "key": "m41442",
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
    "key": "m41356",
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
    "key": "m41528",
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
    "key": "m41481",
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
    "key": "m41435",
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
    "key": "m41495",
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
    "key": "m41396",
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
    "key": "m41494",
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
    "key": "m41370",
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
    "key": "m41450",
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
    "key": "m41416",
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
    "key": "m41478",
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
    "key": "m41470",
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
    "key": "m41454",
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
    "key": "m41391",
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
    "key": "m41519",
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
    "key": "m41388",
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
    "key": "m41352",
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
    "key": "m41473",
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
    "key": "m41480",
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
    "key": "m41468",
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
    "key": "m41533",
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
    "key": "r26513",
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
    "key": "r26514",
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
    "key": "r26515",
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
    "key": "r26516",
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
    "key": "r26517",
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
    "key": "r26518",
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
    "key": "r26519",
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
    "key": "r26520",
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
    "key": "r26521",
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
    "key": "r26522",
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
    "key": "r26523",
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
    "key": "r26524",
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
    "key": "r26525",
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
    "key": "r26526",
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
    "key": "r26527",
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
    "key": "r26528",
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
    "key": "r26529",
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
    "key": "r26530",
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
    "key": "r26531",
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
    "key": "r26532",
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
    "key": "r26533",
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
    "key": "r26534",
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
    "key": "r26535",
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
    "key": "r26536",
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
    "key": "r26537",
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
    "key": "r26538",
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
    "key": "r26539",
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
    "key": "r26540",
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
    "key": "r26541",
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
    "key": "r26542",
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
    "key": "r26543",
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
    "key": "r26544",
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
    "key": "r26545",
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
    "key": "r26546",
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
    "key": "r26547",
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
    "key": "r26548",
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
    "key": "r26549",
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
    "key": "r26550",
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
    "key": "r26551",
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
    "key": "r26552",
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
    "key": "r26553",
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
    "key": "r26554",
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
    "key": "r26555",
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
    "key": "r26556",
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
    "key": "r26557",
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
    "key": "r26558",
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
    "key": "r26559",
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
    "key": "r26560",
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
    "key": "r26561",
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
    "key": "r26562",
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
    "key": "r26563",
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
    "key": "r26564",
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
    "key": "r26565",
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
    "key": "r26566",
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
    "key": "r26567",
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
    "key": "r26568",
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
    "key": "r26569",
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
    "key": "r26570",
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
    "key": "r26571",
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
    "key": "r26572",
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
    "key": "r26573",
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
    "key": "r26574",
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
    "key": "r26575",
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
    "key": "r26576",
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
    "key": "r26577",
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
    "key": "r26578",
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
    "key": "r26579",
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
    "key": "r26580",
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
    "key": "r26581",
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
    "key": "r26582",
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
    "key": "r26583",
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
    "key": "r26584",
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
    "key": "r26585",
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
    "key": "r26586",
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
    "key": "r26587",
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
    "key": "r26588",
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
    "key": "r26589",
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
    "key": "r26590",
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
    "key": "r26591",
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
    "key": "r26592",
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
    "key": "r26593",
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
    "key": "r26594",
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
    "key": "r26595",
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
    "key": "r26596",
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
    "key": "r26597",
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
    "key": "r26598",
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
    "key": "r26599",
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
    "key": "r26600",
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
    "key": "r26601",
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
    "key": "r26602",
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
    "key": "r26603",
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
    "key": "r26604",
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
    "key": "r26605",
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
    "key": "r26606",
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
    "key": "r26607",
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
    "key": "r26608",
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
    "key": "r26609",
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
    "key": "r26610",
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
    "key": "r26611",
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
    "key": "r26612",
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
    "key": "r26613",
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
    "key": "r26614",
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
    "key": "r26615",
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
    "key": "r26616",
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
    "key": "r26617",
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
    "key": "r26618",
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
    "key": "r26619",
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
    "key": "r26620",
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
    "key": "r26621",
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
    "key": "r26622",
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
    "key": "r26623",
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
    "key": "r26624",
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
    "key": "r26625",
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
    "key": "r26626",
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
    "key": "r26627",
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
    "key": "r26628",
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
    "key": "r26629",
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
    "key": "r26630",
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
    "key": "r26631",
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
    "key": "r26632",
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
    "key": "r26633",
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
    "key": "r26634",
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
    "key": "r26635",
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
    "key": "r26636",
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
    "key": "r26637",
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
    "key": "r26638",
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
    "key": "r26639",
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
    "key": "r26640",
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
    "key": "r26641",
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
    "key": "r26642",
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
    "key": "r26643",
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
    "key": "r26644",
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
    "key": "r26645",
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
    "key": "r26646",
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
    "key": "r26647",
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
    "key": "r26648",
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
    "key": "r26649",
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
    "key": "r26650",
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
    "key": "r26651",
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
    "key": "r26652",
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
    "key": "r26653",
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
    "key": "r26654",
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
    "key": "r26655",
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
    "key": "r26656",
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
    "key": "r26657",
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
    "key": "r26658",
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
    "key": "r26659",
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
    "key": "r26660",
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
    "key": "r26661",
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
    "key": "r26662",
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
    "key": "r26663",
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
    "key": "r26664",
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
    "key": "r26665",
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
    "key": "r26666",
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
    "key": "r26667",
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
    "key": "r26668",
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
    "key": "r26669",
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
    "key": "r26670",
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
    "key": "r26671",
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
    "key": "r26672",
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
    "key": "r26673",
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
    "key": "r26674",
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
    "key": "r26675",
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
    "key": "r26676",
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
    "key": "r26677",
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
    "key": "r26678",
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
    "key": "r26679",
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
    "key": "r26680",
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
    "key": "r26681",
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
    "key": "r26682",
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
    "key": "r26683",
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
    "key": "r26684",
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
    "key": "r26685",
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
    "key": "r26686",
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
    "key": "r26687",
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
    "key": "r26688",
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
    "key": "r26689",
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
    "key": "r26690",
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
    "key": "r26691",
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
    "key": "r26692",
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
    "key": "r26693",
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
    "key": "r26694",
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
    "key": "r26695",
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
    "key": "r26696",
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
    "key": "r26697",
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
    "key": "r26698",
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
    "key": "r26699",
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
    "key": "r26700",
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
    "key": "r26701",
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
    "key": "r26702",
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
    "key": "r26703",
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
    "key": "r26704",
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
    "key": "r26705",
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
    "key": "r26706",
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
    "key": "r26707",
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
    "key": "r26708",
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
    "key": "r26709",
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
    "key": "r26710",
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
    "key": "r26711",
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
    "key": "r26712",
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
    "key": "r26713",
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
    "key": "r26714",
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
    "key": "r26715",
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
    "key": "r26716",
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
    "key": "r26717",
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
    "key": "r26718",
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
    "key": "r26719",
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
    "key": "r26720",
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
    "key": "r26721",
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
    "key": "r26722",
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
    "key": "r26723",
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
    "key": "r26724",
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
   "created_at": "2026-12-02T07:26:10.964495Z",
   "created_by": "Vera Vorstand",
   "department": null,
   "event": null,
   "id": 417,
   "kind": "info",
   "kind_label": "Information",
   "sent_at": null,
   "sent_by": "",
   "status": "draft",
   "status_label": "Entwurf",
   "subject": "Sitzung des Festausschusses",
   "updated_at": "2026-12-02T07:26:10.964504Z",
   "version": 1
  },
  {
   "audience": "members",
   "created_at": "2026-12-02T07:26:10.060788Z",
   "created_by": "",
   "department": null,
   "event": null,
   "id": 416,
   "kind": "info",
   "kind_label": "Information",
   "sent_at": null,
   "sent_by": "",
   "status": "draft",
   "status_label": "Entwurf",
   "subject": "Zeltaufbau",
   "updated_at": "2026-12-02T07:26:10.060796Z",
   "version": 1
  },
  {
   "audience": "members",
   "created_at": "2026-12-02T07:26:06.827489Z",
   "created_by": "Vera Vorstand",
   "department": null,
   "event": null,
   "id": 414,
   "kind": "info",
   "kind_label": "Information",
   "sent_at": "2026-12-02T07:26:07.717543Z",
   "sent_by": "Vera Vorstand",
   "status": "sending",
   "status_label": "wird versendet",
   "subject": "Einladung zum Sommerfest",
   "updated_at": "2026-12-02T07:26:08.596643Z",
   "version": 2
  },
  {
   "audience": "members",
   "created_at": "2026-12-02T07:26:03.375698Z",
   "created_by": "Vera Vorstand",
   "department": null,
   "event": {
    "id": 3236,
    "rsvp_enabled": true,
    "starts_at": "2027-05-23T10:00:00Z",
    "title": "Biwak"
   },
   "id": 413,
   "kind": "notice",
   "kind_label": "Vereinsmitteilung",
   "sent_at": null,
   "sent_by": "",
   "status": "draft",
   "status_label": "Entwurf",
   "subject": "Biwak am 23.05.2027",
   "updated_at": "2026-12-02T07:26:03.375703Z",
   "version": 1
  },
  {
   "audience": "members",
   "created_at": "2026-12-02T07:26:00.096266Z",
   "created_by": "Sonja Schreiber",
   "department": null,
   "event": null,
   "id": 412,
   "kind": "notice",
   "kind_label": "Vereinsmitteilung",
   "sent_at": null,
   "sent_by": "",
   "status": "draft",
   "status_label": "Entwurf",
   "subject": "Antreten zum Schützenfest",
   "updated_at": "2026-12-02T07:26:00.096275Z",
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
  "created_at": "2026-12-02T07:26:10.964495Z",
  "created_by": "Vera Vorstand",
  "department": null,
  "event": null,
  "filters": {},
  "id": 417,
  "kind": "info",
  "kind_label": "Information",
  "mailing_list": 3,
  "reply_to": "",
  "sent_at": null,
  "sent_by": "",
  "status": "draft",
  "status_label": "Entwurf",
  "subject": "Sitzung des Festausschusses",
  "updated_at": "2026-12-02T07:26:10.964504Z",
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
  "created_at": "2026-12-02T07:26:10.060788Z",
  "created_by": "",
  "department": null,
  "event": null,
  "filters": {},
  "id": 416,
  "kind": "info",
  "kind_label": "Information",
  "mailing_list": null,
  "reply_to": "vorstand@sv-musterstadt.test",
  "sent_at": null,
  "sent_by": "",
  "status": "draft",
  "status_label": "Entwurf",
  "subject": "Zeltaufbau",
  "updated_at": "2026-12-02T07:26:10.060796Z",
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
  "created_at": "2026-12-02T07:26:06.827489Z",
  "created_by": "Vera Vorstand",
  "department": null,
  "event": null,
  "filters": {},
  "id": 414,
  "kind": "info",
  "kind_label": "Information",
  "mailing_list": null,
  "reply_to": "vorstand@sv-musterstadt.test",
  "sent_at": "2026-12-02T07:26:07.717543Z",
  "sent_by": "Vera Vorstand",
  "status": "sending",
  "status_label": "wird versendet",
  "subject": "Einladung zum Sommerfest",
  "updated_at": "2026-12-02T07:26:08.596643Z",
  "version": 2,
  "via_app": true
 },
 {
  "also_mail": false,
  "attachments": [
   {
    "id": 127,
    "name": "Antreteplan-Parade.pdf",
    "size": 1786,
    "url": "/api/orgs/4201/circulars/413/attachments/127/"
   }
  ],
  "audience": "members",
  "body": "Hallo {Vorname},\n\nwir laden dich herzlich ein: **Biwak**\n\n- Wann: 23.05.2027, 12:00 bis 15:00 Uhr\n- Wo: Festwiese\n- Route: [OpenStreetMap](https://www.openstreetmap.org/directions?route=%3B51.20000%2C6.70000) · [Google Maps](https://www.google.com/maps/dir/?api=1&destination=51.20000%2C6.70000)\n\nBitte gib bis 21.05.2027 Bescheid, ob du kommst.",
  "can_edit": true,
  "counts": null,
  "created_at": "2026-12-02T07:26:03.375698Z",
  "created_by": "Vera Vorstand",
  "department": null,
  "event": {
   "id": 3236,
   "rsvp_enabled": true,
   "starts_at": "2027-05-23T10:00:00Z",
   "title": "Biwak"
  },
  "filters": {},
  "id": 413,
  "kind": "notice",
  "kind_label": "Vereinsmitteilung",
  "mailing_list": null,
  "reply_to": "",
  "sent_at": null,
  "sent_by": "",
  "status": "draft",
  "status_label": "Entwurf",
  "subject": "Biwak am 23.05.2027",
  "updated_at": "2026-12-02T07:26:03.375703Z",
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
    "id": 3,
    "is_active": true,
    "kind": "info",
    "kind_label": "Information",
    "last_inbound": {
     "circular_id": 416,
     "event_id": null,
     "id": 3,
     "is_event": false,
     "reason": "",
     "received_at": "2026-12-02T07:26:10.941098Z",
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
    "pattern_id": 415,
    "recipients": 212,
    "senders": [
     961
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
  "id": 3,
  "is_active": true,
  "kind": "info",
  "kind_label": "Information",
  "last_inbound": {
   "circular_id": 416,
   "event_id": null,
   "id": 3,
   "is_event": false,
   "reason": "",
   "received_at": "2026-12-02T07:26:10.941098Z",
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
  "pattern_id": 415,
  "sender_options": [
   {
    "email": "schriftfuehrer@sv-musterstadt.test",
    "id": 961,
    "name": "Sonja Schreiber"
   },
   {
    "email": "vorstand@sv-musterstadt.test",
    "id": 959,
    "name": "Vera Vorstand"
   }
  ],
  "senders": [
   961
  ],
  "talk_available": false,
  "version": 2
 }
]

export const vorlagen: (CircularTemplate[])[] = [
 [
  {
   "body": "Liebe Schützenschwestern und Schützenbrüder,\n\nwir laden herzlich ein …",
   "id": 133,
   "kind": "info",
   "name": "Einladung Generalversammlung",
   "subject": "Einladung zur Generalversammlung"
  }
 ]
]
