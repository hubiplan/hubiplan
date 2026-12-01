// Erzeugt von scripts/feldabgleich.mjs aus backend/config/feldabgleich, nicht von Hand ändern.
// Echte Antworten des Servers (Demoverein, erfundene Daten). Meldet die Typprüfung
// hier einen Fehler, passen Server und Typ nicht zusammen: den Typ in
// src/api/entries.ts anpassen (oder den Server).
import type { Call, CallDetail, CallResponses, EntryOptions, UnitRow } from '../../api/entries.ts'

export const ausschreibung: (CallDetail)[] = [
 {
  "blocks": [
   {
    "help_text": "",
    "id": 200,
    "kind": "mannschaften",
    "label": "Mannschaften",
    "required": true,
    "settings": {
     "max_size": 5,
     "max_teams": 2,
     "min_size": 2,
     "min_teams": 1,
     "positions": [
      "Mannschaftsführer"
     ],
     "substitutes": 1
    },
    "sort_order": 1
   }
  ],
  "calendar": {
   "can_create": true,
   "on": true
  },
  "changes_after_deadline": "ersatz",
  "competition": null,
  "conditions": {},
  "copied_from": 115,
  "create_competition": true,
  "date": "2028-03-31",
  "deadline": "2028-03-01",
  "description": "",
  "entry_changed": false,
  "entry_question": "",
  "entry_status": null,
  "event": null,
  "event_id": null,
  "fee_amount": "15.00",
  "fee_per": "mannschaft",
  "has_versions": false,
  "id": 116,
  "internal": false,
  "location": "Beispielhausen",
  "organizer": "Bezirksverband Musterland e. V.",
  "organizer_address": "Schützenweg 1\n12345 Musterstadt",
  "organizer_email": "meldung@bezirk-musterland.example",
  "person_fields": [
   "birth_year",
   "member_number"
  ],
  "reference_date": "2028-03-31",
  "salutation": "Sehr geehrte Damen und Herren,",
  "strict": false,
  "title": "Bezirksvergleichsschießen",
  "units": []
 },
 {
  "blocks": [
   {
    "help_text": "",
    "id": 197,
    "kind": "zahl",
    "label": "Schützen im Festzug",
    "required": true,
    "settings": {
     "max": 500,
     "min": 0
    },
    "sort_order": 0
   },
   {
    "help_text": "",
    "id": 198,
    "kind": "auswahl",
    "label": "Musik",
    "required": false,
    "settings": {
     "multiple": false,
     "options": [
      "eigene Musik",
      "Musik vom Verein",
      "ohne Musik"
     ]
    },
    "sort_order": 1
   }
  ],
  "calendar": {
   "can_create": true,
   "on": true
  },
  "changes_after_deadline": "ersatz",
  "competition": null,
  "conditions": {},
  "copied_from": null,
  "create_competition": false,
  "date": "2027-07-11",
  "deadline": "2027-06-01",
  "description": "Bitte meldet, mit wie vielen Schützen und welcher Musik ihr antretet.",
  "entry_changed": false,
  "entry_question": "",
  "entry_status": null,
  "event": null,
  "event_id": null,
  "fee_amount": null,
  "fee_per": "mannschaft",
  "has_versions": false,
  "id": 114,
  "internal": true,
  "location": "Festplatz Musterstadt",
  "organizer": "Schützenverein Musterstadt 1823 e.V.",
  "organizer_address": "",
  "organizer_email": "",
  "person_fields": [],
  "reference_date": null,
  "salutation": "Sehr geehrte Damen und Herren,",
  "strict": false,
  "title": "Meldung zum Schützenfest 2027",
  "units": []
 },
 {
  "blocks": [
   {
    "help_text": "",
    "id": 201,
    "kind": "mannschaften",
    "label": "Mannschaften",
    "required": true,
    "settings": {
     "min_teams": 1,
     "positions": []
    },
    "sort_order": 1
   }
  ],
  "calendar": {
   "can_create": true,
   "on": true
  },
  "changes_after_deadline": "ersatz",
  "competition": 272,
  "conditions": {},
  "copied_from": null,
  "create_competition": true,
  "date": "2027-06-19",
  "deadline": "2027-04-30",
  "description": "",
  "entry_changed": false,
  "entry_question": "",
  "entry_status": null,
  "event": null,
  "event_id": null,
  "fee_amount": null,
  "fee_per": "mannschaft",
  "has_versions": false,
  "id": 117,
  "internal": true,
  "location": "Schützenhaus",
  "organizer": "Schützenverein Musterstadt 1823 e.V.",
  "organizer_address": "",
  "organizer_email": "",
  "person_fields": [],
  "reference_date": null,
  "salutation": "Sehr geehrte Damen und Herren,",
  "strict": false,
  "title": "Meldung zum Königsschießen",
  "units": [
   4607,
   4594
  ]
 },
 {
  "blocks": [
   {
    "help_text": "",
    "id": 199,
    "kind": "mannschaften",
    "label": "Mannschaften",
    "required": true,
    "settings": {
     "max_size": 5,
     "max_teams": 2,
     "min_size": 2,
     "min_teams": 1,
     "positions": [
      "Mannschaftsführer"
     ],
     "substitutes": 1
    },
    "sort_order": 1
   }
  ],
  "calendar": {
   "can_create": true,
   "on": true
  },
  "changes_after_deadline": "ersatz",
  "competition": null,
  "conditions": {},
  "copied_from": null,
  "create_competition": true,
  "date": "2027-03-31",
  "deadline": "2027-03-01",
  "description": "",
  "entry_changed": false,
  "entry_question": "",
  "entry_status": "abgegeben",
  "event": {
   "date": "2027-03-31",
   "id": 2021,
   "is_cancelled": false,
   "location": "Beispielhausen",
   "registered_count": null,
   "rsvp_enabled": true,
   "time": "09:00",
   "title": "Bezirksvergleichsschießen",
   "unit_name": "",
   "yes_count": 2
  },
  "event_id": 2021,
  "fee_amount": "15.00",
  "fee_per": "mannschaft",
  "has_versions": true,
  "id": 115,
  "internal": false,
  "location": "Beispielhausen",
  "organizer": "Bezirksverband Musterland e. V.",
  "organizer_address": "Schützenweg 1\n12345 Musterstadt",
  "organizer_email": "meldung@bezirk-musterland.example",
  "person_fields": [
   "birth_year",
   "member_number"
  ],
  "reference_date": "2027-03-31",
  "salutation": "Sehr geehrte Damen und Herren,",
  "strict": false,
  "title": "Bezirksvergleichsschießen",
  "units": []
 }
]

