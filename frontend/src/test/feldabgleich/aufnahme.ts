// Erzeugt von scripts/feldabgleich.mjs aus backend/config/feldabgleich, nicht von Hand ändern.
// Echte Antworten des Servers (Demoverein, erfundene Daten). Meldet die Typprüfung
// hier einen Fehler, passen Server und Typ nicht zusammen: den Typ in
// src/api/admission.ts anpassen (oder den Server).
import type { ApplicationDetail, ApplicationList, FormSettings, KioskLinkRow } from '../../api/admission.ts'

export const antrag: (ApplicationDetail)[] = [
 {
  "approvals": [
   {
    "created_at": "2026-12-09T09:45:35.626254Z",
    "decision": "approve",
    "for_unit": false,
    "id": 3,
    "note": "passt",
    "roles": "Vorstand",
    "user_name": "Vera Vorstand"
   }
  ],
  "approvals_met": false,
  "birth_date": "2003-07-08",
  "confirmed_at": "2026-12-09T09:45:35.365780Z",
  "consents": [
   {
    "at": "2026-12-09T09:45:35.325035+00:00",
    "given": true,
    "key": "statute",
    "label": "Ich habe die Satzung gelesen und erkenne sie an.",
    "required": true,
    "text": "",
    "version": "2022-02-18"
   },
   {
    "at": "2026-12-09T09:45:35.325035+00:00",
    "given": true,
    "key": "privacy",
    "label": "Ich habe die Datenschutzhinweise gelesen.",
    "required": true,
    "text": "Schützenverein Musterstadt 1823 e.V. verarbeitet deine Angaben, um über deinen Mitgliedsantrag zu entscheiden und die Mitgliedschaft zu führen (Art. 6 Abs. 1 lit. b DSGVO). Die Daten liegen verschlüsselt in HUBIplan und sind nur für die zuständigen Personen im Verein sichtbar. Ohne Bestätigung deiner E-Mail-Adresse wird der Antrag nach 48 Stunden gelöscht, ein abgelehnter oder zurückgezogener Antrag nach der vom Verein festgelegten Frist.",
    "version": ""
   },
   {
    "at": "2026-12-09T09:45:35.325035+00:00",
    "given": true,
    "key": "mandate",
    "label": "Ich erteile das SEPA-Mandat.",
    "required": true,
    "text": "Ich ermächtige Schützenverein Musterstadt 1823 e.V., Zahlungen von meinem Konto mittels Lastschrift einzuziehen. Zugleich weise ich mein Kreditinstitut an, die von Schützenverein Musterstadt 1823 e.V. auf mein Konto gezogenen Lastschriften einzulösen. Hinweis: Ich kann innerhalb von acht Wochen, beginnend mit dem Belastungsdatum, die Erstattung des belasteten Betrages verlangen. Es gelten dabei die mit meinem Kreditinstitut vereinbarten Bedingungen. Gläubiger-Identifikationsnummer: DE98ZZZ09999999999 · Mandatsreferenz: wird bei der Aufnahme vergeben",
    "version": ""
   }
  ],
  "created_at": "2026-12-09T09:45:35.340043Z",
  "data": {
   "address_extra": "",
   "birth_date": "2003-07-08",
   "city": "Musterstadt",
   "country": "Deutschland",
   "discount": 49,
   "email": "zweiter.antrag@example.org",
   "first_name": "Anke",
   "last_name": "Annahmer",
   "postal_code": "12345",
   "street": "Beispielweg 7"
  },
  "data_purged": false,
  "decided_at": null,
  "decided_by": "",
  "decision_note": "",
  "disputed": false,
  "entry_date": "2026-12-09",
  "entry_wish": "2027-01-08",
  "events": [
   {
    "created_at": "2026-12-09T09:45:35.341370Z",
    "kind": "submitted",
    "note": "",
    "user": ""
   },
   {
    "created_at": "2026-12-09T09:45:35.366930Z",
    "kind": "confirmed",
    "note": "",
    "user": ""
   },
   {
    "created_at": "2026-12-09T09:45:35.627731Z",
    "kind": "approved",
    "note": "passt",
    "user": "Vera Vorstand"
   }
  ],
  "fee_proof": {
   "files": [
    {
     "id": 3,
     "name": "b.pdf",
     "precheck": {
      "kind_hint": "study",
      "level": "red",
      "reasons": [
       "name_missing",
       "birth_missing",
       "keyword_ok",
       "expired"
      ],
      "valid_until": "2026-03-31"
     }
    }
   ],
   "name": "Freiwilligendienst"
  },
  "first_name": "Anke",
  "guardians": [],
  "id": 130,
  "kind": "person",
  "last_name": "Annahmer",
  "mandate": {
   "bic": "COBADEFFXXX",
   "holder": "Mia Muster",
   "iban": "DE89 **** 3000"
  },
  "matches": {
   "persons": [
    {
     "active_elsewhere": "",
     "birth_date": "2003-07-08",
     "former": false,
     "here": true,
     "member_id": 13935,
     "name": "Anke Annahmer",
     "person_id": 13935
    }
   ]
  },
  "may_approve": true,
  "may_decide": true,
  "member_type": "aktiv",
  "member_type_id": 265,
  "membership_id": null,
  "minor": false,
  "missing": [
   "Kassierer"
  ],
  "name": "Anke Annahmer",
  "number": "A2026-00130",
  "own_decision": "approve",
  "portal_available": true,
  "rule": {
   "auto_admit": false,
   "min_count": 1,
   "mode": "rule",
   "multi_role": false,
   "pool": [
    5561
   ],
   "roles": [
    5561,
    5562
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
   "Name: Anke Annahmer",
   "Geburtsdatum: 08.07.2003",
   "Anschrift: Beispielweg 7, 12345 Musterstadt",
   "E-Mail: zweiter.antrag@example.org",
   "Mitgliedsart: aktiv",
   "Gewünschter Eintritt: 08.01.2027",
   "Ermäßigung beantragt: Freiwilligendienst",
   "Lastschrift: Mia Muster, DE89 **** 3000"
  ],
  "unit": "",
  "unit_id": null
 },
 {
  "approvals": [],
  "approvals_met": false,
  "birth_date": "1990-05-01",
  "confirmed_at": "2026-12-09T09:45:35.076614Z",
  "consents": [
   {
    "at": "2026-12-09T09:45:35.046539+00:00",
    "given": true,
    "key": "statute",
    "label": "Ich habe die Satzung gelesen und erkenne sie an.",
    "required": true,
    "text": "",
    "version": "2022-02-18"
   },
   {
    "at": "2026-12-09T09:45:35.046539+00:00",
    "given": true,
    "key": "privacy",
    "label": "Ich habe die Datenschutzhinweise gelesen.",
    "required": true,
    "text": "Schützenverein Musterstadt 1823 e.V. verarbeitet deine Angaben, um über deinen Mitgliedsantrag zu entscheiden und die Mitgliedschaft zu führen (Art. 6 Abs. 1 lit. b DSGVO). Die Daten liegen verschlüsselt in HUBIplan und sind nur für die zuständigen Personen im Verein sichtbar. Ohne Bestätigung deiner E-Mail-Adresse wird der Antrag nach 48 Stunden gelöscht, ein abgelehnter oder zurückgezogener Antrag nach der vom Verein festgelegten Frist.",
    "version": ""
   }
  ],
  "created_at": "2026-12-09T09:45:35.057973Z",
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
  "entry_date": "2026-12-09",
  "entry_wish": null,
  "events": [
   {
    "created_at": "2026-12-09T09:45:35.058990Z",
    "kind": "submitted",
    "note": "",
    "user": ""
   },
   {
    "created_at": "2026-12-09T09:45:35.077740Z",
    "kind": "confirmed",
    "note": "",
    "user": ""
   }
  ],
  "fee_proof": null,
  "first_name": "Max",
  "guardians": [],
  "id": 129,
  "kind": "person",
  "last_name": "Antragsteller",
  "mandate": null,
  "matches": {
   "persons": []
  },
  "may_approve": true,
  "may_decide": true,
  "member_type": "aktiv",
  "member_type_id": 265,
  "membership_id": null,
  "minor": false,
  "missing": [
   "Vorstand",
   "Kassierer",
   "noch 1 Zustimmung(en)"
  ],
  "name": "Max Antragsteller",
  "number": "A2026-00129",
  "own_decision": null,
  "portal_available": true,
  "rule": {
   "auto_admit": false,
   "min_count": 1,
   "mode": "rule",
   "multi_role": false,
   "pool": [
    5561
   ],
   "roles": [
    5561,
    5562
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
 },
 {
  "approvals": [],
  "approvals_met": false,
  "birth_date": "2009-08-19",
  "confirmed_at": "2026-12-07T09:45:24.116220Z",
  "consents": [],
  "created_at": "2026-12-09T09:45:24.117694Z",
  "data": {
   "birth_date": "2009-08-19",
   "city": "Musterstadt",
   "email": "otto.neuling@sv-musterstadt.test",
   "first_name": "Otto",
   "last_name": "Neuling",
   "postal_code": "12345",
   "street": "Mühlenweg 12"
  },
  "data_purged": false,
  "decided_at": null,
  "decided_by": "",
  "decision_note": "",
  "disputed": false,
  "entry_date": "2026-12-09",
  "entry_wish": null,
  "events": [],
  "fee_proof": null,
  "first_name": "Otto",
  "guardians": [],
  "id": 128,
  "kind": "person",
  "last_name": "Neuling",
  "mandate": null,
  "matches": {
   "persons": []
  },
  "may_approve": true,
  "may_decide": true,
  "member_type": "aktiv",
  "member_type_id": 265,
  "membership_id": null,
  "minor": false,
  "missing": [
   "Vorstand",
   "Kassierer",
   "noch 1 Zustimmung(en)"
  ],
  "name": "Otto Neuling",
  "number": "A2026-00128",
  "own_decision": null,
  "portal_available": true,
  "rule": {
   "auto_admit": false,
   "min_count": 1,
   "mode": "rule",
   "multi_role": false,
   "pool": [
    5561
   ],
   "roles": [
    5561,
    5562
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
   "Name: Otto Neuling",
   "Geburtsdatum: 19.08.2009",
   "Anschrift: Mühlenweg 12, 12345 Musterstadt",
   "E-Mail: otto.neuling@sv-musterstadt.test",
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
     "id": 130,
     "label": "Lieblingsdisziplin"
    },
    {
     "id": 129,
     "label": "Uniformgröße"
    }
   ],
   "member_types": [
    {
     "id": 265,
     "name": "aktiv"
    },
    {
     "id": 266,
     "name": "passiv"
    },
    {
     "id": 267,
     "name": "Ehrenmitglied"
    },
    {
     "id": 268,
     "name": "Jungschütze"
    }
   ],
   "roles": [
    {
     "id": 5561,
     "name": "Vorstand"
    },
    {
     "id": 5562,
     "name": "Kassierer"
    },
    {
     "id": 5563,
     "name": "Schriftführer"
    },
    {
     "id": 5564,
     "name": "Präsident"
    },
    {
     "id": 5565,
     "name": "Vizepräsident"
    },
    {
     "id": 5566,
     "name": "Oberst"
    },
    {
     "id": 5567,
     "name": "Geschäftsführer"
    },
    {
     "id": 5568,
     "name": "Schatzmeister"
    }
   ],
   "units": [
    {
     "id": 1492,
     "name": "Batterie Donnerhall"
    },
    {
     "id": 1479,
     "name": "Grenadierkorps"
    },
    {
     "id": 1480,
     "name": "Grenadierzug Eichenlaub"
    },
    {
     "id": 1484,
     "name": "Jägerzug Grünröcke"
    },
    {
     "id": 1495,
     "name": "Reiterzug Steigbügel"
    },
    {
     "id": 1489,
     "name": "Zug Fröhliche Runde"
    },
    {
     "id": 1498,
     "name": "Zug Ins Schwarze"
    },
    {
     "id": 1493,
     "name": "Batterie Pulverdampf"
    },
    {
     "id": 1481,
     "name": "Grenadierzug Treue Kameraden"
    },
    {
     "id": 1483,
     "name": "Jägerkorps"
    },
    {
     "id": 1485,
     "name": "Jägerzug Waldeslust"
    },
    {
     "id": 1496,
     "name": "Reiterzug Hufeisen"
    },
    {
     "id": 1490,
     "name": "Zug Gut Schuss"
    },
    {
     "id": 1499,
     "name": "Zug Zehner"
    },
    {
     "id": 1482,
     "name": "Grenadierzug Frohsinn"
    },
    {
     "id": 1486,
     "name": "Jägerzug Hörnerklang"
    },
    {
     "id": 1488,
     "name": "Schützenlust"
    },
    {
     "id": 1491,
     "name": "Artilleriekorps"
    },
    {
     "id": 1487,
     "name": "Jägerzug Edelweiß"
    },
    {
     "id": 1494,
     "name": "Reiterkorps"
    },
    {
     "id": 1497,
     "name": "Scheibenschützen"
    },
    {
     "id": 1500,
     "name": "Tambourkorps Musterstadt"
    },
    {
     "id": 1501,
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
   130
  ],
  "enabled": true,
  "entry_date": "decision",
  "fields": {
   "birth_date": "optional",
   "entry_wish": "optional",
   "family": "off",
   "gender": "off",
   "note": "off",
   "phone": "optional",
   "unit": "off"
  },
  "form_url": "http://localhost:5173/mitglied-werden/FQ8vkpxZLHjLmG8Wc3Ss5AEe",
  "min_age": 6,
  "minors": true,
  "notify_roles": [
   5561
  ],
  "public_key": "FQ8vkpxZLHjLmG8Wc3Ss5AEe",
  "purge_months": 6,
  "rule": {
   "auto_admit": false,
   "min_count": 1,
   "mode": "rule",
   "multi_role": false,
   "pool": [
    5561
   ],
   "roles": [
    5561,
    5562
   ],
   "unit": false
  },
  "rule_text": "Zustimmung von: Vorstand, Kassierer; mindestens 1 Personen aus Vorstand.",
  "sepa": "offer",
  "sepa_available": true,
  "signature": "none",
  "statute_docs": {
   "statute": {
    "url": "http://testserver/api/public/statutes/w2TShyWZfRhnm0cHLo9nuVGJ/",
    "version": "2022-02-18"
   }
  },
  "texts": {},
  "types": [
   {
    "id": 265,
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
   "valid_until": "2026-12-09T21:45:34.996048Z"
  }
 ]
]

export const liste: (ApplicationList)[] = [
 {
  "counts": {
   "open": 4,
   "query": 0,
   "unsigned": 0
  },
  "enabled": true,
  "may_approve": true,
  "results": [
   {
    "approvals_met": false,
    "birth_date": "2003-07-08",
    "created_at": "2026-12-09T09:45:35.340043Z",
    "disputed": false,
    "first_name": "Anke",
    "id": 130,
    "kind": "person",
    "last_name": "Annahmer",
    "member_type": "aktiv",
    "member_type_id": 265,
    "membership_id": null,
    "minor": false,
    "missing": [
     "Kassierer"
    ],
    "name": "Anke Annahmer",
    "number": "A2026-00130",
    "source": "web",
    "status": "open",
    "status_label": "eingegangen",
    "unit": "",
    "unit_id": null
   },
   {
    "approvals_met": false,
    "birth_date": "1990-05-01",
    "created_at": "2026-12-09T09:45:35.057973Z",
    "disputed": false,
    "first_name": "Max",
    "id": 129,
    "kind": "person",
    "last_name": "Antragsteller",
    "member_type": "aktiv",
    "member_type_id": 265,
    "membership_id": null,
    "minor": false,
    "missing": [
     "Vorstand",
     "Kassierer",
     "noch 1 Zustimmung(en)"
    ],
    "name": "Max Antragsteller",
    "number": "A2026-00129",
    "source": "web",
    "status": "open",
    "status_label": "eingegangen",
    "unit": "",
    "unit_id": null
   },
   {
    "approvals_met": false,
    "birth_date": "2009-08-19",
    "created_at": "2026-12-09T09:45:24.117694Z",
    "disputed": false,
    "first_name": "Otto",
    "id": 128,
    "kind": "person",
    "last_name": "Neuling",
    "member_type": "aktiv",
    "member_type_id": 265,
    "membership_id": null,
    "minor": false,
    "missing": [
     "Vorstand",
     "Kassierer",
     "noch 1 Zustimmung(en)"
    ],
    "name": "Otto Neuling",
    "number": "A2026-00128",
    "source": "web",
    "status": "open",
    "status_label": "eingegangen",
    "unit": "",
    "unit_id": null
   },
   {
    "approvals_met": false,
    "birth_date": "1991-04-02",
    "created_at": "2026-12-09T09:45:24.115393Z",
    "disputed": false,
    "first_name": "Erika",
    "id": 127,
    "kind": "person",
    "last_name": "Antragsfeld",
    "member_type": "aktiv",
    "member_type_id": 265,
    "membership_id": null,
    "minor": false,
    "missing": [
     "Vorstand",
     "Kassierer",
     "noch 1 Zustimmung(en)"
    ],
    "name": "Erika Antragsfeld",
    "number": "A2026-00127",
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
    5561
   ],
   "roles": [
    5561,
    5562
   ],
   "unit": false
  },
  "rule_text": "Zustimmung von: Vorstand, Kassierer; mindestens 1 Personen aus Vorstand."
 }
]
