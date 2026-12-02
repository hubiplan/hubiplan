// Erzeugt von scripts/feldabgleich.mjs aus backend/config/feldabgleich, nicht von Hand ändern.
// Echte Antworten des Servers (Demoverein, erfundene Daten). Meldet die Typprüfung
// hier einen Fehler, passen Server und Typ nicht zusammen: den Typ in
// src/api/orgs.ts anpassen (oder den Server).
import type { Assignment, AuditChain, AuditPage, CatalogModule, Department, DepartmentChoice, MemberSettings, MenuLayoutState, OpenTaskList, OrgDetail, OrgSummary, Role, RolePreviewState, SetupStatusList, SocialLink, ThemeSettings } from '../../api/orgs.ts'

export const ansicht: (RolePreviewState)[] = [
 {
  "active": null,
  "available": true,
  "roles": [
   {
    "id": 11550,
    "name": "Vorstand"
   },
   {
    "id": 11551,
    "name": "Kassierer"
   },
   {
    "id": 11552,
    "name": "Schriftführer"
   },
   {
    "id": 11553,
    "name": "Präsident"
   },
   {
    "id": 11554,
    "name": "Vizepräsident"
   },
   {
    "id": 11555,
    "name": "Oberst"
   },
   {
    "id": 11556,
    "name": "Geschäftsführer"
   },
   {
    "id": 11557,
    "name": "Schatzmeister"
   }
  ]
 }
]

export const auswahl: (DepartmentChoice[])[] = [
 [
  {
   "depth": 0,
   "display_name": "Gren",
   "id": 3844,
   "is_active": true,
   "is_remote": false,
   "label": "Korps",
   "label_en": "Corps",
   "label_gender": "n",
   "label_plural": "Korps",
   "label_plural_en": "Corps",
   "name": "Grenadierkorps",
   "own_workspace": false,
   "parent_unit": null,
   "path": "Grenadierkorps",
   "roles": [
    {
     "contact_email": "",
     "department": 3844,
     "holders": [
      {
       "id": 11400,
       "membership": 37981,
       "name": "Walter Platzhalter-Berg",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 11469,
     "name": "Major",
     "on_letterhead": false,
     "on_website": true,
     "permissions": [
      "billing.view",
      "circulars.edit",
      "circulars.view",
      "docs.edit",
      "docs.view",
      "entries.edit",
      "entries.view",
      "events.edit",
      "events.view",
      "export.lists",
      "members.edit",
      "members.view"
     ],
     "position": 1,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 3844,
     "holders": [
      {
       "id": 11401,
       "membership": 37982,
       "name": "Hanna Simulanski",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 11470,
     "name": "Adjutant",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [
      "entries.edit",
      "entries.view",
      "events.edit",
      "events.view",
      "members.view"
     ],
     "position": 2,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 3844,
     "holders": [
      {
       "id": 11402,
       "membership": 37983,
       "name": "Ida Ausgedachtler",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 11471,
     "name": "Fahnenträger",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 3,
     "version": 1
    }
   ],
   "self_managed": true,
   "short_name": "Gren"
  },
  {
   "depth": 1,
   "display_name": "Grenadierzug Eichenlaub",
   "id": 3845,
   "is_active": true,
   "is_remote": false,
   "label": "Zug",
   "label_en": "Platoon",
   "label_gender": "m",
   "label_plural": "Züge",
   "label_plural_en": "Platoons",
   "name": "Grenadierzug Eichenlaub",
   "own_workspace": false,
   "parent_unit": 3844,
   "path": "Grenadierkorps › Grenadierzug Eichenlaub",
   "roles": [
    {
     "contact_email": "",
     "department": 3845,
     "holders": [
      {
       "id": 11403,
       "membership": 37984,
       "name": "Jakob Schablonenkamp",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 11472,
     "name": "Oberleutnant",
     "on_letterhead": false,
     "on_website": true,
     "permissions": [],
     "position": 1,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 3845,
     "holders": [
      {
       "id": 11404,
       "membership": 37985,
       "name": "Eva Probandt",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 11473,
     "name": "Leutnant",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 2,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 3845,
     "holders": [
      {
       "id": 11405,
       "membership": 37986,
       "name": "Oskar Entwurfner",
       "valid_from": "2020-07-01"
      }
     ],
     "id": 11474,
     "name": "Spieß",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 3,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 3845,
     "holders": [
      {
       "id": 11406,
       "membership": 37987,
       "name": "Albert Pseudonymer",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 11475,
     "name": "Kassierer",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 4,
     "version": 1
    }
   ],
   "self_managed": false,
   "short_name": ""
  },
  {
   "depth": 1,
   "display_name": "Grenadierzug Treue Kameraden",
   "id": 3846,
   "is_active": true,
   "is_remote": false,
   "label": "Zug",
   "label_en": "Platoon",
   "label_gender": "m",
   "label_plural": "Züge",
   "label_plural_en": "Platoons",
   "name": "Grenadierzug Treue Kameraden",
   "own_workspace": false,
   "parent_unit": 3844,
   "path": "Grenadierkorps › Grenadierzug Treue Kameraden",
   "roles": [
    {
     "contact_email": "",
     "department": 3846,
     "holders": [
      {
       "id": 11407,
       "membership": 37992,
       "name": "Jakob Pseudonymer",
       "valid_from": "2021-10-01"
      }
     ],
     "id": 11476,
     "name": "Oberleutnant",
     "on_letterhead": false,
     "on_website": true,
     "permissions": [],
     "position": 1,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 3846,
     "holders": [
      {
       "id": 11408,
       "membership": 37993,
       "name": "Jakob Pseudonymer",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 11477,
     "name": "Leutnant",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 2,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 3846,
     "holders": [
      {
       "id": 11409,
       "membership": 37994,
       "name": "Carsten Ausgedachtler",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 11478,
     "name": "Spieß",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 3,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 3846,
     "holders": [
      {
       "id": 11410,
       "membership": 37995,
       "name": "Jakob Annahmer",
       "valid_from": "2020-02-01"
      }
     ],
     "id": 11479,
     "name": "Kassierer",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 4,
     "version": 1
    }
   ],
   "self_managed": false,
   "short_name": ""
  },
  {
   "depth": 1,
   "display_name": "Grenadierzug Frohsinn",
   "id": 3847,
   "is_active": true,
   "is_remote": false,
   "label": "Zug",
   "label_en": "Platoon",
   "label_gender": "m",
   "label_plural": "Züge",
   "label_plural_en": "Platoons",
   "name": "Grenadierzug Frohsinn",
   "own_workspace": false,
   "parent_unit": 3844,
   "path": "Grenadierkorps › Grenadierzug Frohsinn",
   "roles": [
    {
     "contact_email": "",
     "department": 3847,
     "holders": [
      {
       "id": 11411,
       "membership": 38004,
       "name": "Mia Fiktiwski",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 11480,
     "name": "Oberleutnant",
     "on_letterhead": false,
     "on_website": true,
     "permissions": [],
     "position": 1,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 3847,
     "holders": [
      {
       "id": 11412,
       "membership": 38005,
       "name": "Nils Exemplarius",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 11481,
     "name": "Leutnant",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 2,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 3847,
     "holders": [
      {
       "id": 11413,
       "membership": 38006,
       "name": "Viktor Simulanski",
       "valid_from": "2019-10-01"
      }
     ],
     "id": 11482,
     "name": "Spieß",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 3,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 3847,
     "holders": [],
     "id": 11483,
     "name": "Kassierer",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 4,
     "version": 1
    }
   ],
   "self_managed": false,
   "short_name": ""
  },
  {
   "depth": 0,
   "display_name": "Jäger",
   "id": 3848,
   "is_active": true,
   "is_remote": false,
   "label": "Korps",
   "label_en": "Corps",
   "label_gender": "n",
   "label_plural": "Korps",
   "label_plural_en": "Corps",
   "name": "Jägerkorps",
   "own_workspace": false,
   "parent_unit": null,
   "path": "Jägerkorps",
   "roles": [
    {
     "contact_email": "",
     "department": 3848,
     "holders": [
      {
       "id": 11414,
       "membership": 38011,
       "name": "Mia Erdachtberg",
       "valid_from": "2021-04-01"
      }
     ],
     "id": 11484,
     "name": "Major",
     "on_letterhead": false,
     "on_website": true,
     "permissions": [
      "billing.view",
      "circulars.edit",
      "circulars.view",
      "docs.edit",
      "docs.view",
      "entries.edit",
      "entries.view",
      "events.edit",
      "events.view",
      "export.lists",
      "members.edit",
      "members.view"
     ],
     "position": 1,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 3848,
     "holders": [
      {
       "id": 11415,
       "membership": 38012,
       "name": "Nils Probst-Erfunden",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 11485,
     "name": "Adjutant",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [
      "entries.edit",
      "entries.view",
      "events.edit",
      "events.view",
      "members.view"
     ],
     "position": 2,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 3848,
     "holders": [
      {
       "id": 11416,
       "membership": 38013,
       "name": "Nils Modellhaus",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 11486,
     "name": "Fahnenträger",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 3,
     "version": 1
    }
   ],
   "self_managed": true,
   "short_name": "Jäger"
  },
  {
   "depth": 1,
   "display_name": "Jägerzug Grünröcke",
   "id": 3849,
   "is_active": true,
   "is_remote": false,
   "label": "Zug",
   "label_en": "Platoon",
   "label_gender": "m",
   "label_plural": "Züge",
   "label_plural_en": "Platoons",
   "name": "Jägerzug Grünröcke",
   "own_workspace": false,
   "parent_unit": 3848,
   "path": "Jägerkorps › Jägerzug Grünröcke",
   "roles": [
    {
     "contact_email": "",
     "department": 3849,
     "holders": [
      {
       "id": 11417,
       "membership": 38014,
       "name": "Ludwig Beispielhoff",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 11487,
     "name": "Oberleutnant",
     "on_letterhead": false,
     "on_website": true,
     "permissions": [],
     "position": 1,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 3849,
     "holders": [
      {
       "id": 11418,
       "membership": 38015,
       "name": "Robert Exemplarius",
       "valid_from": "2016-02-01"
      }
     ],
     "id": 11488,
     "name": "Leutnant",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 2,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 3849,
     "holders": [
      {
       "id": 11419,
       "membership": 38016,
       "name": "Dennis Pseudonymer",
       "valid_from": "2020-02-01"
      }
     ],
     "id": 11489,
     "name": "Spieß",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 3,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 3849,
     "holders": [
      {
       "id": 11420,
       "membership": 38017,
       "name": "Paul Beispielhoff",
       "valid_from": "2025-01-01"
      }
     ],
     "id": 11490,
     "name": "Kassierer",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 4,
     "version": 1
    }
   ],
   "self_managed": false,
   "short_name": ""
  },
  {
   "depth": 1,
   "display_name": "Jägerzug Waldeslust",
   "id": 3850,
   "is_active": true,
   "is_remote": false,
   "label": "Zug",
   "label_en": "Platoon",
   "label_gender": "m",
   "label_plural": "Züge",
   "label_plural_en": "Platoons",
   "name": "Jägerzug Waldeslust",
   "own_workspace": false,
   "parent_unit": 3848,
   "path": "Jägerkorps › Jägerzug Waldeslust",
   "roles": [
    {
     "contact_email": "",
     "department": 3850,
     "holders": [
      {
       "id": 11421,
       "membership": 38025,
       "name": "Ulrich Annahmer",
       "valid_from": "2024-10-01"
      }
     ],
     "id": 11491,
     "name": "Oberleutnant",
     "on_letterhead": false,
     "on_website": true,
     "permissions": [],
     "position": 1,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 3850,
     "holders": [
      {
       "id": 11422,
       "membership": 38026,
       "name": "Ulrich Entwurfner",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 11492,
     "name": "Leutnant",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 2,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 3850,
     "holders": [
      {
       "id": 11423,
       "membership": 38027,
       "name": "Klara Ausgedachtler",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 11493,
     "name": "Spieß",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 3,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 3850,
     "holders": [],
     "id": 11494,
     "name": "Kassierer",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 4,
     "version": 1
    }
   ],
   "self_managed": false,
   "short_name": ""
  },
  {
   "depth": 1,
   "display_name": "Jägerzug Hörnerklang",
   "id": 3851,
   "is_active": true,
   "is_remote": false,
   "label": "Zug",
   "label_en": "Platoon",
   "label_gender": "m",
   "label_plural": "Züge",
   "label_plural_en": "Platoons",
   "name": "Jägerzug Hörnerklang",
   "own_workspace": false,
   "parent_unit": 3848,
   "path": "Jägerkorps › Jägerzug Hörnerklang",
   "roles": [
    {
     "contact_email": "",
     "department": 3851,
     "holders": [
      {
       "id": 11424,
       "membership": 38038,
       "name": "Hannes Ausgedachtler",
       "valid_from": "2020-03-01"
      }
     ],
     "id": 11495,
     "name": "Oberleutnant",
     "on_letterhead": false,
     "on_website": true,
     "permissions": [],
     "position": 1,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 3851,
     "holders": [
      {
       "id": 11425,
       "membership": 38039,
       "name": "Klara Probandt",
       "valid_from": "2022-11-01"
      }
     ],
     "id": 11496,
     "name": "Leutnant",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 2,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 3851,
     "holders": [
      {
       "id": 11426,
       "membership": 38040,
       "name": "Ludwig Simulanski",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 11497,
     "name": "Spieß",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 3,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 3851,
     "holders": [
      {
       "id": 11427,
       "membership": 38041,
       "name": "Dennis Annahmer",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 11498,
     "name": "Kassierer",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 4,
     "version": 1
    }
   ],
   "self_managed": false,
   "short_name": ""
  },
  {
   "depth": 1,
   "display_name": "Jägerzug Edelweiß",
   "id": 3852,
   "is_active": true,
   "is_remote": false,
   "label": "Zug",
   "label_en": "Platoon",
   "label_gender": "m",
   "label_plural": "Züge",
   "label_plural_en": "Platoons",
   "name": "Jägerzug Edelweiß",
   "own_workspace": false,
   "parent_unit": 3848,
   "path": "Jägerkorps › Jägerzug Edelweiß",
   "roles": [
    {
     "contact_email": "",
     "department": 3852,
     "holders": [
      {
       "id": 11428,
       "membership": 38052,
       "name": "Hannes Beispielhoff",
       "valid_from": "2022-12-01"
      }
     ],
     "id": 11499,
     "name": "Oberleutnant",
     "on_letterhead": false,
     "on_website": true,
     "permissions": [],
     "position": 1,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 3852,
     "holders": [
      {
       "id": 11429,
       "membership": 38053,
       "name": "Malte Platzhalter-Berg",
       "valid_from": "2024-03-01"
      }
     ],
     "id": 11500,
     "name": "Leutnant",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 2,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 3852,
     "holders": [
      {
       "id": 11430,
       "membership": 38054,
       "name": "Emil Simulanski",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 11501,
     "name": "Spieß",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 3,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 3852,
     "holders": [
      {
       "id": 11431,
       "membership": 38055,
       "name": "Luise Vorlagenberg",
       "valid_from": "2024-10-01"
      }
     ],
     "id": 11502,
     "name": "Kassierer",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 4,
     "version": 1
    }
   ],
   "self_managed": false,
   "short_name": ""
  },
  {
   "depth": 0,
   "display_name": "Lust",
   "id": 3853,
   "is_active": true,
   "is_remote": false,
   "label": "Korps",
   "label_en": "Corps",
   "label_gender": "n",
   "label_plural": "Korps",
   "label_plural_en": "Corps",
   "name": "Schützenlust",
   "own_workspace": false,
   "parent_unit": null,
   "path": "Schützenlust",
   "roles": [
    {
     "contact_email": "",
     "department": 3853,
     "holders": [
      {
       "id": 11432,
       "membership": 38064,
       "name": "Albert Modellhaus",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 11503,
     "name": "Major",
     "on_letterhead": false,
     "on_website": true,
     "permissions": [
      "billing.view",
      "circulars.edit",
      "circulars.view",
      "docs.edit",
      "docs.view",
      "entries.edit",
      "entries.view",
      "events.edit",
      "events.view",
      "export.lists",
      "members.edit",
      "members.view"
     ],
     "position": 1,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 3853,
     "holders": [
      {
       "id": 11433,
       "membership": 38065,
       "name": "Gregor Modellhaus",
       "valid_from": "2022-09-01"
      }
     ],
     "id": 11504,
     "name": "Adjutant",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [
      "entries.edit",
      "entries.view",
      "events.edit",
      "events.view",
      "members.view"
     ],
     "position": 2,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 3853,
     "holders": [
      {
       "id": 11434,
       "membership": 38066,
       "name": "Frieda Beispielhoff",
       "valid_from": "2022-12-01"
      }
     ],
     "id": 11505,
     "name": "Fahnenträger",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 3,
     "version": 1
    }
   ],
   "self_managed": true,
   "short_name": "Lust"
  },
  {
   "depth": 1,
   "display_name": "Zug Fröhliche Runde",
   "id": 3854,
   "is_active": true,
   "is_remote": false,
   "label": "Zug",
   "label_en": "Platoon",
   "label_gender": "m",
   "label_plural": "Züge",
   "label_plural_en": "Platoons",
   "name": "Zug Fröhliche Runde",
   "own_workspace": false,
   "parent_unit": 3853,
   "path": "Schützenlust › Zug Fröhliche Runde",
   "roles": [
    {
     "contact_email": "",
     "department": 3854,
     "holders": [
      {
       "id": 11435,
       "membership": 38067,
       "name": "Ludwig Schablonenkamp",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 11506,
     "name": "Oberleutnant",
     "on_letterhead": false,
     "on_website": true,
     "permissions": [],
     "position": 1,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 3854,
     "holders": [
      {
       "id": 11436,
       "membership": 38068,
       "name": "Felix Exemplarius",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 11507,
     "name": "Leutnant",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 2,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 3854,
     "holders": [
      {
       "id": 11437,
       "membership": 38069,
       "name": "Paula Ausgedachtler",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 11508,
     "name": "Spieß",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 3,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 3854,
     "holders": [
      {
       "id": 11438,
       "membership": 38070,
       "name": "Greta Musterfeld",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 11509,
     "name": "Kassierer",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 4,
     "version": 1
    }
   ],
   "self_managed": false,
   "short_name": ""
  },
  {
   "depth": 1,
   "display_name": "Zug Gut Schuss",
   "id": 3855,
   "is_active": true,
   "is_remote": false,
   "label": "Zug",
   "label_en": "Platoon",
   "label_gender": "m",
   "label_plural": "Züge",
   "label_plural_en": "Platoons",
   "name": "Zug Gut Schuss",
   "own_workspace": false,
   "parent_unit": 3853,
   "path": "Schützenlust › Zug Gut Schuss",
   "roles": [
    {
     "contact_email": "",
     "department": 3855,
     "holders": [
      {
       "id": 11439,
       "membership": 38073,
       "name": "Klara Simulanski",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 11510,
     "name": "Oberleutnant",
     "on_letterhead": false,
     "on_website": true,
     "permissions": [],
     "position": 1,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 3855,
     "holders": [
      {
       "id": 11440,
       "membership": 38074,
       "name": "Ingo Modellhaus",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 11511,
     "name": "Leutnant",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 2,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 3855,
     "holders": [
      {
       "id": 11441,
       "membership": 38075,
       "name": "Ida Probandt",
       "valid_from": "2018-03-01"
      }
     ],
     "id": 11512,
     "name": "Spieß",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 3,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 3855,
     "holders": [
      {
       "id": 11442,
       "membership": 38076,
       "name": "Hannes Annahmer",
       "valid_from": "2021-05-01"
      }
     ],
     "id": 11513,
     "name": "Kassierer",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 4,
     "version": 1
    }
   ],
   "self_managed": false,
   "short_name": ""
  },
  {
   "depth": 0,
   "display_name": "Art",
   "id": 3856,
   "is_active": true,
   "is_remote": false,
   "label": "Korps",
   "label_en": "Corps",
   "label_gender": "n",
   "label_plural": "Korps",
   "label_plural_en": "Corps",
   "name": "Artilleriekorps",
   "own_workspace": false,
   "parent_unit": null,
   "path": "Artilleriekorps",
   "roles": [
    {
     "contact_email": "",
     "department": 3856,
     "holders": [
      {
       "id": 11443,
       "membership": 38085,
       "name": "Ida Musterkötter",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 11514,
     "name": "Major",
     "on_letterhead": false,
     "on_website": true,
     "permissions": [
      "billing.view",
      "circulars.edit",
      "circulars.view",
      "docs.edit",
      "docs.view",
      "entries.edit",
      "entries.view",
      "events.edit",
      "events.view",
      "export.lists",
      "members.edit",
      "members.view"
     ],
     "position": 1,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 3856,
     "holders": [
      {
       "id": 11444,
       "membership": 38086,
       "name": "Anke Annahmer",
       "valid_from": "2021-12-01"
      }
     ],
     "id": 11515,
     "name": "Adjutant",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [
      "entries.edit",
      "entries.view",
      "events.edit",
      "events.view",
      "members.view"
     ],
     "position": 2,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 3856,
     "holders": [
      {
       "id": 11445,
       "membership": 38087,
       "name": "Malte Musterkötter",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 11516,
     "name": "Fahnenträger",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 3,
     "version": 1
    }
   ],
   "self_managed": true,
   "short_name": "Art"
  },
  {
   "depth": 1,
   "display_name": "Batterie Donnerhall",
   "id": 3857,
   "is_active": true,
   "is_remote": false,
   "label": "Zug",
   "label_en": "Platoon",
   "label_gender": "m",
   "label_plural": "Züge",
   "label_plural_en": "Platoons",
   "name": "Batterie Donnerhall",
   "own_workspace": false,
   "parent_unit": 3856,
   "path": "Artilleriekorps › Batterie Donnerhall",
   "roles": [
    {
     "contact_email": "",
     "department": 3857,
     "holders": [
      {
       "id": 11446,
       "membership": 38088,
       "name": "Luise Ausdenk",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 11517,
     "name": "Oberleutnant",
     "on_letterhead": false,
     "on_website": true,
     "permissions": [],
     "position": 1,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 3857,
     "holders": [
      {
       "id": 11447,
       "membership": 38089,
       "name": "Britta Probandt",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 11518,
     "name": "Leutnant",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 2,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 3857,
     "holders": [
      {
       "id": 11448,
       "membership": 38090,
       "name": "Carsten Ausdenk",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 11519,
     "name": "Spieß",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 3,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 3857,
     "holders": [
      {
       "id": 11449,
       "membership": 38091,
       "name": "Ludwig Schablonenkamp",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 11520,
     "name": "Kassierer",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 4,
     "version": 1
    }
   ],
   "self_managed": false,
   "short_name": ""
  },
  {
   "depth": 1,
   "display_name": "Batterie Pulverdampf",
   "id": 3858,
   "is_active": true,
   "is_remote": false,
   "label": "Zug",
   "label_en": "Platoon",
   "label_gender": "m",
   "label_plural": "Züge",
   "label_plural_en": "Platoons",
   "name": "Batterie Pulverdampf",
   "own_workspace": false,
   "parent_unit": 3856,
   "path": "Artilleriekorps › Batterie Pulverdampf",
   "roles": [
    {
     "contact_email": "",
     "department": 3858,
     "holders": [
      {
       "id": 11450,
       "membership": 38098,
       "name": "Jakob Fiktiwski",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 11521,
     "name": "Oberleutnant",
     "on_letterhead": false,
     "on_website": true,
     "permissions": [],
     "position": 1,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 3858,
     "holders": [
      {
       "id": 11451,
       "membership": 38099,
       "name": "Dennis Ausgedachtler",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 11522,
     "name": "Leutnant",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 2,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 3858,
     "holders": [
      {
       "id": 11452,
       "membership": 38100,
       "name": "Carsten Simulanski",
       "valid_from": "2017-08-01"
      }
     ],
     "id": 11523,
     "name": "Spieß",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 3,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 3858,
     "holders": [
      {
       "id": 11453,
       "membership": 38101,
       "name": "Viktor Annahmer",
       "valid_from": "2022-04-01"
      }
     ],
     "id": 11524,
     "name": "Kassierer",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 4,
     "version": 1
    }
   ],
   "self_managed": false,
   "short_name": ""
  },
  {
   "depth": 0,
   "display_name": "Reiter",
   "id": 3859,
   "is_active": true,
   "is_remote": false,
   "label": "Korps",
   "label_en": "Corps",
   "label_gender": "n",
   "label_plural": "Korps",
   "label_plural_en": "Corps",
   "name": "Reiterkorps",
   "own_workspace": false,
   "parent_unit": null,
   "path": "Reiterkorps",
   "roles": [
    {
     "contact_email": "",
     "department": 3859,
     "holders": [
      {
       "id": 11454,
       "membership": 38110,
       "name": "Paul Fiktiwski",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 11525,
     "name": "Major",
     "on_letterhead": false,
     "on_website": true,
     "permissions": [
      "billing.view",
      "circulars.edit",
      "circulars.view",
      "docs.edit",
      "docs.view",
      "entries.edit",
      "entries.view",
      "events.edit",
      "events.view",
      "export.lists",
      "members.edit",
      "members.view"
     ],
     "position": 1,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 3859,
     "holders": [
      {
       "id": 11455,
       "membership": 38111,
       "name": "Hannes Simulanski",
       "valid_from": "2016-08-01"
      }
     ],
     "id": 11526,
     "name": "Adjutant",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [
      "entries.edit",
      "entries.view",
      "events.edit",
      "events.view",
      "members.view"
     ],
     "position": 2,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 3859,
     "holders": [
      {
       "id": 11456,
       "membership": 38112,
       "name": "Anke Musterkötter",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 11527,
     "name": "Fahnenträger",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 3,
     "version": 1
    }
   ],
   "self_managed": true,
   "short_name": "Reiter"
  },
  {
   "depth": 1,
   "display_name": "Reiterzug Steigbügel",
   "id": 3860,
   "is_active": true,
   "is_remote": false,
   "label": "Zug",
   "label_en": "Platoon",
   "label_gender": "m",
   "label_plural": "Züge",
   "label_plural_en": "Platoons",
   "name": "Reiterzug Steigbügel",
   "own_workspace": false,
   "parent_unit": 3859,
   "path": "Reiterkorps › Reiterzug Steigbügel",
   "roles": [
    {
     "contact_email": "",
     "department": 3860,
     "holders": [
      {
       "id": 11457,
       "membership": 38113,
       "name": "Sven Exemplarius",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 11528,
     "name": "Oberleutnant",
     "on_letterhead": false,
     "on_website": true,
     "permissions": [],
     "position": 1,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 3860,
     "holders": [
      {
       "id": 11458,
       "membership": 38114,
       "name": "Paul Entwurfner",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 11529,
     "name": "Leutnant",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 2,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 3860,
     "holders": [
      {
       "id": 11459,
       "membership": 38115,
       "name": "Nils Musterkötter",
       "valid_from": "2016-11-01"
      }
     ],
     "id": 11530,
     "name": "Spieß",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 3,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 3860,
     "holders": [
      {
       "id": 11460,
       "membership": 38116,
       "name": "Carsten Schablonenkamp",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 11531,
     "name": "Kassierer",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 4,
     "version": 1
    }
   ],
   "self_managed": false,
   "short_name": ""
  },
  {
   "depth": 1,
   "display_name": "Reiterzug Hufeisen",
   "id": 3861,
   "is_active": true,
   "is_remote": false,
   "label": "Zug",
   "label_en": "Platoon",
   "label_gender": "m",
   "label_plural": "Züge",
   "label_plural_en": "Platoons",
   "name": "Reiterzug Hufeisen",
   "own_workspace": false,
   "parent_unit": 3859,
   "path": "Reiterkorps › Reiterzug Hufeisen",
   "roles": [
    {
     "contact_email": "",
     "department": 3861,
     "holders": [
      {
       "id": 11461,
       "membership": 38117,
       "name": "Paula Testermann",
       "valid_from": "2023-02-01"
      }
     ],
     "id": 11532,
     "name": "Oberleutnant",
     "on_letterhead": false,
     "on_website": true,
     "permissions": [],
     "position": 1,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 3861,
     "holders": [
      {
       "id": 11462,
       "membership": 38118,
       "name": "Timo Probandt",
       "valid_from": "2025-08-01"
      }
     ],
     "id": 11533,
     "name": "Leutnant",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 2,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 3861,
     "holders": [
      {
       "id": 11463,
       "membership": 38119,
       "name": "Dennis Beispielhoff",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 11534,
     "name": "Spieß",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 3,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 3861,
     "holders": [
      {
       "id": 11464,
       "membership": 38120,
       "name": "Malte Exemplarius",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 11535,
     "name": "Kassierer",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 4,
     "version": 1
    }
   ],
   "self_managed": false,
   "short_name": ""
  },
  {
   "depth": 0,
   "display_name": "Scheibe",
   "id": 3862,
   "is_active": true,
   "is_remote": false,
   "label": "Korps",
   "label_en": "Corps",
   "label_gender": "n",
   "label_plural": "Korps",
   "label_plural_en": "Corps",
   "name": "Scheibenschützen",
   "own_workspace": false,
   "parent_unit": null,
   "path": "Scheibenschützen",
   "roles": [
    {
     "contact_email": "",
     "department": 3862,
     "holders": [
      {
       "id": 11465,
       "membership": 38131,
       "name": "Frieda Schablonenkamp",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 11536,
     "name": "Major",
     "on_letterhead": false,
     "on_website": true,
     "permissions": [
      "billing.view",
      "circulars.edit",
      "circulars.view",
      "docs.edit",
      "docs.view",
      "entries.edit",
      "entries.view",
      "events.edit",
      "events.view",
      "export.lists",
      "members.edit",
      "members.view"
     ],
     "position": 1,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 3862,
     "holders": [
      {
       "id": 11466,
       "membership": 38132,
       "name": "Yannick Pseudonymer",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 11537,
     "name": "Adjutant",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [
      "entries.edit",
      "entries.view",
      "events.edit",
      "events.view",
      "members.view"
     ],
     "position": 2,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 3862,
     "holders": [
      {
       "id": 11467,
       "membership": 38133,
       "name": "Malte Probst-Erfunden",
       "valid_from": "2017-09-01"
      }
     ],
     "id": 11538,
     "name": "Fahnenträger",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 3,
     "version": 1
    }
   ],
   "self_managed": true,
   "short_name": "Scheibe"
  },
  {
   "depth": 1,
   "display_name": "Zug Ins Schwarze",
   "id": 3863,
   "is_active": true,
   "is_remote": false,
   "label": "Zug",
   "label_en": "Platoon",
   "label_gender": "m",
   "label_plural": "Züge",
   "label_plural_en": "Platoons",
   "name": "Zug Ins Schwarze",
   "own_workspace": false,
   "parent_unit": 3862,
   "path": "Scheibenschützen › Zug Ins Schwarze",
   "roles": [
    {
     "contact_email": "",
     "department": 3863,
     "holders": [
      {
       "id": 11468,
       "membership": 38134,
       "name": "Anke Simulanski",
       "valid_from": "2023-03-01"
      }
     ],
     "id": 11539,
     "name": "Oberleutnant",
     "on_letterhead": false,
     "on_website": true,
     "permissions": [],
     "position": 1,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 3863,
     "holders": [
      {
       "id": 11469,
       "membership": 38135,
       "name": "Ulrich Vorlagenberg",
       "valid_from": "2022-03-01"
      }
     ],
     "id": 11540,
     "name": "Leutnant",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 2,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 3863,
     "holders": [
      {
       "id": 11470,
       "membership": 38136,
       "name": "Gregor Schablonenkamp",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 11541,
     "name": "Spieß",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 3,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 3863,
     "holders": [
      {
       "id": 11471,
       "membership": 38137,
       "name": "Dennis Vorlagenberg",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 11542,
     "name": "Kassierer",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 4,
     "version": 1
    }
   ],
   "self_managed": false,
   "short_name": ""
  },
  {
   "depth": 1,
   "display_name": "Zug Zehner",
   "id": 3864,
   "is_active": true,
   "is_remote": false,
   "label": "Zug",
   "label_en": "Platoon",
   "label_gender": "m",
   "label_plural": "Züge",
   "label_plural_en": "Platoons",
   "name": "Zug Zehner",
   "own_workspace": false,
   "parent_unit": 3862,
   "path": "Scheibenschützen › Zug Zehner",
   "roles": [
    {
     "contact_email": "",
     "department": 3864,
     "holders": [
      {
       "id": 11472,
       "membership": 38143,
       "name": "Carsten Musterkötter",
       "valid_from": "2023-04-01"
      }
     ],
     "id": 11543,
     "name": "Oberleutnant",
     "on_letterhead": false,
     "on_website": true,
     "permissions": [],
     "position": 1,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 3864,
     "holders": [
      {
       "id": 11473,
       "membership": 38144,
       "name": "Hanna Exemplarius",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 11544,
     "name": "Leutnant",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 2,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 3864,
     "holders": [
      {
       "id": 11474,
       "membership": 38145,
       "name": "Walter Testermann",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 11545,
     "name": "Spieß",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 3,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 3864,
     "holders": [
      {
       "id": 11475,
       "membership": 38146,
       "name": "Rita Pseudonymer",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 11546,
     "name": "Kassierer",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 4,
     "version": 1
    }
   ],
   "self_managed": false,
   "short_name": ""
  },
  {
   "depth": 0,
   "display_name": "Tambour",
   "id": 3865,
   "is_active": true,
   "is_remote": false,
   "label": "Korps",
   "label_en": "Corps",
   "label_gender": "n",
   "label_plural": "Korps",
   "label_plural_en": "Corps",
   "name": "Tambourkorps Musterstadt",
   "own_workspace": false,
   "parent_unit": null,
   "path": "Tambourkorps Musterstadt",
   "roles": [
    {
     "contact_email": "",
     "department": 3865,
     "holders": [
      {
       "id": 11476,
       "membership": 38157,
       "name": "Kurt Ausgedachtler",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 11547,
     "name": "Major",
     "on_letterhead": false,
     "on_website": true,
     "permissions": [
      "billing.view",
      "circulars.edit",
      "circulars.view",
      "docs.edit",
      "docs.view",
      "entries.edit",
      "entries.view",
      "events.edit",
      "events.view",
      "export.lists",
      "members.edit",
      "members.view"
     ],
     "position": 1,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 3865,
     "holders": [
      {
       "id": 11477,
       "membership": 38158,
       "name": "Viktor Platzhalter-Berg",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 11548,
     "name": "Adjutant",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [
      "entries.edit",
      "entries.view",
      "events.edit",
      "events.view",
      "members.view"
     ],
     "position": 2,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 3865,
     "holders": [
      {
       "id": 11478,
       "membership": 38159,
       "name": "Luise Probst-Erfunden",
       "valid_from": "2025-12-01"
      }
     ],
     "id": 11549,
     "name": "Fahnenträger",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 3,
     "version": 1
    }
   ],
   "self_managed": true,
   "short_name": "Tambour"
  },
  {
   "depth": 0,
   "display_name": "Jugendgruppe",
   "id": 3866,
   "is_active": true,
   "is_remote": false,
   "label": "Korps",
   "label_en": "Corps",
   "label_gender": "n",
   "label_plural": "Korps",
   "label_plural_en": "Corps",
   "name": "Jugendgruppe",
   "own_workspace": false,
   "parent_unit": null,
   "path": "Jugendgruppe",
   "roles": [],
   "self_managed": false,
   "short_name": ""
  }
 ]
]

export const einheit: (OrgDetail)[] = [
 {
  "address_extra": "",
  "allow_multiple_departments": false,
  "can_switch_members": true,
  "cancellation_notice_months": 3,
  "cancellation_period_end": "year",
  "city": "Musterstadt",
  "contact_changes_need_approval": false,
  "contact_effective": {
   "email": "vorstand@sv-musterstadt.test",
   "holder": "Vera Vorstand",
   "phone": "",
   "role": "Vorstand",
   "source": "role",
   "website": ""
  },
  "contact_email": "vorstand@sv-musterstadt.test",
  "contact_phone": "",
  "contact_role": 11550,
  "contact_source": "role",
  "country": "Deutschland",
  "date_precision": "day",
  "department_access_enabled": true,
  "department_label": "Korps",
  "department_label_en": "Corps",
  "department_label_gender": "n",
  "department_label_genitive": "des Korps",
  "department_label_plural": "Korps",
  "department_label_plural_en": "Corps",
  "department_terms": {
   "Akk": "Das Korps",
   "Beim": "Beim Korps",
   "Beim_anderen": "Beim anderen Korps",
   "Dat": "Dem Korps",
   "Deinem": "Deinem Korps",
   "Deinen": "Dein Korps",
   "Deines": "Deines des Korps",
   "Den_anderen": "Das andere Korps",
   "Der_andere": "Das andere Korps",
   "Diese": "Dieses Korps",
   "Diesem": "Diesem Korps",
   "Diesen": "Dieses Korps",
   "Dieses": "Dieses des Korps",
   "Ein": "Ein Korps",
   "Ein_anderer": "Ein anderes Korps",
   "Einem": "Einem Korps",
   "Einem_anderen": "Einem anderen Korps",
   "Einen": "Ein Korps",
   "Einen_anderen": "Ein anderes Korps",
   "Eines": "Eines des Korps",
   "Eines_anderen": "Eines anderen des Korps",
   "Gen": "Des des Korps",
   "Ihrem": "Ihrem Korps",
   "Ihren": "Ihr Korps",
   "Ihres": "Ihres des Korps",
   "Im": "Im Korps",
   "Kein": "Kein Korps",
   "Nom": "Das Korps",
   "Pl": "Korps",
   "Pl_dat": "Korps",
   "Sg": "Korps",
   "Sg_gen": "Des Korps",
   "Unser": "Unser Korps",
   "Vom": "Vom Korps",
   "Zum": "Zum Korps",
   "adj": "es",
   "akk": "das Korps",
   "beim": "beim Korps",
   "beim_anderen": "beim anderen Korps",
   "dat": "dem Korps",
   "deinem": "deinem Korps",
   "deinen": "dein Korps",
   "deines": "deines des Korps",
   "den_anderen": "das andere Korps",
   "der_andere": "das andere Korps",
   "diese": "dieses Korps",
   "diesem": "diesem Korps",
   "diesen": "dieses Korps",
   "dieses": "dieses des Korps",
   "dv_Akk": "Den Dachverband",
   "dv_Beim": "Beim Dachverband",
   "dv_Beim_anderen": "Beim anderen Dachverband",
   "dv_Dat": "Dem Dachverband",
   "dv_Deinem": "Deinem Dachverband",
   "dv_Deinen": "Deinen Dachverband",
   "dv_Deines": "Deines Dachverbands",
   "dv_Den_anderen": "Den anderen Dachverband",
   "dv_Der_andere": "Der andere Dachverband",
   "dv_Diese": "Dieser Dachverband",
   "dv_Diesem": "Diesem Dachverband",
   "dv_Diesen": "Diesen Dachverband",
   "dv_Dieses": "Dieses Dachverbands",
   "dv_Ein": "Ein Dachverband",
   "dv_Ein_anderer": "Ein anderer Dachverband",
   "dv_Einem": "Einem Dachverband",
   "dv_Einem_anderen": "Einem anderen Dachverband",
   "dv_Einen": "Einen Dachverband",
   "dv_Einen_anderen": "Einen anderen Dachverband",
   "dv_Eines": "Eines Dachverbands",
   "dv_Eines_anderen": "Eines anderen Dachverbands",
   "dv_Gen": "Des Dachverbands",
   "dv_Ihrem": "Ihrem Dachverband",
   "dv_Ihren": "Ihren Dachverband",
   "dv_Ihres": "Ihres Dachverbands",
   "dv_Im": "Im Dachverband",
   "dv_Kein": "Kein Dachverband",
   "dv_Nom": "Der Dachverband",
   "dv_Sg": "Dachverband",
   "dv_Sg_gen": "Dachverbands",
   "dv_Unser": "Unser Dachverband",
   "dv_Vom": "Vom Dachverband",
   "dv_Zum": "Zum Dachverband",
   "dv_adj": "er",
   "dv_akk": "den Dachverband",
   "dv_beim": "beim Dachverband",
   "dv_beim_anderen": "beim anderen Dachverband",
   "dv_dat": "dem Dachverband",
   "dv_deinem": "deinem Dachverband",
   "dv_deinen": "deinen Dachverband",
   "dv_deines": "deines Dachverbands",
   "dv_den_anderen": "den anderen Dachverband",
   "dv_der_andere": "der andere Dachverband",
   "dv_diese": "dieser Dachverband",
   "dv_diesem": "diesem Dachverband",
   "dv_diesen": "diesen Dachverband",
   "dv_dieses": "dieses Dachverbands",
   "dv_ein": "ein Dachverband",
   "dv_ein_anderer": "ein anderer Dachverband",
   "dv_einem": "einem Dachverband",
   "dv_einem_anderen": "einem anderen Dachverband",
   "dv_einen": "einen Dachverband",
   "dv_einen_anderen": "einen anderen Dachverband",
   "dv_eines": "eines Dachverbands",
   "dv_eines_anderen": "eines anderen Dachverbands",
   "dv_gen": "des Dachverbands",
   "dv_gender": "m",
   "dv_has": "",
   "dv_ihrem": "ihrem Dachverband",
   "dv_ihren": "ihren Dachverband",
   "dv_ihres": "ihres Dachverbands",
   "dv_im": "im Dachverband",
   "dv_kein": "kein Dachverband",
   "dv_nom": "der Dachverband",
   "dv_sg": "Dachverband",
   "dv_sg_gen": "Dachverbands",
   "dv_unser": "unser Dachverband",
   "dv_vom": "vom Dachverband",
   "dv_zum": "zum Dachverband",
   "e_Akk": "Den Verein",
   "e_Beim": "Beim Verein",
   "e_Beim_anderen": "Beim anderen Verein",
   "e_Dat": "Dem Verein",
   "e_Deinem": "Deinem Verein",
   "e_Deinen": "Deinen Verein",
   "e_Deines": "Deines Vereins",
   "e_Den_anderen": "Den anderen Verein",
   "e_Der_andere": "Der andere Verein",
   "e_Diese": "Dieser Verein",
   "e_Diesem": "Diesem Verein",
   "e_Diesen": "Diesen Verein",
   "e_Dieses": "Dieses Vereins",
   "e_Ein": "Ein Verein",
   "e_Ein_anderer": "Ein anderer Verein",
   "e_Einem": "Einem Verein",
   "e_Einem_anderen": "Einem anderen Verein",
   "e_Einen": "Einen Verein",
   "e_Einen_anderen": "Einen anderen Verein",
   "e_Eines": "Eines Vereins",
   "e_Eines_anderen": "Eines anderen Vereins",
   "e_Gen": "Des Vereins",
   "e_Ihrem": "Ihrem Verein",
   "e_Ihren": "Ihren Verein",
   "e_Ihres": "Ihres Vereins",
   "e_Im": "Im Verein",
   "e_Kein": "Kein Verein",
   "e_Nom": "Der Verein",
   "e_Pl": "Vereine",
   "e_Pl_dat": "Vereinen",
   "e_Sg": "Verein",
   "e_Sg_gen": "Vereins",
   "e_Unser": "Unser Verein",
   "e_Vom": "Vom Verein",
   "e_Zum": "Zum Verein",
   "e_adj": "er",
   "e_akk": "den Verein",
   "e_beim": "beim Verein",
   "e_beim_anderen": "beim anderen Verein",
   "e_dat": "dem Verein",
   "e_deinem": "deinem Verein",
   "e_deinen": "deinen Verein",
   "e_deines": "deines Vereins",
   "e_den_anderen": "den anderen Verein",
   "e_der_andere": "der andere Verein",
   "e_diese": "dieser Verein",
   "e_diesem": "diesem Verein",
   "e_diesen": "diesen Verein",
   "e_dieses": "dieses Vereins",
   "e_ein": "ein Verein",
   "e_ein_anderer": "ein anderer Verein",
   "e_einem": "einem Verein",
   "e_einem_anderen": "einem anderen Verein",
   "e_einen": "einen Verein",
   "e_einen_anderen": "einen anderen Verein",
   "e_eines": "eines Vereins",
   "e_eines_anderen": "eines anderen Vereins",
   "e_gen": "des Vereins",
   "e_gender": "m",
   "e_ihrem": "ihrem Verein",
   "e_ihren": "ihren Verein",
   "e_ihres": "ihres Vereins",
   "e_im": "im Verein",
   "e_kein": "kein Verein",
   "e_nom": "der Verein",
   "e_pl": "Vereine",
   "e_pl_dat": "Vereinen",
   "e_sg": "Verein",
   "e_sg_gen": "Vereins",
   "e_unser": "unser Verein",
   "e_vom": "vom Verein",
   "e_zum": "zum Verein",
   "ein": "ein Korps",
   "ein_anderer": "ein anderes Korps",
   "einem": "einem Korps",
   "einem_anderen": "einem anderen Korps",
   "einen": "ein Korps",
   "einen_anderen": "ein anderes Korps",
   "eines": "eines des Korps",
   "eines_anderen": "eines anderen des Korps",
   "gen": "des des Korps",
   "gender": "n",
   "ihrem": "ihrem Korps",
   "ihren": "ihr Korps",
   "ihres": "ihres des Korps",
   "im": "im Korps",
   "kein": "kein Korps",
   "nom": "das Korps",
   "pl": "Korps",
   "pl_dat": "Korps",
   "sg": "Korps",
   "sg_gen": "des Korps",
   "unser": "unser Korps",
   "vom": "vom Korps",
   "zum": "zum Korps"
  },
  "direct_members": false,
  "display_name": "SV Musterstadt",
  "federation_duration_rule": "all_reported",
  "fiscal_label": "2026",
  "fiscal_start_day": 1,
  "fiscal_start_month": 1,
  "founding_year": 1823,
  "id": 3843,
  "imprint_key": "NMjcNub4",
  "jubilee_years": [
   10,
   25,
   40,
   50,
   60
  ],
  "keeps_members": true,
  "label": "Verein",
  "label_en": "",
  "label_gender": "m",
  "label_genitive": "Vereins",
  "label_plural": "Vereine",
  "label_plural_en": "",
  "logo_dark_url": null,
  "logo_url": null,
  "member_cancellation_enabled": true,
  "member_portal_enabled": true,
  "minutes_four_eyes": false,
  "name": "Schützenverein Musterstadt 1823 e.V.",
  "name_gender": "m",
  "name_genitive": "",
  "parent_name": "HUBIplan",
  "photo_approval_required": false,
  "postal_code": "12345",
  "shooting_facilities": null,
  "short_name": "SV Musterstadt",
  "street": "Am Schützenplatz 3",
  "type": "club",
  "type_label": "Verein",
  "unit_jubilee_years": [
   10,
   25,
   50,
   60,
   75,
   100,
   125,
   150,
   175,
   200
  ],
  "units_in_menu": true,
  "website": ""
 }
]

export const einrichtung: (SetupStatusList)[] = [
 {
  "items": {
   "/einstellungen/erscheinungsbild": {
    "done": true,
    "required": false
   },
   "/einstellungen/impressum": {
    "done": true,
    "required": true
   },
   "/einstellungen/organisation": {
    "done": true,
    "required": true
   },
   "/einstellungen/orte": {
    "count": 0,
    "done": false,
    "required": false
   },
   "/finanzen/einrichtung/beitraege": {
    "count": 4,
    "done": true,
    "required": true
   },
   "/finanzen/einrichtung/kategorien": {
    "count": 12,
    "done": true,
    "required": true
   },
   "/finanzen/einrichtung/konten": {
    "count": 3,
    "done": true,
    "required": true
   },
   "/finanzen/einrichtung/mahnstufen": {
    "count": 0,
    "done": false,
    "required": true
   },
   "/finanzen/einrichtung/rechnung": {
    "done": true,
    "required": true
   },
   "/finanzen/einrichtung/zuwendungen": {
    "done": false,
    "required": false
   },
   "/mitglieder/einrichtung/ehrungen": {
    "count": 0,
    "done": false,
    "required": false
   },
   "/mitglieder/einrichtung/mitgliedsarten": {
    "count": 4,
    "done": true,
    "required": true
   },
   "/mitglieder/einrichtung/zusatzfelder": {
    "count": 2,
    "done": true,
    "required": false
   },
   "/termine/einrichtung/kategorien": {
    "count": 5,
    "done": true,
    "required": false
   }
  }
 }
]

export const farben: (ThemeSettings)[] = [
 {
  "accent_color": "#c8a13a",
  "accent_color_name": "",
  "accent_color_use": "",
  "addresses": [],
  "effective": {
   "accent": "#c8a13a",
   "gradients": [],
   "inherited_from": {
    "colors": "Schützenverein Musterstadt 1823 e.V.",
    "logo": null
   },
   "logo_dark_url": null,
   "logo_url": null,
   "on_accent": "#1d2421",
   "on_primary": "#ffffff",
   "palette": [
    {
     "color": "#14365d",
     "name": "",
     "on_color": "#ffffff",
     "use": ""
    },
    {
     "color": "#c8a13a",
     "name": "",
     "on_color": "#1d2421",
     "use": ""
    }
   ],
   "palette_roles": {},
   "palette_roles_in_app": false,
   "primary": "#14365d"
  },
  "extra_colors": [],
  "gradients": [],
  "has_icon": false,
  "logo_dark_url": null,
  "logo_url": null,
  "palette_roles": {},
  "palette_roles_in_app": false,
  "primary_color": "#14365d",
  "primary_color_name": "",
  "primary_color_use": ""
 }
]

export const kette: (AuditChain)[] = [
 {
  "check": null
 }
]

export const meine: (OrgSummary[])[] = [
 [
  {
   "bank_access_enabled": false,
   "cash_counts_enabled": true,
   "date_precision": "day",
   "department_label": "Korps",
   "department_label_plural": "Korps",
   "department_terms": {
    "Akk": "Das Korps",
    "Beim": "Beim Korps",
    "Beim_anderen": "Beim anderen Korps",
    "Dat": "Dem Korps",
    "Deinem": "Deinem Korps",
    "Deinen": "Dein Korps",
    "Deines": "Deines des Korps",
    "Den_anderen": "Das andere Korps",
    "Der_andere": "Das andere Korps",
    "Diese": "Dieses Korps",
    "Diesem": "Diesem Korps",
    "Diesen": "Dieses Korps",
    "Dieses": "Dieses des Korps",
    "Ein": "Ein Korps",
    "Ein_anderer": "Ein anderes Korps",
    "Einem": "Einem Korps",
    "Einem_anderen": "Einem anderen Korps",
    "Einen": "Ein Korps",
    "Einen_anderen": "Ein anderes Korps",
    "Eines": "Eines des Korps",
    "Eines_anderen": "Eines anderen des Korps",
    "Gen": "Des des Korps",
    "Ihrem": "Ihrem Korps",
    "Ihren": "Ihr Korps",
    "Ihres": "Ihres des Korps",
    "Im": "Im Korps",
    "Kein": "Kein Korps",
    "Nom": "Das Korps",
    "Pl": "Korps",
    "Pl_dat": "Korps",
    "Sg": "Korps",
    "Sg_gen": "Des Korps",
    "Unser": "Unser Korps",
    "Vom": "Vom Korps",
    "Zum": "Zum Korps",
    "adj": "es",
    "akk": "das Korps",
    "beim": "beim Korps",
    "beim_anderen": "beim anderen Korps",
    "dat": "dem Korps",
    "deinem": "deinem Korps",
    "deinen": "dein Korps",
    "deines": "deines des Korps",
    "den_anderen": "das andere Korps",
    "der_andere": "das andere Korps",
    "diese": "dieses Korps",
    "diesem": "diesem Korps",
    "diesen": "dieses Korps",
    "dieses": "dieses des Korps",
    "dv_Akk": "Den Dachverband",
    "dv_Beim": "Beim Dachverband",
    "dv_Beim_anderen": "Beim anderen Dachverband",
    "dv_Dat": "Dem Dachverband",
    "dv_Deinem": "Deinem Dachverband",
    "dv_Deinen": "Deinen Dachverband",
    "dv_Deines": "Deines Dachverbands",
    "dv_Den_anderen": "Den anderen Dachverband",
    "dv_Der_andere": "Der andere Dachverband",
    "dv_Diese": "Dieser Dachverband",
    "dv_Diesem": "Diesem Dachverband",
    "dv_Diesen": "Diesen Dachverband",
    "dv_Dieses": "Dieses Dachverbands",
    "dv_Ein": "Ein Dachverband",
    "dv_Ein_anderer": "Ein anderer Dachverband",
    "dv_Einem": "Einem Dachverband",
    "dv_Einem_anderen": "Einem anderen Dachverband",
    "dv_Einen": "Einen Dachverband",
    "dv_Einen_anderen": "Einen anderen Dachverband",
    "dv_Eines": "Eines Dachverbands",
    "dv_Eines_anderen": "Eines anderen Dachverbands",
    "dv_Gen": "Des Dachverbands",
    "dv_Ihrem": "Ihrem Dachverband",
    "dv_Ihren": "Ihren Dachverband",
    "dv_Ihres": "Ihres Dachverbands",
    "dv_Im": "Im Dachverband",
    "dv_Kein": "Kein Dachverband",
    "dv_Nom": "Der Dachverband",
    "dv_Sg": "Dachverband",
    "dv_Sg_gen": "Dachverbands",
    "dv_Unser": "Unser Dachverband",
    "dv_Vom": "Vom Dachverband",
    "dv_Zum": "Zum Dachverband",
    "dv_adj": "er",
    "dv_akk": "den Dachverband",
    "dv_beim": "beim Dachverband",
    "dv_beim_anderen": "beim anderen Dachverband",
    "dv_dat": "dem Dachverband",
    "dv_deinem": "deinem Dachverband",
    "dv_deinen": "deinen Dachverband",
    "dv_deines": "deines Dachverbands",
    "dv_den_anderen": "den anderen Dachverband",
    "dv_der_andere": "der andere Dachverband",
    "dv_diese": "dieser Dachverband",
    "dv_diesem": "diesem Dachverband",
    "dv_diesen": "diesen Dachverband",
    "dv_dieses": "dieses Dachverbands",
    "dv_ein": "ein Dachverband",
    "dv_ein_anderer": "ein anderer Dachverband",
    "dv_einem": "einem Dachverband",
    "dv_einem_anderen": "einem anderen Dachverband",
    "dv_einen": "einen Dachverband",
    "dv_einen_anderen": "einen anderen Dachverband",
    "dv_eines": "eines Dachverbands",
    "dv_eines_anderen": "eines anderen Dachverbands",
    "dv_gen": "des Dachverbands",
    "dv_gender": "m",
    "dv_has": "",
    "dv_ihrem": "ihrem Dachverband",
    "dv_ihren": "ihren Dachverband",
    "dv_ihres": "ihres Dachverbands",
    "dv_im": "im Dachverband",
    "dv_kein": "kein Dachverband",
    "dv_nom": "der Dachverband",
    "dv_sg": "Dachverband",
    "dv_sg_gen": "Dachverbands",
    "dv_unser": "unser Dachverband",
    "dv_vom": "vom Dachverband",
    "dv_zum": "zum Dachverband",
    "e_Akk": "Den Verein",
    "e_Beim": "Beim Verein",
    "e_Beim_anderen": "Beim anderen Verein",
    "e_Dat": "Dem Verein",
    "e_Deinem": "Deinem Verein",
    "e_Deinen": "Deinen Verein",
    "e_Deines": "Deines Vereins",
    "e_Den_anderen": "Den anderen Verein",
    "e_Der_andere": "Der andere Verein",
    "e_Diese": "Dieser Verein",
    "e_Diesem": "Diesem Verein",
    "e_Diesen": "Diesen Verein",
    "e_Dieses": "Dieses Vereins",
    "e_Ein": "Ein Verein",
    "e_Ein_anderer": "Ein anderer Verein",
    "e_Einem": "Einem Verein",
    "e_Einem_anderen": "Einem anderen Verein",
    "e_Einen": "Einen Verein",
    "e_Einen_anderen": "Einen anderen Verein",
    "e_Eines": "Eines Vereins",
    "e_Eines_anderen": "Eines anderen Vereins",
    "e_Gen": "Des Vereins",
    "e_Ihrem": "Ihrem Verein",
    "e_Ihren": "Ihren Verein",
    "e_Ihres": "Ihres Vereins",
    "e_Im": "Im Verein",
    "e_Kein": "Kein Verein",
    "e_Nom": "Der Verein",
    "e_Pl": "Vereine",
    "e_Pl_dat": "Vereinen",
    "e_Sg": "Verein",
    "e_Sg_gen": "Vereins",
    "e_Unser": "Unser Verein",
    "e_Vom": "Vom Verein",
    "e_Zum": "Zum Verein",
    "e_adj": "er",
    "e_akk": "den Verein",
    "e_beim": "beim Verein",
    "e_beim_anderen": "beim anderen Verein",
    "e_dat": "dem Verein",
    "e_deinem": "deinem Verein",
    "e_deinen": "deinen Verein",
    "e_deines": "deines Vereins",
    "e_den_anderen": "den anderen Verein",
    "e_der_andere": "der andere Verein",
    "e_diese": "dieser Verein",
    "e_diesem": "diesem Verein",
    "e_diesen": "diesen Verein",
    "e_dieses": "dieses Vereins",
    "e_ein": "ein Verein",
    "e_ein_anderer": "ein anderer Verein",
    "e_einem": "einem Verein",
    "e_einem_anderen": "einem anderen Verein",
    "e_einen": "einen Verein",
    "e_einen_anderen": "einen anderen Verein",
    "e_eines": "eines Vereins",
    "e_eines_anderen": "eines anderen Vereins",
    "e_gen": "des Vereins",
    "e_gender": "m",
    "e_ihrem": "ihrem Verein",
    "e_ihren": "ihren Verein",
    "e_ihres": "ihres Vereins",
    "e_im": "im Verein",
    "e_kein": "kein Verein",
    "e_nom": "der Verein",
    "e_pl": "Vereine",
    "e_pl_dat": "Vereinen",
    "e_sg": "Verein",
    "e_sg_gen": "Vereins",
    "e_unser": "unser Verein",
    "e_vom": "vom Verein",
    "e_zum": "zum Verein",
    "ein": "ein Korps",
    "ein_anderer": "ein anderes Korps",
    "einem": "einem Korps",
    "einem_anderen": "einem anderen Korps",
    "einen": "ein Korps",
    "einen_anderen": "ein anderes Korps",
    "eines": "eines des Korps",
    "eines_anderen": "eines anderen des Korps",
    "gen": "des des Korps",
    "gender": "n",
    "ihrem": "ihrem Korps",
    "ihren": "ihr Korps",
    "ihres": "ihres des Korps",
    "im": "im Korps",
    "kein": "kein Korps",
    "nom": "das Korps",
    "pl": "Korps",
    "pl_dat": "Korps",
    "sg": "Korps",
    "sg_gen": "des Korps",
    "unser": "unser Korps",
    "vom": "vom Korps",
    "zum": "zum Korps"
   },
   "direct_members": false,
   "display_name": "SV Musterstadt",
   "donations_enabled": false,
   "federation_member_access": null,
   "fee_proofs_enabled": true,
   "has_federation": false,
   "home_focus": [],
   "id": 3843,
   "imprint_key": "NMjcNub4",
   "label": "Verein",
   "label_plural": "Vereine",
   "menu_layout": null,
   "modules": [
    "members",
    "cards",
    "portal",
    "awards",
    "qualifications",
    "honors",
    "events",
    "registrations",
    "meetings",
    "helpers",
    "training",
    "chronicle",
    "todos",
    "music",
    "scores",
    "competitions",
    "shooting",
    "entries",
    "calls",
    "circulars",
    "surveys",
    "pinboard",
    "docs",
    "social",
    "website",
    "finance",
    "expenses",
    "billing",
    "tax",
    "donations",
    "material",
    "orders",
    "infrastructure",
    "bookings",
    "obligations",
    "mcp",
    "api"
   ],
   "modules_pass_down": false,
   "name": "Schützenverein Musterstadt 1823 e.V.",
   "parent_display_name": null,
   "parent_name": null,
   "permissions": [
    "api.manage",
    "audit.view",
    "billing.edit",
    "billing.view",
    "bookings.edit",
    "bookings.view",
    "calls.edit",
    "calls.view",
    "cards.edit",
    "cards.view",
    "chronicle.edit",
    "chronicle.view",
    "circulars.edit",
    "circulars.view",
    "competitions.edit",
    "competitions.view",
    "docs.edit",
    "docs.view",
    "entries.edit",
    "entries.view",
    "events.edit",
    "events.view",
    "expenses.edit",
    "expenses.view",
    "export.full",
    "export.lists",
    "finance.edit",
    "finance.view",
    "helpers.edit",
    "helpers.view",
    "infrastructure.edit",
    "infrastructure.view",
    "logins.edit",
    "logins.view",
    "material.edit",
    "material.view",
    "mcp.connect",
    "meetings.edit",
    "meetings.view",
    "members.edit",
    "members.view",
    "music.edit",
    "music.view",
    "obligations.edit",
    "obligations.view",
    "orders.edit",
    "orders.view",
    "partners.edit",
    "partners.view",
    "peering.edit",
    "peering.view",
    "photos.edit",
    "photos.view",
    "pinboard.edit",
    "pinboard.view",
    "privacy.edit",
    "privacy.view",
    "registrations.edit",
    "registrations.view",
    "results.edit",
    "results.view",
    "roles.edit",
    "roles.preview",
    "roles.view",
    "scores.edit",
    "scores.view",
    "settings.edit",
    "settings.view",
    "surveys.edit",
    "surveys.view",
    "theme.edit",
    "theme.view",
    "todos.edit",
    "todos.view",
    "training.edit",
    "training.view",
    "webcontent.edit",
    "webcontent.view",
    "website.edit",
    "website.view"
   ],
   "registered": true,
   "reserves_enabled": true,
   "role_preview": {
    "active": null,
    "available": true
   },
   "sepa_enabled": true,
   "short_name": "SV Musterstadt",
   "theme": {
    "accent": "#c8a13a",
    "gradients": [],
    "inherited_from": {
     "colors": "Schützenverein Musterstadt 1823 e.V.",
     "logo": null
    },
    "logo_dark_url": null,
    "logo_url": null,
    "on_accent": "#1d2421",
    "on_primary": "#ffffff",
    "palette": [
     {
      "color": "#14365d",
      "name": "",
      "on_color": "#ffffff",
      "use": ""
     },
     {
      "color": "#c8a13a",
      "name": "",
      "on_color": "#1d2421",
      "use": ""
     }
    ],
    "palette_roles": {},
    "palette_roles_in_app": false,
    "primary": "#14365d"
   },
   "type": "club",
   "type_label": "Verein",
   "units_in_menu": true
  }
 ]
]

export const menue: (MenuLayoutState)[] = [
 {
  "can_undo": false,
  "layout": null,
  "max_areas": 12,
  "owned": true,
  "standard": {
   "areas": [
    {
     "id": "start",
     "label": "Start",
     "label_en": "Home"
    },
    {
     "id": "mitglieder",
     "label": "Mitglieder",
     "label_en": "Members"
    },
    {
     "id": "untereinheiten",
     "label": "Untereinheiten",
     "label_en": "Sub-units"
    },
    {
     "id": "planung",
     "label": "Planung",
     "label_en": "Planning"
    },
    {
     "id": "kommunikation",
     "label": "Kommunikation",
     "label_en": "Communication"
    },
    {
     "id": "webseite",
     "label": "Webseite",
     "label_en": "Website"
    },
    {
     "id": "vereinsleben",
     "label": "Vereinsleben",
     "label_en": "Club life"
    },
    {
     "id": "finanzen",
     "label": "Finanzen",
     "label_en": "Finances"
    },
    {
     "id": "verein",
     "label": "Einstellungen",
     "label_en": "Settings"
    }
   ],
   "items": {
    "abteilung": "mitglieder",
    "aufgaben": "planung",
    "auslagen": "finanzen",
    "belegung": "planung",
    "bestellungen": "vereinsleben",
    "chronik": "vereinsleben",
    "dokumente": "kommunikation",
    "dsgvo": "verein",
    "einstellungen": "verein",
    "finanzen": "finanzen",
    "fristenkalender": "planung",
    "geschaeftspartner": "finanzen",
    "helferdienste": "planung",
    "material": "planung",
    "mein-bereich": "start",
    "meldungen": "vereinsleben",
    "mitglieder": "mitglieder",
    "musik": "vereinsleben",
    "noten": "vereinsleben",
    "pinnwand": "kommunikation",
    "plattform": "verein",
    "rundschreiben": "kommunikation",
    "start": "start",
    "termine": "planung",
    "training": "planung",
    "umfragen": "kommunikation",
    "untereinheiten": "untereinheiten",
    "versammlungen": "planung",
    "webseite": "webseite",
    "wettbewerbe": "vereinsleben"
   }
  }
 }
]

export const mitgliedschaft: (MemberSettings)[] = [
 {
  "cancellation_notice_months": 3,
  "cancellation_period_end": "year",
  "card_wallet_enabled": true,
  "contact_changes_need_approval": false,
  "date_precision": "day",
  "federation_duration_rule": "all_reported",
  "id": 3843,
  "jubilee_years": [
   10,
   25,
   40,
   50,
   60
  ],
  "member_cancellation_enabled": true,
  "member_portal_enabled": true,
  "photo_approval_required": false,
  "type": "club",
  "unit_jubilee_years": [
   10,
   25,
   50,
   60,
   75,
   100,
   125,
   150,
   175,
   200
  ],
  "wallet_available": false
 }
]

export const netzwerke: (SocialLink[])[] = [
 [
  {
   "display": "instagram.example.test/sv-musterstadt",
   "id": 412,
   "kind": "instagram",
   "kind_label": "Instagram",
   "label": "",
   "position": 0,
   "url": "https://instagram.example.test/sv-musterstadt"
  },
  {
   "display": "facebook.example.test/sv-musterstadt",
   "id": 413,
   "kind": "facebook",
   "kind_label": "Facebook",
   "label": "",
   "position": 1,
   "url": "https://facebook.example.test/sv-musterstadt"
  },
  {
   "display": "tiktok.example.test/sv-musterstadt",
   "id": 414,
   "kind": "tiktok",
   "kind_label": "TikTok",
   "label": "",
   "position": 2,
   "url": "https://tiktok.example.test/sv-musterstadt"
  }
 ]
]

export const offen: (OpenTaskList)[] = [
 {
  "items": [
   {
    "area": "members",
    "created_at": "2026-12-02T07:20:54.560724Z",
    "detail": "möchte eigene Daten ändern",
    "kind": "change_request",
    "kind_label": "Datenänderung",
    "link": "/mitglieder/anfragen/aenderungen",
    "membership": 38011,
    "ref": 112,
    "title": "Mia Erdachtberg"
   },
   {
    "area": "members",
    "created_at": "2026-12-02T07:21:01.078934Z",
    "detail": "für ermäßigte Beiträge",
    "highlight": false,
    "kind": "fee_proofs_review",
    "kind_label": "Beitragsnachweise",
    "link": "/mitglieder/beitragsnachweise",
    "title": "1 Nachweis prüfen"
   },
   {
    "area": "members",
    "created_at": "2026-12-02T07:21:01.091337Z",
    "detail": "Ermäßigung beenden?",
    "highlight": false,
    "kind": "fee_proofs_stale",
    "kind_label": "Beitragsnachweise",
    "link": "/mitglieder/beitragsnachweise?stand=zwei-jahre",
    "title": "1 Ermäßigung ohne Nachweis seit zwei Jahren"
   },
   {
    "area": "finance",
    "created_at": "2026-12-02",
    "detail": "Lastschriftlauf anlegen",
    "kind": "debits_ready",
    "kind_label": "Lastschriften",
    "link": "/finanzen/lastschrift",
    "title": "1 Rechnung kann per Lastschrift eingezogen werden"
   },
   {
    "area": "finance",
    "created_at": "2026-01-05",
    "detail": "älteste vom 05.01.2026",
    "kind": "bookings_without_receipt",
    "kind_label": "Kassenbuch",
    "link": "/finanzen/kassenbuch?ohne_beleg=1",
    "title": "55 Buchungen ohne Beleg"
   },
   {
    "area": "meetings",
    "created_at": "2026-12-02T07:20:55.005318Z",
    "detail": "aufnehmen oder ablehnen",
    "kind": "meeting_motions",
    "kind_label": "Versammlung",
    "link": "/versammlungen?versammlung=486",
    "title": "1 Antrag zu „Jahreshauptversammlung“ eingegangen"
   },
   {
    "area": "todos",
    "can_edit": true,
    "created_at": "2026-12-02T07:20:55.130295Z",
    "detail": "07.12.2026",
    "due_label": "2026-12-07",
    "highlight": false,
    "kind": "todo",
    "kind_label": "Aufgabe",
    "link": "/aufgaben?aufgabe=753",
    "overdue": false,
    "ref": 753,
    "title": "Fahne abholen",
    "version": 3
   },
   {
    "area": "todos",
    "can_edit": true,
    "created_at": "2026-12-02T07:20:50.117290Z",
    "detail": "16.12.2026",
    "due_label": "2026-12-16",
    "highlight": false,
    "kind": "todo",
    "kind_label": "Aufgabe",
    "link": "/aufgaben?aufgabe=748",
    "overdue": false,
    "ref": 748,
    "title": "Festzelt für das Schützenfest bestellen",
    "version": 1
   },
   {
    "area": "todos",
    "can_edit": true,
    "created_at": "2026-12-02T07:20:50.265975Z",
    "detail": "23.12.2026",
    "due_label": "2026-12-23",
    "highlight": false,
    "kind": "todo",
    "kind_label": "Aufgabe",
    "link": "/aufgaben?aufgabe=751",
    "overdue": false,
    "ref": 751,
    "title": "Kassenprüfung terminieren",
    "version": 1
   },
   {
    "area": "todos",
    "can_edit": true,
    "created_at": "2026-12-02T07:20:50.212684Z",
    "detail": "01.01.2027",
    "due_label": "2027-01-01",
    "highlight": false,
    "kind": "todo",
    "kind_label": "Aufgabe",
    "link": "/aufgaben?aufgabe=749",
    "overdue": false,
    "ref": 749,
    "title": "Königssilber zur Reinigung bringen",
    "version": 1
   },
   {
    "area": "todos",
    "can_edit": true,
    "created_at": "2026-12-02T07:20:50.342553Z",
    "detail": "16.01.2027",
    "due_label": "2027-01-16",
    "highlight": false,
    "kind": "todo",
    "kind_label": "Aufgabe",
    "link": "/aufgaben?aufgabe=752",
    "overdue": false,
    "ref": 752,
    "title": "Jahresprogramm drucken lassen",
    "version": 1
   },
   {
    "area": "setup",
    "created_at": null,
    "detail": "Übersicht der Einrichtung öffnen",
    "kind": "setup_incomplete",
    "kind_label": "Einrichtung",
    "link": "/einstellungen/einrichtung",
    "paths": [
     "/finanzen/einrichtung/mahnstufen"
    ],
    "title": "1 Einrichtungspunkt fehlt noch"
   }
  ]
 }
]

export const protokoll: (AuditPage)[] = [
 {
  "count": 54,
  "page": 1,
  "pages": 2,
  "results": [
   {
    "action": "update",
    "action_label": "geändert",
    "changes": {
     "Fassung": [
      null,
      "1 (Meldung)"
     ],
     "Meldeweg": [
      null,
      "Brief"
     ]
    },
    "id": 6802,
    "object_repr": "Meldung Kreisvergleichsschießen",
    "object_type": "Meldung",
    "timestamp": "2026-12-02T08:21:00.409424+01:00",
    "undo": null,
    "user_email": "vorstand@sv-musterstadt.test",
    "via": ""
   },
   {
    "action": "create",
    "action_label": "angelegt",
    "changes": {
     "Aufgabe": [
      null,
      "Mannschaftsführer"
     ],
     "Ersatz": [
      null,
      false
     ],
     "Mitglied": [
      null,
      38011
     ],
     "Name": [
      null,
      "Mia Erdachtberg"
     ],
     "Reihenfolge": [
      null,
      1
     ],
     "Verein": [
      null,
      ""
     ],
     "block": [
      null,
      326
     ],
     "entry": [
      null,
      556
     ],
     "team": [
      null,
      84
     ]
    },
    "id": 6801,
    "object_repr": "gemeldete Person 87",
    "object_type": "gemeldete Person",
    "timestamp": "2026-12-02T08:21:00.329844+01:00",
    "undo": null,
    "user_email": "vorstand@sv-musterstadt.test",
    "via": ""
   },
   {
    "action": "create",
    "action_label": "angelegt",
    "changes": {
     "Mannschaft": [
      null,
      "SV Musterstadt I"
     ],
     "Reihenfolge": [
      null,
      1
     ],
     "block": [
      null,
      326
     ],
     "entry": [
      null,
      556
     ]
    },
    "id": 6800,
    "object_repr": "SV Musterstadt I",
    "object_type": "gemeldete Mannschaft",
    "timestamp": "2026-12-02T08:21:00.278148+01:00",
    "undo": null,
    "user_email": "vorstand@sv-musterstadt.test",
    "via": ""
   },
   {
    "action": "create",
    "action_label": "angelegt",
    "changes": {
     "Bestätigung": [
      null,
      ""
     ],
     "Notiz": [
      null,
      ""
     ],
     "Rückfrage des Veranstalters": [
      null,
      ""
     ],
     "Zustand": [
      null,
      "entwurf"
     ],
     "call": [
      null,
      208
     ],
     "geändert seit der letzten Fassung": [
      null,
      false
     ],
     "übertragen": [
      null,
      {}
     ]
    },
    "id": 6799,
    "object_repr": "Meldung Kreisvergleichsschießen",
    "object_type": "Meldung",
    "timestamp": "2026-12-02T08:21:00.264615+01:00",
    "undo": null,
    "user_email": "vorstand@sv-musterstadt.test",
    "via": ""
   },
   {
    "action": "update",
    "action_label": "geändert",
    "changes": {
     "Einstellungen": [
      {
       "min_teams": 1,
       "positions": []
      },
      {
       "max_size": 5,
       "max_teams": 2,
       "min_size": 1,
       "min_teams": 1,
       "positions": [
        "Mannschaftsführer"
       ],
       "substitutes": 1
      }
     ]
    },
    "id": 6798,
    "object_repr": "Mannschaften",
    "object_type": "Baustein der Ausschreibung",
    "timestamp": "2026-12-02T08:21:00.234296+01:00",
    "undo": null,
    "user_email": "vorstand@sv-musterstadt.test",
    "via": ""
   },
   {
    "action": "create",
    "action_label": "angelegt",
    "changes": {
     "Art": [
      null,
      "mannschaften"
     ],
     "Bezeichnung": [
      null,
      "Mannschaften"
     ],
     "Einstellungen": [
      null,
      {
       "min_teams": 1,
       "positions": []
      }
     ],
     "Hinweis": [
      null,
      ""
     ],
     "Pflicht": [
      null,
      true
     ],
     "Reihenfolge": [
      null,
      1
     ],
     "call": [
      null,
      208
     ]
    },
    "id": 6797,
    "object_repr": "Mannschaften",
    "object_type": "Baustein der Ausschreibung",
    "timestamp": "2026-12-02T08:21:00.199649+01:00",
    "undo": null,
    "user_email": "vorstand@sv-musterstadt.test",
    "via": ""
   },
   {
    "action": "create",
    "action_label": "angelegt",
    "changes": {
     "Angaben je Person": [
      null,
      []
     ],
     "Anrede": [
      null,
      "Sehr geehrte Damen und Herren,"
     ],
     "Anschrift": [
      null,
      ""
     ],
     "Bedingungen": [
      null,
      {}
     ],
     "Bedingungen sperren": [
      null,
      false
     ],
     "Beschreibung": [
      null,
      ""
     ],
     "Datum des Anlasses": [
      null,
      "2027-01-31"
     ],
     "E-Mail des Veranstalters": [
      null,
      "meldung@kreis-musterland.example"
     ],
     "Gebühr": [
      null,
      "mannschaft"
     ],
     "Meldeschluss": [
      null,
      "2027-01-11"
     ],
     "Ort": [
      null,
      "Beispielhausen"
     ],
     "Titel": [
      null,
      "Kreisvergleichsschießen"
     ],
     "Untereinheiten": [
      null,
      []
     ],
     "Veranstalter": [
      null,
      "Kreisverband Musterland e. V."
     ],
     "an eigene Untereinheiten": [
      null,
      false
     ],
     "fremden Wettbewerb anlegen": [
      null,
      false
     ],
     "Änderungen nach Meldeschluss": [
      null,
      "ersatz"
     ]
    },
    "id": 6796,
    "object_repr": "Kreisvergleichsschießen",
    "object_type": "Ausschreibung",
    "timestamp": "2026-12-02T08:21:00.190055+01:00",
    "undo": null,
    "user_email": "vorstand@sv-musterstadt.test",
    "via": ""
   },
   {
    "action": "create",
    "action_label": "angelegt",
    "changes": {
     "created by": [
      null,
      884
     ],
     "discount": [
      null,
      85
     ],
     "membership": [
      null,
      38011
     ],
     "von": [
      null,
      "2015-01-01"
     ]
    },
    "id": 6795,
    "object_repr": "discount assignment 85",
    "object_type": "discount assignment",
    "timestamp": "2026-12-02T08:21:00.021082+01:00",
    "undo": null,
    "user_email": "vorstand@sv-musterstadt.test",
    "via": ""
   },
   {
    "action": "create",
    "action_label": "angelegt",
    "changes": {
     "Abschlag in Prozent": [
      null,
      "50.00"
     ],
     "Arten von Nachweisen": [
      null,
      [
       "Immatrikulationsbescheinigung",
       "Bestätigung der Annahme als Doktorand/in",
       "Vergleichbarer Nachweis"
      ]
     ],
     "Bezeichnung": [
      null,
      "Studierende"
     ],
     "Nachreichen nach Beginn in Tagen": [
      null,
      28
     ],
     "deadline day": [
      null,
      28
     ],
     "deadline month": [
      null,
      2
     ],
     "nicht mehr verwendet": [
      null,
      false
     ],
     "notify after": [
      null,
      true
     ],
     "remind before days": [
      null,
      14
     ],
     "remind day": [
      null,
      15
     ],
     "remind month": [
      null,
      1
     ],
     "sort order": [
      null,
      1
     ]
    },
    "id": 6794,
    "object_repr": "Studierende",
    "object_type": "Ermäßigung mit Nachweis",
    "timestamp": "2026-12-02T08:20:59.986668+01:00",
    "undo": null,
    "user_email": "vorstand@sv-musterstadt.test",
    "via": ""
   },
   {
    "action": "update",
    "action_label": "geändert",
    "changes": {
     "Protokoll freigegeben": [
      null,
      "02c830f9ac163681879363ff82af5ad734ff91e3639cdd91e4311463144d6417"
     ]
    },
    "id": 6793,
    "object_repr": "meeting 487",
    "object_type": "meeting",
    "timestamp": "2026-12-02T08:20:59.768161+01:00",
    "undo": null,
    "user_email": "vorstand@sv-musterstadt.test",
    "via": ""
   },
   {
    "action": "update",
    "action_label": "geändert",
    "changes": {
     "Bestätigt (Protokollführung)": [
      null,
      "Vera Vorstand"
     ]
    },
    "id": 6792,
    "object_repr": "meeting 487",
    "object_type": "meeting",
    "timestamp": "2026-12-02T08:20:59.716148+01:00",
    "undo": null,
    "user_email": "vorstand@sv-musterstadt.test",
    "via": ""
   },
   {
    "action": "update",
    "action_label": "geändert",
    "changes": {
     "Bestätigt (Leitung)": [
      null,
      "Vera Vorstand"
     ]
    },
    "id": 6791,
    "object_repr": "meeting 487",
    "object_type": "meeting",
    "timestamp": "2026-12-02T08:20:59.685500+01:00",
    "undo": null,
    "user_email": "vorstand@sv-musterstadt.test",
    "via": ""
   },
   {
    "action": "update",
    "action_label": "geändert",
    "changes": {
     "Protokoll": [
      null,
      "bearbeitet"
     ],
     "status": [
      "held",
      "minutes"
     ],
     "version": [
      2,
      3
     ]
    },
    "id": 6790,
    "object_repr": "meeting 487",
    "object_type": "meeting",
    "timestamp": "2026-12-02T08:20:59.654176+01:00",
    "undo": null,
    "user_email": "vorstand@sv-musterstadt.test",
    "via": ""
   },
   {
    "action": "update",
    "action_label": "geändert",
    "changes": {
     "Leitung": [
      "",
      "Erika Vorsitz"
     ],
     "Protokollführung": [
      "",
      "Max Schrift"
     ],
     "status": [
      "draft",
      "held"
     ]
    },
    "id": 6789,
    "object_repr": "meeting 487",
    "object_type": "meeting",
    "timestamp": "2026-12-02T08:20:59.609578+01:00",
    "undo": null,
    "user_email": "vorstand@sv-musterstadt.test",
    "via": ""
   },
   {
    "action": "create",
    "action_label": "angelegt",
    "changes": {
     "Leitung": [
      null,
      ""
     ],
     "Notiz": [
      null,
      ""
     ],
     "Protokollführung": [
      null,
      ""
     ],
     "checkin key": [
      null,
      ""
     ],
     "checkin open": [
      null,
      false
     ],
     "created by": [
      null,
      884
     ],
     "event": [
      null,
      2931
     ],
     "kind": [
      null,
      402
     ],
     "remote": [
      null,
      false
     ],
     "status": [
      null,
      "draft"
     ],
     "version": [
      null,
      1
     ]
    },
    "id": 6788,
    "object_repr": "meeting 487",
    "object_type": "meeting",
    "timestamp": "2026-12-02T08:20:59.548313+01:00",
    "undo": {
     "change_set": "f6a5c39f-0358-40cf-bb55-34028d453d94",
     "is_undo": false,
     "reason": "Lässt sich nicht rückgängig machen.",
     "state": "blocked"
    },
    "user_email": "vorstand@sv-musterstadt.test",
    "via": ""
   },
   {
    "action": "update",
    "action_label": "geändert",
    "changes": {
     "Protokolle bestätigen zwei verschiedene Personen": [
      true,
      false
     ]
    },
    "id": 6787,
    "object_repr": "Schützenverein Musterstadt 1823 e.V.",
    "object_type": "Organisation",
    "timestamp": "2026-12-02T08:20:59.451570+01:00",
    "undo": {
     "change_set": "8d95a9bf-6fc7-4ad3-976a-e4b5d1a14560",
     "is_undo": false,
     "reason": "Sammeländerung, lässt sich nicht rückgängig machen.",
     "state": "blocked"
    },
    "user_email": "vorstand@sv-musterstadt.test",
    "via": ""
   },
   {
    "action": "update",
    "action_label": "geändert",
    "changes": {
     "Kündigung": [
      "offen",
      "zurückgenommen"
     ]
    },
    "id": 6786,
    "object_repr": "Kündigung 111",
    "object_type": "Kündigung",
    "timestamp": "2026-12-02T08:20:59.395444+01:00",
    "undo": null,
    "user_email": "major.jaeger@sv-musterstadt.test",
    "via": ""
   },
   {
    "action": "create",
    "action_label": "angelegt",
    "changes": {
     "Kündigung zum": [
      null,
      "2027-12-31"
     ]
    },
    "id": 6785,
    "object_repr": "Kündigung 111",
    "object_type": "Kündigung",
    "timestamp": "2026-12-02T08:20:59.364614+01:00",
    "undo": null,
    "user_email": "major.jaeger@sv-musterstadt.test",
    "via": ""
   },
   {
    "action": "update",
    "action_label": "geändert",
    "changes": {
     "Mitglieder können im Mitgliederbereich kündigen": [
      false,
      true
     ]
    },
    "id": 6784,
    "object_repr": "Schützenverein Musterstadt 1823 e.V.",
    "object_type": "Organisation",
    "timestamp": "2026-12-02T08:20:59.310331+01:00",
    "undo": {
     "change_set": "ba044f26-a5e0-444d-b98e-9d090af99154",
     "is_undo": false,
     "reason": "Sammeländerung, lässt sich nicht rückgängig machen.",
     "state": "blocked"
    },
    "user_email": "vorstand@sv-musterstadt.test",
    "via": ""
   },
   {
    "action": "update",
    "action_label": "geändert",
    "changes": {
     "versendet": [
      null,
      "212 E-Mails, 0 Briefe"
     ]
    },
    "id": 6783,
    "object_repr": "Einladung zum Sommerfest",
    "object_type": "Rundschreiben",
    "timestamp": "2026-12-02T08:20:59.051277+01:00",
    "undo": null,
    "user_email": "vorstand@sv-musterstadt.test",
    "via": ""
   },
   {
    "action": "create",
    "action_label": "angelegt",
    "changes": {
     "Betreff": [
      null,
      "Einladung zum Sommerfest"
     ]
    },
    "id": 6782,
    "object_repr": "Einladung zum Sommerfest",
    "object_type": "Rundschreiben",
    "timestamp": "2026-12-02T08:20:56.794565+01:00",
    "undo": null,
    "user_email": "vorstand@sv-musterstadt.test",
    "via": ""
   },
   {
    "action": "update",
    "action_label": "geändert",
    "changes": {
     "status": [
      "draft",
      "published"
     ],
     "version": [
      1,
      2
     ]
    },
    "id": 6781,
    "object_repr": "helper plan 229",
    "object_type": "helper plan",
    "timestamp": "2026-12-02T08:20:56.740789+01:00",
    "undo": null,
    "user_email": "vorstand@sv-musterstadt.test",
    "via": ""
   },
   {
    "action": "create",
    "action_label": "angelegt",
    "changes": {
     "Hinweis": [
      null,
      ""
     ],
     "Titel": [
      null,
      "Sommerfest"
     ],
     "cancel days": [
      null,
      2
     ],
     "created by": [
      null,
      884
     ],
     "max shifts": [
      null,
      2
     ],
     "remind days": [
      null,
      1
     ],
     "show names": [
      null,
      true
     ],
     "signup": [
      null,
      "self"
     ],
     "status": [
      null,
      "draft"
     ],
     "version": [
      null,
      1
     ]
    },
    "id": 6780,
    "object_repr": "helper plan 229",
    "object_type": "helper plan",
    "timestamp": "2026-12-02T08:20:56.681565+01:00",
    "undo": null,
    "user_email": "vorstand@sv-musterstadt.test",
    "via": ""
   },
   {
    "action": "update",
    "action_label": "geändert",
    "changes": {
     "Auslage ausgezahlt": [
      "A2026-0001",
      "40,00 € von Girokonto (2026-0060)"
     ]
    },
    "id": 6779,
    "object_repr": "expense claim 128",
    "object_type": "expense claim",
    "timestamp": "2026-12-02T08:20:56.529777+01:00",
    "undo": {
     "change_set": "dbdefcc3-826b-4eb2-a235-cb06554f2f2f",
     "is_undo": false,
     "reason": "Betrifft Belege (Dateien).",
     "state": "blocked"
    },
    "user_email": "vorstand@sv-musterstadt.test",
    "via": ""
   },
   {
    "action": "create",
    "action_label": "angelegt",
    "changes": {
     "SEPA-Mandat": [
      null,
      "MITGL-2031-1 (DE02 **** 2051)"
     ]
    },
    "id": 6778,
    "object_repr": "SEPA-Mandat 118",
    "object_type": "SEPA-Mandat",
    "timestamp": "2026-12-02T08:20:56.155450+01:00",
    "undo": null,
    "user_email": "vorstand@sv-musterstadt.test",
    "via": ""
   },
   {
    "action": "update",
    "action_label": "geändert",
    "changes": {
     "Rechnung": [
      "Entwurf",
      "R2026-0001 festgeschrieben"
     ]
    },
    "id": 6777,
    "object_repr": "Rechnung 197",
    "object_type": "Rechnung",
    "timestamp": "2026-12-02T08:20:56.091709+01:00",
    "undo": null,
    "user_email": "vorstand@sv-musterstadt.test",
    "via": ""
   },
   {
    "action": "create",
    "action_label": "angelegt",
    "changes": {
     "Rechnung": [
      null,
      "Entwurf für Mia Erdachtberg"
     ]
    },
    "id": 6776,
    "object_repr": "Rechnung 197",
    "object_type": "Rechnung",
    "timestamp": "2026-12-02T08:20:55.981771+01:00",
    "undo": {
     "change_set": "2661f737-ba5b-4d07-b791-ca490430bf06",
     "is_undo": false,
     "reason": "",
     "state": "possible"
    },
    "user_email": "vorstand@sv-musterstadt.test",
    "via": ""
   },
   {
    "action": "update",
    "action_label": "geändert",
    "changes": {
     "Aufgabe": [
      "",
      "update"
     ]
    },
    "id": 6775,
    "object_repr": "Aufgabe",
    "object_type": "Aufgabe",
    "timestamp": "2026-12-02T08:20:55.687364+01:00",
    "undo": {
     "change_set": "f1ac75eb-7651-470c-8b13-48484fb2101c",
     "is_undo": false,
     "reason": "Freigaben lassen sich nicht rückgängig machen.",
     "state": "blocked"
    },
    "user_email": "vorstand@sv-musterstadt.test",
    "via": ""
   },
   {
    "action": "update",
    "action_label": "geändert",
    "changes": {
     "Text": [
      "Fundsache: Schlüssel",
      "Fundsache: Schlüsselbund"
     ],
     "edited at": [
      null,
      "2026-12-02T07:20:55.101326+00:00"
     ],
     "version": [
      1,
      2
     ]
    },
    "id": 6774,
    "object_repr": "notice 703",
    "object_type": "notice",
    "timestamp": "2026-12-02T08:20:55.109706+01:00",
    "undo": null,
    "user_email": "vorstand@sv-musterstadt.test",
    "via": ""
   },
   {
    "action": "create",
    "action_label": "angelegt",
    "changes": {
     "Anzeigen bis": [
      null,
      "2026-12-11"
     ],
     "Text": [
      null,
      "Fundsache: Schlüssel"
     ],
     "author": [
      null,
      "Vera Vorstand"
     ],
     "created by": [
      null,
      884
     ],
     "pinned": [
      null,
      false
     ],
     "push": [
      null,
      false
     ],
     "version": [
      null,
      1
     ]
    },
    "id": 6773,
    "object_repr": "notice 703",
    "object_type": "notice",
    "timestamp": "2026-12-02T08:20:55.076989+01:00",
    "undo": null,
    "user_email": "vorstand@sv-musterstadt.test",
    "via": ""
   },
   {
    "action": "create",
    "action_label": "angelegt",
    "changes": {
     "Leitung": [
      null,
      ""
     ],
     "Notiz": [
      null,
      ""
     ],
     "Protokollführung": [
      null,
      ""
     ],
     "checkin key": [
      null,
      ""
     ],
     "checkin open": [
      null,
      false
     ],
     "created by": [
      null,
      884
     ],
     "event": [
      null,
      2930
     ],
     "kind": [
      null,
      402
     ],
     "remote": [
      null,
      false
     ],
     "status": [
      null,
      "draft"
     ],
     "version": [
      null,
      1
     ]
    },
    "id": 6772,
    "object_repr": "meeting 486",
    "object_type": "meeting",
    "timestamp": "2026-12-02T08:20:55.020268+01:00",
    "undo": {
     "change_set": "fa92f57a-71d7-459d-9731-f30f8f12dccc",
     "is_undo": false,
     "reason": "Lässt sich nicht rückgängig machen.",
     "state": "blocked"
    },
    "user_email": "vorstand@sv-musterstadt.test",
    "via": ""
   },
   {
    "action": "update",
    "action_label": "geändert",
    "changes": {
     "Status": [
      "Entwurf",
      "läuft"
     ]
    },
    "id": 6771,
    "object_repr": "survey 114",
    "object_type": "survey",
    "timestamp": "2026-12-02T08:20:54.703481+01:00",
    "undo": null,
    "user_email": "vorstand@sv-musterstadt.test",
    "via": ""
   },
   {
    "action": "create",
    "action_label": "angelegt",
    "changes": {
     "Beschreibung": [
      null,
      ""
     ],
     "Ende": [
      null,
      "2026-12-09T08:20:54.276172+01:00"
     ],
     "Titel": [
      null,
      "Ausflug im Sommer"
     ],
     "audience": [
      null,
      "members"
     ],
     "created by": [
      null,
      884
     ],
     "event": [
      null,
      2912
     ],
     "filters": [
      null,
      {}
     ],
     "keep months": [
      null,
      12
     ],
     "names": [
      null,
      "open"
     ],
     "persons": [
      null,
      []
     ],
     "results": [
      null,
      "always"
     ],
     "status": [
      null,
      "draft"
     ],
     "version": [
      null,
      1
     ]
    },
    "id": 6770,
    "object_repr": "survey 114",
    "object_type": "survey",
    "timestamp": "2026-12-02T08:20:54.671035+01:00",
    "undo": null,
    "user_email": "vorstand@sv-musterstadt.test",
    "via": ""
   },
   {
    "action": "update",
    "action_label": "geändert",
    "changes": {
     "Foto des Mitglieds": [
      null,
      "freigegeben"
     ]
    },
    "id": 6769,
    "object_repr": "Vereinsmitgliedschaft 38011",
    "object_type": "Mitgliedschaft",
    "timestamp": "2026-12-02T08:20:54.630227+01:00",
    "undo": null,
    "user_email": "vorstand@sv-musterstadt.test",
    "via": ""
   },
   {
    "action": "update",
    "action_label": "geändert",
    "changes": {
     "Foto": [
      null,
      "vom Mitglied in der App hochgeladen (wartet auf Freigabe)"
     ],
     "Foto-Einwilligung": [
      null,
      "02.12.2026 (Mitglied, App)"
     ]
    },
    "id": 6768,
    "object_repr": "Vereinsmitgliedschaft 38011",
    "object_type": "Mitgliedschaft",
    "timestamp": "2026-12-02T08:20:54.598450+01:00",
    "undo": null,
    "user_email": "major.jaeger@sv-musterstadt.test",
    "via": ""
   },
   {
    "action": "create",
    "action_label": "angelegt",
    "changes": {
     "last_name": [
      "Erdachtberg",
      "Muster-Beispiel"
     ]
    },
    "id": 6767,
    "object_repr": "Änderungsmeldung 112",
    "object_type": "Datenänderung",
    "timestamp": "2026-12-02T08:20:54.565098+01:00",
    "undo": null,
    "user_email": "major.jaeger@sv-musterstadt.test",
    "via": ""
   },
   {
    "action": "update",
    "action_label": "geändert",
    "changes": {
     "Telefon": [
      "",
      "0123 456789"
     ]
    },
    "id": 6766,
    "object_repr": "Vereinsmitgliedschaft 38011",
    "object_type": "Mitgliedschaft",
    "timestamp": "2026-12-02T08:20:54.524210+01:00",
    "undo": {
     "change_set": "19c49ab6-b9d7-4d72-b059-ab53df9b91f6",
     "is_undo": false,
     "reason": "",
     "state": "possible"
    },
    "user_email": "major.jaeger@sv-musterstadt.test",
    "via": ""
   },
   {
    "action": "update",
    "action_label": "geändert",
    "changes": {
     "Rückmeldung Erdachtberg, Mia": [
      null,
      "Zusage"
     ]
    },
    "id": 6765,
    "object_repr": "Generalversammlung",
    "object_type": "Termin",
    "timestamp": "2026-12-02T08:20:54.420201+01:00",
    "undo": {
     "change_set": "c94ddaf9-c407-4dd0-a379-7934f993d10c",
     "is_undo": false,
     "reason": "",
     "state": "possible"
    },
    "user_email": "major.jaeger@sv-musterstadt.test",
    "via": ""
   },
   {
    "action": "update",
    "action_label": "geändert",
    "changes": {
     "Ausgeblendet": [
      null,
      "Bezirksjugendtag (29.12.2026)"
     ]
    },
    "id": 6764,
    "object_repr": "Bezirksverband",
    "object_type": "Fremder Kalender",
    "timestamp": "2026-12-02T08:20:54.201189+01:00",
    "undo": {
     "change_set": "d21d25d8-6b0d-4dbd-9626-1159e573bf60",
     "is_undo": false,
     "reason": "",
     "state": "possible"
    },
    "user_email": "vorstand@sv-musterstadt.test",
    "via": ""
   },
   {
    "action": "create",
    "action_label": "angelegt",
    "changes": {
     "Abruf aktiv": [
      null,
      true
     ],
     "Art": [
      null,
      "ical"
     ],
     "Kategorie": [
      null,
      687
     ],
     "Name": [
      null,
      "Bezirksverband"
     ],
     "Sichtbarkeit": [
      null,
      "members"
     ],
     "an Untereinheiten weitergeben": [
      null,
      false
     ]
    },
    "id": 6763,
    "object_repr": "Bezirksverband",
    "object_type": "Fremder Kalender",
    "timestamp": "2026-12-02T08:20:53.968252+01:00",
    "undo": {
     "change_set": "296fc6be-b1d5-4424-9db8-1ed526971a32",
     "is_undo": false,
     "reason": "",
     "state": "possible"
    },
    "user_email": "vorstand@sv-musterstadt.test",
    "via": ""
   },
   {
    "action": "update",
    "action_label": "geändert",
    "changes": {
     "Kalender öffentlich": [
      false,
      true
     ]
    },
    "id": 6762,
    "object_repr": "Kalender öffentlich: False",
    "object_type": "Öffentlicher Kalender",
    "timestamp": "2026-12-02T08:20:53.920923+01:00",
    "undo": {
     "change_set": "339d1907-78c5-40c3-87ab-8e6fbb84d6f9",
     "is_undo": false,
     "reason": "",
     "state": "possible"
    },
    "user_email": "vorstand@sv-musterstadt.test",
    "via": ""
   },
   {
    "action": "create",
    "action_label": "angelegt",
    "changes": {
     "Akzentfarbe": [
      null,
      ""
     ],
     "Farbrollen": [
      null,
      {}
     ],
     "Farbrollen auch in HUBIplan": [
      null,
      false
     ],
     "Genauigkeit für Mitgliedschaften und Jubiläen": [
      null,
      ""
     ],
     "Geschäftsjahr beginnt am Tag": [
      null,
      1
     ],
     "Geschäftsjahr beginnt im Monat": [
      null,
      1
     ],
     "Homepage auf der Webseite verlinken": [
      null,
      false
     ],
     "Kurzname": [
      null,
      ""
     ],
     "Logo/Wappen": [
      null,
      ""
     ],
     "Logo/Wappen für den Dunkelmodus": [
      null,
      ""
     ],
     "Mitglieder beitragsfrei": [
      null,
      false
     ],
     "Name": [
      null,
      "Jugendgruppe"
     ],
     "Name der Hauptfarbe": [
      null,
      ""
     ],
     "Name der Zweitfarbe": [
      null,
      ""
     ],
     "Primärfarbe": [
      null,
      ""
     ],
     "Reihenfolge": [
      null,
      8
     ],
     "Verläufe": [
      null,
      []
     ],
     "Verwendung der Hauptfarbe": [
      null,
      ""
     ],
     "Verwendung der Zweitfarbe": [
      null,
      ""
     ],
     "Vorschaubild der Homepage": [
      null,
      ""
     ],
     "Website": [
      null,
      ""
     ],
     "aktiv": [
      null,
      true
     ],
     "eigener Arbeitsbereich": [
      null,
      false
     ],
     "steuerlich selbständig": [
      null,
      false
     ],
     "verwaltet sich selbst": [
      null,
      false
     ],
     "weitere Farben": [
      null,
      []
     ],
     "übergeordnete Organisation": [
      null,
      3843
     ]
    },
    "id": 6761,
    "object_repr": "Jugendgruppe",
    "object_type": "Korps",
    "timestamp": "2026-12-02T08:20:53.884015+01:00",
    "undo": {
     "change_set": "84f51f4f-9f6a-48ee-ade9-6cf9dd88ef4c",
     "is_undo": false,
     "reason": "",
     "state": "possible"
    },
    "user_email": "vorstand@sv-musterstadt.test",
    "via": ""
   },
   {
    "action": "update",
    "action_label": "geändert",
    "changes": {
     "Serientermin": [
      "Sitzung der Korpsführer am 08.01.2027",
      "verschoben"
     ]
    },
    "id": 6760,
    "object_repr": "Sitzung der Korpsführer",
    "object_type": "Termin",
    "timestamp": "2026-12-02T08:20:53.773454+01:00",
    "undo": {
     "change_set": "cc794327-ecbb-402e-9d0f-ef04f3213e1b",
     "is_undo": false,
     "reason": "",
     "state": "possible"
    },
    "user_email": "vorstand@sv-musterstadt.test",
    "via": ""
   },
   {
    "action": "update",
    "action_label": "geändert",
    "changes": {
     "Serientermin": [
      "Sitzung der Korpsführer am 08.12.2026",
      "abgesagt"
     ]
    },
    "id": 6759,
    "object_repr": "Sitzung der Korpsführer",
    "object_type": "Termin",
    "timestamp": "2026-12-02T08:20:53.524056+01:00",
    "undo": {
     "change_set": "83ae526a-ba7d-4308-8d50-7c371d837119",
     "is_undo": false,
     "reason": "",
     "state": "possible"
    },
    "user_email": "vorstand@sv-musterstadt.test",
    "via": ""
   },
   {
    "action": "update",
    "action_label": "geändert",
    "changes": {
     "wiederholen bis": [
      null,
      "2027-09-28"
     ]
    },
    "id": 6758,
    "object_repr": "Sitzung der Korpsführer",
    "object_type": "Termin",
    "timestamp": "2026-12-02T08:20:53.292805+01:00",
    "undo": {
     "change_set": "e6544c8a-15db-4d84-a159-e8a0745ac564",
     "is_undo": false,
     "reason": "",
     "state": "possible"
    },
    "user_email": "vorstand@sv-musterstadt.test",
    "via": ""
   },
   {
    "action": "create",
    "action_label": "angelegt",
    "changes": {
     "Abschnitte": [
      null,
      []
     ],
     "Adresse": [
      null,
      "biwak"
     ],
     "Art": [
      null,
      "page"
     ],
     "Bilderkarussell": [
      null,
      []
     ],
     "Bildunterschriften zeigen": [
      null,
      false
     ],
     "Reihenfolge im Menü": [
      null,
      2
     ],
     "Termin": [
      null,
      2915
     ],
     "Text": [
      null,
      ""
     ],
     "Titel": [
      null,
      "Biwak"
     ],
     "Wechsel nach (Sekunden)": [
      null,
      7
     ],
     "Zeitleiste": [
      null,
      []
     ],
     "im Menü zeigen": [
      null,
      true
     ],
     "nach dem Ende ausblenden": [
      null,
      false
     ],
     "neueste Einträge oben": [
      null,
      false
     ],
     "published body": [
      null,
      ""
     ],
     "published gallery": [
      null,
      []
     ],
     "published gallery interval": [
      null,
      7
     ],
     "published gallery random": [
      null,
      false
     ],
     "published sections": [
      null,
      []
     ],
     "published show captions": [
      null,
      false
     ],
     "published timeline": [
      null,
      []
     ],
     "published timeline newest first": [
      null,
      false
     ],
     "published title": [
      null,
      ""
     ],
     "updated by": [
      null,
      884
     ],
     "website": [
      null,
      128
     ],
     "zufälliges Startbild": [
      null,
      false
     ]
    },
    "id": 6757,
    "object_repr": "Biwak",
    "object_type": "Text der Webseite",
    "timestamp": "2026-12-02T08:20:53.161869+01:00",
    "undo": null,
    "user_email": "vorstand@sv-musterstadt.test",
    "via": ""
   },
   {
    "action": "create",
    "action_label": "angelegt",
    "changes": {
     "Betreff": [
      null,
      "Biwak am 23.05.2027"
     ],
     "Termin": [
      null,
      "Biwak"
     ]
    },
    "id": 6756,
    "object_repr": "Biwak am 23.05.2027",
    "object_type": "Rundschreiben",
    "timestamp": "2026-12-02T08:20:53.123404+01:00",
    "undo": null,
    "user_email": "vorstand@sv-musterstadt.test",
    "via": ""
   },
   {
    "action": "create",
    "action_label": "angelegt",
    "changes": {
     "Hinweis": [
      null,
      ""
     ],
     "Titel": [
      null,
      "Thekendienst"
     ],
     "cancel days": [
      null,
      2
     ],
     "created by": [
      null,
      884
     ],
     "event": [
      null,
      2915
     ],
     "remind days": [
      null,
      1
     ],
     "show names": [
      null,
      true
     ],
     "signup": [
      null,
      "self"
     ],
     "status": [
      null,
      "draft"
     ],
     "version": [
      null,
      1
     ]
    },
    "id": 6755,
    "object_repr": "helper plan 228",
    "object_type": "helper plan",
    "timestamp": "2026-12-02T08:20:52.963141+01:00",
    "undo": null,
    "user_email": "vorstand@sv-musterstadt.test",
    "via": ""
   },
   {
    "action": "update",
    "action_label": "geändert",
    "changes": {
     "Veranstaltung": [
      null,
      "Biwak"
     ]
    },
    "id": 6754,
    "object_repr": "Biwak",
    "object_type": "Termin",
    "timestamp": "2026-12-02T08:20:52.817688+01:00",
    "undo": {
     "change_set": "5a476f2a-bad8-4f19-9da7-18956713cc00",
     "is_undo": false,
     "reason": "",
     "state": "possible"
    },
    "user_email": "vorstand@sv-musterstadt.test",
    "via": ""
   },
   {
    "action": "create",
    "action_label": "angelegt",
    "changes": {
     "Name": [
      null,
      "Biwak"
     ]
    },
    "id": 6753,
    "object_repr": "Biwak",
    "object_type": "Veranstaltung",
    "timestamp": "2026-12-02T08:20:52.803053+01:00",
    "undo": {
     "change_set": "5a476f2a-bad8-4f19-9da7-18956713cc00",
     "is_undo": false,
     "reason": "",
     "state": "possible"
    },
    "user_email": "vorstand@sv-musterstadt.test",
    "via": ""
   }
  ]
 }
]

export const rechte: (CatalogModule[])[] = [
 [
  {
   "id": "members",
   "kind": "area",
   "label": "Mitglieder",
   "levels": [
    {
     "code": "members.view",
     "label": "Liste, Akten, Ämter, Ehrungen, Würden und Jubiläen sehen",
     "level": "view"
    },
    {
     "code": "members.edit",
     "label": "Mitglieder anlegen und ändern, Austritte, Import",
     "level": "edit"
    }
   ],
   "module": "members",
   "permissions": [
    {
     "code": "members.view",
     "label": "Liste, Akten, Ämter, Ehrungen, Würden und Jubiläen sehen",
     "level": "view"
    },
    {
     "code": "members.edit",
     "label": "Mitglieder anlegen und ändern, Austritte, Import",
     "level": "edit"
    }
   ]
  },
  {
   "id": "photos",
   "kind": "area",
   "label": "Fotos",
   "levels": [
    {
     "code": "photos.view",
     "label": "Fotos der Mitglieder sehen",
     "level": "view"
    },
    {
     "code": "photos.edit",
     "label": "Fotos hochladen, Einwilligungen und Freigabelinks",
     "level": "edit"
    }
   ],
   "module": "members",
   "permissions": [
    {
     "code": "photos.view",
     "label": "Fotos der Mitglieder sehen",
     "level": "view"
    },
    {
     "code": "photos.edit",
     "label": "Fotos hochladen, Einwilligungen und Freigabelinks",
     "level": "edit"
    }
   ]
  },
  {
   "id": "cards",
   "kind": "area",
   "label": "Mitgliedsausweise",
   "levels": [
    {
     "code": "cards.view",
     "label": "Ausweise sehen und prüfen",
     "level": "view"
    },
    {
     "code": "cards.edit",
     "label": "Ausweise (QR-Code) erstellen und sperren",
     "level": "edit"
    }
   ],
   "module": "cards",
   "permissions": [
    {
     "code": "cards.view",
     "label": "Ausweise sehen und prüfen",
     "level": "view"
    },
    {
     "code": "cards.edit",
     "label": "Ausweise (QR-Code) erstellen und sperren",
     "level": "edit"
    }
   ]
  },
  {
   "id": "logins",
   "kind": "area",
   "label": "Zugänge der Mitglieder",
   "levels": [
    {
     "code": "logins.view",
     "label": "Sehen, wer einen Zugang hat",
     "level": "view"
    },
    {
     "code": "logins.edit",
     "label": "Anmeldelinks schicken und Zugänge beenden",
     "level": "edit"
    }
   ],
   "module": "members",
   "permissions": [
    {
     "code": "logins.view",
     "label": "Sehen, wer einen Zugang hat",
     "level": "view"
    },
    {
     "code": "logins.edit",
     "label": "Anmeldelinks schicken und Zugänge beenden",
     "level": "edit"
    }
   ]
  },
  {
   "id": "settings",
   "kind": "area",
   "label": "Einstellungen",
   "levels": [
    {
     "code": "settings.view",
     "label": "Organisationsdaten, Satzung, Mitgliedsarten, Zusatzfelder, Briefvorlage und Impressum sehen",
     "level": "view"
    },
    {
     "code": "settings.edit",
     "label": "Organisationsdaten und Korps bearbeiten",
     "level": "edit"
    }
   ],
   "module": "",
   "permissions": [
    {
     "code": "settings.view",
     "label": "Organisationsdaten, Satzung, Mitgliedsarten, Zusatzfelder, Briefvorlage und Impressum sehen",
     "level": "view"
    },
    {
     "code": "settings.edit",
     "label": "Organisationsdaten und Korps bearbeiten",
     "level": "edit"
    }
   ]
  },
  {
   "id": "theme",
   "kind": "area",
   "label": "Erscheinungsbild",
   "levels": [
    {
     "code": "theme.view",
     "label": "Farben, Logo und Designs sehen",
     "level": "view"
    },
    {
     "code": "theme.edit",
     "label": "Erscheinungsbild ändern",
     "level": "edit"
    }
   ],
   "module": "",
   "permissions": [
    {
     "code": "theme.view",
     "label": "Farben, Logo und Designs sehen",
     "level": "view"
    },
    {
     "code": "theme.edit",
     "label": "Erscheinungsbild ändern",
     "level": "edit"
    }
   ]
  },
  {
   "id": "roles",
   "kind": "area",
   "label": "Rollen und Rechte",
   "levels": [
    {
     "code": "roles.view",
     "label": "Rollen, Rechte und Inhaber sehen",
     "level": "view"
    },
    {
     "code": "roles.edit",
     "label": "Rollen festlegen und besetzen",
     "level": "edit"
    }
   ],
   "module": "",
   "permissions": [
    {
     "code": "roles.view",
     "label": "Rollen, Rechte und Inhaber sehen",
     "level": "view"
    },
    {
     "code": "roles.edit",
     "label": "Rollen festlegen und besetzen",
     "level": "edit"
    }
   ]
  },
  {
   "id": "todos",
   "kind": "area",
   "label": "Aufgaben",
   "levels": [
    {
     "code": "todos.view",
     "label": "Eigene und mit mir geteilte Aufgaben",
     "level": "view"
    },
    {
     "code": "todos.edit",
     "label": "Aufgaben mit anderen teilen",
     "level": "edit"
    }
   ],
   "module": "todos",
   "permissions": [
    {
     "code": "todos.view",
     "label": "Eigene und mit mir geteilte Aufgaben",
     "level": "view"
    },
    {
     "code": "todos.edit",
     "label": "Aufgaben mit anderen teilen",
     "level": "edit"
    }
   ]
  },
  {
   "id": "chronicle",
   "kind": "area",
   "label": "Chronik",
   "levels": [
    {
     "code": "chronicle.view",
     "label": "Chronik lesen",
     "level": "view"
    },
    {
     "code": "chronicle.edit",
     "label": "Chronik pflegen: Zeitleiste, Einleitung und Bilder",
     "level": "edit"
    }
   ],
   "module": "chronicle",
   "permissions": [
    {
     "code": "chronicle.view",
     "label": "Chronik lesen",
     "level": "view"
    },
    {
     "code": "chronicle.edit",
     "label": "Chronik pflegen: Zeitleiste, Einleitung und Bilder",
     "level": "edit"
    }
   ]
  },
  {
   "id": "material",
   "kind": "area",
   "label": "Material",
   "levels": [
    {
     "code": "material.view",
     "label": "Materialbestand und Zuordnungen sehen",
     "level": "view"
    },
    {
     "code": "material.edit",
     "label": "Material, Standorte und Zuordnungen bearbeiten",
     "level": "edit"
    }
   ],
   "module": "material",
   "permissions": [
    {
     "code": "material.view",
     "label": "Materialbestand und Zuordnungen sehen",
     "level": "view"
    },
    {
     "code": "material.edit",
     "label": "Material, Standorte und Zuordnungen bearbeiten",
     "level": "edit"
    }
   ]
  },
  {
   "id": "orders",
   "kind": "area",
   "label": "Bestellungen",
   "levels": [
    {
     "code": "orders.view",
     "label": "Sammelbestellungen und Bestellungen der Mitglieder sehen",
     "level": "view"
    },
    {
     "code": "orders.edit",
     "label": "Sammelbestellungen anlegen, Bestellungen eintragen, Ausgabe abhaken; Rechnungen nur zusammen mit dem Recht für Rechnungen",
     "level": "edit"
    }
   ],
   "module": "orders",
   "permissions": [
    {
     "code": "orders.view",
     "label": "Sammelbestellungen und Bestellungen der Mitglieder sehen",
     "level": "view"
    },
    {
     "code": "orders.edit",
     "label": "Sammelbestellungen anlegen, Bestellungen eintragen, Ausgabe abhaken; Rechnungen nur zusammen mit dem Recht für Rechnungen",
     "level": "edit"
    }
   ]
  },
  {
   "id": "infrastructure",
   "kind": "area",
   "label": "Infrastruktur",
   "levels": [
    {
     "code": "infrastructure.view",
     "label": "Infrastruktur wie Schießstand oder Vereinsheim sehen",
     "level": "view"
    },
    {
     "code": "infrastructure.edit",
     "label": "Infrastruktur, Bereiche und Zuordnungen bearbeiten",
     "level": "edit"
    }
   ],
   "module": "infrastructure",
   "permissions": [
    {
     "code": "infrastructure.view",
     "label": "Infrastruktur wie Schießstand oder Vereinsheim sehen",
     "level": "view"
    },
    {
     "code": "infrastructure.edit",
     "label": "Infrastruktur, Bereiche und Zuordnungen bearbeiten",
     "level": "edit"
    }
   ]
  },
  {
   "id": "bookings",
   "kind": "area",
   "label": "Belegung",
   "levels": [
    {
     "code": "bookings.view",
     "label": "Buchungskalender sehen und buchen",
     "level": "view"
    },
    {
     "code": "bookings.edit",
     "label": "Buchungen für andere eintragen und freigeben",
     "level": "edit"
    }
   ],
   "module": "bookings",
   "permissions": [
    {
     "code": "bookings.view",
     "label": "Buchungskalender sehen und buchen",
     "level": "view"
    },
    {
     "code": "bookings.edit",
     "label": "Buchungen für andere eintragen und freigeben",
     "level": "edit"
    }
   ]
  },
  {
   "id": "audit",
   "kind": "area",
   "label": "Änderungsprotokoll",
   "levels": [
    {
     "code": "audit.view",
     "label": "Änderungsprotokoll und Postausgang einsehen",
     "level": "view"
    }
   ],
   "module": "",
   "permissions": [
    {
     "code": "audit.view",
     "label": "Änderungsprotokoll und Postausgang einsehen",
     "level": "view"
    }
   ]
  },
  {
   "id": "obligations",
   "kind": "area",
   "label": "Fristenkalender",
   "levels": [
    {
     "code": "obligations.view",
     "label": "Pflichten und Fristen des Vereins sehen",
     "level": "view"
    },
    {
     "code": "obligations.edit",
     "label": "Pflichten anlegen, ändern und als erledigt vermerken",
     "level": "edit"
    }
   ],
   "module": "obligations",
   "permissions": [
    {
     "code": "obligations.view",
     "label": "Pflichten und Fristen des Vereins sehen",
     "level": "view"
    },
    {
     "code": "obligations.edit",
     "label": "Pflichten anlegen, ändern und als erledigt vermerken",
     "level": "edit"
    }
   ]
  },
  {
   "id": "privacy",
   "kind": "area",
   "label": "Datenschutz",
   "levels": [
    {
     "code": "privacy.view",
     "label": "Verarbeitungsverzeichnis, Auftragsverarbeiter und Datenpannen sehen",
     "level": "view"
    },
    {
     "code": "privacy.edit",
     "label": "Verzeichnis pflegen und Datenpannen dokumentieren",
     "level": "edit"
    }
   ],
   "module": "",
   "permissions": [
    {
     "code": "privacy.view",
     "label": "Verarbeitungsverzeichnis, Auftragsverarbeiter und Datenpannen sehen",
     "level": "view"
    },
    {
     "code": "privacy.edit",
     "label": "Verzeichnis pflegen und Datenpannen dokumentieren",
     "level": "edit"
    }
   ]
  },
  {
   "id": "partners",
   "kind": "area",
   "label": "Geschäftspartner",
   "levels": [
    {
     "code": "partners.view",
     "label": "Geschäftspartner und Ansprechpartner sehen",
     "level": "view"
    },
    {
     "code": "partners.edit",
     "label": "Geschäftspartner anlegen, ändern und zusammenführen",
     "level": "edit"
    }
   ],
   "module": "",
   "permissions": [
    {
     "code": "partners.view",
     "label": "Geschäftspartner und Ansprechpartner sehen",
     "level": "view"
    },
    {
     "code": "partners.edit",
     "label": "Geschäftspartner anlegen, ändern und zusammenführen",
     "level": "edit"
    }
   ]
  },
  {
   "id": "finance",
   "kind": "area",
   "label": "Kasse",
   "levels": [
    {
     "code": "finance.view",
     "label": "Kasse, Belege und Berichte lesen (z. B. Kassenprüfer)",
     "level": "view"
    },
    {
     "code": "finance.edit",
     "label": "Kasse führen: Konten, Kategorien, Buchungen, Belege",
     "level": "edit"
    }
   ],
   "module": "finance",
   "permissions": [
    {
     "code": "finance.view",
     "label": "Kasse, Belege und Berichte lesen (z. B. Kassenprüfer)",
     "level": "view"
    },
    {
     "code": "finance.edit",
     "label": "Kasse führen: Konten, Kategorien, Buchungen, Belege",
     "level": "edit"
    }
   ]
  },
  {
   "id": "expenses",
   "kind": "area",
   "label": "Auslagen",
   "levels": [
    {
     "code": "expenses.view",
     "label": "Auslagen der Mitglieder und ihre Belege sehen",
     "level": "view"
    },
    {
     "code": "expenses.edit",
     "label": "Auslagen prüfen und freigeben, in Untereinheiten sachlich bestätigen (auszahlen nur mit dem Recht, die Kasse zu führen)",
     "level": "edit"
    }
   ],
   "module": "expenses",
   "permissions": [
    {
     "code": "expenses.view",
     "label": "Auslagen der Mitglieder und ihre Belege sehen",
     "level": "view"
    },
    {
     "code": "expenses.edit",
     "label": "Auslagen prüfen und freigeben, in Untereinheiten sachlich bestätigen (auszahlen nur mit dem Recht, die Kasse zu führen)",
     "level": "edit"
    }
   ]
  },
  {
   "id": "billing",
   "kind": "area",
   "label": "Beiträge und Rechnungen",
   "levels": [
    {
     "code": "billing.view",
     "label": "Beiträge, Rechnungen und Zahlungsstand lesen",
     "level": "view"
    },
    {
     "code": "billing.edit",
     "label": "Beitragsregeln, Beitragsläufe, Rechnungen, Mahnungen und Zahlungen bearbeiten",
     "level": "edit"
    }
   ],
   "module": "billing",
   "permissions": [
    {
     "code": "billing.view",
     "label": "Beiträge, Rechnungen und Zahlungsstand lesen",
     "level": "view"
    },
    {
     "code": "billing.edit",
     "label": "Beitragsregeln, Beitragsläufe, Rechnungen, Mahnungen und Zahlungen bearbeiten",
     "level": "edit"
    }
   ]
  },
  {
   "id": "music",
   "kind": "area",
   "label": "Musik",
   "levels": [
    {
     "code": "music.view",
     "label": "Musiker und Auftritte lesen",
     "level": "view"
    },
    {
     "code": "music.edit",
     "label": "Musiker und Auftritte bearbeiten",
     "level": "edit"
    }
   ],
   "module": "music",
   "permissions": [
    {
     "code": "music.view",
     "label": "Musiker und Auftritte lesen",
     "level": "view"
    },
    {
     "code": "music.edit",
     "label": "Musiker und Auftritte bearbeiten",
     "level": "edit"
    }
   ]
  },
  {
   "id": "scores",
   "kind": "area",
   "label": "Notenarchiv",
   "levels": [
    {
     "code": "scores.view",
     "label": "Notenbestand lesen",
     "level": "view"
    },
    {
     "code": "scores.edit",
     "label": "Notenbestand pflegen: Stücke, Arrangements, Stimmen und Notendateien",
     "level": "edit"
    }
   ],
   "module": "scores",
   "permissions": [
    {
     "code": "scores.view",
     "label": "Notenbestand lesen",
     "level": "view"
    },
    {
     "code": "scores.edit",
     "label": "Notenbestand pflegen: Stücke, Arrangements, Stimmen und Notendateien",
     "level": "edit"
    }
   ]
  },
  {
   "id": "events",
   "kind": "area",
   "label": "Termine",
   "levels": [
    {
     "code": "events.view",
     "label": "Kalender, Rückmeldungen und Anhänge sehen",
     "level": "view"
    },
    {
     "code": "events.edit",
     "label": "Termine verwalten: Kalender, Kategorien, öffentlicher Link",
     "level": "edit"
    }
   ],
   "module": "events",
   "permissions": [
    {
     "code": "events.view",
     "label": "Kalender, Rückmeldungen und Anhänge sehen",
     "level": "view"
    },
    {
     "code": "events.edit",
     "label": "Termine verwalten: Kalender, Kategorien, öffentlicher Link",
     "level": "edit"
    }
   ]
  },
  {
   "id": "registrations",
   "kind": "area",
   "label": "Anmeldungen",
   "levels": [
    {
     "code": "registrations.view",
     "label": "Anmeldungen, Teilnehmende und Zahlungsstand sehen",
     "level": "view"
    },
    {
     "code": "registrations.edit",
     "label": "Anmeldungen einrichten, Teilnehmende anmelden und abmelden",
     "level": "edit"
    }
   ],
   "module": "registrations",
   "permissions": [
    {
     "code": "registrations.view",
     "label": "Anmeldungen, Teilnehmende und Zahlungsstand sehen",
     "level": "view"
    },
    {
     "code": "registrations.edit",
     "label": "Anmeldungen einrichten, Teilnehmende anmelden und abmelden",
     "level": "edit"
    }
   ]
  },
  {
   "id": "meetings",
   "kind": "area",
   "label": "Versammlungen",
   "levels": [
    {
     "code": "meetings.view",
     "label": "Versammlungen, Tagesordnungen und Protokolle sehen",
     "level": "view"
    },
    {
     "code": "meetings.edit",
     "label": "Versammlungen vorbereiten, einladen und protokollieren",
     "level": "edit"
    }
   ],
   "module": "meetings",
   "permissions": [
    {
     "code": "meetings.view",
     "label": "Versammlungen, Tagesordnungen und Protokolle sehen",
     "level": "view"
    },
    {
     "code": "meetings.edit",
     "label": "Versammlungen vorbereiten, einladen und protokollieren",
     "level": "edit"
    }
   ]
  },
  {
   "id": "helpers",
   "kind": "area",
   "label": "Helferdienste",
   "levels": [
    {
     "code": "helpers.view",
     "label": "Dienstpläne und Einteilungen sehen",
     "level": "view"
    },
    {
     "code": "helpers.edit",
     "label": "Dienstpläne anlegen und Helfer einteilen",
     "level": "edit"
    }
   ],
   "module": "helpers",
   "permissions": [
    {
     "code": "helpers.view",
     "label": "Dienstpläne und Einteilungen sehen",
     "level": "view"
    },
    {
     "code": "helpers.edit",
     "label": "Dienstpläne anlegen und Helfer einteilen",
     "level": "edit"
    }
   ]
  },
  {
   "id": "training",
   "kind": "area",
   "label": "Training und Anwesenheit",
   "levels": [
    {
     "code": "training.view",
     "label": "Trainings, Anwesenheit und Schießbuch sehen",
     "level": "view"
    },
    {
     "code": "training.edit",
     "label": "Trainings anlegen, Anwesenheit erfassen, Schießtermine eintragen und bestätigen",
     "level": "edit"
    }
   ],
   "module": "training",
   "permissions": [
    {
     "code": "training.view",
     "label": "Trainings, Anwesenheit und Schießbuch sehen",
     "level": "view"
    },
    {
     "code": "training.edit",
     "label": "Trainings anlegen, Anwesenheit erfassen, Schießtermine eintragen und bestätigen",
     "level": "edit"
    }
   ]
  },
  {
   "id": "surveys",
   "kind": "area",
   "label": "Umfragen",
   "levels": [
    {
     "code": "surveys.view",
     "label": "Umfragen und Ergebnisse mit Namen sehen",
     "level": "view"
    },
    {
     "code": "surveys.edit",
     "label": "Umfragen anlegen, starten und beenden",
     "level": "edit"
    }
   ],
   "module": "surveys",
   "permissions": [
    {
     "code": "surveys.view",
     "label": "Umfragen und Ergebnisse mit Namen sehen",
     "level": "view"
    },
    {
     "code": "surveys.edit",
     "label": "Umfragen anlegen, starten und beenden",
     "level": "edit"
    }
   ]
  },
  {
   "id": "pinboard",
   "kind": "area",
   "label": "Pinnwand",
   "levels": [
    {
     "code": "pinboard.view",
     "label": "Beiträge der Pinnwand sehen",
     "level": "view"
    },
    {
     "code": "pinboard.edit",
     "label": "Beiträge an die Pinnwand schreiben, ändern und löschen, auch aus der App",
     "level": "edit"
    }
   ],
   "module": "pinboard",
   "permissions": [
    {
     "code": "pinboard.view",
     "label": "Beiträge der Pinnwand sehen",
     "level": "view"
    },
    {
     "code": "pinboard.edit",
     "label": "Beiträge an die Pinnwand schreiben, ändern und löschen, auch aus der App",
     "level": "edit"
    }
   ]
  },
  {
   "id": "docs",
   "kind": "area",
   "label": "Dokumente",
   "levels": [
    {
     "code": "docs.view",
     "label": "Dokumentenablage lesen",
     "level": "view"
    },
    {
     "code": "docs.edit",
     "label": "Dokumentenablage verwalten: Ordner, Dokumente, Freigaben",
     "level": "edit"
    }
   ],
   "module": "docs",
   "permissions": [
    {
     "code": "docs.view",
     "label": "Dokumentenablage lesen",
     "level": "view"
    },
    {
     "code": "docs.edit",
     "label": "Dokumentenablage verwalten: Ordner, Dokumente, Freigaben",
     "level": "edit"
    }
   ]
  },
  {
   "id": "circulars",
   "kind": "area",
   "label": "Rundschreiben",
   "levels": [
    {
     "code": "circulars.view",
     "label": "Gesendete und empfangene Rundschreiben sehen",
     "level": "view"
    },
    {
     "code": "circulars.edit",
     "label": "Rundschreiben verfassen und versenden (E-Mails und Serienbriefe)",
     "level": "edit"
    }
   ],
   "module": "circulars",
   "permissions": [
    {
     "code": "circulars.view",
     "label": "Gesendete und empfangene Rundschreiben sehen",
     "level": "view"
    },
    {
     "code": "circulars.edit",
     "label": "Rundschreiben verfassen und versenden (E-Mails und Serienbriefe)",
     "level": "edit"
    }
   ]
  },
  {
   "id": "webcontent",
   "kind": "area",
   "label": "Webseite: Inhalte",
   "levels": [
    {
     "code": "webcontent.view",
     "label": "Texte und Bilder der Webseite sehen",
     "level": "view"
    },
    {
     "code": "webcontent.edit",
     "label": "Inhalte der Webseite bearbeiten (Texte und Bilder)",
     "level": "edit"
    }
   ],
   "module": "website",
   "permissions": [
    {
     "code": "webcontent.view",
     "label": "Texte und Bilder der Webseite sehen",
     "level": "view"
    },
    {
     "code": "webcontent.edit",
     "label": "Inhalte der Webseite bearbeiten (Texte und Bilder)",
     "level": "edit"
    }
   ]
  },
  {
   "id": "website",
   "kind": "area",
   "label": "Webseite: Einrichtung",
   "levels": [
    {
     "code": "website.view",
     "label": "Zustand, Domains, Design und Bausteine sehen",
     "level": "view"
    },
    {
     "code": "website.edit",
     "label": "Webseite einrichten: Zustand, Domains, Vorschau, Bausteine",
     "level": "edit"
    }
   ],
   "module": "website",
   "permissions": [
    {
     "code": "website.view",
     "label": "Zustand, Domains, Design und Bausteine sehen",
     "level": "view"
    },
    {
     "code": "website.edit",
     "label": "Webseite einrichten: Zustand, Domains, Vorschau, Bausteine",
     "level": "edit"
    }
   ]
  },
  {
   "id": "competitions",
   "kind": "area",
   "label": "Wettbewerbe",
   "levels": [
    {
     "code": "competitions.view",
     "label": "Wettbewerbe, Wertungen und Ranglisten sehen",
     "level": "view"
    },
    {
     "code": "competitions.edit",
     "label": "Wettbewerbe verwalten: anlegen, Wertungen, abschließen, Auswertung",
     "level": "edit"
    }
   ],
   "module": "competitions",
   "permissions": [
    {
     "code": "competitions.view",
     "label": "Wettbewerbe, Wertungen und Ranglisten sehen",
     "level": "view"
    },
    {
     "code": "competitions.edit",
     "label": "Wettbewerbe verwalten: anlegen, Wertungen, abschließen, Auswertung",
     "level": "edit"
    }
   ]
  },
  {
   "id": "results",
   "kind": "area",
   "label": "Ergebnisse",
   "levels": [
    {
     "code": "results.view",
     "label": "Starter und Ergebnisse sehen",
     "level": "view"
    },
    {
     "code": "results.edit",
     "label": "Ergebnisse erfassen: Starter, Werte und Stechen (z. B. Schießmeister)",
     "level": "edit"
    }
   ],
   "module": "competitions",
   "permissions": [
    {
     "code": "results.view",
     "label": "Starter und Ergebnisse sehen",
     "level": "view"
    },
    {
     "code": "results.edit",
     "label": "Ergebnisse erfassen: Starter, Werte und Stechen (z. B. Schießmeister)",
     "level": "edit"
    }
   ]
  },
  {
   "id": "entries",
   "kind": "area",
   "label": "Meldungen",
   "levels": [
    {
     "code": "entries.view",
     "label": "Eigene Meldungen sehen",
     "level": "view"
    },
    {
     "code": "entries.edit",
     "label": "Meldungen an Veranstalter zusammenstellen und abgeben",
     "level": "edit"
    }
   ],
   "module": "entries",
   "permissions": [
    {
     "code": "entries.view",
     "label": "Eigene Meldungen sehen",
     "level": "view"
    },
    {
     "code": "entries.edit",
     "label": "Meldungen an Veranstalter zusammenstellen und abgeben",
     "level": "edit"
    }
   ]
  },
  {
   "id": "calls",
   "kind": "area",
   "label": "Ausschreibungen",
   "levels": [
    {
     "code": "calls.view",
     "label": "Ausschreibungen an die Untereinheiten sehen",
     "level": "view"
    },
    {
     "code": "calls.edit",
     "label": "Ausschreibungen verwalten, Meldungen bestätigen",
     "level": "edit"
    }
   ],
   "module": "calls",
   "permissions": [
    {
     "code": "calls.view",
     "label": "Ausschreibungen an die Untereinheiten sehen",
     "level": "view"
    },
    {
     "code": "calls.edit",
     "label": "Ausschreibungen verwalten, Meldungen bestätigen",
     "level": "edit"
    }
   ]
  },
  {
   "id": "peering",
   "kind": "area",
   "label": "Verbund",
   "levels": [
    {
     "code": "peering.view",
     "label": "Verbund mit anderen HUBIplan-Instanzen sehen",
     "level": "view"
    },
    {
     "code": "peering.edit",
     "label": "Verbund verwalten (Namen und Rechnungen nur zusammen mit den Rechten dafür)",
     "level": "edit"
    }
   ],
   "module": "",
   "permissions": [
    {
     "code": "peering.view",
     "label": "Verbund mit anderen HUBIplan-Instanzen sehen",
     "level": "view"
    },
    {
     "code": "peering.edit",
     "label": "Verbund verwalten (Namen und Rechnungen nur zusammen mit den Rechten dafür)",
     "level": "edit"
    }
   ]
  },
  {
   "id": "extras",
   "kind": "extras",
   "label": "Zusatzrechte",
   "levels": [],
   "module": "",
   "permissions": [
    {
     "code": "export.lists",
     "label": "Mitgliederlisten exportieren (Excel und PDF)",
     "needs": "members.view"
    },
    {
     "code": "export.full",
     "label": "Vollständigen Datenexport und Auskunft nach DSGVO erstellen",
     "needs": "settings.view"
    },
    {
     "code": "roles.preview",
     "label": "Ansicht als Rolle: HUBIplan so ansehen, wie eine Rolle es sieht (nur lesen, nie mehr als die eigenen Rechte)",
     "needs": "roles.view"
    },
    {
     "code": "mcp.connect",
     "label": "KI-Assistenten verbinden: Webseite als Entwurf bearbeiten (nur mit Zwei-Faktor-Anmeldung, nie veröffentlichen, nie mehr als die eigenen Rechte)",
     "needs": "webcontent.view"
    },
    {
     "code": "api.manage",
     "label": "API-Zugänge verwalten: anderen Programmen einen Schlüssel für ausgewählte Daten geben (nur mit Zwei-Faktor-Anmeldung)",
     "needs": "settings.view"
    }
   ]
  }
 ]
]

export const rollen: (Role[])[] = [
 [
  {
   "assignment_count": 1,
   "contact_email": "vorstand@sv-musterstadt.test",
   "description": "",
   "id": 11550,
   "in_chronicle": false,
   "is_board": true,
   "name": "Vorstand",
   "on_letterhead": false,
   "on_website": false,
   "permissions": [
    "api.manage",
    "audit.view",
    "billing.edit",
    "billing.view",
    "bookings.edit",
    "bookings.view",
    "calls.edit",
    "calls.view",
    "cards.edit",
    "cards.view",
    "chronicle.edit",
    "chronicle.view",
    "circulars.edit",
    "circulars.view",
    "competitions.edit",
    "competitions.view",
    "docs.edit",
    "docs.view",
    "entries.edit",
    "entries.view",
    "events.edit",
    "events.view",
    "expenses.edit",
    "expenses.view",
    "export.full",
    "export.lists",
    "finance.edit",
    "finance.view",
    "helpers.edit",
    "helpers.view",
    "infrastructure.edit",
    "infrastructure.view",
    "logins.edit",
    "logins.view",
    "material.edit",
    "material.view",
    "mcp.connect",
    "meetings.edit",
    "meetings.view",
    "members.edit",
    "members.view",
    "music.edit",
    "music.view",
    "obligations.edit",
    "obligations.view",
    "orders.edit",
    "orders.view",
    "partners.edit",
    "partners.view",
    "peering.edit",
    "peering.view",
    "photos.edit",
    "photos.view",
    "pinboard.edit",
    "pinboard.view",
    "privacy.edit",
    "privacy.view",
    "registrations.edit",
    "registrations.view",
    "results.edit",
    "results.view",
    "roles.edit",
    "roles.preview",
    "roles.view",
    "scores.edit",
    "scores.view",
    "settings.edit",
    "settings.view",
    "surveys.edit",
    "surveys.view",
    "theme.edit",
    "theme.view",
    "todos.edit",
    "todos.view",
    "training.edit",
    "training.view",
    "webcontent.edit",
    "webcontent.view",
    "website.edit",
    "website.view"
   ],
   "position": 1,
   "represents": true,
   "version": 2
  },
  {
   "assignment_count": 1,
   "contact_email": "kasse@sv-musterstadt.test",
   "description": "",
   "id": 11551,
   "in_chronicle": false,
   "is_board": true,
   "name": "Kassierer",
   "on_letterhead": false,
   "on_website": false,
   "permissions": [
    "billing.edit",
    "billing.view",
    "export.lists",
    "finance.edit",
    "finance.view",
    "members.view"
   ],
   "position": 2,
   "represents": false,
   "version": 2
  },
  {
   "assignment_count": 1,
   "contact_email": "schriftfuehrer@sv-musterstadt.test",
   "description": "",
   "id": 11552,
   "in_chronicle": false,
   "is_board": true,
   "name": "Schriftführer",
   "on_letterhead": true,
   "on_website": false,
   "permissions": [
    "audit.view",
    "circulars.edit",
    "circulars.view",
    "docs.edit",
    "docs.view",
    "events.edit",
    "events.view",
    "members.edit",
    "members.view"
   ],
   "position": 3,
   "represents": false,
   "version": 2
  },
  {
   "assignment_count": 1,
   "contact_email": "",
   "description": "",
   "id": 11553,
   "in_chronicle": true,
   "is_board": true,
   "name": "Präsident",
   "on_letterhead": false,
   "on_website": true,
   "permissions": [],
   "position": 4,
   "represents": false,
   "version": 1
  },
  {
   "assignment_count": 1,
   "contact_email": "",
   "description": "",
   "id": 11554,
   "in_chronicle": true,
   "is_board": true,
   "name": "Vizepräsident",
   "on_letterhead": false,
   "on_website": true,
   "permissions": [],
   "position": 5,
   "represents": false,
   "version": 1
  },
  {
   "assignment_count": 1,
   "contact_email": "",
   "description": "",
   "id": 11555,
   "in_chronicle": true,
   "is_board": true,
   "name": "Oberst",
   "on_letterhead": false,
   "on_website": true,
   "permissions": [],
   "position": 6,
   "represents": false,
   "version": 1
  },
  {
   "assignment_count": 1,
   "contact_email": "",
   "description": "",
   "id": 11556,
   "in_chronicle": false,
   "is_board": true,
   "name": "Geschäftsführer",
   "on_letterhead": false,
   "on_website": true,
   "permissions": [],
   "position": 7,
   "represents": false,
   "version": 1
  },
  {
   "assignment_count": 1,
   "contact_email": "",
   "description": "",
   "id": 11557,
   "in_chronicle": false,
   "is_board": true,
   "name": "Schatzmeister",
   "on_letterhead": false,
   "on_website": true,
   "permissions": [],
   "position": 8,
   "represents": false,
   "version": 1
  }
 ]
]

export const untereinheiten: (Department[])[] = [
 [
  {
   "accent_color": "",
   "accent_color_name": "",
   "accent_color_use": "",
   "child_terms": {
    "Akk": "Den Zug",
    "Beim": "Beim Zug",
    "Beim_anderen": "Beim anderen Zug",
    "Dat": "Dem Zug",
    "Deinem": "Deinem Zug",
    "Deinen": "Deinen Zug",
    "Deines": "Deines Zugs",
    "Den_anderen": "Den anderen Zug",
    "Der_andere": "Der andere Zug",
    "Diese": "Dieser Zug",
    "Diesem": "Diesem Zug",
    "Diesen": "Diesen Zug",
    "Dieses": "Dieses Zugs",
    "Ein": "Ein Zug",
    "Ein_anderer": "Ein anderer Zug",
    "Einem": "Einem Zug",
    "Einem_anderen": "Einem anderen Zug",
    "Einen": "Einen Zug",
    "Einen_anderen": "Einen anderen Zug",
    "Eines": "Eines Zugs",
    "Eines_anderen": "Eines anderen Zugs",
    "Gen": "Des Zugs",
    "Ihrem": "Ihrem Zug",
    "Ihren": "Ihren Zug",
    "Ihres": "Ihres Zugs",
    "Im": "Im Zug",
    "Kein": "Kein Zug",
    "Nom": "Der Zug",
    "Pl": "Züge",
    "Pl_dat": "Zügen",
    "Sg": "Zug",
    "Sg_gen": "Zugs",
    "Unser": "Unser Zug",
    "Vom": "Vom Zug",
    "Zum": "Zum Zug",
    "adj": "er",
    "akk": "den Zug",
    "beim": "beim Zug",
    "beim_anderen": "beim anderen Zug",
    "dat": "dem Zug",
    "deinem": "deinem Zug",
    "deinen": "deinen Zug",
    "deines": "deines Zugs",
    "den_anderen": "den anderen Zug",
    "der_andere": "der andere Zug",
    "diese": "dieser Zug",
    "diesem": "diesem Zug",
    "diesen": "diesen Zug",
    "dieses": "dieses Zugs",
    "dv_Akk": "Den Dachverband",
    "dv_Beim": "Beim Dachverband",
    "dv_Beim_anderen": "Beim anderen Dachverband",
    "dv_Dat": "Dem Dachverband",
    "dv_Deinem": "Deinem Dachverband",
    "dv_Deinen": "Deinen Dachverband",
    "dv_Deines": "Deines Dachverbands",
    "dv_Den_anderen": "Den anderen Dachverband",
    "dv_Der_andere": "Der andere Dachverband",
    "dv_Diese": "Dieser Dachverband",
    "dv_Diesem": "Diesem Dachverband",
    "dv_Diesen": "Diesen Dachverband",
    "dv_Dieses": "Dieses Dachverbands",
    "dv_Ein": "Ein Dachverband",
    "dv_Ein_anderer": "Ein anderer Dachverband",
    "dv_Einem": "Einem Dachverband",
    "dv_Einem_anderen": "Einem anderen Dachverband",
    "dv_Einen": "Einen Dachverband",
    "dv_Einen_anderen": "Einen anderen Dachverband",
    "dv_Eines": "Eines Dachverbands",
    "dv_Eines_anderen": "Eines anderen Dachverbands",
    "dv_Gen": "Des Dachverbands",
    "dv_Ihrem": "Ihrem Dachverband",
    "dv_Ihren": "Ihren Dachverband",
    "dv_Ihres": "Ihres Dachverbands",
    "dv_Im": "Im Dachverband",
    "dv_Kein": "Kein Dachverband",
    "dv_Nom": "Der Dachverband",
    "dv_Sg": "Dachverband",
    "dv_Sg_gen": "Dachverbands",
    "dv_Unser": "Unser Dachverband",
    "dv_Vom": "Vom Dachverband",
    "dv_Zum": "Zum Dachverband",
    "dv_adj": "er",
    "dv_akk": "den Dachverband",
    "dv_beim": "beim Dachverband",
    "dv_beim_anderen": "beim anderen Dachverband",
    "dv_dat": "dem Dachverband",
    "dv_deinem": "deinem Dachverband",
    "dv_deinen": "deinen Dachverband",
    "dv_deines": "deines Dachverbands",
    "dv_den_anderen": "den anderen Dachverband",
    "dv_der_andere": "der andere Dachverband",
    "dv_diese": "dieser Dachverband",
    "dv_diesem": "diesem Dachverband",
    "dv_diesen": "diesen Dachverband",
    "dv_dieses": "dieses Dachverbands",
    "dv_ein": "ein Dachverband",
    "dv_ein_anderer": "ein anderer Dachverband",
    "dv_einem": "einem Dachverband",
    "dv_einem_anderen": "einem anderen Dachverband",
    "dv_einen": "einen Dachverband",
    "dv_einen_anderen": "einen anderen Dachverband",
    "dv_eines": "eines Dachverbands",
    "dv_eines_anderen": "eines anderen Dachverbands",
    "dv_gen": "des Dachverbands",
    "dv_gender": "m",
    "dv_has": "",
    "dv_ihrem": "ihrem Dachverband",
    "dv_ihren": "ihren Dachverband",
    "dv_ihres": "ihres Dachverbands",
    "dv_im": "im Dachverband",
    "dv_kein": "kein Dachverband",
    "dv_nom": "der Dachverband",
    "dv_sg": "Dachverband",
    "dv_sg_gen": "Dachverbands",
    "dv_unser": "unser Dachverband",
    "dv_vom": "vom Dachverband",
    "dv_zum": "zum Dachverband",
    "e_Akk": "Das Korps",
    "e_Beim": "Beim Korps",
    "e_Beim_anderen": "Beim anderen Korps",
    "e_Dat": "Dem Korps",
    "e_Deinem": "Deinem Korps",
    "e_Deinen": "Dein Korps",
    "e_Deines": "Deines des Korps",
    "e_Den_anderen": "Das andere Korps",
    "e_Der_andere": "Das andere Korps",
    "e_Diese": "Dieses Korps",
    "e_Diesem": "Diesem Korps",
    "e_Diesen": "Dieses Korps",
    "e_Dieses": "Dieses des Korps",
    "e_Ein": "Ein Korps",
    "e_Ein_anderer": "Ein anderes Korps",
    "e_Einem": "Einem Korps",
    "e_Einem_anderen": "Einem anderen Korps",
    "e_Einen": "Ein Korps",
    "e_Einen_anderen": "Ein anderes Korps",
    "e_Eines": "Eines des Korps",
    "e_Eines_anderen": "Eines anderen des Korps",
    "e_Gen": "Des des Korps",
    "e_Ihrem": "Ihrem Korps",
    "e_Ihren": "Ihr Korps",
    "e_Ihres": "Ihres des Korps",
    "e_Im": "Im Korps",
    "e_Kein": "Kein Korps",
    "e_Nom": "Das Korps",
    "e_Pl": "Korps",
    "e_Pl_dat": "Korps",
    "e_Sg": "Korps",
    "e_Sg_gen": "Des Korps",
    "e_Unser": "Unser Korps",
    "e_Vom": "Vom Korps",
    "e_Zum": "Zum Korps",
    "e_adj": "es",
    "e_akk": "das Korps",
    "e_beim": "beim Korps",
    "e_beim_anderen": "beim anderen Korps",
    "e_dat": "dem Korps",
    "e_deinem": "deinem Korps",
    "e_deinen": "dein Korps",
    "e_deines": "deines des Korps",
    "e_den_anderen": "das andere Korps",
    "e_der_andere": "das andere Korps",
    "e_diese": "dieses Korps",
    "e_diesem": "diesem Korps",
    "e_diesen": "dieses Korps",
    "e_dieses": "dieses des Korps",
    "e_ein": "ein Korps",
    "e_ein_anderer": "ein anderes Korps",
    "e_einem": "einem Korps",
    "e_einem_anderen": "einem anderen Korps",
    "e_einen": "ein Korps",
    "e_einen_anderen": "ein anderes Korps",
    "e_eines": "eines des Korps",
    "e_eines_anderen": "eines anderen des Korps",
    "e_gen": "des des Korps",
    "e_gender": "n",
    "e_ihrem": "ihrem Korps",
    "e_ihren": "ihr Korps",
    "e_ihres": "ihres des Korps",
    "e_im": "im Korps",
    "e_kein": "kein Korps",
    "e_nom": "das Korps",
    "e_pl": "Korps",
    "e_pl_dat": "Korps",
    "e_sg": "Korps",
    "e_sg_gen": "des Korps",
    "e_unser": "unser Korps",
    "e_vom": "vom Korps",
    "e_zum": "zum Korps",
    "ein": "ein Zug",
    "ein_anderer": "ein anderer Zug",
    "einem": "einem Zug",
    "einem_anderen": "einem anderen Zug",
    "einen": "einen Zug",
    "einen_anderen": "einen anderen Zug",
    "eines": "eines Zugs",
    "eines_anderen": "eines anderen Zugs",
    "gen": "des Zugs",
    "gender": "m",
    "ihrem": "ihrem Zug",
    "ihren": "ihren Zug",
    "ihres": "ihres Zugs",
    "im": "im Zug",
    "kein": "kein Zug",
    "nom": "der Zug",
    "pl": "Züge",
    "pl_dat": "Zügen",
    "sg": "Zug",
    "sg_gen": "Zugs",
    "unser": "unser Zug",
    "vom": "vom Zug",
    "zum": "zum Zug"
   },
   "date_precision": "",
   "department_label": "Zug",
   "department_label_en": "Platoon",
   "department_label_gender": "m",
   "department_label_genitive": "",
   "department_label_plural": "Züge",
   "department_label_plural_en": "Platoons",
   "depth": 0,
   "display_name": "Gren",
   "effective_theme": {
    "accent": "#c8a13a",
    "gradients": [],
    "inherited_from": {
     "colors": "Schützenverein Musterstadt 1823 e.V.",
     "logo": null
    },
    "logo_dark_url": null,
    "logo_url": null,
    "on_accent": "#1d2421",
    "on_primary": "#ffffff",
    "palette": [
     {
      "color": "#14365d",
      "name": "",
      "on_color": "#ffffff",
      "use": ""
     },
     {
      "color": "#c8a13a",
      "name": "",
      "on_color": "#1d2421",
      "use": ""
     }
    ],
    "palette_roles": {},
    "palette_roles_in_app": false,
    "primary": "#14365d"
   },
   "extra_colors": [],
   "fee_exempt": false,
   "fiscal_start_day": 1,
   "fiscal_start_month": 1,
   "founding_year": 1823,
   "gradients": [],
   "id": 3844,
   "is_active": true,
   "is_remote": false,
   "label": "Korps",
   "label_en": "Corps",
   "label_gender": "n",
   "label_plural": "Korps",
   "label_plural_en": "Corps",
   "logo_dark_url": null,
   "logo_url": null,
   "member_count": 0,
   "name": "Grenadierkorps",
   "own_website": false,
   "own_workspace": false,
   "palette_roles": {},
   "palette_roles_in_app": false,
   "parent_unit": null,
   "path": "Grenadierkorps",
   "primary_color": "",
   "primary_color_name": "",
   "primary_color_use": "",
   "roles": [
    {
     "contact_email": "",
     "department": 3844,
     "holders": [
      {
       "id": 11400,
       "membership": 37981,
       "name": "Walter Platzhalter-Berg",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 11469,
     "name": "Major",
     "on_letterhead": false,
     "on_website": true,
     "permissions": [
      "billing.view",
      "circulars.edit",
      "circulars.view",
      "docs.edit",
      "docs.view",
      "entries.edit",
      "entries.view",
      "events.edit",
      "events.view",
      "export.lists",
      "members.edit",
      "members.view"
     ],
     "position": 1,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 3844,
     "holders": [
      {
       "id": 11401,
       "membership": 37982,
       "name": "Hanna Simulanski",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 11470,
     "name": "Adjutant",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [
      "entries.edit",
      "entries.view",
      "events.edit",
      "events.view",
      "members.view"
     ],
     "position": 2,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 3844,
     "holders": [
      {
       "id": 11402,
       "membership": 37983,
       "name": "Ida Ausgedachtler",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 11471,
     "name": "Fahnenträger",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 3,
     "version": 1
    }
   ],
   "self_managed": true,
   "short_name": "Gren",
   "sort_order": 1,
   "tax_independent": false,
   "unit_hidden_modules": [],
   "website": "",
   "website_image_custom": false,
   "website_image_url": null,
   "website_on_site": false
  },
  {
   "accent_color": "",
   "accent_color_name": "",
   "accent_color_use": "",
   "child_terms": {
    "Akk": "Die Gruppe",
    "Beim": "Bei der Gruppe",
    "Beim_anderen": "Bei der anderen Gruppe",
    "Dat": "Der Gruppe",
    "Deinem": "Deiner Gruppe",
    "Deinen": "Deine Gruppe",
    "Deines": "Deiner Gruppe",
    "Den_anderen": "Die andere Gruppe",
    "Der_andere": "Die andere Gruppe",
    "Diese": "Diese Gruppe",
    "Diesem": "Dieser Gruppe",
    "Diesen": "Diese Gruppe",
    "Dieses": "Dieser Gruppe",
    "Ein": "Eine Gruppe",
    "Ein_anderer": "Eine andere Gruppe",
    "Einem": "Einer Gruppe",
    "Einem_anderen": "Einer anderen Gruppe",
    "Einen": "Eine Gruppe",
    "Einen_anderen": "Eine andere Gruppe",
    "Eines": "Einer Gruppe",
    "Eines_anderen": "Einer anderen Gruppe",
    "Gen": "Der Gruppe",
    "Ihrem": "Ihrer Gruppe",
    "Ihren": "Ihre Gruppe",
    "Ihres": "Ihrer Gruppe",
    "Im": "In der Gruppe",
    "Kein": "Keine Gruppe",
    "Nom": "Die Gruppe",
    "Pl": "Gruppen",
    "Pl_dat": "Gruppen",
    "Sg": "Gruppe",
    "Sg_gen": "Gruppe",
    "Unser": "Unsere Gruppe",
    "Vom": "Von der Gruppe",
    "Zum": "Zur Gruppe",
    "adj": "e",
    "akk": "die Gruppe",
    "beim": "bei der Gruppe",
    "beim_anderen": "bei der anderen Gruppe",
    "dat": "der Gruppe",
    "deinem": "deiner Gruppe",
    "deinen": "deine Gruppe",
    "deines": "deiner Gruppe",
    "den_anderen": "die andere Gruppe",
    "der_andere": "die andere Gruppe",
    "diese": "diese Gruppe",
    "diesem": "dieser Gruppe",
    "diesen": "diese Gruppe",
    "dieses": "dieser Gruppe",
    "dv_Akk": "Den Dachverband",
    "dv_Beim": "Beim Dachverband",
    "dv_Beim_anderen": "Beim anderen Dachverband",
    "dv_Dat": "Dem Dachverband",
    "dv_Deinem": "Deinem Dachverband",
    "dv_Deinen": "Deinen Dachverband",
    "dv_Deines": "Deines Dachverbands",
    "dv_Den_anderen": "Den anderen Dachverband",
    "dv_Der_andere": "Der andere Dachverband",
    "dv_Diese": "Dieser Dachverband",
    "dv_Diesem": "Diesem Dachverband",
    "dv_Diesen": "Diesen Dachverband",
    "dv_Dieses": "Dieses Dachverbands",
    "dv_Ein": "Ein Dachverband",
    "dv_Ein_anderer": "Ein anderer Dachverband",
    "dv_Einem": "Einem Dachverband",
    "dv_Einem_anderen": "Einem anderen Dachverband",
    "dv_Einen": "Einen Dachverband",
    "dv_Einen_anderen": "Einen anderen Dachverband",
    "dv_Eines": "Eines Dachverbands",
    "dv_Eines_anderen": "Eines anderen Dachverbands",
    "dv_Gen": "Des Dachverbands",
    "dv_Ihrem": "Ihrem Dachverband",
    "dv_Ihren": "Ihren Dachverband",
    "dv_Ihres": "Ihres Dachverbands",
    "dv_Im": "Im Dachverband",
    "dv_Kein": "Kein Dachverband",
    "dv_Nom": "Der Dachverband",
    "dv_Sg": "Dachverband",
    "dv_Sg_gen": "Dachverbands",
    "dv_Unser": "Unser Dachverband",
    "dv_Vom": "Vom Dachverband",
    "dv_Zum": "Zum Dachverband",
    "dv_adj": "er",
    "dv_akk": "den Dachverband",
    "dv_beim": "beim Dachverband",
    "dv_beim_anderen": "beim anderen Dachverband",
    "dv_dat": "dem Dachverband",
    "dv_deinem": "deinem Dachverband",
    "dv_deinen": "deinen Dachverband",
    "dv_deines": "deines Dachverbands",
    "dv_den_anderen": "den anderen Dachverband",
    "dv_der_andere": "der andere Dachverband",
    "dv_diese": "dieser Dachverband",
    "dv_diesem": "diesem Dachverband",
    "dv_diesen": "diesen Dachverband",
    "dv_dieses": "dieses Dachverbands",
    "dv_ein": "ein Dachverband",
    "dv_ein_anderer": "ein anderer Dachverband",
    "dv_einem": "einem Dachverband",
    "dv_einem_anderen": "einem anderen Dachverband",
    "dv_einen": "einen Dachverband",
    "dv_einen_anderen": "einen anderen Dachverband",
    "dv_eines": "eines Dachverbands",
    "dv_eines_anderen": "eines anderen Dachverbands",
    "dv_gen": "des Dachverbands",
    "dv_gender": "m",
    "dv_has": "",
    "dv_ihrem": "ihrem Dachverband",
    "dv_ihren": "ihren Dachverband",
    "dv_ihres": "ihres Dachverbands",
    "dv_im": "im Dachverband",
    "dv_kein": "kein Dachverband",
    "dv_nom": "der Dachverband",
    "dv_sg": "Dachverband",
    "dv_sg_gen": "Dachverbands",
    "dv_unser": "unser Dachverband",
    "dv_vom": "vom Dachverband",
    "dv_zum": "zum Dachverband",
    "e_Akk": "Den Zug",
    "e_Beim": "Beim Zug",
    "e_Beim_anderen": "Beim anderen Zug",
    "e_Dat": "Dem Zug",
    "e_Deinem": "Deinem Zug",
    "e_Deinen": "Deinen Zug",
    "e_Deines": "Deines Zugs",
    "e_Den_anderen": "Den anderen Zug",
    "e_Der_andere": "Der andere Zug",
    "e_Diese": "Dieser Zug",
    "e_Diesem": "Diesem Zug",
    "e_Diesen": "Diesen Zug",
    "e_Dieses": "Dieses Zugs",
    "e_Ein": "Ein Zug",
    "e_Ein_anderer": "Ein anderer Zug",
    "e_Einem": "Einem Zug",
    "e_Einem_anderen": "Einem anderen Zug",
    "e_Einen": "Einen Zug",
    "e_Einen_anderen": "Einen anderen Zug",
    "e_Eines": "Eines Zugs",
    "e_Eines_anderen": "Eines anderen Zugs",
    "e_Gen": "Des Zugs",
    "e_Ihrem": "Ihrem Zug",
    "e_Ihren": "Ihren Zug",
    "e_Ihres": "Ihres Zugs",
    "e_Im": "Im Zug",
    "e_Kein": "Kein Zug",
    "e_Nom": "Der Zug",
    "e_Pl": "Züge",
    "e_Pl_dat": "Zügen",
    "e_Sg": "Zug",
    "e_Sg_gen": "Zugs",
    "e_Unser": "Unser Zug",
    "e_Vom": "Vom Zug",
    "e_Zum": "Zum Zug",
    "e_adj": "er",
    "e_akk": "den Zug",
    "e_beim": "beim Zug",
    "e_beim_anderen": "beim anderen Zug",
    "e_dat": "dem Zug",
    "e_deinem": "deinem Zug",
    "e_deinen": "deinen Zug",
    "e_deines": "deines Zugs",
    "e_den_anderen": "den anderen Zug",
    "e_der_andere": "der andere Zug",
    "e_diese": "dieser Zug",
    "e_diesem": "diesem Zug",
    "e_diesen": "diesen Zug",
    "e_dieses": "dieses Zugs",
    "e_ein": "ein Zug",
    "e_ein_anderer": "ein anderer Zug",
    "e_einem": "einem Zug",
    "e_einem_anderen": "einem anderen Zug",
    "e_einen": "einen Zug",
    "e_einen_anderen": "einen anderen Zug",
    "e_eines": "eines Zugs",
    "e_eines_anderen": "eines anderen Zugs",
    "e_gen": "des Zugs",
    "e_gender": "m",
    "e_ihrem": "ihrem Zug",
    "e_ihren": "ihren Zug",
    "e_ihres": "ihres Zugs",
    "e_im": "im Zug",
    "e_kein": "kein Zug",
    "e_nom": "der Zug",
    "e_pl": "Züge",
    "e_pl_dat": "Zügen",
    "e_sg": "Zug",
    "e_sg_gen": "Zugs",
    "e_unser": "unser Zug",
    "e_vom": "vom Zug",
    "e_zum": "zum Zug",
    "ein": "eine Gruppe",
    "ein_anderer": "eine andere Gruppe",
    "einem": "einer Gruppe",
    "einem_anderen": "einer anderen Gruppe",
    "einen": "eine Gruppe",
    "einen_anderen": "eine andere Gruppe",
    "eines": "einer Gruppe",
    "eines_anderen": "einer anderen Gruppe",
    "gen": "der Gruppe",
    "gender": "f",
    "ihrem": "ihrer Gruppe",
    "ihren": "ihre Gruppe",
    "ihres": "ihrer Gruppe",
    "im": "in der Gruppe",
    "kein": "keine Gruppe",
    "nom": "die Gruppe",
    "pl": "Gruppen",
    "pl_dat": "Gruppen",
    "sg": "Gruppe",
    "sg_gen": "Gruppe",
    "unser": "unsere Gruppe",
    "vom": "von der Gruppe",
    "zum": "zur Gruppe"
   },
   "date_precision": "",
   "department_label": "Gruppe",
   "department_label_en": "",
   "department_label_gender": "f",
   "department_label_genitive": "",
   "department_label_plural": "Gruppen",
   "department_label_plural_en": "",
   "depth": 1,
   "display_name": "Grenadierzug Eichenlaub",
   "effective_theme": {
    "accent": "#c8a13a",
    "gradients": [],
    "inherited_from": {
     "colors": "Schützenverein Musterstadt 1823 e.V.",
     "logo": null
    },
    "logo_dark_url": null,
    "logo_url": null,
    "on_accent": "#1d2421",
    "on_primary": "#ffffff",
    "palette": [
     {
      "color": "#14365d",
      "name": "",
      "on_color": "#ffffff",
      "use": ""
     },
     {
      "color": "#c8a13a",
      "name": "",
      "on_color": "#1d2421",
      "use": ""
     }
    ],
    "palette_roles": {},
    "palette_roles_in_app": false,
    "primary": "#14365d"
   },
   "extra_colors": [],
   "fee_exempt": false,
   "fiscal_start_day": 1,
   "fiscal_start_month": 1,
   "founding_year": 1833,
   "gradients": [],
   "id": 3845,
   "is_active": true,
   "is_remote": false,
   "label": "Zug",
   "label_en": "Platoon",
   "label_gender": "m",
   "label_plural": "Züge",
   "label_plural_en": "Platoons",
   "logo_dark_url": null,
   "logo_url": null,
   "member_count": 13,
   "name": "Grenadierzug Eichenlaub",
   "own_website": false,
   "own_workspace": false,
   "palette_roles": {},
   "palette_roles_in_app": false,
   "parent_unit": 3844,
   "path": "Grenadierkorps › Grenadierzug Eichenlaub",
   "primary_color": "",
   "primary_color_name": "",
   "primary_color_use": "",
   "roles": [
    {
     "contact_email": "",
     "department": 3845,
     "holders": [
      {
       "id": 11403,
       "membership": 37984,
       "name": "Jakob Schablonenkamp",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 11472,
     "name": "Oberleutnant",
     "on_letterhead": false,
     "on_website": true,
     "permissions": [],
     "position": 1,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 3845,
     "holders": [
      {
       "id": 11404,
       "membership": 37985,
       "name": "Eva Probandt",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 11473,
     "name": "Leutnant",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 2,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 3845,
     "holders": [
      {
       "id": 11405,
       "membership": 37986,
       "name": "Oskar Entwurfner",
       "valid_from": "2020-07-01"
      }
     ],
     "id": 11474,
     "name": "Spieß",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 3,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 3845,
     "holders": [
      {
       "id": 11406,
       "membership": 37987,
       "name": "Albert Pseudonymer",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 11475,
     "name": "Kassierer",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 4,
     "version": 1
    }
   ],
   "self_managed": false,
   "short_name": "",
   "sort_order": 1,
   "tax_independent": false,
   "unit_hidden_modules": [],
   "website": "",
   "website_image_custom": false,
   "website_image_url": null,
   "website_on_site": false
  },
  {
   "accent_color": "",
   "accent_color_name": "",
   "accent_color_use": "",
   "child_terms": {
    "Akk": "Die Gruppe",
    "Beim": "Bei der Gruppe",
    "Beim_anderen": "Bei der anderen Gruppe",
    "Dat": "Der Gruppe",
    "Deinem": "Deiner Gruppe",
    "Deinen": "Deine Gruppe",
    "Deines": "Deiner Gruppe",
    "Den_anderen": "Die andere Gruppe",
    "Der_andere": "Die andere Gruppe",
    "Diese": "Diese Gruppe",
    "Diesem": "Dieser Gruppe",
    "Diesen": "Diese Gruppe",
    "Dieses": "Dieser Gruppe",
    "Ein": "Eine Gruppe",
    "Ein_anderer": "Eine andere Gruppe",
    "Einem": "Einer Gruppe",
    "Einem_anderen": "Einer anderen Gruppe",
    "Einen": "Eine Gruppe",
    "Einen_anderen": "Eine andere Gruppe",
    "Eines": "Einer Gruppe",
    "Eines_anderen": "Einer anderen Gruppe",
    "Gen": "Der Gruppe",
    "Ihrem": "Ihrer Gruppe",
    "Ihren": "Ihre Gruppe",
    "Ihres": "Ihrer Gruppe",
    "Im": "In der Gruppe",
    "Kein": "Keine Gruppe",
    "Nom": "Die Gruppe",
    "Pl": "Gruppen",
    "Pl_dat": "Gruppen",
    "Sg": "Gruppe",
    "Sg_gen": "Gruppe",
    "Unser": "Unsere Gruppe",
    "Vom": "Von der Gruppe",
    "Zum": "Zur Gruppe",
    "adj": "e",
    "akk": "die Gruppe",
    "beim": "bei der Gruppe",
    "beim_anderen": "bei der anderen Gruppe",
    "dat": "der Gruppe",
    "deinem": "deiner Gruppe",
    "deinen": "deine Gruppe",
    "deines": "deiner Gruppe",
    "den_anderen": "die andere Gruppe",
    "der_andere": "die andere Gruppe",
    "diese": "diese Gruppe",
    "diesem": "dieser Gruppe",
    "diesen": "diese Gruppe",
    "dieses": "dieser Gruppe",
    "dv_Akk": "Den Dachverband",
    "dv_Beim": "Beim Dachverband",
    "dv_Beim_anderen": "Beim anderen Dachverband",
    "dv_Dat": "Dem Dachverband",
    "dv_Deinem": "Deinem Dachverband",
    "dv_Deinen": "Deinen Dachverband",
    "dv_Deines": "Deines Dachverbands",
    "dv_Den_anderen": "Den anderen Dachverband",
    "dv_Der_andere": "Der andere Dachverband",
    "dv_Diese": "Dieser Dachverband",
    "dv_Diesem": "Diesem Dachverband",
    "dv_Diesen": "Diesen Dachverband",
    "dv_Dieses": "Dieses Dachverbands",
    "dv_Ein": "Ein Dachverband",
    "dv_Ein_anderer": "Ein anderer Dachverband",
    "dv_Einem": "Einem Dachverband",
    "dv_Einem_anderen": "Einem anderen Dachverband",
    "dv_Einen": "Einen Dachverband",
    "dv_Einen_anderen": "Einen anderen Dachverband",
    "dv_Eines": "Eines Dachverbands",
    "dv_Eines_anderen": "Eines anderen Dachverbands",
    "dv_Gen": "Des Dachverbands",
    "dv_Ihrem": "Ihrem Dachverband",
    "dv_Ihren": "Ihren Dachverband",
    "dv_Ihres": "Ihres Dachverbands",
    "dv_Im": "Im Dachverband",
    "dv_Kein": "Kein Dachverband",
    "dv_Nom": "Der Dachverband",
    "dv_Sg": "Dachverband",
    "dv_Sg_gen": "Dachverbands",
    "dv_Unser": "Unser Dachverband",
    "dv_Vom": "Vom Dachverband",
    "dv_Zum": "Zum Dachverband",
    "dv_adj": "er",
    "dv_akk": "den Dachverband",
    "dv_beim": "beim Dachverband",
    "dv_beim_anderen": "beim anderen Dachverband",
    "dv_dat": "dem Dachverband",
    "dv_deinem": "deinem Dachverband",
    "dv_deinen": "deinen Dachverband",
    "dv_deines": "deines Dachverbands",
    "dv_den_anderen": "den anderen Dachverband",
    "dv_der_andere": "der andere Dachverband",
    "dv_diese": "dieser Dachverband",
    "dv_diesem": "diesem Dachverband",
    "dv_diesen": "diesen Dachverband",
    "dv_dieses": "dieses Dachverbands",
    "dv_ein": "ein Dachverband",
    "dv_ein_anderer": "ein anderer Dachverband",
    "dv_einem": "einem Dachverband",
    "dv_einem_anderen": "einem anderen Dachverband",
    "dv_einen": "einen Dachverband",
    "dv_einen_anderen": "einen anderen Dachverband",
    "dv_eines": "eines Dachverbands",
    "dv_eines_anderen": "eines anderen Dachverbands",
    "dv_gen": "des Dachverbands",
    "dv_gender": "m",
    "dv_has": "",
    "dv_ihrem": "ihrem Dachverband",
    "dv_ihren": "ihren Dachverband",
    "dv_ihres": "ihres Dachverbands",
    "dv_im": "im Dachverband",
    "dv_kein": "kein Dachverband",
    "dv_nom": "der Dachverband",
    "dv_sg": "Dachverband",
    "dv_sg_gen": "Dachverbands",
    "dv_unser": "unser Dachverband",
    "dv_vom": "vom Dachverband",
    "dv_zum": "zum Dachverband",
    "e_Akk": "Den Zug",
    "e_Beim": "Beim Zug",
    "e_Beim_anderen": "Beim anderen Zug",
    "e_Dat": "Dem Zug",
    "e_Deinem": "Deinem Zug",
    "e_Deinen": "Deinen Zug",
    "e_Deines": "Deines Zugs",
    "e_Den_anderen": "Den anderen Zug",
    "e_Der_andere": "Der andere Zug",
    "e_Diese": "Dieser Zug",
    "e_Diesem": "Diesem Zug",
    "e_Diesen": "Diesen Zug",
    "e_Dieses": "Dieses Zugs",
    "e_Ein": "Ein Zug",
    "e_Ein_anderer": "Ein anderer Zug",
    "e_Einem": "Einem Zug",
    "e_Einem_anderen": "Einem anderen Zug",
    "e_Einen": "Einen Zug",
    "e_Einen_anderen": "Einen anderen Zug",
    "e_Eines": "Eines Zugs",
    "e_Eines_anderen": "Eines anderen Zugs",
    "e_Gen": "Des Zugs",
    "e_Ihrem": "Ihrem Zug",
    "e_Ihren": "Ihren Zug",
    "e_Ihres": "Ihres Zugs",
    "e_Im": "Im Zug",
    "e_Kein": "Kein Zug",
    "e_Nom": "Der Zug",
    "e_Pl": "Züge",
    "e_Pl_dat": "Zügen",
    "e_Sg": "Zug",
    "e_Sg_gen": "Zugs",
    "e_Unser": "Unser Zug",
    "e_Vom": "Vom Zug",
    "e_Zum": "Zum Zug",
    "e_adj": "er",
    "e_akk": "den Zug",
    "e_beim": "beim Zug",
    "e_beim_anderen": "beim anderen Zug",
    "e_dat": "dem Zug",
    "e_deinem": "deinem Zug",
    "e_deinen": "deinen Zug",
    "e_deines": "deines Zugs",
    "e_den_anderen": "den anderen Zug",
    "e_der_andere": "der andere Zug",
    "e_diese": "dieser Zug",
    "e_diesem": "diesem Zug",
    "e_diesen": "diesen Zug",
    "e_dieses": "dieses Zugs",
    "e_ein": "ein Zug",
    "e_ein_anderer": "ein anderer Zug",
    "e_einem": "einem Zug",
    "e_einem_anderen": "einem anderen Zug",
    "e_einen": "einen Zug",
    "e_einen_anderen": "einen anderen Zug",
    "e_eines": "eines Zugs",
    "e_eines_anderen": "eines anderen Zugs",
    "e_gen": "des Zugs",
    "e_gender": "m",
    "e_ihrem": "ihrem Zug",
    "e_ihren": "ihren Zug",
    "e_ihres": "ihres Zugs",
    "e_im": "im Zug",
    "e_kein": "kein Zug",
    "e_nom": "der Zug",
    "e_pl": "Züge",
    "e_pl_dat": "Zügen",
    "e_sg": "Zug",
    "e_sg_gen": "Zugs",
    "e_unser": "unser Zug",
    "e_vom": "vom Zug",
    "e_zum": "zum Zug",
    "ein": "eine Gruppe",
    "ein_anderer": "eine andere Gruppe",
    "einem": "einer Gruppe",
    "einem_anderen": "einer anderen Gruppe",
    "einen": "eine Gruppe",
    "einen_anderen": "eine andere Gruppe",
    "eines": "einer Gruppe",
    "eines_anderen": "einer anderen Gruppe",
    "gen": "der Gruppe",
    "gender": "f",
    "ihrem": "ihrer Gruppe",
    "ihren": "ihre Gruppe",
    "ihres": "ihrer Gruppe",
    "im": "in der Gruppe",
    "kein": "keine Gruppe",
    "nom": "die Gruppe",
    "pl": "Gruppen",
    "pl_dat": "Gruppen",
    "sg": "Gruppe",
    "sg_gen": "Gruppe",
    "unser": "unsere Gruppe",
    "vom": "von der Gruppe",
    "zum": "zur Gruppe"
   },
   "date_precision": "",
   "department_label": "Gruppe",
   "department_label_en": "",
   "department_label_gender": "f",
   "department_label_genitive": "",
   "department_label_plural": "Gruppen",
   "department_label_plural_en": "",
   "depth": 1,
   "display_name": "Grenadierzug Treue Kameraden",
   "effective_theme": {
    "accent": "#c8a13a",
    "gradients": [],
    "inherited_from": {
     "colors": "Schützenverein Musterstadt 1823 e.V.",
     "logo": null
    },
    "logo_dark_url": null,
    "logo_url": null,
    "on_accent": "#1d2421",
    "on_primary": "#ffffff",
    "palette": [
     {
      "color": "#14365d",
      "name": "",
      "on_color": "#ffffff",
      "use": ""
     },
     {
      "color": "#c8a13a",
      "name": "",
      "on_color": "#1d2421",
      "use": ""
     }
    ],
    "palette_roles": {},
    "palette_roles_in_app": false,
    "primary": "#14365d"
   },
   "extra_colors": [],
   "fee_exempt": false,
   "fiscal_start_day": 1,
   "fiscal_start_month": 1,
   "founding_year": 1843,
   "gradients": [],
   "id": 3846,
   "is_active": true,
   "is_remote": false,
   "label": "Zug",
   "label_en": "Platoon",
   "label_gender": "m",
   "label_plural": "Züge",
   "label_plural_en": "Platoons",
   "logo_dark_url": null,
   "logo_url": null,
   "member_count": 12,
   "name": "Grenadierzug Treue Kameraden",
   "own_website": false,
   "own_workspace": false,
   "palette_roles": {},
   "palette_roles_in_app": false,
   "parent_unit": 3844,
   "path": "Grenadierkorps › Grenadierzug Treue Kameraden",
   "primary_color": "",
   "primary_color_name": "",
   "primary_color_use": "",
   "roles": [
    {
     "contact_email": "",
     "department": 3846,
     "holders": [
      {
       "id": 11407,
       "membership": 37992,
       "name": "Jakob Pseudonymer",
       "valid_from": "2021-10-01"
      }
     ],
     "id": 11476,
     "name": "Oberleutnant",
     "on_letterhead": false,
     "on_website": true,
     "permissions": [],
     "position": 1,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 3846,
     "holders": [
      {
       "id": 11408,
       "membership": 37993,
       "name": "Jakob Pseudonymer",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 11477,
     "name": "Leutnant",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 2,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 3846,
     "holders": [
      {
       "id": 11409,
       "membership": 37994,
       "name": "Carsten Ausgedachtler",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 11478,
     "name": "Spieß",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 3,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 3846,
     "holders": [
      {
       "id": 11410,
       "membership": 37995,
       "name": "Jakob Annahmer",
       "valid_from": "2020-02-01"
      }
     ],
     "id": 11479,
     "name": "Kassierer",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 4,
     "version": 1
    }
   ],
   "self_managed": false,
   "short_name": "",
   "sort_order": 2,
   "tax_independent": false,
   "unit_hidden_modules": [],
   "website": "",
   "website_image_custom": false,
   "website_image_url": null,
   "website_on_site": false
  },
  {
   "accent_color": "",
   "accent_color_name": "",
   "accent_color_use": "",
   "child_terms": {
    "Akk": "Die Gruppe",
    "Beim": "Bei der Gruppe",
    "Beim_anderen": "Bei der anderen Gruppe",
    "Dat": "Der Gruppe",
    "Deinem": "Deiner Gruppe",
    "Deinen": "Deine Gruppe",
    "Deines": "Deiner Gruppe",
    "Den_anderen": "Die andere Gruppe",
    "Der_andere": "Die andere Gruppe",
    "Diese": "Diese Gruppe",
    "Diesem": "Dieser Gruppe",
    "Diesen": "Diese Gruppe",
    "Dieses": "Dieser Gruppe",
    "Ein": "Eine Gruppe",
    "Ein_anderer": "Eine andere Gruppe",
    "Einem": "Einer Gruppe",
    "Einem_anderen": "Einer anderen Gruppe",
    "Einen": "Eine Gruppe",
    "Einen_anderen": "Eine andere Gruppe",
    "Eines": "Einer Gruppe",
    "Eines_anderen": "Einer anderen Gruppe",
    "Gen": "Der Gruppe",
    "Ihrem": "Ihrer Gruppe",
    "Ihren": "Ihre Gruppe",
    "Ihres": "Ihrer Gruppe",
    "Im": "In der Gruppe",
    "Kein": "Keine Gruppe",
    "Nom": "Die Gruppe",
    "Pl": "Gruppen",
    "Pl_dat": "Gruppen",
    "Sg": "Gruppe",
    "Sg_gen": "Gruppe",
    "Unser": "Unsere Gruppe",
    "Vom": "Von der Gruppe",
    "Zum": "Zur Gruppe",
    "adj": "e",
    "akk": "die Gruppe",
    "beim": "bei der Gruppe",
    "beim_anderen": "bei der anderen Gruppe",
    "dat": "der Gruppe",
    "deinem": "deiner Gruppe",
    "deinen": "deine Gruppe",
    "deines": "deiner Gruppe",
    "den_anderen": "die andere Gruppe",
    "der_andere": "die andere Gruppe",
    "diese": "diese Gruppe",
    "diesem": "dieser Gruppe",
    "diesen": "diese Gruppe",
    "dieses": "dieser Gruppe",
    "dv_Akk": "Den Dachverband",
    "dv_Beim": "Beim Dachverband",
    "dv_Beim_anderen": "Beim anderen Dachverband",
    "dv_Dat": "Dem Dachverband",
    "dv_Deinem": "Deinem Dachverband",
    "dv_Deinen": "Deinen Dachverband",
    "dv_Deines": "Deines Dachverbands",
    "dv_Den_anderen": "Den anderen Dachverband",
    "dv_Der_andere": "Der andere Dachverband",
    "dv_Diese": "Dieser Dachverband",
    "dv_Diesem": "Diesem Dachverband",
    "dv_Diesen": "Diesen Dachverband",
    "dv_Dieses": "Dieses Dachverbands",
    "dv_Ein": "Ein Dachverband",
    "dv_Ein_anderer": "Ein anderer Dachverband",
    "dv_Einem": "Einem Dachverband",
    "dv_Einem_anderen": "Einem anderen Dachverband",
    "dv_Einen": "Einen Dachverband",
    "dv_Einen_anderen": "Einen anderen Dachverband",
    "dv_Eines": "Eines Dachverbands",
    "dv_Eines_anderen": "Eines anderen Dachverbands",
    "dv_Gen": "Des Dachverbands",
    "dv_Ihrem": "Ihrem Dachverband",
    "dv_Ihren": "Ihren Dachverband",
    "dv_Ihres": "Ihres Dachverbands",
    "dv_Im": "Im Dachverband",
    "dv_Kein": "Kein Dachverband",
    "dv_Nom": "Der Dachverband",
    "dv_Sg": "Dachverband",
    "dv_Sg_gen": "Dachverbands",
    "dv_Unser": "Unser Dachverband",
    "dv_Vom": "Vom Dachverband",
    "dv_Zum": "Zum Dachverband",
    "dv_adj": "er",
    "dv_akk": "den Dachverband",
    "dv_beim": "beim Dachverband",
    "dv_beim_anderen": "beim anderen Dachverband",
    "dv_dat": "dem Dachverband",
    "dv_deinem": "deinem Dachverband",
    "dv_deinen": "deinen Dachverband",
    "dv_deines": "deines Dachverbands",
    "dv_den_anderen": "den anderen Dachverband",
    "dv_der_andere": "der andere Dachverband",
    "dv_diese": "dieser Dachverband",
    "dv_diesem": "diesem Dachverband",
    "dv_diesen": "diesen Dachverband",
    "dv_dieses": "dieses Dachverbands",
    "dv_ein": "ein Dachverband",
    "dv_ein_anderer": "ein anderer Dachverband",
    "dv_einem": "einem Dachverband",
    "dv_einem_anderen": "einem anderen Dachverband",
    "dv_einen": "einen Dachverband",
    "dv_einen_anderen": "einen anderen Dachverband",
    "dv_eines": "eines Dachverbands",
    "dv_eines_anderen": "eines anderen Dachverbands",
    "dv_gen": "des Dachverbands",
    "dv_gender": "m",
    "dv_has": "",
    "dv_ihrem": "ihrem Dachverband",
    "dv_ihren": "ihren Dachverband",
    "dv_ihres": "ihres Dachverbands",
    "dv_im": "im Dachverband",
    "dv_kein": "kein Dachverband",
    "dv_nom": "der Dachverband",
    "dv_sg": "Dachverband",
    "dv_sg_gen": "Dachverbands",
    "dv_unser": "unser Dachverband",
    "dv_vom": "vom Dachverband",
    "dv_zum": "zum Dachverband",
    "e_Akk": "Den Zug",
    "e_Beim": "Beim Zug",
    "e_Beim_anderen": "Beim anderen Zug",
    "e_Dat": "Dem Zug",
    "e_Deinem": "Deinem Zug",
    "e_Deinen": "Deinen Zug",
    "e_Deines": "Deines Zugs",
    "e_Den_anderen": "Den anderen Zug",
    "e_Der_andere": "Der andere Zug",
    "e_Diese": "Dieser Zug",
    "e_Diesem": "Diesem Zug",
    "e_Diesen": "Diesen Zug",
    "e_Dieses": "Dieses Zugs",
    "e_Ein": "Ein Zug",
    "e_Ein_anderer": "Ein anderer Zug",
    "e_Einem": "Einem Zug",
    "e_Einem_anderen": "Einem anderen Zug",
    "e_Einen": "Einen Zug",
    "e_Einen_anderen": "Einen anderen Zug",
    "e_Eines": "Eines Zugs",
    "e_Eines_anderen": "Eines anderen Zugs",
    "e_Gen": "Des Zugs",
    "e_Ihrem": "Ihrem Zug",
    "e_Ihren": "Ihren Zug",
    "e_Ihres": "Ihres Zugs",
    "e_Im": "Im Zug",
    "e_Kein": "Kein Zug",
    "e_Nom": "Der Zug",
    "e_Pl": "Züge",
    "e_Pl_dat": "Zügen",
    "e_Sg": "Zug",
    "e_Sg_gen": "Zugs",
    "e_Unser": "Unser Zug",
    "e_Vom": "Vom Zug",
    "e_Zum": "Zum Zug",
    "e_adj": "er",
    "e_akk": "den Zug",
    "e_beim": "beim Zug",
    "e_beim_anderen": "beim anderen Zug",
    "e_dat": "dem Zug",
    "e_deinem": "deinem Zug",
    "e_deinen": "deinen Zug",
    "e_deines": "deines Zugs",
    "e_den_anderen": "den anderen Zug",
    "e_der_andere": "der andere Zug",
    "e_diese": "dieser Zug",
    "e_diesem": "diesem Zug",
    "e_diesen": "diesen Zug",
    "e_dieses": "dieses Zugs",
    "e_ein": "ein Zug",
    "e_ein_anderer": "ein anderer Zug",
    "e_einem": "einem Zug",
    "e_einem_anderen": "einem anderen Zug",
    "e_einen": "einen Zug",
    "e_einen_anderen": "einen anderen Zug",
    "e_eines": "eines Zugs",
    "e_eines_anderen": "eines anderen Zugs",
    "e_gen": "des Zugs",
    "e_gender": "m",
    "e_ihrem": "ihrem Zug",
    "e_ihren": "ihren Zug",
    "e_ihres": "ihres Zugs",
    "e_im": "im Zug",
    "e_kein": "kein Zug",
    "e_nom": "der Zug",
    "e_pl": "Züge",
    "e_pl_dat": "Zügen",
    "e_sg": "Zug",
    "e_sg_gen": "Zugs",
    "e_unser": "unser Zug",
    "e_vom": "vom Zug",
    "e_zum": "zum Zug",
    "ein": "eine Gruppe",
    "ein_anderer": "eine andere Gruppe",
    "einem": "einer Gruppe",
    "einem_anderen": "einer anderen Gruppe",
    "einen": "eine Gruppe",
    "einen_anderen": "eine andere Gruppe",
    "eines": "einer Gruppe",
    "eines_anderen": "einer anderen Gruppe",
    "gen": "der Gruppe",
    "gender": "f",
    "ihrem": "ihrer Gruppe",
    "ihren": "ihre Gruppe",
    "ihres": "ihrer Gruppe",
    "im": "in der Gruppe",
    "kein": "keine Gruppe",
    "nom": "die Gruppe",
    "pl": "Gruppen",
    "pl_dat": "Gruppen",
    "sg": "Gruppe",
    "sg_gen": "Gruppe",
    "unser": "unsere Gruppe",
    "vom": "von der Gruppe",
    "zum": "zur Gruppe"
   },
   "date_precision": "",
   "department_label": "Gruppe",
   "department_label_en": "",
   "department_label_gender": "f",
   "department_label_genitive": "",
   "department_label_plural": "Gruppen",
   "department_label_plural_en": "",
   "depth": 1,
   "display_name": "Grenadierzug Frohsinn",
   "effective_theme": {
    "accent": "#c8a13a",
    "gradients": [],
    "inherited_from": {
     "colors": "Schützenverein Musterstadt 1823 e.V.",
     "logo": null
    },
    "logo_dark_url": null,
    "logo_url": null,
    "on_accent": "#1d2421",
    "on_primary": "#ffffff",
    "palette": [
     {
      "color": "#14365d",
      "name": "",
      "on_color": "#ffffff",
      "use": ""
     },
     {
      "color": "#c8a13a",
      "name": "",
      "on_color": "#1d2421",
      "use": ""
     }
    ],
    "palette_roles": {},
    "palette_roles_in_app": false,
    "primary": "#14365d"
   },
   "extra_colors": [],
   "fee_exempt": false,
   "fiscal_start_day": 1,
   "fiscal_start_month": 1,
   "founding_year": 1853,
   "gradients": [],
   "id": 3847,
   "is_active": true,
   "is_remote": false,
   "label": "Zug",
   "label_en": "Platoon",
   "label_gender": "m",
   "label_plural": "Züge",
   "label_plural_en": "Platoons",
   "logo_dark_url": null,
   "logo_url": null,
   "member_count": 7,
   "name": "Grenadierzug Frohsinn",
   "own_website": false,
   "own_workspace": false,
   "palette_roles": {},
   "palette_roles_in_app": false,
   "parent_unit": 3844,
   "path": "Grenadierkorps › Grenadierzug Frohsinn",
   "primary_color": "",
   "primary_color_name": "",
   "primary_color_use": "",
   "roles": [
    {
     "contact_email": "",
     "department": 3847,
     "holders": [
      {
       "id": 11411,
       "membership": 38004,
       "name": "Mia Fiktiwski",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 11480,
     "name": "Oberleutnant",
     "on_letterhead": false,
     "on_website": true,
     "permissions": [],
     "position": 1,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 3847,
     "holders": [
      {
       "id": 11412,
       "membership": 38005,
       "name": "Nils Exemplarius",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 11481,
     "name": "Leutnant",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 2,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 3847,
     "holders": [
      {
       "id": 11413,
       "membership": 38006,
       "name": "Viktor Simulanski",
       "valid_from": "2019-10-01"
      }
     ],
     "id": 11482,
     "name": "Spieß",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 3,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 3847,
     "holders": [],
     "id": 11483,
     "name": "Kassierer",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 4,
     "version": 1
    }
   ],
   "self_managed": false,
   "short_name": "",
   "sort_order": 3,
   "tax_independent": false,
   "unit_hidden_modules": [],
   "website": "",
   "website_image_custom": false,
   "website_image_url": null,
   "website_on_site": false
  },
  {
   "accent_color": "",
   "accent_color_name": "",
   "accent_color_use": "",
   "child_terms": {
    "Akk": "Den Zug",
    "Beim": "Beim Zug",
    "Beim_anderen": "Beim anderen Zug",
    "Dat": "Dem Zug",
    "Deinem": "Deinem Zug",
    "Deinen": "Deinen Zug",
    "Deines": "Deines Zugs",
    "Den_anderen": "Den anderen Zug",
    "Der_andere": "Der andere Zug",
    "Diese": "Dieser Zug",
    "Diesem": "Diesem Zug",
    "Diesen": "Diesen Zug",
    "Dieses": "Dieses Zugs",
    "Ein": "Ein Zug",
    "Ein_anderer": "Ein anderer Zug",
    "Einem": "Einem Zug",
    "Einem_anderen": "Einem anderen Zug",
    "Einen": "Einen Zug",
    "Einen_anderen": "Einen anderen Zug",
    "Eines": "Eines Zugs",
    "Eines_anderen": "Eines anderen Zugs",
    "Gen": "Des Zugs",
    "Ihrem": "Ihrem Zug",
    "Ihren": "Ihren Zug",
    "Ihres": "Ihres Zugs",
    "Im": "Im Zug",
    "Kein": "Kein Zug",
    "Nom": "Der Zug",
    "Pl": "Züge",
    "Pl_dat": "Zügen",
    "Sg": "Zug",
    "Sg_gen": "Zugs",
    "Unser": "Unser Zug",
    "Vom": "Vom Zug",
    "Zum": "Zum Zug",
    "adj": "er",
    "akk": "den Zug",
    "beim": "beim Zug",
    "beim_anderen": "beim anderen Zug",
    "dat": "dem Zug",
    "deinem": "deinem Zug",
    "deinen": "deinen Zug",
    "deines": "deines Zugs",
    "den_anderen": "den anderen Zug",
    "der_andere": "der andere Zug",
    "diese": "dieser Zug",
    "diesem": "diesem Zug",
    "diesen": "diesen Zug",
    "dieses": "dieses Zugs",
    "dv_Akk": "Den Dachverband",
    "dv_Beim": "Beim Dachverband",
    "dv_Beim_anderen": "Beim anderen Dachverband",
    "dv_Dat": "Dem Dachverband",
    "dv_Deinem": "Deinem Dachverband",
    "dv_Deinen": "Deinen Dachverband",
    "dv_Deines": "Deines Dachverbands",
    "dv_Den_anderen": "Den anderen Dachverband",
    "dv_Der_andere": "Der andere Dachverband",
    "dv_Diese": "Dieser Dachverband",
    "dv_Diesem": "Diesem Dachverband",
    "dv_Diesen": "Diesen Dachverband",
    "dv_Dieses": "Dieses Dachverbands",
    "dv_Ein": "Ein Dachverband",
    "dv_Ein_anderer": "Ein anderer Dachverband",
    "dv_Einem": "Einem Dachverband",
    "dv_Einem_anderen": "Einem anderen Dachverband",
    "dv_Einen": "Einen Dachverband",
    "dv_Einen_anderen": "Einen anderen Dachverband",
    "dv_Eines": "Eines Dachverbands",
    "dv_Eines_anderen": "Eines anderen Dachverbands",
    "dv_Gen": "Des Dachverbands",
    "dv_Ihrem": "Ihrem Dachverband",
    "dv_Ihren": "Ihren Dachverband",
    "dv_Ihres": "Ihres Dachverbands",
    "dv_Im": "Im Dachverband",
    "dv_Kein": "Kein Dachverband",
    "dv_Nom": "Der Dachverband",
    "dv_Sg": "Dachverband",
    "dv_Sg_gen": "Dachverbands",
    "dv_Unser": "Unser Dachverband",
    "dv_Vom": "Vom Dachverband",
    "dv_Zum": "Zum Dachverband",
    "dv_adj": "er",
    "dv_akk": "den Dachverband",
    "dv_beim": "beim Dachverband",
    "dv_beim_anderen": "beim anderen Dachverband",
    "dv_dat": "dem Dachverband",
    "dv_deinem": "deinem Dachverband",
    "dv_deinen": "deinen Dachverband",
    "dv_deines": "deines Dachverbands",
    "dv_den_anderen": "den anderen Dachverband",
    "dv_der_andere": "der andere Dachverband",
    "dv_diese": "dieser Dachverband",
    "dv_diesem": "diesem Dachverband",
    "dv_diesen": "diesen Dachverband",
    "dv_dieses": "dieses Dachverbands",
    "dv_ein": "ein Dachverband",
    "dv_ein_anderer": "ein anderer Dachverband",
    "dv_einem": "einem Dachverband",
    "dv_einem_anderen": "einem anderen Dachverband",
    "dv_einen": "einen Dachverband",
    "dv_einen_anderen": "einen anderen Dachverband",
    "dv_eines": "eines Dachverbands",
    "dv_eines_anderen": "eines anderen Dachverbands",
    "dv_gen": "des Dachverbands",
    "dv_gender": "m",
    "dv_has": "",
    "dv_ihrem": "ihrem Dachverband",
    "dv_ihren": "ihren Dachverband",
    "dv_ihres": "ihres Dachverbands",
    "dv_im": "im Dachverband",
    "dv_kein": "kein Dachverband",
    "dv_nom": "der Dachverband",
    "dv_sg": "Dachverband",
    "dv_sg_gen": "Dachverbands",
    "dv_unser": "unser Dachverband",
    "dv_vom": "vom Dachverband",
    "dv_zum": "zum Dachverband",
    "e_Akk": "Das Korps",
    "e_Beim": "Beim Korps",
    "e_Beim_anderen": "Beim anderen Korps",
    "e_Dat": "Dem Korps",
    "e_Deinem": "Deinem Korps",
    "e_Deinen": "Dein Korps",
    "e_Deines": "Deines des Korps",
    "e_Den_anderen": "Das andere Korps",
    "e_Der_andere": "Das andere Korps",
    "e_Diese": "Dieses Korps",
    "e_Diesem": "Diesem Korps",
    "e_Diesen": "Dieses Korps",
    "e_Dieses": "Dieses des Korps",
    "e_Ein": "Ein Korps",
    "e_Ein_anderer": "Ein anderes Korps",
    "e_Einem": "Einem Korps",
    "e_Einem_anderen": "Einem anderen Korps",
    "e_Einen": "Ein Korps",
    "e_Einen_anderen": "Ein anderes Korps",
    "e_Eines": "Eines des Korps",
    "e_Eines_anderen": "Eines anderen des Korps",
    "e_Gen": "Des des Korps",
    "e_Ihrem": "Ihrem Korps",
    "e_Ihren": "Ihr Korps",
    "e_Ihres": "Ihres des Korps",
    "e_Im": "Im Korps",
    "e_Kein": "Kein Korps",
    "e_Nom": "Das Korps",
    "e_Pl": "Korps",
    "e_Pl_dat": "Korps",
    "e_Sg": "Korps",
    "e_Sg_gen": "Des Korps",
    "e_Unser": "Unser Korps",
    "e_Vom": "Vom Korps",
    "e_Zum": "Zum Korps",
    "e_adj": "es",
    "e_akk": "das Korps",
    "e_beim": "beim Korps",
    "e_beim_anderen": "beim anderen Korps",
    "e_dat": "dem Korps",
    "e_deinem": "deinem Korps",
    "e_deinen": "dein Korps",
    "e_deines": "deines des Korps",
    "e_den_anderen": "das andere Korps",
    "e_der_andere": "das andere Korps",
    "e_diese": "dieses Korps",
    "e_diesem": "diesem Korps",
    "e_diesen": "dieses Korps",
    "e_dieses": "dieses des Korps",
    "e_ein": "ein Korps",
    "e_ein_anderer": "ein anderes Korps",
    "e_einem": "einem Korps",
    "e_einem_anderen": "einem anderen Korps",
    "e_einen": "ein Korps",
    "e_einen_anderen": "ein anderes Korps",
    "e_eines": "eines des Korps",
    "e_eines_anderen": "eines anderen des Korps",
    "e_gen": "des des Korps",
    "e_gender": "n",
    "e_ihrem": "ihrem Korps",
    "e_ihren": "ihr Korps",
    "e_ihres": "ihres des Korps",
    "e_im": "im Korps",
    "e_kein": "kein Korps",
    "e_nom": "das Korps",
    "e_pl": "Korps",
    "e_pl_dat": "Korps",
    "e_sg": "Korps",
    "e_sg_gen": "des Korps",
    "e_unser": "unser Korps",
    "e_vom": "vom Korps",
    "e_zum": "zum Korps",
    "ein": "ein Zug",
    "ein_anderer": "ein anderer Zug",
    "einem": "einem Zug",
    "einem_anderen": "einem anderen Zug",
    "einen": "einen Zug",
    "einen_anderen": "einen anderen Zug",
    "eines": "eines Zugs",
    "eines_anderen": "eines anderen Zugs",
    "gen": "des Zugs",
    "gender": "m",
    "ihrem": "ihrem Zug",
    "ihren": "ihren Zug",
    "ihres": "ihres Zugs",
    "im": "im Zug",
    "kein": "kein Zug",
    "nom": "der Zug",
    "pl": "Züge",
    "pl_dat": "Zügen",
    "sg": "Zug",
    "sg_gen": "Zugs",
    "unser": "unser Zug",
    "vom": "vom Zug",
    "zum": "zum Zug"
   },
   "date_precision": "",
   "department_label": "Zug",
   "department_label_en": "Platoon",
   "department_label_gender": "m",
   "department_label_genitive": "",
   "department_label_plural": "Züge",
   "department_label_plural_en": "Platoons",
   "depth": 0,
   "display_name": "Jäger",
   "effective_theme": {
    "accent": "#c8a13a",
    "gradients": [],
    "inherited_from": {
     "colors": "Schützenverein Musterstadt 1823 e.V.",
     "logo": null
    },
    "logo_dark_url": null,
    "logo_url": null,
    "on_accent": "#1d2421",
    "on_primary": "#ffffff",
    "palette": [
     {
      "color": "#14365d",
      "name": "",
      "on_color": "#ffffff",
      "use": ""
     },
     {
      "color": "#c8a13a",
      "name": "",
      "on_color": "#1d2421",
      "use": ""
     }
    ],
    "palette_roles": {},
    "palette_roles_in_app": false,
    "primary": "#14365d"
   },
   "extra_colors": [],
   "fee_exempt": false,
   "fiscal_start_day": 1,
   "fiscal_start_month": 1,
   "founding_year": 1850,
   "gradients": [],
   "id": 3848,
   "is_active": true,
   "is_remote": false,
   "label": "Korps",
   "label_en": "Corps",
   "label_gender": "n",
   "label_plural": "Korps",
   "label_plural_en": "Corps",
   "logo_dark_url": null,
   "logo_url": null,
   "member_count": 0,
   "name": "Jägerkorps",
   "own_website": false,
   "own_workspace": false,
   "palette_roles": {},
   "palette_roles_in_app": false,
   "parent_unit": null,
   "path": "Jägerkorps",
   "primary_color": "",
   "primary_color_name": "",
   "primary_color_use": "",
   "roles": [
    {
     "contact_email": "",
     "department": 3848,
     "holders": [
      {
       "id": 11414,
       "membership": 38011,
       "name": "Mia Erdachtberg",
       "valid_from": "2021-04-01"
      }
     ],
     "id": 11484,
     "name": "Major",
     "on_letterhead": false,
     "on_website": true,
     "permissions": [
      "billing.view",
      "circulars.edit",
      "circulars.view",
      "docs.edit",
      "docs.view",
      "entries.edit",
      "entries.view",
      "events.edit",
      "events.view",
      "export.lists",
      "members.edit",
      "members.view"
     ],
     "position": 1,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 3848,
     "holders": [
      {
       "id": 11415,
       "membership": 38012,
       "name": "Nils Probst-Erfunden",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 11485,
     "name": "Adjutant",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [
      "entries.edit",
      "entries.view",
      "events.edit",
      "events.view",
      "members.view"
     ],
     "position": 2,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 3848,
     "holders": [
      {
       "id": 11416,
       "membership": 38013,
       "name": "Nils Modellhaus",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 11486,
     "name": "Fahnenträger",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 3,
     "version": 1
    }
   ],
   "self_managed": true,
   "short_name": "Jäger",
   "sort_order": 2,
   "tax_independent": false,
   "unit_hidden_modules": [],
   "website": "",
   "website_image_custom": false,
   "website_image_url": null,
   "website_on_site": false
  },
  {
   "accent_color": "",
   "accent_color_name": "",
   "accent_color_use": "",
   "child_terms": {
    "Akk": "Die Gruppe",
    "Beim": "Bei der Gruppe",
    "Beim_anderen": "Bei der anderen Gruppe",
    "Dat": "Der Gruppe",
    "Deinem": "Deiner Gruppe",
    "Deinen": "Deine Gruppe",
    "Deines": "Deiner Gruppe",
    "Den_anderen": "Die andere Gruppe",
    "Der_andere": "Die andere Gruppe",
    "Diese": "Diese Gruppe",
    "Diesem": "Dieser Gruppe",
    "Diesen": "Diese Gruppe",
    "Dieses": "Dieser Gruppe",
    "Ein": "Eine Gruppe",
    "Ein_anderer": "Eine andere Gruppe",
    "Einem": "Einer Gruppe",
    "Einem_anderen": "Einer anderen Gruppe",
    "Einen": "Eine Gruppe",
    "Einen_anderen": "Eine andere Gruppe",
    "Eines": "Einer Gruppe",
    "Eines_anderen": "Einer anderen Gruppe",
    "Gen": "Der Gruppe",
    "Ihrem": "Ihrer Gruppe",
    "Ihren": "Ihre Gruppe",
    "Ihres": "Ihrer Gruppe",
    "Im": "In der Gruppe",
    "Kein": "Keine Gruppe",
    "Nom": "Die Gruppe",
    "Pl": "Gruppen",
    "Pl_dat": "Gruppen",
    "Sg": "Gruppe",
    "Sg_gen": "Gruppe",
    "Unser": "Unsere Gruppe",
    "Vom": "Von der Gruppe",
    "Zum": "Zur Gruppe",
    "adj": "e",
    "akk": "die Gruppe",
    "beim": "bei der Gruppe",
    "beim_anderen": "bei der anderen Gruppe",
    "dat": "der Gruppe",
    "deinem": "deiner Gruppe",
    "deinen": "deine Gruppe",
    "deines": "deiner Gruppe",
    "den_anderen": "die andere Gruppe",
    "der_andere": "die andere Gruppe",
    "diese": "diese Gruppe",
    "diesem": "dieser Gruppe",
    "diesen": "diese Gruppe",
    "dieses": "dieser Gruppe",
    "dv_Akk": "Den Dachverband",
    "dv_Beim": "Beim Dachverband",
    "dv_Beim_anderen": "Beim anderen Dachverband",
    "dv_Dat": "Dem Dachverband",
    "dv_Deinem": "Deinem Dachverband",
    "dv_Deinen": "Deinen Dachverband",
    "dv_Deines": "Deines Dachverbands",
    "dv_Den_anderen": "Den anderen Dachverband",
    "dv_Der_andere": "Der andere Dachverband",
    "dv_Diese": "Dieser Dachverband",
    "dv_Diesem": "Diesem Dachverband",
    "dv_Diesen": "Diesen Dachverband",
    "dv_Dieses": "Dieses Dachverbands",
    "dv_Ein": "Ein Dachverband",
    "dv_Ein_anderer": "Ein anderer Dachverband",
    "dv_Einem": "Einem Dachverband",
    "dv_Einem_anderen": "Einem anderen Dachverband",
    "dv_Einen": "Einen Dachverband",
    "dv_Einen_anderen": "Einen anderen Dachverband",
    "dv_Eines": "Eines Dachverbands",
    "dv_Eines_anderen": "Eines anderen Dachverbands",
    "dv_Gen": "Des Dachverbands",
    "dv_Ihrem": "Ihrem Dachverband",
    "dv_Ihren": "Ihren Dachverband",
    "dv_Ihres": "Ihres Dachverbands",
    "dv_Im": "Im Dachverband",
    "dv_Kein": "Kein Dachverband",
    "dv_Nom": "Der Dachverband",
    "dv_Sg": "Dachverband",
    "dv_Sg_gen": "Dachverbands",
    "dv_Unser": "Unser Dachverband",
    "dv_Vom": "Vom Dachverband",
    "dv_Zum": "Zum Dachverband",
    "dv_adj": "er",
    "dv_akk": "den Dachverband",
    "dv_beim": "beim Dachverband",
    "dv_beim_anderen": "beim anderen Dachverband",
    "dv_dat": "dem Dachverband",
    "dv_deinem": "deinem Dachverband",
    "dv_deinen": "deinen Dachverband",
    "dv_deines": "deines Dachverbands",
    "dv_den_anderen": "den anderen Dachverband",
    "dv_der_andere": "der andere Dachverband",
    "dv_diese": "dieser Dachverband",
    "dv_diesem": "diesem Dachverband",
    "dv_diesen": "diesen Dachverband",
    "dv_dieses": "dieses Dachverbands",
    "dv_ein": "ein Dachverband",
    "dv_ein_anderer": "ein anderer Dachverband",
    "dv_einem": "einem Dachverband",
    "dv_einem_anderen": "einem anderen Dachverband",
    "dv_einen": "einen Dachverband",
    "dv_einen_anderen": "einen anderen Dachverband",
    "dv_eines": "eines Dachverbands",
    "dv_eines_anderen": "eines anderen Dachverbands",
    "dv_gen": "des Dachverbands",
    "dv_gender": "m",
    "dv_has": "",
    "dv_ihrem": "ihrem Dachverband",
    "dv_ihren": "ihren Dachverband",
    "dv_ihres": "ihres Dachverbands",
    "dv_im": "im Dachverband",
    "dv_kein": "kein Dachverband",
    "dv_nom": "der Dachverband",
    "dv_sg": "Dachverband",
    "dv_sg_gen": "Dachverbands",
    "dv_unser": "unser Dachverband",
    "dv_vom": "vom Dachverband",
    "dv_zum": "zum Dachverband",
    "e_Akk": "Den Zug",
    "e_Beim": "Beim Zug",
    "e_Beim_anderen": "Beim anderen Zug",
    "e_Dat": "Dem Zug",
    "e_Deinem": "Deinem Zug",
    "e_Deinen": "Deinen Zug",
    "e_Deines": "Deines Zugs",
    "e_Den_anderen": "Den anderen Zug",
    "e_Der_andere": "Der andere Zug",
    "e_Diese": "Dieser Zug",
    "e_Diesem": "Diesem Zug",
    "e_Diesen": "Diesen Zug",
    "e_Dieses": "Dieses Zugs",
    "e_Ein": "Ein Zug",
    "e_Ein_anderer": "Ein anderer Zug",
    "e_Einem": "Einem Zug",
    "e_Einem_anderen": "Einem anderen Zug",
    "e_Einen": "Einen Zug",
    "e_Einen_anderen": "Einen anderen Zug",
    "e_Eines": "Eines Zugs",
    "e_Eines_anderen": "Eines anderen Zugs",
    "e_Gen": "Des Zugs",
    "e_Ihrem": "Ihrem Zug",
    "e_Ihren": "Ihren Zug",
    "e_Ihres": "Ihres Zugs",
    "e_Im": "Im Zug",
    "e_Kein": "Kein Zug",
    "e_Nom": "Der Zug",
    "e_Pl": "Züge",
    "e_Pl_dat": "Zügen",
    "e_Sg": "Zug",
    "e_Sg_gen": "Zugs",
    "e_Unser": "Unser Zug",
    "e_Vom": "Vom Zug",
    "e_Zum": "Zum Zug",
    "e_adj": "er",
    "e_akk": "den Zug",
    "e_beim": "beim Zug",
    "e_beim_anderen": "beim anderen Zug",
    "e_dat": "dem Zug",
    "e_deinem": "deinem Zug",
    "e_deinen": "deinen Zug",
    "e_deines": "deines Zugs",
    "e_den_anderen": "den anderen Zug",
    "e_der_andere": "der andere Zug",
    "e_diese": "dieser Zug",
    "e_diesem": "diesem Zug",
    "e_diesen": "diesen Zug",
    "e_dieses": "dieses Zugs",
    "e_ein": "ein Zug",
    "e_ein_anderer": "ein anderer Zug",
    "e_einem": "einem Zug",
    "e_einem_anderen": "einem anderen Zug",
    "e_einen": "einen Zug",
    "e_einen_anderen": "einen anderen Zug",
    "e_eines": "eines Zugs",
    "e_eines_anderen": "eines anderen Zugs",
    "e_gen": "des Zugs",
    "e_gender": "m",
    "e_ihrem": "ihrem Zug",
    "e_ihren": "ihren Zug",
    "e_ihres": "ihres Zugs",
    "e_im": "im Zug",
    "e_kein": "kein Zug",
    "e_nom": "der Zug",
    "e_pl": "Züge",
    "e_pl_dat": "Zügen",
    "e_sg": "Zug",
    "e_sg_gen": "Zugs",
    "e_unser": "unser Zug",
    "e_vom": "vom Zug",
    "e_zum": "zum Zug",
    "ein": "eine Gruppe",
    "ein_anderer": "eine andere Gruppe",
    "einem": "einer Gruppe",
    "einem_anderen": "einer anderen Gruppe",
    "einen": "eine Gruppe",
    "einen_anderen": "eine andere Gruppe",
    "eines": "einer Gruppe",
    "eines_anderen": "einer anderen Gruppe",
    "gen": "der Gruppe",
    "gender": "f",
    "ihrem": "ihrer Gruppe",
    "ihren": "ihre Gruppe",
    "ihres": "ihrer Gruppe",
    "im": "in der Gruppe",
    "kein": "keine Gruppe",
    "nom": "die Gruppe",
    "pl": "Gruppen",
    "pl_dat": "Gruppen",
    "sg": "Gruppe",
    "sg_gen": "Gruppe",
    "unser": "unsere Gruppe",
    "vom": "von der Gruppe",
    "zum": "zur Gruppe"
   },
   "date_precision": "",
   "department_label": "Gruppe",
   "department_label_en": "",
   "department_label_gender": "f",
   "department_label_genitive": "",
   "department_label_plural": "Gruppen",
   "department_label_plural_en": "",
   "depth": 1,
   "display_name": "Jägerzug Grünröcke",
   "effective_theme": {
    "accent": "#c8a13a",
    "gradients": [],
    "inherited_from": {
     "colors": "Schützenverein Musterstadt 1823 e.V.",
     "logo": null
    },
    "logo_dark_url": null,
    "logo_url": null,
    "on_accent": "#1d2421",
    "on_primary": "#ffffff",
    "palette": [
     {
      "color": "#14365d",
      "name": "",
      "on_color": "#ffffff",
      "use": ""
     },
     {
      "color": "#c8a13a",
      "name": "",
      "on_color": "#1d2421",
      "use": ""
     }
    ],
    "palette_roles": {},
    "palette_roles_in_app": false,
    "primary": "#14365d"
   },
   "extra_colors": [],
   "fee_exempt": false,
   "fiscal_start_day": 1,
   "fiscal_start_month": 1,
   "founding_year": 1860,
   "gradients": [],
   "id": 3849,
   "is_active": true,
   "is_remote": false,
   "label": "Zug",
   "label_en": "Platoon",
   "label_gender": "m",
   "label_plural": "Züge",
   "label_plural_en": "Platoons",
   "logo_dark_url": null,
   "logo_url": null,
   "member_count": 14,
   "name": "Jägerzug Grünröcke",
   "own_website": false,
   "own_workspace": false,
   "palette_roles": {},
   "palette_roles_in_app": false,
   "parent_unit": 3848,
   "path": "Jägerkorps › Jägerzug Grünröcke",
   "primary_color": "",
   "primary_color_name": "",
   "primary_color_use": "",
   "roles": [
    {
     "contact_email": "",
     "department": 3849,
     "holders": [
      {
       "id": 11417,
       "membership": 38014,
       "name": "Ludwig Beispielhoff",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 11487,
     "name": "Oberleutnant",
     "on_letterhead": false,
     "on_website": true,
     "permissions": [],
     "position": 1,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 3849,
     "holders": [
      {
       "id": 11418,
       "membership": 38015,
       "name": "Robert Exemplarius",
       "valid_from": "2016-02-01"
      }
     ],
     "id": 11488,
     "name": "Leutnant",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 2,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 3849,
     "holders": [
      {
       "id": 11419,
       "membership": 38016,
       "name": "Dennis Pseudonymer",
       "valid_from": "2020-02-01"
      }
     ],
     "id": 11489,
     "name": "Spieß",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 3,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 3849,
     "holders": [
      {
       "id": 11420,
       "membership": 38017,
       "name": "Paul Beispielhoff",
       "valid_from": "2025-01-01"
      }
     ],
     "id": 11490,
     "name": "Kassierer",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 4,
     "version": 1
    }
   ],
   "self_managed": false,
   "short_name": "",
   "sort_order": 1,
   "tax_independent": false,
   "unit_hidden_modules": [],
   "website": "",
   "website_image_custom": false,
   "website_image_url": null,
   "website_on_site": false
  },
  {
   "accent_color": "",
   "accent_color_name": "",
   "accent_color_use": "",
   "child_terms": {
    "Akk": "Die Gruppe",
    "Beim": "Bei der Gruppe",
    "Beim_anderen": "Bei der anderen Gruppe",
    "Dat": "Der Gruppe",
    "Deinem": "Deiner Gruppe",
    "Deinen": "Deine Gruppe",
    "Deines": "Deiner Gruppe",
    "Den_anderen": "Die andere Gruppe",
    "Der_andere": "Die andere Gruppe",
    "Diese": "Diese Gruppe",
    "Diesem": "Dieser Gruppe",
    "Diesen": "Diese Gruppe",
    "Dieses": "Dieser Gruppe",
    "Ein": "Eine Gruppe",
    "Ein_anderer": "Eine andere Gruppe",
    "Einem": "Einer Gruppe",
    "Einem_anderen": "Einer anderen Gruppe",
    "Einen": "Eine Gruppe",
    "Einen_anderen": "Eine andere Gruppe",
    "Eines": "Einer Gruppe",
    "Eines_anderen": "Einer anderen Gruppe",
    "Gen": "Der Gruppe",
    "Ihrem": "Ihrer Gruppe",
    "Ihren": "Ihre Gruppe",
    "Ihres": "Ihrer Gruppe",
    "Im": "In der Gruppe",
    "Kein": "Keine Gruppe",
    "Nom": "Die Gruppe",
    "Pl": "Gruppen",
    "Pl_dat": "Gruppen",
    "Sg": "Gruppe",
    "Sg_gen": "Gruppe",
    "Unser": "Unsere Gruppe",
    "Vom": "Von der Gruppe",
    "Zum": "Zur Gruppe",
    "adj": "e",
    "akk": "die Gruppe",
    "beim": "bei der Gruppe",
    "beim_anderen": "bei der anderen Gruppe",
    "dat": "der Gruppe",
    "deinem": "deiner Gruppe",
    "deinen": "deine Gruppe",
    "deines": "deiner Gruppe",
    "den_anderen": "die andere Gruppe",
    "der_andere": "die andere Gruppe",
    "diese": "diese Gruppe",
    "diesem": "dieser Gruppe",
    "diesen": "diese Gruppe",
    "dieses": "dieser Gruppe",
    "dv_Akk": "Den Dachverband",
    "dv_Beim": "Beim Dachverband",
    "dv_Beim_anderen": "Beim anderen Dachverband",
    "dv_Dat": "Dem Dachverband",
    "dv_Deinem": "Deinem Dachverband",
    "dv_Deinen": "Deinen Dachverband",
    "dv_Deines": "Deines Dachverbands",
    "dv_Den_anderen": "Den anderen Dachverband",
    "dv_Der_andere": "Der andere Dachverband",
    "dv_Diese": "Dieser Dachverband",
    "dv_Diesem": "Diesem Dachverband",
    "dv_Diesen": "Diesen Dachverband",
    "dv_Dieses": "Dieses Dachverbands",
    "dv_Ein": "Ein Dachverband",
    "dv_Ein_anderer": "Ein anderer Dachverband",
    "dv_Einem": "Einem Dachverband",
    "dv_Einem_anderen": "Einem anderen Dachverband",
    "dv_Einen": "Einen Dachverband",
    "dv_Einen_anderen": "Einen anderen Dachverband",
    "dv_Eines": "Eines Dachverbands",
    "dv_Eines_anderen": "Eines anderen Dachverbands",
    "dv_Gen": "Des Dachverbands",
    "dv_Ihrem": "Ihrem Dachverband",
    "dv_Ihren": "Ihren Dachverband",
    "dv_Ihres": "Ihres Dachverbands",
    "dv_Im": "Im Dachverband",
    "dv_Kein": "Kein Dachverband",
    "dv_Nom": "Der Dachverband",
    "dv_Sg": "Dachverband",
    "dv_Sg_gen": "Dachverbands",
    "dv_Unser": "Unser Dachverband",
    "dv_Vom": "Vom Dachverband",
    "dv_Zum": "Zum Dachverband",
    "dv_adj": "er",
    "dv_akk": "den Dachverband",
    "dv_beim": "beim Dachverband",
    "dv_beim_anderen": "beim anderen Dachverband",
    "dv_dat": "dem Dachverband",
    "dv_deinem": "deinem Dachverband",
    "dv_deinen": "deinen Dachverband",
    "dv_deines": "deines Dachverbands",
    "dv_den_anderen": "den anderen Dachverband",
    "dv_der_andere": "der andere Dachverband",
    "dv_diese": "dieser Dachverband",
    "dv_diesem": "diesem Dachverband",
    "dv_diesen": "diesen Dachverband",
    "dv_dieses": "dieses Dachverbands",
    "dv_ein": "ein Dachverband",
    "dv_ein_anderer": "ein anderer Dachverband",
    "dv_einem": "einem Dachverband",
    "dv_einem_anderen": "einem anderen Dachverband",
    "dv_einen": "einen Dachverband",
    "dv_einen_anderen": "einen anderen Dachverband",
    "dv_eines": "eines Dachverbands",
    "dv_eines_anderen": "eines anderen Dachverbands",
    "dv_gen": "des Dachverbands",
    "dv_gender": "m",
    "dv_has": "",
    "dv_ihrem": "ihrem Dachverband",
    "dv_ihren": "ihren Dachverband",
    "dv_ihres": "ihres Dachverbands",
    "dv_im": "im Dachverband",
    "dv_kein": "kein Dachverband",
    "dv_nom": "der Dachverband",
    "dv_sg": "Dachverband",
    "dv_sg_gen": "Dachverbands",
    "dv_unser": "unser Dachverband",
    "dv_vom": "vom Dachverband",
    "dv_zum": "zum Dachverband",
    "e_Akk": "Den Zug",
    "e_Beim": "Beim Zug",
    "e_Beim_anderen": "Beim anderen Zug",
    "e_Dat": "Dem Zug",
    "e_Deinem": "Deinem Zug",
    "e_Deinen": "Deinen Zug",
    "e_Deines": "Deines Zugs",
    "e_Den_anderen": "Den anderen Zug",
    "e_Der_andere": "Der andere Zug",
    "e_Diese": "Dieser Zug",
    "e_Diesem": "Diesem Zug",
    "e_Diesen": "Diesen Zug",
    "e_Dieses": "Dieses Zugs",
    "e_Ein": "Ein Zug",
    "e_Ein_anderer": "Ein anderer Zug",
    "e_Einem": "Einem Zug",
    "e_Einem_anderen": "Einem anderen Zug",
    "e_Einen": "Einen Zug",
    "e_Einen_anderen": "Einen anderen Zug",
    "e_Eines": "Eines Zugs",
    "e_Eines_anderen": "Eines anderen Zugs",
    "e_Gen": "Des Zugs",
    "e_Ihrem": "Ihrem Zug",
    "e_Ihren": "Ihren Zug",
    "e_Ihres": "Ihres Zugs",
    "e_Im": "Im Zug",
    "e_Kein": "Kein Zug",
    "e_Nom": "Der Zug",
    "e_Pl": "Züge",
    "e_Pl_dat": "Zügen",
    "e_Sg": "Zug",
    "e_Sg_gen": "Zugs",
    "e_Unser": "Unser Zug",
    "e_Vom": "Vom Zug",
    "e_Zum": "Zum Zug",
    "e_adj": "er",
    "e_akk": "den Zug",
    "e_beim": "beim Zug",
    "e_beim_anderen": "beim anderen Zug",
    "e_dat": "dem Zug",
    "e_deinem": "deinem Zug",
    "e_deinen": "deinen Zug",
    "e_deines": "deines Zugs",
    "e_den_anderen": "den anderen Zug",
    "e_der_andere": "der andere Zug",
    "e_diese": "dieser Zug",
    "e_diesem": "diesem Zug",
    "e_diesen": "diesen Zug",
    "e_dieses": "dieses Zugs",
    "e_ein": "ein Zug",
    "e_ein_anderer": "ein anderer Zug",
    "e_einem": "einem Zug",
    "e_einem_anderen": "einem anderen Zug",
    "e_einen": "einen Zug",
    "e_einen_anderen": "einen anderen Zug",
    "e_eines": "eines Zugs",
    "e_eines_anderen": "eines anderen Zugs",
    "e_gen": "des Zugs",
    "e_gender": "m",
    "e_ihrem": "ihrem Zug",
    "e_ihren": "ihren Zug",
    "e_ihres": "ihres Zugs",
    "e_im": "im Zug",
    "e_kein": "kein Zug",
    "e_nom": "der Zug",
    "e_pl": "Züge",
    "e_pl_dat": "Zügen",
    "e_sg": "Zug",
    "e_sg_gen": "Zugs",
    "e_unser": "unser Zug",
    "e_vom": "vom Zug",
    "e_zum": "zum Zug",
    "ein": "eine Gruppe",
    "ein_anderer": "eine andere Gruppe",
    "einem": "einer Gruppe",
    "einem_anderen": "einer anderen Gruppe",
    "einen": "eine Gruppe",
    "einen_anderen": "eine andere Gruppe",
    "eines": "einer Gruppe",
    "eines_anderen": "einer anderen Gruppe",
    "gen": "der Gruppe",
    "gender": "f",
    "ihrem": "ihrer Gruppe",
    "ihren": "ihre Gruppe",
    "ihres": "ihrer Gruppe",
    "im": "in der Gruppe",
    "kein": "keine Gruppe",
    "nom": "die Gruppe",
    "pl": "Gruppen",
    "pl_dat": "Gruppen",
    "sg": "Gruppe",
    "sg_gen": "Gruppe",
    "unser": "unsere Gruppe",
    "vom": "von der Gruppe",
    "zum": "zur Gruppe"
   },
   "date_precision": "",
   "department_label": "Gruppe",
   "department_label_en": "",
   "department_label_gender": "f",
   "department_label_genitive": "",
   "department_label_plural": "Gruppen",
   "department_label_plural_en": "",
   "depth": 1,
   "display_name": "Jägerzug Waldeslust",
   "effective_theme": {
    "accent": "#c8a13a",
    "gradients": [],
    "inherited_from": {
     "colors": "Schützenverein Musterstadt 1823 e.V.",
     "logo": null
    },
    "logo_dark_url": null,
    "logo_url": null,
    "on_accent": "#1d2421",
    "on_primary": "#ffffff",
    "palette": [
     {
      "color": "#14365d",
      "name": "",
      "on_color": "#ffffff",
      "use": ""
     },
     {
      "color": "#c8a13a",
      "name": "",
      "on_color": "#1d2421",
      "use": ""
     }
    ],
    "palette_roles": {},
    "palette_roles_in_app": false,
    "primary": "#14365d"
   },
   "extra_colors": [],
   "fee_exempt": false,
   "fiscal_start_day": 1,
   "fiscal_start_month": 1,
   "founding_year": 1870,
   "gradients": [],
   "id": 3850,
   "is_active": true,
   "is_remote": false,
   "label": "Zug",
   "label_en": "Platoon",
   "label_gender": "m",
   "label_plural": "Züge",
   "label_plural_en": "Platoons",
   "logo_dark_url": null,
   "logo_url": null,
   "member_count": 11,
   "name": "Jägerzug Waldeslust",
   "own_website": false,
   "own_workspace": false,
   "palette_roles": {},
   "palette_roles_in_app": false,
   "parent_unit": 3848,
   "path": "Jägerkorps › Jägerzug Waldeslust",
   "primary_color": "",
   "primary_color_name": "",
   "primary_color_use": "",
   "roles": [
    {
     "contact_email": "",
     "department": 3850,
     "holders": [
      {
       "id": 11421,
       "membership": 38025,
       "name": "Ulrich Annahmer",
       "valid_from": "2024-10-01"
      }
     ],
     "id": 11491,
     "name": "Oberleutnant",
     "on_letterhead": false,
     "on_website": true,
     "permissions": [],
     "position": 1,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 3850,
     "holders": [
      {
       "id": 11422,
       "membership": 38026,
       "name": "Ulrich Entwurfner",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 11492,
     "name": "Leutnant",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 2,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 3850,
     "holders": [
      {
       "id": 11423,
       "membership": 38027,
       "name": "Klara Ausgedachtler",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 11493,
     "name": "Spieß",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 3,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 3850,
     "holders": [],
     "id": 11494,
     "name": "Kassierer",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 4,
     "version": 1
    }
   ],
   "self_managed": false,
   "short_name": "",
   "sort_order": 2,
   "tax_independent": false,
   "unit_hidden_modules": [],
   "website": "",
   "website_image_custom": false,
   "website_image_url": null,
   "website_on_site": false
  },
  {
   "accent_color": "",
   "accent_color_name": "",
   "accent_color_use": "",
   "child_terms": {
    "Akk": "Die Gruppe",
    "Beim": "Bei der Gruppe",
    "Beim_anderen": "Bei der anderen Gruppe",
    "Dat": "Der Gruppe",
    "Deinem": "Deiner Gruppe",
    "Deinen": "Deine Gruppe",
    "Deines": "Deiner Gruppe",
    "Den_anderen": "Die andere Gruppe",
    "Der_andere": "Die andere Gruppe",
    "Diese": "Diese Gruppe",
    "Diesem": "Dieser Gruppe",
    "Diesen": "Diese Gruppe",
    "Dieses": "Dieser Gruppe",
    "Ein": "Eine Gruppe",
    "Ein_anderer": "Eine andere Gruppe",
    "Einem": "Einer Gruppe",
    "Einem_anderen": "Einer anderen Gruppe",
    "Einen": "Eine Gruppe",
    "Einen_anderen": "Eine andere Gruppe",
    "Eines": "Einer Gruppe",
    "Eines_anderen": "Einer anderen Gruppe",
    "Gen": "Der Gruppe",
    "Ihrem": "Ihrer Gruppe",
    "Ihren": "Ihre Gruppe",
    "Ihres": "Ihrer Gruppe",
    "Im": "In der Gruppe",
    "Kein": "Keine Gruppe",
    "Nom": "Die Gruppe",
    "Pl": "Gruppen",
    "Pl_dat": "Gruppen",
    "Sg": "Gruppe",
    "Sg_gen": "Gruppe",
    "Unser": "Unsere Gruppe",
    "Vom": "Von der Gruppe",
    "Zum": "Zur Gruppe",
    "adj": "e",
    "akk": "die Gruppe",
    "beim": "bei der Gruppe",
    "beim_anderen": "bei der anderen Gruppe",
    "dat": "der Gruppe",
    "deinem": "deiner Gruppe",
    "deinen": "deine Gruppe",
    "deines": "deiner Gruppe",
    "den_anderen": "die andere Gruppe",
    "der_andere": "die andere Gruppe",
    "diese": "diese Gruppe",
    "diesem": "dieser Gruppe",
    "diesen": "diese Gruppe",
    "dieses": "dieser Gruppe",
    "dv_Akk": "Den Dachverband",
    "dv_Beim": "Beim Dachverband",
    "dv_Beim_anderen": "Beim anderen Dachverband",
    "dv_Dat": "Dem Dachverband",
    "dv_Deinem": "Deinem Dachverband",
    "dv_Deinen": "Deinen Dachverband",
    "dv_Deines": "Deines Dachverbands",
    "dv_Den_anderen": "Den anderen Dachverband",
    "dv_Der_andere": "Der andere Dachverband",
    "dv_Diese": "Dieser Dachverband",
    "dv_Diesem": "Diesem Dachverband",
    "dv_Diesen": "Diesen Dachverband",
    "dv_Dieses": "Dieses Dachverbands",
    "dv_Ein": "Ein Dachverband",
    "dv_Ein_anderer": "Ein anderer Dachverband",
    "dv_Einem": "Einem Dachverband",
    "dv_Einem_anderen": "Einem anderen Dachverband",
    "dv_Einen": "Einen Dachverband",
    "dv_Einen_anderen": "Einen anderen Dachverband",
    "dv_Eines": "Eines Dachverbands",
    "dv_Eines_anderen": "Eines anderen Dachverbands",
    "dv_Gen": "Des Dachverbands",
    "dv_Ihrem": "Ihrem Dachverband",
    "dv_Ihren": "Ihren Dachverband",
    "dv_Ihres": "Ihres Dachverbands",
    "dv_Im": "Im Dachverband",
    "dv_Kein": "Kein Dachverband",
    "dv_Nom": "Der Dachverband",
    "dv_Sg": "Dachverband",
    "dv_Sg_gen": "Dachverbands",
    "dv_Unser": "Unser Dachverband",
    "dv_Vom": "Vom Dachverband",
    "dv_Zum": "Zum Dachverband",
    "dv_adj": "er",
    "dv_akk": "den Dachverband",
    "dv_beim": "beim Dachverband",
    "dv_beim_anderen": "beim anderen Dachverband",
    "dv_dat": "dem Dachverband",
    "dv_deinem": "deinem Dachverband",
    "dv_deinen": "deinen Dachverband",
    "dv_deines": "deines Dachverbands",
    "dv_den_anderen": "den anderen Dachverband",
    "dv_der_andere": "der andere Dachverband",
    "dv_diese": "dieser Dachverband",
    "dv_diesem": "diesem Dachverband",
    "dv_diesen": "diesen Dachverband",
    "dv_dieses": "dieses Dachverbands",
    "dv_ein": "ein Dachverband",
    "dv_ein_anderer": "ein anderer Dachverband",
    "dv_einem": "einem Dachverband",
    "dv_einem_anderen": "einem anderen Dachverband",
    "dv_einen": "einen Dachverband",
    "dv_einen_anderen": "einen anderen Dachverband",
    "dv_eines": "eines Dachverbands",
    "dv_eines_anderen": "eines anderen Dachverbands",
    "dv_gen": "des Dachverbands",
    "dv_gender": "m",
    "dv_has": "",
    "dv_ihrem": "ihrem Dachverband",
    "dv_ihren": "ihren Dachverband",
    "dv_ihres": "ihres Dachverbands",
    "dv_im": "im Dachverband",
    "dv_kein": "kein Dachverband",
    "dv_nom": "der Dachverband",
    "dv_sg": "Dachverband",
    "dv_sg_gen": "Dachverbands",
    "dv_unser": "unser Dachverband",
    "dv_vom": "vom Dachverband",
    "dv_zum": "zum Dachverband",
    "e_Akk": "Den Zug",
    "e_Beim": "Beim Zug",
    "e_Beim_anderen": "Beim anderen Zug",
    "e_Dat": "Dem Zug",
    "e_Deinem": "Deinem Zug",
    "e_Deinen": "Deinen Zug",
    "e_Deines": "Deines Zugs",
    "e_Den_anderen": "Den anderen Zug",
    "e_Der_andere": "Der andere Zug",
    "e_Diese": "Dieser Zug",
    "e_Diesem": "Diesem Zug",
    "e_Diesen": "Diesen Zug",
    "e_Dieses": "Dieses Zugs",
    "e_Ein": "Ein Zug",
    "e_Ein_anderer": "Ein anderer Zug",
    "e_Einem": "Einem Zug",
    "e_Einem_anderen": "Einem anderen Zug",
    "e_Einen": "Einen Zug",
    "e_Einen_anderen": "Einen anderen Zug",
    "e_Eines": "Eines Zugs",
    "e_Eines_anderen": "Eines anderen Zugs",
    "e_Gen": "Des Zugs",
    "e_Ihrem": "Ihrem Zug",
    "e_Ihren": "Ihren Zug",
    "e_Ihres": "Ihres Zugs",
    "e_Im": "Im Zug",
    "e_Kein": "Kein Zug",
    "e_Nom": "Der Zug",
    "e_Pl": "Züge",
    "e_Pl_dat": "Zügen",
    "e_Sg": "Zug",
    "e_Sg_gen": "Zugs",
    "e_Unser": "Unser Zug",
    "e_Vom": "Vom Zug",
    "e_Zum": "Zum Zug",
    "e_adj": "er",
    "e_akk": "den Zug",
    "e_beim": "beim Zug",
    "e_beim_anderen": "beim anderen Zug",
    "e_dat": "dem Zug",
    "e_deinem": "deinem Zug",
    "e_deinen": "deinen Zug",
    "e_deines": "deines Zugs",
    "e_den_anderen": "den anderen Zug",
    "e_der_andere": "der andere Zug",
    "e_diese": "dieser Zug",
    "e_diesem": "diesem Zug",
    "e_diesen": "diesen Zug",
    "e_dieses": "dieses Zugs",
    "e_ein": "ein Zug",
    "e_ein_anderer": "ein anderer Zug",
    "e_einem": "einem Zug",
    "e_einem_anderen": "einem anderen Zug",
    "e_einen": "einen Zug",
    "e_einen_anderen": "einen anderen Zug",
    "e_eines": "eines Zugs",
    "e_eines_anderen": "eines anderen Zugs",
    "e_gen": "des Zugs",
    "e_gender": "m",
    "e_ihrem": "ihrem Zug",
    "e_ihren": "ihren Zug",
    "e_ihres": "ihres Zugs",
    "e_im": "im Zug",
    "e_kein": "kein Zug",
    "e_nom": "der Zug",
    "e_pl": "Züge",
    "e_pl_dat": "Zügen",
    "e_sg": "Zug",
    "e_sg_gen": "Zugs",
    "e_unser": "unser Zug",
    "e_vom": "vom Zug",
    "e_zum": "zum Zug",
    "ein": "eine Gruppe",
    "ein_anderer": "eine andere Gruppe",
    "einem": "einer Gruppe",
    "einem_anderen": "einer anderen Gruppe",
    "einen": "eine Gruppe",
    "einen_anderen": "eine andere Gruppe",
    "eines": "einer Gruppe",
    "eines_anderen": "einer anderen Gruppe",
    "gen": "der Gruppe",
    "gender": "f",
    "ihrem": "ihrer Gruppe",
    "ihren": "ihre Gruppe",
    "ihres": "ihrer Gruppe",
    "im": "in der Gruppe",
    "kein": "keine Gruppe",
    "nom": "die Gruppe",
    "pl": "Gruppen",
    "pl_dat": "Gruppen",
    "sg": "Gruppe",
    "sg_gen": "Gruppe",
    "unser": "unsere Gruppe",
    "vom": "von der Gruppe",
    "zum": "zur Gruppe"
   },
   "date_precision": "",
   "department_label": "Gruppe",
   "department_label_en": "",
   "department_label_gender": "f",
   "department_label_genitive": "",
   "department_label_plural": "Gruppen",
   "department_label_plural_en": "",
   "depth": 1,
   "display_name": "Jägerzug Hörnerklang",
   "effective_theme": {
    "accent": "#c8a13a",
    "gradients": [],
    "inherited_from": {
     "colors": "Schützenverein Musterstadt 1823 e.V.",
     "logo": null
    },
    "logo_dark_url": null,
    "logo_url": null,
    "on_accent": "#1d2421",
    "on_primary": "#ffffff",
    "palette": [
     {
      "color": "#14365d",
      "name": "",
      "on_color": "#ffffff",
      "use": ""
     },
     {
      "color": "#c8a13a",
      "name": "",
      "on_color": "#1d2421",
      "use": ""
     }
    ],
    "palette_roles": {},
    "palette_roles_in_app": false,
    "primary": "#14365d"
   },
   "extra_colors": [],
   "fee_exempt": false,
   "fiscal_start_day": 1,
   "fiscal_start_month": 1,
   "founding_year": 1880,
   "gradients": [],
   "id": 3851,
   "is_active": true,
   "is_remote": false,
   "label": "Zug",
   "label_en": "Platoon",
   "label_gender": "m",
   "label_plural": "Züge",
   "label_plural_en": "Platoons",
   "logo_dark_url": null,
   "logo_url": null,
   "member_count": 14,
   "name": "Jägerzug Hörnerklang",
   "own_website": false,
   "own_workspace": false,
   "palette_roles": {},
   "palette_roles_in_app": false,
   "parent_unit": 3848,
   "path": "Jägerkorps › Jägerzug Hörnerklang",
   "primary_color": "",
   "primary_color_name": "",
   "primary_color_use": "",
   "roles": [
    {
     "contact_email": "",
     "department": 3851,
     "holders": [
      {
       "id": 11424,
       "membership": 38038,
       "name": "Hannes Ausgedachtler",
       "valid_from": "2020-03-01"
      }
     ],
     "id": 11495,
     "name": "Oberleutnant",
     "on_letterhead": false,
     "on_website": true,
     "permissions": [],
     "position": 1,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 3851,
     "holders": [
      {
       "id": 11425,
       "membership": 38039,
       "name": "Klara Probandt",
       "valid_from": "2022-11-01"
      }
     ],
     "id": 11496,
     "name": "Leutnant",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 2,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 3851,
     "holders": [
      {
       "id": 11426,
       "membership": 38040,
       "name": "Ludwig Simulanski",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 11497,
     "name": "Spieß",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 3,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 3851,
     "holders": [
      {
       "id": 11427,
       "membership": 38041,
       "name": "Dennis Annahmer",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 11498,
     "name": "Kassierer",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 4,
     "version": 1
    }
   ],
   "self_managed": false,
   "short_name": "",
   "sort_order": 3,
   "tax_independent": false,
   "unit_hidden_modules": [],
   "website": "",
   "website_image_custom": false,
   "website_image_url": null,
   "website_on_site": false
  },
  {
   "accent_color": "",
   "accent_color_name": "",
   "accent_color_use": "",
   "child_terms": {
    "Akk": "Die Gruppe",
    "Beim": "Bei der Gruppe",
    "Beim_anderen": "Bei der anderen Gruppe",
    "Dat": "Der Gruppe",
    "Deinem": "Deiner Gruppe",
    "Deinen": "Deine Gruppe",
    "Deines": "Deiner Gruppe",
    "Den_anderen": "Die andere Gruppe",
    "Der_andere": "Die andere Gruppe",
    "Diese": "Diese Gruppe",
    "Diesem": "Dieser Gruppe",
    "Diesen": "Diese Gruppe",
    "Dieses": "Dieser Gruppe",
    "Ein": "Eine Gruppe",
    "Ein_anderer": "Eine andere Gruppe",
    "Einem": "Einer Gruppe",
    "Einem_anderen": "Einer anderen Gruppe",
    "Einen": "Eine Gruppe",
    "Einen_anderen": "Eine andere Gruppe",
    "Eines": "Einer Gruppe",
    "Eines_anderen": "Einer anderen Gruppe",
    "Gen": "Der Gruppe",
    "Ihrem": "Ihrer Gruppe",
    "Ihren": "Ihre Gruppe",
    "Ihres": "Ihrer Gruppe",
    "Im": "In der Gruppe",
    "Kein": "Keine Gruppe",
    "Nom": "Die Gruppe",
    "Pl": "Gruppen",
    "Pl_dat": "Gruppen",
    "Sg": "Gruppe",
    "Sg_gen": "Gruppe",
    "Unser": "Unsere Gruppe",
    "Vom": "Von der Gruppe",
    "Zum": "Zur Gruppe",
    "adj": "e",
    "akk": "die Gruppe",
    "beim": "bei der Gruppe",
    "beim_anderen": "bei der anderen Gruppe",
    "dat": "der Gruppe",
    "deinem": "deiner Gruppe",
    "deinen": "deine Gruppe",
    "deines": "deiner Gruppe",
    "den_anderen": "die andere Gruppe",
    "der_andere": "die andere Gruppe",
    "diese": "diese Gruppe",
    "diesem": "dieser Gruppe",
    "diesen": "diese Gruppe",
    "dieses": "dieser Gruppe",
    "dv_Akk": "Den Dachverband",
    "dv_Beim": "Beim Dachverband",
    "dv_Beim_anderen": "Beim anderen Dachverband",
    "dv_Dat": "Dem Dachverband",
    "dv_Deinem": "Deinem Dachverband",
    "dv_Deinen": "Deinen Dachverband",
    "dv_Deines": "Deines Dachverbands",
    "dv_Den_anderen": "Den anderen Dachverband",
    "dv_Der_andere": "Der andere Dachverband",
    "dv_Diese": "Dieser Dachverband",
    "dv_Diesem": "Diesem Dachverband",
    "dv_Diesen": "Diesen Dachverband",
    "dv_Dieses": "Dieses Dachverbands",
    "dv_Ein": "Ein Dachverband",
    "dv_Ein_anderer": "Ein anderer Dachverband",
    "dv_Einem": "Einem Dachverband",
    "dv_Einem_anderen": "Einem anderen Dachverband",
    "dv_Einen": "Einen Dachverband",
    "dv_Einen_anderen": "Einen anderen Dachverband",
    "dv_Eines": "Eines Dachverbands",
    "dv_Eines_anderen": "Eines anderen Dachverbands",
    "dv_Gen": "Des Dachverbands",
    "dv_Ihrem": "Ihrem Dachverband",
    "dv_Ihren": "Ihren Dachverband",
    "dv_Ihres": "Ihres Dachverbands",
    "dv_Im": "Im Dachverband",
    "dv_Kein": "Kein Dachverband",
    "dv_Nom": "Der Dachverband",
    "dv_Sg": "Dachverband",
    "dv_Sg_gen": "Dachverbands",
    "dv_Unser": "Unser Dachverband",
    "dv_Vom": "Vom Dachverband",
    "dv_Zum": "Zum Dachverband",
    "dv_adj": "er",
    "dv_akk": "den Dachverband",
    "dv_beim": "beim Dachverband",
    "dv_beim_anderen": "beim anderen Dachverband",
    "dv_dat": "dem Dachverband",
    "dv_deinem": "deinem Dachverband",
    "dv_deinen": "deinen Dachverband",
    "dv_deines": "deines Dachverbands",
    "dv_den_anderen": "den anderen Dachverband",
    "dv_der_andere": "der andere Dachverband",
    "dv_diese": "dieser Dachverband",
    "dv_diesem": "diesem Dachverband",
    "dv_diesen": "diesen Dachverband",
    "dv_dieses": "dieses Dachverbands",
    "dv_ein": "ein Dachverband",
    "dv_ein_anderer": "ein anderer Dachverband",
    "dv_einem": "einem Dachverband",
    "dv_einem_anderen": "einem anderen Dachverband",
    "dv_einen": "einen Dachverband",
    "dv_einen_anderen": "einen anderen Dachverband",
    "dv_eines": "eines Dachverbands",
    "dv_eines_anderen": "eines anderen Dachverbands",
    "dv_gen": "des Dachverbands",
    "dv_gender": "m",
    "dv_has": "",
    "dv_ihrem": "ihrem Dachverband",
    "dv_ihren": "ihren Dachverband",
    "dv_ihres": "ihres Dachverbands",
    "dv_im": "im Dachverband",
    "dv_kein": "kein Dachverband",
    "dv_nom": "der Dachverband",
    "dv_sg": "Dachverband",
    "dv_sg_gen": "Dachverbands",
    "dv_unser": "unser Dachverband",
    "dv_vom": "vom Dachverband",
    "dv_zum": "zum Dachverband",
    "e_Akk": "Den Zug",
    "e_Beim": "Beim Zug",
    "e_Beim_anderen": "Beim anderen Zug",
    "e_Dat": "Dem Zug",
    "e_Deinem": "Deinem Zug",
    "e_Deinen": "Deinen Zug",
    "e_Deines": "Deines Zugs",
    "e_Den_anderen": "Den anderen Zug",
    "e_Der_andere": "Der andere Zug",
    "e_Diese": "Dieser Zug",
    "e_Diesem": "Diesem Zug",
    "e_Diesen": "Diesen Zug",
    "e_Dieses": "Dieses Zugs",
    "e_Ein": "Ein Zug",
    "e_Ein_anderer": "Ein anderer Zug",
    "e_Einem": "Einem Zug",
    "e_Einem_anderen": "Einem anderen Zug",
    "e_Einen": "Einen Zug",
    "e_Einen_anderen": "Einen anderen Zug",
    "e_Eines": "Eines Zugs",
    "e_Eines_anderen": "Eines anderen Zugs",
    "e_Gen": "Des Zugs",
    "e_Ihrem": "Ihrem Zug",
    "e_Ihren": "Ihren Zug",
    "e_Ihres": "Ihres Zugs",
    "e_Im": "Im Zug",
    "e_Kein": "Kein Zug",
    "e_Nom": "Der Zug",
    "e_Pl": "Züge",
    "e_Pl_dat": "Zügen",
    "e_Sg": "Zug",
    "e_Sg_gen": "Zugs",
    "e_Unser": "Unser Zug",
    "e_Vom": "Vom Zug",
    "e_Zum": "Zum Zug",
    "e_adj": "er",
    "e_akk": "den Zug",
    "e_beim": "beim Zug",
    "e_beim_anderen": "beim anderen Zug",
    "e_dat": "dem Zug",
    "e_deinem": "deinem Zug",
    "e_deinen": "deinen Zug",
    "e_deines": "deines Zugs",
    "e_den_anderen": "den anderen Zug",
    "e_der_andere": "der andere Zug",
    "e_diese": "dieser Zug",
    "e_diesem": "diesem Zug",
    "e_diesen": "diesen Zug",
    "e_dieses": "dieses Zugs",
    "e_ein": "ein Zug",
    "e_ein_anderer": "ein anderer Zug",
    "e_einem": "einem Zug",
    "e_einem_anderen": "einem anderen Zug",
    "e_einen": "einen Zug",
    "e_einen_anderen": "einen anderen Zug",
    "e_eines": "eines Zugs",
    "e_eines_anderen": "eines anderen Zugs",
    "e_gen": "des Zugs",
    "e_gender": "m",
    "e_ihrem": "ihrem Zug",
    "e_ihren": "ihren Zug",
    "e_ihres": "ihres Zugs",
    "e_im": "im Zug",
    "e_kein": "kein Zug",
    "e_nom": "der Zug",
    "e_pl": "Züge",
    "e_pl_dat": "Zügen",
    "e_sg": "Zug",
    "e_sg_gen": "Zugs",
    "e_unser": "unser Zug",
    "e_vom": "vom Zug",
    "e_zum": "zum Zug",
    "ein": "eine Gruppe",
    "ein_anderer": "eine andere Gruppe",
    "einem": "einer Gruppe",
    "einem_anderen": "einer anderen Gruppe",
    "einen": "eine Gruppe",
    "einen_anderen": "eine andere Gruppe",
    "eines": "einer Gruppe",
    "eines_anderen": "einer anderen Gruppe",
    "gen": "der Gruppe",
    "gender": "f",
    "ihrem": "ihrer Gruppe",
    "ihren": "ihre Gruppe",
    "ihres": "ihrer Gruppe",
    "im": "in der Gruppe",
    "kein": "keine Gruppe",
    "nom": "die Gruppe",
    "pl": "Gruppen",
    "pl_dat": "Gruppen",
    "sg": "Gruppe",
    "sg_gen": "Gruppe",
    "unser": "unsere Gruppe",
    "vom": "von der Gruppe",
    "zum": "zur Gruppe"
   },
   "date_precision": "",
   "department_label": "Gruppe",
   "department_label_en": "",
   "department_label_gender": "f",
   "department_label_genitive": "",
   "department_label_plural": "Gruppen",
   "department_label_plural_en": "",
   "depth": 1,
   "display_name": "Jägerzug Edelweiß",
   "effective_theme": {
    "accent": "#c8a13a",
    "gradients": [],
    "inherited_from": {
     "colors": "Schützenverein Musterstadt 1823 e.V.",
     "logo": null
    },
    "logo_dark_url": null,
    "logo_url": null,
    "on_accent": "#1d2421",
    "on_primary": "#ffffff",
    "palette": [
     {
      "color": "#14365d",
      "name": "",
      "on_color": "#ffffff",
      "use": ""
     },
     {
      "color": "#c8a13a",
      "name": "",
      "on_color": "#1d2421",
      "use": ""
     }
    ],
    "palette_roles": {},
    "palette_roles_in_app": false,
    "primary": "#14365d"
   },
   "extra_colors": [],
   "fee_exempt": false,
   "fiscal_start_day": 1,
   "fiscal_start_month": 1,
   "founding_year": 1890,
   "gradients": [],
   "id": 3852,
   "is_active": true,
   "is_remote": false,
   "label": "Zug",
   "label_en": "Platoon",
   "label_gender": "m",
   "label_plural": "Züge",
   "label_plural_en": "Platoons",
   "logo_dark_url": null,
   "logo_url": null,
   "member_count": 12,
   "name": "Jägerzug Edelweiß",
   "own_website": false,
   "own_workspace": false,
   "palette_roles": {},
   "palette_roles_in_app": false,
   "parent_unit": 3848,
   "path": "Jägerkorps › Jägerzug Edelweiß",
   "primary_color": "",
   "primary_color_name": "",
   "primary_color_use": "",
   "roles": [
    {
     "contact_email": "",
     "department": 3852,
     "holders": [
      {
       "id": 11428,
       "membership": 38052,
       "name": "Hannes Beispielhoff",
       "valid_from": "2022-12-01"
      }
     ],
     "id": 11499,
     "name": "Oberleutnant",
     "on_letterhead": false,
     "on_website": true,
     "permissions": [],
     "position": 1,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 3852,
     "holders": [
      {
       "id": 11429,
       "membership": 38053,
       "name": "Malte Platzhalter-Berg",
       "valid_from": "2024-03-01"
      }
     ],
     "id": 11500,
     "name": "Leutnant",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 2,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 3852,
     "holders": [
      {
       "id": 11430,
       "membership": 38054,
       "name": "Emil Simulanski",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 11501,
     "name": "Spieß",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 3,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 3852,
     "holders": [
      {
       "id": 11431,
       "membership": 38055,
       "name": "Luise Vorlagenberg",
       "valid_from": "2024-10-01"
      }
     ],
     "id": 11502,
     "name": "Kassierer",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 4,
     "version": 1
    }
   ],
   "self_managed": false,
   "short_name": "",
   "sort_order": 4,
   "tax_independent": false,
   "unit_hidden_modules": [],
   "website": "",
   "website_image_custom": false,
   "website_image_url": null,
   "website_on_site": false
  },
  {
   "accent_color": "",
   "accent_color_name": "",
   "accent_color_use": "",
   "child_terms": {
    "Akk": "Den Zug",
    "Beim": "Beim Zug",
    "Beim_anderen": "Beim anderen Zug",
    "Dat": "Dem Zug",
    "Deinem": "Deinem Zug",
    "Deinen": "Deinen Zug",
    "Deines": "Deines Zugs",
    "Den_anderen": "Den anderen Zug",
    "Der_andere": "Der andere Zug",
    "Diese": "Dieser Zug",
    "Diesem": "Diesem Zug",
    "Diesen": "Diesen Zug",
    "Dieses": "Dieses Zugs",
    "Ein": "Ein Zug",
    "Ein_anderer": "Ein anderer Zug",
    "Einem": "Einem Zug",
    "Einem_anderen": "Einem anderen Zug",
    "Einen": "Einen Zug",
    "Einen_anderen": "Einen anderen Zug",
    "Eines": "Eines Zugs",
    "Eines_anderen": "Eines anderen Zugs",
    "Gen": "Des Zugs",
    "Ihrem": "Ihrem Zug",
    "Ihren": "Ihren Zug",
    "Ihres": "Ihres Zugs",
    "Im": "Im Zug",
    "Kein": "Kein Zug",
    "Nom": "Der Zug",
    "Pl": "Züge",
    "Pl_dat": "Zügen",
    "Sg": "Zug",
    "Sg_gen": "Zugs",
    "Unser": "Unser Zug",
    "Vom": "Vom Zug",
    "Zum": "Zum Zug",
    "adj": "er",
    "akk": "den Zug",
    "beim": "beim Zug",
    "beim_anderen": "beim anderen Zug",
    "dat": "dem Zug",
    "deinem": "deinem Zug",
    "deinen": "deinen Zug",
    "deines": "deines Zugs",
    "den_anderen": "den anderen Zug",
    "der_andere": "der andere Zug",
    "diese": "dieser Zug",
    "diesem": "diesem Zug",
    "diesen": "diesen Zug",
    "dieses": "dieses Zugs",
    "dv_Akk": "Den Dachverband",
    "dv_Beim": "Beim Dachverband",
    "dv_Beim_anderen": "Beim anderen Dachverband",
    "dv_Dat": "Dem Dachverband",
    "dv_Deinem": "Deinem Dachverband",
    "dv_Deinen": "Deinen Dachverband",
    "dv_Deines": "Deines Dachverbands",
    "dv_Den_anderen": "Den anderen Dachverband",
    "dv_Der_andere": "Der andere Dachverband",
    "dv_Diese": "Dieser Dachverband",
    "dv_Diesem": "Diesem Dachverband",
    "dv_Diesen": "Diesen Dachverband",
    "dv_Dieses": "Dieses Dachverbands",
    "dv_Ein": "Ein Dachverband",
    "dv_Ein_anderer": "Ein anderer Dachverband",
    "dv_Einem": "Einem Dachverband",
    "dv_Einem_anderen": "Einem anderen Dachverband",
    "dv_Einen": "Einen Dachverband",
    "dv_Einen_anderen": "Einen anderen Dachverband",
    "dv_Eines": "Eines Dachverbands",
    "dv_Eines_anderen": "Eines anderen Dachverbands",
    "dv_Gen": "Des Dachverbands",
    "dv_Ihrem": "Ihrem Dachverband",
    "dv_Ihren": "Ihren Dachverband",
    "dv_Ihres": "Ihres Dachverbands",
    "dv_Im": "Im Dachverband",
    "dv_Kein": "Kein Dachverband",
    "dv_Nom": "Der Dachverband",
    "dv_Sg": "Dachverband",
    "dv_Sg_gen": "Dachverbands",
    "dv_Unser": "Unser Dachverband",
    "dv_Vom": "Vom Dachverband",
    "dv_Zum": "Zum Dachverband",
    "dv_adj": "er",
    "dv_akk": "den Dachverband",
    "dv_beim": "beim Dachverband",
    "dv_beim_anderen": "beim anderen Dachverband",
    "dv_dat": "dem Dachverband",
    "dv_deinem": "deinem Dachverband",
    "dv_deinen": "deinen Dachverband",
    "dv_deines": "deines Dachverbands",
    "dv_den_anderen": "den anderen Dachverband",
    "dv_der_andere": "der andere Dachverband",
    "dv_diese": "dieser Dachverband",
    "dv_diesem": "diesem Dachverband",
    "dv_diesen": "diesen Dachverband",
    "dv_dieses": "dieses Dachverbands",
    "dv_ein": "ein Dachverband",
    "dv_ein_anderer": "ein anderer Dachverband",
    "dv_einem": "einem Dachverband",
    "dv_einem_anderen": "einem anderen Dachverband",
    "dv_einen": "einen Dachverband",
    "dv_einen_anderen": "einen anderen Dachverband",
    "dv_eines": "eines Dachverbands",
    "dv_eines_anderen": "eines anderen Dachverbands",
    "dv_gen": "des Dachverbands",
    "dv_gender": "m",
    "dv_has": "",
    "dv_ihrem": "ihrem Dachverband",
    "dv_ihren": "ihren Dachverband",
    "dv_ihres": "ihres Dachverbands",
    "dv_im": "im Dachverband",
    "dv_kein": "kein Dachverband",
    "dv_nom": "der Dachverband",
    "dv_sg": "Dachverband",
    "dv_sg_gen": "Dachverbands",
    "dv_unser": "unser Dachverband",
    "dv_vom": "vom Dachverband",
    "dv_zum": "zum Dachverband",
    "e_Akk": "Das Korps",
    "e_Beim": "Beim Korps",
    "e_Beim_anderen": "Beim anderen Korps",
    "e_Dat": "Dem Korps",
    "e_Deinem": "Deinem Korps",
    "e_Deinen": "Dein Korps",
    "e_Deines": "Deines des Korps",
    "e_Den_anderen": "Das andere Korps",
    "e_Der_andere": "Das andere Korps",
    "e_Diese": "Dieses Korps",
    "e_Diesem": "Diesem Korps",
    "e_Diesen": "Dieses Korps",
    "e_Dieses": "Dieses des Korps",
    "e_Ein": "Ein Korps",
    "e_Ein_anderer": "Ein anderes Korps",
    "e_Einem": "Einem Korps",
    "e_Einem_anderen": "Einem anderen Korps",
    "e_Einen": "Ein Korps",
    "e_Einen_anderen": "Ein anderes Korps",
    "e_Eines": "Eines des Korps",
    "e_Eines_anderen": "Eines anderen des Korps",
    "e_Gen": "Des des Korps",
    "e_Ihrem": "Ihrem Korps",
    "e_Ihren": "Ihr Korps",
    "e_Ihres": "Ihres des Korps",
    "e_Im": "Im Korps",
    "e_Kein": "Kein Korps",
    "e_Nom": "Das Korps",
    "e_Pl": "Korps",
    "e_Pl_dat": "Korps",
    "e_Sg": "Korps",
    "e_Sg_gen": "Des Korps",
    "e_Unser": "Unser Korps",
    "e_Vom": "Vom Korps",
    "e_Zum": "Zum Korps",
    "e_adj": "es",
    "e_akk": "das Korps",
    "e_beim": "beim Korps",
    "e_beim_anderen": "beim anderen Korps",
    "e_dat": "dem Korps",
    "e_deinem": "deinem Korps",
    "e_deinen": "dein Korps",
    "e_deines": "deines des Korps",
    "e_den_anderen": "das andere Korps",
    "e_der_andere": "das andere Korps",
    "e_diese": "dieses Korps",
    "e_diesem": "diesem Korps",
    "e_diesen": "dieses Korps",
    "e_dieses": "dieses des Korps",
    "e_ein": "ein Korps",
    "e_ein_anderer": "ein anderes Korps",
    "e_einem": "einem Korps",
    "e_einem_anderen": "einem anderen Korps",
    "e_einen": "ein Korps",
    "e_einen_anderen": "ein anderes Korps",
    "e_eines": "eines des Korps",
    "e_eines_anderen": "eines anderen des Korps",
    "e_gen": "des des Korps",
    "e_gender": "n",
    "e_ihrem": "ihrem Korps",
    "e_ihren": "ihr Korps",
    "e_ihres": "ihres des Korps",
    "e_im": "im Korps",
    "e_kein": "kein Korps",
    "e_nom": "das Korps",
    "e_pl": "Korps",
    "e_pl_dat": "Korps",
    "e_sg": "Korps",
    "e_sg_gen": "des Korps",
    "e_unser": "unser Korps",
    "e_vom": "vom Korps",
    "e_zum": "zum Korps",
    "ein": "ein Zug",
    "ein_anderer": "ein anderer Zug",
    "einem": "einem Zug",
    "einem_anderen": "einem anderen Zug",
    "einen": "einen Zug",
    "einen_anderen": "einen anderen Zug",
    "eines": "eines Zugs",
    "eines_anderen": "eines anderen Zugs",
    "gen": "des Zugs",
    "gender": "m",
    "ihrem": "ihrem Zug",
    "ihren": "ihren Zug",
    "ihres": "ihres Zugs",
    "im": "im Zug",
    "kein": "kein Zug",
    "nom": "der Zug",
    "pl": "Züge",
    "pl_dat": "Zügen",
    "sg": "Zug",
    "sg_gen": "Zugs",
    "unser": "unser Zug",
    "vom": "vom Zug",
    "zum": "zum Zug"
   },
   "date_precision": "",
   "department_label": "Zug",
   "department_label_en": "Platoon",
   "department_label_gender": "m",
   "department_label_genitive": "",
   "department_label_plural": "Züge",
   "department_label_plural_en": "Platoons",
   "depth": 0,
   "display_name": "Lust",
   "effective_theme": {
    "accent": "#c8a13a",
    "gradients": [],
    "inherited_from": {
     "colors": "Schützenverein Musterstadt 1823 e.V.",
     "logo": null
    },
    "logo_dark_url": null,
    "logo_url": null,
    "on_accent": "#1d2421",
    "on_primary": "#ffffff",
    "palette": [
     {
      "color": "#14365d",
      "name": "",
      "on_color": "#ffffff",
      "use": ""
     },
     {
      "color": "#c8a13a",
      "name": "",
      "on_color": "#1d2421",
      "use": ""
     }
    ],
    "palette_roles": {},
    "palette_roles_in_app": false,
    "primary": "#14365d"
   },
   "extra_colors": [],
   "fee_exempt": false,
   "fiscal_start_day": 1,
   "fiscal_start_month": 1,
   "founding_year": 1902,
   "gradients": [],
   "id": 3853,
   "is_active": true,
   "is_remote": false,
   "label": "Korps",
   "label_en": "Corps",
   "label_gender": "n",
   "label_plural": "Korps",
   "label_plural_en": "Corps",
   "logo_dark_url": null,
   "logo_url": null,
   "member_count": 0,
   "name": "Schützenlust",
   "own_website": false,
   "own_workspace": false,
   "palette_roles": {},
   "palette_roles_in_app": false,
   "parent_unit": null,
   "path": "Schützenlust",
   "primary_color": "",
   "primary_color_name": "",
   "primary_color_use": "",
   "roles": [
    {
     "contact_email": "",
     "department": 3853,
     "holders": [
      {
       "id": 11432,
       "membership": 38064,
       "name": "Albert Modellhaus",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 11503,
     "name": "Major",
     "on_letterhead": false,
     "on_website": true,
     "permissions": [
      "billing.view",
      "circulars.edit",
      "circulars.view",
      "docs.edit",
      "docs.view",
      "entries.edit",
      "entries.view",
      "events.edit",
      "events.view",
      "export.lists",
      "members.edit",
      "members.view"
     ],
     "position": 1,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 3853,
     "holders": [
      {
       "id": 11433,
       "membership": 38065,
       "name": "Gregor Modellhaus",
       "valid_from": "2022-09-01"
      }
     ],
     "id": 11504,
     "name": "Adjutant",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [
      "entries.edit",
      "entries.view",
      "events.edit",
      "events.view",
      "members.view"
     ],
     "position": 2,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 3853,
     "holders": [
      {
       "id": 11434,
       "membership": 38066,
       "name": "Frieda Beispielhoff",
       "valid_from": "2022-12-01"
      }
     ],
     "id": 11505,
     "name": "Fahnenträger",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 3,
     "version": 1
    }
   ],
   "self_managed": true,
   "short_name": "Lust",
   "sort_order": 3,
   "tax_independent": false,
   "unit_hidden_modules": [],
   "website": "",
   "website_image_custom": false,
   "website_image_url": null,
   "website_on_site": false
  },
  {
   "accent_color": "",
   "accent_color_name": "",
   "accent_color_use": "",
   "child_terms": {
    "Akk": "Die Gruppe",
    "Beim": "Bei der Gruppe",
    "Beim_anderen": "Bei der anderen Gruppe",
    "Dat": "Der Gruppe",
    "Deinem": "Deiner Gruppe",
    "Deinen": "Deine Gruppe",
    "Deines": "Deiner Gruppe",
    "Den_anderen": "Die andere Gruppe",
    "Der_andere": "Die andere Gruppe",
    "Diese": "Diese Gruppe",
    "Diesem": "Dieser Gruppe",
    "Diesen": "Diese Gruppe",
    "Dieses": "Dieser Gruppe",
    "Ein": "Eine Gruppe",
    "Ein_anderer": "Eine andere Gruppe",
    "Einem": "Einer Gruppe",
    "Einem_anderen": "Einer anderen Gruppe",
    "Einen": "Eine Gruppe",
    "Einen_anderen": "Eine andere Gruppe",
    "Eines": "Einer Gruppe",
    "Eines_anderen": "Einer anderen Gruppe",
    "Gen": "Der Gruppe",
    "Ihrem": "Ihrer Gruppe",
    "Ihren": "Ihre Gruppe",
    "Ihres": "Ihrer Gruppe",
    "Im": "In der Gruppe",
    "Kein": "Keine Gruppe",
    "Nom": "Die Gruppe",
    "Pl": "Gruppen",
    "Pl_dat": "Gruppen",
    "Sg": "Gruppe",
    "Sg_gen": "Gruppe",
    "Unser": "Unsere Gruppe",
    "Vom": "Von der Gruppe",
    "Zum": "Zur Gruppe",
    "adj": "e",
    "akk": "die Gruppe",
    "beim": "bei der Gruppe",
    "beim_anderen": "bei der anderen Gruppe",
    "dat": "der Gruppe",
    "deinem": "deiner Gruppe",
    "deinen": "deine Gruppe",
    "deines": "deiner Gruppe",
    "den_anderen": "die andere Gruppe",
    "der_andere": "die andere Gruppe",
    "diese": "diese Gruppe",
    "diesem": "dieser Gruppe",
    "diesen": "diese Gruppe",
    "dieses": "dieser Gruppe",
    "dv_Akk": "Den Dachverband",
    "dv_Beim": "Beim Dachverband",
    "dv_Beim_anderen": "Beim anderen Dachverband",
    "dv_Dat": "Dem Dachverband",
    "dv_Deinem": "Deinem Dachverband",
    "dv_Deinen": "Deinen Dachverband",
    "dv_Deines": "Deines Dachverbands",
    "dv_Den_anderen": "Den anderen Dachverband",
    "dv_Der_andere": "Der andere Dachverband",
    "dv_Diese": "Dieser Dachverband",
    "dv_Diesem": "Diesem Dachverband",
    "dv_Diesen": "Diesen Dachverband",
    "dv_Dieses": "Dieses Dachverbands",
    "dv_Ein": "Ein Dachverband",
    "dv_Ein_anderer": "Ein anderer Dachverband",
    "dv_Einem": "Einem Dachverband",
    "dv_Einem_anderen": "Einem anderen Dachverband",
    "dv_Einen": "Einen Dachverband",
    "dv_Einen_anderen": "Einen anderen Dachverband",
    "dv_Eines": "Eines Dachverbands",
    "dv_Eines_anderen": "Eines anderen Dachverbands",
    "dv_Gen": "Des Dachverbands",
    "dv_Ihrem": "Ihrem Dachverband",
    "dv_Ihren": "Ihren Dachverband",
    "dv_Ihres": "Ihres Dachverbands",
    "dv_Im": "Im Dachverband",
    "dv_Kein": "Kein Dachverband",
    "dv_Nom": "Der Dachverband",
    "dv_Sg": "Dachverband",
    "dv_Sg_gen": "Dachverbands",
    "dv_Unser": "Unser Dachverband",
    "dv_Vom": "Vom Dachverband",
    "dv_Zum": "Zum Dachverband",
    "dv_adj": "er",
    "dv_akk": "den Dachverband",
    "dv_beim": "beim Dachverband",
    "dv_beim_anderen": "beim anderen Dachverband",
    "dv_dat": "dem Dachverband",
    "dv_deinem": "deinem Dachverband",
    "dv_deinen": "deinen Dachverband",
    "dv_deines": "deines Dachverbands",
    "dv_den_anderen": "den anderen Dachverband",
    "dv_der_andere": "der andere Dachverband",
    "dv_diese": "dieser Dachverband",
    "dv_diesem": "diesem Dachverband",
    "dv_diesen": "diesen Dachverband",
    "dv_dieses": "dieses Dachverbands",
    "dv_ein": "ein Dachverband",
    "dv_ein_anderer": "ein anderer Dachverband",
    "dv_einem": "einem Dachverband",
    "dv_einem_anderen": "einem anderen Dachverband",
    "dv_einen": "einen Dachverband",
    "dv_einen_anderen": "einen anderen Dachverband",
    "dv_eines": "eines Dachverbands",
    "dv_eines_anderen": "eines anderen Dachverbands",
    "dv_gen": "des Dachverbands",
    "dv_gender": "m",
    "dv_has": "",
    "dv_ihrem": "ihrem Dachverband",
    "dv_ihren": "ihren Dachverband",
    "dv_ihres": "ihres Dachverbands",
    "dv_im": "im Dachverband",
    "dv_kein": "kein Dachverband",
    "dv_nom": "der Dachverband",
    "dv_sg": "Dachverband",
    "dv_sg_gen": "Dachverbands",
    "dv_unser": "unser Dachverband",
    "dv_vom": "vom Dachverband",
    "dv_zum": "zum Dachverband",
    "e_Akk": "Den Zug",
    "e_Beim": "Beim Zug",
    "e_Beim_anderen": "Beim anderen Zug",
    "e_Dat": "Dem Zug",
    "e_Deinem": "Deinem Zug",
    "e_Deinen": "Deinen Zug",
    "e_Deines": "Deines Zugs",
    "e_Den_anderen": "Den anderen Zug",
    "e_Der_andere": "Der andere Zug",
    "e_Diese": "Dieser Zug",
    "e_Diesem": "Diesem Zug",
    "e_Diesen": "Diesen Zug",
    "e_Dieses": "Dieses Zugs",
    "e_Ein": "Ein Zug",
    "e_Ein_anderer": "Ein anderer Zug",
    "e_Einem": "Einem Zug",
    "e_Einem_anderen": "Einem anderen Zug",
    "e_Einen": "Einen Zug",
    "e_Einen_anderen": "Einen anderen Zug",
    "e_Eines": "Eines Zugs",
    "e_Eines_anderen": "Eines anderen Zugs",
    "e_Gen": "Des Zugs",
    "e_Ihrem": "Ihrem Zug",
    "e_Ihren": "Ihren Zug",
    "e_Ihres": "Ihres Zugs",
    "e_Im": "Im Zug",
    "e_Kein": "Kein Zug",
    "e_Nom": "Der Zug",
    "e_Pl": "Züge",
    "e_Pl_dat": "Zügen",
    "e_Sg": "Zug",
    "e_Sg_gen": "Zugs",
    "e_Unser": "Unser Zug",
    "e_Vom": "Vom Zug",
    "e_Zum": "Zum Zug",
    "e_adj": "er",
    "e_akk": "den Zug",
    "e_beim": "beim Zug",
    "e_beim_anderen": "beim anderen Zug",
    "e_dat": "dem Zug",
    "e_deinem": "deinem Zug",
    "e_deinen": "deinen Zug",
    "e_deines": "deines Zugs",
    "e_den_anderen": "den anderen Zug",
    "e_der_andere": "der andere Zug",
    "e_diese": "dieser Zug",
    "e_diesem": "diesem Zug",
    "e_diesen": "diesen Zug",
    "e_dieses": "dieses Zugs",
    "e_ein": "ein Zug",
    "e_ein_anderer": "ein anderer Zug",
    "e_einem": "einem Zug",
    "e_einem_anderen": "einem anderen Zug",
    "e_einen": "einen Zug",
    "e_einen_anderen": "einen anderen Zug",
    "e_eines": "eines Zugs",
    "e_eines_anderen": "eines anderen Zugs",
    "e_gen": "des Zugs",
    "e_gender": "m",
    "e_ihrem": "ihrem Zug",
    "e_ihren": "ihren Zug",
    "e_ihres": "ihres Zugs",
    "e_im": "im Zug",
    "e_kein": "kein Zug",
    "e_nom": "der Zug",
    "e_pl": "Züge",
    "e_pl_dat": "Zügen",
    "e_sg": "Zug",
    "e_sg_gen": "Zugs",
    "e_unser": "unser Zug",
    "e_vom": "vom Zug",
    "e_zum": "zum Zug",
    "ein": "eine Gruppe",
    "ein_anderer": "eine andere Gruppe",
    "einem": "einer Gruppe",
    "einem_anderen": "einer anderen Gruppe",
    "einen": "eine Gruppe",
    "einen_anderen": "eine andere Gruppe",
    "eines": "einer Gruppe",
    "eines_anderen": "einer anderen Gruppe",
    "gen": "der Gruppe",
    "gender": "f",
    "ihrem": "ihrer Gruppe",
    "ihren": "ihre Gruppe",
    "ihres": "ihrer Gruppe",
    "im": "in der Gruppe",
    "kein": "keine Gruppe",
    "nom": "die Gruppe",
    "pl": "Gruppen",
    "pl_dat": "Gruppen",
    "sg": "Gruppe",
    "sg_gen": "Gruppe",
    "unser": "unsere Gruppe",
    "vom": "von der Gruppe",
    "zum": "zur Gruppe"
   },
   "date_precision": "",
   "department_label": "Gruppe",
   "department_label_en": "",
   "department_label_gender": "f",
   "department_label_genitive": "",
   "department_label_plural": "Gruppen",
   "department_label_plural_en": "",
   "depth": 1,
   "display_name": "Zug Fröhliche Runde",
   "effective_theme": {
    "accent": "#c8a13a",
    "gradients": [],
    "inherited_from": {
     "colors": "Schützenverein Musterstadt 1823 e.V.",
     "logo": null
    },
    "logo_dark_url": null,
    "logo_url": null,
    "on_accent": "#1d2421",
    "on_primary": "#ffffff",
    "palette": [
     {
      "color": "#14365d",
      "name": "",
      "on_color": "#ffffff",
      "use": ""
     },
     {
      "color": "#c8a13a",
      "name": "",
      "on_color": "#1d2421",
      "use": ""
     }
    ],
    "palette_roles": {},
    "palette_roles_in_app": false,
    "primary": "#14365d"
   },
   "extra_colors": [],
   "fee_exempt": false,
   "fiscal_start_day": 1,
   "fiscal_start_month": 1,
   "founding_year": 1912,
   "gradients": [],
   "id": 3854,
   "is_active": true,
   "is_remote": false,
   "label": "Zug",
   "label_en": "Platoon",
   "label_gender": "m",
   "label_plural": "Züge",
   "label_plural_en": "Platoons",
   "logo_dark_url": null,
   "logo_url": null,
   "member_count": 9,
   "name": "Zug Fröhliche Runde",
   "own_website": false,
   "own_workspace": false,
   "palette_roles": {},
   "palette_roles_in_app": false,
   "parent_unit": 3853,
   "path": "Schützenlust › Zug Fröhliche Runde",
   "primary_color": "",
   "primary_color_name": "",
   "primary_color_use": "",
   "roles": [
    {
     "contact_email": "",
     "department": 3854,
     "holders": [
      {
       "id": 11435,
       "membership": 38067,
       "name": "Ludwig Schablonenkamp",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 11506,
     "name": "Oberleutnant",
     "on_letterhead": false,
     "on_website": true,
     "permissions": [],
     "position": 1,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 3854,
     "holders": [
      {
       "id": 11436,
       "membership": 38068,
       "name": "Felix Exemplarius",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 11507,
     "name": "Leutnant",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 2,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 3854,
     "holders": [
      {
       "id": 11437,
       "membership": 38069,
       "name": "Paula Ausgedachtler",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 11508,
     "name": "Spieß",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 3,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 3854,
     "holders": [
      {
       "id": 11438,
       "membership": 38070,
       "name": "Greta Musterfeld",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 11509,
     "name": "Kassierer",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 4,
     "version": 1
    }
   ],
   "self_managed": false,
   "short_name": "",
   "sort_order": 1,
   "tax_independent": false,
   "unit_hidden_modules": [],
   "website": "",
   "website_image_custom": false,
   "website_image_url": null,
   "website_on_site": false
  },
  {
   "accent_color": "",
   "accent_color_name": "",
   "accent_color_use": "",
   "child_terms": {
    "Akk": "Die Gruppe",
    "Beim": "Bei der Gruppe",
    "Beim_anderen": "Bei der anderen Gruppe",
    "Dat": "Der Gruppe",
    "Deinem": "Deiner Gruppe",
    "Deinen": "Deine Gruppe",
    "Deines": "Deiner Gruppe",
    "Den_anderen": "Die andere Gruppe",
    "Der_andere": "Die andere Gruppe",
    "Diese": "Diese Gruppe",
    "Diesem": "Dieser Gruppe",
    "Diesen": "Diese Gruppe",
    "Dieses": "Dieser Gruppe",
    "Ein": "Eine Gruppe",
    "Ein_anderer": "Eine andere Gruppe",
    "Einem": "Einer Gruppe",
    "Einem_anderen": "Einer anderen Gruppe",
    "Einen": "Eine Gruppe",
    "Einen_anderen": "Eine andere Gruppe",
    "Eines": "Einer Gruppe",
    "Eines_anderen": "Einer anderen Gruppe",
    "Gen": "Der Gruppe",
    "Ihrem": "Ihrer Gruppe",
    "Ihren": "Ihre Gruppe",
    "Ihres": "Ihrer Gruppe",
    "Im": "In der Gruppe",
    "Kein": "Keine Gruppe",
    "Nom": "Die Gruppe",
    "Pl": "Gruppen",
    "Pl_dat": "Gruppen",
    "Sg": "Gruppe",
    "Sg_gen": "Gruppe",
    "Unser": "Unsere Gruppe",
    "Vom": "Von der Gruppe",
    "Zum": "Zur Gruppe",
    "adj": "e",
    "akk": "die Gruppe",
    "beim": "bei der Gruppe",
    "beim_anderen": "bei der anderen Gruppe",
    "dat": "der Gruppe",
    "deinem": "deiner Gruppe",
    "deinen": "deine Gruppe",
    "deines": "deiner Gruppe",
    "den_anderen": "die andere Gruppe",
    "der_andere": "die andere Gruppe",
    "diese": "diese Gruppe",
    "diesem": "dieser Gruppe",
    "diesen": "diese Gruppe",
    "dieses": "dieser Gruppe",
    "dv_Akk": "Den Dachverband",
    "dv_Beim": "Beim Dachverband",
    "dv_Beim_anderen": "Beim anderen Dachverband",
    "dv_Dat": "Dem Dachverband",
    "dv_Deinem": "Deinem Dachverband",
    "dv_Deinen": "Deinen Dachverband",
    "dv_Deines": "Deines Dachverbands",
    "dv_Den_anderen": "Den anderen Dachverband",
    "dv_Der_andere": "Der andere Dachverband",
    "dv_Diese": "Dieser Dachverband",
    "dv_Diesem": "Diesem Dachverband",
    "dv_Diesen": "Diesen Dachverband",
    "dv_Dieses": "Dieses Dachverbands",
    "dv_Ein": "Ein Dachverband",
    "dv_Ein_anderer": "Ein anderer Dachverband",
    "dv_Einem": "Einem Dachverband",
    "dv_Einem_anderen": "Einem anderen Dachverband",
    "dv_Einen": "Einen Dachverband",
    "dv_Einen_anderen": "Einen anderen Dachverband",
    "dv_Eines": "Eines Dachverbands",
    "dv_Eines_anderen": "Eines anderen Dachverbands",
    "dv_Gen": "Des Dachverbands",
    "dv_Ihrem": "Ihrem Dachverband",
    "dv_Ihren": "Ihren Dachverband",
    "dv_Ihres": "Ihres Dachverbands",
    "dv_Im": "Im Dachverband",
    "dv_Kein": "Kein Dachverband",
    "dv_Nom": "Der Dachverband",
    "dv_Sg": "Dachverband",
    "dv_Sg_gen": "Dachverbands",
    "dv_Unser": "Unser Dachverband",
    "dv_Vom": "Vom Dachverband",
    "dv_Zum": "Zum Dachverband",
    "dv_adj": "er",
    "dv_akk": "den Dachverband",
    "dv_beim": "beim Dachverband",
    "dv_beim_anderen": "beim anderen Dachverband",
    "dv_dat": "dem Dachverband",
    "dv_deinem": "deinem Dachverband",
    "dv_deinen": "deinen Dachverband",
    "dv_deines": "deines Dachverbands",
    "dv_den_anderen": "den anderen Dachverband",
    "dv_der_andere": "der andere Dachverband",
    "dv_diese": "dieser Dachverband",
    "dv_diesem": "diesem Dachverband",
    "dv_diesen": "diesen Dachverband",
    "dv_dieses": "dieses Dachverbands",
    "dv_ein": "ein Dachverband",
    "dv_ein_anderer": "ein anderer Dachverband",
    "dv_einem": "einem Dachverband",
    "dv_einem_anderen": "einem anderen Dachverband",
    "dv_einen": "einen Dachverband",
    "dv_einen_anderen": "einen anderen Dachverband",
    "dv_eines": "eines Dachverbands",
    "dv_eines_anderen": "eines anderen Dachverbands",
    "dv_gen": "des Dachverbands",
    "dv_gender": "m",
    "dv_has": "",
    "dv_ihrem": "ihrem Dachverband",
    "dv_ihren": "ihren Dachverband",
    "dv_ihres": "ihres Dachverbands",
    "dv_im": "im Dachverband",
    "dv_kein": "kein Dachverband",
    "dv_nom": "der Dachverband",
    "dv_sg": "Dachverband",
    "dv_sg_gen": "Dachverbands",
    "dv_unser": "unser Dachverband",
    "dv_vom": "vom Dachverband",
    "dv_zum": "zum Dachverband",
    "e_Akk": "Den Zug",
    "e_Beim": "Beim Zug",
    "e_Beim_anderen": "Beim anderen Zug",
    "e_Dat": "Dem Zug",
    "e_Deinem": "Deinem Zug",
    "e_Deinen": "Deinen Zug",
    "e_Deines": "Deines Zugs",
    "e_Den_anderen": "Den anderen Zug",
    "e_Der_andere": "Der andere Zug",
    "e_Diese": "Dieser Zug",
    "e_Diesem": "Diesem Zug",
    "e_Diesen": "Diesen Zug",
    "e_Dieses": "Dieses Zugs",
    "e_Ein": "Ein Zug",
    "e_Ein_anderer": "Ein anderer Zug",
    "e_Einem": "Einem Zug",
    "e_Einem_anderen": "Einem anderen Zug",
    "e_Einen": "Einen Zug",
    "e_Einen_anderen": "Einen anderen Zug",
    "e_Eines": "Eines Zugs",
    "e_Eines_anderen": "Eines anderen Zugs",
    "e_Gen": "Des Zugs",
    "e_Ihrem": "Ihrem Zug",
    "e_Ihren": "Ihren Zug",
    "e_Ihres": "Ihres Zugs",
    "e_Im": "Im Zug",
    "e_Kein": "Kein Zug",
    "e_Nom": "Der Zug",
    "e_Pl": "Züge",
    "e_Pl_dat": "Zügen",
    "e_Sg": "Zug",
    "e_Sg_gen": "Zugs",
    "e_Unser": "Unser Zug",
    "e_Vom": "Vom Zug",
    "e_Zum": "Zum Zug",
    "e_adj": "er",
    "e_akk": "den Zug",
    "e_beim": "beim Zug",
    "e_beim_anderen": "beim anderen Zug",
    "e_dat": "dem Zug",
    "e_deinem": "deinem Zug",
    "e_deinen": "deinen Zug",
    "e_deines": "deines Zugs",
    "e_den_anderen": "den anderen Zug",
    "e_der_andere": "der andere Zug",
    "e_diese": "dieser Zug",
    "e_diesem": "diesem Zug",
    "e_diesen": "diesen Zug",
    "e_dieses": "dieses Zugs",
    "e_ein": "ein Zug",
    "e_ein_anderer": "ein anderer Zug",
    "e_einem": "einem Zug",
    "e_einem_anderen": "einem anderen Zug",
    "e_einen": "einen Zug",
    "e_einen_anderen": "einen anderen Zug",
    "e_eines": "eines Zugs",
    "e_eines_anderen": "eines anderen Zugs",
    "e_gen": "des Zugs",
    "e_gender": "m",
    "e_ihrem": "ihrem Zug",
    "e_ihren": "ihren Zug",
    "e_ihres": "ihres Zugs",
    "e_im": "im Zug",
    "e_kein": "kein Zug",
    "e_nom": "der Zug",
    "e_pl": "Züge",
    "e_pl_dat": "Zügen",
    "e_sg": "Zug",
    "e_sg_gen": "Zugs",
    "e_unser": "unser Zug",
    "e_vom": "vom Zug",
    "e_zum": "zum Zug",
    "ein": "eine Gruppe",
    "ein_anderer": "eine andere Gruppe",
    "einem": "einer Gruppe",
    "einem_anderen": "einer anderen Gruppe",
    "einen": "eine Gruppe",
    "einen_anderen": "eine andere Gruppe",
    "eines": "einer Gruppe",
    "eines_anderen": "einer anderen Gruppe",
    "gen": "der Gruppe",
    "gender": "f",
    "ihrem": "ihrer Gruppe",
    "ihren": "ihre Gruppe",
    "ihres": "ihrer Gruppe",
    "im": "in der Gruppe",
    "kein": "keine Gruppe",
    "nom": "die Gruppe",
    "pl": "Gruppen",
    "pl_dat": "Gruppen",
    "sg": "Gruppe",
    "sg_gen": "Gruppe",
    "unser": "unsere Gruppe",
    "vom": "von der Gruppe",
    "zum": "zur Gruppe"
   },
   "date_precision": "",
   "department_label": "Gruppe",
   "department_label_en": "",
   "department_label_gender": "f",
   "department_label_genitive": "",
   "department_label_plural": "Gruppen",
   "department_label_plural_en": "",
   "depth": 1,
   "display_name": "Zug Gut Schuss",
   "effective_theme": {
    "accent": "#c8a13a",
    "gradients": [],
    "inherited_from": {
     "colors": "Schützenverein Musterstadt 1823 e.V.",
     "logo": null
    },
    "logo_dark_url": null,
    "logo_url": null,
    "on_accent": "#1d2421",
    "on_primary": "#ffffff",
    "palette": [
     {
      "color": "#14365d",
      "name": "",
      "on_color": "#ffffff",
      "use": ""
     },
     {
      "color": "#c8a13a",
      "name": "",
      "on_color": "#1d2421",
      "use": ""
     }
    ],
    "palette_roles": {},
    "palette_roles_in_app": false,
    "primary": "#14365d"
   },
   "extra_colors": [],
   "fee_exempt": false,
   "fiscal_start_day": 1,
   "fiscal_start_month": 1,
   "founding_year": 1922,
   "gradients": [],
   "id": 3855,
   "is_active": true,
   "is_remote": false,
   "label": "Zug",
   "label_en": "Platoon",
   "label_gender": "m",
   "label_plural": "Züge",
   "label_plural_en": "Platoons",
   "logo_dark_url": null,
   "logo_url": null,
   "member_count": 12,
   "name": "Zug Gut Schuss",
   "own_website": false,
   "own_workspace": false,
   "palette_roles": {},
   "palette_roles_in_app": false,
   "parent_unit": 3853,
   "path": "Schützenlust › Zug Gut Schuss",
   "primary_color": "",
   "primary_color_name": "",
   "primary_color_use": "",
   "roles": [
    {
     "contact_email": "",
     "department": 3855,
     "holders": [
      {
       "id": 11439,
       "membership": 38073,
       "name": "Klara Simulanski",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 11510,
     "name": "Oberleutnant",
     "on_letterhead": false,
     "on_website": true,
     "permissions": [],
     "position": 1,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 3855,
     "holders": [
      {
       "id": 11440,
       "membership": 38074,
       "name": "Ingo Modellhaus",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 11511,
     "name": "Leutnant",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 2,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 3855,
     "holders": [
      {
       "id": 11441,
       "membership": 38075,
       "name": "Ida Probandt",
       "valid_from": "2018-03-01"
      }
     ],
     "id": 11512,
     "name": "Spieß",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 3,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 3855,
     "holders": [
      {
       "id": 11442,
       "membership": 38076,
       "name": "Hannes Annahmer",
       "valid_from": "2021-05-01"
      }
     ],
     "id": 11513,
     "name": "Kassierer",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 4,
     "version": 1
    }
   ],
   "self_managed": false,
   "short_name": "",
   "sort_order": 2,
   "tax_independent": false,
   "unit_hidden_modules": [],
   "website": "",
   "website_image_custom": false,
   "website_image_url": null,
   "website_on_site": false
  },
  {
   "accent_color": "",
   "accent_color_name": "",
   "accent_color_use": "",
   "child_terms": {
    "Akk": "Den Zug",
    "Beim": "Beim Zug",
    "Beim_anderen": "Beim anderen Zug",
    "Dat": "Dem Zug",
    "Deinem": "Deinem Zug",
    "Deinen": "Deinen Zug",
    "Deines": "Deines Zugs",
    "Den_anderen": "Den anderen Zug",
    "Der_andere": "Der andere Zug",
    "Diese": "Dieser Zug",
    "Diesem": "Diesem Zug",
    "Diesen": "Diesen Zug",
    "Dieses": "Dieses Zugs",
    "Ein": "Ein Zug",
    "Ein_anderer": "Ein anderer Zug",
    "Einem": "Einem Zug",
    "Einem_anderen": "Einem anderen Zug",
    "Einen": "Einen Zug",
    "Einen_anderen": "Einen anderen Zug",
    "Eines": "Eines Zugs",
    "Eines_anderen": "Eines anderen Zugs",
    "Gen": "Des Zugs",
    "Ihrem": "Ihrem Zug",
    "Ihren": "Ihren Zug",
    "Ihres": "Ihres Zugs",
    "Im": "Im Zug",
    "Kein": "Kein Zug",
    "Nom": "Der Zug",
    "Pl": "Züge",
    "Pl_dat": "Zügen",
    "Sg": "Zug",
    "Sg_gen": "Zugs",
    "Unser": "Unser Zug",
    "Vom": "Vom Zug",
    "Zum": "Zum Zug",
    "adj": "er",
    "akk": "den Zug",
    "beim": "beim Zug",
    "beim_anderen": "beim anderen Zug",
    "dat": "dem Zug",
    "deinem": "deinem Zug",
    "deinen": "deinen Zug",
    "deines": "deines Zugs",
    "den_anderen": "den anderen Zug",
    "der_andere": "der andere Zug",
    "diese": "dieser Zug",
    "diesem": "diesem Zug",
    "diesen": "diesen Zug",
    "dieses": "dieses Zugs",
    "dv_Akk": "Den Dachverband",
    "dv_Beim": "Beim Dachverband",
    "dv_Beim_anderen": "Beim anderen Dachverband",
    "dv_Dat": "Dem Dachverband",
    "dv_Deinem": "Deinem Dachverband",
    "dv_Deinen": "Deinen Dachverband",
    "dv_Deines": "Deines Dachverbands",
    "dv_Den_anderen": "Den anderen Dachverband",
    "dv_Der_andere": "Der andere Dachverband",
    "dv_Diese": "Dieser Dachverband",
    "dv_Diesem": "Diesem Dachverband",
    "dv_Diesen": "Diesen Dachverband",
    "dv_Dieses": "Dieses Dachverbands",
    "dv_Ein": "Ein Dachverband",
    "dv_Ein_anderer": "Ein anderer Dachverband",
    "dv_Einem": "Einem Dachverband",
    "dv_Einem_anderen": "Einem anderen Dachverband",
    "dv_Einen": "Einen Dachverband",
    "dv_Einen_anderen": "Einen anderen Dachverband",
    "dv_Eines": "Eines Dachverbands",
    "dv_Eines_anderen": "Eines anderen Dachverbands",
    "dv_Gen": "Des Dachverbands",
    "dv_Ihrem": "Ihrem Dachverband",
    "dv_Ihren": "Ihren Dachverband",
    "dv_Ihres": "Ihres Dachverbands",
    "dv_Im": "Im Dachverband",
    "dv_Kein": "Kein Dachverband",
    "dv_Nom": "Der Dachverband",
    "dv_Sg": "Dachverband",
    "dv_Sg_gen": "Dachverbands",
    "dv_Unser": "Unser Dachverband",
    "dv_Vom": "Vom Dachverband",
    "dv_Zum": "Zum Dachverband",
    "dv_adj": "er",
    "dv_akk": "den Dachverband",
    "dv_beim": "beim Dachverband",
    "dv_beim_anderen": "beim anderen Dachverband",
    "dv_dat": "dem Dachverband",
    "dv_deinem": "deinem Dachverband",
    "dv_deinen": "deinen Dachverband",
    "dv_deines": "deines Dachverbands",
    "dv_den_anderen": "den anderen Dachverband",
    "dv_der_andere": "der andere Dachverband",
    "dv_diese": "dieser Dachverband",
    "dv_diesem": "diesem Dachverband",
    "dv_diesen": "diesen Dachverband",
    "dv_dieses": "dieses Dachverbands",
    "dv_ein": "ein Dachverband",
    "dv_ein_anderer": "ein anderer Dachverband",
    "dv_einem": "einem Dachverband",
    "dv_einem_anderen": "einem anderen Dachverband",
    "dv_einen": "einen Dachverband",
    "dv_einen_anderen": "einen anderen Dachverband",
    "dv_eines": "eines Dachverbands",
    "dv_eines_anderen": "eines anderen Dachverbands",
    "dv_gen": "des Dachverbands",
    "dv_gender": "m",
    "dv_has": "",
    "dv_ihrem": "ihrem Dachverband",
    "dv_ihren": "ihren Dachverband",
    "dv_ihres": "ihres Dachverbands",
    "dv_im": "im Dachverband",
    "dv_kein": "kein Dachverband",
    "dv_nom": "der Dachverband",
    "dv_sg": "Dachverband",
    "dv_sg_gen": "Dachverbands",
    "dv_unser": "unser Dachverband",
    "dv_vom": "vom Dachverband",
    "dv_zum": "zum Dachverband",
    "e_Akk": "Das Korps",
    "e_Beim": "Beim Korps",
    "e_Beim_anderen": "Beim anderen Korps",
    "e_Dat": "Dem Korps",
    "e_Deinem": "Deinem Korps",
    "e_Deinen": "Dein Korps",
    "e_Deines": "Deines des Korps",
    "e_Den_anderen": "Das andere Korps",
    "e_Der_andere": "Das andere Korps",
    "e_Diese": "Dieses Korps",
    "e_Diesem": "Diesem Korps",
    "e_Diesen": "Dieses Korps",
    "e_Dieses": "Dieses des Korps",
    "e_Ein": "Ein Korps",
    "e_Ein_anderer": "Ein anderes Korps",
    "e_Einem": "Einem Korps",
    "e_Einem_anderen": "Einem anderen Korps",
    "e_Einen": "Ein Korps",
    "e_Einen_anderen": "Ein anderes Korps",
    "e_Eines": "Eines des Korps",
    "e_Eines_anderen": "Eines anderen des Korps",
    "e_Gen": "Des des Korps",
    "e_Ihrem": "Ihrem Korps",
    "e_Ihren": "Ihr Korps",
    "e_Ihres": "Ihres des Korps",
    "e_Im": "Im Korps",
    "e_Kein": "Kein Korps",
    "e_Nom": "Das Korps",
    "e_Pl": "Korps",
    "e_Pl_dat": "Korps",
    "e_Sg": "Korps",
    "e_Sg_gen": "Des Korps",
    "e_Unser": "Unser Korps",
    "e_Vom": "Vom Korps",
    "e_Zum": "Zum Korps",
    "e_adj": "es",
    "e_akk": "das Korps",
    "e_beim": "beim Korps",
    "e_beim_anderen": "beim anderen Korps",
    "e_dat": "dem Korps",
    "e_deinem": "deinem Korps",
    "e_deinen": "dein Korps",
    "e_deines": "deines des Korps",
    "e_den_anderen": "das andere Korps",
    "e_der_andere": "das andere Korps",
    "e_diese": "dieses Korps",
    "e_diesem": "diesem Korps",
    "e_diesen": "dieses Korps",
    "e_dieses": "dieses des Korps",
    "e_ein": "ein Korps",
    "e_ein_anderer": "ein anderes Korps",
    "e_einem": "einem Korps",
    "e_einem_anderen": "einem anderen Korps",
    "e_einen": "ein Korps",
    "e_einen_anderen": "ein anderes Korps",
    "e_eines": "eines des Korps",
    "e_eines_anderen": "eines anderen des Korps",
    "e_gen": "des des Korps",
    "e_gender": "n",
    "e_ihrem": "ihrem Korps",
    "e_ihren": "ihr Korps",
    "e_ihres": "ihres des Korps",
    "e_im": "im Korps",
    "e_kein": "kein Korps",
    "e_nom": "das Korps",
    "e_pl": "Korps",
    "e_pl_dat": "Korps",
    "e_sg": "Korps",
    "e_sg_gen": "des Korps",
    "e_unser": "unser Korps",
    "e_vom": "vom Korps",
    "e_zum": "zum Korps",
    "ein": "ein Zug",
    "ein_anderer": "ein anderer Zug",
    "einem": "einem Zug",
    "einem_anderen": "einem anderen Zug",
    "einen": "einen Zug",
    "einen_anderen": "einen anderen Zug",
    "eines": "eines Zugs",
    "eines_anderen": "eines anderen Zugs",
    "gen": "des Zugs",
    "gender": "m",
    "ihrem": "ihrem Zug",
    "ihren": "ihren Zug",
    "ihres": "ihres Zugs",
    "im": "im Zug",
    "kein": "kein Zug",
    "nom": "der Zug",
    "pl": "Züge",
    "pl_dat": "Zügen",
    "sg": "Zug",
    "sg_gen": "Zugs",
    "unser": "unser Zug",
    "vom": "vom Zug",
    "zum": "zum Zug"
   },
   "date_precision": "",
   "department_label": "Zug",
   "department_label_en": "Platoon",
   "department_label_gender": "m",
   "department_label_genitive": "",
   "department_label_plural": "Züge",
   "department_label_plural_en": "Platoons",
   "depth": 0,
   "display_name": "Art",
   "effective_theme": {
    "accent": "#c8a13a",
    "gradients": [],
    "inherited_from": {
     "colors": "Schützenverein Musterstadt 1823 e.V.",
     "logo": null
    },
    "logo_dark_url": null,
    "logo_url": null,
    "on_accent": "#1d2421",
    "on_primary": "#ffffff",
    "palette": [
     {
      "color": "#14365d",
      "name": "",
      "on_color": "#ffffff",
      "use": ""
     },
     {
      "color": "#c8a13a",
      "name": "",
      "on_color": "#1d2421",
      "use": ""
     }
    ],
    "palette_roles": {},
    "palette_roles_in_app": false,
    "primary": "#14365d"
   },
   "extra_colors": [],
   "fee_exempt": false,
   "fiscal_start_day": 1,
   "fiscal_start_month": 1,
   "founding_year": 1927,
   "gradients": [],
   "id": 3856,
   "is_active": true,
   "is_remote": false,
   "label": "Korps",
   "label_en": "Corps",
   "label_gender": "n",
   "label_plural": "Korps",
   "label_plural_en": "Corps",
   "logo_dark_url": null,
   "logo_url": null,
   "member_count": 0,
   "name": "Artilleriekorps",
   "own_website": false,
   "own_workspace": false,
   "palette_roles": {},
   "palette_roles_in_app": false,
   "parent_unit": null,
   "path": "Artilleriekorps",
   "primary_color": "",
   "primary_color_name": "",
   "primary_color_use": "",
   "roles": [
    {
     "contact_email": "",
     "department": 3856,
     "holders": [
      {
       "id": 11443,
       "membership": 38085,
       "name": "Ida Musterkötter",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 11514,
     "name": "Major",
     "on_letterhead": false,
     "on_website": true,
     "permissions": [
      "billing.view",
      "circulars.edit",
      "circulars.view",
      "docs.edit",
      "docs.view",
      "entries.edit",
      "entries.view",
      "events.edit",
      "events.view",
      "export.lists",
      "members.edit",
      "members.view"
     ],
     "position": 1,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 3856,
     "holders": [
      {
       "id": 11444,
       "membership": 38086,
       "name": "Anke Annahmer",
       "valid_from": "2021-12-01"
      }
     ],
     "id": 11515,
     "name": "Adjutant",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [
      "entries.edit",
      "entries.view",
      "events.edit",
      "events.view",
      "members.view"
     ],
     "position": 2,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 3856,
     "holders": [
      {
       "id": 11445,
       "membership": 38087,
       "name": "Malte Musterkötter",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 11516,
     "name": "Fahnenträger",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 3,
     "version": 1
    }
   ],
   "self_managed": true,
   "short_name": "Art",
   "sort_order": 4,
   "tax_independent": false,
   "unit_hidden_modules": [],
   "website": "",
   "website_image_custom": false,
   "website_image_url": null,
   "website_on_site": false
  },
  {
   "accent_color": "",
   "accent_color_name": "",
   "accent_color_use": "",
   "child_terms": {
    "Akk": "Die Gruppe",
    "Beim": "Bei der Gruppe",
    "Beim_anderen": "Bei der anderen Gruppe",
    "Dat": "Der Gruppe",
    "Deinem": "Deiner Gruppe",
    "Deinen": "Deine Gruppe",
    "Deines": "Deiner Gruppe",
    "Den_anderen": "Die andere Gruppe",
    "Der_andere": "Die andere Gruppe",
    "Diese": "Diese Gruppe",
    "Diesem": "Dieser Gruppe",
    "Diesen": "Diese Gruppe",
    "Dieses": "Dieser Gruppe",
    "Ein": "Eine Gruppe",
    "Ein_anderer": "Eine andere Gruppe",
    "Einem": "Einer Gruppe",
    "Einem_anderen": "Einer anderen Gruppe",
    "Einen": "Eine Gruppe",
    "Einen_anderen": "Eine andere Gruppe",
    "Eines": "Einer Gruppe",
    "Eines_anderen": "Einer anderen Gruppe",
    "Gen": "Der Gruppe",
    "Ihrem": "Ihrer Gruppe",
    "Ihren": "Ihre Gruppe",
    "Ihres": "Ihrer Gruppe",
    "Im": "In der Gruppe",
    "Kein": "Keine Gruppe",
    "Nom": "Die Gruppe",
    "Pl": "Gruppen",
    "Pl_dat": "Gruppen",
    "Sg": "Gruppe",
    "Sg_gen": "Gruppe",
    "Unser": "Unsere Gruppe",
    "Vom": "Von der Gruppe",
    "Zum": "Zur Gruppe",
    "adj": "e",
    "akk": "die Gruppe",
    "beim": "bei der Gruppe",
    "beim_anderen": "bei der anderen Gruppe",
    "dat": "der Gruppe",
    "deinem": "deiner Gruppe",
    "deinen": "deine Gruppe",
    "deines": "deiner Gruppe",
    "den_anderen": "die andere Gruppe",
    "der_andere": "die andere Gruppe",
    "diese": "diese Gruppe",
    "diesem": "dieser Gruppe",
    "diesen": "diese Gruppe",
    "dieses": "dieser Gruppe",
    "dv_Akk": "Den Dachverband",
    "dv_Beim": "Beim Dachverband",
    "dv_Beim_anderen": "Beim anderen Dachverband",
    "dv_Dat": "Dem Dachverband",
    "dv_Deinem": "Deinem Dachverband",
    "dv_Deinen": "Deinen Dachverband",
    "dv_Deines": "Deines Dachverbands",
    "dv_Den_anderen": "Den anderen Dachverband",
    "dv_Der_andere": "Der andere Dachverband",
    "dv_Diese": "Dieser Dachverband",
    "dv_Diesem": "Diesem Dachverband",
    "dv_Diesen": "Diesen Dachverband",
    "dv_Dieses": "Dieses Dachverbands",
    "dv_Ein": "Ein Dachverband",
    "dv_Ein_anderer": "Ein anderer Dachverband",
    "dv_Einem": "Einem Dachverband",
    "dv_Einem_anderen": "Einem anderen Dachverband",
    "dv_Einen": "Einen Dachverband",
    "dv_Einen_anderen": "Einen anderen Dachverband",
    "dv_Eines": "Eines Dachverbands",
    "dv_Eines_anderen": "Eines anderen Dachverbands",
    "dv_Gen": "Des Dachverbands",
    "dv_Ihrem": "Ihrem Dachverband",
    "dv_Ihren": "Ihren Dachverband",
    "dv_Ihres": "Ihres Dachverbands",
    "dv_Im": "Im Dachverband",
    "dv_Kein": "Kein Dachverband",
    "dv_Nom": "Der Dachverband",
    "dv_Sg": "Dachverband",
    "dv_Sg_gen": "Dachverbands",
    "dv_Unser": "Unser Dachverband",
    "dv_Vom": "Vom Dachverband",
    "dv_Zum": "Zum Dachverband",
    "dv_adj": "er",
    "dv_akk": "den Dachverband",
    "dv_beim": "beim Dachverband",
    "dv_beim_anderen": "beim anderen Dachverband",
    "dv_dat": "dem Dachverband",
    "dv_deinem": "deinem Dachverband",
    "dv_deinen": "deinen Dachverband",
    "dv_deines": "deines Dachverbands",
    "dv_den_anderen": "den anderen Dachverband",
    "dv_der_andere": "der andere Dachverband",
    "dv_diese": "dieser Dachverband",
    "dv_diesem": "diesem Dachverband",
    "dv_diesen": "diesen Dachverband",
    "dv_dieses": "dieses Dachverbands",
    "dv_ein": "ein Dachverband",
    "dv_ein_anderer": "ein anderer Dachverband",
    "dv_einem": "einem Dachverband",
    "dv_einem_anderen": "einem anderen Dachverband",
    "dv_einen": "einen Dachverband",
    "dv_einen_anderen": "einen anderen Dachverband",
    "dv_eines": "eines Dachverbands",
    "dv_eines_anderen": "eines anderen Dachverbands",
    "dv_gen": "des Dachverbands",
    "dv_gender": "m",
    "dv_has": "",
    "dv_ihrem": "ihrem Dachverband",
    "dv_ihren": "ihren Dachverband",
    "dv_ihres": "ihres Dachverbands",
    "dv_im": "im Dachverband",
    "dv_kein": "kein Dachverband",
    "dv_nom": "der Dachverband",
    "dv_sg": "Dachverband",
    "dv_sg_gen": "Dachverbands",
    "dv_unser": "unser Dachverband",
    "dv_vom": "vom Dachverband",
    "dv_zum": "zum Dachverband",
    "e_Akk": "Den Zug",
    "e_Beim": "Beim Zug",
    "e_Beim_anderen": "Beim anderen Zug",
    "e_Dat": "Dem Zug",
    "e_Deinem": "Deinem Zug",
    "e_Deinen": "Deinen Zug",
    "e_Deines": "Deines Zugs",
    "e_Den_anderen": "Den anderen Zug",
    "e_Der_andere": "Der andere Zug",
    "e_Diese": "Dieser Zug",
    "e_Diesem": "Diesem Zug",
    "e_Diesen": "Diesen Zug",
    "e_Dieses": "Dieses Zugs",
    "e_Ein": "Ein Zug",
    "e_Ein_anderer": "Ein anderer Zug",
    "e_Einem": "Einem Zug",
    "e_Einem_anderen": "Einem anderen Zug",
    "e_Einen": "Einen Zug",
    "e_Einen_anderen": "Einen anderen Zug",
    "e_Eines": "Eines Zugs",
    "e_Eines_anderen": "Eines anderen Zugs",
    "e_Gen": "Des Zugs",
    "e_Ihrem": "Ihrem Zug",
    "e_Ihren": "Ihren Zug",
    "e_Ihres": "Ihres Zugs",
    "e_Im": "Im Zug",
    "e_Kein": "Kein Zug",
    "e_Nom": "Der Zug",
    "e_Pl": "Züge",
    "e_Pl_dat": "Zügen",
    "e_Sg": "Zug",
    "e_Sg_gen": "Zugs",
    "e_Unser": "Unser Zug",
    "e_Vom": "Vom Zug",
    "e_Zum": "Zum Zug",
    "e_adj": "er",
    "e_akk": "den Zug",
    "e_beim": "beim Zug",
    "e_beim_anderen": "beim anderen Zug",
    "e_dat": "dem Zug",
    "e_deinem": "deinem Zug",
    "e_deinen": "deinen Zug",
    "e_deines": "deines Zugs",
    "e_den_anderen": "den anderen Zug",
    "e_der_andere": "der andere Zug",
    "e_diese": "dieser Zug",
    "e_diesem": "diesem Zug",
    "e_diesen": "diesen Zug",
    "e_dieses": "dieses Zugs",
    "e_ein": "ein Zug",
    "e_ein_anderer": "ein anderer Zug",
    "e_einem": "einem Zug",
    "e_einem_anderen": "einem anderen Zug",
    "e_einen": "einen Zug",
    "e_einen_anderen": "einen anderen Zug",
    "e_eines": "eines Zugs",
    "e_eines_anderen": "eines anderen Zugs",
    "e_gen": "des Zugs",
    "e_gender": "m",
    "e_ihrem": "ihrem Zug",
    "e_ihren": "ihren Zug",
    "e_ihres": "ihres Zugs",
    "e_im": "im Zug",
    "e_kein": "kein Zug",
    "e_nom": "der Zug",
    "e_pl": "Züge",
    "e_pl_dat": "Zügen",
    "e_sg": "Zug",
    "e_sg_gen": "Zugs",
    "e_unser": "unser Zug",
    "e_vom": "vom Zug",
    "e_zum": "zum Zug",
    "ein": "eine Gruppe",
    "ein_anderer": "eine andere Gruppe",
    "einem": "einer Gruppe",
    "einem_anderen": "einer anderen Gruppe",
    "einen": "eine Gruppe",
    "einen_anderen": "eine andere Gruppe",
    "eines": "einer Gruppe",
    "eines_anderen": "einer anderen Gruppe",
    "gen": "der Gruppe",
    "gender": "f",
    "ihrem": "ihrer Gruppe",
    "ihren": "ihre Gruppe",
    "ihres": "ihrer Gruppe",
    "im": "in der Gruppe",
    "kein": "keine Gruppe",
    "nom": "die Gruppe",
    "pl": "Gruppen",
    "pl_dat": "Gruppen",
    "sg": "Gruppe",
    "sg_gen": "Gruppe",
    "unser": "unsere Gruppe",
    "vom": "von der Gruppe",
    "zum": "zur Gruppe"
   },
   "date_precision": "",
   "department_label": "Gruppe",
   "department_label_en": "",
   "department_label_gender": "f",
   "department_label_genitive": "",
   "department_label_plural": "Gruppen",
   "department_label_plural_en": "",
   "depth": 1,
   "display_name": "Batterie Donnerhall",
   "effective_theme": {
    "accent": "#c8a13a",
    "gradients": [],
    "inherited_from": {
     "colors": "Schützenverein Musterstadt 1823 e.V.",
     "logo": null
    },
    "logo_dark_url": null,
    "logo_url": null,
    "on_accent": "#1d2421",
    "on_primary": "#ffffff",
    "palette": [
     {
      "color": "#14365d",
      "name": "",
      "on_color": "#ffffff",
      "use": ""
     },
     {
      "color": "#c8a13a",
      "name": "",
      "on_color": "#1d2421",
      "use": ""
     }
    ],
    "palette_roles": {},
    "palette_roles_in_app": false,
    "primary": "#14365d"
   },
   "extra_colors": [],
   "fee_exempt": false,
   "fiscal_start_day": 1,
   "fiscal_start_month": 1,
   "founding_year": 1937,
   "gradients": [],
   "id": 3857,
   "is_active": true,
   "is_remote": false,
   "label": "Zug",
   "label_en": "Platoon",
   "label_gender": "m",
   "label_plural": "Züge",
   "label_plural_en": "Platoons",
   "logo_dark_url": null,
   "logo_url": null,
   "member_count": 12,
   "name": "Batterie Donnerhall",
   "own_website": false,
   "own_workspace": false,
   "palette_roles": {},
   "palette_roles_in_app": false,
   "parent_unit": 3856,
   "path": "Artilleriekorps › Batterie Donnerhall",
   "primary_color": "",
   "primary_color_name": "",
   "primary_color_use": "",
   "roles": [
    {
     "contact_email": "",
     "department": 3857,
     "holders": [
      {
       "id": 11446,
       "membership": 38088,
       "name": "Luise Ausdenk",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 11517,
     "name": "Oberleutnant",
     "on_letterhead": false,
     "on_website": true,
     "permissions": [],
     "position": 1,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 3857,
     "holders": [
      {
       "id": 11447,
       "membership": 38089,
       "name": "Britta Probandt",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 11518,
     "name": "Leutnant",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 2,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 3857,
     "holders": [
      {
       "id": 11448,
       "membership": 38090,
       "name": "Carsten Ausdenk",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 11519,
     "name": "Spieß",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 3,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 3857,
     "holders": [
      {
       "id": 11449,
       "membership": 38091,
       "name": "Ludwig Schablonenkamp",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 11520,
     "name": "Kassierer",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 4,
     "version": 1
    }
   ],
   "self_managed": false,
   "short_name": "",
   "sort_order": 1,
   "tax_independent": false,
   "unit_hidden_modules": [],
   "website": "",
   "website_image_custom": false,
   "website_image_url": null,
   "website_on_site": false
  },
  {
   "accent_color": "",
   "accent_color_name": "",
   "accent_color_use": "",
   "child_terms": {
    "Akk": "Die Gruppe",
    "Beim": "Bei der Gruppe",
    "Beim_anderen": "Bei der anderen Gruppe",
    "Dat": "Der Gruppe",
    "Deinem": "Deiner Gruppe",
    "Deinen": "Deine Gruppe",
    "Deines": "Deiner Gruppe",
    "Den_anderen": "Die andere Gruppe",
    "Der_andere": "Die andere Gruppe",
    "Diese": "Diese Gruppe",
    "Diesem": "Dieser Gruppe",
    "Diesen": "Diese Gruppe",
    "Dieses": "Dieser Gruppe",
    "Ein": "Eine Gruppe",
    "Ein_anderer": "Eine andere Gruppe",
    "Einem": "Einer Gruppe",
    "Einem_anderen": "Einer anderen Gruppe",
    "Einen": "Eine Gruppe",
    "Einen_anderen": "Eine andere Gruppe",
    "Eines": "Einer Gruppe",
    "Eines_anderen": "Einer anderen Gruppe",
    "Gen": "Der Gruppe",
    "Ihrem": "Ihrer Gruppe",
    "Ihren": "Ihre Gruppe",
    "Ihres": "Ihrer Gruppe",
    "Im": "In der Gruppe",
    "Kein": "Keine Gruppe",
    "Nom": "Die Gruppe",
    "Pl": "Gruppen",
    "Pl_dat": "Gruppen",
    "Sg": "Gruppe",
    "Sg_gen": "Gruppe",
    "Unser": "Unsere Gruppe",
    "Vom": "Von der Gruppe",
    "Zum": "Zur Gruppe",
    "adj": "e",
    "akk": "die Gruppe",
    "beim": "bei der Gruppe",
    "beim_anderen": "bei der anderen Gruppe",
    "dat": "der Gruppe",
    "deinem": "deiner Gruppe",
    "deinen": "deine Gruppe",
    "deines": "deiner Gruppe",
    "den_anderen": "die andere Gruppe",
    "der_andere": "die andere Gruppe",
    "diese": "diese Gruppe",
    "diesem": "dieser Gruppe",
    "diesen": "diese Gruppe",
    "dieses": "dieser Gruppe",
    "dv_Akk": "Den Dachverband",
    "dv_Beim": "Beim Dachverband",
    "dv_Beim_anderen": "Beim anderen Dachverband",
    "dv_Dat": "Dem Dachverband",
    "dv_Deinem": "Deinem Dachverband",
    "dv_Deinen": "Deinen Dachverband",
    "dv_Deines": "Deines Dachverbands",
    "dv_Den_anderen": "Den anderen Dachverband",
    "dv_Der_andere": "Der andere Dachverband",
    "dv_Diese": "Dieser Dachverband",
    "dv_Diesem": "Diesem Dachverband",
    "dv_Diesen": "Diesen Dachverband",
    "dv_Dieses": "Dieses Dachverbands",
    "dv_Ein": "Ein Dachverband",
    "dv_Ein_anderer": "Ein anderer Dachverband",
    "dv_Einem": "Einem Dachverband",
    "dv_Einem_anderen": "Einem anderen Dachverband",
    "dv_Einen": "Einen Dachverband",
    "dv_Einen_anderen": "Einen anderen Dachverband",
    "dv_Eines": "Eines Dachverbands",
    "dv_Eines_anderen": "Eines anderen Dachverbands",
    "dv_Gen": "Des Dachverbands",
    "dv_Ihrem": "Ihrem Dachverband",
    "dv_Ihren": "Ihren Dachverband",
    "dv_Ihres": "Ihres Dachverbands",
    "dv_Im": "Im Dachverband",
    "dv_Kein": "Kein Dachverband",
    "dv_Nom": "Der Dachverband",
    "dv_Sg": "Dachverband",
    "dv_Sg_gen": "Dachverbands",
    "dv_Unser": "Unser Dachverband",
    "dv_Vom": "Vom Dachverband",
    "dv_Zum": "Zum Dachverband",
    "dv_adj": "er",
    "dv_akk": "den Dachverband",
    "dv_beim": "beim Dachverband",
    "dv_beim_anderen": "beim anderen Dachverband",
    "dv_dat": "dem Dachverband",
    "dv_deinem": "deinem Dachverband",
    "dv_deinen": "deinen Dachverband",
    "dv_deines": "deines Dachverbands",
    "dv_den_anderen": "den anderen Dachverband",
    "dv_der_andere": "der andere Dachverband",
    "dv_diese": "dieser Dachverband",
    "dv_diesem": "diesem Dachverband",
    "dv_diesen": "diesen Dachverband",
    "dv_dieses": "dieses Dachverbands",
    "dv_ein": "ein Dachverband",
    "dv_ein_anderer": "ein anderer Dachverband",
    "dv_einem": "einem Dachverband",
    "dv_einem_anderen": "einem anderen Dachverband",
    "dv_einen": "einen Dachverband",
    "dv_einen_anderen": "einen anderen Dachverband",
    "dv_eines": "eines Dachverbands",
    "dv_eines_anderen": "eines anderen Dachverbands",
    "dv_gen": "des Dachverbands",
    "dv_gender": "m",
    "dv_has": "",
    "dv_ihrem": "ihrem Dachverband",
    "dv_ihren": "ihren Dachverband",
    "dv_ihres": "ihres Dachverbands",
    "dv_im": "im Dachverband",
    "dv_kein": "kein Dachverband",
    "dv_nom": "der Dachverband",
    "dv_sg": "Dachverband",
    "dv_sg_gen": "Dachverbands",
    "dv_unser": "unser Dachverband",
    "dv_vom": "vom Dachverband",
    "dv_zum": "zum Dachverband",
    "e_Akk": "Den Zug",
    "e_Beim": "Beim Zug",
    "e_Beim_anderen": "Beim anderen Zug",
    "e_Dat": "Dem Zug",
    "e_Deinem": "Deinem Zug",
    "e_Deinen": "Deinen Zug",
    "e_Deines": "Deines Zugs",
    "e_Den_anderen": "Den anderen Zug",
    "e_Der_andere": "Der andere Zug",
    "e_Diese": "Dieser Zug",
    "e_Diesem": "Diesem Zug",
    "e_Diesen": "Diesen Zug",
    "e_Dieses": "Dieses Zugs",
    "e_Ein": "Ein Zug",
    "e_Ein_anderer": "Ein anderer Zug",
    "e_Einem": "Einem Zug",
    "e_Einem_anderen": "Einem anderen Zug",
    "e_Einen": "Einen Zug",
    "e_Einen_anderen": "Einen anderen Zug",
    "e_Eines": "Eines Zugs",
    "e_Eines_anderen": "Eines anderen Zugs",
    "e_Gen": "Des Zugs",
    "e_Ihrem": "Ihrem Zug",
    "e_Ihren": "Ihren Zug",
    "e_Ihres": "Ihres Zugs",
    "e_Im": "Im Zug",
    "e_Kein": "Kein Zug",
    "e_Nom": "Der Zug",
    "e_Pl": "Züge",
    "e_Pl_dat": "Zügen",
    "e_Sg": "Zug",
    "e_Sg_gen": "Zugs",
    "e_Unser": "Unser Zug",
    "e_Vom": "Vom Zug",
    "e_Zum": "Zum Zug",
    "e_adj": "er",
    "e_akk": "den Zug",
    "e_beim": "beim Zug",
    "e_beim_anderen": "beim anderen Zug",
    "e_dat": "dem Zug",
    "e_deinem": "deinem Zug",
    "e_deinen": "deinen Zug",
    "e_deines": "deines Zugs",
    "e_den_anderen": "den anderen Zug",
    "e_der_andere": "der andere Zug",
    "e_diese": "dieser Zug",
    "e_diesem": "diesem Zug",
    "e_diesen": "diesen Zug",
    "e_dieses": "dieses Zugs",
    "e_ein": "ein Zug",
    "e_ein_anderer": "ein anderer Zug",
    "e_einem": "einem Zug",
    "e_einem_anderen": "einem anderen Zug",
    "e_einen": "einen Zug",
    "e_einen_anderen": "einen anderen Zug",
    "e_eines": "eines Zugs",
    "e_eines_anderen": "eines anderen Zugs",
    "e_gen": "des Zugs",
    "e_gender": "m",
    "e_ihrem": "ihrem Zug",
    "e_ihren": "ihren Zug",
    "e_ihres": "ihres Zugs",
    "e_im": "im Zug",
    "e_kein": "kein Zug",
    "e_nom": "der Zug",
    "e_pl": "Züge",
    "e_pl_dat": "Zügen",
    "e_sg": "Zug",
    "e_sg_gen": "Zugs",
    "e_unser": "unser Zug",
    "e_vom": "vom Zug",
    "e_zum": "zum Zug",
    "ein": "eine Gruppe",
    "ein_anderer": "eine andere Gruppe",
    "einem": "einer Gruppe",
    "einem_anderen": "einer anderen Gruppe",
    "einen": "eine Gruppe",
    "einen_anderen": "eine andere Gruppe",
    "eines": "einer Gruppe",
    "eines_anderen": "einer anderen Gruppe",
    "gen": "der Gruppe",
    "gender": "f",
    "ihrem": "ihrer Gruppe",
    "ihren": "ihre Gruppe",
    "ihres": "ihrer Gruppe",
    "im": "in der Gruppe",
    "kein": "keine Gruppe",
    "nom": "die Gruppe",
    "pl": "Gruppen",
    "pl_dat": "Gruppen",
    "sg": "Gruppe",
    "sg_gen": "Gruppe",
    "unser": "unsere Gruppe",
    "vom": "von der Gruppe",
    "zum": "zur Gruppe"
   },
   "date_precision": "",
   "department_label": "Gruppe",
   "department_label_en": "",
   "department_label_gender": "f",
   "department_label_genitive": "",
   "department_label_plural": "Gruppen",
   "department_label_plural_en": "",
   "depth": 1,
   "display_name": "Batterie Pulverdampf",
   "effective_theme": {
    "accent": "#c8a13a",
    "gradients": [],
    "inherited_from": {
     "colors": "Schützenverein Musterstadt 1823 e.V.",
     "logo": null
    },
    "logo_dark_url": null,
    "logo_url": null,
    "on_accent": "#1d2421",
    "on_primary": "#ffffff",
    "palette": [
     {
      "color": "#14365d",
      "name": "",
      "on_color": "#ffffff",
      "use": ""
     },
     {
      "color": "#c8a13a",
      "name": "",
      "on_color": "#1d2421",
      "use": ""
     }
    ],
    "palette_roles": {},
    "palette_roles_in_app": false,
    "primary": "#14365d"
   },
   "extra_colors": [],
   "fee_exempt": false,
   "fiscal_start_day": 1,
   "fiscal_start_month": 1,
   "founding_year": 1947,
   "gradients": [],
   "id": 3858,
   "is_active": true,
   "is_remote": false,
   "label": "Zug",
   "label_en": "Platoon",
   "label_gender": "m",
   "label_plural": "Züge",
   "label_plural_en": "Platoons",
   "logo_dark_url": null,
   "logo_url": null,
   "member_count": 12,
   "name": "Batterie Pulverdampf",
   "own_website": false,
   "own_workspace": false,
   "palette_roles": {},
   "palette_roles_in_app": false,
   "parent_unit": 3856,
   "path": "Artilleriekorps › Batterie Pulverdampf",
   "primary_color": "",
   "primary_color_name": "",
   "primary_color_use": "",
   "roles": [
    {
     "contact_email": "",
     "department": 3858,
     "holders": [
      {
       "id": 11450,
       "membership": 38098,
       "name": "Jakob Fiktiwski",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 11521,
     "name": "Oberleutnant",
     "on_letterhead": false,
     "on_website": true,
     "permissions": [],
     "position": 1,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 3858,
     "holders": [
      {
       "id": 11451,
       "membership": 38099,
       "name": "Dennis Ausgedachtler",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 11522,
     "name": "Leutnant",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 2,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 3858,
     "holders": [
      {
       "id": 11452,
       "membership": 38100,
       "name": "Carsten Simulanski",
       "valid_from": "2017-08-01"
      }
     ],
     "id": 11523,
     "name": "Spieß",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 3,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 3858,
     "holders": [
      {
       "id": 11453,
       "membership": 38101,
       "name": "Viktor Annahmer",
       "valid_from": "2022-04-01"
      }
     ],
     "id": 11524,
     "name": "Kassierer",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 4,
     "version": 1
    }
   ],
   "self_managed": false,
   "short_name": "",
   "sort_order": 2,
   "tax_independent": false,
   "unit_hidden_modules": [],
   "website": "",
   "website_image_custom": false,
   "website_image_url": null,
   "website_on_site": false
  },
  {
   "accent_color": "",
   "accent_color_name": "",
   "accent_color_use": "",
   "child_terms": {
    "Akk": "Den Zug",
    "Beim": "Beim Zug",
    "Beim_anderen": "Beim anderen Zug",
    "Dat": "Dem Zug",
    "Deinem": "Deinem Zug",
    "Deinen": "Deinen Zug",
    "Deines": "Deines Zugs",
    "Den_anderen": "Den anderen Zug",
    "Der_andere": "Der andere Zug",
    "Diese": "Dieser Zug",
    "Diesem": "Diesem Zug",
    "Diesen": "Diesen Zug",
    "Dieses": "Dieses Zugs",
    "Ein": "Ein Zug",
    "Ein_anderer": "Ein anderer Zug",
    "Einem": "Einem Zug",
    "Einem_anderen": "Einem anderen Zug",
    "Einen": "Einen Zug",
    "Einen_anderen": "Einen anderen Zug",
    "Eines": "Eines Zugs",
    "Eines_anderen": "Eines anderen Zugs",
    "Gen": "Des Zugs",
    "Ihrem": "Ihrem Zug",
    "Ihren": "Ihren Zug",
    "Ihres": "Ihres Zugs",
    "Im": "Im Zug",
    "Kein": "Kein Zug",
    "Nom": "Der Zug",
    "Pl": "Züge",
    "Pl_dat": "Zügen",
    "Sg": "Zug",
    "Sg_gen": "Zugs",
    "Unser": "Unser Zug",
    "Vom": "Vom Zug",
    "Zum": "Zum Zug",
    "adj": "er",
    "akk": "den Zug",
    "beim": "beim Zug",
    "beim_anderen": "beim anderen Zug",
    "dat": "dem Zug",
    "deinem": "deinem Zug",
    "deinen": "deinen Zug",
    "deines": "deines Zugs",
    "den_anderen": "den anderen Zug",
    "der_andere": "der andere Zug",
    "diese": "dieser Zug",
    "diesem": "diesem Zug",
    "diesen": "diesen Zug",
    "dieses": "dieses Zugs",
    "dv_Akk": "Den Dachverband",
    "dv_Beim": "Beim Dachverband",
    "dv_Beim_anderen": "Beim anderen Dachverband",
    "dv_Dat": "Dem Dachverband",
    "dv_Deinem": "Deinem Dachverband",
    "dv_Deinen": "Deinen Dachverband",
    "dv_Deines": "Deines Dachverbands",
    "dv_Den_anderen": "Den anderen Dachverband",
    "dv_Der_andere": "Der andere Dachverband",
    "dv_Diese": "Dieser Dachverband",
    "dv_Diesem": "Diesem Dachverband",
    "dv_Diesen": "Diesen Dachverband",
    "dv_Dieses": "Dieses Dachverbands",
    "dv_Ein": "Ein Dachverband",
    "dv_Ein_anderer": "Ein anderer Dachverband",
    "dv_Einem": "Einem Dachverband",
    "dv_Einem_anderen": "Einem anderen Dachverband",
    "dv_Einen": "Einen Dachverband",
    "dv_Einen_anderen": "Einen anderen Dachverband",
    "dv_Eines": "Eines Dachverbands",
    "dv_Eines_anderen": "Eines anderen Dachverbands",
    "dv_Gen": "Des Dachverbands",
    "dv_Ihrem": "Ihrem Dachverband",
    "dv_Ihren": "Ihren Dachverband",
    "dv_Ihres": "Ihres Dachverbands",
    "dv_Im": "Im Dachverband",
    "dv_Kein": "Kein Dachverband",
    "dv_Nom": "Der Dachverband",
    "dv_Sg": "Dachverband",
    "dv_Sg_gen": "Dachverbands",
    "dv_Unser": "Unser Dachverband",
    "dv_Vom": "Vom Dachverband",
    "dv_Zum": "Zum Dachverband",
    "dv_adj": "er",
    "dv_akk": "den Dachverband",
    "dv_beim": "beim Dachverband",
    "dv_beim_anderen": "beim anderen Dachverband",
    "dv_dat": "dem Dachverband",
    "dv_deinem": "deinem Dachverband",
    "dv_deinen": "deinen Dachverband",
    "dv_deines": "deines Dachverbands",
    "dv_den_anderen": "den anderen Dachverband",
    "dv_der_andere": "der andere Dachverband",
    "dv_diese": "dieser Dachverband",
    "dv_diesem": "diesem Dachverband",
    "dv_diesen": "diesen Dachverband",
    "dv_dieses": "dieses Dachverbands",
    "dv_ein": "ein Dachverband",
    "dv_ein_anderer": "ein anderer Dachverband",
    "dv_einem": "einem Dachverband",
    "dv_einem_anderen": "einem anderen Dachverband",
    "dv_einen": "einen Dachverband",
    "dv_einen_anderen": "einen anderen Dachverband",
    "dv_eines": "eines Dachverbands",
    "dv_eines_anderen": "eines anderen Dachverbands",
    "dv_gen": "des Dachverbands",
    "dv_gender": "m",
    "dv_has": "",
    "dv_ihrem": "ihrem Dachverband",
    "dv_ihren": "ihren Dachverband",
    "dv_ihres": "ihres Dachverbands",
    "dv_im": "im Dachverband",
    "dv_kein": "kein Dachverband",
    "dv_nom": "der Dachverband",
    "dv_sg": "Dachverband",
    "dv_sg_gen": "Dachverbands",
    "dv_unser": "unser Dachverband",
    "dv_vom": "vom Dachverband",
    "dv_zum": "zum Dachverband",
    "e_Akk": "Das Korps",
    "e_Beim": "Beim Korps",
    "e_Beim_anderen": "Beim anderen Korps",
    "e_Dat": "Dem Korps",
    "e_Deinem": "Deinem Korps",
    "e_Deinen": "Dein Korps",
    "e_Deines": "Deines des Korps",
    "e_Den_anderen": "Das andere Korps",
    "e_Der_andere": "Das andere Korps",
    "e_Diese": "Dieses Korps",
    "e_Diesem": "Diesem Korps",
    "e_Diesen": "Dieses Korps",
    "e_Dieses": "Dieses des Korps",
    "e_Ein": "Ein Korps",
    "e_Ein_anderer": "Ein anderes Korps",
    "e_Einem": "Einem Korps",
    "e_Einem_anderen": "Einem anderen Korps",
    "e_Einen": "Ein Korps",
    "e_Einen_anderen": "Ein anderes Korps",
    "e_Eines": "Eines des Korps",
    "e_Eines_anderen": "Eines anderen des Korps",
    "e_Gen": "Des des Korps",
    "e_Ihrem": "Ihrem Korps",
    "e_Ihren": "Ihr Korps",
    "e_Ihres": "Ihres des Korps",
    "e_Im": "Im Korps",
    "e_Kein": "Kein Korps",
    "e_Nom": "Das Korps",
    "e_Pl": "Korps",
    "e_Pl_dat": "Korps",
    "e_Sg": "Korps",
    "e_Sg_gen": "Des Korps",
    "e_Unser": "Unser Korps",
    "e_Vom": "Vom Korps",
    "e_Zum": "Zum Korps",
    "e_adj": "es",
    "e_akk": "das Korps",
    "e_beim": "beim Korps",
    "e_beim_anderen": "beim anderen Korps",
    "e_dat": "dem Korps",
    "e_deinem": "deinem Korps",
    "e_deinen": "dein Korps",
    "e_deines": "deines des Korps",
    "e_den_anderen": "das andere Korps",
    "e_der_andere": "das andere Korps",
    "e_diese": "dieses Korps",
    "e_diesem": "diesem Korps",
    "e_diesen": "dieses Korps",
    "e_dieses": "dieses des Korps",
    "e_ein": "ein Korps",
    "e_ein_anderer": "ein anderes Korps",
    "e_einem": "einem Korps",
    "e_einem_anderen": "einem anderen Korps",
    "e_einen": "ein Korps",
    "e_einen_anderen": "ein anderes Korps",
    "e_eines": "eines des Korps",
    "e_eines_anderen": "eines anderen des Korps",
    "e_gen": "des des Korps",
    "e_gender": "n",
    "e_ihrem": "ihrem Korps",
    "e_ihren": "ihr Korps",
    "e_ihres": "ihres des Korps",
    "e_im": "im Korps",
    "e_kein": "kein Korps",
    "e_nom": "das Korps",
    "e_pl": "Korps",
    "e_pl_dat": "Korps",
    "e_sg": "Korps",
    "e_sg_gen": "des Korps",
    "e_unser": "unser Korps",
    "e_vom": "vom Korps",
    "e_zum": "zum Korps",
    "ein": "ein Zug",
    "ein_anderer": "ein anderer Zug",
    "einem": "einem Zug",
    "einem_anderen": "einem anderen Zug",
    "einen": "einen Zug",
    "einen_anderen": "einen anderen Zug",
    "eines": "eines Zugs",
    "eines_anderen": "eines anderen Zugs",
    "gen": "des Zugs",
    "gender": "m",
    "ihrem": "ihrem Zug",
    "ihren": "ihren Zug",
    "ihres": "ihres Zugs",
    "im": "im Zug",
    "kein": "kein Zug",
    "nom": "der Zug",
    "pl": "Züge",
    "pl_dat": "Zügen",
    "sg": "Zug",
    "sg_gen": "Zugs",
    "unser": "unser Zug",
    "vom": "vom Zug",
    "zum": "zum Zug"
   },
   "date_precision": "",
   "department_label": "Zug",
   "department_label_en": "Platoon",
   "department_label_gender": "m",
   "department_label_genitive": "",
   "department_label_plural": "Züge",
   "department_label_plural_en": "Platoons",
   "depth": 0,
   "display_name": "Reiter",
   "effective_theme": {
    "accent": "#c8a13a",
    "gradients": [],
    "inherited_from": {
     "colors": "Schützenverein Musterstadt 1823 e.V.",
     "logo": null
    },
    "logo_dark_url": null,
    "logo_url": null,
    "on_accent": "#1d2421",
    "on_primary": "#ffffff",
    "palette": [
     {
      "color": "#14365d",
      "name": "",
      "on_color": "#ffffff",
      "use": ""
     },
     {
      "color": "#c8a13a",
      "name": "",
      "on_color": "#1d2421",
      "use": ""
     }
    ],
    "palette_roles": {},
    "palette_roles_in_app": false,
    "primary": "#14365d"
   },
   "extra_colors": [],
   "fee_exempt": false,
   "fiscal_start_day": 1,
   "fiscal_start_month": 1,
   "founding_year": 1955,
   "gradients": [],
   "id": 3859,
   "is_active": true,
   "is_remote": false,
   "label": "Korps",
   "label_en": "Corps",
   "label_gender": "n",
   "label_plural": "Korps",
   "label_plural_en": "Corps",
   "logo_dark_url": null,
   "logo_url": null,
   "member_count": 0,
   "name": "Reiterkorps",
   "own_website": false,
   "own_workspace": false,
   "palette_roles": {},
   "palette_roles_in_app": false,
   "parent_unit": null,
   "path": "Reiterkorps",
   "primary_color": "",
   "primary_color_name": "",
   "primary_color_use": "",
   "roles": [
    {
     "contact_email": "",
     "department": 3859,
     "holders": [
      {
       "id": 11454,
       "membership": 38110,
       "name": "Paul Fiktiwski",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 11525,
     "name": "Major",
     "on_letterhead": false,
     "on_website": true,
     "permissions": [
      "billing.view",
      "circulars.edit",
      "circulars.view",
      "docs.edit",
      "docs.view",
      "entries.edit",
      "entries.view",
      "events.edit",
      "events.view",
      "export.lists",
      "members.edit",
      "members.view"
     ],
     "position": 1,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 3859,
     "holders": [
      {
       "id": 11455,
       "membership": 38111,
       "name": "Hannes Simulanski",
       "valid_from": "2016-08-01"
      }
     ],
     "id": 11526,
     "name": "Adjutant",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [
      "entries.edit",
      "entries.view",
      "events.edit",
      "events.view",
      "members.view"
     ],
     "position": 2,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 3859,
     "holders": [
      {
       "id": 11456,
       "membership": 38112,
       "name": "Anke Musterkötter",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 11527,
     "name": "Fahnenträger",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 3,
     "version": 1
    }
   ],
   "self_managed": true,
   "short_name": "Reiter",
   "sort_order": 5,
   "tax_independent": false,
   "unit_hidden_modules": [],
   "website": "",
   "website_image_custom": false,
   "website_image_url": null,
   "website_on_site": false
  },
  {
   "accent_color": "",
   "accent_color_name": "",
   "accent_color_use": "",
   "child_terms": {
    "Akk": "Die Gruppe",
    "Beim": "Bei der Gruppe",
    "Beim_anderen": "Bei der anderen Gruppe",
    "Dat": "Der Gruppe",
    "Deinem": "Deiner Gruppe",
    "Deinen": "Deine Gruppe",
    "Deines": "Deiner Gruppe",
    "Den_anderen": "Die andere Gruppe",
    "Der_andere": "Die andere Gruppe",
    "Diese": "Diese Gruppe",
    "Diesem": "Dieser Gruppe",
    "Diesen": "Diese Gruppe",
    "Dieses": "Dieser Gruppe",
    "Ein": "Eine Gruppe",
    "Ein_anderer": "Eine andere Gruppe",
    "Einem": "Einer Gruppe",
    "Einem_anderen": "Einer anderen Gruppe",
    "Einen": "Eine Gruppe",
    "Einen_anderen": "Eine andere Gruppe",
    "Eines": "Einer Gruppe",
    "Eines_anderen": "Einer anderen Gruppe",
    "Gen": "Der Gruppe",
    "Ihrem": "Ihrer Gruppe",
    "Ihren": "Ihre Gruppe",
    "Ihres": "Ihrer Gruppe",
    "Im": "In der Gruppe",
    "Kein": "Keine Gruppe",
    "Nom": "Die Gruppe",
    "Pl": "Gruppen",
    "Pl_dat": "Gruppen",
    "Sg": "Gruppe",
    "Sg_gen": "Gruppe",
    "Unser": "Unsere Gruppe",
    "Vom": "Von der Gruppe",
    "Zum": "Zur Gruppe",
    "adj": "e",
    "akk": "die Gruppe",
    "beim": "bei der Gruppe",
    "beim_anderen": "bei der anderen Gruppe",
    "dat": "der Gruppe",
    "deinem": "deiner Gruppe",
    "deinen": "deine Gruppe",
    "deines": "deiner Gruppe",
    "den_anderen": "die andere Gruppe",
    "der_andere": "die andere Gruppe",
    "diese": "diese Gruppe",
    "diesem": "dieser Gruppe",
    "diesen": "diese Gruppe",
    "dieses": "dieser Gruppe",
    "dv_Akk": "Den Dachverband",
    "dv_Beim": "Beim Dachverband",
    "dv_Beim_anderen": "Beim anderen Dachverband",
    "dv_Dat": "Dem Dachverband",
    "dv_Deinem": "Deinem Dachverband",
    "dv_Deinen": "Deinen Dachverband",
    "dv_Deines": "Deines Dachverbands",
    "dv_Den_anderen": "Den anderen Dachverband",
    "dv_Der_andere": "Der andere Dachverband",
    "dv_Diese": "Dieser Dachverband",
    "dv_Diesem": "Diesem Dachverband",
    "dv_Diesen": "Diesen Dachverband",
    "dv_Dieses": "Dieses Dachverbands",
    "dv_Ein": "Ein Dachverband",
    "dv_Ein_anderer": "Ein anderer Dachverband",
    "dv_Einem": "Einem Dachverband",
    "dv_Einem_anderen": "Einem anderen Dachverband",
    "dv_Einen": "Einen Dachverband",
    "dv_Einen_anderen": "Einen anderen Dachverband",
    "dv_Eines": "Eines Dachverbands",
    "dv_Eines_anderen": "Eines anderen Dachverbands",
    "dv_Gen": "Des Dachverbands",
    "dv_Ihrem": "Ihrem Dachverband",
    "dv_Ihren": "Ihren Dachverband",
    "dv_Ihres": "Ihres Dachverbands",
    "dv_Im": "Im Dachverband",
    "dv_Kein": "Kein Dachverband",
    "dv_Nom": "Der Dachverband",
    "dv_Sg": "Dachverband",
    "dv_Sg_gen": "Dachverbands",
    "dv_Unser": "Unser Dachverband",
    "dv_Vom": "Vom Dachverband",
    "dv_Zum": "Zum Dachverband",
    "dv_adj": "er",
    "dv_akk": "den Dachverband",
    "dv_beim": "beim Dachverband",
    "dv_beim_anderen": "beim anderen Dachverband",
    "dv_dat": "dem Dachverband",
    "dv_deinem": "deinem Dachverband",
    "dv_deinen": "deinen Dachverband",
    "dv_deines": "deines Dachverbands",
    "dv_den_anderen": "den anderen Dachverband",
    "dv_der_andere": "der andere Dachverband",
    "dv_diese": "dieser Dachverband",
    "dv_diesem": "diesem Dachverband",
    "dv_diesen": "diesen Dachverband",
    "dv_dieses": "dieses Dachverbands",
    "dv_ein": "ein Dachverband",
    "dv_ein_anderer": "ein anderer Dachverband",
    "dv_einem": "einem Dachverband",
    "dv_einem_anderen": "einem anderen Dachverband",
    "dv_einen": "einen Dachverband",
    "dv_einen_anderen": "einen anderen Dachverband",
    "dv_eines": "eines Dachverbands",
    "dv_eines_anderen": "eines anderen Dachverbands",
    "dv_gen": "des Dachverbands",
    "dv_gender": "m",
    "dv_has": "",
    "dv_ihrem": "ihrem Dachverband",
    "dv_ihren": "ihren Dachverband",
    "dv_ihres": "ihres Dachverbands",
    "dv_im": "im Dachverband",
    "dv_kein": "kein Dachverband",
    "dv_nom": "der Dachverband",
    "dv_sg": "Dachverband",
    "dv_sg_gen": "Dachverbands",
    "dv_unser": "unser Dachverband",
    "dv_vom": "vom Dachverband",
    "dv_zum": "zum Dachverband",
    "e_Akk": "Den Zug",
    "e_Beim": "Beim Zug",
    "e_Beim_anderen": "Beim anderen Zug",
    "e_Dat": "Dem Zug",
    "e_Deinem": "Deinem Zug",
    "e_Deinen": "Deinen Zug",
    "e_Deines": "Deines Zugs",
    "e_Den_anderen": "Den anderen Zug",
    "e_Der_andere": "Der andere Zug",
    "e_Diese": "Dieser Zug",
    "e_Diesem": "Diesem Zug",
    "e_Diesen": "Diesen Zug",
    "e_Dieses": "Dieses Zugs",
    "e_Ein": "Ein Zug",
    "e_Ein_anderer": "Ein anderer Zug",
    "e_Einem": "Einem Zug",
    "e_Einem_anderen": "Einem anderen Zug",
    "e_Einen": "Einen Zug",
    "e_Einen_anderen": "Einen anderen Zug",
    "e_Eines": "Eines Zugs",
    "e_Eines_anderen": "Eines anderen Zugs",
    "e_Gen": "Des Zugs",
    "e_Ihrem": "Ihrem Zug",
    "e_Ihren": "Ihren Zug",
    "e_Ihres": "Ihres Zugs",
    "e_Im": "Im Zug",
    "e_Kein": "Kein Zug",
    "e_Nom": "Der Zug",
    "e_Pl": "Züge",
    "e_Pl_dat": "Zügen",
    "e_Sg": "Zug",
    "e_Sg_gen": "Zugs",
    "e_Unser": "Unser Zug",
    "e_Vom": "Vom Zug",
    "e_Zum": "Zum Zug",
    "e_adj": "er",
    "e_akk": "den Zug",
    "e_beim": "beim Zug",
    "e_beim_anderen": "beim anderen Zug",
    "e_dat": "dem Zug",
    "e_deinem": "deinem Zug",
    "e_deinen": "deinen Zug",
    "e_deines": "deines Zugs",
    "e_den_anderen": "den anderen Zug",
    "e_der_andere": "der andere Zug",
    "e_diese": "dieser Zug",
    "e_diesem": "diesem Zug",
    "e_diesen": "diesen Zug",
    "e_dieses": "dieses Zugs",
    "e_ein": "ein Zug",
    "e_ein_anderer": "ein anderer Zug",
    "e_einem": "einem Zug",
    "e_einem_anderen": "einem anderen Zug",
    "e_einen": "einen Zug",
    "e_einen_anderen": "einen anderen Zug",
    "e_eines": "eines Zugs",
    "e_eines_anderen": "eines anderen Zugs",
    "e_gen": "des Zugs",
    "e_gender": "m",
    "e_ihrem": "ihrem Zug",
    "e_ihren": "ihren Zug",
    "e_ihres": "ihres Zugs",
    "e_im": "im Zug",
    "e_kein": "kein Zug",
    "e_nom": "der Zug",
    "e_pl": "Züge",
    "e_pl_dat": "Zügen",
    "e_sg": "Zug",
    "e_sg_gen": "Zugs",
    "e_unser": "unser Zug",
    "e_vom": "vom Zug",
    "e_zum": "zum Zug",
    "ein": "eine Gruppe",
    "ein_anderer": "eine andere Gruppe",
    "einem": "einer Gruppe",
    "einem_anderen": "einer anderen Gruppe",
    "einen": "eine Gruppe",
    "einen_anderen": "eine andere Gruppe",
    "eines": "einer Gruppe",
    "eines_anderen": "einer anderen Gruppe",
    "gen": "der Gruppe",
    "gender": "f",
    "ihrem": "ihrer Gruppe",
    "ihren": "ihre Gruppe",
    "ihres": "ihrer Gruppe",
    "im": "in der Gruppe",
    "kein": "keine Gruppe",
    "nom": "die Gruppe",
    "pl": "Gruppen",
    "pl_dat": "Gruppen",
    "sg": "Gruppe",
    "sg_gen": "Gruppe",
    "unser": "unsere Gruppe",
    "vom": "von der Gruppe",
    "zum": "zur Gruppe"
   },
   "date_precision": "",
   "department_label": "Gruppe",
   "department_label_en": "",
   "department_label_gender": "f",
   "department_label_genitive": "",
   "department_label_plural": "Gruppen",
   "department_label_plural_en": "",
   "depth": 1,
   "display_name": "Reiterzug Steigbügel",
   "effective_theme": {
    "accent": "#c8a13a",
    "gradients": [],
    "inherited_from": {
     "colors": "Schützenverein Musterstadt 1823 e.V.",
     "logo": null
    },
    "logo_dark_url": null,
    "logo_url": null,
    "on_accent": "#1d2421",
    "on_primary": "#ffffff",
    "palette": [
     {
      "color": "#14365d",
      "name": "",
      "on_color": "#ffffff",
      "use": ""
     },
     {
      "color": "#c8a13a",
      "name": "",
      "on_color": "#1d2421",
      "use": ""
     }
    ],
    "palette_roles": {},
    "palette_roles_in_app": false,
    "primary": "#14365d"
   },
   "extra_colors": [],
   "fee_exempt": false,
   "fiscal_start_day": 1,
   "fiscal_start_month": 1,
   "founding_year": 1965,
   "gradients": [],
   "id": 3860,
   "is_active": true,
   "is_remote": false,
   "label": "Zug",
   "label_en": "Platoon",
   "label_gender": "m",
   "label_plural": "Züge",
   "label_plural_en": "Platoons",
   "logo_dark_url": null,
   "logo_url": null,
   "member_count": 7,
   "name": "Reiterzug Steigbügel",
   "own_website": false,
   "own_workspace": false,
   "palette_roles": {},
   "palette_roles_in_app": false,
   "parent_unit": 3859,
   "path": "Reiterkorps › Reiterzug Steigbügel",
   "primary_color": "",
   "primary_color_name": "",
   "primary_color_use": "",
   "roles": [
    {
     "contact_email": "",
     "department": 3860,
     "holders": [
      {
       "id": 11457,
       "membership": 38113,
       "name": "Sven Exemplarius",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 11528,
     "name": "Oberleutnant",
     "on_letterhead": false,
     "on_website": true,
     "permissions": [],
     "position": 1,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 3860,
     "holders": [
      {
       "id": 11458,
       "membership": 38114,
       "name": "Paul Entwurfner",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 11529,
     "name": "Leutnant",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 2,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 3860,
     "holders": [
      {
       "id": 11459,
       "membership": 38115,
       "name": "Nils Musterkötter",
       "valid_from": "2016-11-01"
      }
     ],
     "id": 11530,
     "name": "Spieß",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 3,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 3860,
     "holders": [
      {
       "id": 11460,
       "membership": 38116,
       "name": "Carsten Schablonenkamp",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 11531,
     "name": "Kassierer",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 4,
     "version": 1
    }
   ],
   "self_managed": false,
   "short_name": "",
   "sort_order": 1,
   "tax_independent": false,
   "unit_hidden_modules": [],
   "website": "",
   "website_image_custom": false,
   "website_image_url": null,
   "website_on_site": false
  },
  {
   "accent_color": "",
   "accent_color_name": "",
   "accent_color_use": "",
   "child_terms": {
    "Akk": "Die Gruppe",
    "Beim": "Bei der Gruppe",
    "Beim_anderen": "Bei der anderen Gruppe",
    "Dat": "Der Gruppe",
    "Deinem": "Deiner Gruppe",
    "Deinen": "Deine Gruppe",
    "Deines": "Deiner Gruppe",
    "Den_anderen": "Die andere Gruppe",
    "Der_andere": "Die andere Gruppe",
    "Diese": "Diese Gruppe",
    "Diesem": "Dieser Gruppe",
    "Diesen": "Diese Gruppe",
    "Dieses": "Dieser Gruppe",
    "Ein": "Eine Gruppe",
    "Ein_anderer": "Eine andere Gruppe",
    "Einem": "Einer Gruppe",
    "Einem_anderen": "Einer anderen Gruppe",
    "Einen": "Eine Gruppe",
    "Einen_anderen": "Eine andere Gruppe",
    "Eines": "Einer Gruppe",
    "Eines_anderen": "Einer anderen Gruppe",
    "Gen": "Der Gruppe",
    "Ihrem": "Ihrer Gruppe",
    "Ihren": "Ihre Gruppe",
    "Ihres": "Ihrer Gruppe",
    "Im": "In der Gruppe",
    "Kein": "Keine Gruppe",
    "Nom": "Die Gruppe",
    "Pl": "Gruppen",
    "Pl_dat": "Gruppen",
    "Sg": "Gruppe",
    "Sg_gen": "Gruppe",
    "Unser": "Unsere Gruppe",
    "Vom": "Von der Gruppe",
    "Zum": "Zur Gruppe",
    "adj": "e",
    "akk": "die Gruppe",
    "beim": "bei der Gruppe",
    "beim_anderen": "bei der anderen Gruppe",
    "dat": "der Gruppe",
    "deinem": "deiner Gruppe",
    "deinen": "deine Gruppe",
    "deines": "deiner Gruppe",
    "den_anderen": "die andere Gruppe",
    "der_andere": "die andere Gruppe",
    "diese": "diese Gruppe",
    "diesem": "dieser Gruppe",
    "diesen": "diese Gruppe",
    "dieses": "dieser Gruppe",
    "dv_Akk": "Den Dachverband",
    "dv_Beim": "Beim Dachverband",
    "dv_Beim_anderen": "Beim anderen Dachverband",
    "dv_Dat": "Dem Dachverband",
    "dv_Deinem": "Deinem Dachverband",
    "dv_Deinen": "Deinen Dachverband",
    "dv_Deines": "Deines Dachverbands",
    "dv_Den_anderen": "Den anderen Dachverband",
    "dv_Der_andere": "Der andere Dachverband",
    "dv_Diese": "Dieser Dachverband",
    "dv_Diesem": "Diesem Dachverband",
    "dv_Diesen": "Diesen Dachverband",
    "dv_Dieses": "Dieses Dachverbands",
    "dv_Ein": "Ein Dachverband",
    "dv_Ein_anderer": "Ein anderer Dachverband",
    "dv_Einem": "Einem Dachverband",
    "dv_Einem_anderen": "Einem anderen Dachverband",
    "dv_Einen": "Einen Dachverband",
    "dv_Einen_anderen": "Einen anderen Dachverband",
    "dv_Eines": "Eines Dachverbands",
    "dv_Eines_anderen": "Eines anderen Dachverbands",
    "dv_Gen": "Des Dachverbands",
    "dv_Ihrem": "Ihrem Dachverband",
    "dv_Ihren": "Ihren Dachverband",
    "dv_Ihres": "Ihres Dachverbands",
    "dv_Im": "Im Dachverband",
    "dv_Kein": "Kein Dachverband",
    "dv_Nom": "Der Dachverband",
    "dv_Sg": "Dachverband",
    "dv_Sg_gen": "Dachverbands",
    "dv_Unser": "Unser Dachverband",
    "dv_Vom": "Vom Dachverband",
    "dv_Zum": "Zum Dachverband",
    "dv_adj": "er",
    "dv_akk": "den Dachverband",
    "dv_beim": "beim Dachverband",
    "dv_beim_anderen": "beim anderen Dachverband",
    "dv_dat": "dem Dachverband",
    "dv_deinem": "deinem Dachverband",
    "dv_deinen": "deinen Dachverband",
    "dv_deines": "deines Dachverbands",
    "dv_den_anderen": "den anderen Dachverband",
    "dv_der_andere": "der andere Dachverband",
    "dv_diese": "dieser Dachverband",
    "dv_diesem": "diesem Dachverband",
    "dv_diesen": "diesen Dachverband",
    "dv_dieses": "dieses Dachverbands",
    "dv_ein": "ein Dachverband",
    "dv_ein_anderer": "ein anderer Dachverband",
    "dv_einem": "einem Dachverband",
    "dv_einem_anderen": "einem anderen Dachverband",
    "dv_einen": "einen Dachverband",
    "dv_einen_anderen": "einen anderen Dachverband",
    "dv_eines": "eines Dachverbands",
    "dv_eines_anderen": "eines anderen Dachverbands",
    "dv_gen": "des Dachverbands",
    "dv_gender": "m",
    "dv_has": "",
    "dv_ihrem": "ihrem Dachverband",
    "dv_ihren": "ihren Dachverband",
    "dv_ihres": "ihres Dachverbands",
    "dv_im": "im Dachverband",
    "dv_kein": "kein Dachverband",
    "dv_nom": "der Dachverband",
    "dv_sg": "Dachverband",
    "dv_sg_gen": "Dachverbands",
    "dv_unser": "unser Dachverband",
    "dv_vom": "vom Dachverband",
    "dv_zum": "zum Dachverband",
    "e_Akk": "Den Zug",
    "e_Beim": "Beim Zug",
    "e_Beim_anderen": "Beim anderen Zug",
    "e_Dat": "Dem Zug",
    "e_Deinem": "Deinem Zug",
    "e_Deinen": "Deinen Zug",
    "e_Deines": "Deines Zugs",
    "e_Den_anderen": "Den anderen Zug",
    "e_Der_andere": "Der andere Zug",
    "e_Diese": "Dieser Zug",
    "e_Diesem": "Diesem Zug",
    "e_Diesen": "Diesen Zug",
    "e_Dieses": "Dieses Zugs",
    "e_Ein": "Ein Zug",
    "e_Ein_anderer": "Ein anderer Zug",
    "e_Einem": "Einem Zug",
    "e_Einem_anderen": "Einem anderen Zug",
    "e_Einen": "Einen Zug",
    "e_Einen_anderen": "Einen anderen Zug",
    "e_Eines": "Eines Zugs",
    "e_Eines_anderen": "Eines anderen Zugs",
    "e_Gen": "Des Zugs",
    "e_Ihrem": "Ihrem Zug",
    "e_Ihren": "Ihren Zug",
    "e_Ihres": "Ihres Zugs",
    "e_Im": "Im Zug",
    "e_Kein": "Kein Zug",
    "e_Nom": "Der Zug",
    "e_Pl": "Züge",
    "e_Pl_dat": "Zügen",
    "e_Sg": "Zug",
    "e_Sg_gen": "Zugs",
    "e_Unser": "Unser Zug",
    "e_Vom": "Vom Zug",
    "e_Zum": "Zum Zug",
    "e_adj": "er",
    "e_akk": "den Zug",
    "e_beim": "beim Zug",
    "e_beim_anderen": "beim anderen Zug",
    "e_dat": "dem Zug",
    "e_deinem": "deinem Zug",
    "e_deinen": "deinen Zug",
    "e_deines": "deines Zugs",
    "e_den_anderen": "den anderen Zug",
    "e_der_andere": "der andere Zug",
    "e_diese": "dieser Zug",
    "e_diesem": "diesem Zug",
    "e_diesen": "diesen Zug",
    "e_dieses": "dieses Zugs",
    "e_ein": "ein Zug",
    "e_ein_anderer": "ein anderer Zug",
    "e_einem": "einem Zug",
    "e_einem_anderen": "einem anderen Zug",
    "e_einen": "einen Zug",
    "e_einen_anderen": "einen anderen Zug",
    "e_eines": "eines Zugs",
    "e_eines_anderen": "eines anderen Zugs",
    "e_gen": "des Zugs",
    "e_gender": "m",
    "e_ihrem": "ihrem Zug",
    "e_ihren": "ihren Zug",
    "e_ihres": "ihres Zugs",
    "e_im": "im Zug",
    "e_kein": "kein Zug",
    "e_nom": "der Zug",
    "e_pl": "Züge",
    "e_pl_dat": "Zügen",
    "e_sg": "Zug",
    "e_sg_gen": "Zugs",
    "e_unser": "unser Zug",
    "e_vom": "vom Zug",
    "e_zum": "zum Zug",
    "ein": "eine Gruppe",
    "ein_anderer": "eine andere Gruppe",
    "einem": "einer Gruppe",
    "einem_anderen": "einer anderen Gruppe",
    "einen": "eine Gruppe",
    "einen_anderen": "eine andere Gruppe",
    "eines": "einer Gruppe",
    "eines_anderen": "einer anderen Gruppe",
    "gen": "der Gruppe",
    "gender": "f",
    "ihrem": "ihrer Gruppe",
    "ihren": "ihre Gruppe",
    "ihres": "ihrer Gruppe",
    "im": "in der Gruppe",
    "kein": "keine Gruppe",
    "nom": "die Gruppe",
    "pl": "Gruppen",
    "pl_dat": "Gruppen",
    "sg": "Gruppe",
    "sg_gen": "Gruppe",
    "unser": "unsere Gruppe",
    "vom": "von der Gruppe",
    "zum": "zur Gruppe"
   },
   "date_precision": "",
   "department_label": "Gruppe",
   "department_label_en": "",
   "department_label_gender": "f",
   "department_label_genitive": "",
   "department_label_plural": "Gruppen",
   "department_label_plural_en": "",
   "depth": 1,
   "display_name": "Reiterzug Hufeisen",
   "effective_theme": {
    "accent": "#c8a13a",
    "gradients": [],
    "inherited_from": {
     "colors": "Schützenverein Musterstadt 1823 e.V.",
     "logo": null
    },
    "logo_dark_url": null,
    "logo_url": null,
    "on_accent": "#1d2421",
    "on_primary": "#ffffff",
    "palette": [
     {
      "color": "#14365d",
      "name": "",
      "on_color": "#ffffff",
      "use": ""
     },
     {
      "color": "#c8a13a",
      "name": "",
      "on_color": "#1d2421",
      "use": ""
     }
    ],
    "palette_roles": {},
    "palette_roles_in_app": false,
    "primary": "#14365d"
   },
   "extra_colors": [],
   "fee_exempt": false,
   "fiscal_start_day": 1,
   "fiscal_start_month": 1,
   "founding_year": 1975,
   "gradients": [],
   "id": 3861,
   "is_active": true,
   "is_remote": false,
   "label": "Zug",
   "label_en": "Platoon",
   "label_gender": "m",
   "label_plural": "Züge",
   "label_plural_en": "Platoons",
   "logo_dark_url": null,
   "logo_url": null,
   "member_count": 14,
   "name": "Reiterzug Hufeisen",
   "own_website": false,
   "own_workspace": false,
   "palette_roles": {},
   "palette_roles_in_app": false,
   "parent_unit": 3859,
   "path": "Reiterkorps › Reiterzug Hufeisen",
   "primary_color": "",
   "primary_color_name": "",
   "primary_color_use": "",
   "roles": [
    {
     "contact_email": "",
     "department": 3861,
     "holders": [
      {
       "id": 11461,
       "membership": 38117,
       "name": "Paula Testermann",
       "valid_from": "2023-02-01"
      }
     ],
     "id": 11532,
     "name": "Oberleutnant",
     "on_letterhead": false,
     "on_website": true,
     "permissions": [],
     "position": 1,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 3861,
     "holders": [
      {
       "id": 11462,
       "membership": 38118,
       "name": "Timo Probandt",
       "valid_from": "2025-08-01"
      }
     ],
     "id": 11533,
     "name": "Leutnant",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 2,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 3861,
     "holders": [
      {
       "id": 11463,
       "membership": 38119,
       "name": "Dennis Beispielhoff",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 11534,
     "name": "Spieß",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 3,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 3861,
     "holders": [
      {
       "id": 11464,
       "membership": 38120,
       "name": "Malte Exemplarius",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 11535,
     "name": "Kassierer",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 4,
     "version": 1
    }
   ],
   "self_managed": false,
   "short_name": "",
   "sort_order": 2,
   "tax_independent": false,
   "unit_hidden_modules": [],
   "website": "",
   "website_image_custom": false,
   "website_image_url": null,
   "website_on_site": false
  },
  {
   "accent_color": "",
   "accent_color_name": "",
   "accent_color_use": "",
   "child_terms": {
    "Akk": "Den Zug",
    "Beim": "Beim Zug",
    "Beim_anderen": "Beim anderen Zug",
    "Dat": "Dem Zug",
    "Deinem": "Deinem Zug",
    "Deinen": "Deinen Zug",
    "Deines": "Deines Zugs",
    "Den_anderen": "Den anderen Zug",
    "Der_andere": "Der andere Zug",
    "Diese": "Dieser Zug",
    "Diesem": "Diesem Zug",
    "Diesen": "Diesen Zug",
    "Dieses": "Dieses Zugs",
    "Ein": "Ein Zug",
    "Ein_anderer": "Ein anderer Zug",
    "Einem": "Einem Zug",
    "Einem_anderen": "Einem anderen Zug",
    "Einen": "Einen Zug",
    "Einen_anderen": "Einen anderen Zug",
    "Eines": "Eines Zugs",
    "Eines_anderen": "Eines anderen Zugs",
    "Gen": "Des Zugs",
    "Ihrem": "Ihrem Zug",
    "Ihren": "Ihren Zug",
    "Ihres": "Ihres Zugs",
    "Im": "Im Zug",
    "Kein": "Kein Zug",
    "Nom": "Der Zug",
    "Pl": "Züge",
    "Pl_dat": "Zügen",
    "Sg": "Zug",
    "Sg_gen": "Zugs",
    "Unser": "Unser Zug",
    "Vom": "Vom Zug",
    "Zum": "Zum Zug",
    "adj": "er",
    "akk": "den Zug",
    "beim": "beim Zug",
    "beim_anderen": "beim anderen Zug",
    "dat": "dem Zug",
    "deinem": "deinem Zug",
    "deinen": "deinen Zug",
    "deines": "deines Zugs",
    "den_anderen": "den anderen Zug",
    "der_andere": "der andere Zug",
    "diese": "dieser Zug",
    "diesem": "diesem Zug",
    "diesen": "diesen Zug",
    "dieses": "dieses Zugs",
    "dv_Akk": "Den Dachverband",
    "dv_Beim": "Beim Dachverband",
    "dv_Beim_anderen": "Beim anderen Dachverband",
    "dv_Dat": "Dem Dachverband",
    "dv_Deinem": "Deinem Dachverband",
    "dv_Deinen": "Deinen Dachverband",
    "dv_Deines": "Deines Dachverbands",
    "dv_Den_anderen": "Den anderen Dachverband",
    "dv_Der_andere": "Der andere Dachverband",
    "dv_Diese": "Dieser Dachverband",
    "dv_Diesem": "Diesem Dachverband",
    "dv_Diesen": "Diesen Dachverband",
    "dv_Dieses": "Dieses Dachverbands",
    "dv_Ein": "Ein Dachverband",
    "dv_Ein_anderer": "Ein anderer Dachverband",
    "dv_Einem": "Einem Dachverband",
    "dv_Einem_anderen": "Einem anderen Dachverband",
    "dv_Einen": "Einen Dachverband",
    "dv_Einen_anderen": "Einen anderen Dachverband",
    "dv_Eines": "Eines Dachverbands",
    "dv_Eines_anderen": "Eines anderen Dachverbands",
    "dv_Gen": "Des Dachverbands",
    "dv_Ihrem": "Ihrem Dachverband",
    "dv_Ihren": "Ihren Dachverband",
    "dv_Ihres": "Ihres Dachverbands",
    "dv_Im": "Im Dachverband",
    "dv_Kein": "Kein Dachverband",
    "dv_Nom": "Der Dachverband",
    "dv_Sg": "Dachverband",
    "dv_Sg_gen": "Dachverbands",
    "dv_Unser": "Unser Dachverband",
    "dv_Vom": "Vom Dachverband",
    "dv_Zum": "Zum Dachverband",
    "dv_adj": "er",
    "dv_akk": "den Dachverband",
    "dv_beim": "beim Dachverband",
    "dv_beim_anderen": "beim anderen Dachverband",
    "dv_dat": "dem Dachverband",
    "dv_deinem": "deinem Dachverband",
    "dv_deinen": "deinen Dachverband",
    "dv_deines": "deines Dachverbands",
    "dv_den_anderen": "den anderen Dachverband",
    "dv_der_andere": "der andere Dachverband",
    "dv_diese": "dieser Dachverband",
    "dv_diesem": "diesem Dachverband",
    "dv_diesen": "diesen Dachverband",
    "dv_dieses": "dieses Dachverbands",
    "dv_ein": "ein Dachverband",
    "dv_ein_anderer": "ein anderer Dachverband",
    "dv_einem": "einem Dachverband",
    "dv_einem_anderen": "einem anderen Dachverband",
    "dv_einen": "einen Dachverband",
    "dv_einen_anderen": "einen anderen Dachverband",
    "dv_eines": "eines Dachverbands",
    "dv_eines_anderen": "eines anderen Dachverbands",
    "dv_gen": "des Dachverbands",
    "dv_gender": "m",
    "dv_has": "",
    "dv_ihrem": "ihrem Dachverband",
    "dv_ihren": "ihren Dachverband",
    "dv_ihres": "ihres Dachverbands",
    "dv_im": "im Dachverband",
    "dv_kein": "kein Dachverband",
    "dv_nom": "der Dachverband",
    "dv_sg": "Dachverband",
    "dv_sg_gen": "Dachverbands",
    "dv_unser": "unser Dachverband",
    "dv_vom": "vom Dachverband",
    "dv_zum": "zum Dachverband",
    "e_Akk": "Das Korps",
    "e_Beim": "Beim Korps",
    "e_Beim_anderen": "Beim anderen Korps",
    "e_Dat": "Dem Korps",
    "e_Deinem": "Deinem Korps",
    "e_Deinen": "Dein Korps",
    "e_Deines": "Deines des Korps",
    "e_Den_anderen": "Das andere Korps",
    "e_Der_andere": "Das andere Korps",
    "e_Diese": "Dieses Korps",
    "e_Diesem": "Diesem Korps",
    "e_Diesen": "Dieses Korps",
    "e_Dieses": "Dieses des Korps",
    "e_Ein": "Ein Korps",
    "e_Ein_anderer": "Ein anderes Korps",
    "e_Einem": "Einem Korps",
    "e_Einem_anderen": "Einem anderen Korps",
    "e_Einen": "Ein Korps",
    "e_Einen_anderen": "Ein anderes Korps",
    "e_Eines": "Eines des Korps",
    "e_Eines_anderen": "Eines anderen des Korps",
    "e_Gen": "Des des Korps",
    "e_Ihrem": "Ihrem Korps",
    "e_Ihren": "Ihr Korps",
    "e_Ihres": "Ihres des Korps",
    "e_Im": "Im Korps",
    "e_Kein": "Kein Korps",
    "e_Nom": "Das Korps",
    "e_Pl": "Korps",
    "e_Pl_dat": "Korps",
    "e_Sg": "Korps",
    "e_Sg_gen": "Des Korps",
    "e_Unser": "Unser Korps",
    "e_Vom": "Vom Korps",
    "e_Zum": "Zum Korps",
    "e_adj": "es",
    "e_akk": "das Korps",
    "e_beim": "beim Korps",
    "e_beim_anderen": "beim anderen Korps",
    "e_dat": "dem Korps",
    "e_deinem": "deinem Korps",
    "e_deinen": "dein Korps",
    "e_deines": "deines des Korps",
    "e_den_anderen": "das andere Korps",
    "e_der_andere": "das andere Korps",
    "e_diese": "dieses Korps",
    "e_diesem": "diesem Korps",
    "e_diesen": "dieses Korps",
    "e_dieses": "dieses des Korps",
    "e_ein": "ein Korps",
    "e_ein_anderer": "ein anderes Korps",
    "e_einem": "einem Korps",
    "e_einem_anderen": "einem anderen Korps",
    "e_einen": "ein Korps",
    "e_einen_anderen": "ein anderes Korps",
    "e_eines": "eines des Korps",
    "e_eines_anderen": "eines anderen des Korps",
    "e_gen": "des des Korps",
    "e_gender": "n",
    "e_ihrem": "ihrem Korps",
    "e_ihren": "ihr Korps",
    "e_ihres": "ihres des Korps",
    "e_im": "im Korps",
    "e_kein": "kein Korps",
    "e_nom": "das Korps",
    "e_pl": "Korps",
    "e_pl_dat": "Korps",
    "e_sg": "Korps",
    "e_sg_gen": "des Korps",
    "e_unser": "unser Korps",
    "e_vom": "vom Korps",
    "e_zum": "zum Korps",
    "ein": "ein Zug",
    "ein_anderer": "ein anderer Zug",
    "einem": "einem Zug",
    "einem_anderen": "einem anderen Zug",
    "einen": "einen Zug",
    "einen_anderen": "einen anderen Zug",
    "eines": "eines Zugs",
    "eines_anderen": "eines anderen Zugs",
    "gen": "des Zugs",
    "gender": "m",
    "ihrem": "ihrem Zug",
    "ihren": "ihren Zug",
    "ihres": "ihres Zugs",
    "im": "im Zug",
    "kein": "kein Zug",
    "nom": "der Zug",
    "pl": "Züge",
    "pl_dat": "Zügen",
    "sg": "Zug",
    "sg_gen": "Zugs",
    "unser": "unser Zug",
    "vom": "vom Zug",
    "zum": "zum Zug"
   },
   "date_precision": "",
   "department_label": "Zug",
   "department_label_en": "Platoon",
   "department_label_gender": "m",
   "department_label_genitive": "",
   "department_label_plural": "Züge",
   "department_label_plural_en": "Platoons",
   "depth": 0,
   "display_name": "Scheibe",
   "effective_theme": {
    "accent": "#c8a13a",
    "gradients": [],
    "inherited_from": {
     "colors": "Schützenverein Musterstadt 1823 e.V.",
     "logo": null
    },
    "logo_dark_url": null,
    "logo_url": null,
    "on_accent": "#1d2421",
    "on_primary": "#ffffff",
    "palette": [
     {
      "color": "#14365d",
      "name": "",
      "on_color": "#ffffff",
      "use": ""
     },
     {
      "color": "#c8a13a",
      "name": "",
      "on_color": "#1d2421",
      "use": ""
     }
    ],
    "palette_roles": {},
    "palette_roles_in_app": false,
    "primary": "#14365d"
   },
   "extra_colors": [],
   "fee_exempt": false,
   "fiscal_start_day": 1,
   "fiscal_start_month": 1,
   "founding_year": 1978,
   "gradients": [],
   "id": 3862,
   "is_active": true,
   "is_remote": false,
   "label": "Korps",
   "label_en": "Corps",
   "label_gender": "n",
   "label_plural": "Korps",
   "label_plural_en": "Corps",
   "logo_dark_url": null,
   "logo_url": null,
   "member_count": 0,
   "name": "Scheibenschützen",
   "own_website": false,
   "own_workspace": false,
   "palette_roles": {},
   "palette_roles_in_app": false,
   "parent_unit": null,
   "path": "Scheibenschützen",
   "primary_color": "",
   "primary_color_name": "",
   "primary_color_use": "",
   "roles": [
    {
     "contact_email": "",
     "department": 3862,
     "holders": [
      {
       "id": 11465,
       "membership": 38131,
       "name": "Frieda Schablonenkamp",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 11536,
     "name": "Major",
     "on_letterhead": false,
     "on_website": true,
     "permissions": [
      "billing.view",
      "circulars.edit",
      "circulars.view",
      "docs.edit",
      "docs.view",
      "entries.edit",
      "entries.view",
      "events.edit",
      "events.view",
      "export.lists",
      "members.edit",
      "members.view"
     ],
     "position": 1,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 3862,
     "holders": [
      {
       "id": 11466,
       "membership": 38132,
       "name": "Yannick Pseudonymer",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 11537,
     "name": "Adjutant",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [
      "entries.edit",
      "entries.view",
      "events.edit",
      "events.view",
      "members.view"
     ],
     "position": 2,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 3862,
     "holders": [
      {
       "id": 11467,
       "membership": 38133,
       "name": "Malte Probst-Erfunden",
       "valid_from": "2017-09-01"
      }
     ],
     "id": 11538,
     "name": "Fahnenträger",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 3,
     "version": 1
    }
   ],
   "self_managed": true,
   "short_name": "Scheibe",
   "sort_order": 6,
   "tax_independent": false,
   "unit_hidden_modules": [],
   "website": "",
   "website_image_custom": false,
   "website_image_url": null,
   "website_on_site": false
  },
  {
   "accent_color": "",
   "accent_color_name": "",
   "accent_color_use": "",
   "child_terms": {
    "Akk": "Die Gruppe",
    "Beim": "Bei der Gruppe",
    "Beim_anderen": "Bei der anderen Gruppe",
    "Dat": "Der Gruppe",
    "Deinem": "Deiner Gruppe",
    "Deinen": "Deine Gruppe",
    "Deines": "Deiner Gruppe",
    "Den_anderen": "Die andere Gruppe",
    "Der_andere": "Die andere Gruppe",
    "Diese": "Diese Gruppe",
    "Diesem": "Dieser Gruppe",
    "Diesen": "Diese Gruppe",
    "Dieses": "Dieser Gruppe",
    "Ein": "Eine Gruppe",
    "Ein_anderer": "Eine andere Gruppe",
    "Einem": "Einer Gruppe",
    "Einem_anderen": "Einer anderen Gruppe",
    "Einen": "Eine Gruppe",
    "Einen_anderen": "Eine andere Gruppe",
    "Eines": "Einer Gruppe",
    "Eines_anderen": "Einer anderen Gruppe",
    "Gen": "Der Gruppe",
    "Ihrem": "Ihrer Gruppe",
    "Ihren": "Ihre Gruppe",
    "Ihres": "Ihrer Gruppe",
    "Im": "In der Gruppe",
    "Kein": "Keine Gruppe",
    "Nom": "Die Gruppe",
    "Pl": "Gruppen",
    "Pl_dat": "Gruppen",
    "Sg": "Gruppe",
    "Sg_gen": "Gruppe",
    "Unser": "Unsere Gruppe",
    "Vom": "Von der Gruppe",
    "Zum": "Zur Gruppe",
    "adj": "e",
    "akk": "die Gruppe",
    "beim": "bei der Gruppe",
    "beim_anderen": "bei der anderen Gruppe",
    "dat": "der Gruppe",
    "deinem": "deiner Gruppe",
    "deinen": "deine Gruppe",
    "deines": "deiner Gruppe",
    "den_anderen": "die andere Gruppe",
    "der_andere": "die andere Gruppe",
    "diese": "diese Gruppe",
    "diesem": "dieser Gruppe",
    "diesen": "diese Gruppe",
    "dieses": "dieser Gruppe",
    "dv_Akk": "Den Dachverband",
    "dv_Beim": "Beim Dachverband",
    "dv_Beim_anderen": "Beim anderen Dachverband",
    "dv_Dat": "Dem Dachverband",
    "dv_Deinem": "Deinem Dachverband",
    "dv_Deinen": "Deinen Dachverband",
    "dv_Deines": "Deines Dachverbands",
    "dv_Den_anderen": "Den anderen Dachverband",
    "dv_Der_andere": "Der andere Dachverband",
    "dv_Diese": "Dieser Dachverband",
    "dv_Diesem": "Diesem Dachverband",
    "dv_Diesen": "Diesen Dachverband",
    "dv_Dieses": "Dieses Dachverbands",
    "dv_Ein": "Ein Dachverband",
    "dv_Ein_anderer": "Ein anderer Dachverband",
    "dv_Einem": "Einem Dachverband",
    "dv_Einem_anderen": "Einem anderen Dachverband",
    "dv_Einen": "Einen Dachverband",
    "dv_Einen_anderen": "Einen anderen Dachverband",
    "dv_Eines": "Eines Dachverbands",
    "dv_Eines_anderen": "Eines anderen Dachverbands",
    "dv_Gen": "Des Dachverbands",
    "dv_Ihrem": "Ihrem Dachverband",
    "dv_Ihren": "Ihren Dachverband",
    "dv_Ihres": "Ihres Dachverbands",
    "dv_Im": "Im Dachverband",
    "dv_Kein": "Kein Dachverband",
    "dv_Nom": "Der Dachverband",
    "dv_Sg": "Dachverband",
    "dv_Sg_gen": "Dachverbands",
    "dv_Unser": "Unser Dachverband",
    "dv_Vom": "Vom Dachverband",
    "dv_Zum": "Zum Dachverband",
    "dv_adj": "er",
    "dv_akk": "den Dachverband",
    "dv_beim": "beim Dachverband",
    "dv_beim_anderen": "beim anderen Dachverband",
    "dv_dat": "dem Dachverband",
    "dv_deinem": "deinem Dachverband",
    "dv_deinen": "deinen Dachverband",
    "dv_deines": "deines Dachverbands",
    "dv_den_anderen": "den anderen Dachverband",
    "dv_der_andere": "der andere Dachverband",
    "dv_diese": "dieser Dachverband",
    "dv_diesem": "diesem Dachverband",
    "dv_diesen": "diesen Dachverband",
    "dv_dieses": "dieses Dachverbands",
    "dv_ein": "ein Dachverband",
    "dv_ein_anderer": "ein anderer Dachverband",
    "dv_einem": "einem Dachverband",
    "dv_einem_anderen": "einem anderen Dachverband",
    "dv_einen": "einen Dachverband",
    "dv_einen_anderen": "einen anderen Dachverband",
    "dv_eines": "eines Dachverbands",
    "dv_eines_anderen": "eines anderen Dachverbands",
    "dv_gen": "des Dachverbands",
    "dv_gender": "m",
    "dv_has": "",
    "dv_ihrem": "ihrem Dachverband",
    "dv_ihren": "ihren Dachverband",
    "dv_ihres": "ihres Dachverbands",
    "dv_im": "im Dachverband",
    "dv_kein": "kein Dachverband",
    "dv_nom": "der Dachverband",
    "dv_sg": "Dachverband",
    "dv_sg_gen": "Dachverbands",
    "dv_unser": "unser Dachverband",
    "dv_vom": "vom Dachverband",
    "dv_zum": "zum Dachverband",
    "e_Akk": "Den Zug",
    "e_Beim": "Beim Zug",
    "e_Beim_anderen": "Beim anderen Zug",
    "e_Dat": "Dem Zug",
    "e_Deinem": "Deinem Zug",
    "e_Deinen": "Deinen Zug",
    "e_Deines": "Deines Zugs",
    "e_Den_anderen": "Den anderen Zug",
    "e_Der_andere": "Der andere Zug",
    "e_Diese": "Dieser Zug",
    "e_Diesem": "Diesem Zug",
    "e_Diesen": "Diesen Zug",
    "e_Dieses": "Dieses Zugs",
    "e_Ein": "Ein Zug",
    "e_Ein_anderer": "Ein anderer Zug",
    "e_Einem": "Einem Zug",
    "e_Einem_anderen": "Einem anderen Zug",
    "e_Einen": "Einen Zug",
    "e_Einen_anderen": "Einen anderen Zug",
    "e_Eines": "Eines Zugs",
    "e_Eines_anderen": "Eines anderen Zugs",
    "e_Gen": "Des Zugs",
    "e_Ihrem": "Ihrem Zug",
    "e_Ihren": "Ihren Zug",
    "e_Ihres": "Ihres Zugs",
    "e_Im": "Im Zug",
    "e_Kein": "Kein Zug",
    "e_Nom": "Der Zug",
    "e_Pl": "Züge",
    "e_Pl_dat": "Zügen",
    "e_Sg": "Zug",
    "e_Sg_gen": "Zugs",
    "e_Unser": "Unser Zug",
    "e_Vom": "Vom Zug",
    "e_Zum": "Zum Zug",
    "e_adj": "er",
    "e_akk": "den Zug",
    "e_beim": "beim Zug",
    "e_beim_anderen": "beim anderen Zug",
    "e_dat": "dem Zug",
    "e_deinem": "deinem Zug",
    "e_deinen": "deinen Zug",
    "e_deines": "deines Zugs",
    "e_den_anderen": "den anderen Zug",
    "e_der_andere": "der andere Zug",
    "e_diese": "dieser Zug",
    "e_diesem": "diesem Zug",
    "e_diesen": "diesen Zug",
    "e_dieses": "dieses Zugs",
    "e_ein": "ein Zug",
    "e_ein_anderer": "ein anderer Zug",
    "e_einem": "einem Zug",
    "e_einem_anderen": "einem anderen Zug",
    "e_einen": "einen Zug",
    "e_einen_anderen": "einen anderen Zug",
    "e_eines": "eines Zugs",
    "e_eines_anderen": "eines anderen Zugs",
    "e_gen": "des Zugs",
    "e_gender": "m",
    "e_ihrem": "ihrem Zug",
    "e_ihren": "ihren Zug",
    "e_ihres": "ihres Zugs",
    "e_im": "im Zug",
    "e_kein": "kein Zug",
    "e_nom": "der Zug",
    "e_pl": "Züge",
    "e_pl_dat": "Zügen",
    "e_sg": "Zug",
    "e_sg_gen": "Zugs",
    "e_unser": "unser Zug",
    "e_vom": "vom Zug",
    "e_zum": "zum Zug",
    "ein": "eine Gruppe",
    "ein_anderer": "eine andere Gruppe",
    "einem": "einer Gruppe",
    "einem_anderen": "einer anderen Gruppe",
    "einen": "eine Gruppe",
    "einen_anderen": "eine andere Gruppe",
    "eines": "einer Gruppe",
    "eines_anderen": "einer anderen Gruppe",
    "gen": "der Gruppe",
    "gender": "f",
    "ihrem": "ihrer Gruppe",
    "ihren": "ihre Gruppe",
    "ihres": "ihrer Gruppe",
    "im": "in der Gruppe",
    "kein": "keine Gruppe",
    "nom": "die Gruppe",
    "pl": "Gruppen",
    "pl_dat": "Gruppen",
    "sg": "Gruppe",
    "sg_gen": "Gruppe",
    "unser": "unsere Gruppe",
    "vom": "von der Gruppe",
    "zum": "zur Gruppe"
   },
   "date_precision": "",
   "department_label": "Gruppe",
   "department_label_en": "",
   "department_label_gender": "f",
   "department_label_genitive": "",
   "department_label_plural": "Gruppen",
   "department_label_plural_en": "",
   "depth": 1,
   "display_name": "Zug Ins Schwarze",
   "effective_theme": {
    "accent": "#c8a13a",
    "gradients": [],
    "inherited_from": {
     "colors": "Schützenverein Musterstadt 1823 e.V.",
     "logo": null
    },
    "logo_dark_url": null,
    "logo_url": null,
    "on_accent": "#1d2421",
    "on_primary": "#ffffff",
    "palette": [
     {
      "color": "#14365d",
      "name": "",
      "on_color": "#ffffff",
      "use": ""
     },
     {
      "color": "#c8a13a",
      "name": "",
      "on_color": "#1d2421",
      "use": ""
     }
    ],
    "palette_roles": {},
    "palette_roles_in_app": false,
    "primary": "#14365d"
   },
   "extra_colors": [],
   "fee_exempt": false,
   "fiscal_start_day": 1,
   "fiscal_start_month": 1,
   "founding_year": 1988,
   "gradients": [],
   "id": 3863,
   "is_active": true,
   "is_remote": false,
   "label": "Zug",
   "label_en": "Platoon",
   "label_gender": "m",
   "label_plural": "Züge",
   "label_plural_en": "Platoons",
   "logo_dark_url": null,
   "logo_url": null,
   "member_count": 12,
   "name": "Zug Ins Schwarze",
   "own_website": false,
   "own_workspace": false,
   "palette_roles": {},
   "palette_roles_in_app": false,
   "parent_unit": 3862,
   "path": "Scheibenschützen › Zug Ins Schwarze",
   "primary_color": "",
   "primary_color_name": "",
   "primary_color_use": "",
   "roles": [
    {
     "contact_email": "",
     "department": 3863,
     "holders": [
      {
       "id": 11468,
       "membership": 38134,
       "name": "Anke Simulanski",
       "valid_from": "2023-03-01"
      }
     ],
     "id": 11539,
     "name": "Oberleutnant",
     "on_letterhead": false,
     "on_website": true,
     "permissions": [],
     "position": 1,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 3863,
     "holders": [
      {
       "id": 11469,
       "membership": 38135,
       "name": "Ulrich Vorlagenberg",
       "valid_from": "2022-03-01"
      }
     ],
     "id": 11540,
     "name": "Leutnant",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 2,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 3863,
     "holders": [
      {
       "id": 11470,
       "membership": 38136,
       "name": "Gregor Schablonenkamp",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 11541,
     "name": "Spieß",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 3,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 3863,
     "holders": [
      {
       "id": 11471,
       "membership": 38137,
       "name": "Dennis Vorlagenberg",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 11542,
     "name": "Kassierer",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 4,
     "version": 1
    }
   ],
   "self_managed": false,
   "short_name": "",
   "sort_order": 1,
   "tax_independent": false,
   "unit_hidden_modules": [],
   "website": "",
   "website_image_custom": false,
   "website_image_url": null,
   "website_on_site": false
  },
  {
   "accent_color": "",
   "accent_color_name": "",
   "accent_color_use": "",
   "child_terms": {
    "Akk": "Die Gruppe",
    "Beim": "Bei der Gruppe",
    "Beim_anderen": "Bei der anderen Gruppe",
    "Dat": "Der Gruppe",
    "Deinem": "Deiner Gruppe",
    "Deinen": "Deine Gruppe",
    "Deines": "Deiner Gruppe",
    "Den_anderen": "Die andere Gruppe",
    "Der_andere": "Die andere Gruppe",
    "Diese": "Diese Gruppe",
    "Diesem": "Dieser Gruppe",
    "Diesen": "Diese Gruppe",
    "Dieses": "Dieser Gruppe",
    "Ein": "Eine Gruppe",
    "Ein_anderer": "Eine andere Gruppe",
    "Einem": "Einer Gruppe",
    "Einem_anderen": "Einer anderen Gruppe",
    "Einen": "Eine Gruppe",
    "Einen_anderen": "Eine andere Gruppe",
    "Eines": "Einer Gruppe",
    "Eines_anderen": "Einer anderen Gruppe",
    "Gen": "Der Gruppe",
    "Ihrem": "Ihrer Gruppe",
    "Ihren": "Ihre Gruppe",
    "Ihres": "Ihrer Gruppe",
    "Im": "In der Gruppe",
    "Kein": "Keine Gruppe",
    "Nom": "Die Gruppe",
    "Pl": "Gruppen",
    "Pl_dat": "Gruppen",
    "Sg": "Gruppe",
    "Sg_gen": "Gruppe",
    "Unser": "Unsere Gruppe",
    "Vom": "Von der Gruppe",
    "Zum": "Zur Gruppe",
    "adj": "e",
    "akk": "die Gruppe",
    "beim": "bei der Gruppe",
    "beim_anderen": "bei der anderen Gruppe",
    "dat": "der Gruppe",
    "deinem": "deiner Gruppe",
    "deinen": "deine Gruppe",
    "deines": "deiner Gruppe",
    "den_anderen": "die andere Gruppe",
    "der_andere": "die andere Gruppe",
    "diese": "diese Gruppe",
    "diesem": "dieser Gruppe",
    "diesen": "diese Gruppe",
    "dieses": "dieser Gruppe",
    "dv_Akk": "Den Dachverband",
    "dv_Beim": "Beim Dachverband",
    "dv_Beim_anderen": "Beim anderen Dachverband",
    "dv_Dat": "Dem Dachverband",
    "dv_Deinem": "Deinem Dachverband",
    "dv_Deinen": "Deinen Dachverband",
    "dv_Deines": "Deines Dachverbands",
    "dv_Den_anderen": "Den anderen Dachverband",
    "dv_Der_andere": "Der andere Dachverband",
    "dv_Diese": "Dieser Dachverband",
    "dv_Diesem": "Diesem Dachverband",
    "dv_Diesen": "Diesen Dachverband",
    "dv_Dieses": "Dieses Dachverbands",
    "dv_Ein": "Ein Dachverband",
    "dv_Ein_anderer": "Ein anderer Dachverband",
    "dv_Einem": "Einem Dachverband",
    "dv_Einem_anderen": "Einem anderen Dachverband",
    "dv_Einen": "Einen Dachverband",
    "dv_Einen_anderen": "Einen anderen Dachverband",
    "dv_Eines": "Eines Dachverbands",
    "dv_Eines_anderen": "Eines anderen Dachverbands",
    "dv_Gen": "Des Dachverbands",
    "dv_Ihrem": "Ihrem Dachverband",
    "dv_Ihren": "Ihren Dachverband",
    "dv_Ihres": "Ihres Dachverbands",
    "dv_Im": "Im Dachverband",
    "dv_Kein": "Kein Dachverband",
    "dv_Nom": "Der Dachverband",
    "dv_Sg": "Dachverband",
    "dv_Sg_gen": "Dachverbands",
    "dv_Unser": "Unser Dachverband",
    "dv_Vom": "Vom Dachverband",
    "dv_Zum": "Zum Dachverband",
    "dv_adj": "er",
    "dv_akk": "den Dachverband",
    "dv_beim": "beim Dachverband",
    "dv_beim_anderen": "beim anderen Dachverband",
    "dv_dat": "dem Dachverband",
    "dv_deinem": "deinem Dachverband",
    "dv_deinen": "deinen Dachverband",
    "dv_deines": "deines Dachverbands",
    "dv_den_anderen": "den anderen Dachverband",
    "dv_der_andere": "der andere Dachverband",
    "dv_diese": "dieser Dachverband",
    "dv_diesem": "diesem Dachverband",
    "dv_diesen": "diesen Dachverband",
    "dv_dieses": "dieses Dachverbands",
    "dv_ein": "ein Dachverband",
    "dv_ein_anderer": "ein anderer Dachverband",
    "dv_einem": "einem Dachverband",
    "dv_einem_anderen": "einem anderen Dachverband",
    "dv_einen": "einen Dachverband",
    "dv_einen_anderen": "einen anderen Dachverband",
    "dv_eines": "eines Dachverbands",
    "dv_eines_anderen": "eines anderen Dachverbands",
    "dv_gen": "des Dachverbands",
    "dv_gender": "m",
    "dv_has": "",
    "dv_ihrem": "ihrem Dachverband",
    "dv_ihren": "ihren Dachverband",
    "dv_ihres": "ihres Dachverbands",
    "dv_im": "im Dachverband",
    "dv_kein": "kein Dachverband",
    "dv_nom": "der Dachverband",
    "dv_sg": "Dachverband",
    "dv_sg_gen": "Dachverbands",
    "dv_unser": "unser Dachverband",
    "dv_vom": "vom Dachverband",
    "dv_zum": "zum Dachverband",
    "e_Akk": "Den Zug",
    "e_Beim": "Beim Zug",
    "e_Beim_anderen": "Beim anderen Zug",
    "e_Dat": "Dem Zug",
    "e_Deinem": "Deinem Zug",
    "e_Deinen": "Deinen Zug",
    "e_Deines": "Deines Zugs",
    "e_Den_anderen": "Den anderen Zug",
    "e_Der_andere": "Der andere Zug",
    "e_Diese": "Dieser Zug",
    "e_Diesem": "Diesem Zug",
    "e_Diesen": "Diesen Zug",
    "e_Dieses": "Dieses Zugs",
    "e_Ein": "Ein Zug",
    "e_Ein_anderer": "Ein anderer Zug",
    "e_Einem": "Einem Zug",
    "e_Einem_anderen": "Einem anderen Zug",
    "e_Einen": "Einen Zug",
    "e_Einen_anderen": "Einen anderen Zug",
    "e_Eines": "Eines Zugs",
    "e_Eines_anderen": "Eines anderen Zugs",
    "e_Gen": "Des Zugs",
    "e_Ihrem": "Ihrem Zug",
    "e_Ihren": "Ihren Zug",
    "e_Ihres": "Ihres Zugs",
    "e_Im": "Im Zug",
    "e_Kein": "Kein Zug",
    "e_Nom": "Der Zug",
    "e_Pl": "Züge",
    "e_Pl_dat": "Zügen",
    "e_Sg": "Zug",
    "e_Sg_gen": "Zugs",
    "e_Unser": "Unser Zug",
    "e_Vom": "Vom Zug",
    "e_Zum": "Zum Zug",
    "e_adj": "er",
    "e_akk": "den Zug",
    "e_beim": "beim Zug",
    "e_beim_anderen": "beim anderen Zug",
    "e_dat": "dem Zug",
    "e_deinem": "deinem Zug",
    "e_deinen": "deinen Zug",
    "e_deines": "deines Zugs",
    "e_den_anderen": "den anderen Zug",
    "e_der_andere": "der andere Zug",
    "e_diese": "dieser Zug",
    "e_diesem": "diesem Zug",
    "e_diesen": "diesen Zug",
    "e_dieses": "dieses Zugs",
    "e_ein": "ein Zug",
    "e_ein_anderer": "ein anderer Zug",
    "e_einem": "einem Zug",
    "e_einem_anderen": "einem anderen Zug",
    "e_einen": "einen Zug",
    "e_einen_anderen": "einen anderen Zug",
    "e_eines": "eines Zugs",
    "e_eines_anderen": "eines anderen Zugs",
    "e_gen": "des Zugs",
    "e_gender": "m",
    "e_ihrem": "ihrem Zug",
    "e_ihren": "ihren Zug",
    "e_ihres": "ihres Zugs",
    "e_im": "im Zug",
    "e_kein": "kein Zug",
    "e_nom": "der Zug",
    "e_pl": "Züge",
    "e_pl_dat": "Zügen",
    "e_sg": "Zug",
    "e_sg_gen": "Zugs",
    "e_unser": "unser Zug",
    "e_vom": "vom Zug",
    "e_zum": "zum Zug",
    "ein": "eine Gruppe",
    "ein_anderer": "eine andere Gruppe",
    "einem": "einer Gruppe",
    "einem_anderen": "einer anderen Gruppe",
    "einen": "eine Gruppe",
    "einen_anderen": "eine andere Gruppe",
    "eines": "einer Gruppe",
    "eines_anderen": "einer anderen Gruppe",
    "gen": "der Gruppe",
    "gender": "f",
    "ihrem": "ihrer Gruppe",
    "ihren": "ihre Gruppe",
    "ihres": "ihrer Gruppe",
    "im": "in der Gruppe",
    "kein": "keine Gruppe",
    "nom": "die Gruppe",
    "pl": "Gruppen",
    "pl_dat": "Gruppen",
    "sg": "Gruppe",
    "sg_gen": "Gruppe",
    "unser": "unsere Gruppe",
    "vom": "von der Gruppe",
    "zum": "zur Gruppe"
   },
   "date_precision": "",
   "department_label": "Gruppe",
   "department_label_en": "",
   "department_label_gender": "f",
   "department_label_genitive": "",
   "department_label_plural": "Gruppen",
   "department_label_plural_en": "",
   "depth": 1,
   "display_name": "Zug Zehner",
   "effective_theme": {
    "accent": "#c8a13a",
    "gradients": [],
    "inherited_from": {
     "colors": "Schützenverein Musterstadt 1823 e.V.",
     "logo": null
    },
    "logo_dark_url": null,
    "logo_url": null,
    "on_accent": "#1d2421",
    "on_primary": "#ffffff",
    "palette": [
     {
      "color": "#14365d",
      "name": "",
      "on_color": "#ffffff",
      "use": ""
     },
     {
      "color": "#c8a13a",
      "name": "",
      "on_color": "#1d2421",
      "use": ""
     }
    ],
    "palette_roles": {},
    "palette_roles_in_app": false,
    "primary": "#14365d"
   },
   "extra_colors": [],
   "fee_exempt": false,
   "fiscal_start_day": 1,
   "fiscal_start_month": 1,
   "founding_year": 1998,
   "gradients": [],
   "id": 3864,
   "is_active": true,
   "is_remote": false,
   "label": "Zug",
   "label_en": "Platoon",
   "label_gender": "m",
   "label_plural": "Züge",
   "label_plural_en": "Platoons",
   "logo_dark_url": null,
   "logo_url": null,
   "member_count": 13,
   "name": "Zug Zehner",
   "own_website": false,
   "own_workspace": false,
   "palette_roles": {},
   "palette_roles_in_app": false,
   "parent_unit": 3862,
   "path": "Scheibenschützen › Zug Zehner",
   "primary_color": "",
   "primary_color_name": "",
   "primary_color_use": "",
   "roles": [
    {
     "contact_email": "",
     "department": 3864,
     "holders": [
      {
       "id": 11472,
       "membership": 38143,
       "name": "Carsten Musterkötter",
       "valid_from": "2023-04-01"
      }
     ],
     "id": 11543,
     "name": "Oberleutnant",
     "on_letterhead": false,
     "on_website": true,
     "permissions": [],
     "position": 1,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 3864,
     "holders": [
      {
       "id": 11473,
       "membership": 38144,
       "name": "Hanna Exemplarius",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 11544,
     "name": "Leutnant",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 2,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 3864,
     "holders": [
      {
       "id": 11474,
       "membership": 38145,
       "name": "Walter Testermann",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 11545,
     "name": "Spieß",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 3,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 3864,
     "holders": [
      {
       "id": 11475,
       "membership": 38146,
       "name": "Rita Pseudonymer",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 11546,
     "name": "Kassierer",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 4,
     "version": 1
    }
   ],
   "self_managed": false,
   "short_name": "",
   "sort_order": 2,
   "tax_independent": false,
   "unit_hidden_modules": [],
   "website": "",
   "website_image_custom": false,
   "website_image_url": null,
   "website_on_site": false
  },
  {
   "accent_color": "",
   "accent_color_name": "",
   "accent_color_use": "",
   "child_terms": {
    "Akk": "Den Zug",
    "Beim": "Beim Zug",
    "Beim_anderen": "Beim anderen Zug",
    "Dat": "Dem Zug",
    "Deinem": "Deinem Zug",
    "Deinen": "Deinen Zug",
    "Deines": "Deines Zugs",
    "Den_anderen": "Den anderen Zug",
    "Der_andere": "Der andere Zug",
    "Diese": "Dieser Zug",
    "Diesem": "Diesem Zug",
    "Diesen": "Diesen Zug",
    "Dieses": "Dieses Zugs",
    "Ein": "Ein Zug",
    "Ein_anderer": "Ein anderer Zug",
    "Einem": "Einem Zug",
    "Einem_anderen": "Einem anderen Zug",
    "Einen": "Einen Zug",
    "Einen_anderen": "Einen anderen Zug",
    "Eines": "Eines Zugs",
    "Eines_anderen": "Eines anderen Zugs",
    "Gen": "Des Zugs",
    "Ihrem": "Ihrem Zug",
    "Ihren": "Ihren Zug",
    "Ihres": "Ihres Zugs",
    "Im": "Im Zug",
    "Kein": "Kein Zug",
    "Nom": "Der Zug",
    "Pl": "Züge",
    "Pl_dat": "Zügen",
    "Sg": "Zug",
    "Sg_gen": "Zugs",
    "Unser": "Unser Zug",
    "Vom": "Vom Zug",
    "Zum": "Zum Zug",
    "adj": "er",
    "akk": "den Zug",
    "beim": "beim Zug",
    "beim_anderen": "beim anderen Zug",
    "dat": "dem Zug",
    "deinem": "deinem Zug",
    "deinen": "deinen Zug",
    "deines": "deines Zugs",
    "den_anderen": "den anderen Zug",
    "der_andere": "der andere Zug",
    "diese": "dieser Zug",
    "diesem": "diesem Zug",
    "diesen": "diesen Zug",
    "dieses": "dieses Zugs",
    "dv_Akk": "Den Dachverband",
    "dv_Beim": "Beim Dachverband",
    "dv_Beim_anderen": "Beim anderen Dachverband",
    "dv_Dat": "Dem Dachverband",
    "dv_Deinem": "Deinem Dachverband",
    "dv_Deinen": "Deinen Dachverband",
    "dv_Deines": "Deines Dachverbands",
    "dv_Den_anderen": "Den anderen Dachverband",
    "dv_Der_andere": "Der andere Dachverband",
    "dv_Diese": "Dieser Dachverband",
    "dv_Diesem": "Diesem Dachverband",
    "dv_Diesen": "Diesen Dachverband",
    "dv_Dieses": "Dieses Dachverbands",
    "dv_Ein": "Ein Dachverband",
    "dv_Ein_anderer": "Ein anderer Dachverband",
    "dv_Einem": "Einem Dachverband",
    "dv_Einem_anderen": "Einem anderen Dachverband",
    "dv_Einen": "Einen Dachverband",
    "dv_Einen_anderen": "Einen anderen Dachverband",
    "dv_Eines": "Eines Dachverbands",
    "dv_Eines_anderen": "Eines anderen Dachverbands",
    "dv_Gen": "Des Dachverbands",
    "dv_Ihrem": "Ihrem Dachverband",
    "dv_Ihren": "Ihren Dachverband",
    "dv_Ihres": "Ihres Dachverbands",
    "dv_Im": "Im Dachverband",
    "dv_Kein": "Kein Dachverband",
    "dv_Nom": "Der Dachverband",
    "dv_Sg": "Dachverband",
    "dv_Sg_gen": "Dachverbands",
    "dv_Unser": "Unser Dachverband",
    "dv_Vom": "Vom Dachverband",
    "dv_Zum": "Zum Dachverband",
    "dv_adj": "er",
    "dv_akk": "den Dachverband",
    "dv_beim": "beim Dachverband",
    "dv_beim_anderen": "beim anderen Dachverband",
    "dv_dat": "dem Dachverband",
    "dv_deinem": "deinem Dachverband",
    "dv_deinen": "deinen Dachverband",
    "dv_deines": "deines Dachverbands",
    "dv_den_anderen": "den anderen Dachverband",
    "dv_der_andere": "der andere Dachverband",
    "dv_diese": "dieser Dachverband",
    "dv_diesem": "diesem Dachverband",
    "dv_diesen": "diesen Dachverband",
    "dv_dieses": "dieses Dachverbands",
    "dv_ein": "ein Dachverband",
    "dv_ein_anderer": "ein anderer Dachverband",
    "dv_einem": "einem Dachverband",
    "dv_einem_anderen": "einem anderen Dachverband",
    "dv_einen": "einen Dachverband",
    "dv_einen_anderen": "einen anderen Dachverband",
    "dv_eines": "eines Dachverbands",
    "dv_eines_anderen": "eines anderen Dachverbands",
    "dv_gen": "des Dachverbands",
    "dv_gender": "m",
    "dv_has": "",
    "dv_ihrem": "ihrem Dachverband",
    "dv_ihren": "ihren Dachverband",
    "dv_ihres": "ihres Dachverbands",
    "dv_im": "im Dachverband",
    "dv_kein": "kein Dachverband",
    "dv_nom": "der Dachverband",
    "dv_sg": "Dachverband",
    "dv_sg_gen": "Dachverbands",
    "dv_unser": "unser Dachverband",
    "dv_vom": "vom Dachverband",
    "dv_zum": "zum Dachverband",
    "e_Akk": "Das Korps",
    "e_Beim": "Beim Korps",
    "e_Beim_anderen": "Beim anderen Korps",
    "e_Dat": "Dem Korps",
    "e_Deinem": "Deinem Korps",
    "e_Deinen": "Dein Korps",
    "e_Deines": "Deines des Korps",
    "e_Den_anderen": "Das andere Korps",
    "e_Der_andere": "Das andere Korps",
    "e_Diese": "Dieses Korps",
    "e_Diesem": "Diesem Korps",
    "e_Diesen": "Dieses Korps",
    "e_Dieses": "Dieses des Korps",
    "e_Ein": "Ein Korps",
    "e_Ein_anderer": "Ein anderes Korps",
    "e_Einem": "Einem Korps",
    "e_Einem_anderen": "Einem anderen Korps",
    "e_Einen": "Ein Korps",
    "e_Einen_anderen": "Ein anderes Korps",
    "e_Eines": "Eines des Korps",
    "e_Eines_anderen": "Eines anderen des Korps",
    "e_Gen": "Des des Korps",
    "e_Ihrem": "Ihrem Korps",
    "e_Ihren": "Ihr Korps",
    "e_Ihres": "Ihres des Korps",
    "e_Im": "Im Korps",
    "e_Kein": "Kein Korps",
    "e_Nom": "Das Korps",
    "e_Pl": "Korps",
    "e_Pl_dat": "Korps",
    "e_Sg": "Korps",
    "e_Sg_gen": "Des Korps",
    "e_Unser": "Unser Korps",
    "e_Vom": "Vom Korps",
    "e_Zum": "Zum Korps",
    "e_adj": "es",
    "e_akk": "das Korps",
    "e_beim": "beim Korps",
    "e_beim_anderen": "beim anderen Korps",
    "e_dat": "dem Korps",
    "e_deinem": "deinem Korps",
    "e_deinen": "dein Korps",
    "e_deines": "deines des Korps",
    "e_den_anderen": "das andere Korps",
    "e_der_andere": "das andere Korps",
    "e_diese": "dieses Korps",
    "e_diesem": "diesem Korps",
    "e_diesen": "dieses Korps",
    "e_dieses": "dieses des Korps",
    "e_ein": "ein Korps",
    "e_ein_anderer": "ein anderes Korps",
    "e_einem": "einem Korps",
    "e_einem_anderen": "einem anderen Korps",
    "e_einen": "ein Korps",
    "e_einen_anderen": "ein anderes Korps",
    "e_eines": "eines des Korps",
    "e_eines_anderen": "eines anderen des Korps",
    "e_gen": "des des Korps",
    "e_gender": "n",
    "e_ihrem": "ihrem Korps",
    "e_ihren": "ihr Korps",
    "e_ihres": "ihres des Korps",
    "e_im": "im Korps",
    "e_kein": "kein Korps",
    "e_nom": "das Korps",
    "e_pl": "Korps",
    "e_pl_dat": "Korps",
    "e_sg": "Korps",
    "e_sg_gen": "des Korps",
    "e_unser": "unser Korps",
    "e_vom": "vom Korps",
    "e_zum": "zum Korps",
    "ein": "ein Zug",
    "ein_anderer": "ein anderer Zug",
    "einem": "einem Zug",
    "einem_anderen": "einem anderen Zug",
    "einen": "einen Zug",
    "einen_anderen": "einen anderen Zug",
    "eines": "eines Zugs",
    "eines_anderen": "eines anderen Zugs",
    "gen": "des Zugs",
    "gender": "m",
    "ihrem": "ihrem Zug",
    "ihren": "ihren Zug",
    "ihres": "ihres Zugs",
    "im": "im Zug",
    "kein": "kein Zug",
    "nom": "der Zug",
    "pl": "Züge",
    "pl_dat": "Zügen",
    "sg": "Zug",
    "sg_gen": "Zugs",
    "unser": "unser Zug",
    "vom": "vom Zug",
    "zum": "zum Zug"
   },
   "date_precision": "",
   "department_label": "Zug",
   "department_label_en": "Platoon",
   "department_label_gender": "m",
   "department_label_genitive": "",
   "department_label_plural": "Züge",
   "department_label_plural_en": "Platoons",
   "depth": 0,
   "display_name": "Tambour",
   "effective_theme": {
    "accent": "#c8a13a",
    "gradients": [],
    "inherited_from": {
     "colors": "Schützenverein Musterstadt 1823 e.V.",
     "logo": null
    },
    "logo_dark_url": null,
    "logo_url": null,
    "on_accent": "#1d2421",
    "on_primary": "#ffffff",
    "palette": [
     {
      "color": "#14365d",
      "name": "",
      "on_color": "#ffffff",
      "use": ""
     },
     {
      "color": "#c8a13a",
      "name": "",
      "on_color": "#1d2421",
      "use": ""
     }
    ],
    "palette_roles": {},
    "palette_roles_in_app": false,
    "primary": "#14365d"
   },
   "extra_colors": [],
   "fee_exempt": false,
   "fiscal_start_day": 1,
   "fiscal_start_month": 1,
   "founding_year": 1888,
   "gradients": [],
   "id": 3865,
   "is_active": true,
   "is_remote": false,
   "label": "Korps",
   "label_en": "Corps",
   "label_gender": "n",
   "label_plural": "Korps",
   "label_plural_en": "Corps",
   "logo_dark_url": null,
   "logo_url": null,
   "member_count": 24,
   "name": "Tambourkorps Musterstadt",
   "own_website": false,
   "own_workspace": false,
   "palette_roles": {},
   "palette_roles_in_app": false,
   "parent_unit": null,
   "path": "Tambourkorps Musterstadt",
   "primary_color": "",
   "primary_color_name": "",
   "primary_color_use": "",
   "roles": [
    {
     "contact_email": "",
     "department": 3865,
     "holders": [
      {
       "id": 11476,
       "membership": 38157,
       "name": "Kurt Ausgedachtler",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 11547,
     "name": "Major",
     "on_letterhead": false,
     "on_website": true,
     "permissions": [
      "billing.view",
      "circulars.edit",
      "circulars.view",
      "docs.edit",
      "docs.view",
      "entries.edit",
      "entries.view",
      "events.edit",
      "events.view",
      "export.lists",
      "members.edit",
      "members.view"
     ],
     "position": 1,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 3865,
     "holders": [
      {
       "id": 11477,
       "membership": 38158,
       "name": "Viktor Platzhalter-Berg",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 11548,
     "name": "Adjutant",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [
      "entries.edit",
      "entries.view",
      "events.edit",
      "events.view",
      "members.view"
     ],
     "position": 2,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 3865,
     "holders": [
      {
       "id": 11478,
       "membership": 38159,
       "name": "Luise Probst-Erfunden",
       "valid_from": "2025-12-01"
      }
     ],
     "id": 11549,
     "name": "Fahnenträger",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 3,
     "version": 1
    }
   ],
   "self_managed": true,
   "short_name": "Tambour",
   "sort_order": 7,
   "tax_independent": false,
   "unit_hidden_modules": [],
   "website": "",
   "website_image_custom": false,
   "website_image_url": null,
   "website_on_site": false
  },
  {
   "accent_color": "",
   "accent_color_name": "",
   "accent_color_use": "",
   "child_terms": {
    "Akk": "Die Gruppe",
    "Beim": "Bei der Gruppe",
    "Beim_anderen": "Bei der anderen Gruppe",
    "Dat": "Der Gruppe",
    "Deinem": "Deiner Gruppe",
    "Deinen": "Deine Gruppe",
    "Deines": "Deiner Gruppe",
    "Den_anderen": "Die andere Gruppe",
    "Der_andere": "Die andere Gruppe",
    "Diese": "Diese Gruppe",
    "Diesem": "Dieser Gruppe",
    "Diesen": "Diese Gruppe",
    "Dieses": "Dieser Gruppe",
    "Ein": "Eine Gruppe",
    "Ein_anderer": "Eine andere Gruppe",
    "Einem": "Einer Gruppe",
    "Einem_anderen": "Einer anderen Gruppe",
    "Einen": "Eine Gruppe",
    "Einen_anderen": "Eine andere Gruppe",
    "Eines": "Einer Gruppe",
    "Eines_anderen": "Einer anderen Gruppe",
    "Gen": "Der Gruppe",
    "Ihrem": "Ihrer Gruppe",
    "Ihren": "Ihre Gruppe",
    "Ihres": "Ihrer Gruppe",
    "Im": "In der Gruppe",
    "Kein": "Keine Gruppe",
    "Nom": "Die Gruppe",
    "Pl": "Gruppen",
    "Pl_dat": "Gruppen",
    "Sg": "Gruppe",
    "Sg_gen": "Gruppe",
    "Unser": "Unsere Gruppe",
    "Vom": "Von der Gruppe",
    "Zum": "Zur Gruppe",
    "adj": "e",
    "akk": "die Gruppe",
    "beim": "bei der Gruppe",
    "beim_anderen": "bei der anderen Gruppe",
    "dat": "der Gruppe",
    "deinem": "deiner Gruppe",
    "deinen": "deine Gruppe",
    "deines": "deiner Gruppe",
    "den_anderen": "die andere Gruppe",
    "der_andere": "die andere Gruppe",
    "diese": "diese Gruppe",
    "diesem": "dieser Gruppe",
    "diesen": "diese Gruppe",
    "dieses": "dieser Gruppe",
    "dv_Akk": "Den Dachverband",
    "dv_Beim": "Beim Dachverband",
    "dv_Beim_anderen": "Beim anderen Dachverband",
    "dv_Dat": "Dem Dachverband",
    "dv_Deinem": "Deinem Dachverband",
    "dv_Deinen": "Deinen Dachverband",
    "dv_Deines": "Deines Dachverbands",
    "dv_Den_anderen": "Den anderen Dachverband",
    "dv_Der_andere": "Der andere Dachverband",
    "dv_Diese": "Dieser Dachverband",
    "dv_Diesem": "Diesem Dachverband",
    "dv_Diesen": "Diesen Dachverband",
    "dv_Dieses": "Dieses Dachverbands",
    "dv_Ein": "Ein Dachverband",
    "dv_Ein_anderer": "Ein anderer Dachverband",
    "dv_Einem": "Einem Dachverband",
    "dv_Einem_anderen": "Einem anderen Dachverband",
    "dv_Einen": "Einen Dachverband",
    "dv_Einen_anderen": "Einen anderen Dachverband",
    "dv_Eines": "Eines Dachverbands",
    "dv_Eines_anderen": "Eines anderen Dachverbands",
    "dv_Gen": "Des Dachverbands",
    "dv_Ihrem": "Ihrem Dachverband",
    "dv_Ihren": "Ihren Dachverband",
    "dv_Ihres": "Ihres Dachverbands",
    "dv_Im": "Im Dachverband",
    "dv_Kein": "Kein Dachverband",
    "dv_Nom": "Der Dachverband",
    "dv_Sg": "Dachverband",
    "dv_Sg_gen": "Dachverbands",
    "dv_Unser": "Unser Dachverband",
    "dv_Vom": "Vom Dachverband",
    "dv_Zum": "Zum Dachverband",
    "dv_adj": "er",
    "dv_akk": "den Dachverband",
    "dv_beim": "beim Dachverband",
    "dv_beim_anderen": "beim anderen Dachverband",
    "dv_dat": "dem Dachverband",
    "dv_deinem": "deinem Dachverband",
    "dv_deinen": "deinen Dachverband",
    "dv_deines": "deines Dachverbands",
    "dv_den_anderen": "den anderen Dachverband",
    "dv_der_andere": "der andere Dachverband",
    "dv_diese": "dieser Dachverband",
    "dv_diesem": "diesem Dachverband",
    "dv_diesen": "diesen Dachverband",
    "dv_dieses": "dieses Dachverbands",
    "dv_ein": "ein Dachverband",
    "dv_ein_anderer": "ein anderer Dachverband",
    "dv_einem": "einem Dachverband",
    "dv_einem_anderen": "einem anderen Dachverband",
    "dv_einen": "einen Dachverband",
    "dv_einen_anderen": "einen anderen Dachverband",
    "dv_eines": "eines Dachverbands",
    "dv_eines_anderen": "eines anderen Dachverbands",
    "dv_gen": "des Dachverbands",
    "dv_gender": "m",
    "dv_has": "",
    "dv_ihrem": "ihrem Dachverband",
    "dv_ihren": "ihren Dachverband",
    "dv_ihres": "ihres Dachverbands",
    "dv_im": "im Dachverband",
    "dv_kein": "kein Dachverband",
    "dv_nom": "der Dachverband",
    "dv_sg": "Dachverband",
    "dv_sg_gen": "Dachverbands",
    "dv_unser": "unser Dachverband",
    "dv_vom": "vom Dachverband",
    "dv_zum": "zum Dachverband",
    "e_Akk": "Das Korps",
    "e_Beim": "Beim Korps",
    "e_Beim_anderen": "Beim anderen Korps",
    "e_Dat": "Dem Korps",
    "e_Deinem": "Deinem Korps",
    "e_Deinen": "Dein Korps",
    "e_Deines": "Deines des Korps",
    "e_Den_anderen": "Das andere Korps",
    "e_Der_andere": "Das andere Korps",
    "e_Diese": "Dieses Korps",
    "e_Diesem": "Diesem Korps",
    "e_Diesen": "Dieses Korps",
    "e_Dieses": "Dieses des Korps",
    "e_Ein": "Ein Korps",
    "e_Ein_anderer": "Ein anderes Korps",
    "e_Einem": "Einem Korps",
    "e_Einem_anderen": "Einem anderen Korps",
    "e_Einen": "Ein Korps",
    "e_Einen_anderen": "Ein anderes Korps",
    "e_Eines": "Eines des Korps",
    "e_Eines_anderen": "Eines anderen des Korps",
    "e_Gen": "Des des Korps",
    "e_Ihrem": "Ihrem Korps",
    "e_Ihren": "Ihr Korps",
    "e_Ihres": "Ihres des Korps",
    "e_Im": "Im Korps",
    "e_Kein": "Kein Korps",
    "e_Nom": "Das Korps",
    "e_Pl": "Korps",
    "e_Pl_dat": "Korps",
    "e_Sg": "Korps",
    "e_Sg_gen": "Des Korps",
    "e_Unser": "Unser Korps",
    "e_Vom": "Vom Korps",
    "e_Zum": "Zum Korps",
    "e_adj": "es",
    "e_akk": "das Korps",
    "e_beim": "beim Korps",
    "e_beim_anderen": "beim anderen Korps",
    "e_dat": "dem Korps",
    "e_deinem": "deinem Korps",
    "e_deinen": "dein Korps",
    "e_deines": "deines des Korps",
    "e_den_anderen": "das andere Korps",
    "e_der_andere": "das andere Korps",
    "e_diese": "dieses Korps",
    "e_diesem": "diesem Korps",
    "e_diesen": "dieses Korps",
    "e_dieses": "dieses des Korps",
    "e_ein": "ein Korps",
    "e_ein_anderer": "ein anderes Korps",
    "e_einem": "einem Korps",
    "e_einem_anderen": "einem anderen Korps",
    "e_einen": "ein Korps",
    "e_einen_anderen": "ein anderes Korps",
    "e_eines": "eines des Korps",
    "e_eines_anderen": "eines anderen des Korps",
    "e_gen": "des des Korps",
    "e_gender": "n",
    "e_ihrem": "ihrem Korps",
    "e_ihren": "ihr Korps",
    "e_ihres": "ihres des Korps",
    "e_im": "im Korps",
    "e_kein": "kein Korps",
    "e_nom": "das Korps",
    "e_pl": "Korps",
    "e_pl_dat": "Korps",
    "e_sg": "Korps",
    "e_sg_gen": "des Korps",
    "e_unser": "unser Korps",
    "e_vom": "vom Korps",
    "e_zum": "zum Korps",
    "ein": "eine Gruppe",
    "ein_anderer": "eine andere Gruppe",
    "einem": "einer Gruppe",
    "einem_anderen": "einer anderen Gruppe",
    "einen": "eine Gruppe",
    "einen_anderen": "eine andere Gruppe",
    "eines": "einer Gruppe",
    "eines_anderen": "einer anderen Gruppe",
    "gen": "der Gruppe",
    "gender": "f",
    "ihrem": "ihrer Gruppe",
    "ihren": "ihre Gruppe",
    "ihres": "ihrer Gruppe",
    "im": "in der Gruppe",
    "kein": "keine Gruppe",
    "nom": "die Gruppe",
    "pl": "Gruppen",
    "pl_dat": "Gruppen",
    "sg": "Gruppe",
    "sg_gen": "Gruppe",
    "unser": "unsere Gruppe",
    "vom": "von der Gruppe",
    "zum": "zur Gruppe"
   },
   "date_precision": "",
   "department_label": "Gruppe",
   "department_label_en": "",
   "department_label_gender": "f",
   "department_label_genitive": "",
   "department_label_plural": "Gruppen",
   "department_label_plural_en": "",
   "depth": 0,
   "display_name": "Jugendgruppe",
   "effective_theme": {
    "accent": "#c8a13a",
    "gradients": [],
    "inherited_from": {
     "colors": "Schützenverein Musterstadt 1823 e.V.",
     "logo": null
    },
    "logo_dark_url": null,
    "logo_url": null,
    "on_accent": "#1d2421",
    "on_primary": "#ffffff",
    "palette": [
     {
      "color": "#14365d",
      "name": "",
      "on_color": "#ffffff",
      "use": ""
     },
     {
      "color": "#c8a13a",
      "name": "",
      "on_color": "#1d2421",
      "use": ""
     }
    ],
    "palette_roles": {},
    "palette_roles_in_app": false,
    "primary": "#14365d"
   },
   "extra_colors": [],
   "fee_exempt": false,
   "fiscal_start_day": 1,
   "fiscal_start_month": 1,
   "founding_year": null,
   "gradients": [],
   "id": 3866,
   "is_active": true,
   "is_remote": false,
   "label": "Korps",
   "label_en": "Corps",
   "label_gender": "n",
   "label_plural": "Korps",
   "label_plural_en": "Corps",
   "logo_dark_url": null,
   "logo_url": null,
   "member_count": 0,
   "name": "Jugendgruppe",
   "own_website": false,
   "own_workspace": false,
   "palette_roles": {},
   "palette_roles_in_app": false,
   "parent_unit": null,
   "path": "Jugendgruppe",
   "primary_color": "",
   "primary_color_name": "",
   "primary_color_use": "",
   "roles": [],
   "self_managed": false,
   "short_name": "",
   "sort_order": 8,
   "tax_independent": false,
   "unit_hidden_modules": [],
   "website": "",
   "website_image_custom": false,
   "website_image_url": null,
   "website_on_site": false
  }
 ]
]

export const zuweisungen: (Assignment[])[] = [
 [
  {
   "awaiting_password": false,
   "ended": [],
   "has_mfa": false,
   "id": 11398,
   "invited": false,
   "is_active": true,
   "member_record": {
    "first_name": "Karl",
    "id": 38201,
    "last_name": "Kassenprüfer"
   },
   "new_account": false,
   "person_name": "Kassenprüfer, Karl",
   "role": 11551,
   "role_name": "Kassierer",
   "user_email": "kasse@sv-musterstadt.test",
   "user_name": "Karl Kassenprüfer",
   "valid_from": "2020-01-01",
   "valid_until": null
  },
  {
   "awaiting_password": false,
   "ended": [],
   "has_mfa": false,
   "id": 11399,
   "invited": false,
   "is_active": true,
   "member_record": {
    "first_name": "Sonja",
    "id": 38202,
    "last_name": "Schreiber"
   },
   "new_account": false,
   "person_name": "Schreiber, Sonja",
   "role": 11552,
   "role_name": "Schriftführer",
   "user_email": "schriftfuehrer@sv-musterstadt.test",
   "user_name": "Sonja Schreiber",
   "valid_from": "2020-01-01",
   "valid_until": null
  },
  {
   "awaiting_password": false,
   "ended": [],
   "has_mfa": false,
   "id": 11397,
   "invited": false,
   "is_active": true,
   "member_record": {
    "first_name": "Vera",
    "id": 38200,
    "last_name": "Vorstand"
   },
   "new_account": false,
   "person_name": "Vorstand, Vera",
   "role": 11550,
   "role_name": "Vorstand",
   "user_email": "vorstand@sv-musterstadt.test",
   "user_name": "Vera Vorstand",
   "valid_from": "2020-01-01",
   "valid_until": null
  }
 ]
]