export const auswahl: (EntryOptions)[] = [
 {
  "competitions_enabled": true,
  "functions": [
   "Vorstand"
  ],
  "member_types": [
   {
    "id": 841,
    "name": "aktiv"
   },
   {
    "id": 842,
    "name": "passiv"
   },
   {
    "id": 843,
    "name": "Ehrenmitglied"
   },
   {
    "id": 844,
    "name": "Jungschütze"
   }
  ],
  "person_fields": [
   {
    "key": "birth_date",
    "label": "Geburtsdatum"
   },
   {
    "key": "birth_year",
    "label": "Geburtsjahr"
   },
   {
    "key": "member_number",
    "label": "Mitgliedsnummer"
   },
   {
    "key": "entry_date",
    "label": "Eintrittsdatum"
   },
   {
    "key": "unit",
    "label": "Korps"
   },
   {
    "key": "member_type",
    "label": "Mitgliedsart"
   },
   {
    "key": "feld:uniformgroesse",
    "label": "Uniformgröße"
   }
  ],
  "signer": "Vera Vorstand",
  "unit_label": "Korps",
  "units": [
   {
    "id": 4607,
    "name": "Batterie Donnerhall"
   },
   {
    "id": 4594,
    "name": "Grenadierkorps"
   },
   {
    "id": 4595,
    "name": "Grenadierzug Eichenlaub"
   },
   {
    "id": 4599,
    "name": "Jägerzug Grünröcke"
   },
   {
    "id": 4610,
    "name": "Reiterzug Steigbügel"
   },
   {
    "id": 4604,
    "name": "Zug Fröhliche Runde"
   },
   {
    "id": 4613,
    "name": "Zug Ins Schwarze"
   },
   {
    "id": 4608,
    "name": "Batterie Pulverdampf"
   },
   {
    "id": 4596,
    "name": "Grenadierzug Treue Kameraden"
   },
   {
    "id": 4598,
    "name": "Jägerkorps"
   },
   {
    "id": 4600,
    "name": "Jägerzug Waldeslust"
   },
   {
    "id": 4611,
    "name": "Reiterzug Hufeisen"
   },
   {
    "id": 4605,
    "name": "Zug Gut Schuss"
   },
   {
    "id": 4614,
    "name": "Zug Zehner"
   },
   {
    "id": 4597,
    "name": "Grenadierzug Frohsinn"
   },
   {
    "id": 4601,
    "name": "Jägerzug Hörnerklang"
   },
   {
    "id": 4603,
    "name": "Schützenlust"
   },
   {
    "id": 4606,
    "name": "Artilleriekorps"
   },
   {
    "id": 4602,
    "name": "Jägerzug Edelweiß"
   },
   {
    "id": 4609,
    "name": "Reiterkorps"
   },
   {
    "id": 4612,
    "name": "Scheibenschützen"
   },
   {
    "id": 4615,
    "name": "Tambourkorps Musterstadt"
   },
   {
    "id": 4616,
    "name": "Jugendgruppe"
   }
  ]
 }
]

