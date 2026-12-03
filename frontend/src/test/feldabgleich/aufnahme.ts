// Erzeugt von scripts/feldabgleich.mjs aus backend/config/feldabgleich, nicht von Hand ändern.
// Echte Antworten des Servers (Demoverein, erfundene Daten). Meldet die Typprüfung
// hier einen Fehler, passen Server und Typ nicht zusammen: den Typ in
// src/api/admission.ts anpassen (oder den Server).
import type { ApplicationDetail, ApplicationList, FormSettings, KioskLinkRow } from '../../api/admission.ts'

export const antrag: (ApplicationDetail)[] = [
 {
  "approvals": [
   {
    "created_at": "2026-12-03T14:51:06.769511Z",
    "decision": "approve",
    "for_unit": false,
    "id": 1,
    "note": "passt",
    "roles": "Vorstand",
    "user_name": "Vera Vorstand"
   }
  ],
  "approvals_met": false,
  "birth_date": "2003-07-08",
  "confirmed_at": "2026-12-03T14:51:06.636691Z",
  "consents": [
   {
    "at": "2026-12-03T14:51:06.613636+00:00",
    "given": true,
    "key": "statute",
    "label": "Ich habe die Satzung gelesen und erkenne sie an.",
    "required": true,
    "text": "",
    "version": "2022-02-18"
   },
   {
    "at": "2026-12-03T14:51:06.613636+00:00",
    "given": true,
    "key": "privacy",
    "label": "Ich habe die Datenschutzhinweise gelesen.",
    "required": true,
    "text": "Schützenverein Musterstadt 1823 e.V. verarbeitet deine Angaben, um über deinen Mitgliedsantrag zu entscheiden und die Mitgliedschaft zu führen (Art. 6 Abs. 1 lit. b DSGVO). Die Daten liegen verschlüsselt in HUBIplan und sind nur für die zuständigen Personen im Verein sichtbar. Ohne Bestätigung deiner E-Mail-Adresse wird der Antrag nach 48 Stunden gelöscht, ein abgelehnter oder zurückgezogener Antrag nach der vom Verein festgelegten Frist.",
    "version": ""
   },
   {
    "at": "2026-12-03T14:51:06.613636+00:00",
    "given": true,
    "key": "mandate",
    "label": "Ich erteile das SEPA-Mandat.",
    "required": true,
    "text": "Ich ermächtige Schützenverein Musterstadt 1823 e.V., Zahlungen von meinem Konto mittels Lastschrift einzuziehen. Zugleich weise ich mein Kreditinstitut an, die von Schützenverein Musterstadt 1823 e.V. auf mein Konto gezogenen Lastschriften einzulösen. Hinweis: Ich kann innerhalb von acht Wochen, beginnend mit dem Belastungsdatum, die Erstattung des belasteten Betrages verlangen. Es gelten dabei die mit meinem Kreditinstitut vereinbarten Bedingungen. Gläubiger-Identifikationsnummer: DE98ZZZ09999999999 · Mandatsreferenz: wird bei der Aufnahme vergeben",
    "version": ""
   }
  ],
  "created_at": "2026-12-03T14:51:06.623027Z",
  "data": {
   "address_extra": "",
   "birth_date": "2003-07-08",
   "city": "Musterstadt",
   "country": "Deutschland",
   "discount": 434,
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
  "entry_date": "2026-12-03",
  "entry_wish": "2027-01-02",
  "events": [
   {
    "created_at": "2026-12-03T14:51:06.624023Z",
    "kind": "submitted",
    "note": "",
    "user": ""
   },
   {
    "created_at": "2026-12-03T14:51:06.637525Z",
    "kind": "confirmed",
    "note": "",
    "user": ""
   },
   {
    "created_at": "2026-12-03T14:51:06.770547Z",
    "kind": "approved",
    "note": "passt",
    "user": "Vera Vorstand"
   }
  ],
  "fee_proof": {
   "files": [
    {
     "id": 5,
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
  "id": 12,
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
     "member_id": 109525,
     "name": "Anke Annahmer",
     "person_id": 109529
    }
   ]
  },
  "may_approve": true,
  "may_decide": true,
  "member_type": "aktiv",
  "member_type_id": 1938,
  "membership_id": null,
  "minor": false,
  "missing": [
   "Kassierer"
  ],
  "name": "Anke Annahmer",
  "number": "A2026-00012",
  "own_decision": "approve",
  "portal_available": true,
  "rule": {
   "auto_admit": false,
   "min_count": 1,
   "mode": "rule",
   "multi_role": false,
   "pool": [
    40182
   ],
   "roles": [
    40182,
    40183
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
   "Gewünschter Eintritt: 02.01.2027",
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
  "confirmed_at": "2026-12-03T14:51:06.464689Z",
  "consents": [
   {
    "at": "2026-12-03T14:51:06.436726+00:00",
    "given": true,
    "key": "statute",
    "label": "Ich habe die Satzung gelesen und erkenne sie an.",
    "required": true,
    "text": "",
    "version": "2022-02-18"
   },
   {
    "at": "2026-12-03T14:51:06.436726+00:00",
    "given": true,
    "key": "privacy",
    "label": "Ich habe die Datenschutzhinweise gelesen.",
    "required": true,
    "text": "Schützenverein Musterstadt 1823 e.V. verarbeitet deine Angaben, um über deinen Mitgliedsantrag zu entscheiden und die Mitgliedschaft zu führen (Art. 6 Abs. 1 lit. b DSGVO). Die Daten liegen verschlüsselt in HUBIplan und sind nur für die zuständigen Personen im Verein sichtbar. Ohne Bestätigung deiner E-Mail-Adresse wird der Antrag nach 48 Stunden gelöscht, ein abgelehnter oder zurückgezogener Antrag nach der vom Verein festgelegten Frist.",
    "version": ""
   }
  ],
  "created_at": "2026-12-03T14:51:06.445161Z",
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
  "entry_date": "2026-12-03",
  "entry_wish": null,
  "events": [
   {
    "created_at": "2026-12-03T14:51:06.446117Z",
    "kind": "submitted",
    "note": "",
    "user": ""
   },
   {
    "created_at": "2026-12-03T14:51:06.465941Z",
    "kind": "confirmed",
    "note": "",
    "user": ""
   }
  ],
  "fee_proof": null,
  "first_name": "Max",
  "guardians": [],
  "id": 11,
  "kind": "person",
  "last_name": "Antragsteller",
  "mandate": null,
  "matches": {
   "persons": []
  },
  "may_approve": true,
  "may_decide": true,
  "member_type": "aktiv",
  "member_type_id": 1938,
  "membership_id": null,
  "minor": false,
  "missing": [
   "Vorstand",
   "Kassierer",
   "noch 1 Zustimmung(en)"
  ],
  "name": "Max Antragsteller",
  "number": "A2026-00011",
  "own_decision": null,
  "portal_available": true,
  "rule": {
   "auto_admit": false,
   "min_count": 1,
   "mode": "rule",
   "multi_role": false,
   "pool": [
    40182
   ],
   "roles": [
    40182,
    40183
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
     "id": 951,
     "label": "Lieblingsdisziplin"
    },
    {
     "id": 950,
     "label": "Uniformgröße"
    }
   ],
   "member_types": [
    {
     "id": 1938,
     "name": "aktiv"
    },
    {
     "id": 1939,
     "name": "passiv"
    },
    {
     "id": 1940,
     "name": "Ehrenmitglied"
    },
    {
     "id": 1941,
     "name": "Jungschütze"
    }
   ],
   "roles": [
    {
     "id": 40182,
     "name": "Vorstand"
    },
    {
     "id": 40183,
     "name": "Kassierer"
    },
    {
     "id": 40184,
     "name": "Schriftführer"
    },
    {
     "id": 40185,
     "name": "Präsident"
    },
    {
     "id": 40186,
     "name": "Vizepräsident"
    },
    {
     "id": 40187,
     "name": "Oberst"
    },
    {
     "id": 40188,
     "name": "Geschäftsführer"
    },
    {
     "id": 40189,
     "name": "Schatzmeister"
    }
   ],
   "units": [
    {
     "id": 11637,
     "name": "Batterie Donnerhall"
    },
    {
     "id": 11624,
     "name": "Grenadierkorps"
    },
    {
     "id": 11625,
     "name": "Grenadierzug Eichenlaub"
    },
    {
     "id": 11629,
     "name": "Jägerzug Grünröcke"
    },
    {
     "id": 11640,
     "name": "Reiterzug Steigbügel"
    },
    {
     "id": 11634,
     "name": "Zug Fröhliche Runde"
    },
    {
     "id": 11643,
     "name": "Zug Ins Schwarze"
    },
    {
     "id": 11638,
     "name": "Batterie Pulverdampf"
    },
    {
     "id": 11626,
     "name": "Grenadierzug Treue Kameraden"
    },
    {
     "id": 11628,
     "name": "Jägerkorps"
    },
    {
     "id": 11630,
     "name": "Jägerzug Waldeslust"
    },
    {
     "id": 11641,
     "name": "Reiterzug Hufeisen"
    },
    {
     "id": 11635,
     "name": "Zug Gut Schuss"
    },
    {
     "id": 11644,
     "name": "Zug Zehner"
    },
    {
     "id": 11627,
     "name": "Grenadierzug Frohsinn"
    },
    {
     "id": 11631,
     "name": "Jägerzug Hörnerklang"
    },
    {
     "id": 11633,
     "name": "Schützenlust"
    },
    {
     "id": 11636,
     "name": "Artilleriekorps"
    },
    {
     "id": 11632,
     "name": "Jägerzug Edelweiß"
    },
    {
     "id": 11639,
     "name": "Reiterkorps"
    },
    {
     "id": 11642,
     "name": "Scheibenschützen"
    },
    {
     "id": 11645,
     "name": "Tambourkorps Musterstadt"
    },
    {
     "id": 11646,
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
   951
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
  "form_url": "http://localhost:5173/mitglied-werden/AVHhJ56KmkPFEuTZhU7O9Tnz",
  "min_age": 6,
  "minors": true,
  "notify_roles": [
   40182
  ],
  "public_key": "AVHhJ56KmkPFEuTZhU7O9Tnz",
  "purge_months": 6,
  "rule": {
   "auto_admit": false,
   "min_count": 1,
   "mode": "rule",
   "multi_role": false,
   "pool": [
    40182
   ],
   "roles": [
    40182,
    40183
   ],
   "unit": false
  },
  "rule_text": "Zustimmung von: Vorstand, Kassierer; mindestens 1 Personen aus Vorstand.",
  "sepa": "offer",
  "sepa_available": true,
  "signature": "none",
  "statute_docs": {
   "statute": {
    "url": "http://testserver/api/public/statutes/GKvMR6cTjva_SGVg09LrvARv/",
    "version": "2022-02-18"
   }
  },
  "texts": {},
  "types": [
   {
    "id": 1938,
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
   "id": 9,
   "label": "Stand am Schützenfest",
   "valid_until": "2026-12-04T02:51:06.398749Z"
  }
 ]
]

export const liste: (ApplicationList)[] = [
 {
  "counts": {
   "open": 2,
   "query": 0,
   "unsigned": 0
  },
  "enabled": true,
  "may_approve": true,
  "results": [
   {
    "approvals_met": false,
    "birth_date": "2003-07-08",
    "created_at": "2026-12-03T14:51:06.623027Z",
    "disputed": false,
    "first_name": "Anke",
    "id": 12,
    "kind": "person",
    "last_name": "Annahmer",
    "member_type": "aktiv",
    "member_type_id": 1938,
    "membership_id": null,
    "minor": false,
    "missing": [
     "Kassierer"
    ],
    "name": "Anke Annahmer",
    "number": "A2026-00012",
    "source": "web",
    "status": "open",
    "status_label": "eingegangen",
    "unit": "",
    "unit_id": null
   },
   {
    "approvals_met": false,
    "birth_date": "1990-05-01",
    "created_at": "2026-12-03T14:51:06.445161Z",
    "disputed": false,
    "first_name": "Max",
    "id": 11,
    "kind": "person",
    "last_name": "Antragsteller",
    "member_type": "aktiv",
    "member_type_id": 1938,
    "membership_id": null,
    "minor": false,
    "missing": [
     "Vorstand",
     "Kassierer",
     "noch 1 Zustimmung(en)"
    ],
    "name": "Max Antragsteller",
    "number": "A2026-00011",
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
    40182
   ],
   "roles": [
    40182,
    40183
   ],
   "unit": false
  },
  "rule_text": "Zustimmung von: Vorstand, Kassierer; mindestens 1 Personen aus Vorstand."
 }
]
