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
    "id": 200,
    "name": "Vorstand"
   },
   {
    "id": 201,
    "name": "Kassierer"
   },
   {
    "id": 202,
    "name": "Schriftführer"
   },
   {
    "id": 203,
    "name": "Präsident"
   },
   {
    "id": 204,
    "name": "Vizepräsident"
   },
   {
    "id": 205,
    "name": "Oberst"
   },
   {
    "id": 206,
    "name": "Geschäftsführer"
   },
   {
    "id": 207,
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
   "id": 83,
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
     "department": 83,
     "holders": [
      {
       "id": 122,
       "membership": 283,
       "name": "Walter Platzhalter-Berg",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 119,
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
     "department": 83,
     "holders": [
      {
       "id": 123,
       "membership": 284,
       "name": "Hanna Simulanski",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 120,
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
     "department": 83,
     "holders": [
      {
       "id": 124,
       "membership": 285,
       "name": "Ida Ausgedachtler",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 121,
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
   "id": 84,
   "is_active": true,
   "is_remote": false,
   "label": "Zug",
   "label_en": "Platoon",
   "label_gender": "m",
   "label_plural": "Züge",
   "label_plural_en": "Platoons",
   "name": "Grenadierzug Eichenlaub",
   "own_workspace": false,
   "parent_unit": 83,
   "path": "Grenadierkorps › Grenadierzug Eichenlaub",
   "roles": [
    {
     "contact_email": "",
     "department": 84,
     "holders": [
      {
       "id": 125,
       "membership": 286,
       "name": "Jakob Schablonenkamp",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 122,
     "name": "Oberleutnant",
     "on_letterhead": false,
     "on_website": true,
     "permissions": [],
     "position": 1,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 84,
     "holders": [
      {
       "id": 126,
       "membership": 287,
       "name": "Eva Probandt",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 123,
     "name": "Leutnant",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 2,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 84,
     "holders": [
      {
       "id": 127,
       "membership": 288,
       "name": "Oskar Entwurfner",
       "valid_from": "2020-07-01"
      }
     ],
     "id": 124,
     "name": "Spieß",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 3,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 84,
     "holders": [
      {
       "id": 128,
       "membership": 289,
       "name": "Albert Pseudonymer",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 125,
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
   "id": 85,
   "is_active": true,
   "is_remote": false,
   "label": "Zug",
   "label_en": "Platoon",
   "label_gender": "m",
   "label_plural": "Züge",
   "label_plural_en": "Platoons",
   "name": "Grenadierzug Treue Kameraden",
   "own_workspace": false,
   "parent_unit": 83,
   "path": "Grenadierkorps › Grenadierzug Treue Kameraden",
   "roles": [
    {
     "contact_email": "",
     "department": 85,
     "holders": [
      {
       "id": 129,
       "membership": 294,
       "name": "Jakob Pseudonymer",
       "valid_from": "2021-10-01"
      }
     ],
     "id": 126,
     "name": "Oberleutnant",
     "on_letterhead": false,
     "on_website": true,
     "permissions": [],
     "position": 1,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 85,
     "holders": [
      {
       "id": 130,
       "membership": 295,
       "name": "Jakob Pseudonymer",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 127,
     "name": "Leutnant",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 2,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 85,
     "holders": [
      {
       "id": 131,
       "membership": 296,
       "name": "Carsten Ausgedachtler",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 128,
     "name": "Spieß",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 3,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 85,
     "holders": [
      {
       "id": 132,
       "membership": 297,
       "name": "Jakob Annahmer",
       "valid_from": "2020-02-01"
      }
     ],
     "id": 129,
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
   "id": 86,
   "is_active": true,
   "is_remote": false,
   "label": "Zug",
   "label_en": "Platoon",
   "label_gender": "m",
   "label_plural": "Züge",
   "label_plural_en": "Platoons",
   "name": "Grenadierzug Frohsinn",
   "own_workspace": false,
   "parent_unit": 83,
   "path": "Grenadierkorps › Grenadierzug Frohsinn",
   "roles": [
    {
     "contact_email": "",
     "department": 86,
     "holders": [
      {
       "id": 133,
       "membership": 306,
       "name": "Mia Fiktiwski",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 130,
     "name": "Oberleutnant",
     "on_letterhead": false,
     "on_website": true,
     "permissions": [],
     "position": 1,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 86,
     "holders": [
      {
       "id": 134,
       "membership": 307,
       "name": "Nils Exemplarius",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 131,
     "name": "Leutnant",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 2,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 86,
     "holders": [
      {
       "id": 135,
       "membership": 308,
       "name": "Viktor Simulanski",
       "valid_from": "2019-10-01"
      }
     ],
     "id": 132,
     "name": "Spieß",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 3,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 86,
     "holders": [],
     "id": 133,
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
   "id": 87,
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
     "department": 87,
     "holders": [
      {
       "id": 136,
       "membership": 313,
       "name": "Mia Erdachtberg",
       "valid_from": "2021-04-01"
      }
     ],
     "id": 134,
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
     "department": 87,
     "holders": [
      {
       "id": 137,
       "membership": 314,
       "name": "Nils Probst-Erfunden",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 135,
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
     "department": 87,
     "holders": [
      {
       "id": 138,
       "membership": 315,
       "name": "Nils Modellhaus",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 136,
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
   "id": 88,
   "is_active": true,
   "is_remote": false,
   "label": "Zug",
   "label_en": "Platoon",
   "label_gender": "m",
   "label_plural": "Züge",
   "label_plural_en": "Platoons",
   "name": "Jägerzug Grünröcke",
   "own_workspace": false,
   "parent_unit": 87,
   "path": "Jägerkorps › Jägerzug Grünröcke",
   "roles": [
    {
     "contact_email": "",
     "department": 88,
     "holders": [
      {
       "id": 139,
       "membership": 316,
       "name": "Ludwig Beispielhoff",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 137,
     "name": "Oberleutnant",
     "on_letterhead": false,
     "on_website": true,
     "permissions": [],
     "position": 1,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 88,
     "holders": [
      {
       "id": 140,
       "membership": 317,
       "name": "Robert Exemplarius",
       "valid_from": "2016-02-01"
      }
     ],
     "id": 138,
     "name": "Leutnant",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 2,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 88,
     "holders": [
      {
       "id": 141,
       "membership": 318,
       "name": "Dennis Pseudonymer",
       "valid_from": "2020-02-01"
      }
     ],
     "id": 139,
     "name": "Spieß",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 3,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 88,
     "holders": [
      {
       "id": 142,
       "membership": 319,
       "name": "Paul Beispielhoff",
       "valid_from": "2025-01-01"
      }
     ],
     "id": 140,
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
   "id": 89,
   "is_active": true,
   "is_remote": false,
   "label": "Zug",
   "label_en": "Platoon",
   "label_gender": "m",
   "label_plural": "Züge",
   "label_plural_en": "Platoons",
   "name": "Jägerzug Waldeslust",
   "own_workspace": false,
   "parent_unit": 87,
   "path": "Jägerkorps › Jägerzug Waldeslust",
   "roles": [
    {
     "contact_email": "",
     "department": 89,
     "holders": [
      {
       "id": 143,
       "membership": 327,
       "name": "Ulrich Annahmer",
       "valid_from": "2024-10-01"
      }
     ],
     "id": 141,
     "name": "Oberleutnant",
     "on_letterhead": false,
     "on_website": true,
     "permissions": [],
     "position": 1,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 89,
     "holders": [
      {
       "id": 144,
       "membership": 328,
       "name": "Ulrich Entwurfner",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 142,
     "name": "Leutnant",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 2,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 89,
     "holders": [
      {
       "id": 145,
       "membership": 329,
       "name": "Klara Ausgedachtler",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 143,
     "name": "Spieß",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 3,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 89,
     "holders": [],
     "id": 144,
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
   "id": 90,
   "is_active": true,
   "is_remote": false,
   "label": "Zug",
   "label_en": "Platoon",
   "label_gender": "m",
   "label_plural": "Züge",
   "label_plural_en": "Platoons",
   "name": "Jägerzug Hörnerklang",
   "own_workspace": false,
   "parent_unit": 87,
   "path": "Jägerkorps › Jägerzug Hörnerklang",
   "roles": [
    {
     "contact_email": "",
     "department": 90,
     "holders": [
      {
       "id": 146,
       "membership": 340,
       "name": "Hannes Ausgedachtler",
       "valid_from": "2020-03-01"
      }
     ],
     "id": 145,
     "name": "Oberleutnant",
     "on_letterhead": false,
     "on_website": true,
     "permissions": [],
     "position": 1,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 90,
     "holders": [
      {
       "id": 147,
       "membership": 341,
       "name": "Klara Probandt",
       "valid_from": "2022-11-01"
      }
     ],
     "id": 146,
     "name": "Leutnant",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 2,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 90,
     "holders": [
      {
       "id": 148,
       "membership": 342,
       "name": "Ludwig Simulanski",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 147,
     "name": "Spieß",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 3,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 90,
     "holders": [
      {
       "id": 149,
       "membership": 343,
       "name": "Dennis Annahmer",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 148,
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
   "id": 91,
   "is_active": true,
   "is_remote": false,
   "label": "Zug",
   "label_en": "Platoon",
   "label_gender": "m",
   "label_plural": "Züge",
   "label_plural_en": "Platoons",
   "name": "Jägerzug Edelweiß",
   "own_workspace": false,
   "parent_unit": 87,
   "path": "Jägerkorps › Jägerzug Edelweiß",
   "roles": [
    {
     "contact_email": "",
     "department": 91,
     "holders": [
      {
       "id": 150,
       "membership": 354,
       "name": "Hannes Beispielhoff",
       "valid_from": "2022-12-01"
      }
     ],
     "id": 149,
     "name": "Oberleutnant",
     "on_letterhead": false,
     "on_website": true,
     "permissions": [],
     "position": 1,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 91,
     "holders": [
      {
       "id": 151,
       "membership": 355,
       "name": "Malte Platzhalter-Berg",
       "valid_from": "2024-03-01"
      }
     ],
     "id": 150,
     "name": "Leutnant",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 2,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 91,
     "holders": [
      {
       "id": 152,
       "membership": 356,
       "name": "Emil Simulanski",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 151,
     "name": "Spieß",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 3,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 91,
     "holders": [
      {
       "id": 153,
       "membership": 357,
       "name": "Luise Vorlagenberg",
       "valid_from": "2024-10-01"
      }
     ],
     "id": 152,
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
   "id": 92,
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
     "department": 92,
     "holders": [
      {
       "id": 154,
       "membership": 366,
       "name": "Albert Modellhaus",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 153,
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
     "department": 92,
     "holders": [
      {
       "id": 155,
       "membership": 367,
       "name": "Gregor Modellhaus",
       "valid_from": "2022-09-01"
      }
     ],
     "id": 154,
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
     "department": 92,
     "holders": [
      {
       "id": 156,
       "membership": 368,
       "name": "Frieda Beispielhoff",
       "valid_from": "2022-12-01"
      }
     ],
     "id": 155,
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
   "id": 93,
   "is_active": true,
   "is_remote": false,
   "label": "Zug",
   "label_en": "Platoon",
   "label_gender": "m",
   "label_plural": "Züge",
   "label_plural_en": "Platoons",
   "name": "Zug Fröhliche Runde",
   "own_workspace": false,
   "parent_unit": 92,
   "path": "Schützenlust › Zug Fröhliche Runde",
   "roles": [
    {
     "contact_email": "",
     "department": 93,
     "holders": [
      {
       "id": 157,
       "membership": 369,
       "name": "Ludwig Schablonenkamp",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 156,
     "name": "Oberleutnant",
     "on_letterhead": false,
     "on_website": true,
     "permissions": [],
     "position": 1,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 93,
     "holders": [
      {
       "id": 158,
       "membership": 370,
       "name": "Felix Exemplarius",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 157,
     "name": "Leutnant",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 2,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 93,
     "holders": [
      {
       "id": 159,
       "membership": 371,
       "name": "Paula Ausgedachtler",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 158,
     "name": "Spieß",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 3,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 93,
     "holders": [
      {
       "id": 160,
       "membership": 372,
       "name": "Greta Musterfeld",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 159,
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
   "id": 94,
   "is_active": true,
   "is_remote": false,
   "label": "Zug",
   "label_en": "Platoon",
   "label_gender": "m",
   "label_plural": "Züge",
   "label_plural_en": "Platoons",
   "name": "Zug Gut Schuss",
   "own_workspace": false,
   "parent_unit": 92,
   "path": "Schützenlust › Zug Gut Schuss",
   "roles": [
    {
     "contact_email": "",
     "department": 94,
     "holders": [
      {
       "id": 161,
       "membership": 375,
       "name": "Klara Simulanski",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 160,
     "name": "Oberleutnant",
     "on_letterhead": false,
     "on_website": true,
     "permissions": [],
     "position": 1,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 94,
     "holders": [
      {
       "id": 162,
       "membership": 376,
       "name": "Ingo Modellhaus",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 161,
     "name": "Leutnant",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 2,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 94,
     "holders": [
      {
       "id": 163,
       "membership": 377,
       "name": "Ida Probandt",
       "valid_from": "2018-03-01"
      }
     ],
     "id": 162,
     "name": "Spieß",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 3,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 94,
     "holders": [
      {
       "id": 164,
       "membership": 378,
       "name": "Hannes Annahmer",
       "valid_from": "2021-05-01"
      }
     ],
     "id": 163,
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
   "id": 95,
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
     "department": 95,
     "holders": [
      {
       "id": 165,
       "membership": 387,
       "name": "Ida Musterkötter",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 164,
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
     "department": 95,
     "holders": [
      {
       "id": 166,
       "membership": 388,
       "name": "Anke Annahmer",
       "valid_from": "2021-12-01"
      }
     ],
     "id": 165,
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
     "department": 95,
     "holders": [
      {
       "id": 167,
       "membership": 389,
       "name": "Malte Musterkötter",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 166,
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
   "id": 96,
   "is_active": true,
   "is_remote": false,
   "label": "Zug",
   "label_en": "Platoon",
   "label_gender": "m",
   "label_plural": "Züge",
   "label_plural_en": "Platoons",
   "name": "Batterie Donnerhall",
   "own_workspace": false,
   "parent_unit": 95,
   "path": "Artilleriekorps › Batterie Donnerhall",
   "roles": [
    {
     "contact_email": "",
     "department": 96,
     "holders": [
      {
       "id": 168,
       "membership": 390,
       "name": "Luise Ausdenk",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 167,
     "name": "Oberleutnant",
     "on_letterhead": false,
     "on_website": true,
     "permissions": [],
     "position": 1,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 96,
     "holders": [
      {
       "id": 169,
       "membership": 391,
       "name": "Britta Probandt",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 168,
     "name": "Leutnant",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 2,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 96,
     "holders": [
      {
       "id": 170,
       "membership": 392,
       "name": "Carsten Ausdenk",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 169,
     "name": "Spieß",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 3,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 96,
     "holders": [
      {
       "id": 171,
       "membership": 393,
       "name": "Ludwig Schablonenkamp",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 170,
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
   "id": 97,
   "is_active": true,
   "is_remote": false,
   "label": "Zug",
   "label_en": "Platoon",
   "label_gender": "m",
   "label_plural": "Züge",
   "label_plural_en": "Platoons",
   "name": "Batterie Pulverdampf",
   "own_workspace": false,
   "parent_unit": 95,
   "path": "Artilleriekorps › Batterie Pulverdampf",
   "roles": [
    {
     "contact_email": "",
     "department": 97,
     "holders": [
      {
       "id": 172,
       "membership": 400,
       "name": "Jakob Fiktiwski",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 171,
     "name": "Oberleutnant",
     "on_letterhead": false,
     "on_website": true,
     "permissions": [],
     "position": 1,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 97,
     "holders": [
      {
       "id": 173,
       "membership": 401,
       "name": "Dennis Ausgedachtler",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 172,
     "name": "Leutnant",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 2,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 97,
     "holders": [
      {
       "id": 174,
       "membership": 402,
       "name": "Carsten Simulanski",
       "valid_from": "2017-08-01"
      }
     ],
     "id": 173,
     "name": "Spieß",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 3,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 97,
     "holders": [
      {
       "id": 175,
       "membership": 403,
       "name": "Viktor Annahmer",
       "valid_from": "2022-04-01"
      }
     ],
     "id": 174,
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
   "id": 98,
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
     "department": 98,
     "holders": [
      {
       "id": 176,
       "membership": 412,
       "name": "Paul Fiktiwski",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 175,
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
     "department": 98,
     "holders": [
      {
       "id": 177,
       "membership": 413,
       "name": "Hannes Simulanski",
       "valid_from": "2016-08-01"
      }
     ],
     "id": 176,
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
     "department": 98,
     "holders": [
      {
       "id": 178,
       "membership": 414,
       "name": "Anke Musterkötter",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 177,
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
   "id": 99,
   "is_active": true,
   "is_remote": false,
   "label": "Zug",
   "label_en": "Platoon",
   "label_gender": "m",
   "label_plural": "Züge",
   "label_plural_en": "Platoons",
   "name": "Reiterzug Steigbügel",
   "own_workspace": false,
   "parent_unit": 98,
   "path": "Reiterkorps › Reiterzug Steigbügel",
   "roles": [
    {
     "contact_email": "",
     "department": 99,
     "holders": [
      {
       "id": 179,
       "membership": 415,
       "name": "Sven Exemplarius",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 178,
     "name": "Oberleutnant",
     "on_letterhead": false,
     "on_website": true,
     "permissions": [],
     "position": 1,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 99,
     "holders": [
      {
       "id": 180,
       "membership": 416,
       "name": "Paul Entwurfner",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 179,
     "name": "Leutnant",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 2,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 99,
     "holders": [
      {
       "id": 181,
       "membership": 417,
       "name": "Nils Musterkötter",
       "valid_from": "2016-11-01"
      }
     ],
     "id": 180,
     "name": "Spieß",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 3,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 99,
     "holders": [
      {
       "id": 182,
       "membership": 418,
       "name": "Carsten Schablonenkamp",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 181,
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
   "id": 100,
   "is_active": true,
   "is_remote": false,
   "label": "Zug",
   "label_en": "Platoon",
   "label_gender": "m",
   "label_plural": "Züge",
   "label_plural_en": "Platoons",
   "name": "Reiterzug Hufeisen",
   "own_workspace": false,
   "parent_unit": 98,
   "path": "Reiterkorps › Reiterzug Hufeisen",
   "roles": [
    {
     "contact_email": "",
     "department": 100,
     "holders": [
      {
       "id": 183,
       "membership": 419,
       "name": "Paula Testermann",
       "valid_from": "2023-02-01"
      }
     ],
     "id": 182,
     "name": "Oberleutnant",
     "on_letterhead": false,
     "on_website": true,
     "permissions": [],
     "position": 1,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 100,
     "holders": [
      {
       "id": 184,
       "membership": 420,
       "name": "Timo Probandt",
       "valid_from": "2025-08-01"
      }
     ],
     "id": 183,
     "name": "Leutnant",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 2,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 100,
     "holders": [
      {
       "id": 185,
       "membership": 421,
       "name": "Dennis Beispielhoff",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 184,
     "name": "Spieß",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 3,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 100,
     "holders": [
      {
       "id": 186,
       "membership": 422,
       "name": "Malte Exemplarius",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 185,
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
   "id": 101,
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
     "department": 101,
     "holders": [
      {
       "id": 187,
       "membership": 433,
       "name": "Frieda Schablonenkamp",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 186,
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
     "department": 101,
     "holders": [
      {
       "id": 188,
       "membership": 434,
       "name": "Yannick Pseudonymer",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 187,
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
     "department": 101,
     "holders": [
      {
       "id": 189,
       "membership": 435,
       "name": "Malte Probst-Erfunden",
       "valid_from": "2017-09-01"
      }
     ],
     "id": 188,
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
   "id": 102,
   "is_active": true,
   "is_remote": false,
   "label": "Zug",
   "label_en": "Platoon",
   "label_gender": "m",
   "label_plural": "Züge",
   "label_plural_en": "Platoons",
   "name": "Zug Ins Schwarze",
   "own_workspace": false,
   "parent_unit": 101,
   "path": "Scheibenschützen › Zug Ins Schwarze",
   "roles": [
    {
     "contact_email": "",
     "department": 102,
     "holders": [
      {
       "id": 190,
       "membership": 436,
       "name": "Anke Simulanski",
       "valid_from": "2023-03-01"
      }
     ],
     "id": 189,
     "name": "Oberleutnant",
     "on_letterhead": false,
     "on_website": true,
     "permissions": [],
     "position": 1,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 102,
     "holders": [
      {
       "id": 191,
       "membership": 437,
       "name": "Ulrich Vorlagenberg",
       "valid_from": "2022-03-01"
      }
     ],
     "id": 190,
     "name": "Leutnant",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 2,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 102,
     "holders": [
      {
       "id": 192,
       "membership": 438,
       "name": "Gregor Schablonenkamp",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 191,
     "name": "Spieß",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 3,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 102,
     "holders": [
      {
       "id": 193,
       "membership": 439,
       "name": "Dennis Vorlagenberg",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 192,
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
   "id": 103,
   "is_active": true,
   "is_remote": false,
   "label": "Zug",
   "label_en": "Platoon",
   "label_gender": "m",
   "label_plural": "Züge",
   "label_plural_en": "Platoons",
   "name": "Zug Zehner",
   "own_workspace": false,
   "parent_unit": 101,
   "path": "Scheibenschützen › Zug Zehner",
   "roles": [
    {
     "contact_email": "",
     "department": 103,
     "holders": [
      {
       "id": 194,
       "membership": 445,
       "name": "Carsten Musterkötter",
       "valid_from": "2023-04-01"
      }
     ],
     "id": 193,
     "name": "Oberleutnant",
     "on_letterhead": false,
     "on_website": true,
     "permissions": [],
     "position": 1,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 103,
     "holders": [
      {
       "id": 195,
       "membership": 446,
       "name": "Hanna Exemplarius",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 194,
     "name": "Leutnant",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 2,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 103,
     "holders": [
      {
       "id": 196,
       "membership": 447,
       "name": "Walter Testermann",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 195,
     "name": "Spieß",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 3,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 103,
     "holders": [
      {
       "id": 197,
       "membership": 448,
       "name": "Rita Pseudonymer",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 196,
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
   "id": 104,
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
     "department": 104,
     "holders": [
      {
       "id": 198,
       "membership": 459,
       "name": "Kurt Ausgedachtler",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 197,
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
     "department": 104,
     "holders": [
      {
       "id": 199,
       "membership": 460,
       "name": "Viktor Platzhalter-Berg",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 198,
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
     "department": 104,
     "holders": [
      {
       "id": 200,
       "membership": 461,
       "name": "Luise Probst-Erfunden",
       "valid_from": "2025-12-01"
      }
     ],
     "id": 199,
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
   "id": 105,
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
  "contact_role": 200,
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
  "id": 82,
  "imprint_key": "MDYSuBE_",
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
  "logo_dark_url": "/media/logos/organisationen/82-dunkel-20261208082349.png",
  "logo_url": "/media/logos/organisationen/82-20261208082349.png",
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
   "gradients": [
    {
     "colors": [
      "#14365d",
      "#336699"
     ],
     "contrast": 6,
     "direction": "right",
     "from": 0,
     "name": "Himmel",
     "on_color": "#ffffff",
     "to": 2
    }
   ],
   "inherited_from": {
    "colors": "Schützenverein Musterstadt 1823 e.V.",
    "logo": "Schützenverein Musterstadt 1823 e.V."
   },
   "logo_dark_url": "/media/logos/organisationen/82-dunkel-20261208082349.png",
   "logo_url": "/media/logos/organisationen/82-20261208082349.png",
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
    },
    {
     "color": "#336699",
     "name": "Himmelblau",
     "on_color": "#ffffff",
     "use": ""
    }
   ],
   "palette_roles": {},
   "palette_roles_in_app": false,
   "primary": "#14365d"
  },
  "extra_colors": [
   {
    "color": "#336699",
    "name": "Himmelblau"
   }
  ],
  "gradients": [
   {
    "direction": "right",
    "from": 0,
    "name": "Himmel",
    "to": 2
   }
  ],
  "has_icon": false,
  "logo_dark_url": "/media/logos/organisationen/82-dunkel-20261208082349.png",
  "logo_url": "/media/logos/organisationen/82-20261208082349.png",
  "palette_roles": {},
  "palette_roles_in_app": false,
  "primary_color": "#14365d",
  "primary_color_name": "",
  "primary_color_use": ""
 }
]

export const kette: (AuditChain)[] = [
 {
  "check": {
   "checked_at": "2026-12-08T08:23:50.438859Z",
   "cleared": 0,
   "entries": 62,
   "head_hash": "bb1fe44eaa6b64e74907b96c6f8cd66023ea7d707466a713440ebca2cbd94d49",
   "head_seq": 62,
   "ok": true,
   "problems": []
  }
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
   "id": 82,
   "imprint_key": "MDYSuBE_",
   "label": "Verein",
   "label_plural": "Vereine",
   "lsb_report_enabled": false,
   "menu_layout": {
    "areas": [
     {
      "id": "start"
     },
     {
      "id": "mitglieder"
     },
     {
      "id": "untereinheiten"
     },
     {
      "id": "planung"
     },
     {
      "id": "kommunikation"
     },
     {
      "id": "webseite"
     },
     {
      "id": "vereinsleben"
     },
     {
      "id": "finanzen"
     },
     {
      "id": "verein"
     },
     {
      "id": "wettbewerbe"
     }
    ],
    "items": {},
    "v": 1
   },
   "modules": [
    "api",
    "awards",
    "billing",
    "bookings",
    "calls",
    "cards",
    "chronicle",
    "circulars",
    "competitions",
    "docs",
    "donations",
    "entries",
    "events",
    "expenses",
    "finance",
    "grants",
    "helpers",
    "honors",
    "infrastructure",
    "material",
    "mcp",
    "meetings",
    "members",
    "music",
    "obligations",
    "orders",
    "pinboard",
    "portal",
    "punchcards",
    "qualifications",
    "registrations",
    "rides",
    "scores",
    "shooting",
    "social",
    "surveys",
    "tabs",
    "tax",
    "teams",
    "todos",
    "training",
    "website"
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
    "tabs.edit",
    "tabs.view",
    "teams.edit",
    "teams.view",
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
    "gradients": [
     {
      "colors": [
       "#14365d",
       "#336699"
      ],
      "contrast": 6,
      "direction": "right",
      "from": 0,
      "name": "Himmel",
      "on_color": "#ffffff",
      "to": 2
     }
    ],
    "inherited_from": {
     "colors": "Schützenverein Musterstadt 1823 e.V.",
     "logo": "Schützenverein Musterstadt 1823 e.V."
    },
    "logo_dark_url": "/media/logos/organisationen/82-dunkel-20261208082349.png",
    "logo_url": "/media/logos/organisationen/82-20261208082349.png",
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
     },
     {
      "color": "#336699",
      "name": "Himmelblau",
      "on_color": "#ffffff",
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
  "can_undo": true,
  "layout": {
   "areas": [
    {
     "id": "start"
    },
    {
     "id": "mitglieder"
    },
    {
     "id": "untereinheiten"
    },
    {
     "id": "planung"
    },
    {
     "id": "kommunikation"
    },
    {
     "id": "webseite"
    },
    {
     "id": "vereinsleben"
    },
    {
     "id": "finanzen"
    },
    {
     "id": "verein"
    },
    {
     "id": "wettbewerbe"
    }
   ],
   "items": {},
   "v": 1
  },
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
    "mannschaften": "planung",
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
    "verzehrkonto": "vereinsleben",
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
  "id": 82,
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
   "id": 4,
   "kind": "instagram",
   "kind_label": "Instagram",
   "label": "",
   "position": 0,
   "url": "https://instagram.example.test/sv-musterstadt"
  },
  {
   "display": "facebook.example.test/sv-musterstadt",
   "id": 5,
   "kind": "facebook",
   "kind_label": "Facebook",
   "label": "",
   "position": 1,
   "url": "https://facebook.example.test/sv-musterstadt"
  },
  {
   "display": "tiktok.example.test/sv-musterstadt",
   "id": 6,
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
    "created_at": "2026-12-08T08:23:40.956944Z",
    "detail": "möchte eigene Daten ändern",
    "kind": "change_request",
    "kind_label": "Datenänderung",
    "link": "/mitglieder/anfragen/aenderungen",
    "membership": 313,
    "ref": 2,
    "title": "Mia Erdachtberg"
   },
   {
    "area": "members",
    "created_at": "2026-12-08T08:23:51.247924Z",
    "detail": "für ermäßigte Beiträge",
    "highlight": false,
    "kind": "fee_proofs_review",
    "kind_label": "Beitragsnachweise",
    "link": "/mitglieder/beitragsnachweise",
    "title": "1 Nachweis prüfen"
   },
   {
    "area": "members",
    "created_at": "2026-12-08T08:23:51.262228Z",
    "detail": "Ermäßigung beenden?",
    "highlight": false,
    "kind": "fee_proofs_stale",
    "kind_label": "Beitragsnachweise",
    "link": "/mitglieder/beitragsnachweise?stand=zwei-jahre",
    "title": "1 Ermäßigung ohne Nachweis seit zwei Jahren"
   },
   {
    "area": "finance",
    "created_at": "2026-12-08",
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
    "title": "56 Buchungen ohne Beleg"
   },
   {
    "area": "meetings",
    "created_at": "2026-12-08T08:23:41.978079Z",
    "detail": "aufnehmen oder ablehnen",
    "kind": "meeting_motions",
    "kind_label": "Versammlung",
    "link": "/versammlungen?versammlung=9",
    "title": "1 Antrag zu „Jahreshauptversammlung“ eingegangen"
   },
   {
    "area": "todos",
    "can_edit": true,
    "created_at": "2026-12-08T08:23:42.147621Z",
    "detail": "13.12.2026",
    "due_label": "2026-12-13",
    "highlight": false,
    "kind": "todo",
    "kind_label": "Aufgabe",
    "link": "/aufgaben?aufgabe=13",
    "overdue": false,
    "ref": 13,
    "title": "Fahne abholen",
    "version": 3
   },
   {
    "area": "todos",
    "can_edit": true,
    "created_at": "2026-12-08T08:23:35.661472Z",
    "detail": "22.12.2026",
    "due_label": "2026-12-22",
    "highlight": false,
    "kind": "todo",
    "kind_label": "Aufgabe",
    "link": "/aufgaben?aufgabe=8",
    "overdue": false,
    "ref": 8,
    "title": "Festzelt für das Schützenfest bestellen",
    "version": 1
   },
   {
    "area": "todos",
    "can_edit": true,
    "created_at": "2026-12-08T08:23:35.802979Z",
    "detail": "29.12.2026",
    "due_label": "2026-12-29",
    "highlight": false,
    "kind": "todo",
    "kind_label": "Aufgabe",
    "link": "/aufgaben?aufgabe=11",
    "overdue": false,
    "ref": 11,
    "title": "Kassenprüfung terminieren",
    "version": 1
   },
   {
    "area": "todos",
    "can_edit": true,
    "created_at": "2026-12-08T08:23:35.748794Z",
    "detail": "07.01.2027",
    "due_label": "2027-01-07",
    "highlight": false,
    "kind": "todo",
    "kind_label": "Aufgabe",
    "link": "/aufgaben?aufgabe=9",
    "overdue": false,
    "ref": 9,
    "title": "Königssilber zur Reinigung bringen",
    "version": 1
   },
   {
    "area": "todos",
    "can_edit": true,
    "created_at": "2026-12-08T08:23:35.879313Z",
    "detail": "22.01.2027",
    "due_label": "2027-01-22",
    "highlight": false,
    "kind": "todo",
    "kind_label": "Aufgabe",
    "link": "/aufgaben?aufgabe=12",
    "overdue": false,
    "ref": 12,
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
  "count": 63,
  "page": 1,
  "pages": 2,
  "results": [
   {
    "action": "update",
    "action_label": "geändert",
    "changes": {
     "bis": [
      null,
      "2027-12-08"
     ]
    },
    "id": 188,
    "object_repr": "Rollenzuordnung 119",
    "object_type": "Rollenzuordnung",
    "timestamp": "2026-12-08T09:23:50.525542+01:00",
    "undo": null,
    "user_email": "vorstand@sv-musterstadt.test",
    "via": ""
   },
   {
    "action": "update",
    "action_label": "geändert",
    "changes": {
     "Anordnung des Menüs": [
      "Standard",
      "eigene"
     ]
    },
    "id": 187,
    "object_repr": "Schützenverein Musterstadt 1823 e.V.",
    "object_type": "Organisation",
    "timestamp": "2026-12-08T09:23:50.333666+01:00",
    "undo": {
     "change_set": "d502f9c7-20ca-4a2c-8d7a-4b397d772692",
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
     "Vorschaubild der Homepage": [
      "",
      "homepages/83-20261208082350.jpg"
     ]
    },
    "id": 186,
    "object_repr": "Grenadierkorps",
    "object_type": "Korps",
    "timestamp": "2026-12-08T09:23:50.278793+01:00",
    "undo": null,
    "user_email": "vorstand@sv-musterstadt.test",
    "via": ""
   },
   {
    "action": "update",
    "action_label": "geändert",
    "changes": {
     "Logo/Wappen für den Dunkelmodus": [
      "",
      "logos/abteilungen/83-dunkel-20261208082350.png"
     ]
    },
    "id": 185,
    "object_repr": "Grenadierkorps",
    "object_type": "Korps",
    "timestamp": "2026-12-08T09:23:50.231970+01:00",
    "undo": null,
    "user_email": "vorstand@sv-musterstadt.test",
    "via": ""
   },
   {
    "action": "update",
    "action_label": "geändert",
    "changes": {
     "Logo/Wappen": [
      "",
      "logos/abteilungen/83-20261208082350.png"
     ]
    },
    "id": 184,
    "object_repr": "Grenadierkorps",
    "object_type": "Korps",
    "timestamp": "2026-12-08T09:23:50.171728+01:00",
    "undo": null,
    "user_email": "vorstand@sv-musterstadt.test",
    "via": ""
   },
   {
    "action": "update",
    "action_label": "geändert",
    "changes": {
     "Verläufe": [
      [],
      [
       {
        "direction": "down",
        "from": 0,
        "name": "Wiese",
        "to": 2
       }
      ]
     ],
     "weitere Farben": [
      [],
      [
       {
        "color": "#669933",
        "name": "Wiesengrün"
       }
      ]
     ]
    },
    "id": 183,
    "object_repr": "Grenadierkorps",
    "object_type": "Korps",
    "timestamp": "2026-12-08T09:23:50.074371+01:00",
    "undo": {
     "change_set": "8ada56aa-960f-407d-bc43-f5bc765e9073",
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
     "Logo/Wappen für den Dunkelmodus": [
      "",
      "logos/organisationen/82-dunkel-20261208082349.png"
     ]
    },
    "id": 182,
    "object_repr": "Schützenverein Musterstadt 1823 e.V.",
    "object_type": "Organisation",
    "timestamp": "2026-12-08T09:23:49.759362+01:00",
    "undo": null,
    "user_email": "vorstand@sv-musterstadt.test",
    "via": ""
   },
   {
    "action": "update",
    "action_label": "geändert",
    "changes": {
     "Logo/Wappen": [
      "",
      "logos/organisationen/82-20261208082349.png"
     ]
    },
    "id": 181,
    "object_repr": "Schützenverein Musterstadt 1823 e.V.",
    "object_type": "Organisation",
    "timestamp": "2026-12-08T09:23:49.698574+01:00",
    "undo": null,
    "user_email": "vorstand@sv-musterstadt.test",
    "via": ""
   },
   {
    "action": "update",
    "action_label": "geändert",
    "changes": {
     "Verläufe": [
      [],
      [
       {
        "direction": "right",
        "from": 0,
        "name": "Himmel",
        "to": 2
       }
      ]
     ],
     "weitere Farben": [
      [],
      [
       {
        "color": "#336699",
        "name": "Himmelblau"
       }
      ]
     ]
    },
    "id": 180,
    "object_repr": "Schützenverein Musterstadt 1823 e.V.",
    "object_type": "Organisation",
    "timestamp": "2026-12-08T09:23:49.622064+01:00",
    "undo": {
     "change_set": "fd8296a3-1c1b-4248-b9be-c603a44b5874",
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
     "Fassung": [
      null,
      "1 (Meldung)"
     ],
     "Meldeweg": [
      null,
      "Brief"
     ]
    },
    "id": 178,
    "object_repr": "Meldung Kreisvergleichsschießen",
    "object_type": "Meldung",
    "timestamp": "2026-12-08T09:23:49.077317+01:00",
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
      313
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
      6
     ],
     "entry": [
      null,
      10
     ],
     "team": [
      null,
      2
     ]
    },
    "id": 177,
    "object_repr": "gemeldete Person 2",
    "object_type": "gemeldete Person",
    "timestamp": "2026-12-08T09:23:48.976126+01:00",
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
      6
     ],
     "entry": [
      null,
      10
     ]
    },
    "id": 176,
    "object_repr": "SV Musterstadt I",
    "object_type": "gemeldete Mannschaft",
    "timestamp": "2026-12-08T09:23:48.925212+01:00",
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
      4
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
    "id": 175,
    "object_repr": "Meldung Kreisvergleichsschießen",
    "object_type": "Meldung",
    "timestamp": "2026-12-08T09:23:48.911471+01:00",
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
    "id": 174,
    "object_repr": "Mannschaften",
    "object_type": "Baustein der Ausschreibung",
    "timestamp": "2026-12-08T09:23:48.879121+01:00",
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
      4
     ]
    },
    "id": 173,
    "object_repr": "Mannschaften",
    "object_type": "Baustein der Ausschreibung",
    "timestamp": "2026-12-08T09:23:48.845070+01:00",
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
      "2027-02-06"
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
      "2027-01-17"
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
    "id": 172,
    "object_repr": "Kreisvergleichsschießen",
    "object_type": "Ausschreibung",
    "timestamp": "2026-12-08T09:23:48.835885+01:00",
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
      63
     ],
     "discount": [
      null,
      2
     ],
     "membership": [
      null,
      313
     ],
     "von": [
      null,
      "2015-01-01"
     ]
    },
    "id": 171,
    "object_repr": "discount assignment 2",
    "object_type": "discount assignment",
    "timestamp": "2026-12-08T09:23:48.638953+01:00",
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
    "id": 170,
    "object_repr": "Studierende",
    "object_type": "Ermäßigung mit Nachweis",
    "timestamp": "2026-12-08T09:23:48.592952+01:00",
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
      "1560e483fe1eee9da7fa2aec58cd2ae54ae0c8893a6b6d0346f68d2e0fe95f08"
     ]
    },
    "id": 169,
    "object_repr": "meeting 10",
    "object_type": "meeting",
    "timestamp": "2026-12-08T09:23:48.318311+01:00",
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
    "id": 168,
    "object_repr": "meeting 10",
    "object_type": "meeting",
    "timestamp": "2026-12-08T09:23:48.267163+01:00",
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
    "id": 167,
    "object_repr": "meeting 10",
    "object_type": "meeting",
    "timestamp": "2026-12-08T09:23:48.233381+01:00",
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
    "id": 166,
    "object_repr": "meeting 10",
    "object_type": "meeting",
    "timestamp": "2026-12-08T09:23:48.196023+01:00",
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
    "id": 165,
    "object_repr": "meeting 10",
    "object_type": "meeting",
    "timestamp": "2026-12-08T09:23:48.158881+01:00",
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
      63
     ],
     "event": [
      null,
      45
     ],
     "kind": [
      null,
      5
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
    "id": 164,
    "object_repr": "meeting 10",
    "object_type": "meeting",
    "timestamp": "2026-12-08T09:23:48.113928+01:00",
    "undo": {
     "change_set": "1f78ea05-7c42-412e-aec6-3cd2fbe660ce",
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
    "id": 163,
    "object_repr": "Schützenverein Musterstadt 1823 e.V.",
    "object_type": "Organisation",
    "timestamp": "2026-12-08T09:23:48.023695+01:00",
    "undo": {
     "change_set": "224a2eda-3595-4b59-ac74-383c7fe5f1c2",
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
    "id": 162,
    "object_repr": "Kündigung 3",
    "object_type": "Kündigung",
    "timestamp": "2026-12-08T09:23:47.946869+01:00",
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
    "id": 161,
    "object_repr": "Kündigung 3",
    "object_type": "Kündigung",
    "timestamp": "2026-12-08T09:23:47.917486+01:00",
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
    "id": 160,
    "object_repr": "Schützenverein Musterstadt 1823 e.V.",
    "object_type": "Organisation",
    "timestamp": "2026-12-08T09:23:47.868383+01:00",
    "undo": {
     "change_set": "a0b9b4ee-d445-4ab5-be3c-43274d220f23",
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
    "id": 159,
    "object_repr": "Einladung zum Sommerfest",
    "object_type": "Rundschreiben",
    "timestamp": "2026-12-08T09:23:47.606530+01:00",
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
    "id": 158,
    "object_repr": "Einladung zum Sommerfest",
    "object_type": "Rundschreiben",
    "timestamp": "2026-12-08T09:23:44.863418+01:00",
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
    "id": 157,
    "object_repr": "helper plan 4",
    "object_type": "helper plan",
    "timestamp": "2026-12-08T09:23:44.777631+01:00",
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
      63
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
    "id": 156,
    "object_repr": "helper plan 4",
    "object_type": "helper plan",
    "timestamp": "2026-12-08T09:23:44.681318+01:00",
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
      "40,00 € von Girokonto (2026-0061)"
     ]
    },
    "id": 155,
    "object_repr": "expense claim 2",
    "object_type": "expense claim",
    "timestamp": "2026-12-08T09:23:44.442730+01:00",
    "undo": {
     "change_set": "bbc9f30f-dc5a-4535-a4c3-eefc9d311cd0",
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
    "id": 154,
    "object_repr": "SEPA-Mandat 2",
    "object_type": "SEPA-Mandat",
    "timestamp": "2026-12-08T09:23:43.653620+01:00",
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
    "id": 153,
    "object_repr": "Rechnung 2",
    "object_type": "Rechnung",
    "timestamp": "2026-12-08T09:23:43.580172+01:00",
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
    "id": 152,
    "object_repr": "Rechnung 2",
    "object_type": "Rechnung",
    "timestamp": "2026-12-08T09:23:43.474653+01:00",
    "undo": {
     "change_set": "042c8fbf-d906-495a-ad20-6656f3025f9c",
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
    "id": 151,
    "object_repr": "Aufgabe",
    "object_type": "Aufgabe",
    "timestamp": "2026-12-08T09:23:43.059486+01:00",
    "undo": {
     "change_set": "1ab94d6c-73be-46fe-8975-6f8ec208f0f7",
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
      "2026-12-08T08:23:42.125452+00:00"
     ],
     "version": [
      1,
      2
     ]
    },
    "id": 150,
    "object_repr": "notice 12",
    "object_type": "notice",
    "timestamp": "2026-12-08T09:23:42.132132+01:00",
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
      "2026-12-17"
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
      63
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
    "id": 149,
    "object_repr": "notice 12",
    "object_type": "notice",
    "timestamp": "2026-12-08T09:23:42.100230+01:00",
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
      63
     ],
     "event": [
      null,
      44
     ],
     "kind": [
      null,
      5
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
    "id": 148,
    "object_repr": "meeting 9",
    "object_type": "meeting",
    "timestamp": "2026-12-08T09:23:42.009151+01:00",
    "undo": {
     "change_set": "3e239d63-c1e5-4465-9bea-9cebcce11ac6",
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
    "id": 147,
    "object_repr": "survey 2",
    "object_type": "survey",
    "timestamp": "2026-12-08T09:23:41.173417+01:00",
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
      "2026-12-15T09:23:40.430769+01:00"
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
      63
     ],
     "event": [
      null,
      26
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
    "id": 146,
    "object_repr": "survey 2",
    "object_type": "survey",
    "timestamp": "2026-12-08T09:23:41.128031+01:00",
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
    "id": 145,
    "object_repr": "Vereinsmitgliedschaft 313",
    "object_type": "Mitgliedschaft",
    "timestamp": "2026-12-08T09:23:41.061698+01:00",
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
      "08.12.2026 (Mitglied, App)"
     ]
    },
    "id": 144,
    "object_repr": "Vereinsmitgliedschaft 313",
    "object_type": "Mitgliedschaft",
    "timestamp": "2026-12-08T09:23:41.015628+01:00",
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
    "id": 143,
    "object_repr": "Änderungsmeldung 2",
    "object_type": "Datenänderung",
    "timestamp": "2026-12-08T09:23:40.964369+01:00",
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
    "id": 142,
    "object_repr": "Vereinsmitgliedschaft 313",
    "object_type": "Mitgliedschaft",
    "timestamp": "2026-12-08T09:23:40.907247+01:00",
    "undo": {
     "change_set": "195a8be2-7f39-42b7-ab2f-a3a7d0750bfd",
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
    "id": 141,
    "object_repr": "Generalversammlung",
    "object_type": "Termin",
    "timestamp": "2026-12-08T09:23:40.724361+01:00",
    "undo": {
     "change_set": "1856a5bf-edeb-4880-9f7a-4005bd0a0db8",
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
      "Bezirksjugendtag (04.01.2027)"
     ]
    },
    "id": 140,
    "object_repr": "Bezirksverband",
    "object_type": "Fremder Kalender",
    "timestamp": "2026-12-08T09:23:40.312387+01:00",
    "undo": {
     "change_set": "9e800485-c72f-4732-816e-166cc17b6297",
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
      7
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
    "id": 139,
    "object_repr": "Bezirksverband",
    "object_type": "Fremder Kalender",
    "timestamp": "2026-12-08T09:23:40.022848+01:00",
    "undo": {
     "change_set": "57616bb4-1e3a-4ddd-beda-b6ea6eab28f1",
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
    "id": 138,
    "object_repr": "Kalender öffentlich: False",
    "object_type": "Öffentlicher Kalender",
    "timestamp": "2026-12-08T09:23:39.956910+01:00",
    "undo": {
     "change_set": "300e3e96-dc07-44c5-850d-b05dea9801d9",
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
   "id": "tabs",
   "kind": "area",
   "label": "Verzehrkonto",
   "levels": [
    {
     "code": "tabs.view",
     "label": "Offene Verzehrkonten und Striche sehen",
     "level": "view"
    },
    {
     "code": "tabs.edit",
     "label": "Striche eintragen und zurücknehmen, Artikel pflegen; abrechnen nur zusammen mit dem Recht für Rechnungen",
     "level": "edit"
    }
   ],
   "module": "tabs",
   "permissions": [
    {
     "code": "tabs.view",
     "label": "Offene Verzehrkonten und Striche sehen",
     "level": "view"
    },
    {
     "code": "tabs.edit",
     "label": "Striche eintragen und zurücknehmen, Artikel pflegen; abrechnen nur zusammen mit dem Recht für Rechnungen",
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
   "id": "teams",
   "kind": "area",
   "label": "Mannschaften",
   "levels": [
    {
     "code": "teams.view",
     "label": "Mannschaften und Kader sehen",
     "level": "view"
    },
    {
     "code": "teams.edit",
     "label": "Mannschaften anlegen, Kader pflegen und die nächste Saison vorbereiten",
     "level": "edit"
    }
   ],
   "module": "teams",
   "permissions": [
    {
     "code": "teams.view",
     "label": "Mannschaften und Kader sehen",
     "level": "view"
    },
    {
     "code": "teams.edit",
     "label": "Mannschaften anlegen, Kader pflegen und die nächste Saison vorbereiten",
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
   "id": 200,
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
    "tabs.edit",
    "tabs.view",
    "teams.edit",
    "teams.view",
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
   "id": 201,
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
   "id": 202,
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
   "id": 203,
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
   "id": 204,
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
   "id": 205,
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
   "id": 206,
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
   "id": 207,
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
    "gradients": [
     {
      "colors": [
       "#14365d",
       "#336699"
      ],
      "contrast": 6,
      "direction": "right",
      "from": 0,
      "name": "Himmel",
      "on_color": "#ffffff",
      "to": 2
     }
    ],
    "inherited_from": {
     "colors": "Schützenverein Musterstadt 1823 e.V.",
     "logo": "Grenadierkorps"
    },
    "logo_dark_url": "/media/logos/abteilungen/83-dunkel-20261208082350.png",
    "logo_url": "/media/logos/abteilungen/83-20261208082350.png",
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
     },
     {
      "color": "#336699",
      "name": "Himmelblau",
      "on_color": "#ffffff",
      "use": ""
     }
    ],
    "palette_roles": {},
    "palette_roles_in_app": false,
    "primary": "#14365d"
   },
   "extra_colors": [
    {
     "color": "#669933",
     "name": "Wiesengrün"
    }
   ],
   "fee_exempt": false,
   "fiscal_start_day": 1,
   "fiscal_start_month": 1,
   "founding_year": 1823,
   "gradients": [
    {
     "direction": "down",
     "from": 0,
     "name": "Wiese",
     "to": 2
    }
   ],
   "id": 83,
   "is_active": true,
   "is_remote": false,
   "label": "Korps",
   "label_en": "Corps",
   "label_gender": "n",
   "label_plural": "Korps",
   "label_plural_en": "Corps",
   "logo_dark_url": "/media/logos/abteilungen/83-dunkel-20261208082350.png",
   "logo_url": "/media/logos/abteilungen/83-20261208082350.png",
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
     "department": 83,
     "holders": [
      {
       "id": 122,
       "membership": 283,
       "name": "Walter Platzhalter-Berg",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 119,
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
     "department": 83,
     "holders": [
      {
       "id": 123,
       "membership": 284,
       "name": "Hanna Simulanski",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 120,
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
     "department": 83,
     "holders": [
      {
       "id": 124,
       "membership": 285,
       "name": "Ida Ausgedachtler",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 121,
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
   "unit_hidden_modules": [
    "music"
   ],
   "website": "",
   "website_image_custom": true,
   "website_image_url": "/media/homepages/83-20261208082350.jpg",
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
    "gradients": [
     {
      "colors": [
       "#14365d",
       "#336699"
      ],
      "contrast": 6,
      "direction": "right",
      "from": 0,
      "name": "Himmel",
      "on_color": "#ffffff",
      "to": 2
     }
    ],
    "inherited_from": {
     "colors": "Schützenverein Musterstadt 1823 e.V.",
     "logo": "Grenadierkorps"
    },
    "logo_dark_url": "/media/logos/abteilungen/83-dunkel-20261208082350.png",
    "logo_url": "/media/logos/abteilungen/83-20261208082350.png",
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
     },
     {
      "color": "#336699",
      "name": "Himmelblau",
      "on_color": "#ffffff",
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
   "id": 84,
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
   "parent_unit": 83,
   "path": "Grenadierkorps › Grenadierzug Eichenlaub",
   "primary_color": "",
   "primary_color_name": "",
   "primary_color_use": "",
   "roles": [
    {
     "contact_email": "",
     "department": 84,
     "holders": [
      {
       "id": 125,
       "membership": 286,
       "name": "Jakob Schablonenkamp",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 122,
     "name": "Oberleutnant",
     "on_letterhead": false,
     "on_website": true,
     "permissions": [],
     "position": 1,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 84,
     "holders": [
      {
       "id": 126,
       "membership": 287,
       "name": "Eva Probandt",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 123,
     "name": "Leutnant",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 2,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 84,
     "holders": [
      {
       "id": 127,
       "membership": 288,
       "name": "Oskar Entwurfner",
       "valid_from": "2020-07-01"
      }
     ],
     "id": 124,
     "name": "Spieß",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 3,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 84,
     "holders": [
      {
       "id": 128,
       "membership": 289,
       "name": "Albert Pseudonymer",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 125,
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
    "gradients": [
     {
      "colors": [
       "#14365d",
       "#336699"
      ],
      "contrast": 6,
      "direction": "right",
      "from": 0,
      "name": "Himmel",
      "on_color": "#ffffff",
      "to": 2
     }
    ],
    "inherited_from": {
     "colors": "Schützenverein Musterstadt 1823 e.V.",
     "logo": "Grenadierkorps"
    },
    "logo_dark_url": "/media/logos/abteilungen/83-dunkel-20261208082350.png",
    "logo_url": "/media/logos/abteilungen/83-20261208082350.png",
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
     },
     {
      "color": "#336699",
      "name": "Himmelblau",
      "on_color": "#ffffff",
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
   "id": 85,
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
   "parent_unit": 83,
   "path": "Grenadierkorps › Grenadierzug Treue Kameraden",
   "primary_color": "",
   "primary_color_name": "",
   "primary_color_use": "",
   "roles": [
    {
     "contact_email": "",
     "department": 85,
     "holders": [
      {
       "id": 129,
       "membership": 294,
       "name": "Jakob Pseudonymer",
       "valid_from": "2021-10-01"
      }
     ],
     "id": 126,
     "name": "Oberleutnant",
     "on_letterhead": false,
     "on_website": true,
     "permissions": [],
     "position": 1,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 85,
     "holders": [
      {
       "id": 130,
       "membership": 295,
       "name": "Jakob Pseudonymer",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 127,
     "name": "Leutnant",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 2,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 85,
     "holders": [
      {
       "id": 131,
       "membership": 296,
       "name": "Carsten Ausgedachtler",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 128,
     "name": "Spieß",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 3,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 85,
     "holders": [
      {
       "id": 132,
       "membership": 297,
       "name": "Jakob Annahmer",
       "valid_from": "2020-02-01"
      }
     ],
     "id": 129,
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
    "gradients": [
     {
      "colors": [
       "#14365d",
       "#336699"
      ],
      "contrast": 6,
      "direction": "right",
      "from": 0,
      "name": "Himmel",
      "on_color": "#ffffff",
      "to": 2
     }
    ],
    "inherited_from": {
     "colors": "Schützenverein Musterstadt 1823 e.V.",
     "logo": "Grenadierkorps"
    },
    "logo_dark_url": "/media/logos/abteilungen/83-dunkel-20261208082350.png",
    "logo_url": "/media/logos/abteilungen/83-20261208082350.png",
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
     },
     {
      "color": "#336699",
      "name": "Himmelblau",
      "on_color": "#ffffff",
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
   "id": 86,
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
   "parent_unit": 83,
   "path": "Grenadierkorps › Grenadierzug Frohsinn",
   "primary_color": "",
   "primary_color_name": "",
   "primary_color_use": "",
   "roles": [
    {
     "contact_email": "",
     "department": 86,
     "holders": [
      {
       "id": 133,
       "membership": 306,
       "name": "Mia Fiktiwski",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 130,
     "name": "Oberleutnant",
     "on_letterhead": false,
     "on_website": true,
     "permissions": [],
     "position": 1,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 86,
     "holders": [
      {
       "id": 134,
       "membership": 307,
       "name": "Nils Exemplarius",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 131,
     "name": "Leutnant",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 2,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 86,
     "holders": [
      {
       "id": 135,
       "membership": 308,
       "name": "Viktor Simulanski",
       "valid_from": "2019-10-01"
      }
     ],
     "id": 132,
     "name": "Spieß",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 3,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 86,
     "holders": [],
     "id": 133,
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
    "gradients": [
     {
      "colors": [
       "#14365d",
       "#336699"
      ],
      "contrast": 6,
      "direction": "right",
      "from": 0,
      "name": "Himmel",
      "on_color": "#ffffff",
      "to": 2
     }
    ],
    "inherited_from": {
     "colors": "Schützenverein Musterstadt 1823 e.V.",
     "logo": "Schützenverein Musterstadt 1823 e.V."
    },
    "logo_dark_url": "/media/logos/organisationen/82-dunkel-20261208082349.png",
    "logo_url": "/media/logos/organisationen/82-20261208082349.png",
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
     },
     {
      "color": "#336699",
      "name": "Himmelblau",
      "on_color": "#ffffff",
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
   "id": 87,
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
     "department": 87,
     "holders": [
      {
       "id": 136,
       "membership": 313,
       "name": "Mia Erdachtberg",
       "valid_from": "2021-04-01"
      }
     ],
     "id": 134,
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
     "department": 87,
     "holders": [
      {
       "id": 137,
       "membership": 314,
       "name": "Nils Probst-Erfunden",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 135,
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
     "department": 87,
     "holders": [
      {
       "id": 138,
       "membership": 315,
       "name": "Nils Modellhaus",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 136,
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
    "gradients": [
     {
      "colors": [
       "#14365d",
       "#336699"
      ],
      "contrast": 6,
      "direction": "right",
      "from": 0,
      "name": "Himmel",
      "on_color": "#ffffff",
      "to": 2
     }
    ],
    "inherited_from": {
     "colors": "Schützenverein Musterstadt 1823 e.V.",
     "logo": "Schützenverein Musterstadt 1823 e.V."
    },
    "logo_dark_url": "/media/logos/organisationen/82-dunkel-20261208082349.png",
    "logo_url": "/media/logos/organisationen/82-20261208082349.png",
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
     },
     {
      "color": "#336699",
      "name": "Himmelblau",
      "on_color": "#ffffff",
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
   "id": 88,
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
   "parent_unit": 87,
   "path": "Jägerkorps › Jägerzug Grünröcke",
   "primary_color": "",
   "primary_color_name": "",
   "primary_color_use": "",
   "roles": [
    {
     "contact_email": "",
     "department": 88,
     "holders": [
      {
       "id": 139,
       "membership": 316,
       "name": "Ludwig Beispielhoff",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 137,
     "name": "Oberleutnant",
     "on_letterhead": false,
     "on_website": true,
     "permissions": [],
     "position": 1,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 88,
     "holders": [
      {
       "id": 140,
       "membership": 317,
       "name": "Robert Exemplarius",
       "valid_from": "2016-02-01"
      }
     ],
     "id": 138,
     "name": "Leutnant",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 2,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 88,
     "holders": [
      {
       "id": 141,
       "membership": 318,
       "name": "Dennis Pseudonymer",
       "valid_from": "2020-02-01"
      }
     ],
     "id": 139,
     "name": "Spieß",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 3,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 88,
     "holders": [
      {
       "id": 142,
       "membership": 319,
       "name": "Paul Beispielhoff",
       "valid_from": "2025-01-01"
      }
     ],
     "id": 140,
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
    "gradients": [
     {
      "colors": [
       "#14365d",
       "#336699"
      ],
      "contrast": 6,
      "direction": "right",
      "from": 0,
      "name": "Himmel",
      "on_color": "#ffffff",
      "to": 2
     }
    ],
    "inherited_from": {
     "colors": "Schützenverein Musterstadt 1823 e.V.",
     "logo": "Schützenverein Musterstadt 1823 e.V."
    },
    "logo_dark_url": "/media/logos/organisationen/82-dunkel-20261208082349.png",
    "logo_url": "/media/logos/organisationen/82-20261208082349.png",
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
     },
     {
      "color": "#336699",
      "name": "Himmelblau",
      "on_color": "#ffffff",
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
   "id": 89,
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
   "parent_unit": 87,
   "path": "Jägerkorps › Jägerzug Waldeslust",
   "primary_color": "",
   "primary_color_name": "",
   "primary_color_use": "",
   "roles": [
    {
     "contact_email": "",
     "department": 89,
     "holders": [
      {
       "id": 143,
       "membership": 327,
       "name": "Ulrich Annahmer",
       "valid_from": "2024-10-01"
      }
     ],
     "id": 141,
     "name": "Oberleutnant",
     "on_letterhead": false,
     "on_website": true,
     "permissions": [],
     "position": 1,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 89,
     "holders": [
      {
       "id": 144,
       "membership": 328,
       "name": "Ulrich Entwurfner",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 142,
     "name": "Leutnant",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 2,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 89,
     "holders": [
      {
       "id": 145,
       "membership": 329,
       "name": "Klara Ausgedachtler",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 143,
     "name": "Spieß",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 3,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 89,
     "holders": [],
     "id": 144,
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
    "gradients": [
     {
      "colors": [
       "#14365d",
       "#336699"
      ],
      "contrast": 6,
      "direction": "right",
      "from": 0,
      "name": "Himmel",
      "on_color": "#ffffff",
      "to": 2
     }
    ],
    "inherited_from": {
     "colors": "Schützenverein Musterstadt 1823 e.V.",
     "logo": "Schützenverein Musterstadt 1823 e.V."
    },
    "logo_dark_url": "/media/logos/organisationen/82-dunkel-20261208082349.png",
    "logo_url": "/media/logos/organisationen/82-20261208082349.png",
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
     },
     {
      "color": "#336699",
      "name": "Himmelblau",
      "on_color": "#ffffff",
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
   "id": 90,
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
   "parent_unit": 87,
   "path": "Jägerkorps › Jägerzug Hörnerklang",
   "primary_color": "",
   "primary_color_name": "",
   "primary_color_use": "",
   "roles": [
    {
     "contact_email": "",
     "department": 90,
     "holders": [
      {
       "id": 146,
       "membership": 340,
       "name": "Hannes Ausgedachtler",
       "valid_from": "2020-03-01"
      }
     ],
     "id": 145,
     "name": "Oberleutnant",
     "on_letterhead": false,
     "on_website": true,
     "permissions": [],
     "position": 1,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 90,
     "holders": [
      {
       "id": 147,
       "membership": 341,
       "name": "Klara Probandt",
       "valid_from": "2022-11-01"
      }
     ],
     "id": 146,
     "name": "Leutnant",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 2,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 90,
     "holders": [
      {
       "id": 148,
       "membership": 342,
       "name": "Ludwig Simulanski",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 147,
     "name": "Spieß",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 3,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 90,
     "holders": [
      {
       "id": 149,
       "membership": 343,
       "name": "Dennis Annahmer",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 148,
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
    "gradients": [
     {
      "colors": [
       "#14365d",
       "#336699"
      ],
      "contrast": 6,
      "direction": "right",
      "from": 0,
      "name": "Himmel",
      "on_color": "#ffffff",
      "to": 2
     }
    ],
    "inherited_from": {
     "colors": "Schützenverein Musterstadt 1823 e.V.",
     "logo": "Schützenverein Musterstadt 1823 e.V."
    },
    "logo_dark_url": "/media/logos/organisationen/82-dunkel-20261208082349.png",
    "logo_url": "/media/logos/organisationen/82-20261208082349.png",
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
     },
     {
      "color": "#336699",
      "name": "Himmelblau",
      "on_color": "#ffffff",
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
   "id": 91,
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
   "parent_unit": 87,
   "path": "Jägerkorps › Jägerzug Edelweiß",
   "primary_color": "",
   "primary_color_name": "",
   "primary_color_use": "",
   "roles": [
    {
     "contact_email": "",
     "department": 91,
     "holders": [
      {
       "id": 150,
       "membership": 354,
       "name": "Hannes Beispielhoff",
       "valid_from": "2022-12-01"
      }
     ],
     "id": 149,
     "name": "Oberleutnant",
     "on_letterhead": false,
     "on_website": true,
     "permissions": [],
     "position": 1,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 91,
     "holders": [
      {
       "id": 151,
       "membership": 355,
       "name": "Malte Platzhalter-Berg",
       "valid_from": "2024-03-01"
      }
     ],
     "id": 150,
     "name": "Leutnant",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 2,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 91,
     "holders": [
      {
       "id": 152,
       "membership": 356,
       "name": "Emil Simulanski",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 151,
     "name": "Spieß",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 3,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 91,
     "holders": [
      {
       "id": 153,
       "membership": 357,
       "name": "Luise Vorlagenberg",
       "valid_from": "2024-10-01"
      }
     ],
     "id": 152,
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
    "gradients": [
     {
      "colors": [
       "#14365d",
       "#336699"
      ],
      "contrast": 6,
      "direction": "right",
      "from": 0,
      "name": "Himmel",
      "on_color": "#ffffff",
      "to": 2
     }
    ],
    "inherited_from": {
     "colors": "Schützenverein Musterstadt 1823 e.V.",
     "logo": "Schützenverein Musterstadt 1823 e.V."
    },
    "logo_dark_url": "/media/logos/organisationen/82-dunkel-20261208082349.png",
    "logo_url": "/media/logos/organisationen/82-20261208082349.png",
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
     },
     {
      "color": "#336699",
      "name": "Himmelblau",
      "on_color": "#ffffff",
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
   "id": 92,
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
     "department": 92,
     "holders": [
      {
       "id": 154,
       "membership": 366,
       "name": "Albert Modellhaus",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 153,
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
     "department": 92,
     "holders": [
      {
       "id": 155,
       "membership": 367,
       "name": "Gregor Modellhaus",
       "valid_from": "2022-09-01"
      }
     ],
     "id": 154,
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
     "department": 92,
     "holders": [
      {
       "id": 156,
       "membership": 368,
       "name": "Frieda Beispielhoff",
       "valid_from": "2022-12-01"
      }
     ],
     "id": 155,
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
    "gradients": [
     {
      "colors": [
       "#14365d",
       "#336699"
      ],
      "contrast": 6,
      "direction": "right",
      "from": 0,
      "name": "Himmel",
      "on_color": "#ffffff",
      "to": 2
     }
    ],
    "inherited_from": {
     "colors": "Schützenverein Musterstadt 1823 e.V.",
     "logo": "Schützenverein Musterstadt 1823 e.V."
    },
    "logo_dark_url": "/media/logos/organisationen/82-dunkel-20261208082349.png",
    "logo_url": "/media/logos/organisationen/82-20261208082349.png",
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
     },
     {
      "color": "#336699",
      "name": "Himmelblau",
      "on_color": "#ffffff",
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
   "id": 93,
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
   "parent_unit": 92,
   "path": "Schützenlust › Zug Fröhliche Runde",
   "primary_color": "",
   "primary_color_name": "",
   "primary_color_use": "",
   "roles": [
    {
     "contact_email": "",
     "department": 93,
     "holders": [
      {
       "id": 157,
       "membership": 369,
       "name": "Ludwig Schablonenkamp",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 156,
     "name": "Oberleutnant",
     "on_letterhead": false,
     "on_website": true,
     "permissions": [],
     "position": 1,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 93,
     "holders": [
      {
       "id": 158,
       "membership": 370,
       "name": "Felix Exemplarius",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 157,
     "name": "Leutnant",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 2,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 93,
     "holders": [
      {
       "id": 159,
       "membership": 371,
       "name": "Paula Ausgedachtler",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 158,
     "name": "Spieß",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 3,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 93,
     "holders": [
      {
       "id": 160,
       "membership": 372,
       "name": "Greta Musterfeld",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 159,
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
    "gradients": [
     {
      "colors": [
       "#14365d",
       "#336699"
      ],
      "contrast": 6,
      "direction": "right",
      "from": 0,
      "name": "Himmel",
      "on_color": "#ffffff",
      "to": 2
     }
    ],
    "inherited_from": {
     "colors": "Schützenverein Musterstadt 1823 e.V.",
     "logo": "Schützenverein Musterstadt 1823 e.V."
    },
    "logo_dark_url": "/media/logos/organisationen/82-dunkel-20261208082349.png",
    "logo_url": "/media/logos/organisationen/82-20261208082349.png",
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
     },
     {
      "color": "#336699",
      "name": "Himmelblau",
      "on_color": "#ffffff",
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
   "id": 94,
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
   "parent_unit": 92,
   "path": "Schützenlust › Zug Gut Schuss",
   "primary_color": "",
   "primary_color_name": "",
   "primary_color_use": "",
   "roles": [
    {
     "contact_email": "",
     "department": 94,
     "holders": [
      {
       "id": 161,
       "membership": 375,
       "name": "Klara Simulanski",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 160,
     "name": "Oberleutnant",
     "on_letterhead": false,
     "on_website": true,
     "permissions": [],
     "position": 1,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 94,
     "holders": [
      {
       "id": 162,
       "membership": 376,
       "name": "Ingo Modellhaus",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 161,
     "name": "Leutnant",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 2,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 94,
     "holders": [
      {
       "id": 163,
       "membership": 377,
       "name": "Ida Probandt",
       "valid_from": "2018-03-01"
      }
     ],
     "id": 162,
     "name": "Spieß",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 3,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 94,
     "holders": [
      {
       "id": 164,
       "membership": 378,
       "name": "Hannes Annahmer",
       "valid_from": "2021-05-01"
      }
     ],
     "id": 163,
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
    "gradients": [
     {
      "colors": [
       "#14365d",
       "#336699"
      ],
      "contrast": 6,
      "direction": "right",
      "from": 0,
      "name": "Himmel",
      "on_color": "#ffffff",
      "to": 2
     }
    ],
    "inherited_from": {
     "colors": "Schützenverein Musterstadt 1823 e.V.",
     "logo": "Schützenverein Musterstadt 1823 e.V."
    },
    "logo_dark_url": "/media/logos/organisationen/82-dunkel-20261208082349.png",
    "logo_url": "/media/logos/organisationen/82-20261208082349.png",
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
     },
     {
      "color": "#336699",
      "name": "Himmelblau",
      "on_color": "#ffffff",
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
   "id": 95,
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
     "department": 95,
     "holders": [
      {
       "id": 165,
       "membership": 387,
       "name": "Ida Musterkötter",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 164,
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
     "department": 95,
     "holders": [
      {
       "id": 166,
       "membership": 388,
       "name": "Anke Annahmer",
       "valid_from": "2021-12-01"
      }
     ],
     "id": 165,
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
     "department": 95,
     "holders": [
      {
       "id": 167,
       "membership": 389,
       "name": "Malte Musterkötter",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 166,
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
    "gradients": [
     {
      "colors": [
       "#14365d",
       "#336699"
      ],
      "contrast": 6,
      "direction": "right",
      "from": 0,
      "name": "Himmel",
      "on_color": "#ffffff",
      "to": 2
     }
    ],
    "inherited_from": {
     "colors": "Schützenverein Musterstadt 1823 e.V.",
     "logo": "Schützenverein Musterstadt 1823 e.V."
    },
    "logo_dark_url": "/media/logos/organisationen/82-dunkel-20261208082349.png",
    "logo_url": "/media/logos/organisationen/82-20261208082349.png",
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
     },
     {
      "color": "#336699",
      "name": "Himmelblau",
      "on_color": "#ffffff",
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
   "id": 96,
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
   "parent_unit": 95,
   "path": "Artilleriekorps › Batterie Donnerhall",
   "primary_color": "",
   "primary_color_name": "",
   "primary_color_use": "",
   "roles": [
    {
     "contact_email": "",
     "department": 96,
     "holders": [
      {
       "id": 168,
       "membership": 390,
       "name": "Luise Ausdenk",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 167,
     "name": "Oberleutnant",
     "on_letterhead": false,
     "on_website": true,
     "permissions": [],
     "position": 1,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 96,
     "holders": [
      {
       "id": 169,
       "membership": 391,
       "name": "Britta Probandt",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 168,
     "name": "Leutnant",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 2,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 96,
     "holders": [
      {
       "id": 170,
       "membership": 392,
       "name": "Carsten Ausdenk",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 169,
     "name": "Spieß",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 3,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 96,
     "holders": [
      {
       "id": 171,
       "membership": 393,
       "name": "Ludwig Schablonenkamp",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 170,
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
    "gradients": [
     {
      "colors": [
       "#14365d",
       "#336699"
      ],
      "contrast": 6,
      "direction": "right",
      "from": 0,
      "name": "Himmel",
      "on_color": "#ffffff",
      "to": 2
     }
    ],
    "inherited_from": {
     "colors": "Schützenverein Musterstadt 1823 e.V.",
     "logo": "Schützenverein Musterstadt 1823 e.V."
    },
    "logo_dark_url": "/media/logos/organisationen/82-dunkel-20261208082349.png",
    "logo_url": "/media/logos/organisationen/82-20261208082349.png",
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
     },
     {
      "color": "#336699",
      "name": "Himmelblau",
      "on_color": "#ffffff",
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
   "id": 97,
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
   "parent_unit": 95,
   "path": "Artilleriekorps › Batterie Pulverdampf",
   "primary_color": "",
   "primary_color_name": "",
   "primary_color_use": "",
   "roles": [
    {
     "contact_email": "",
     "department": 97,
     "holders": [
      {
       "id": 172,
       "membership": 400,
       "name": "Jakob Fiktiwski",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 171,
     "name": "Oberleutnant",
     "on_letterhead": false,
     "on_website": true,
     "permissions": [],
     "position": 1,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 97,
     "holders": [
      {
       "id": 173,
       "membership": 401,
       "name": "Dennis Ausgedachtler",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 172,
     "name": "Leutnant",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 2,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 97,
     "holders": [
      {
       "id": 174,
       "membership": 402,
       "name": "Carsten Simulanski",
       "valid_from": "2017-08-01"
      }
     ],
     "id": 173,
     "name": "Spieß",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 3,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 97,
     "holders": [
      {
       "id": 175,
       "membership": 403,
       "name": "Viktor Annahmer",
       "valid_from": "2022-04-01"
      }
     ],
     "id": 174,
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
    "gradients": [
     {
      "colors": [
       "#14365d",
       "#336699"
      ],
      "contrast": 6,
      "direction": "right",
      "from": 0,
      "name": "Himmel",
      "on_color": "#ffffff",
      "to": 2
     }
    ],
    "inherited_from": {
     "colors": "Schützenverein Musterstadt 1823 e.V.",
     "logo": "Schützenverein Musterstadt 1823 e.V."
    },
    "logo_dark_url": "/media/logos/organisationen/82-dunkel-20261208082349.png",
    "logo_url": "/media/logos/organisationen/82-20261208082349.png",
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
     },
     {
      "color": "#336699",
      "name": "Himmelblau",
      "on_color": "#ffffff",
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
   "id": 98,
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
     "department": 98,
     "holders": [
      {
       "id": 176,
       "membership": 412,
       "name": "Paul Fiktiwski",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 175,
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
     "department": 98,
     "holders": [
      {
       "id": 177,
       "membership": 413,
       "name": "Hannes Simulanski",
       "valid_from": "2016-08-01"
      }
     ],
     "id": 176,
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
     "department": 98,
     "holders": [
      {
       "id": 178,
       "membership": 414,
       "name": "Anke Musterkötter",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 177,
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
    "gradients": [
     {
      "colors": [
       "#14365d",
       "#336699"
      ],
      "contrast": 6,
      "direction": "right",
      "from": 0,
      "name": "Himmel",
      "on_color": "#ffffff",
      "to": 2
     }
    ],
    "inherited_from": {
     "colors": "Schützenverein Musterstadt 1823 e.V.",
     "logo": "Schützenverein Musterstadt 1823 e.V."
    },
    "logo_dark_url": "/media/logos/organisationen/82-dunkel-20261208082349.png",
    "logo_url": "/media/logos/organisationen/82-20261208082349.png",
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
     },
     {
      "color": "#336699",
      "name": "Himmelblau",
      "on_color": "#ffffff",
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
   "id": 99,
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
   "parent_unit": 98,
   "path": "Reiterkorps › Reiterzug Steigbügel",
   "primary_color": "",
   "primary_color_name": "",
   "primary_color_use": "",
   "roles": [
    {
     "contact_email": "",
     "department": 99,
     "holders": [
      {
       "id": 179,
       "membership": 415,
       "name": "Sven Exemplarius",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 178,
     "name": "Oberleutnant",
     "on_letterhead": false,
     "on_website": true,
     "permissions": [],
     "position": 1,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 99,
     "holders": [
      {
       "id": 180,
       "membership": 416,
       "name": "Paul Entwurfner",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 179,
     "name": "Leutnant",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 2,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 99,
     "holders": [
      {
       "id": 181,
       "membership": 417,
       "name": "Nils Musterkötter",
       "valid_from": "2016-11-01"
      }
     ],
     "id": 180,
     "name": "Spieß",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 3,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 99,
     "holders": [
      {
       "id": 182,
       "membership": 418,
       "name": "Carsten Schablonenkamp",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 181,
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
    "gradients": [
     {
      "colors": [
       "#14365d",
       "#336699"
      ],
      "contrast": 6,
      "direction": "right",
      "from": 0,
      "name": "Himmel",
      "on_color": "#ffffff",
      "to": 2
     }
    ],
    "inherited_from": {
     "colors": "Schützenverein Musterstadt 1823 e.V.",
     "logo": "Schützenverein Musterstadt 1823 e.V."
    },
    "logo_dark_url": "/media/logos/organisationen/82-dunkel-20261208082349.png",
    "logo_url": "/media/logos/organisationen/82-20261208082349.png",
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
     },
     {
      "color": "#336699",
      "name": "Himmelblau",
      "on_color": "#ffffff",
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
   "id": 100,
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
   "parent_unit": 98,
   "path": "Reiterkorps › Reiterzug Hufeisen",
   "primary_color": "",
   "primary_color_name": "",
   "primary_color_use": "",
   "roles": [
    {
     "contact_email": "",
     "department": 100,
     "holders": [
      {
       "id": 183,
       "membership": 419,
       "name": "Paula Testermann",
       "valid_from": "2023-02-01"
      }
     ],
     "id": 182,
     "name": "Oberleutnant",
     "on_letterhead": false,
     "on_website": true,
     "permissions": [],
     "position": 1,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 100,
     "holders": [
      {
       "id": 184,
       "membership": 420,
       "name": "Timo Probandt",
       "valid_from": "2025-08-01"
      }
     ],
     "id": 183,
     "name": "Leutnant",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 2,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 100,
     "holders": [
      {
       "id": 185,
       "membership": 421,
       "name": "Dennis Beispielhoff",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 184,
     "name": "Spieß",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 3,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 100,
     "holders": [
      {
       "id": 186,
       "membership": 422,
       "name": "Malte Exemplarius",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 185,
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
    "gradients": [
     {
      "colors": [
       "#14365d",
       "#336699"
      ],
      "contrast": 6,
      "direction": "right",
      "from": 0,
      "name": "Himmel",
      "on_color": "#ffffff",
      "to": 2
     }
    ],
    "inherited_from": {
     "colors": "Schützenverein Musterstadt 1823 e.V.",
     "logo": "Schützenverein Musterstadt 1823 e.V."
    },
    "logo_dark_url": "/media/logos/organisationen/82-dunkel-20261208082349.png",
    "logo_url": "/media/logos/organisationen/82-20261208082349.png",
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
     },
     {
      "color": "#336699",
      "name": "Himmelblau",
      "on_color": "#ffffff",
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
   "id": 101,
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
     "department": 101,
     "holders": [
      {
       "id": 187,
       "membership": 433,
       "name": "Frieda Schablonenkamp",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 186,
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
     "department": 101,
     "holders": [
      {
       "id": 188,
       "membership": 434,
       "name": "Yannick Pseudonymer",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 187,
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
     "department": 101,
     "holders": [
      {
       "id": 189,
       "membership": 435,
       "name": "Malte Probst-Erfunden",
       "valid_from": "2017-09-01"
      }
     ],
     "id": 188,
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
    "gradients": [
     {
      "colors": [
       "#14365d",
       "#336699"
      ],
      "contrast": 6,
      "direction": "right",
      "from": 0,
      "name": "Himmel",
      "on_color": "#ffffff",
      "to": 2
     }
    ],
    "inherited_from": {
     "colors": "Schützenverein Musterstadt 1823 e.V.",
     "logo": "Schützenverein Musterstadt 1823 e.V."
    },
    "logo_dark_url": "/media/logos/organisationen/82-dunkel-20261208082349.png",
    "logo_url": "/media/logos/organisationen/82-20261208082349.png",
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
     },
     {
      "color": "#336699",
      "name": "Himmelblau",
      "on_color": "#ffffff",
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
   "id": 102,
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
   "parent_unit": 101,
   "path": "Scheibenschützen › Zug Ins Schwarze",
   "primary_color": "",
   "primary_color_name": "",
   "primary_color_use": "",
   "roles": [
    {
     "contact_email": "",
     "department": 102,
     "holders": [
      {
       "id": 190,
       "membership": 436,
       "name": "Anke Simulanski",
       "valid_from": "2023-03-01"
      }
     ],
     "id": 189,
     "name": "Oberleutnant",
     "on_letterhead": false,
     "on_website": true,
     "permissions": [],
     "position": 1,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 102,
     "holders": [
      {
       "id": 191,
       "membership": 437,
       "name": "Ulrich Vorlagenberg",
       "valid_from": "2022-03-01"
      }
     ],
     "id": 190,
     "name": "Leutnant",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 2,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 102,
     "holders": [
      {
       "id": 192,
       "membership": 438,
       "name": "Gregor Schablonenkamp",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 191,
     "name": "Spieß",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 3,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 102,
     "holders": [
      {
       "id": 193,
       "membership": 439,
       "name": "Dennis Vorlagenberg",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 192,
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
    "gradients": [
     {
      "colors": [
       "#14365d",
       "#336699"
      ],
      "contrast": 6,
      "direction": "right",
      "from": 0,
      "name": "Himmel",
      "on_color": "#ffffff",
      "to": 2
     }
    ],
    "inherited_from": {
     "colors": "Schützenverein Musterstadt 1823 e.V.",
     "logo": "Schützenverein Musterstadt 1823 e.V."
    },
    "logo_dark_url": "/media/logos/organisationen/82-dunkel-20261208082349.png",
    "logo_url": "/media/logos/organisationen/82-20261208082349.png",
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
     },
     {
      "color": "#336699",
      "name": "Himmelblau",
      "on_color": "#ffffff",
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
   "id": 103,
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
   "parent_unit": 101,
   "path": "Scheibenschützen › Zug Zehner",
   "primary_color": "",
   "primary_color_name": "",
   "primary_color_use": "",
   "roles": [
    {
     "contact_email": "",
     "department": 103,
     "holders": [
      {
       "id": 194,
       "membership": 445,
       "name": "Carsten Musterkötter",
       "valid_from": "2023-04-01"
      }
     ],
     "id": 193,
     "name": "Oberleutnant",
     "on_letterhead": false,
     "on_website": true,
     "permissions": [],
     "position": 1,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 103,
     "holders": [
      {
       "id": 195,
       "membership": 446,
       "name": "Hanna Exemplarius",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 194,
     "name": "Leutnant",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 2,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 103,
     "holders": [
      {
       "id": 196,
       "membership": 447,
       "name": "Walter Testermann",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 195,
     "name": "Spieß",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 3,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 103,
     "holders": [
      {
       "id": 197,
       "membership": 448,
       "name": "Rita Pseudonymer",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 196,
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
    "gradients": [
     {
      "colors": [
       "#14365d",
       "#336699"
      ],
      "contrast": 6,
      "direction": "right",
      "from": 0,
      "name": "Himmel",
      "on_color": "#ffffff",
      "to": 2
     }
    ],
    "inherited_from": {
     "colors": "Schützenverein Musterstadt 1823 e.V.",
     "logo": "Schützenverein Musterstadt 1823 e.V."
    },
    "logo_dark_url": "/media/logos/organisationen/82-dunkel-20261208082349.png",
    "logo_url": "/media/logos/organisationen/82-20261208082349.png",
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
     },
     {
      "color": "#336699",
      "name": "Himmelblau",
      "on_color": "#ffffff",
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
   "id": 104,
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
     "department": 104,
     "holders": [
      {
       "id": 198,
       "membership": 459,
       "name": "Kurt Ausgedachtler",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 197,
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
     "department": 104,
     "holders": [
      {
       "id": 199,
       "membership": 460,
       "name": "Viktor Platzhalter-Berg",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 198,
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
     "department": 104,
     "holders": [
      {
       "id": 200,
       "membership": 461,
       "name": "Luise Probst-Erfunden",
       "valid_from": "2025-12-01"
      }
     ],
     "id": 199,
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
    "gradients": [
     {
      "colors": [
       "#14365d",
       "#336699"
      ],
      "contrast": 6,
      "direction": "right",
      "from": 0,
      "name": "Himmel",
      "on_color": "#ffffff",
      "to": 2
     }
    ],
    "inherited_from": {
     "colors": "Schützenverein Musterstadt 1823 e.V.",
     "logo": "Schützenverein Musterstadt 1823 e.V."
    },
    "logo_dark_url": "/media/logos/organisationen/82-dunkel-20261208082349.png",
    "logo_url": "/media/logos/organisationen/82-20261208082349.png",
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
     },
     {
      "color": "#336699",
      "name": "Himmelblau",
      "on_color": "#ffffff",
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
   "id": 105,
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
   "id": 120,
   "invited": false,
   "is_active": true,
   "member_record": {
    "first_name": "Karl",
    "id": 503,
    "last_name": "Kassenprüfer"
   },
   "new_account": false,
   "person_name": "Kassenprüfer, Karl",
   "role": 201,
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
   "id": 121,
   "invited": false,
   "is_active": true,
   "member_record": {
    "first_name": "Sonja",
    "id": 504,
    "last_name": "Schreiber"
   },
   "new_account": false,
   "person_name": "Schreiber, Sonja",
   "role": 202,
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
   "id": 119,
   "invited": false,
   "is_active": true,
   "member_record": {
    "first_name": "Vera",
    "id": 502,
    "last_name": "Vorstand"
   },
   "new_account": false,
   "person_name": "Vorstand, Vera",
   "role": 200,
   "role_name": "Vorstand",
   "user_email": "vorstand@sv-musterstadt.test",
   "user_name": "Vera Vorstand",
   "valid_from": "2020-01-01",
   "valid_until": "2027-12-08"
  }
 ]
]
