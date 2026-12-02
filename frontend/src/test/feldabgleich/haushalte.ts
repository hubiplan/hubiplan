// Erzeugt von scripts/feldabgleich.mjs aus backend/config/feldabgleich, nicht von Hand ändern.
// Echte Antworten des Servers (Demoverein, erfundene Daten). Meldet die Typprüfung
// hier einen Fehler, passen Server und Typ nicht zusammen: den Typ in
// src/api/households.ts anpassen (oder den Server).
import type { Household, HouseholdFeeRule, HouseholdPayerData, HouseholdSuggestions } from '../../api/households.ts'

export const haushalt: (Household)[] = [
 {
  "created_at": "2026-12-02T08:22:25.569336+01:00",
  "id": 7,
  "kind": "family",
  "members": [
   {
    "birth_date": "2003-07-08",
    "current": true,
    "first_name": "Anke",
    "last_name": "Annahmer",
    "link": 11,
    "membership": 38976,
    "pays_via": true,
    "role": "adult",
    "title": "",
    "valid_from": "2025-01-01",
    "valid_until": null
   },
   {
    "birth_date": "1996-11-08",
    "current": true,
    "first_name": "Carsten",
    "last_name": "Annahmer",
    "link": 12,
    "membership": 39062,
    "pays_via": true,
    "role": "child",
    "title": "",
    "valid_from": "2025-01-01",
    "valid_until": null
   }
  ],
  "name": "Familie Beispiel",
  "note": "",
  "updated_at": "2026-12-02T08:22:25.569348+01:00",
  "version": 1
 }
]

export const liste: (Household[])[] = [
 [
  {
   "created_at": "2026-12-02T08:22:25.569336+01:00",
   "id": 7,
   "kind": "family",
   "members": [
    {
     "birth_date": "2003-07-08",
     "current": true,
     "first_name": "Anke",
     "last_name": "Annahmer",
     "link": 11,
     "membership": 38976,
     "pays_via": true,
     "role": "adult",
     "title": "",
     "valid_from": "2025-01-01",
     "valid_until": null
    },
    {
     "birth_date": "1996-11-08",
     "current": true,
     "first_name": "Carsten",
     "last_name": "Annahmer",
     "link": 12,
     "membership": 39062,
     "pays_via": true,
     "role": "child",
     "title": "",
     "valid_from": "2025-01-01",
     "valid_until": null
    }
   ],
   "name": "Familie Beispiel",
   "note": "",
   "updated_at": "2026-12-02T08:22:25.569348+01:00",
   "version": 1
  },
  {
   "created_at": "2026-12-02T08:22:25.748955+01:00",
   "id": 8,
   "kind": "company",
   "members": [],
   "name": "Muster GmbH",
   "note": "Sponsor",
   "updated_at": "2026-12-02T08:22:25.748965+01:00",
   "version": 1
  }
 ]
]

export const regeln: (HouseholdFeeRule[])[] = [
 [
  {
   "adult_required": false,
   "amount": "100.00",
   "kind": "family",
   "min_persons": 2,
   "mode": "cap",
   "second_percent": "0.00",
   "third_percent": "0.00",
   "version": 1
  },
  {
   "adult_required": false,
   "amount": null,
   "kind": "company",
   "min_persons": 2,
   "mode": "none",
   "second_percent": "0.00",
   "third_percent": "0.00"
  }
 ]
]

