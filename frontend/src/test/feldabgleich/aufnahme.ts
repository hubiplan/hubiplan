// Erzeugt von scripts/feldabgleich.mjs aus backend/config/feldabgleich, nicht von Hand ändern.
// Echte Antworten des Servers (Demoverein, erfundene Daten). Meldet die Typprüfung
// hier einen Fehler, passen Server und Typ nicht zusammen: den Typ in
// src/api/admission.ts anpassen (oder den Server).
import type { ApplicationDetail, ApplicationList, FormSettings, KioskLinkRow } from '../../api/admission.ts'

export const antrag: (ApplicationDetail)[] = [
 {
  "approvals": [],
  "approvals_met": false,
  "birth_date": "1990-05-01",
  "confirmed_at": "2026-12-02T07:44:03.323163Z",
  "consents": [
   {
    "at": "2026-12-02T07:44:03.283616+00:00",
    "given": true,
    "key": "statute",
    "label": "Ich habe die Satzung gelesen und erkenne sie an.",
    "required": true,
    "text": "",
    "version": "2022-02-18"
   },
   {
    "at": "2026-12-02T07:44:03.283616+00:00",
    "given": true,
    "key": "privacy",
    "label": "Ich habe die Datenschutzhinweise gelesen.",
    "required": true,
    "text": "Schützenverein Musterstadt 1823 e.V. verarbeitet deine Angaben, um über deinen Mitgliedsantrag zu entscheiden und die Mitgliedschaft zu führen (Art. 6 Abs. 1 lit. b DSGVO). Die Daten liegen verschlüsselt in HUBIplan und sind nur für die zuständigen Personen im Verein sichtbar. Ohne Bestätigung deiner E-Mail-Adresse wird der Antrag nach 48 Stunden gelöscht, ein abgelehnter oder zurückgezogener Antrag nach der vom Verein festgelegten Frist.",
    "version": ""
   }
  ],
  "created_at": "2026-12-02T07:44:03.296460Z",
  "data": {
   "address_extra": "",
   "birth_date": "1990-05-01",
   "city": "Musterstadt",
   "country": "Deutschland",
   "email": "max.antrag@example.org",
   "first_name": "Max",
   "last_name": "Antragsteller",
   "postal_code": "12345",
   "street": "Beispielweg 5"
  },
  "data_purged": false,
  "decided_at": null,
  "decided_by": "",
  "decision_note": "",
  "disputed": false,
  "entry_date": "2026-12-02",
  "entry_wish": null,
  "events": [
   {
    "created_at": "2026-12-02T07:44:03.298391Z",
    "kind": "submitted",
    "note": "",
    "user": ""
   },
   {
    "created_at": "2026-12-02T07:44:03.324840Z",
    "kind": "confirmed",
    "note": "",
    "user": ""
   }
  ],
  "fee_proof": null,
  "first_name": "Max",
  "guardians": [],
  "id": 1,
  "kind": "person",
  "last_name": "Antragsteller",
  "mandate": null,
  "matches": {
   "persons": []
  },
  "may_approve": true,
  "may_decide": true,
  "member_type": "aktiv",
  "member_type_id": 843,
  "membership_id": null,
  "minor": false,
  "missing": [
   "Vorstand",
   "Kassierer",
   "noch 1 Zustimmung(en)"
  ],
  "name": "Max Antragsteller",
  "number": "A2026-00001",
  "own_decision": null,
  "portal_available": true,
  "rule": {
   "auto_admit": false,
   "min_count": 1,
   "mode": "rule",
   "multi_role": false,
   "pool": [
    16890
   ],
   "roles": [
    16890,
    16891
   ],
   "unit": false
  },
  "rule_text": "Zustimmung von: Vorstand, Kassierer; mindestens 1 Personen aus Vorstand.",
  "signed": false,
  "signed_at": null,
  "source": "web",
  "status": "open",
  "status_label": "eingegangen",
  "summary": [
   "Name: Max Antragsteller",
   "Geburtsdatum: 01.05.1990",
   "Anschrift: Beispielweg 5, 12345 Musterstadt",
   "E-Mail: max.antrag@example.org",
   "Mitgliedsart: aktiv"
  ],
  "unit": "",
  "unit_id": null
 }
]

