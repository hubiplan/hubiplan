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
    "id": 351,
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
  "copied_from": 224,
  "create_competition": true,
  "date": "2028-04-01",
  "deadline": "2028-03-02",
  "description": "",
  "entry_changed": false,
  "entry_question": "",
  "entry_status": null,
  "event": null,
  "event_id": null,
  "fee_amount": "15.00",
  "fee_per": "mannschaft",
  "has_versions": false,
  "id": 225,
  "internal": false,
  "location": "Beispielhausen",
  "organizer": "Bezirksverband Musterland e. V.",
  "organizer_address": "Schützenweg 1\n12345 Musterstadt",
  "organizer_email": "meldung@bezirk-musterland.example",
  "person_fields": [
   "birth_year",
   "member_number"
  ],
  "reference_date": "2028-04-01",
  "salutation": "Sehr geehrte Damen und Herren,",
  "strict": false,
  "title": "Bezirksvergleichsschießen",
  "units": []
 },
 {
  "blocks": [
   {
    "help_text": "",
    "id": 347,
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
    "id": 348,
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
  "id": 222,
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
    "id": 352,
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
  "competition": 466,
  "conditions": {},
  "copied_from": null,
  "create_competition": true,
  "date": "2027-06-20",
  "deadline": "2027-05-01",
  "description": "",
  "entry_changed": false,
  "entry_question": "",
  "entry_status": null,
  "event": null,
  "event_id": null,
  "fee_amount": null,
  "fee_per": "mannschaft",
  "has_versions": false,
  "id": 226,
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
   4048,
   4035
  ]
 },
 {
  "blocks": [
   {
    "help_text": "",
    "id": 350,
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
  "date": "2027-04-01",
  "deadline": "2027-03-02",
  "description": "",
  "entry_changed": false,
  "entry_question": "",
  "entry_status": "abgegeben",
  "event": {
   "date": "2027-04-01",
   "id": 3104,
   "is_cancelled": false,
   "location": "Beispielhausen",
   "registered_count": null,
   "rsvp_enabled": true,
   "time": "09:00",
   "title": "Bezirksvergleichsschießen",
   "unit_name": "",
   "yes_count": 2
  },
  "event_id": 3104,
  "fee_amount": "15.00",
  "fee_per": "mannschaft",
  "has_versions": true,
  "id": 224,
  "internal": false,
  "location": "Beispielhausen",
  "organizer": "Bezirksverband Musterland e. V.",
  "organizer_address": "Schützenweg 1\n12345 Musterstadt",
  "organizer_email": "meldung@bezirk-musterland.example",
  "person_fields": [
   "birth_year",
   "member_number"
  ],
  "reference_date": "2027-04-01",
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
    "id": 635,
    "name": "aktiv"
   },
   {
    "id": 636,
    "name": "passiv"
   },
   {
    "id": 637,
    "name": "Ehrenmitglied"
   },
   {
    "id": 638,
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
    "id": 4048,
    "name": "Batterie Donnerhall"
   },
   {
    "id": 4035,
    "name": "Grenadierkorps"
   },
   {
    "id": 4036,
    "name": "Grenadierzug Eichenlaub"
   },
   {
    "id": 4040,
    "name": "Jägerzug Grünröcke"
   },
   {
    "id": 4051,
    "name": "Reiterzug Steigbügel"
   },
   {
    "id": 4045,
    "name": "Zug Fröhliche Runde"
   },
   {
    "id": 4054,
    "name": "Zug Ins Schwarze"
   },
   {
    "id": 4049,
    "name": "Batterie Pulverdampf"
   },
   {
    "id": 4037,
    "name": "Grenadierzug Treue Kameraden"
   },
   {
    "id": 4039,
    "name": "Jägerkorps"
   },
   {
    "id": 4041,
    "name": "Jägerzug Waldeslust"
   },
   {
    "id": 4052,
    "name": "Reiterzug Hufeisen"
   },
   {
    "id": 4046,
    "name": "Zug Gut Schuss"
   },
   {
    "id": 4055,
    "name": "Zug Zehner"
   },
   {
    "id": 4038,
    "name": "Grenadierzug Frohsinn"
   },
   {
    "id": 4042,
    "name": "Jägerzug Hörnerklang"
   },
   {
    "id": 4044,
    "name": "Schützenlust"
   },
   {
    "id": 4047,
    "name": "Artilleriekorps"
   },
   {
    "id": 4043,
    "name": "Jägerzug Edelweiß"
   },
   {
    "id": 4050,
    "name": "Reiterkorps"
   },
   {
    "id": 4053,
    "name": "Scheibenschützen"
   },
   {
    "id": 4056,
    "name": "Tambourkorps Musterstadt"
   },
   {
    "id": 4057,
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
   "submitted_at": "2026-12-02T07:23:31.492342Z",
   "teams": 0,
   "unit": 4035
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
   "submitted_at": "2026-12-02T07:23:31.502606Z",
   "teams": 0,
   "unit": 4039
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
   "submitted_at": "2026-12-02T07:23:31.514618Z",
   "teams": 0,
   "unit": 4044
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
   "unit": 4047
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
   "unit": 4050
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
   "unit": 4053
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
   "unit": 4056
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
   "unit": 4057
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
    "membership": 39864,
    "name": "Anke Annahmer",
    "note": "",
    "taken": true,
    "unit_name": "Batterie Donnerhall"
   },
   {
    "birth_year": 1996,
    "membership": 39950,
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
   "copied_from": 224,
   "create_competition": true,
   "date": "2028-04-01",
   "deadline": "2028-03-02",
   "description": "",
   "entry_changed": false,
   "entry_question": "",
   "entry_status": null,
   "event_id": null,
   "fee_amount": "15.00",
   "fee_per": "mannschaft",
   "id": 225,
   "internal": false,
   "location": "Beispielhausen",
   "organizer": "Bezirksverband Musterland e. V.",
   "organizer_address": "Schützenweg 1\n12345 Musterstadt",
   "organizer_email": "meldung@bezirk-musterland.example",
   "person_fields": [
    "birth_year",
    "member_number"
   ],
   "reference_date": "2028-04-01",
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
   "id": 222,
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
   "competition": 466,
   "conditions": {},
   "copied_from": null,
   "create_competition": true,
   "date": "2027-06-20",
   "deadline": "2027-05-01",
   "description": "",
   "entry_changed": false,
   "entry_question": "",
   "entry_status": null,
   "event_id": null,
   "fee_amount": null,
   "fee_per": "mannschaft",
   "id": 226,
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
    4048,
    4035
   ]
  },
  {
   "changes_after_deadline": "ersatz",
   "competition": null,
   "conditions": {},
   "copied_from": null,
   "create_competition": true,
   "date": "2027-04-01",
   "deadline": "2027-03-02",
   "description": "",
   "entry_changed": false,
   "entry_question": "",
   "entry_status": "abgegeben",
   "event_id": 3104,
   "fee_amount": "15.00",
   "fee_per": "mannschaft",
   "id": 224,
   "internal": false,
   "location": "Beispielhausen",
   "organizer": "Bezirksverband Musterland e. V.",
   "organizer_address": "Schützenweg 1\n12345 Musterstadt",
   "organizer_email": "meldung@bezirk-musterland.example",
   "person_fields": [
    "birth_year",
    "member_number"
   ],
   "reference_date": "2027-04-01",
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
   "date": "2027-01-31",
   "deadline": "2027-01-11",
   "description": "",
   "entry_changed": false,
   "entry_question": "",
   "entry_status": "abgegeben",
   "event_id": null,
   "fee_amount": null,
   "fee_per": "mannschaft",
   "id": 223,
   "internal": false,
   "location": "Beispielhausen",
   "organizer": "Kreisverband Musterland e. V.",
   "organizer_address": "",
   "organizer_email": "meldung@kreis-musterland.example",
   "person_fields": [],
   "reference_date": null,
   "salutation": "Sehr geehrte Damen und Herren,",
   "strict": false,
   "title": "Kreisvergleichsschießen",
   "units": []
  }
 ]
]