export const vorschlaege: (HouseholdSuggestions)[] = [
 {
  "missing_address": [],
  "suggestions": [
   {
    "city": "Musterstadt",
    "members": [
     {
      "birth_date": "1952-05-25",
      "first_name": "Ida",
      "household": null,
      "id": 38873,
      "last_name": "Ausgedachtler"
     },
     {
      "birth_date": "2006-08-27",
      "first_name": "Hannes",
      "household": null,
      "id": 39012,
      "last_name": "Modellhaus"
     }
    ],
    "name": "Familie Ausgedachtler / Modellhaus",
    "postal_code": "12345",
    "street": "Am Marktplatz 15"
   },
   {
    "city": "Musterstadt",
    "members": [
     {
      "birth_date": "1978-03-13",
      "first_name": "Eva",
      "household": null,
      "id": 38875,
      "last_name": "Probandt"
     },
     {
      "birth_date": "2004-08-13",
      "first_name": "Ulrich",
      "household": null,
      "id": 39025,
      "last_name": "Vorlagenberg"
     }
    ],
    "name": "Familie Probandt / Vorlagenberg",
    "postal_code": "12345",
    "street": "Am Marktplatz 4"
   },
   {
    "city": "Musterstadt",
    "members": [
     {
      "birth_date": "1967-12-01",
      "first_name": "Viktor",
      "household": null,
      "id": 38880,
      "last_name": "Probst-Erfunden"
     },
     {
      "birth_date": "1996-11-08",
      "first_name": "Carsten",
      "household": 7,
      "id": 39062,
      "last_name": "Annahmer"
     }
    ],
    "name": "Familie Annahmer / Probst-Erfunden",
    "postal_code": "12345",
    "street": "Lindenallee 9"
   },
   {
    "city": "Musterstadt",
    "members": [
     {
      "birth_date": "2005-11-16",
      "first_name": "Emil",
      "household": null,
      "id": 38881,
      "last_name": "Annahmer"
     },
     {
      "birth_date": "1998-07-18",
      "first_name": "Hannes",
      "household": null,
      "id": 38886,
      "last_name": "Exemplarius"
     }
    ],
    "name": "Familie Annahmer / Exemplarius",
    "postal_code": "12345",
    "street": "Schützenstraße 16"
   },
   {
    "city": "Musterstadt",
    "members": [
     {
      "birth_date": "1953-06-10",
      "first_name": "Jakob",
      "household": null,
      "id": 38882,
      "last_name": "Pseudonymer"
     },
     {
      "birth_date": "2001-08-02",
      "first_name": "Klara",
      "household": null,
      "id": 38929,
      "last_name": "Probandt"
     },
     {
      "birth_date": "1992-11-11",
      "first_name": "Sven",
      "household": null,
      "id": 39075,
      "last_name": "Ausgedachtler"
     }
    ],
    "name": "Familie Ausgedachtler / Probandt / Pseudonymer",
    "postal_code": "12345",
    "street": "Kirchstraße 26"
   },
   {
    "city": "Musterstadt",
    "members": [
     {
      "birth_date": "1992-03-19",
      "first_name": "Viktor",
      "household": null,
      "id": 38889,
      "last_name": "Pseudonymer"
     },
     {
      "birth_date": "1962-05-27",
      "first_name": "Kurt",
      "household": null,
      "id": 39019,
      "last_name": "Pseudonymer"
     },
     {
      "birth_date": "1960-07-05",
      "first_name": "Viktor",
      "household": null,
      "id": 39055,
      "last_name": "Modellhaus"
     }
    ],
    "name": "Familie Modellhaus / Pseudonymer",
    "postal_code": "12345",
    "street": "Am Bach 12"
   },
   {
    "city": "Musterstadt",
    "members": [
     {
      "birth_date": "2000-12-06",
      "first_name": "Greta",
      "household": null,
      "id": 38890,
      "last_name": "Ausdenk"
     },
     {
      "birth_date": "1996-02-05",
      "first_name": "Julia",
      "household": null,
      "id": 38935,
      "last_name": "Musterkötter"
     }
    ],
    "name": "Familie Ausdenk / Musterkötter",
    "postal_code": "12345",
    "street": "Mühlenweg 54"
   },
   {
    "city": "Musterstadt",
    "members": [
     {
      "birth_date": "2002-11-09",
      "first_name": "Nora",
      "household": null,
      "id": 38893,
      "last_name": "Beispielhoff"
     },
     {
      "birth_date": "1953-05-21",
      "first_name": "Jakob",
      "household": null,
      "id": 38932,
      "last_name": "Entwurfner"
     }
    ],
    "name": "Familie Beispielhoff / Entwurfner",
    "postal_code": "12345",
    "street": "Am Marktplatz 31"
   },
   {
    "city": "Musterstadt",
    "members": [
     {
      "birth_date": "1948-03-21",
      "first_name": "Timo",
      "household": null,
      "id": 38900,
      "last_name": "Probst-Erfunden"
     },
     {
      "birth_date": "2006-03-03",
      "first_name": "Carsten",
      "household": null,
      "id": 39033,
      "last_name": "Musterkötter"
     },
     {
      "birth_date": "1951-08-09",
      "first_name": "Rita",
      "household": null,
      "id": 39068,
      "last_name": "Fiktiwski"
     }
    ],
    "name": "Familie Fiktiwski / Musterkötter / Probst-Erfunden",
    "postal_code": "12345",
    "street": "Lindenallee 12"
   },
   {
    "city": "Musterstadt",
    "members": [
     {
      "birth_date": "1984-12-26",
      "first_name": "Mia",
      "household": null,
      "id": 38901,
      "last_name": "Erdachtberg"
     },
     {
      "birth_date": "1991-12-14",
      "first_name": "Robert",
      "household": null,
      "id": 39079,
      "last_name": "Beispielhoff"
     }
    ],
    "name": "Familie Beispielhoff / Erdachtberg",
    "postal_code": "12345",
    "street": "Mühlenweg 50"
   },
   {
    "city": "Musterstadt",
    "members": [
     {
      "birth_date": "1964-02-16",
      "first_name": "Nils",
      "household": null,
      "id": 38902,
      "last_name": "Probst-Erfunden"
     },
     {
      "birth_date": "1986-02-14",
      "first_name": "Oskar",
      "household": null,
      "id": 38974,
      "last_name": "Beispielhoff"
     }
    ],
    "name": "Familie Beispielhoff / Probst-Erfunden",
    "postal_code": "12345",
    "street": "Mühlenweg 68"
   },
   {
    "city": "Musterstadt",
    "members": [
     {
      "birth_date": "1959-06-06",
      "first_name": "Ludwig",
      "household": null,
      "id": 38904,
      "last_name": "Beispielhoff"
     },
     {
      "birth_date": "1955-03-17",
      "first_name": "Nils",
      "household": null,
      "id": 38940,
      "last_name": "Annahmer"
     },
     {
      "birth_date": "1958-11-04",
      "first_name": "Malte",
      "household": null,
      "id": 38943,
      "last_name": "Platzhalter-Berg"
     }
    ],
    "name": "Familie Annahmer / Beispielhoff / Platzhalter-Berg",
    "postal_code": "12345",
    "street": "Am Marktplatz 32"
   },
   {
    "city": "Musterstadt",
    "members": [
     {
      "birth_date": "1985-09-04",
      "first_name": "Dennis",
      "household": null,
      "id": 38906,
      "last_name": "Pseudonymer"
     },
     {
      "birth_date": "2005-03-27",
      "first_name": "Luise",
      "household": null,
      "id": 38945,
      "last_name": "Vorlagenberg"
     }
    ],
    "name": "Familie Pseudonymer / Vorlagenberg",
    "postal_code": "12345",
    "street": "Lindenallee 57"
   },
   {
    "city": "Musterstadt",
    "members": [
     {
      "birth_date": "1962-01-26",
      "first_name": "Oskar",
      "household": null,
      "id": 38909,
      "last_name": "Vorlagenberg"
     },
     {
      "birth_date": "1956-08-27",
      "first_name": "Sven",
      "household": null,
      "id": 38912,
      "last_name": "Musterkötter"
     }
    ],
    "name": "Familie Musterkötter / Vorlagenberg",
    "postal_code": "12345",
    "street": "Am Bach 13"
   },
   {
    "city": "Musterstadt",
    "members": [
     {
      "birth_date": "1965-04-08",
      "first_name": "Sven",
      "household": null,
      "id": 38910,
      "last_name": "Exemplarius"
     },
     {
      "birth_date": "1992-02-08",
      "first_name": "Timo",
      "household": null,
      "id": 38911,
      "last_name": "Probandt"
     }
    ],
    "name": "Familie Exemplarius / Probandt",
    "postal_code": "12345",
    "street": "Am Bach 29"
   },
   {
    "city": "Musterstadt",
    "members": [
     {
      "birth_date": "1998-08-21",
      "first_name": "Klara",
      "household": null,
      "id": 38917,
      "last_name": "Ausgedachtler"
     },
     {
      "birth_date": "2000-08-09",
      "first_name": "Emil",
      "household": null,
      "id": 38944,
      "last_name": "Simulanski"
     }
    ],
    "name": "Familie Ausgedachtler / Simulanski",
    "postal_code": "12345",
    "street": "Kirchstraße 62"
   },
   {
    "city": "Musterstadt",
    "members": [
     {
      "birth_date": "1986-05-28",
      "first_name": "Felix",
      "household": null,
      "id": 38918,
      "last_name": "Ausdenk"
     },
     {
      "birth_date": "1981-04-08",
      "first_name": "Luise",
      "household": null,
      "id": 39049,
      "last_name": "Probst-Erfunden"
     }
    ],
    "name": "Familie Ausdenk / Probst-Erfunden",
    "postal_code": "12345",
    "street": "Mühlenweg 59"
   },
   {
    "city": "Musterstadt",
    "members": [
     {
      "birth_date": "1978-06-16",
      "first_name": "Hannes",
      "household": null,
      "id": 38928,
      "last_name": "Ausgedachtler"
     },
     {
      "birth_date": "2004-03-17",
      "first_name": "Sven",
      "household": null,
      "id": 39058,
      "last_name": "Entwurfner"
     }
    ],
    "name": "Familie Ausgedachtler / Entwurfner",
    "postal_code": "12345",
    "street": "Schützenstraße 43"
   },
   {
    "city": "Musterstadt",
    "members": [
     {
      "birth_date": "1983-12-06",
      "first_name": "Viktor",
      "household": null,
      "id": 38936,
      "last_name": "Fiktiwski"
     },
     {
      "birth_date": "1972-07-03",
      "first_name": "Gregor",
      "household": null,
      "id": 39038,
      "last_name": "Testermann"
     }
    ],
    "name": "Familie Fiktiwski / Testermann",
    "postal_code": "12345",
    "street": "Mühlenweg 15"
   },
   {
    "city": "Musterstadt",
    "members": [
     {
      "birth_date": "1974-08-05",
      "first_name": "Hanna",
      "household": null,
      "id": 38937,
      "last_name": "Exemplarius"
     },
     {
      "birth_date": "1958-01-14",
      "first_name": "Greta",
      "household": null,
      "id": 38960,
      "last_name": "Musterfeld"
     }
    ],
    "name": "Familie Exemplarius / Musterfeld",
    "postal_code": "12345",
    "street": "Lindenallee 46"
   },
   {
    "city": "Musterstadt",
    "members": [
     {
      "birth_date": "1968-01-24",
      "first_name": "Klara",
      "household": null,
      "id": 38948,
      "last_name": "Vorlagenberg"
     },
     {
      "birth_date": "1977-09-10",
      "first_name": "Emil",
      "household": null,
      "id": 38998,
      "last_name": "Platzhalter-Berg"
     }
    ],
    "name": "Familie Platzhalter-Berg / Vorlagenberg",
    "postal_code": "12345",
    "street": "Mühlenweg 14"
   },
   {
    "city": "Musterstadt",
    "members": [
     {
      "birth_date": "1965-04-12",
      "first_name": "Ingo",
      "household": null,
      "id": 38949,
      "last_name": "Probandt"
     },
     {
      "birth_date": "1985-08-22",
      "first_name": "Sven",
      "household": null,
      "id": 39037,
      "last_name": "Vorlagenberg"
     },
     {
      "birth_date": "2006-08-28",
      "first_name": "Albert",
      "household": null,
      "id": 39084,
      "last_name": "Pseudonymer"
     }
    ],
    "name": "Familie Probandt / Pseudonymer / Vorlagenberg",
    "postal_code": "12345",
    "street": "Lindenallee 14"
   },
   {
    "city": "Musterstadt",
    "members": [
     {
      "birth_date": "1971-09-28",
      "first_name": "Rita",
      "household": null,
      "id": 38952,
      "last_name": "Entwurfner"
     },
     {
      "birth_date": "1989-08-25",
      "first_name": "Carsten",
      "household": null,
      "id": 39054,
      "last_name": "Entwurfner"
     }
    ],
    "name": "Familie Entwurfner",
    "postal_code": "12345",
    "street": "Lindenallee 31"
   },
   {
    "city": "Musterstadt",
    "members": [
     {
      "birth_date": "1975-11-26",
      "first_name": "Albert",
      "household": null,
      "id": 38954,
      "last_name": "Modellhaus"
     },
     {
      "birth_date": "1989-11-18",
      "first_name": "Ingo",
      "household": null,
      "id": 38964,
      "last_name": "Modellhaus"
     }
    ],
    "name": "Familie Modellhaus",
    "postal_code": "12345",
    "street": "Schützenstraße 7"
   },
   {
    "city": "Musterstadt",
    "members": [
     {
      "birth_date": "1964-04-06",
      "first_name": "Ludwig",
      "household": null,
      "id": 38957,
      "last_name": "Schablonenkamp"
     },
     {
      "birth_date": "1949-01-23",
      "first_name": "Ingo",
      "household": null,
      "id": 39071,
      "last_name": "Probandt"
     }
    ],
    "name": "Familie Probandt / Schablonenkamp",
    "postal_code": "12345",
    "street": "Am Bach 66"
   },
   {
    "city": "Musterstadt",
    "members": [
     {
      "birth_date": "1986-02-22",
      "first_name": "Britta",
      "household": null,
      "id": 38968,
      "last_name": "Musterfeld"
     },
     {
      "birth_date": "2001-04-11",
      "first_name": "Felix",
      "household": null,
      "id": 38996,
      "last_name": "Fiktiwski"
     }
    ],
    "name": "Familie Fiktiwski / Musterfeld",
    "postal_code": "12345",
    "street": "Mühlenweg 49"
   },
   {
    "city": "Musterstadt",
    "members": [
     {
      "birth_date": "1981-10-25",
      "first_name": "Carsten",
      "household": null,
      "id": 38969,
      "last_name": "Musterfeld"
     },
     {
      "birth_date": "1945-03-07",
      "first_name": "Julia",
      "household": null,
      "id": 38999,
      "last_name": "Skizzenbach"
     }
    ],
    "name": "Familie Musterfeld / Skizzenbach",
    "postal_code": "12345",
    "street": "Lindenallee 70"
   },
   {
    "city": "Musterstadt",
    "members": [
     {
      "birth_date": "2007-03-11",
      "first_name": "Ingo",
      "household": null,
      "id": 38970,
      "last_name": "Schablonenkamp"
     },
     {
      "birth_date": "1948-02-05",
      "first_name": "Hannes",
      "household": null,
      "id": 38987,
      "last_name": "Erdachtberg"
     }
    ],
    "name": "Familie Erdachtberg / Schablonenkamp",
    "postal_code": "12345",
    "street": "Am Bach 34"
   },
   {
    "city": "Musterstadt",
    "members": [
     {
      "birth_date": "1960-06-04",
      "first_name": "Britta",
      "household": null,
      "id": 38979,
      "last_name": "Probandt"
     },
     {
      "birth_date": "1947-01-07",
      "first_name": "Dana",
      "household": null,
      "id": 39039,
      "last_name": "Musterkötter"
     }
    ],
    "name": "Familie Musterkötter / Probandt",
    "postal_code": "12345",
    "street": "Am Bach 58"
   },
   {
    "city": "Musterstadt",
    "members": [
     {
      "birth_date": "1970-07-27",
      "first_name": "Nils",
      "household": null,
      "id": 38984,
      "last_name": "Entwurfner"
     },
     {
      "birth_date": "1953-05-04",
      "first_name": "Oskar",
      "household": null,
      "id": 39030,
      "last_name": "Vorlagenberg"
     }
    ],
    "name": "Familie Entwurfner / Vorlagenberg",
    "postal_code": "12345",
    "street": "Mühlenweg 28"
   },
   {
    "city": "Musterstadt",
    "members": [
     {
      "birth_date": "1992-01-04",
      "first_name": "Kurt",
      "household": null,
      "id": 38985,
      "last_name": "Annahmer"
     },
     {
      "birth_date": "1945-09-18",
      "first_name": "Ida",
      "household": null,
      "id": 39011,
      "last_name": "Vorlagenberg"
     }
    ],
    "name": "Familie Annahmer / Vorlagenberg",
    "postal_code": "12345",
    "street": "Am Marktplatz 30"
   },
   {
    "city": "Musterstadt",
    "members": [
     {
      "birth_date": "1988-07-01",
      "first_name": "Paul",
      "household": null,
      "id": 39004,
      "last_name": "Entwurfner"
     },
     {
      "birth_date": "1978-04-06",
      "first_name": "Walter",
      "household": null,
      "id": 39035,
      "last_name": "Testermann"
     }
    ],
    "name": "Familie Entwurfner / Testermann",
    "postal_code": "12345",
    "street": "Schützenstraße 52"
   },
   {
    "city": "Musterstadt",
    "members": [
     {
      "birth_date": "1991-05-18",
      "first_name": "Carsten",
      "household": null,
      "id": 39006,
      "last_name": "Schablonenkamp"
     },
     {
      "birth_date": "2002-06-23",
      "first_name": "Hannes",
      "household": null,
      "id": 39043,
      "last_name": "Ausgedachtler"
     }
    ],
    "name": "Familie Ausgedachtler / Schablonenkamp",
    "postal_code": "12345",
    "street": "Kirchstraße 73"
   },
   {
    "city": "Musterstadt",
    "members": [
     {
      "birth_date": "1971-03-25",
      "first_name": "Paula",
      "household": null,
      "id": 39007,
      "last_name": "Testermann"
     },
     {
      "birth_date": "1960-03-27",
      "first_name": "Ludwig",
      "household": null,
      "id": 39076,
      "last_name": "Vorlagenberg"
     }
    ],
    "name": "Familie Testermann / Vorlagenberg",
    "postal_code": "12345",
    "street": "Kirchstraße 60"
   },
   {
    "city": "Musterstadt",
    "members": [
     {
      "birth_date": "1991-06-25",
      "first_name": "Klara",
      "household": null,
      "id": 39042,
      "last_name": "Platzhalter-Berg"
     },
     {
      "birth_date": "1971-12-10",
      "first_name": "Robert",
      "household": null,
      "id": 39087,
      "last_name": "Modellhaus"
     }
    ],
    "name": "Familie Modellhaus / Platzhalter-Berg",
    "postal_code": "12345",
    "street": "Am Bach 22"
   },
   {
    "city": "Musterstadt",
    "members": [
     {
      "birth_date": "1978-03-14",
      "first_name": "Vera",
      "household": null,
      "id": 39090,
      "last_name": "Vorstand"
     },
     {
      "birth_date": "1979-03-14",
      "first_name": "Karl",
      "household": null,
      "id": 39091,
      "last_name": "Kassenprüfer"
     },
     {
      "birth_date": "1983-03-14",
      "first_name": "Sonja",
      "household": null,
      "id": 39092,
      "last_name": "Schreiber"
     }
    ],
    "name": "Familie Kassenprüfer / Schreiber / Vorstand",
    "postal_code": "12345",
    "street": "Am Schützenplatz 3"
   }
  ]
 }
]

export const zahler: (HouseholdPayerData)[] = [
 {
  "household": 7,
  "mandates": [],
  "payer": {
   "attention": "",
   "city": "",
   "country": "",
   "email": "",
   "kind": "member",
   "leitweg_id": "",
   "membership": 38976,
   "membership_name": "Anke Annahmer",
   "name": "",
   "order_reference": "",
   "partner": null,
   "partner_name": "",
   "postal_code": "",
   "street": ""
  }
 },
 {
  "household": 8,
  "mandates": [],
  "payer": null
 }
]