export const einheiten: (UnitRow[])[] = [
 [
  {
   "changed": false,
   "contacts": 0,
   "hints": 0,
   "name": "Grenadierkorps",
   "persons": 0,
   "question": "",
   "status": "bestaetigt",
   "status_label": "bestätigt",
   "submitted_at": "2026-12-01T21:09:46.194332Z",
   "teams": 0,
   "unit": 4594
  },
  {
   "changed": false,
   "contacts": 1,
   "hints": 0,
   "name": "Jägerkorps",
   "persons": 0,
   "question": "",
   "status": "abgegeben",
   "status_label": "abgegeben",
   "submitted_at": "2026-12-01T21:09:46.206027Z",
   "teams": 0,
   "unit": 4598
  },
  {
   "changed": false,
   "contacts": 0,
   "hints": 0,
   "name": "Schützenlust",
   "persons": 0,
   "question": "",
   "status": "abgegeben",
   "status_label": "abgegeben",
   "submitted_at": "2026-12-01T21:09:46.217174Z",
   "teams": 0,
   "unit": 4603
  },
  {
   "changed": false,
   "contacts": 0,
   "hints": 0,
   "name": "Artilleriekorps",
   "persons": 0,
   "question": "",
   "status": "entwurf",
   "status_label": "Entwurf",
   "submitted_at": null,
   "teams": 0,
   "unit": 4606
  },
  {
   "changed": false,
   "contacts": 0,
   "hints": 0,
   "name": "Reiterkorps",
   "persons": 0,
   "question": "",
   "status": null,
   "status_label": "nichts angelegt",
   "submitted_at": null,
   "teams": 0,
   "unit": 4609
  },
  {
   "changed": false,
   "contacts": 0,
   "hints": 0,
   "name": "Scheibenschützen",
   "persons": 0,
   "question": "",
   "status": null,
   "status_label": "nichts angelegt",
   "submitted_at": null,
   "teams": 0,
   "unit": 4612
  },
  {
   "changed": false,
   "contacts": 0,
   "hints": 0,
   "name": "Tambourkorps Musterstadt",
   "persons": 0,
   "question": "",
   "status": null,
   "status_label": "nichts angelegt",
   "submitted_at": null,
   "teams": 0,
   "unit": 4615
  },
  {
   "changed": false,
   "contacts": 0,
   "hints": 0,
   "name": "Jugendgruppe",
   "persons": 0,
   "question": "",
   "status": null,
   "status_label": "nichts angelegt",
   "submitted_at": null,
   "teams": 0,
   "unit": 4616
  }
 ]
]

