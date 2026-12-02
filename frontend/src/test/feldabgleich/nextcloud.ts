// Erzeugt von scripts/feldabgleich.mjs aus backend/config/feldabgleich, nicht von Hand ändern.
// Echte Antworten des Servers (Demoverein, erfundene Daten). Meldet die Typprüfung
// hier einen Fehler, passen Server und Typ nicht zusammen: den Typ in
// src/api/nextcloud.ts anpassen (oder den Server).
import type { NextcloudClient, NextcloudFilesStatus } from '../../api/nextcloud.ts'

export const clients: (NextcloudClient[])[] = [
 [
  {
   "account_group": "",
   "audience": "board",
   "base_url": "https://cloud.example.org",
   "blocked_usernames": [],
   "calendar_board": false,
   "calendar_board_group": "Vorstand",
   "calendar_error": "",
   "calendar_members": false,
   "calendar_members_group": "Mitglieder",
   "calendar_synced_at": null,
   "client_id": "hp-o9IrXlN3QK1OdHLYC0sB-qK0",
   "created_at": "2026-12-02T15:24:00.336394+01:00",
   "discovery_url": "http://localhost:5173/api/oidc/.well-known/openid-configuration",
   "files_board_group": "Vorstand",
   "files_enabled": true,
   "files_error": "",
   "files_finance_group": "Kassierer",
   "files_members_group": "Mitglieder",
   "files_retention": {
    "records": 10
   },
   "files_root": "HUBIplan",
   "files_source": "",
   "groups_board": true,
   "groups_error": "",
   "groups_members": true,
   "groups_roles": true,
   "groups_synced_at": null,
   "groups_units": true,
   "has_service_password": true,
   "id": 1,
   "is_active": true,
   "last_used_at": null,
   "manage_accounts": false,
   "name": "Vereinscloud",
   "redirect_uri": "https://cloud.example.org/apps/user_oidc/code",
   "require_mfa": false,
   "require_pkce": true,
   "role_choices": [
    {
     "id": 39583,
     "is_board": false,
     "name": "Major",
     "unit": "Artilleriekorps"
    },
    {
     "id": 39584,
     "is_board": false,
     "name": "Adjutant",
     "unit": "Artilleriekorps"
    },
    {
     "id": 39585,
     "is_board": false,
     "name": "Fahnenträger",
     "unit": "Artilleriekorps"
    },
    {
     "id": 39586,
     "is_board": false,
     "name": "Oberleutnant",
     "unit": "Batterie Donnerhall"
    },
    {
     "id": 39587,
     "is_board": false,
     "name": "Leutnant",
     "unit": "Batterie Donnerhall"
    },
    {
     "id": 39588,
     "is_board": false,
     "name": "Spieß",
     "unit": "Batterie Donnerhall"
    },
    {
     "id": 39589,
     "is_board": false,
     "name": "Kassierer",
     "unit": "Batterie Donnerhall"
    },
    {
     "id": 39590,
     "is_board": false,
     "name": "Oberleutnant",
     "unit": "Batterie Pulverdampf"
    },
    {
     "id": 39591,
     "is_board": false,
     "name": "Leutnant",
     "unit": "Batterie Pulverdampf"
    },
    {
     "id": 39592,
     "is_board": false,
     "name": "Spieß",
     "unit": "Batterie Pulverdampf"
    },
    {
     "id": 39593,
     "is_board": false,
     "name": "Kassierer",
     "unit": "Batterie Pulverdampf"
    },
    {
     "id": 39538,
     "is_board": false,
     "name": "Major",
     "unit": "Grenadierkorps"
    },
    {
     "id": 39539,
     "is_board": false,
     "name": "Adjutant",
     "unit": "Grenadierkorps"
    },
    {
     "id": 39540,
     "is_board": false,
     "name": "Fahnenträger",
     "unit": "Grenadierkorps"
    },
    {
     "id": 39541,
     "is_board": false,
     "name": "Oberleutnant",
     "unit": "Grenadierzug Eichenlaub"
    },
    {
     "id": 39542,
     "is_board": false,
     "name": "Leutnant",
     "unit": "Grenadierzug Eichenlaub"
    },
    {
     "id": 39543,
     "is_board": false,
     "name": "Spieß",
     "unit": "Grenadierzug Eichenlaub"
    },
    {
     "id": 39544,
     "is_board": false,
     "name": "Kassierer",
     "unit": "Grenadierzug Eichenlaub"
    },
    {
     "id": 39549,
     "is_board": false,
     "name": "Oberleutnant",
     "unit": "Grenadierzug Frohsinn"
    },
    {
     "id": 39550,
     "is_board": false,
     "name": "Leutnant",
     "unit": "Grenadierzug Frohsinn"
    },
    {
     "id": 39551,
     "is_board": false,
     "name": "Spieß",
     "unit": "Grenadierzug Frohsinn"
    },
    {
     "id": 39552,
     "is_board": false,
     "name": "Kassierer",
     "unit": "Grenadierzug Frohsinn"
    },
    {
     "id": 39545,
     "is_board": false,
     "name": "Oberleutnant",
     "unit": "Grenadierzug Treue Kameraden"
    },
    {
     "id": 39546,
     "is_board": false,
     "name": "Leutnant",
     "unit": "Grenadierzug Treue Kameraden"
    },
    {
     "id": 39547,
     "is_board": false,
     "name": "Spieß",
     "unit": "Grenadierzug Treue Kameraden"
    },
    {
     "id": 39548,
     "is_board": false,
     "name": "Kassierer",
     "unit": "Grenadierzug Treue Kameraden"
    },
    {
     "id": 39553,
     "is_board": false,
     "name": "Major",
     "unit": "Jägerkorps"
    },
    {
     "id": 39554,
     "is_board": false,
     "name": "Adjutant",
     "unit": "Jägerkorps"
    },
    {
     "id": 39555,
     "is_board": false,
     "name": "Fahnenträger",
     "unit": "Jägerkorps"
    },
    {
     "id": 39568,
     "is_board": false,
     "name": "Oberleutnant",
     "unit": "Jägerzug Edelweiß"
    },
    {
     "id": 39569,
     "is_board": false,
     "name": "Leutnant",
     "unit": "Jägerzug Edelweiß"
    },
    {
     "id": 39570,
     "is_board": false,
     "name": "Spieß",
     "unit": "Jägerzug Edelweiß"
    },
    {
     "id": 39571,
     "is_board": false,
     "name": "Kassierer",
     "unit": "Jägerzug Edelweiß"
    },
    {
     "id": 39556,
     "is_board": false,
     "name": "Oberleutnant",
     "unit": "Jägerzug Grünröcke"
    },
    {
     "id": 39557,
     "is_board": false,
     "name": "Leutnant",
     "unit": "Jägerzug Grünröcke"
    },
    {
     "id": 39558,
     "is_board": false,
     "name": "Spieß",
     "unit": "Jägerzug Grünröcke"
    },
    {
     "id": 39559,
     "is_board": false,
     "name": "Kassierer",
     "unit": "Jägerzug Grünröcke"
    },
    {
     "id": 39564,
     "is_board": false,
     "name": "Oberleutnant",
     "unit": "Jägerzug Hörnerklang"
    },
    {
     "id": 39565,
     "is_board": false,
     "name": "Leutnant",
     "unit": "Jägerzug Hörnerklang"
    },
    {
     "id": 39566,
     "is_board": false,
     "name": "Spieß",
     "unit": "Jägerzug Hörnerklang"
    },
    {
     "id": 39567,
     "is_board": false,
     "name": "Kassierer",
     "unit": "Jägerzug Hörnerklang"
    },
    {
     "id": 39560,
     "is_board": false,
     "name": "Oberleutnant",
     "unit": "Jägerzug Waldeslust"
    },
    {
     "id": 39561,
     "is_board": false,
     "name": "Leutnant",
     "unit": "Jägerzug Waldeslust"
    },
    {
     "id": 39562,
     "is_board": false,
     "name": "Spieß",
     "unit": "Jägerzug Waldeslust"
    },
    {
     "id": 39563,
     "is_board": false,
     "name": "Kassierer",
     "unit": "Jägerzug Waldeslust"
    },
    {
     "id": 39594,
     "is_board": false,
     "name": "Major",
     "unit": "Reiterkorps"
    },
    {
     "id": 39595,
     "is_board": false,
     "name": "Adjutant",
     "unit": "Reiterkorps"
    },
    {
     "id": 39596,
     "is_board": false,
     "name": "Fahnenträger",
     "unit": "Reiterkorps"
    },
    {
     "id": 39601,
     "is_board": false,
     "name": "Oberleutnant",
     "unit": "Reiterzug Hufeisen"
    },
    {
     "id": 39602,
     "is_board": false,
     "name": "Leutnant",
     "unit": "Reiterzug Hufeisen"
    },
    {
     "id": 39603,
     "is_board": false,
     "name": "Spieß",
     "unit": "Reiterzug Hufeisen"
    },
    {
     "id": 39604,
     "is_board": false,
     "name": "Kassierer",
     "unit": "Reiterzug Hufeisen"
    },
    {
     "id": 39597,
     "is_board": false,
     "name": "Oberleutnant",
     "unit": "Reiterzug Steigbügel"
    },
    {
     "id": 39598,
     "is_board": false,
     "name": "Leutnant",
     "unit": "Reiterzug Steigbügel"
    },
    {
     "id": 39599,
     "is_board": false,
     "name": "Spieß",
     "unit": "Reiterzug Steigbügel"
    },
    {
     "id": 39600,
     "is_board": false,
     "name": "Kassierer",
     "unit": "Reiterzug Steigbügel"
    },
    {
     "id": 39605,
     "is_board": false,
     "name": "Major",
     "unit": "Scheibenschützen"
    },
    {
     "id": 39606,
     "is_board": false,
     "name": "Adjutant",
     "unit": "Scheibenschützen"
    },
    {
     "id": 39607,
     "is_board": false,
     "name": "Fahnenträger",
     "unit": "Scheibenschützen"
    },
    {
     "id": 39572,
     "is_board": false,
     "name": "Major",
     "unit": "Schützenlust"
    },
    {
     "id": 39573,
     "is_board": false,
     "name": "Adjutant",
     "unit": "Schützenlust"
    },
    {
     "id": 39574,
     "is_board": false,
     "name": "Fahnenträger",
     "unit": "Schützenlust"
    },
    {
     "id": 39616,
     "is_board": false,
     "name": "Major",
     "unit": "Tambourkorps Musterstadt"
    },
    {
     "id": 39617,
     "is_board": false,
     "name": "Adjutant",
     "unit": "Tambourkorps Musterstadt"
    },
    {
     "id": 39618,
     "is_board": false,
     "name": "Fahnenträger",
     "unit": "Tambourkorps Musterstadt"
    },
    {
     "id": 39575,
     "is_board": false,
     "name": "Oberleutnant",
     "unit": "Zug Fröhliche Runde"
    },
    {
     "id": 39576,
     "is_board": false,
     "name": "Leutnant",
     "unit": "Zug Fröhliche Runde"
    },
    {
     "id": 39577,
     "is_board": false,
     "name": "Spieß",
     "unit": "Zug Fröhliche Runde"
    },
    {
     "id": 39578,
     "is_board": false,
     "name": "Kassierer",
     "unit": "Zug Fröhliche Runde"
    },
    {
     "id": 39579,
     "is_board": false,
     "name": "Oberleutnant",
     "unit": "Zug Gut Schuss"
    },
    {
     "id": 39580,
     "is_board": false,
     "name": "Leutnant",
     "unit": "Zug Gut Schuss"
    },
    {
     "id": 39581,
     "is_board": false,
     "name": "Spieß",
     "unit": "Zug Gut Schuss"
    },
    {
     "id": 39582,
     "is_board": false,
     "name": "Kassierer",
     "unit": "Zug Gut Schuss"
    },
    {
     "id": 39608,
     "is_board": false,
     "name": "Oberleutnant",
     "unit": "Zug Ins Schwarze"
    },
    {
     "id": 39609,
     "is_board": false,
     "name": "Leutnant",
     "unit": "Zug Ins Schwarze"
    },
    {
     "id": 39610,
     "is_board": false,
     "name": "Spieß",
     "unit": "Zug Ins Schwarze"
    },
    {
     "id": 39611,
     "is_board": false,
     "name": "Kassierer",
     "unit": "Zug Ins Schwarze"
    },
    {
     "id": 39612,
     "is_board": false,
     "name": "Oberleutnant",
     "unit": "Zug Zehner"
    },
    {
     "id": 39613,
     "is_board": false,
     "name": "Leutnant",
     "unit": "Zug Zehner"
    },
    {
     "id": 39614,
     "is_board": false,
     "name": "Spieß",
     "unit": "Zug Zehner"
    },
    {
     "id": 39615,
     "is_board": false,
     "name": "Kassierer",
     "unit": "Zug Zehner"
    },
    {
     "id": 39619,
     "is_board": true,
     "name": "Vorstand",
     "unit": ""
    },
    {
     "id": 39620,
     "is_board": true,
     "name": "Kassierer",
     "unit": ""
    },
    {
     "id": 39621,
     "is_board": true,
     "name": "Schriftführer",
     "unit": ""
    },
    {
     "id": 39622,
     "is_board": true,
     "name": "Präsident",
     "unit": ""
    },
    {
     "id": 39623,
     "is_board": true,
     "name": "Vizepräsident",
     "unit": ""
    },
    {
     "id": 39624,
     "is_board": true,
     "name": "Oberst",
     "unit": ""
    },
    {
     "id": 39625,
     "is_board": true,
     "name": "Geschäftsführer",
     "unit": ""
    },
    {
     "id": 39626,
     "is_board": true,
     "name": "Schatzmeister",
     "unit": ""
    }
   ],
   "role_groups": {},
   "service_user": "hubiplan-dienst",
   "sync_error": "",
   "sync_groups": false,
   "sync_groups_list": "",
   "synced_at": null,
   "talk_enabled": false,
   "talk_keep_days": 7,
   "usernames": "max.muster@example.org = mmuster"
  }
 ]
]

export const dateien: (NextcloudFilesStatus)[] = [
 {
  "categories": [
   {
    "key": "records",
    "label": "Beschlüsse und Grundlagen",
    "years": 10
   },
   {
    "key": "finance",
    "label": "Kassen- und Steuerunterlagen",
    "years": 10
   },
   {
    "key": "statistics",
    "label": "Planung und Statistik ohne Personen",
    "years": null
   },
   {
    "key": "reports",
    "label": "Meldungen an Verbände",
    "years": 6
   },
   {
    "key": "personal",
    "label": "Personenbezogene Listen",
    "years": 0.25205479452054796
   },
   {
    "key": "other",
    "label": "Sonstiges",
    "years": 2
   }
  ],
  "name": "Vereinscloud",
  "pick": false,
  "store": true,
  "targets": [
   {
    "folder": "HUBIplan/Vorstand",
    "group": "Vorstand",
    "key": "board",
    "label": "Vorstand"
   },
   {
    "folder": "HUBIplan/Kasse",
    "group": "Kassierer",
    "key": "finance",
    "label": "Kasse"
   },
   {
    "folder": "HUBIplan/Mitglieder",
    "group": "Mitglieder",
    "key": "members",
    "label": "Mitglieder"
   }
  ]
 }
]
