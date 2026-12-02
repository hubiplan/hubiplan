// Erzeugt von scripts/feldabgleich.mjs aus backend/config/feldabgleich, nicht von Hand ändern.
// Echte Antworten des Servers (Demoverein, erfundene Daten). Meldet die Typprüfung
// hier einen Fehler, passen Server und Typ nicht zusammen: den Typ in
// src/api/fields.ts anpassen (oder den Server).
import type { BirthdayList, FieldDefinition, FieldUsage, JubileeList, MemberField, UnitJubileeList } from '../../api/fields.ts'

export const einheiten: (UnitJubileeList)[] = [
 {
  "bis": "2036-11-29",
  "results": [
   {
    "founding_year": 1902,
    "id": 3877,
    "kind": "unit",
    "label": "Korps",
    "label_gender": "n",
    "label_genitive": "des Korps",
    "label_plural": "Korps",
    "name": "Schützenlust",
    "path": "Schützenlust",
    "short_name": "Lust",
    "year": 2027,
    "years": 125
   },
   {
    "founding_year": 1927,
    "id": 3880,
    "kind": "unit",
    "label": "Korps",
    "label_gender": "n",
    "label_genitive": "des Korps",
    "label_plural": "Korps",
    "name": "Artilleriekorps",
    "path": "Artilleriekorps",
    "short_name": "Art",
    "year": 2027,
    "years": 100
   },
   {
    "founding_year": 1853,
    "id": 3871,
    "kind": "unit",
    "label": "Zug",
    "label_gender": "m",
    "label_genitive": "",
    "label_plural": "Züge",
    "name": "Grenadierzug Frohsinn",
    "path": "Grenadierkorps › Grenadierzug Frohsinn",
    "short_name": "Grenadierzug Frohsinn",
    "year": 2028,
    "years": 175
   },
   {
    "founding_year": 1978,
    "id": 3886,
    "kind": "unit",
    "label": "Korps",
    "label_gender": "n",
    "label_genitive": "des Korps",
    "label_plural": "Korps",
    "name": "Scheibenschützen",
    "path": "Scheibenschützen",
    "short_name": "Scheibe",
    "year": 2028,
    "years": 50
   },
   {
    "founding_year": 1880,
    "id": 3875,
    "kind": "unit",
    "label": "Zug",
    "label_gender": "m",
    "label_genitive": "",
    "label_plural": "Züge",
    "name": "Jägerzug Hörnerklang",
    "path": "Jägerkorps › Jägerzug Hörnerklang",
    "short_name": "Jägerzug Hörnerklang",
    "year": 2030,
    "years": 150
   },
   {
    "founding_year": 1955,
    "id": 3883,
    "kind": "unit",
    "label": "Korps",
    "label_gender": "n",
    "label_genitive": "des Korps",
    "label_plural": "Korps",
    "name": "Reiterkorps",
    "path": "Reiterkorps",
    "short_name": "Reiter",
    "year": 2030,
    "years": 75
   },
   {
    "founding_year": 1833,
    "id": 3869,
    "kind": "unit",
    "label": "Zug",
    "label_gender": "m",
    "label_genitive": "",
    "label_plural": "Züge",
    "name": "Grenadierzug Eichenlaub",
    "path": "Grenadierkorps › Grenadierzug Eichenlaub",
    "short_name": "Grenadierzug Eichenlaub",
    "year": 2033,
    "years": 200
   },
   {
    "founding_year": 1860,
    "id": 3873,
    "kind": "unit",
    "label": "Zug",
    "label_gender": "m",
    "label_genitive": "",
    "label_plural": "Züge",
    "name": "Jägerzug Grünröcke",
    "path": "Jägerkorps › Jägerzug Grünröcke",
    "short_name": "Jägerzug Grünröcke",
    "year": 2035,
    "years": 175
   },
   {
    "founding_year": 1975,
    "id": 3885,
    "kind": "unit",
    "label": "Zug",
    "label_gender": "m",
    "label_genitive": "",
    "label_plural": "Züge",
    "name": "Reiterzug Hufeisen",
    "path": "Reiterkorps › Reiterzug Hufeisen",
    "short_name": "Reiterzug Hufeisen",
    "year": 2035,
    "years": 60
   }
  ],
  "von": "2026-12-02"
 }
]