export const interessierte: (CallResponses)[] = [
 {
  "no_count": 0,
  "yes": []
 },
 {
  "no_count": 0,
  "yes": [
   {
    "birth_year": 2003,
    "membership": 18798,
    "name": "Anke Annahmer",
    "note": "",
    "taken": true,
    "unit_name": "Batterie Donnerhall"
   },
   {
    "birth_year": 1996,
    "membership": 18884,
    "name": "Carsten Annahmer",
    "note": "",
    "taken": true,
    "unit_name": "Tambourkorps Musterstadt"
   }
  ]
 }
]

export const liste: (Call[])[] = [
 [
  {
   "changes_after_deadline": "ersatz",
   "competition": null,
   "conditions": {},
   "copied_from": 115,
   "create_competition": true,
   "date": "2028-03-31",
   "deadline": "2028-03-01",
   "description": "",
   "entry_changed": false,
   "entry_question": "",
   "entry_status": null,
   "event_id": null,
   "fee_amount": "15.00",
   "fee_per": "mannschaft",
   "id": 116,
   "internal": false,
   "location": "Beispielhausen",
   "organizer": "Bezirksverband Musterland e. V.",
   "organizer_address": "Schützenweg 1\n12345 Musterstadt",
   "organizer_email": "meldung@bezirk-musterland.example",
   "person_fields": [
    "birth_year",
    "member_number"
   ],
   "reference_date": "2028-03-31",
   "salutation": "Sehr geehrte Damen und Herren,",
   "strict": false,
   "title": "Bezirksvergleichsschießen",
   "units": []
  },
  {
   "changes_after_deadline": "ersatz",
   "competition": null,
   "conditions": {},
   "copied_from": null,
   "create_competition": false,
   "date": "2027-07-11",
   "deadline": "2027-06-01",
   "description": "Bitte meldet, mit wie vielen Schützen und welcher Musik ihr antretet.",
   "entry_changed": false,
   "entry_question": "",
   "entry_status": null,
   "event_id": null,
   "fee_amount": null,
   "fee_per": "mannschaft",
   "id": 114,
   "internal": true,
   "location": "Festplatz Musterstadt",
   "organizer": "Schützenverein Musterstadt 1823 e.V.",
   "organizer_address": "",
   "organizer_email": "",
   "person_fields": [],
   "reference_date": null,
   "salutation": "Sehr geehrte Damen und Herren,",
   "strict": false,
   "title": "Meldung zum Schützenfest 2027",
   "unit_counts": {
    "addressed": 8,
    "submitted": 3
   },
   "units": []
  },
  {
   "changes_after_deadline": "ersatz",
   "competition": 272,
   "conditions": {},
   "copied_from": null,
   "create_competition": true,
   "date": "2027-06-19",
   "deadline": "2027-04-30",
   "description": "",
   "entry_changed": false,
   "entry_question": "",
   "entry_status": null,
   "event_id": null,
   "fee_amount": null,
   "fee_per": "mannschaft",
   "id": 117,
   "internal": true,
   "location": "Schützenhaus",
   "organizer": "Schützenverein Musterstadt 1823 e.V.",
   "organizer_address": "",
   "organizer_email": "",
   "person_fields": [],
   "reference_date": null,
   "salutation": "Sehr geehrte Damen und Herren,",
   "strict": false,
   "title": "Meldung zum Königsschießen",
   "unit_counts": {
    "addressed": 2,
    "submitted": 0
   },
   "units": [
    4607,
    4594
   ]
  },
  {
   "changes_after_deadline": "ersatz",
   "competition": null,
   "conditions": {},
   "copied_from": null,
   "create_competition": true,
   "date": "2027-03-31",
   "deadline": "2027-03-01",
   "description": "",
   "entry_changed": false,
   "entry_question": "",
   "entry_status": "abgegeben",
   "event_id": 2021,
   "fee_amount": "15.00",
   "fee_per": "mannschaft",
   "id": 115,
   "internal": false,
   "location": "Beispielhausen",
   "organizer": "Bezirksverband Musterland e. V.",
   "organizer_address": "Schützenweg 1\n12345 Musterstadt",
   "organizer_email": "meldung@bezirk-musterland.example",
   "person_fields": [
    "birth_year",
    "member_number"
   ],
   "reference_date": "2027-03-31",
   "salutation": "Sehr geehrte Damen und Herren,",
   "strict": false,
   "title": "Bezirksvergleichsschießen",
   "units": []
  }
 ]
]
