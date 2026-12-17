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
    "id": 82,
    "name": "Vorstand"
   },
   {
    "id": 83,
    "name": "Kassierer"
   },
   {
    "id": 84,
    "name": "Schriftführer"
   },
   {
    "id": 85,
    "name": "Präsident"
   },
   {
    "id": 86,
    "name": "Vizepräsident"
   },
   {
    "id": 87,
    "name": "Oberst"
   },
   {
    "id": 88,
    "name": "Geschäftsführer"
   },
   {
    "id": 89,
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
   "id": 3,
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
     "department": 3,
     "holders": [
      {
       "id": 4,
       "membership": 1,
       "name": "Walter Platzhalter-Berg",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 1,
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
     "department": 3,
     "holders": [
      {
       "id": 5,
       "membership": 2,
       "name": "Hanna Simulanski",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 2,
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
     "department": 3,
     "holders": [
      {
       "id": 6,
       "membership": 3,
       "name": "Ida Ausgedachtler",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 3,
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
   "id": 4,
   "is_active": true,
   "is_remote": false,
   "label": "Zug",
   "label_en": "Platoon",
   "label_gender": "m",
   "label_plural": "Züge",
   "label_plural_en": "Platoons",
   "name": "Grenadierzug Eichenlaub",
   "own_workspace": false,
   "parent_unit": 3,
   "path": "Grenadierkorps › Grenadierzug Eichenlaub",
   "roles": [
    {
     "contact_email": "",
     "department": 4,
     "holders": [
      {
       "id": 7,
       "membership": 4,
       "name": "Jakob Schablonenkamp",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 4,
     "name": "Oberleutnant",
     "on_letterhead": false,
     "on_website": true,
     "permissions": [],
     "position": 1,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 4,
     "holders": [
      {
       "id": 8,
       "membership": 5,
       "name": "Eva Probandt",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 5,
     "name": "Leutnant",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 2,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 4,
     "holders": [
      {
       "id": 9,
       "membership": 6,
       "name": "Oskar Entwurfner",
       "valid_from": "2020-07-01"
      }
     ],
     "id": 6,
     "name": "Spieß",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 3,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 4,
     "holders": [
      {
       "id": 10,
       "membership": 7,
       "name": "Albert Pseudonymer",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 7,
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
   "id": 5,
   "is_active": true,
   "is_remote": false,
   "label": "Zug",
   "label_en": "Platoon",
   "label_gender": "m",
   "label_plural": "Züge",
   "label_plural_en": "Platoons",
   "name": "Grenadierzug Treue Kameraden",
   "own_workspace": false,
   "parent_unit": 3,
   "path": "Grenadierkorps › Grenadierzug Treue Kameraden",
   "roles": [
    {
     "contact_email": "",
     "department": 5,
     "holders": [
      {
       "id": 11,
       "membership": 12,
       "name": "Jakob Pseudonymer",
       "valid_from": "2021-10-01"
      }
     ],
     "id": 8,
     "name": "Oberleutnant",
     "on_letterhead": false,
     "on_website": true,
     "permissions": [],
     "position": 1,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 5,
     "holders": [
      {
       "id": 12,
       "membership": 13,
       "name": "Jakob Pseudonymer",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 9,
     "name": "Leutnant",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 2,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 5,
     "holders": [
      {
       "id": 13,
       "membership": 14,
       "name": "Carsten Ausgedachtler",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 10,
     "name": "Spieß",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 3,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 5,
     "holders": [
      {
       "id": 14,
       "membership": 15,
       "name": "Jakob Annahmer",
       "valid_from": "2020-02-01"
      }
     ],
     "id": 11,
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
   "id": 6,
   "is_active": true,
   "is_remote": false,
   "label": "Zug",
   "label_en": "Platoon",
   "label_gender": "m",
   "label_plural": "Züge",
   "label_plural_en": "Platoons",
   "name": "Grenadierzug Frohsinn",
   "own_workspace": false,
   "parent_unit": 3,
   "path": "Grenadierkorps › Grenadierzug Frohsinn",
   "roles": [
    {
     "contact_email": "",
     "department": 6,
     "holders": [
      {
       "id": 15,
       "membership": 24,
       "name": "Mia Fiktiwski",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 12,
     "name": "Oberleutnant",
     "on_letterhead": false,
     "on_website": true,
     "permissions": [],
     "position": 1,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 6,
     "holders": [
      {
       "id": 16,
       "membership": 25,
       "name": "Nils Exemplarius",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 13,
     "name": "Leutnant",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 2,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 6,
     "holders": [
      {
       "id": 17,
       "membership": 26,
       "name": "Viktor Simulanski",
       "valid_from": "2019-10-01"
      }
     ],
     "id": 14,
     "name": "Spieß",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 3,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 6,
     "holders": [],
     "id": 15,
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
   "id": 7,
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
     "department": 7,
     "holders": [
      {
       "id": 18,
       "membership": 31,
       "name": "Mia Erdachtberg",
       "valid_from": "2021-04-01"
      }
     ],
     "id": 16,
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
     "department": 7,
     "holders": [
      {
       "id": 19,
       "membership": 32,
       "name": "Nils Probst-Erfunden",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 17,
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
     "department": 7,
     "holders": [
      {
       "id": 20,
       "membership": 33,
       "name": "Nils Modellhaus",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 18,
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
   "id": 8,
   "is_active": true,
   "is_remote": false,
   "label": "Zug",
   "label_en": "Platoon",
   "label_gender": "m",
   "label_plural": "Züge",
   "label_plural_en": "Platoons",
   "name": "Jägerzug Grünröcke",
   "own_workspace": false,
   "parent_unit": 7,
   "path": "Jägerkorps › Jägerzug Grünröcke",
   "roles": [
    {
     "contact_email": "",
     "department": 8,
     "holders": [
      {
       "id": 21,
       "membership": 34,
       "name": "Ludwig Beispielhoff",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 19,
     "name": "Oberleutnant",
     "on_letterhead": false,
     "on_website": true,
     "permissions": [],
     "position": 1,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 8,
     "holders": [
      {
       "id": 22,
       "membership": 35,
       "name": "Robert Exemplarius",
       "valid_from": "2016-02-01"
      }
     ],
     "id": 20,
     "name": "Leutnant",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 2,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 8,
     "holders": [
      {
       "id": 23,
       "membership": 36,
       "name": "Dennis Pseudonymer",
       "valid_from": "2020-02-01"
      }
     ],
     "id": 21,
     "name": "Spieß",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 3,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 8,
     "holders": [
      {
       "id": 24,
       "membership": 37,
       "name": "Paul Beispielhoff",
       "valid_from": "2025-01-01"
      }
     ],
     "id": 22,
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
   "id": 9,
   "is_active": true,
   "is_remote": false,
   "label": "Zug",
   "label_en": "Platoon",
   "label_gender": "m",
   "label_plural": "Züge",
   "label_plural_en": "Platoons",
   "name": "Jägerzug Waldeslust",
   "own_workspace": false,
   "parent_unit": 7,
   "path": "Jägerkorps › Jägerzug Waldeslust",
   "roles": [
    {
     "contact_email": "",
     "department": 9,
     "holders": [
      {
       "id": 25,
       "membership": 45,
       "name": "Ulrich Annahmer",
       "valid_from": "2024-10-01"
      }
     ],
     "id": 23,
     "name": "Oberleutnant",
     "on_letterhead": false,
     "on_website": true,
     "permissions": [],
     "position": 1,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 9,
     "holders": [
      {
       "id": 26,
       "membership": 46,
       "name": "Ulrich Entwurfner",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 24,
     "name": "Leutnant",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 2,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 9,
     "holders": [
      {
       "id": 27,
       "membership": 47,
       "name": "Klara Ausgedachtler",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 25,
     "name": "Spieß",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 3,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 9,
     "holders": [],
     "id": 26,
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
   "id": 10,
   "is_active": true,
   "is_remote": false,
   "label": "Zug",
   "label_en": "Platoon",
   "label_gender": "m",
   "label_plural": "Züge",
   "label_plural_en": "Platoons",
   "name": "Jägerzug Hörnerklang",
   "own_workspace": false,
   "parent_unit": 7,
   "path": "Jägerkorps › Jägerzug Hörnerklang",
   "roles": [
    {
     "contact_email": "",
     "department": 10,
     "holders": [
      {
       "id": 28,
       "membership": 58,
       "name": "Hannes Ausgedachtler",
       "valid_from": "2020-03-01"
      }
     ],
     "id": 27,
     "name": "Oberleutnant",
     "on_letterhead": false,
     "on_website": true,
     "permissions": [],
     "position": 1,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 10,
     "holders": [
      {
       "id": 29,
       "membership": 59,
       "name": "Klara Probandt",
       "valid_from": "2022-11-01"
      }
     ],
     "id": 28,
     "name": "Leutnant",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 2,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 10,
     "holders": [
      {
       "id": 30,
       "membership": 60,
       "name": "Ludwig Simulanski",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 29,
     "name": "Spieß",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 3,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 10,
     "holders": [
      {
       "id": 31,
       "membership": 61,
       "name": "Dennis Annahmer",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 30,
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
   "id": 11,
   "is_active": true,
   "is_remote": false,
   "label": "Zug",
   "label_en": "Platoon",
   "label_gender": "m",
   "label_plural": "Züge",
   "label_plural_en": "Platoons",
   "name": "Jägerzug Edelweiß",
   "own_workspace": false,
   "parent_unit": 7,
   "path": "Jägerkorps › Jägerzug Edelweiß",
   "roles": [
    {
     "contact_email": "",
     "department": 11,
     "holders": [
      {
       "id": 32,
       "membership": 72,
       "name": "Hannes Beispielhoff",
       "valid_from": "2022-12-01"
      }
     ],
     "id": 31,
     "name": "Oberleutnant",
     "on_letterhead": false,
     "on_website": true,
     "permissions": [],
     "position": 1,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 11,
     "holders": [
      {
       "id": 33,
       "membership": 73,
       "name": "Malte Platzhalter-Berg",
       "valid_from": "2024-03-01"
      }
     ],
     "id": 32,
     "name": "Leutnant",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 2,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 11,
     "holders": [
      {
       "id": 34,
       "membership": 74,
       "name": "Emil Simulanski",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 33,
     "name": "Spieß",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 3,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 11,
     "holders": [
      {
       "id": 35,
       "membership": 75,
       "name": "Luise Vorlagenberg",
       "valid_from": "2024-10-01"
      }
     ],
     "id": 34,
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
   "id": 12,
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
     "department": 12,
     "holders": [
      {
       "id": 36,
       "membership": 84,
       "name": "Albert Modellhaus",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 35,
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
     "department": 12,
     "holders": [
      {
       "id": 37,
       "membership": 85,
       "name": "Gregor Modellhaus",
       "valid_from": "2022-09-01"
      }
     ],
     "id": 36,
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
     "department": 12,
     "holders": [
      {
       "id": 38,
       "membership": 86,
       "name": "Frieda Beispielhoff",
       "valid_from": "2022-12-01"
      }
     ],
     "id": 37,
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
   "id": 13,
   "is_active": true,
   "is_remote": false,
   "label": "Zug",
   "label_en": "Platoon",
   "label_gender": "m",
   "label_plural": "Züge",
   "label_plural_en": "Platoons",
   "name": "Zug Fröhliche Runde",
   "own_workspace": false,
   "parent_unit": 12,
   "path": "Schützenlust › Zug Fröhliche Runde",
   "roles": [
    {
     "contact_email": "",
     "department": 13,
     "holders": [
      {
       "id": 39,
       "membership": 87,
       "name": "Ludwig Schablonenkamp",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 38,
     "name": "Oberleutnant",
     "on_letterhead": false,
     "on_website": true,
     "permissions": [],
     "position": 1,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 13,
     "holders": [
      {
       "id": 40,
       "membership": 88,
       "name": "Felix Exemplarius",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 39,
     "name": "Leutnant",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 2,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 13,
     "holders": [
      {
       "id": 41,
       "membership": 89,
       "name": "Paula Ausgedachtler",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 40,
     "name": "Spieß",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 3,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 13,
     "holders": [
      {
       "id": 42,
       "membership": 90,
       "name": "Greta Musterfeld",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 41,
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
   "id": 14,
   "is_active": true,
   "is_remote": false,
   "label": "Zug",
   "label_en": "Platoon",
   "label_gender": "m",
   "label_plural": "Züge",
   "label_plural_en": "Platoons",
   "name": "Zug Gut Schuss",
   "own_workspace": false,
   "parent_unit": 12,
   "path": "Schützenlust › Zug Gut Schuss",
   "roles": [
    {
     "contact_email": "",
     "department": 14,
     "holders": [
      {
       "id": 43,
       "membership": 93,
       "name": "Klara Simulanski",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 42,
     "name": "Oberleutnant",
     "on_letterhead": false,
     "on_website": true,
     "permissions": [],
     "position": 1,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 14,
     "holders": [
      {
       "id": 44,
       "membership": 94,
       "name": "Ingo Modellhaus",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 43,
     "name": "Leutnant",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 2,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 14,
     "holders": [
      {
       "id": 45,
       "membership": 95,
       "name": "Ida Probandt",
       "valid_from": "2018-03-01"
      }
     ],
     "id": 44,
     "name": "Spieß",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 3,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 14,
     "holders": [
      {
       "id": 46,
       "membership": 96,
       "name": "Hannes Annahmer",
       "valid_from": "2021-05-01"
      }
     ],
     "id": 45,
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
   "id": 15,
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
     "department": 15,
     "holders": [
      {
       "id": 47,
       "membership": 105,
       "name": "Ida Musterkötter",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 46,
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
     "department": 15,
     "holders": [
      {
       "id": 48,
       "membership": 106,
       "name": "Anke Annahmer",
       "valid_from": "2021-12-01"
      }
     ],
     "id": 47,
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
     "department": 15,
     "holders": [
      {
       "id": 49,
       "membership": 107,
       "name": "Malte Musterkötter",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 48,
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
   "id": 16,
   "is_active": true,
   "is_remote": false,
   "label": "Zug",
   "label_en": "Platoon",
   "label_gender": "m",
   "label_plural": "Züge",
   "label_plural_en": "Platoons",
   "name": "Batterie Donnerhall",
   "own_workspace": false,
   "parent_unit": 15,
   "path": "Artilleriekorps › Batterie Donnerhall",
   "roles": [
    {
     "contact_email": "",
     "department": 16,
     "holders": [
      {
       "id": 50,
       "membership": 108,
       "name": "Luise Ausdenk",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 49,
     "name": "Oberleutnant",
     "on_letterhead": false,
     "on_website": true,
     "permissions": [],
     "position": 1,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 16,
     "holders": [
      {
       "id": 51,
       "membership": 109,
       "name": "Britta Probandt",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 50,
     "name": "Leutnant",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 2,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 16,
     "holders": [
      {
       "id": 52,
       "membership": 110,
       "name": "Carsten Ausdenk",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 51,
     "name": "Spieß",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 3,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 16,
     "holders": [
      {
       "id": 53,
       "membership": 111,
       "name": "Ludwig Schablonenkamp",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 52,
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
   "id": 17,
   "is_active": true,
   "is_remote": false,
   "label": "Zug",
   "label_en": "Platoon",
   "label_gender": "m",
   "label_plural": "Züge",
   "label_plural_en": "Platoons",
   "name": "Batterie Pulverdampf",
   "own_workspace": false,
   "parent_unit": 15,
   "path": "Artilleriekorps › Batterie Pulverdampf",
   "roles": [
    {
     "contact_email": "",
     "department": 17,
     "holders": [
      {
       "id": 54,
       "membership": 118,
       "name": "Jakob Fiktiwski",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 53,
     "name": "Oberleutnant",
     "on_letterhead": false,
     "on_website": true,
     "permissions": [],
     "position": 1,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 17,
     "holders": [
      {
       "id": 55,
       "membership": 119,
       "name": "Dennis Ausgedachtler",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 54,
     "name": "Leutnant",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 2,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 17,
     "holders": [
      {
       "id": 56,
       "membership": 120,
       "name": "Carsten Simulanski",
       "valid_from": "2017-08-01"
      }
     ],
     "id": 55,
     "name": "Spieß",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 3,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 17,
     "holders": [
      {
       "id": 57,
       "membership": 121,
       "name": "Viktor Annahmer",
       "valid_from": "2022-04-01"
      }
     ],
     "id": 56,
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
   "id": 18,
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
     "department": 18,
     "holders": [
      {
       "id": 58,
       "membership": 130,
       "name": "Paul Fiktiwski",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 57,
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
     "department": 18,
     "holders": [
      {
       "id": 59,
       "membership": 131,
       "name": "Hannes Simulanski",
       "valid_from": "2016-08-01"
      }
     ],
     "id": 58,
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
     "department": 18,
     "holders": [
      {
       "id": 60,
       "membership": 132,
       "name": "Anke Musterkötter",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 59,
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
   "id": 19,
   "is_active": true,
   "is_remote": false,
   "label": "Zug",
   "label_en": "Platoon",
   "label_gender": "m",
   "label_plural": "Züge",
   "label_plural_en": "Platoons",
   "name": "Reiterzug Steigbügel",
   "own_workspace": false,
   "parent_unit": 18,
   "path": "Reiterkorps › Reiterzug Steigbügel",
   "roles": [
    {
     "contact_email": "",
     "department": 19,
     "holders": [
      {
       "id": 61,
       "membership": 133,
       "name": "Sven Exemplarius",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 60,
     "name": "Oberleutnant",
     "on_letterhead": false,
     "on_website": true,
     "permissions": [],
     "position": 1,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 19,
     "holders": [
      {
       "id": 62,
       "membership": 134,
       "name": "Paul Entwurfner",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 61,
     "name": "Leutnant",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 2,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 19,
     "holders": [
      {
       "id": 63,
       "membership": 135,
       "name": "Nils Musterkötter",
       "valid_from": "2016-11-01"
      }
     ],
     "id": 62,
     "name": "Spieß",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 3,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 19,
     "holders": [
      {
       "id": 64,
       "membership": 136,
       "name": "Carsten Schablonenkamp",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 63,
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
   "id": 20,
   "is_active": true,
   "is_remote": false,
   "label": "Zug",
   "label_en": "Platoon",
   "label_gender": "m",
   "label_plural": "Züge",
   "label_plural_en": "Platoons",
   "name": "Reiterzug Hufeisen",
   "own_workspace": false,
   "parent_unit": 18,
   "path": "Reiterkorps › Reiterzug Hufeisen",
   "roles": [
    {
     "contact_email": "",
     "department": 20,
     "holders": [
      {
       "id": 65,
       "membership": 137,
       "name": "Paula Testermann",
       "valid_from": "2023-02-01"
      }
     ],
     "id": 64,
     "name": "Oberleutnant",
     "on_letterhead": false,
     "on_website": true,
     "permissions": [],
     "position": 1,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 20,
     "holders": [
      {
       "id": 66,
       "membership": 138,
       "name": "Timo Probandt",
       "valid_from": "2025-08-01"
      }
     ],
     "id": 65,
     "name": "Leutnant",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 2,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 20,
     "holders": [
      {
       "id": 67,
       "membership": 139,
       "name": "Dennis Beispielhoff",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 66,
     "name": "Spieß",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 3,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 20,
     "holders": [
      {
       "id": 68,
       "membership": 140,
       "name": "Malte Exemplarius",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 67,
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
   "id": 21,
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
     "department": 21,
     "holders": [
      {
       "id": 69,
       "membership": 151,
       "name": "Frieda Schablonenkamp",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 68,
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
     "department": 21,
     "holders": [
      {
       "id": 70,
       "membership": 152,
       "name": "Yannick Pseudonymer",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 69,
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
     "department": 21,
     "holders": [
      {
       "id": 71,
       "membership": 153,
       "name": "Malte Probst-Erfunden",
       "valid_from": "2017-09-01"
      }
     ],
     "id": 70,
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
   "id": 22,
   "is_active": true,
   "is_remote": false,
   "label": "Zug",
   "label_en": "Platoon",
   "label_gender": "m",
   "label_plural": "Züge",
   "label_plural_en": "Platoons",
   "name": "Zug Ins Schwarze",
   "own_workspace": false,
   "parent_unit": 21,
   "path": "Scheibenschützen › Zug Ins Schwarze",
   "roles": [
    {
     "contact_email": "",
     "department": 22,
     "holders": [
      {
       "id": 72,
       "membership": 154,
       "name": "Anke Simulanski",
       "valid_from": "2023-03-01"
      }
     ],
     "id": 71,
     "name": "Oberleutnant",
     "on_letterhead": false,
     "on_website": true,
     "permissions": [],
     "position": 1,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 22,
     "holders": [
      {
       "id": 73,
       "membership": 155,
       "name": "Ulrich Vorlagenberg",
       "valid_from": "2022-03-01"
      }
     ],
     "id": 72,
     "name": "Leutnant",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 2,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 22,
     "holders": [
      {
       "id": 74,
       "membership": 156,
       "name": "Gregor Schablonenkamp",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 73,
     "name": "Spieß",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 3,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 22,
     "holders": [
      {
       "id": 75,
       "membership": 157,
       "name": "Dennis Vorlagenberg",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 74,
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
   "id": 23,
   "is_active": true,
   "is_remote": false,
   "label": "Zug",
   "label_en": "Platoon",
   "label_gender": "m",
   "label_plural": "Züge",
   "label_plural_en": "Platoons",
   "name": "Zug Zehner",
   "own_workspace": false,
   "parent_unit": 21,
   "path": "Scheibenschützen › Zug Zehner",
   "roles": [
    {
     "contact_email": "",
     "department": 23,
     "holders": [
      {
       "id": 76,
       "membership": 163,
       "name": "Carsten Musterkötter",
       "valid_from": "2023-04-01"
      }
     ],
     "id": 75,
     "name": "Oberleutnant",
     "on_letterhead": false,
     "on_website": true,
     "permissions": [],
     "position": 1,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 23,
     "holders": [
      {
       "id": 77,
       "membership": 164,
       "name": "Hanna Exemplarius",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 76,
     "name": "Leutnant",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 2,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 23,
     "holders": [
      {
       "id": 78,
       "membership": 165,
       "name": "Walter Testermann",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 77,
     "name": "Spieß",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 3,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 23,
     "holders": [
      {
       "id": 79,
       "membership": 166,
       "name": "Rita Pseudonymer",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 78,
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
   "id": 24,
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
     "department": 24,
     "holders": [
      {
       "id": 80,
       "membership": 177,
       "name": "Kurt Ausgedachtler",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 79,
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
     "department": 24,
     "holders": [
      {
       "id": 81,
       "membership": 178,
       "name": "Viktor Platzhalter-Berg",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 80,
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
     "department": 24,
     "holders": [
      {
       "id": 82,
       "membership": 179,
       "name": "Luise Probst-Erfunden",
       "valid_from": "2025-12-01"
      }
     ],
     "id": 81,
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
   "id": 25,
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
  "contact_role": 82,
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
  "id": 2,
  "imprint_key": "YZxLeIQ0",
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
  "logo_dark_url": "/media/logos/organisationen/2-dunkel-20261217103617.png",
  "logo_url": "/media/logos/organisationen/2-20261217103617.png",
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
    "count": 3,
    "done": true,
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
    "done": true,
    "required": true
   },
   "/mitglieder/einrichtung/ehrungen": {
    "count": 3,
    "done": true,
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
   "logo_dark_url": "/media/logos/organisationen/2-dunkel-20261217103617.png",
   "logo_url": "/media/logos/organisationen/2-20261217103617.png",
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
  "logo_dark_url": "/media/logos/organisationen/2-dunkel-20261217103617.png",
  "logo_url": "/media/logos/organisationen/2-20261217103617.png",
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
   "checked_at": "2026-12-17T10:36:17.573977Z",
   "cleared": 0,
   "entries": 71,
   "head_hash": "02cfb46718dc22505031704527f456091d4a73e58d9c923d01cb50e9ed74ccbb",
   "head_seq": 71,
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
   "donations_enabled": true,
   "federation_member_access": null,
   "fee_proofs_enabled": true,
   "has_federation": false,
   "home_focus": [],
   "id": 2,
   "imprint_key": "YZxLeIQ0",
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
      "id": "uebungsbetrieb"
     },
     {
      "id": "ausstattung"
     },
     {
      "id": "sparten"
     },
     {
      "id": "vereinsleben"
     },
     {
      "id": "kommunikation"
     },
     {
      "id": "webseite"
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
    "performances",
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
    "website",
    "workhours"
   ],
   "modules_pass_down": false,
   "name": "Schützenverein Musterstadt 1823 e.V.",
   "parent_display_name": null,
   "parent_name": null,
   "paused_permissions": [],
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
    "logo_dark_url": "/media/logos/organisationen/2-dunkel-20261217103617.png",
    "logo_url": "/media/logos/organisationen/2-20261217103617.png",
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
   "transfers_enabled": false,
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
     "id": "uebungsbetrieb"
    },
    {
     "id": "ausstattung"
    },
    {
     "id": "sparten"
    },
    {
     "id": "vereinsleben"
    },
    {
     "id": "kommunikation"
    },
    {
     "id": "webseite"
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
  "max_areas": 15,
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
     "id": "uebungsbetrieb",
     "label": "Übungs- und Spielbetrieb",
     "label_en": "Practice and matches"
    },
    {
     "id": "ausstattung",
     "label": "Ausstattung",
     "label_en": "Equipment"
    },
    {
     "id": "sparten",
     "label": "Sparten",
     "label_en": "Divisions"
    },
    {
     "id": "vereinsleben",
     "label": "Vereinsleben",
     "label_en": "Club life"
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
    "belegung": "ausstattung",
    "bestellungen": "vereinsleben",
    "chronik": "vereinsleben",
    "dokumente": "kommunikation",
    "dsgvo": "verein",
    "einstellungen": "verein",
    "finanzen": "finanzen",
    "fristenkalender": "planung",
    "geschaeftspartner": "finanzen",
    "helferdienste": "planung",
    "mannschaften": "uebungsbetrieb",
    "material": "ausstattung",
    "mein-bereich": "start",
    "meldungen": "vereinsleben",
    "mitglieder": "mitglieder",
    "musik": "sparten",
    "noten": "sparten",
    "pinnwand": "kommunikation",
    "plattform": "verein",
    "rundschreiben": "kommunikation",
    "start": "start",
    "termine": "planung",
    "training": "uebungsbetrieb",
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
  "id": 2,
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
   "id": 1,
   "kind": "instagram",
   "kind_label": "Instagram",
   "label": "",
   "position": 0,
   "url": "https://instagram.example.test/sv-musterstadt"
  },
  {
   "display": "facebook.example.test/sv-musterstadt",
   "id": 2,
   "kind": "facebook",
   "kind_label": "Facebook",
   "label": "",
   "position": 1,
   "url": "https://facebook.example.test/sv-musterstadt"
  },
  {
   "display": "tiktok.example.test/sv-musterstadt",
   "id": 3,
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
    "created_at": "2026-12-17T10:36:18.049459Z",
    "detail": "2 abgelaufen",
    "highlight": true,
    "kind": "qualifications_due",
    "kind_label": "Qualifikationen",
    "link": "/mitglieder/qualifikationen?stand=bald&art=2",
    "title": "Ersthelfer"
   },
   {
    "area": "members",
    "created_at": "2026-12-17T10:36:18.049477Z",
    "detail": "2 abgelaufen",
    "highlight": true,
    "kind": "qualifications_due",
    "kind_label": "Qualifikationen",
    "link": "/mitglieder/qualifikationen?stand=bald&art=3",
    "title": "Jugendbasislizenz"
   },
   {
    "area": "members",
    "created_at": "2026-12-17T10:36:18.049486Z",
    "detail": "1 abgelaufen",
    "highlight": true,
    "kind": "qualifications_due",
    "kind_label": "Qualifikationen",
    "link": "/mitglieder/qualifikationen?stand=bald&art=4",
    "title": "Erweitertes Führungszeugnis"
   },
   {
    "area": "members",
    "created_at": "2026-12-17T10:36:09.529452Z",
    "detail": "möchte eigene Daten ändern",
    "kind": "change_request",
    "kind_label": "Datenänderung",
    "link": "/mitglieder/anfragen/aenderungen",
    "membership": 31,
    "ref": 1,
    "title": "Mia Erdachtberg"
   },
   {
    "area": "members",
    "created_at": "2026-12-17T10:36:04.671269Z",
    "detail": "bereit zur Aufnahme",
    "kind": "application",
    "kind_label": "Mitgliedsantrag",
    "link": "/mitglieder/antraege/1",
    "ref": 1,
    "title": "Erika Antragsfeld"
   },
   {
    "area": "members",
    "created_at": "2026-12-17T10:36:04.673049Z",
    "detail": "bereit zur Aufnahme",
    "kind": "application",
    "kind_label": "Mitgliedsantrag",
    "link": "/mitglieder/antraege/2",
    "ref": 2,
    "title": "Otto Neuling"
   },
   {
    "area": "members",
    "created_at": "2026-12-17T10:36:18.051240Z",
    "detail": "für ermäßigte Beiträge",
    "highlight": false,
    "kind": "fee_proofs_review",
    "kind_label": "Beitragsnachweise",
    "link": "/mitglieder/beitragsnachweise",
    "title": "1 Nachweis prüfen"
   },
   {
    "area": "members",
    "created_at": "2026-12-17T10:36:18.061569Z",
    "detail": "Ermäßigung beenden?",
    "highlight": false,
    "kind": "fee_proofs_stale",
    "kind_label": "Beitragsnachweise",
    "link": "/mitglieder/beitragsnachweise?stand=zwei-jahre",
    "title": "1 Ermäßigung ohne Nachweis seit zwei Jahren"
   },
   {
    "area": "finance",
    "created_at": null,
    "detail": "prüfen und festschreiben",
    "kind": "invoices_draft",
    "kind_label": "Rechnungen",
    "link": "/finanzen/rechnungen?status=draft",
    "title": "27 Entwürfe noch nicht festgeschrieben"
   },
   {
    "area": "finance",
    "created_at": "2026-12-17",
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
    "area": "finance",
    "created_at": "2026-12-07T10:36:03.672102Z",
    "detail": " · 34,90 € · Druckerpatronen Geschäftsstelle",
    "kind": "expense",
    "kind_label": "Auslage prüfen",
    "link": "/finanzen/auslagen/1",
    "ref": 1,
    "title": "Annahmer, Kurt"
   },
   {
    "area": "finance",
    "created_at": "2026-12-07T10:36:03.672102Z",
    "detail": " · 0,00 € · Fahrt zur Bezirksversammlung",
    "kind": "expense",
    "kind_label": "Auslage prüfen",
    "link": "/finanzen/auslagen/3",
    "ref": 3,
    "title": "Erdachtberg, Hannes"
   },
   {
    "area": "finance",
    "created_at": "2026-12-17T10:36:18.025185Z",
    "detail": "Freigegebene Auslagen warten auf die Auszahlung",
    "kind": "expense_pay",
    "kind_label": "Auslagen auszahlen",
    "link": "/finanzen/auslagen?ansicht=approved",
    "title": "1 freigegeben"
   },
   {
    "area": "meetings",
    "created_at": "2026-12-17T10:36:10.352438Z",
    "detail": "aufnehmen oder ablehnen",
    "kind": "meeting_motions",
    "kind_label": "Versammlung",
    "link": "/versammlungen?versammlung=3",
    "title": "1 Antrag zu „Jahreshauptversammlung“ eingegangen"
   },
   {
    "area": "obligations",
    "created_at": "2026-12-17T10:36:01.679802Z",
    "detail": "Frist 11.01.2027",
    "highlight": false,
    "kind": "obligation",
    "kind_label": "Fristenkalender",
    "link": "/fristenkalender?pflicht=3",
    "ref": 3,
    "title": "Waffenrechtliche Bedürfnisbescheinigungen prüfen"
   },
   {
    "area": "privacy",
    "created_at": "2026-12-17T10:36:18.034723Z",
    "detail": "Noch keine Fassung freigegeben",
    "highlight": false,
    "kind": "privacy_concept",
    "kind_label": "Datenschutz",
    "link": "/dsgvo/konzept",
    "ref": 0,
    "title": "Datenschutzkonzept freigeben"
   },
   {
    "area": "todos",
    "can_edit": true,
    "created_at": "2026-12-17T10:36:10.645437Z",
    "detail": "22.12.2026",
    "due_label": "2026-12-22",
    "highlight": false,
    "kind": "todo",
    "kind_label": "Aufgabe",
    "link": "/aufgaben?aufgabe=6",
    "overdue": false,
    "ref": 6,
    "title": "Fahne abholen",
    "version": 3
   },
   {
    "area": "todos",
    "can_edit": true,
    "created_at": "2026-12-17T10:35:58.308863Z",
    "detail": "31.12.2026",
    "due_label": "2026-12-31",
    "highlight": false,
    "kind": "todo",
    "kind_label": "Aufgabe",
    "link": "/aufgaben?aufgabe=1",
    "overdue": false,
    "ref": 1,
    "title": "Festzelt für das Schützenfest bestellen",
    "version": 1
   },
   {
    "area": "todos",
    "can_edit": true,
    "created_at": "2026-12-17T10:35:58.466887Z",
    "detail": "07.01.2027",
    "due_label": "2027-01-07",
    "highlight": false,
    "kind": "todo",
    "kind_label": "Aufgabe",
    "link": "/aufgaben?aufgabe=4",
    "overdue": false,
    "ref": 4,
    "title": "Kassenprüfung terminieren",
    "version": 1
   },
   {
    "area": "todos",
    "can_edit": true,
    "created_at": "2026-12-17T10:35:58.407144Z",
    "detail": "16.01.2027",
    "due_label": "2027-01-16",
    "highlight": false,
    "kind": "todo",
    "kind_label": "Aufgabe",
    "link": "/aufgaben?aufgabe=2",
    "overdue": false,
    "ref": 2,
    "title": "Königssilber zur Reinigung bringen",
    "version": 1
   },
   {
    "area": "todos",
    "can_edit": true,
    "created_at": "2026-12-17T10:35:58.552681Z",
    "detail": "31.01.2027",
    "due_label": "2027-01-31",
    "highlight": false,
    "kind": "todo",
    "kind_label": "Aufgabe",
    "link": "/aufgaben?aufgabe=5",
    "overdue": false,
    "ref": 5,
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
  "count": 72,
  "page": 1,
  "pages": 2,
  "results": [
   {
    "action": "update",
    "action_label": "geändert",
    "changes": {
     "bis": [
      null,
      "2027-12-17"
     ]
    },
    "id": 73,
    "object_repr": "Rollenzuordnung 1",
    "object_type": "Rollenzuordnung",
    "timestamp": "2026-12-17T11:36:17.653161+01:00",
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
    "id": 72,
    "object_repr": "Schützenverein Musterstadt 1823 e.V.",
    "object_type": "Organisation",
    "timestamp": "2026-12-17T11:36:17.468481+01:00",
    "undo": {
     "change_set": "12b87f41-f7d1-467e-9fb3-7ba8024ac2de",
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
      "homepages/3-20261217103617.jpg"
     ]
    },
    "id": 71,
    "object_repr": "Grenadierkorps",
    "object_type": "Korps",
    "timestamp": "2026-12-17T11:36:17.420087+01:00",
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
      "logos/abteilungen/3-dunkel-20261217103617.png"
     ]
    },
    "id": 70,
    "object_repr": "Grenadierkorps",
    "object_type": "Korps",
    "timestamp": "2026-12-17T11:36:17.368672+01:00",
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
      "logos/abteilungen/3-20261217103617.png"
     ]
    },
    "id": 69,
    "object_repr": "Grenadierkorps",
    "object_type": "Korps",
    "timestamp": "2026-12-17T11:36:17.312767+01:00",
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
    "id": 68,
    "object_repr": "Grenadierkorps",
    "object_type": "Korps",
    "timestamp": "2026-12-17T11:36:17.230337+01:00",
    "undo": {
     "change_set": "a6e53d79-675f-4fae-a3fa-b3fda9239386",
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
      "logos/organisationen/2-dunkel-20261217103617.png"
     ]
    },
    "id": 67,
    "object_repr": "Schützenverein Musterstadt 1823 e.V.",
    "object_type": "Organisation",
    "timestamp": "2026-12-17T11:36:17.100149+01:00",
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
      "logos/organisationen/2-20261217103617.png"
     ]
    },
    "id": 66,
    "object_repr": "Schützenverein Musterstadt 1823 e.V.",
    "object_type": "Organisation",
    "timestamp": "2026-12-17T11:36:17.059954+01:00",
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
    "id": 65,
    "object_repr": "Schützenverein Musterstadt 1823 e.V.",
    "object_type": "Organisation",
    "timestamp": "2026-12-17T11:36:17.007567+01:00",
    "undo": {
     "change_set": "b1ca112a-beb8-4c56-bd7a-fb97c5c0b166",
     "is_undo": false,
     "reason": "Sammeländerung, lässt sich nicht rückgängig machen.",
     "state": "blocked"
    },
    "user_email": "vorstand@sv-musterstadt.test",
    "via": ""
   },
   {
    "action": "create",
    "action_label": "angelegt",
    "changes": {
     "Spiel": [
      null,
      "LG J – TV Beispieldorf"
     ]
    },
    "id": 63,
    "object_repr": "match 8",
    "object_type": "match",
    "timestamp": "2026-12-17T11:36:16.576763+01:00",
    "undo": null,
    "user_email": "",
    "via": ""
   },
   {
    "action": "create",
    "action_label": "angelegt",
    "changes": {
     "Spiel": [
      null,
      "LG J – TV Beispieldorf"
     ]
    },
    "id": 62,
    "object_repr": "match 7",
    "object_type": "match",
    "timestamp": "2026-12-17T11:36:16.551750+01:00",
    "undo": null,
    "user_email": "",
    "via": ""
   },
   {
    "action": "create",
    "action_label": "angelegt",
    "changes": {
     "Verfügbarkeitsabfrage": [
      null,
      "Hallenturnier"
     ]
    },
    "id": 61,
    "object_repr": "availability poll 1",
    "object_type": "availability poll",
    "timestamp": "2026-12-17T11:36:16.518859+01:00",
    "undo": null,
    "user_email": "",
    "via": ""
   },
   {
    "action": "create",
    "action_label": "angelegt",
    "changes": {
     "Spiel": [
      null,
      "SV Beispielhausen – LG J"
     ]
    },
    "id": 60,
    "object_repr": "match 6",
    "object_type": "match",
    "timestamp": "2026-12-17T11:36:16.500925+01:00",
    "undo": null,
    "user_email": "",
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
    "id": 59,
    "object_repr": "Meldung Kreisvergleichsschießen",
    "object_type": "Meldung",
    "timestamp": "2026-12-17T11:36:16.401551+01:00",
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
      31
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
      3
     ],
     "entry": [
      null,
      5
     ],
     "team": [
      null,
      1
     ]
    },
    "id": 58,
    "object_repr": "gemeldete Person 1",
    "object_type": "gemeldete Person",
    "timestamp": "2026-12-17T11:36:16.295984+01:00",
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
      3
     ],
     "entry": [
      null,
      5
     ]
    },
    "id": 57,
    "object_repr": "SV Musterstadt I",
    "object_type": "gemeldete Mannschaft",
    "timestamp": "2026-12-17T11:36:16.230201+01:00",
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
      2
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
    "id": 56,
    "object_repr": "Meldung Kreisvergleichsschießen",
    "object_type": "Meldung",
    "timestamp": "2026-12-17T11:36:16.213918+01:00",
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
    "id": 55,
    "object_repr": "Mannschaften",
    "object_type": "Baustein der Ausschreibung",
    "timestamp": "2026-12-17T11:36:16.176173+01:00",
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
      2
     ]
    },
    "id": 54,
    "object_repr": "Mannschaften",
    "object_type": "Baustein der Ausschreibung",
    "timestamp": "2026-12-17T11:36:16.135108+01:00",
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
      "2027-02-15"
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
      "2027-01-26"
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
    "id": 53,
    "object_repr": "Kreisvergleichsschießen",
    "object_type": "Ausschreibung",
    "timestamp": "2026-12-17T11:36:16.123986+01:00",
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
      1
     ],
     "discount": [
      null,
      1
     ],
     "membership": [
      null,
      31
     ],
     "von": [
      null,
      "2015-01-01"
     ]
    },
    "id": 52,
    "object_repr": "discount assignment 1",
    "object_type": "discount assignment",
    "timestamp": "2026-12-17T11:36:14.856237+01:00",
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
    "id": 51,
    "object_repr": "Studierende",
    "object_type": "Ermäßigung mit Nachweis",
    "timestamp": "2026-12-17T11:36:14.824966+01:00",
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
      "6ae28e978d98e2650db1631830f04352213795e9ec7234ccd66e6cc544c7f38d"
     ]
    },
    "id": 50,
    "object_repr": "meeting 4",
    "object_type": "meeting",
    "timestamp": "2026-12-17T11:36:14.601320+01:00",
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
    "id": 49,
    "object_repr": "meeting 4",
    "object_type": "meeting",
    "timestamp": "2026-12-17T11:36:14.551125+01:00",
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
    "id": 48,
    "object_repr": "meeting 4",
    "object_type": "meeting",
    "timestamp": "2026-12-17T11:36:14.513473+01:00",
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
    "id": 47,
    "object_repr": "meeting 4",
    "object_type": "meeting",
    "timestamp": "2026-12-17T11:36:14.478426+01:00",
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
    "id": 46,
    "object_repr": "meeting 4",
    "object_type": "meeting",
    "timestamp": "2026-12-17T11:36:14.440667+01:00",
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
      1
     ],
     "event": [
      null,
      29
     ],
     "kind": [
      null,
      1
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
    "id": 45,
    "object_repr": "meeting 4",
    "object_type": "meeting",
    "timestamp": "2026-12-17T11:36:14.388006+01:00",
    "undo": {
     "change_set": "24ccbf31-802f-4ae5-802e-00a2e1ca14ff",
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
    "id": 44,
    "object_repr": "Schützenverein Musterstadt 1823 e.V.",
    "object_type": "Organisation",
    "timestamp": "2026-12-17T11:36:14.306810+01:00",
    "undo": {
     "change_set": "9c40fbef-2abb-4bee-8440-26bca90011b3",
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
    "id": 43,
    "object_repr": "Kündigung 1",
    "object_type": "Kündigung",
    "timestamp": "2026-12-17T11:36:14.261817+01:00",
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
    "id": 42,
    "object_repr": "Kündigung 1",
    "object_type": "Kündigung",
    "timestamp": "2026-12-17T11:36:14.236480+01:00",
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
    "id": 41,
    "object_repr": "Schützenverein Musterstadt 1823 e.V.",
    "object_type": "Organisation",
    "timestamp": "2026-12-17T11:36:14.183763+01:00",
    "undo": {
     "change_set": "ea3369f6-6b8f-4caf-acaf-ede4c5792e4c",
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
    "id": 40,
    "object_repr": "Einladung zum Sommerfest",
    "object_type": "Rundschreiben",
    "timestamp": "2026-12-17T11:36:13.915672+01:00",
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
    "id": 39,
    "object_repr": "Einladung zum Sommerfest",
    "object_type": "Rundschreiben",
    "timestamp": "2026-12-17T11:36:13.019929+01:00",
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
    "id": 38,
    "object_repr": "helper plan 4",
    "object_type": "helper plan",
    "timestamp": "2026-12-17T11:36:12.940706+01:00",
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
      1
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
    "id": 37,
    "object_repr": "helper plan 4",
    "object_type": "helper plan",
    "timestamp": "2026-12-17T11:36:12.863178+01:00",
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
    "id": 36,
    "object_repr": "expense claim 5",
    "object_type": "expense claim",
    "timestamp": "2026-12-17T11:36:12.226343+01:00",
    "undo": {
     "change_set": "6c7c7f59-1b15-46f5-be40-2a38fc949639",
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
    "id": 35,
    "object_repr": "SEPA-Mandat 1",
    "object_type": "SEPA-Mandat",
    "timestamp": "2026-12-17T11:36:11.859529+01:00",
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
    "id": 34,
    "object_repr": "Rechnung 28",
    "object_type": "Rechnung",
    "timestamp": "2026-12-17T11:36:11.798709+01:00",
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
    "id": 33,
    "object_repr": "Rechnung 28",
    "object_type": "Rechnung",
    "timestamp": "2026-12-17T11:36:11.696710+01:00",
    "undo": {
     "change_set": "3c2ef713-f701-42e1-92ce-6b4ff8d3ce7f",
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
    "id": 32,
    "object_repr": "Aufgabe",
    "object_type": "Aufgabe",
    "timestamp": "2026-12-17T11:36:11.355744+01:00",
    "undo": {
     "change_set": "5ffd6674-53f7-4731-843f-d8960b9ca563",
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
      "2026-12-17T10:36:10.609610+00:00"
     ],
     "version": [
      1,
      2
     ]
    },
    "id": 31,
    "object_repr": "notice 6",
    "object_type": "notice",
    "timestamp": "2026-12-17T11:36:10.619761+01:00",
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
      "2026-12-26"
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
      1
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
    "id": 30,
    "object_repr": "notice 6",
    "object_type": "notice",
    "timestamp": "2026-12-17T11:36:10.561342+01:00",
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
      1
     ],
     "event": [
      null,
      28
     ],
     "kind": [
      null,
      1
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
    "id": 29,
    "object_repr": "meeting 3",
    "object_type": "meeting",
    "timestamp": "2026-12-17T11:36:10.390608+01:00",
    "undo": {
     "change_set": "6c37d3c9-db85-4da3-8ec6-e77a4c6729dc",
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
    "id": 28,
    "object_repr": "survey 3",
    "object_type": "survey",
    "timestamp": "2026-12-17T11:36:09.706247+01:00",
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
      "2026-12-24T11:36:09.208334+01:00"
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
      1
     ],
     "event": [
      null,
      2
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
    "id": 27,
    "object_repr": "survey 3",
    "object_type": "survey",
    "timestamp": "2026-12-17T11:36:09.662768+01:00",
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
    "id": 26,
    "object_repr": "Vereinsmitgliedschaft 31",
    "object_type": "Mitgliedschaft",
    "timestamp": "2026-12-17T11:36:09.608484+01:00",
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
      "17.12.2026 (Mitglied, App)"
     ]
    },
    "id": 25,
    "object_repr": "Vereinsmitgliedschaft 31",
    "object_type": "Mitgliedschaft",
    "timestamp": "2026-12-17T11:36:09.576382+01:00",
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
    "id": 24,
    "object_repr": "Änderungsmeldung 1",
    "object_type": "Datenänderung",
    "timestamp": "2026-12-17T11:36:09.534463+01:00",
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
    "id": 23,
    "object_repr": "Vereinsmitgliedschaft 31",
    "object_type": "Mitgliedschaft",
    "timestamp": "2026-12-17T11:36:09.497619+01:00",
    "undo": {
     "change_set": "b752683c-d050-46b3-b678-c2cbbd660a62",
     "is_undo": false,
     "reason": "",
     "state": "possible"
    },
    "user_email": "major.jaeger@sv-musterstadt.test",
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
   "label": "Musik und Auftritte",
   "levels": [
    {
     "code": "music.view",
     "label": "Musiker, Proben und Auftritte lesen",
     "level": "view"
    },
    {
     "code": "music.edit",
     "label": "Musiker, Proben und Auftritte bearbeiten",
     "level": "edit"
    }
   ],
   "module": "music|performances",
   "permissions": [
    {
     "code": "music.view",
     "label": "Musiker, Proben und Auftritte lesen",
     "level": "view"
    },
    {
     "code": "music.edit",
     "label": "Musiker, Proben und Auftritte bearbeiten",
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
   "module": "entries",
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
   "id": 82,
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
   "id": 83,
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
   "id": 84,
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
   "id": 85,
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
   "id": 86,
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
   "id": 87,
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
   "id": 88,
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
   "id": 89,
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
    "gender": "m",
    "pl": "Züge",
    "pl_dat": "Zügen",
    "sg": "Zug",
    "sg_gen": "Zugs"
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
    "logo_dark_url": "/media/logos/abteilungen/3-dunkel-20261217103617.png",
    "logo_url": "/media/logos/abteilungen/3-20261217103617.png",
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
   "id": 3,
   "is_active": true,
   "is_remote": false,
   "label": "Korps",
   "label_en": "Corps",
   "label_gender": "n",
   "label_plural": "Korps",
   "label_plural_en": "Corps",
   "logo_dark_url": "/media/logos/abteilungen/3-dunkel-20261217103617.png",
   "logo_url": "/media/logos/abteilungen/3-20261217103617.png",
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
     "department": 3,
     "holders": [
      {
       "id": 4,
       "membership": 1,
       "name": "Walter Platzhalter-Berg",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 1,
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
     "department": 3,
     "holders": [
      {
       "id": 5,
       "membership": 2,
       "name": "Hanna Simulanski",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 2,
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
     "department": 3,
     "holders": [
      {
       "id": 6,
       "membership": 3,
       "name": "Ida Ausgedachtler",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 3,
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
   "website_image_url": "/media/homepages/3-20261217103617.jpg",
   "website_on_site": false
  },
  {
   "accent_color": "",
   "accent_color_name": "",
   "accent_color_use": "",
   "child_terms": {
    "gender": "f",
    "pl": "Gruppen",
    "pl_dat": "Gruppen",
    "sg": "Gruppe",
    "sg_gen": "Gruppe"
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
    "logo_dark_url": "/media/logos/abteilungen/3-dunkel-20261217103617.png",
    "logo_url": "/media/logos/abteilungen/3-20261217103617.png",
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
   "id": 4,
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
   "parent_unit": 3,
   "path": "Grenadierkorps › Grenadierzug Eichenlaub",
   "primary_color": "",
   "primary_color_name": "",
   "primary_color_use": "",
   "roles": [
    {
     "contact_email": "",
     "department": 4,
     "holders": [
      {
       "id": 7,
       "membership": 4,
       "name": "Jakob Schablonenkamp",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 4,
     "name": "Oberleutnant",
     "on_letterhead": false,
     "on_website": true,
     "permissions": [],
     "position": 1,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 4,
     "holders": [
      {
       "id": 8,
       "membership": 5,
       "name": "Eva Probandt",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 5,
     "name": "Leutnant",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 2,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 4,
     "holders": [
      {
       "id": 9,
       "membership": 6,
       "name": "Oskar Entwurfner",
       "valid_from": "2020-07-01"
      }
     ],
     "id": 6,
     "name": "Spieß",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 3,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 4,
     "holders": [
      {
       "id": 10,
       "membership": 7,
       "name": "Albert Pseudonymer",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 7,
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
    "gender": "f",
    "pl": "Gruppen",
    "pl_dat": "Gruppen",
    "sg": "Gruppe",
    "sg_gen": "Gruppe"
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
    "logo_dark_url": "/media/logos/abteilungen/3-dunkel-20261217103617.png",
    "logo_url": "/media/logos/abteilungen/3-20261217103617.png",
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
   "id": 5,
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
   "parent_unit": 3,
   "path": "Grenadierkorps › Grenadierzug Treue Kameraden",
   "primary_color": "",
   "primary_color_name": "",
   "primary_color_use": "",
   "roles": [
    {
     "contact_email": "",
     "department": 5,
     "holders": [
      {
       "id": 11,
       "membership": 12,
       "name": "Jakob Pseudonymer",
       "valid_from": "2021-10-01"
      }
     ],
     "id": 8,
     "name": "Oberleutnant",
     "on_letterhead": false,
     "on_website": true,
     "permissions": [],
     "position": 1,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 5,
     "holders": [
      {
       "id": 12,
       "membership": 13,
       "name": "Jakob Pseudonymer",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 9,
     "name": "Leutnant",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 2,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 5,
     "holders": [
      {
       "id": 13,
       "membership": 14,
       "name": "Carsten Ausgedachtler",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 10,
     "name": "Spieß",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 3,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 5,
     "holders": [
      {
       "id": 14,
       "membership": 15,
       "name": "Jakob Annahmer",
       "valid_from": "2020-02-01"
      }
     ],
     "id": 11,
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
    "gender": "f",
    "pl": "Gruppen",
    "pl_dat": "Gruppen",
    "sg": "Gruppe",
    "sg_gen": "Gruppe"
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
    "logo_dark_url": "/media/logos/abteilungen/3-dunkel-20261217103617.png",
    "logo_url": "/media/logos/abteilungen/3-20261217103617.png",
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
   "id": 6,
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
   "parent_unit": 3,
   "path": "Grenadierkorps › Grenadierzug Frohsinn",
   "primary_color": "",
   "primary_color_name": "",
   "primary_color_use": "",
   "roles": [
    {
     "contact_email": "",
     "department": 6,
     "holders": [
      {
       "id": 15,
       "membership": 24,
       "name": "Mia Fiktiwski",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 12,
     "name": "Oberleutnant",
     "on_letterhead": false,
     "on_website": true,
     "permissions": [],
     "position": 1,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 6,
     "holders": [
      {
       "id": 16,
       "membership": 25,
       "name": "Nils Exemplarius",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 13,
     "name": "Leutnant",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 2,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 6,
     "holders": [
      {
       "id": 17,
       "membership": 26,
       "name": "Viktor Simulanski",
       "valid_from": "2019-10-01"
      }
     ],
     "id": 14,
     "name": "Spieß",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 3,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 6,
     "holders": [],
     "id": 15,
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
    "gender": "m",
    "pl": "Züge",
    "pl_dat": "Zügen",
    "sg": "Zug",
    "sg_gen": "Zugs"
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
    "logo_dark_url": "/media/logos/organisationen/2-dunkel-20261217103617.png",
    "logo_url": "/media/logos/organisationen/2-20261217103617.png",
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
   "id": 7,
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
     "department": 7,
     "holders": [
      {
       "id": 18,
       "membership": 31,
       "name": "Mia Erdachtberg",
       "valid_from": "2021-04-01"
      }
     ],
     "id": 16,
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
     "department": 7,
     "holders": [
      {
       "id": 19,
       "membership": 32,
       "name": "Nils Probst-Erfunden",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 17,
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
     "department": 7,
     "holders": [
      {
       "id": 20,
       "membership": 33,
       "name": "Nils Modellhaus",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 18,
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
    "gender": "f",
    "pl": "Gruppen",
    "pl_dat": "Gruppen",
    "sg": "Gruppe",
    "sg_gen": "Gruppe"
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
    "logo_dark_url": "/media/logos/organisationen/2-dunkel-20261217103617.png",
    "logo_url": "/media/logos/organisationen/2-20261217103617.png",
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
   "id": 8,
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
   "parent_unit": 7,
   "path": "Jägerkorps › Jägerzug Grünröcke",
   "primary_color": "",
   "primary_color_name": "",
   "primary_color_use": "",
   "roles": [
    {
     "contact_email": "",
     "department": 8,
     "holders": [
      {
       "id": 21,
       "membership": 34,
       "name": "Ludwig Beispielhoff",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 19,
     "name": "Oberleutnant",
     "on_letterhead": false,
     "on_website": true,
     "permissions": [],
     "position": 1,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 8,
     "holders": [
      {
       "id": 22,
       "membership": 35,
       "name": "Robert Exemplarius",
       "valid_from": "2016-02-01"
      }
     ],
     "id": 20,
     "name": "Leutnant",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 2,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 8,
     "holders": [
      {
       "id": 23,
       "membership": 36,
       "name": "Dennis Pseudonymer",
       "valid_from": "2020-02-01"
      }
     ],
     "id": 21,
     "name": "Spieß",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 3,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 8,
     "holders": [
      {
       "id": 24,
       "membership": 37,
       "name": "Paul Beispielhoff",
       "valid_from": "2025-01-01"
      }
     ],
     "id": 22,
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
    "gender": "f",
    "pl": "Gruppen",
    "pl_dat": "Gruppen",
    "sg": "Gruppe",
    "sg_gen": "Gruppe"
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
    "logo_dark_url": "/media/logos/organisationen/2-dunkel-20261217103617.png",
    "logo_url": "/media/logos/organisationen/2-20261217103617.png",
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
   "id": 9,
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
   "parent_unit": 7,
   "path": "Jägerkorps › Jägerzug Waldeslust",
   "primary_color": "",
   "primary_color_name": "",
   "primary_color_use": "",
   "roles": [
    {
     "contact_email": "",
     "department": 9,
     "holders": [
      {
       "id": 25,
       "membership": 45,
       "name": "Ulrich Annahmer",
       "valid_from": "2024-10-01"
      }
     ],
     "id": 23,
     "name": "Oberleutnant",
     "on_letterhead": false,
     "on_website": true,
     "permissions": [],
     "position": 1,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 9,
     "holders": [
      {
       "id": 26,
       "membership": 46,
       "name": "Ulrich Entwurfner",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 24,
     "name": "Leutnant",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 2,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 9,
     "holders": [
      {
       "id": 27,
       "membership": 47,
       "name": "Klara Ausgedachtler",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 25,
     "name": "Spieß",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 3,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 9,
     "holders": [],
     "id": 26,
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
    "gender": "f",
    "pl": "Gruppen",
    "pl_dat": "Gruppen",
    "sg": "Gruppe",
    "sg_gen": "Gruppe"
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
    "logo_dark_url": "/media/logos/organisationen/2-dunkel-20261217103617.png",
    "logo_url": "/media/logos/organisationen/2-20261217103617.png",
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
   "id": 10,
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
   "parent_unit": 7,
   "path": "Jägerkorps › Jägerzug Hörnerklang",
   "primary_color": "",
   "primary_color_name": "",
   "primary_color_use": "",
   "roles": [
    {
     "contact_email": "",
     "department": 10,
     "holders": [
      {
       "id": 28,
       "membership": 58,
       "name": "Hannes Ausgedachtler",
       "valid_from": "2020-03-01"
      }
     ],
     "id": 27,
     "name": "Oberleutnant",
     "on_letterhead": false,
     "on_website": true,
     "permissions": [],
     "position": 1,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 10,
     "holders": [
      {
       "id": 29,
       "membership": 59,
       "name": "Klara Probandt",
       "valid_from": "2022-11-01"
      }
     ],
     "id": 28,
     "name": "Leutnant",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 2,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 10,
     "holders": [
      {
       "id": 30,
       "membership": 60,
       "name": "Ludwig Simulanski",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 29,
     "name": "Spieß",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 3,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 10,
     "holders": [
      {
       "id": 31,
       "membership": 61,
       "name": "Dennis Annahmer",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 30,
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
    "gender": "f",
    "pl": "Gruppen",
    "pl_dat": "Gruppen",
    "sg": "Gruppe",
    "sg_gen": "Gruppe"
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
    "logo_dark_url": "/media/logos/organisationen/2-dunkel-20261217103617.png",
    "logo_url": "/media/logos/organisationen/2-20261217103617.png",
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
   "id": 11,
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
   "parent_unit": 7,
   "path": "Jägerkorps › Jägerzug Edelweiß",
   "primary_color": "",
   "primary_color_name": "",
   "primary_color_use": "",
   "roles": [
    {
     "contact_email": "",
     "department": 11,
     "holders": [
      {
       "id": 32,
       "membership": 72,
       "name": "Hannes Beispielhoff",
       "valid_from": "2022-12-01"
      }
     ],
     "id": 31,
     "name": "Oberleutnant",
     "on_letterhead": false,
     "on_website": true,
     "permissions": [],
     "position": 1,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 11,
     "holders": [
      {
       "id": 33,
       "membership": 73,
       "name": "Malte Platzhalter-Berg",
       "valid_from": "2024-03-01"
      }
     ],
     "id": 32,
     "name": "Leutnant",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 2,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 11,
     "holders": [
      {
       "id": 34,
       "membership": 74,
       "name": "Emil Simulanski",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 33,
     "name": "Spieß",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 3,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 11,
     "holders": [
      {
       "id": 35,
       "membership": 75,
       "name": "Luise Vorlagenberg",
       "valid_from": "2024-10-01"
      }
     ],
     "id": 34,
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
    "gender": "m",
    "pl": "Züge",
    "pl_dat": "Zügen",
    "sg": "Zug",
    "sg_gen": "Zugs"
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
    "logo_dark_url": "/media/logos/organisationen/2-dunkel-20261217103617.png",
    "logo_url": "/media/logos/organisationen/2-20261217103617.png",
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
   "id": 12,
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
     "department": 12,
     "holders": [
      {
       "id": 36,
       "membership": 84,
       "name": "Albert Modellhaus",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 35,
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
     "department": 12,
     "holders": [
      {
       "id": 37,
       "membership": 85,
       "name": "Gregor Modellhaus",
       "valid_from": "2022-09-01"
      }
     ],
     "id": 36,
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
     "department": 12,
     "holders": [
      {
       "id": 38,
       "membership": 86,
       "name": "Frieda Beispielhoff",
       "valid_from": "2022-12-01"
      }
     ],
     "id": 37,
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
    "gender": "f",
    "pl": "Gruppen",
    "pl_dat": "Gruppen",
    "sg": "Gruppe",
    "sg_gen": "Gruppe"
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
    "logo_dark_url": "/media/logos/organisationen/2-dunkel-20261217103617.png",
    "logo_url": "/media/logos/organisationen/2-20261217103617.png",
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
   "id": 13,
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
   "parent_unit": 12,
   "path": "Schützenlust › Zug Fröhliche Runde",
   "primary_color": "",
   "primary_color_name": "",
   "primary_color_use": "",
   "roles": [
    {
     "contact_email": "",
     "department": 13,
     "holders": [
      {
       "id": 39,
       "membership": 87,
       "name": "Ludwig Schablonenkamp",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 38,
     "name": "Oberleutnant",
     "on_letterhead": false,
     "on_website": true,
     "permissions": [],
     "position": 1,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 13,
     "holders": [
      {
       "id": 40,
       "membership": 88,
       "name": "Felix Exemplarius",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 39,
     "name": "Leutnant",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 2,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 13,
     "holders": [
      {
       "id": 41,
       "membership": 89,
       "name": "Paula Ausgedachtler",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 40,
     "name": "Spieß",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 3,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 13,
     "holders": [
      {
       "id": 42,
       "membership": 90,
       "name": "Greta Musterfeld",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 41,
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
    "gender": "f",
    "pl": "Gruppen",
    "pl_dat": "Gruppen",
    "sg": "Gruppe",
    "sg_gen": "Gruppe"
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
    "logo_dark_url": "/media/logos/organisationen/2-dunkel-20261217103617.png",
    "logo_url": "/media/logos/organisationen/2-20261217103617.png",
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
   "id": 14,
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
   "parent_unit": 12,
   "path": "Schützenlust › Zug Gut Schuss",
   "primary_color": "",
   "primary_color_name": "",
   "primary_color_use": "",
   "roles": [
    {
     "contact_email": "",
     "department": 14,
     "holders": [
      {
       "id": 43,
       "membership": 93,
       "name": "Klara Simulanski",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 42,
     "name": "Oberleutnant",
     "on_letterhead": false,
     "on_website": true,
     "permissions": [],
     "position": 1,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 14,
     "holders": [
      {
       "id": 44,
       "membership": 94,
       "name": "Ingo Modellhaus",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 43,
     "name": "Leutnant",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 2,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 14,
     "holders": [
      {
       "id": 45,
       "membership": 95,
       "name": "Ida Probandt",
       "valid_from": "2018-03-01"
      }
     ],
     "id": 44,
     "name": "Spieß",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 3,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 14,
     "holders": [
      {
       "id": 46,
       "membership": 96,
       "name": "Hannes Annahmer",
       "valid_from": "2021-05-01"
      }
     ],
     "id": 45,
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
    "gender": "m",
    "pl": "Züge",
    "pl_dat": "Zügen",
    "sg": "Zug",
    "sg_gen": "Zugs"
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
    "logo_dark_url": "/media/logos/organisationen/2-dunkel-20261217103617.png",
    "logo_url": "/media/logos/organisationen/2-20261217103617.png",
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
   "id": 15,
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
     "department": 15,
     "holders": [
      {
       "id": 47,
       "membership": 105,
       "name": "Ida Musterkötter",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 46,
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
     "department": 15,
     "holders": [
      {
       "id": 48,
       "membership": 106,
       "name": "Anke Annahmer",
       "valid_from": "2021-12-01"
      }
     ],
     "id": 47,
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
     "department": 15,
     "holders": [
      {
       "id": 49,
       "membership": 107,
       "name": "Malte Musterkötter",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 48,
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
    "gender": "f",
    "pl": "Gruppen",
    "pl_dat": "Gruppen",
    "sg": "Gruppe",
    "sg_gen": "Gruppe"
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
    "logo_dark_url": "/media/logos/organisationen/2-dunkel-20261217103617.png",
    "logo_url": "/media/logos/organisationen/2-20261217103617.png",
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
   "id": 16,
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
   "parent_unit": 15,
   "path": "Artilleriekorps › Batterie Donnerhall",
   "primary_color": "",
   "primary_color_name": "",
   "primary_color_use": "",
   "roles": [
    {
     "contact_email": "",
     "department": 16,
     "holders": [
      {
       "id": 50,
       "membership": 108,
       "name": "Luise Ausdenk",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 49,
     "name": "Oberleutnant",
     "on_letterhead": false,
     "on_website": true,
     "permissions": [],
     "position": 1,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 16,
     "holders": [
      {
       "id": 51,
       "membership": 109,
       "name": "Britta Probandt",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 50,
     "name": "Leutnant",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 2,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 16,
     "holders": [
      {
       "id": 52,
       "membership": 110,
       "name": "Carsten Ausdenk",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 51,
     "name": "Spieß",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 3,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 16,
     "holders": [
      {
       "id": 53,
       "membership": 111,
       "name": "Ludwig Schablonenkamp",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 52,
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
    "gender": "f",
    "pl": "Gruppen",
    "pl_dat": "Gruppen",
    "sg": "Gruppe",
    "sg_gen": "Gruppe"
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
    "logo_dark_url": "/media/logos/organisationen/2-dunkel-20261217103617.png",
    "logo_url": "/media/logos/organisationen/2-20261217103617.png",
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
   "id": 17,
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
   "parent_unit": 15,
   "path": "Artilleriekorps › Batterie Pulverdampf",
   "primary_color": "",
   "primary_color_name": "",
   "primary_color_use": "",
   "roles": [
    {
     "contact_email": "",
     "department": 17,
     "holders": [
      {
       "id": 54,
       "membership": 118,
       "name": "Jakob Fiktiwski",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 53,
     "name": "Oberleutnant",
     "on_letterhead": false,
     "on_website": true,
     "permissions": [],
     "position": 1,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 17,
     "holders": [
      {
       "id": 55,
       "membership": 119,
       "name": "Dennis Ausgedachtler",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 54,
     "name": "Leutnant",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 2,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 17,
     "holders": [
      {
       "id": 56,
       "membership": 120,
       "name": "Carsten Simulanski",
       "valid_from": "2017-08-01"
      }
     ],
     "id": 55,
     "name": "Spieß",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 3,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 17,
     "holders": [
      {
       "id": 57,
       "membership": 121,
       "name": "Viktor Annahmer",
       "valid_from": "2022-04-01"
      }
     ],
     "id": 56,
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
    "gender": "m",
    "pl": "Züge",
    "pl_dat": "Zügen",
    "sg": "Zug",
    "sg_gen": "Zugs"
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
    "logo_dark_url": "/media/logos/organisationen/2-dunkel-20261217103617.png",
    "logo_url": "/media/logos/organisationen/2-20261217103617.png",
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
   "id": 18,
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
     "department": 18,
     "holders": [
      {
       "id": 58,
       "membership": 130,
       "name": "Paul Fiktiwski",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 57,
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
     "department": 18,
     "holders": [
      {
       "id": 59,
       "membership": 131,
       "name": "Hannes Simulanski",
       "valid_from": "2016-08-01"
      }
     ],
     "id": 58,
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
     "department": 18,
     "holders": [
      {
       "id": 60,
       "membership": 132,
       "name": "Anke Musterkötter",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 59,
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
    "gender": "f",
    "pl": "Gruppen",
    "pl_dat": "Gruppen",
    "sg": "Gruppe",
    "sg_gen": "Gruppe"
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
    "logo_dark_url": "/media/logos/organisationen/2-dunkel-20261217103617.png",
    "logo_url": "/media/logos/organisationen/2-20261217103617.png",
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
   "id": 19,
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
   "parent_unit": 18,
   "path": "Reiterkorps › Reiterzug Steigbügel",
   "primary_color": "",
   "primary_color_name": "",
   "primary_color_use": "",
   "roles": [
    {
     "contact_email": "",
     "department": 19,
     "holders": [
      {
       "id": 61,
       "membership": 133,
       "name": "Sven Exemplarius",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 60,
     "name": "Oberleutnant",
     "on_letterhead": false,
     "on_website": true,
     "permissions": [],
     "position": 1,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 19,
     "holders": [
      {
       "id": 62,
       "membership": 134,
       "name": "Paul Entwurfner",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 61,
     "name": "Leutnant",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 2,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 19,
     "holders": [
      {
       "id": 63,
       "membership": 135,
       "name": "Nils Musterkötter",
       "valid_from": "2016-11-01"
      }
     ],
     "id": 62,
     "name": "Spieß",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 3,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 19,
     "holders": [
      {
       "id": 64,
       "membership": 136,
       "name": "Carsten Schablonenkamp",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 63,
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
    "gender": "f",
    "pl": "Gruppen",
    "pl_dat": "Gruppen",
    "sg": "Gruppe",
    "sg_gen": "Gruppe"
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
    "logo_dark_url": "/media/logos/organisationen/2-dunkel-20261217103617.png",
    "logo_url": "/media/logos/organisationen/2-20261217103617.png",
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
   "id": 20,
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
   "parent_unit": 18,
   "path": "Reiterkorps › Reiterzug Hufeisen",
   "primary_color": "",
   "primary_color_name": "",
   "primary_color_use": "",
   "roles": [
    {
     "contact_email": "",
     "department": 20,
     "holders": [
      {
       "id": 65,
       "membership": 137,
       "name": "Paula Testermann",
       "valid_from": "2023-02-01"
      }
     ],
     "id": 64,
     "name": "Oberleutnant",
     "on_letterhead": false,
     "on_website": true,
     "permissions": [],
     "position": 1,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 20,
     "holders": [
      {
       "id": 66,
       "membership": 138,
       "name": "Timo Probandt",
       "valid_from": "2025-08-01"
      }
     ],
     "id": 65,
     "name": "Leutnant",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 2,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 20,
     "holders": [
      {
       "id": 67,
       "membership": 139,
       "name": "Dennis Beispielhoff",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 66,
     "name": "Spieß",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 3,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 20,
     "holders": [
      {
       "id": 68,
       "membership": 140,
       "name": "Malte Exemplarius",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 67,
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
    "gender": "m",
    "pl": "Züge",
    "pl_dat": "Zügen",
    "sg": "Zug",
    "sg_gen": "Zugs"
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
    "logo_dark_url": "/media/logos/organisationen/2-dunkel-20261217103617.png",
    "logo_url": "/media/logos/organisationen/2-20261217103617.png",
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
   "id": 21,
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
     "department": 21,
     "holders": [
      {
       "id": 69,
       "membership": 151,
       "name": "Frieda Schablonenkamp",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 68,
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
     "department": 21,
     "holders": [
      {
       "id": 70,
       "membership": 152,
       "name": "Yannick Pseudonymer",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 69,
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
     "department": 21,
     "holders": [
      {
       "id": 71,
       "membership": 153,
       "name": "Malte Probst-Erfunden",
       "valid_from": "2017-09-01"
      }
     ],
     "id": 70,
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
    "gender": "f",
    "pl": "Gruppen",
    "pl_dat": "Gruppen",
    "sg": "Gruppe",
    "sg_gen": "Gruppe"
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
    "logo_dark_url": "/media/logos/organisationen/2-dunkel-20261217103617.png",
    "logo_url": "/media/logos/organisationen/2-20261217103617.png",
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
   "id": 22,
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
   "parent_unit": 21,
   "path": "Scheibenschützen › Zug Ins Schwarze",
   "primary_color": "",
   "primary_color_name": "",
   "primary_color_use": "",
   "roles": [
    {
     "contact_email": "",
     "department": 22,
     "holders": [
      {
       "id": 72,
       "membership": 154,
       "name": "Anke Simulanski",
       "valid_from": "2023-03-01"
      }
     ],
     "id": 71,
     "name": "Oberleutnant",
     "on_letterhead": false,
     "on_website": true,
     "permissions": [],
     "position": 1,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 22,
     "holders": [
      {
       "id": 73,
       "membership": 155,
       "name": "Ulrich Vorlagenberg",
       "valid_from": "2022-03-01"
      }
     ],
     "id": 72,
     "name": "Leutnant",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 2,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 22,
     "holders": [
      {
       "id": 74,
       "membership": 156,
       "name": "Gregor Schablonenkamp",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 73,
     "name": "Spieß",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 3,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 22,
     "holders": [
      {
       "id": 75,
       "membership": 157,
       "name": "Dennis Vorlagenberg",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 74,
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
    "gender": "f",
    "pl": "Gruppen",
    "pl_dat": "Gruppen",
    "sg": "Gruppe",
    "sg_gen": "Gruppe"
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
    "logo_dark_url": "/media/logos/organisationen/2-dunkel-20261217103617.png",
    "logo_url": "/media/logos/organisationen/2-20261217103617.png",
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
   "id": 23,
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
   "parent_unit": 21,
   "path": "Scheibenschützen › Zug Zehner",
   "primary_color": "",
   "primary_color_name": "",
   "primary_color_use": "",
   "roles": [
    {
     "contact_email": "",
     "department": 23,
     "holders": [
      {
       "id": 76,
       "membership": 163,
       "name": "Carsten Musterkötter",
       "valid_from": "2023-04-01"
      }
     ],
     "id": 75,
     "name": "Oberleutnant",
     "on_letterhead": false,
     "on_website": true,
     "permissions": [],
     "position": 1,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 23,
     "holders": [
      {
       "id": 77,
       "membership": 164,
       "name": "Hanna Exemplarius",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 76,
     "name": "Leutnant",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 2,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 23,
     "holders": [
      {
       "id": 78,
       "membership": 165,
       "name": "Walter Testermann",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 77,
     "name": "Spieß",
     "on_letterhead": false,
     "on_website": false,
     "permissions": [],
     "position": 3,
     "version": 1
    },
    {
     "contact_email": "",
     "department": 23,
     "holders": [
      {
       "id": 79,
       "membership": 166,
       "name": "Rita Pseudonymer",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 78,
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
    "gender": "m",
    "pl": "Züge",
    "pl_dat": "Zügen",
    "sg": "Zug",
    "sg_gen": "Zugs"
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
    "logo_dark_url": "/media/logos/organisationen/2-dunkel-20261217103617.png",
    "logo_url": "/media/logos/organisationen/2-20261217103617.png",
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
   "id": 24,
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
     "department": 24,
     "holders": [
      {
       "id": 80,
       "membership": 177,
       "name": "Kurt Ausgedachtler",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 79,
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
     "department": 24,
     "holders": [
      {
       "id": 81,
       "membership": 178,
       "name": "Viktor Platzhalter-Berg",
       "valid_from": "2016-01-01"
      }
     ],
     "id": 80,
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
     "department": 24,
     "holders": [
      {
       "id": 82,
       "membership": 179,
       "name": "Luise Probst-Erfunden",
       "valid_from": "2025-12-01"
      }
     ],
     "id": 81,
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
    "gender": "f",
    "pl": "Gruppen",
    "pl_dat": "Gruppen",
    "sg": "Gruppe",
    "sg_gen": "Gruppe"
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
    "logo_dark_url": "/media/logos/organisationen/2-dunkel-20261217103617.png",
    "logo_url": "/media/logos/organisationen/2-20261217103617.png",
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
   "id": 25,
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
   "id": 2,
   "invited": false,
   "is_active": true,
   "member_record": {
    "first_name": "Karl",
    "id": 221,
    "last_name": "Kassenprüfer"
   },
   "new_account": false,
   "person_name": "Kassenprüfer, Karl",
   "role": 83,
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
   "id": 3,
   "invited": false,
   "is_active": true,
   "member_record": {
    "first_name": "Sonja",
    "id": 222,
    "last_name": "Schreiber"
   },
   "new_account": false,
   "person_name": "Schreiber, Sonja",
   "role": 84,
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
   "id": 1,
   "invited": false,
   "is_active": true,
   "member_record": {
    "first_name": "Vera",
    "id": 220,
    "last_name": "Vorstand"
   },
   "new_account": false,
   "person_name": "Vorstand, Vera",
   "role": 82,
   "role_name": "Vorstand",
   "user_email": "vorstand@sv-musterstadt.test",
   "user_name": "Vera Vorstand",
   "valid_from": "2020-01-01",
   "valid_until": "2027-12-17"
  }
 ]
]