export const geburtstage: (BirthdayList)[] = [
 {
  "bis": "2027-01-31",
  "results": [
   {
    "age": 57,
    "date": "2026-12-02",
    "first_name": "Ulrich",
    "last_name": "Annahmer",
    "member_id": 38246,
    "units": "Jägerzug Grünröcke"
   },
   {
    "age": 42,
    "date": "2026-12-02",
    "first_name": "Hanna",
    "last_name": "Exemplarius",
    "member_id": 38366,
    "units": "Zug Zehner"
   },
   {
    "age": 75,
    "date": "2026-12-02",
    "first_name": "Paul",
    "last_name": "Musterkötter",
    "member_id": 38350,
    "units": "Reiterzug Hufeisen"
   },
   {
    "age": 26,
    "date": "2026-12-06",
    "first_name": "Greta",
    "last_name": "Ausdenk",
    "member_id": 38222,
    "units": "Grenadierzug Treue Kameraden"
   },
   {
    "age": 45,
    "date": "2026-12-06",
    "first_name": "Dennis",
    "last_name": "Ausgedachtler",
    "member_id": 38321,
    "units": "Batterie Pulverdampf"
   },
   {
    "age": 43,
    "date": "2026-12-06",
    "first_name": "Viktor",
    "last_name": "Fiktiwski",
    "member_id": 38268,
    "units": "Jägerzug Hörnerklang"
   },
   {
    "age": 55,
    "date": "2026-12-07",
    "first_name": "Julia",
    "last_name": "Probst-Erfunden",
    "member_id": 38401,
    "units": "Tambour"
   },
   {
    "age": 72,
    "date": "2026-12-09",
    "first_name": "Sven",
    "last_name": "Beispielhoff",
    "member_id": 38405,
    "units": "Tambour"
   },
   {
    "age": 55,
    "date": "2026-12-10",
    "first_name": "Robert",
    "last_name": "Modellhaus",
    "member_id": 38419,
    "units": ""
   },
   {
    "age": 52,
    "date": "2026-12-10",
    "first_name": "Felix",
    "last_name": "Simulanski",
    "member_id": 38270,
    "units": "Jägerzug Hörnerklang"
   },
   {
    "age": 47,
    "date": "2026-12-11",
    "first_name": "Klara",
    "last_name": "Probandt",
    "member_id": 38303,
    "units": "Zug Gut Schuss"
   },
   {
    "age": 35,
    "date": "2026-12-14",
    "first_name": "Robert",
    "last_name": "Beispielhoff",
    "member_id": 38411,
    "units": ""
   },
   {
    "age": 49,
    "date": "2026-12-14",
    "first_name": "Ingo",
    "last_name": "Fiktiwski",
    "member_id": 38377,
    "units": "Zug Zehner"
   },
   {
    "age": 60,
    "date": "2026-12-16",
    "first_name": "Klara",
    "last_name": "Beispielhoff",
    "member_id": 38393,
    "units": "Tambour"
   },
   {
    "age": 72,
    "date": "2026-12-18",
    "first_name": "Walter",
    "last_name": "Annahmer",
    "member_id": 38231,
    "units": "Grenadierzug Frohsinn"
   },
   {
    "age": 41,
    "date": "2026-12-19",
    "first_name": "Ludwig",
    "last_name": "Schablonenkamp",
    "member_id": 38313,
    "units": "Batterie Donnerhall"
   },
   {
    "age": 42,
    "date": "2026-12-19",
    "first_name": "Mia",
    "last_name": "Schablonenkamp",
    "member_id": 38251,
    "units": "Jägerzug Waldeslust"
   },
   {
    "age": 70,
    "date": "2026-12-22",
    "first_name": "Gregor",
    "last_name": "Platzhalter-Berg",
    "member_id": 38318,
    "units": "Batterie Donnerhall"
   },
   {
    "age": 36,
    "date": "2026-12-23",
    "first_name": "Bruno",
    "last_name": "Simulanski",
    "member_id": 38283,
    "units": "Jägerzug Edelweiß"
   },
   {
    "age": 38,
    "date": "2026-12-24",
    "first_name": "Walter",
    "last_name": "Platzhalter-Berg",
    "member_id": 38203,
    "units": "Grenadierzug Eichenlaub"
   },
   {
    "age": 62,
    "date": "2026-12-25",
    "first_name": "Britta",
    "last_name": "Musterkötter",
    "member_id": 38360,
    "units": "Zug Ins Schwarze"
   },
   {
    "age": 42,
    "date": "2026-12-26",
    "first_name": "Mia",
    "last_name": "Erdachtberg",
    "member_id": 38233,
    "units": "Jägerzug Grünröcke"
   },
   {
    "age": 32,
    "date": "2026-12-27",
    "first_name": "Malte",
    "last_name": "Musterkötter",
    "member_id": 38254,
    "units": "Jägerzug Waldeslust"
   },
   {
    "age": 63,
    "date": "2027-01-02",
    "first_name": "Albert",
    "last_name": "Simulanski",
    "member_id": 38397,
    "units": "Tambour"
   },
   {
    "age": 18,
    "date": "2027-01-03",
    "first_name": "Walter",
    "last_name": "Ausgedachtler",
    "member_id": 38211,
    "units": "Grenadierzug Eichenlaub"
   },
   {
    "age": 46,
    "date": "2027-01-03",
    "first_name": "Nils",
    "last_name": "Testermann",
    "member_id": 38285,
    "units": "Jägerzug Edelweiß"
   },
   {
    "age": 35,
    "date": "2027-01-04",
    "first_name": "Kurt",
    "last_name": "Annahmer",
    "member_id": 38317,
    "units": "Batterie Donnerhall"
   },
   {
    "age": 41,
    "date": "2027-01-06",
    "first_name": "Yannick",
    "last_name": "Beispielhoff",
    "member_id": 38293,
    "units": "Zug Fröhliche Runde"
   },
   {
    "age": 80,
    "date": "2027-01-07",
    "first_name": "Dana",
    "last_name": "Musterkötter",
    "member_id": 38371,
    "units": "Zug Zehner"
   },
   {
    "age": 28,
    "date": "2027-01-08",
    "first_name": "Eva",
    "last_name": "Musterkötter",
    "member_id": 38347,
    "units": "Reiterzug Hufeisen"
   },
   {
    "age": 38,
    "date": "2027-01-10",
    "first_name": "Anke",
    "last_name": "Entwurfner",
    "member_id": 38421,
    "units": ""
   },
   {
    "age": 69,
    "date": "2027-01-14",
    "first_name": "Greta",
    "last_name": "Musterfeld",
    "member_id": 38292,
    "units": "Zug Fröhliche Runde"
   },
   {
    "age": 55,
    "date": "2027-01-18",
    "first_name": "Nils",
    "last_name": "Modellhaus",
    "member_id": 38235,
    "units": "Jägerzug Grünröcke"
   },
   {
    "age": 55,
    "date": "2027-01-18",
    "first_name": "Gregor",
    "last_name": "Platzhalter-Berg",
    "member_id": 38253,
    "units": "Jägerzug Waldeslust"
   },
   {
    "age": 43,
    "date": "2027-01-20",
    "first_name": "Dennis",
    "last_name": "Vorlagenberg",
    "member_id": 38359,
    "units": "Zug Ins Schwarze"
   },
   {
    "age": 32,
    "date": "2027-01-21",
    "first_name": "Hannes",
    "last_name": "Testermann",
    "member_id": 38324,
    "units": "Batterie Pulverdampf"
   },
   {
    "age": 78,
    "date": "2027-01-23",
    "first_name": "Ingo",
    "last_name": "Probandt",
    "member_id": 38403,
    "units": "Tambour"
   },
   {
    "age": 59,
    "date": "2027-01-24",
    "first_name": "Klara",
    "last_name": "Vorlagenberg",
    "member_id": 38280,
    "units": "Jägerzug Edelweiß"
   },
   {
    "age": 65,
    "date": "2027-01-26",
    "first_name": "Oskar",
    "last_name": "Vorlagenberg",
    "member_id": 38241,
    "units": "Jägerzug Grünröcke"
   },
   {
    "age": 73,
    "date": "2027-01-27",
    "first_name": "Ida",
    "last_name": "Musterkötter",
    "member_id": 38307,
    "units": "Batterie Donnerhall"
   },
   {
    "age": 61,
    "date": "2027-01-27",
    "first_name": "Nils",
    "last_name": "Musterkötter",
    "member_id": 38224,
    "units": "Grenadierzug Treue Kameraden"
   },
   {
    "age": 59,
    "date": "2027-01-27",
    "first_name": "Svenja",
    "last_name": "Testermann",
    "member_id": 38305,
    "units": "Zug Gut Schuss"
   }
  ],
  "von": "2026-12-02"
 }
]

