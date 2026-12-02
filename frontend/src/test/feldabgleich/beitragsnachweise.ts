// Erzeugt von scripts/feldabgleich.mjs aus backend/config/feldabgleich, nicht von Hand ändern.
// Echte Antworten des Servers (Demoverein, erfundene Daten). Meldet die Typprüfung
// hier einen Fehler, passen Server und Typ nicht zusammen: den Typ in
// src/api/feeProofs.ts anpassen (oder den Server).
import type { Assignment, FeeProof, MemberProofs, Overview, ProofDiscount, ProofSettings, StaleList } from '../../api/feeProofs.ts'

export const akte: (MemberProofs)[] = [
 {
  "proofs": [
   {
    "auto_accepted": false,
    "channel": "portal",
    "content_type": "application/pdf",
    "discount": 295,
    "discount_name": "Studierende",
    "file_deleted": false,
    "file_name": "bescheinigung.pdf",
    "has_file": true,
    "id": 295,
    "kind": "",
    "late": false,
    "member_note": "",
    "membership": 87445,
    "note": "",
    "outside_deadline": false,
    "precheck": {
     "kind_hint": "study",
     "level": "red",
     "reasons": [
      "name_missing",
      "birth_missing",
      "keyword_ok",
      "valid_missing"
     ]
    },
    "received_on": "2026-12-02",
    "reviewed_at": null,
    "status": "received",
    "valid_until": null,
    "year": 2026,
    "year_label": "2026"
   }
  ],
  "states": [
   {
    "applies": false,
    "discount": 295,
    "discount_name": "Studierende",
    "due": "2026-02-28",
    "final": "2026-02-28",
    "kinds": [
     "Immatrikulationsbescheinigung",
     "Bestätigung der Annahme als Doktorand/in",
     "Vergleichbarer Nachweis"
    ],
    "proof": {
     "auto_accepted": false,
     "channel": "portal",
     "content_type": "application/pdf",
     "discount": 295,
     "discount_name": "Studierende",
     "file_deleted": false,
     "file_name": "bescheinigung.pdf",
     "has_file": true,
     "id": 295,
     "kind": "",
     "late": false,
     "member_note": "",
     "membership": 87445,
     "note": "",
     "outside_deadline": false,
     "precheck": {
      "kind_hint": "study",
      "level": "red",
      "reasons": [
       "name_missing",
       "birth_missing",
       "keyword_ok",
       "valid_missing"
      ]
     },
     "received_on": "2026-12-02",
     "reviewed_at": null,
     "status": "received",
     "valid_until": null,
     "year": 2026,
     "year_label": "2026"
    },
    "state": "missing",
    "year": 2026,
    "year_label": "2026"
   },
   {
    "applies": true,
    "discount": 295,
    "discount_name": "Studierende",
    "due": "2027-02-28",
    "final": "2027-02-28",
    "kinds": [
     "Immatrikulationsbescheinigung",
     "Bestätigung der Annahme als Doktorand/in",
     "Vergleichbarer Nachweis"
    ],
    "proof": null,
    "state": "open",
    "year": 2027,
    "year_label": "2027"
   }
  ]
 }
]

export const eigene: (MemberProofs)[] = [
 {
  "proofs": [
   {
    "channel": "portal",
    "content_type": "application/pdf",
    "discount": 295,
    "discount_name": "Studierende",
    "file_name": "bescheinigung.pdf",
    "has_file": true,
    "id": 295,
    "kind": "",
    "late": false,
    "member_note": "",
    "note": "",
    "outside_deadline": false,
    "received_on": "2026-12-02",
    "reviewed_at": null,
    "status": "received",
    "valid_until": null,
    "year": 2026,
    "year_label": "2026"
   }
  ],
  "states": [
   {
    "applies": false,
    "discount": 295,
    "discount_name": "Studierende",
    "due": "2026-02-28",
    "final": "2026-02-28",
    "kinds": [
     "Immatrikulationsbescheinigung",
     "Bestätigung der Annahme als Doktorand/in",
     "Vergleichbarer Nachweis"
    ],
    "proof": {
     "channel": "portal",
     "content_type": "application/pdf",
     "discount": 295,
     "discount_name": "Studierende",
     "file_name": "bescheinigung.pdf",
     "has_file": true,
     "id": 295,
     "kind": "",
     "late": false,
     "member_note": "",
     "note": "",
     "outside_deadline": false,
     "received_on": "2026-12-02",
     "reviewed_at": null,
     "status": "received",
     "valid_until": null,
     "year": 2026,
     "year_label": "2026"
    },
    "state": "missing",
    "year": 2026,
    "year_label": "2026"
   },
   {
    "applies": true,
    "discount": 295,
    "discount_name": "Studierende",
    "due": "2027-02-28",
    "final": "2027-02-28",
    "kinds": [
     "Immatrikulationsbescheinigung",
     "Bestätigung der Annahme als Doktorand/in",
     "Vergleichbarer Nachweis"
    ],
    "proof": null,
    "state": "open",
    "year": 2027,
    "year_label": "2027"
   }
  ]
 }
]

export const einstellungen: (ProofSettings)[] = [
 {
  "auto_accept": false,
  "mail_replies": false
 }
]