export const formular: (FormSettings)[] = [
 {
  "choices": {
   "consents": [
    {
     "key": "club_photo",
     "label": "Fotos für die Vereinsarbeit"
    },
    {
     "key": "photo",
     "label": "Webseite: Foto"
    },
    {
     "key": "email",
     "label": "Webseite: E-Mail-Adresse"
    },
    {
     "key": "phone",
     "label": "Webseite: Telefonnummer"
    },
    {
     "key": "address",
     "label": "Webseite: Anschrift"
    },
    {
     "key": "jubilees",
     "label": "Webseite: Jubiläen"
    },
    {
     "key": "minor_res",
     "label": "Webseite: Wettbewerbsergebnisse unter 18"
    },
    {
     "key": "list",
     "label": "Webseite: Mitgliederliste"
    },
    {
     "key": "memorial",
     "label": "Webseite: In Gedenken"
    }
   ],
   "custom_fields": [
    {
     "id": 391,
     "label": "Lieblingsdisziplin"
    },
    {
     "id": 390,
     "label": "Uniformgröße"
    }
   ],
   "member_types": [
    {
     "id": 843,
     "name": "aktiv"
    },
    {
     "id": 844,
     "name": "passiv"
    },
    {
     "id": 845,
     "name": "Ehrenmitglied"
    },
    {
     "id": 846,
     "name": "Jungschütze"
    }
   ],
   "roles": [
    {
     "id": 16890,
     "name": "Vorstand"
    },
    {
     "id": 16891,
     "name": "Kassierer"
    },
    {
     "id": 16892,
     "name": "Schriftführer"
    },
    {
     "id": 16893,
     "name": "Präsident"
    },
    {
     "id": 16894,
     "name": "Vizepräsident"
    },
    {
     "id": 16895,
     "name": "Oberst"
    },
    {
     "id": 16896,
     "name": "Geschäftsführer"
    },
    {
     "id": 16897,
     "name": "Schatzmeister"
    }
   ],
   "units": [
    {
     "id": 5295,
     "name": "Batterie Donnerhall"
    },
    {
     "id": 5282,
     "name": "Grenadierkorps"
    },
    {
     "id": 5283,
     "name": "Grenadierzug Eichenlaub"
    },
    {
     "id": 5287,
     "name": "Jägerzug Grünröcke"
    },
    {
     "id": 5298,
     "name": "Reiterzug Steigbügel"
    },
    {
     "id": 5292,
     "name": "Zug Fröhliche Runde"
    },
    {
     "id": 5301,
     "name": "Zug Ins Schwarze"
    },
    {
     "id": 5296,
     "name": "Batterie Pulverdampf"
    },
    {
     "id": 5284,
     "name": "Grenadierzug Treue Kameraden"
    },
    {
     "id": 5286,
     "name": "Jägerkorps"
    },
    {
     "id": 5288,
     "name": "Jägerzug Waldeslust"
    },
    {
     "id": 5299,
     "name": "Reiterzug Hufeisen"
    },
    {
     "id": 5293,
     "name": "Zug Gut Schuss"
    },
    {
     "id": 5302,
     "name": "Zug Zehner"
    },
    {
     "id": 5285,
     "name": "Grenadierzug Frohsinn"
    },
    {
     "id": 5289,
     "name": "Jägerzug Hörnerklang"
    },
    {
     "id": 5291,
     "name": "Schützenlust"
    },
    {
     "id": 5294,
     "name": "Artilleriekorps"
    },
    {
     "id": 5290,
     "name": "Jägerzug Edelweiß"
    },
    {
     "id": 5297,
     "name": "Reiterkorps"
    },
    {
     "id": 5300,
     "name": "Scheibenschützen"
    },
    {
     "id": 5303,
     "name": "Tambourkorps Musterstadt"
    },
    {
     "id": 5304,
     "name": "Jugendgruppe"
    }
   ]
  },
  "confirm_fee_rules": true,
  "confirm_statute": true,
  "consents": [
   "club_photo"
  ],
  "custom_fields": [
   391
  ],
  "enabled": true,
  "entry_date": "decision",
  "fields": {
   "birth_date": "optional",
   "entry_wish": "off",
   "family": "off",
   "gender": "off",
   "note": "off",
   "phone": "optional",
   "unit": "off"
  },
  "form_url": "http://localhost:5173/mitglied-werden/QxYRyvuXAcNXlxrWm6fKyGLx",
  "min_age": 6,
  "minors": true,
  "notify_roles": [
   16890
  ],
  "public_key": "QxYRyvuXAcNXlxrWm6fKyGLx",
  "purge_months": 6,
  "rule": {
   "auto_admit": false,
   "min_count": 1,
   "mode": "rule",
   "multi_role": false,
   "pool": [
    16890
   ],
   "roles": [
    16890,
    16891
   ],
   "unit": false
  },
  "rule_text": "Zustimmung von: Vorstand, Kassierer; mindestens 1 Personen aus Vorstand.",
  "sepa": "offer",
  "sepa_available": true,
  "signature": "none",
  "statute_docs": {
   "statute": {
    "url": "http://testserver/api/public/statutes/iRfWF9yGQDdCuFG9wkEMThIw/",
    "version": "2022-02-18"
   }
  },
  "texts": {},
  "types": [
   {
    "id": 843,
    "label": {},
    "organizations": true,
    "text": {}
   }
  ]
 }
]

export const kiosk: (KioskLinkRow[])[] = [
 [
  {
   "id": 3,
   "label": "Stand am Schützenfest",
   "valid_until": "2026-12-02T19:44:03.230782Z"
  }
 ]
]

export const liste: (ApplicationList)[] = [
 {
  "counts": {
   "open": 1,
   "query": 0,
   "unsigned": 0
  },
  "enabled": true,
  "may_approve": true,
  "results": [
   {
    "approvals_met": false,
    "birth_date": "1990-05-01",
    "created_at": "2026-12-02T07:44:03.296460Z",
    "disputed": false,
    "first_name": "Max",
    "id": 1,
    "kind": "person",
    "last_name": "Antragsteller",
    "member_type": "aktiv",
    "member_type_id": 843,
    "membership_id": null,
    "minor": false,
    "missing": [
     "Vorstand",
     "Kassierer",
     "noch 1 Zustimmung(en)"
    ],
    "name": "Max Antragsteller",
    "number": "A2026-00001",
    "source": "web",
    "status": "open",
    "status_label": "eingegangen",
    "unit": "",
    "unit_id": null
   }
  ],
  "rule": {
   "auto_admit": false,
   "min_count": 1,
   "mode": "rule",
   "multi_role": false,
   "pool": [
    16890
   ],
   "roles": [
    16890,
    16891
   ],
   "unit": false
  },
  "rule_text": "Zustimmung von: Vorstand, Kassierer; mindestens 1 Personen aus Vorstand."
 }
]