export const jubilaeen: (JubileeList)[] = [
 {
  "bis": "2027-12-02",
  "results": [
   {
    "birth_date": "1956-04-28",
    "date": "2027-02-01",
    "first_name": "Sven",
    "kind": "club",
    "last_name": "Simulanski",
    "member_id": 38346,
    "member_number": null,
    "organization": "Schützenverein Musterstadt 1823 e.V.",
    "organization_label": "Verein",
    "organization_short": "SV Musterstadt",
    "precision": "day",
    "units": "Reiterzug Hufeisen",
    "years": 50
   },
   {
    "birth_date": "1945-03-12",
    "date": "2027-03-01",
    "first_name": "Nils",
    "kind": "club",
    "last_name": "Exemplarius",
    "member_id": 38227,
    "member_number": null,
    "organization": "Schützenverein Musterstadt 1823 e.V.",
    "organization_label": "Verein",
    "organization_short": "SV Musterstadt",
    "precision": "day",
    "units": "Grenadierzug Frohsinn",
    "years": 60
   },
   {
    "birth_date": "1947-05-22",
    "date": "2027-04-01",
    "first_name": "Paula",
    "kind": "club",
    "last_name": "Ausgedachtler",
    "member_id": 38291,
    "member_number": null,
    "organization": "Schützenverein Musterstadt 1823 e.V.",
    "organization_label": "Verein",
    "organization_short": "SV Musterstadt",
    "precision": "day",
    "units": "Zug Fröhliche Runde",
    "years": 40
   },
   {
    "birth_date": "1954-01-27",
    "date": "2027-04-01",
    "first_name": "Ida",
    "kind": "club",
    "last_name": "Musterkötter",
    "member_id": 38307,
    "member_number": null,
    "organization": "Schützenverein Musterstadt 1823 e.V.",
    "organization_label": "Verein",
    "organization_short": "SV Musterstadt",
    "precision": "day",
    "units": "Batterie Donnerhall",
    "years": 50
   },
   {
    "birth_date": "1953-05-04",
    "date": "2027-05-01",
    "first_name": "Oskar",
    "kind": "club",
    "last_name": "Vorlagenberg",
    "member_id": 38362,
    "member_number": null,
    "organization": "Schützenverein Musterstadt 1823 e.V.",
    "organization_label": "Verein",
    "organization_short": "SV Musterstadt",
    "precision": "day",
    "units": "Zug Ins Schwarze",
    "years": 50
   },
   {
    "birth_date": "1984-06-27",
    "date": "2027-08-01",
    "first_name": "Carsten",
    "kind": "club",
    "last_name": "Simulanski",
    "member_id": 38322,
    "member_number": null,
    "organization": "Schützenverein Musterstadt 1823 e.V.",
    "organization_label": "Verein",
    "organization_short": "SV Musterstadt",
    "precision": "day",
    "units": "Batterie Pulverdampf",
    "years": 10
   },
   {
    "birth_date": "1992-06-19",
    "date": "2027-09-01",
    "first_name": "Malte",
    "kind": "club",
    "last_name": "Probst-Erfunden",
    "member_id": 38355,
    "member_number": null,
    "organization": "Schützenverein Musterstadt 1823 e.V.",
    "organization_label": "Verein",
    "organization_short": "SV Musterstadt",
    "precision": "day",
    "units": "Zug Ins Schwarze",
    "years": 10
   },
   {
    "birth_date": "1975-11-26",
    "date": "2027-10-01",
    "first_name": "Albert",
    "kind": "club",
    "last_name": "Modellhaus",
    "member_id": 38286,
    "member_number": null,
    "organization": "Schützenverein Musterstadt 1823 e.V.",
    "organization_label": "Verein",
    "organization_short": "SV Musterstadt",
    "precision": "day",
    "units": "Zug Fröhliche Runde",
    "years": 25
   }
  ],
  "von": "2026-12-02"
 }
]