export const ermaessigungen: (ProofDiscount[])[] = [
 [
  {
   "amount": null,
   "deadline_day": 28,
   "deadline_month": 2,
   "discount_percent": "50.00",
   "grace_days": null,
   "id": 295,
   "in_use": true,
   "is_archived": false,
   "kinds": [
    "Immatrikulationsbescheinigung",
    "Bestätigung der Annahme als Doktorand/in",
    "Vergleichbarer Nachweis"
   ],
   "late_join_days": 28,
   "member_type": null,
   "member_type_name": null,
   "name": "Studierende",
   "notify_after": true,
   "remind_before_days": 14,
   "remind_day": 15,
   "remind_month": 1,
   "sort_order": 1,
   "version": 1
  },
  {
   "amount": "12.00",
   "deadline_day": 28,
   "deadline_month": 2,
   "discount_percent": null,
   "grace_days": 14,
   "id": 296,
   "in_use": false,
   "is_archived": false,
   "kinds": [
    "Immatrikulationsbescheinigung",
    "Bestätigung der Annahme als Doktorand/in",
    "Vergleichbarer Nachweis"
   ],
   "late_join_days": 28,
   "member_type": 1500,
   "member_type_name": "aktiv",
   "name": "Auszubildende",
   "notify_after": true,
   "remind_before_days": 14,
   "remind_day": 15,
   "remind_month": 1,
   "sort_order": 2,
   "version": 1
  }
 ]
]

export const liste: (FeeProof[])[] = [
 [
  {
   "auto_accepted": false,
   "channel": "portal",
   "content_type": "application/pdf",
   "discount": 295,
   "discount_name": "Studierende",
   "file_deleted": false,
   "file_name": "bescheinigung.pdf",
   "first_name": "Mia",
   "has_file": true,
   "id": 295,
   "kind": "",
   "last_name": "Erdachtberg",
   "late": false,
   "member_note": "",
   "membership": 87445,
   "note": "",
   "outside_deadline": false,
   "precheck": {
    "kind_hint": "study",
    "level": "red",
    "reasons": [
     "name_missing",
     "birth_missing",
     "keyword_ok",
     "valid_missing"
    ]
   },
   "received_on": "2026-12-02",
   "reviewed_at": null,
   "status": "received",
   "valid_until": null,
   "year": 2026,
   "year_label": "2026"
  }
 ],
 [
  {
   "auto_accepted": false,
   "channel": "portal",
   "content_type": "application/pdf",
   "discount": 295,
   "discount_name": "Studierende",
   "file_deleted": false,
   "file_name": "bescheinigung.pdf",
   "first_name": "Mia",
   "has_file": true,
   "id": 295,
   "kind": "",
   "last_name": "Erdachtberg",
   "late": false,
   "member_note": "",
   "membership": 87445,
   "note": "",
   "outside_deadline": false,
   "precheck": {
    "kind_hint": "study",
    "level": "red",
    "reasons": [
     "name_missing",
     "birth_missing",
     "keyword_ok",
     "valid_missing"
    ]
   },
   "received_on": "2026-12-02",
   "reviewed_at": null,
   "status": "received",
   "valid_until": null,
   "year": 2026,
   "year_label": "2026"
  }
 ]
]

export const ueberblick: (Overview)[] = [
 {
  "counts": {
   "accepted": 0,
   "missing": 1,
   "open": 0,
   "pending": 0,
   "question": 0
  },
  "rows": [
   {
    "applies": false,
    "discount": 295,
    "discount_name": "Studierende",
    "due": "2026-02-28",
    "final": "2026-02-28",
    "first_name": "Mia",
    "kinds": [
     "Immatrikulationsbescheinigung",
     "Bestätigung der Annahme als Doktorand/in",
     "Vergleichbarer Nachweis"
    ],
    "last_name": "Erdachtberg",
    "membership": 87445,
    "proof": {
     "auto_accepted": false,
     "channel": "portal",
     "content_type": "application/pdf",
     "discount": 295,
     "discount_name": "Studierende",
     "file_deleted": false,
     "file_name": "bescheinigung.pdf",
     "has_file": true,
     "id": 295,
     "kind": "",
     "late": false,
     "member_note": "",
     "membership": 87445,
     "note": "",
     "outside_deadline": false,
     "precheck": {
      "kind_hint": "study",
      "level": "red",
      "reasons": [
       "name_missing",
       "birth_missing",
       "keyword_ok",
       "valid_missing"
      ]
     },
     "received_on": "2026-12-02",
     "reviewed_at": null,
     "status": "received",
     "valid_until": null,
     "year": 2026,
     "year_label": "2026"
    },
    "state": "missing",
    "year": 2026,
    "year_label": "2026"
   }
  ],
  "year": 2026,
  "year_label": "2026"
 }
]

export const veraltet: (StaleList)[] = [
 {
  "stale": [
   {
    "assignment": 295,
    "discount_name": "Studierende",
    "first_name": "Mia",
    "last_name": "Erdachtberg",
    "membership": 87445,
    "valid_from": "2015-01-01"
   }
  ]
 }
]

export const zuordnungen: (Assignment[])[] = [
 [
  {
   "discount": 295,
   "discount_name": "Studierende",
   "id": 295,
   "valid_from": "2015-01-01",
   "valid_until": null
  }
 ]
]