export const liste: (FieldDefinition[])[] = [
 [
  {
   "choices": [],
   "federation_wide": false,
   "field_type": "text",
   "help_text": "",
   "id": 268,
   "in_use": true,
   "inherited": false,
   "is_archived": false,
   "key": "auszeichnung",
   "label": "Auszeichnung",
   "owner_name": "SV Musterstadt",
   "repeatable": true,
   "sort_order": 0,
   "subfields": [
    {
     "choices": [],
     "key": "bezeichnung",
     "label": "Bezeichnung",
     "type": "text"
    },
    {
     "choices": [],
     "key": "datum",
     "label": "Datum",
     "type": "date"
    }
   ],
   "version": 1
  },
  {
   "choices": [],
   "federation_wide": false,
   "field_type": "text",
   "help_text": "",
   "id": 270,
   "in_use": true,
   "inherited": false,
   "is_archived": false,
   "key": "ehrennadel",
   "label": "Ehrennadel",
   "owner_name": "SV Musterstadt",
   "repeatable": true,
   "sort_order": 0,
   "subfields": [
    {
     "choices": [],
     "key": "bezeichnung",
     "label": "Bezeichnung",
     "type": "text"
    },
    {
     "choices": [
      "Bronze",
      "Silber",
      "Gold"
     ],
     "key": "stufe",
     "label": "Stufe",
     "type": "choice"
    },
    {
     "choices": [],
     "key": "datum",
     "label": "Datum",
     "type": "date"
    }
   ],
   "version": 1
  },
  {
   "choices": [
    "46",
    "48",
    "50",
    "52",
    "54",
    "56",
    "58"
   ],
   "federation_wide": false,
   "field_type": "choice",
   "help_text": "",
   "id": 269,
   "in_use": false,
   "inherited": false,
   "is_archived": false,
   "key": "uniformgroesse",
   "label": "Uniformgröße",
   "owner_name": "SV Musterstadt",
   "repeatable": false,
   "sort_order": 0,
   "subfields": [],
   "version": 1
  }
 ]
]

export const nutzung: (FieldUsage)[] = [
 {
  "deletable": false,
  "is_archived": false,
  "value_count": 30
 }
]

export const werte: (MemberField[])[] = [
 [
  {
   "definition": {
    "choices": [],
    "federation_wide": false,
    "field_type": "text",
    "help_text": "",
    "id": 268,
    "in_use": true,
    "inherited": false,
    "is_archived": false,
    "key": "auszeichnung",
    "label": "Auszeichnung",
    "owner_name": "SV Musterstadt",
    "repeatable": true,
    "sort_order": 0,
    "subfields": [
     {
      "choices": [],
      "key": "bezeichnung",
      "label": "Bezeichnung",
      "type": "text"
     },
     {
      "choices": [],
      "key": "datum",
      "label": "Datum",
      "type": "date"
     }
    ],
    "version": 1
   },
   "value": []
  },
  {
   "definition": {
    "choices": [],
    "federation_wide": false,
    "field_type": "text",
    "help_text": "",
    "id": 270,
    "in_use": true,
    "inherited": false,
    "is_archived": false,
    "key": "ehrennadel",
    "label": "Ehrennadel",
    "owner_name": "SV Musterstadt",
    "repeatable": true,
    "sort_order": 0,
    "subfields": [
     {
      "choices": [],
      "key": "bezeichnung",
      "label": "Bezeichnung",
      "type": "text"
     },
     {
      "choices": [
       "Bronze",
       "Silber",
       "Gold"
      ],
      "key": "stufe",
      "label": "Stufe",
      "type": "choice"
     },
     {
      "choices": [],
      "key": "datum",
      "label": "Datum",
      "type": "date"
     }
    ],
    "version": 1
   },
   "value": [
    {
     "bezeichnung": "Nadel",
     "datum": "2020-05-01",
     "stufe": "Silber"
    }
   ]
  },
  {
   "definition": {
    "choices": [
     "46",
     "48",
     "50",
     "52",
     "54",
     "56",
     "58"
    ],
    "federation_wide": false,
    "field_type": "choice",
    "help_text": "",
    "id": 269,
    "in_use": false,
    "inherited": false,
    "is_archived": false,
    "key": "uniformgroesse",
    "label": "Uniformgröße",
    "owner_name": "SV Musterstadt",
    "repeatable": false,
    "sort_order": 0,
    "subfields": [],
    "version": 1
   },
   "value": null
  }
 ]
]
