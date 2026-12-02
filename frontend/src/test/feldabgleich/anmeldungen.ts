// Erzeugt von scripts/feldabgleich.mjs aus backend/config/feldabgleich, nicht von Hand ändern.
// Echte Antworten des Servers (Demoverein, erfundene Daten). Meldet die Typprüfung
// hier einen Fehler, passen Server und Typ nicht zusammen: den Typ in
// src/api/registrations.ts anpassen (oder den Server).
import type { BoardRegistrations, CheckInList, MaterialBoard, MemberRegistrations, ScanLinks } from '../../api/registrations.ts'

export const einchecken: (CheckInList)[] = [
 {
  "can_cash": true,
  "can_edit": true,
  "checked_in": 0,
  "count": 1,
  "event_id": 8034,
  "participants": [
   {
    "bookings": [],
    "checked_in_at": null,
    "checked_in_via": "",
    "contact": "Mia Erdachtberg",
    "id": 6,
    "invoice_id": 550,
    "invoice_number": "R2026-0002",
    "minor": false,
    "name": "Mia Erdachtberg",
    "number": "A2026-0001",
    "outstanding": "25.00",
    "paid_state": "open",
    "price_name": "Erwachsene – Frühbucher",
    "registration_id": 6
   }
  ],
  "title": "Vereinsausflug"
 }
]

export const material: (MaterialBoard)[] = [
 {
  "can_edit": true,
  "counts": {},
  "labels": {
   "default_fields": [
    "event",
    "name",
    "club"
   ],
   "fields": [
    "event",
    "name",
    "club",
    "price",
    "addons",
    "number",
    "qr"
   ],
   "formats": [
    "badge",
    "label24",
    "label8"
   ],
   "questions": [
    {
     "id": 4,
     "text": "Tischwunsch"
    },
    {
     "id": 5,
     "text": "Essen"
    }
   ]
  },
  "materials": [],
  "rows": [
   {
    "id": 6,
    "items": {},
    "name": "Mia Erdachtberg",
    "number": "A2026-0001",
    "price_name": "Erwachsene – Frühbucher"
   }
  ]
 }
]

export const mitglied: (MemberRegistrations)[] = [
 {
  "can_cancel": true,
  "event_id": 8034,
  "mine": [
   {
    "answers": {},
    "bookings": [],
    "can_cancel": true,
    "can_substitute": true,
    "cancel_fee": "0.00",
    "cancelled_at": null,
    "created_at": "2026-12-02T09:04:20.051866Z",
    "fee_invoice": null,
    "free_cancel_until": null,
    "has_tickets": true,
    "id": 6,
    "invoice": {
     "due_date": "2026-12-16",
     "id": 550,
     "number": "R2026-0002",
     "paid": "0.00",
     "status": "open",
     "total": "25.00"
    },
    "moved_up_at": null,
    "name": "Mia Erdachtberg",
    "number": "A2026-0001",
    "paid_state": "open",
    "participants": [
     {
      "amount": "25.00",
      "answers": {},
      "bookings": [],
      "guardians": [],
      "id": 6,
      "membership_id": 89443,
      "name": "Mia Erdachtberg",
      "price_id": 17,
      "price_name": "Erwachsene – Frühbucher",
      "status": "active"
     }
    ],
    "status": "registered",
    "total": "25.00",
    "waitlist_position": null
   }
  ],
  "offer": {
   "addons": [
    {
     "choices": [
      {
       "amount": "12.00",
       "capacity": 20,
       "free": 20,
       "id": 4,
       "is_active": true,
       "name": "Busfahrt",
       "name_en": "",
       "vat_rate": "7.00"
      }
     ],
     "id": 4,
     "is_active": true,
     "kind": "other",
     "name": "Busfahrt",
     "name_en": "",
     "per": "person",
     "required": false
    }
   ],
   "cancel_fee_fixed": "5.00",
   "cancel_rules": [
    {
     "days": 10,
     "percent": 50
    }
   ],
   "capacity": 50,
   "category": 4368,
   "catering": false,
   "closes_at": "2027-01-01T09:04:19.659574Z",
   "club_registration": false,
   "due_days": 14,
   "expire_unpaid_days": 14,
   "free": 49,
   "guests_allowed": true,
   "health_allowed": false,
   "id": 9,
   "is_open": true,
   "max_persons": 6,
   "minors": false,
   "opens_at": "2026-12-01T09:04:19.659562Z",
   "prices": [
    {
     "age_from": 15,
     "age_to": null,
     "applies": "all",
     "capacity": 40,
     "current": {
      "amount": "25.00",
      "id": 23,
      "name": "Frühbucher",
      "remaining": null,
      "until_date": "2026-12-12"
     },
     "free": 39,
     "id": 17,
     "is_active": true,
     "name": "Erwachsene",
     "name_en": "",
     "next": {
      "amount": "27.00",
      "name": "Kontingent",
      "until_date": null
     },
     "vat_rate": null
    },
    {
     "age_from": null,
     "age_to": 14,
     "applies": "all",
     "capacity": null,
     "current": {
      "amount": "0.00",
      "id": 26,
      "name": "",
      "remaining": null,
      "until_date": null
     },
     "free": null,
     "id": 18,
     "is_active": true,
     "name": "Kinder bis 14",
     "name_en": "",
     "next": null,
     "vat_rate": null
    },
    {
     "age_from": null,
     "age_to": null,
     "applies": "guests",
     "capacity": null,
     "current": {
      "amount": "35.00",
      "id": 27,
      "name": "",
      "remaining": null,
      "until_date": null
     },
     "free": null,
     "id": 19,
     "is_active": true,
     "name": "Gäste",
     "name_en": "",
     "next": null,
     "vat_rate": "19.00"
    }
   ],
   "public": false,
   "public_url": null,
   "questions": [
    {
     "choices": [],
     "id": 4,
     "is_active": true,
     "kind": "text",
     "per": "registration",
     "required": false,
     "text": "Tischwunsch",
     "text_en": ""
    },
    {
     "choices": [
      "Fleisch",
      "Vegetarisch"
     ],
     "id": 5,
     "is_active": true,
     "kind": "choice",
     "per": "registration",
     "required": false,
     "text": "Essen",
     "text_en": ""
    }
   ],
   "state": "open",
   "state_text": "Anmeldung möglich bis 01.01.2027 09:04.",
   "substitute_allowed": true,
   "taken": 1,
   "terms": "",
   "waiting": 0,
   "waitlist": false
  },
  "persons": [
   {
    "has_birth_date": true,
    "membership_id": 89443,
    "minor": false,
    "name": "Mia Erdachtberg",
    "registered": true,
    "self": true
   }
  ]
 }
]

export const scanlinks: (ScanLinks)[] = [
 {
  "addons": [
   {
    "id": 4,
    "name": "Busfahrt"
   }
  ],
  "cash_accounts": [
   {
    "id": 1098,
    "name": "Barkasse"
   }
  ],
  "default_expires_at": "2027-01-12T23:59:00+01:00",
  "links": [
   {
    "active": true,
    "addon_id": null,
    "allow_search": false,
    "cash": false,
    "cashier": "",
    "created_at": "2026-12-02T09:04:19.850898Z",
    "expires_at": "2027-01-12T22:59:00Z",
    "id": 6,
    "kind": "entry",
    "label": "Eingang Nord",
    "last_used_at": null,
    "material_id": null,
    "material_return": false,
    "revoked": false,
    "scans": 0,
    "station": "Einlass",
    "url": "http://localhost:5173/kartenscan/40Jhk7wHflQQlsNizBJyMS2Bh8dnUk1q"
   }
  ],
  "materials": []
 }
]

export const vorstand: (BoardRegistrations)[] = [
 {
  "can_edit": true,
  "can_set_prices": true,
  "club_registration_possible": false,
  "event_id": 8034,
  "offer": {
   "addons": [
    {
     "choices": [
      {
       "amount": "12.00",
       "capacity": 20,
       "free": 20,
       "id": 4,
       "is_active": true,
       "name": "Busfahrt",
       "name_en": "",
       "taken": 0,
       "vat_rate": "7.00"
      }
     ],
     "id": 4,
     "is_active": true,
     "kind": "other",
     "name": "Busfahrt",
     "name_en": "",
     "per": "person",
     "required": false
    }
   ],
   "cancel_fee_fixed": "5.00",
   "cancel_rules": [
    {
     "days": 10,
     "percent": 50
    }
   ],
   "capacity": 50,
   "category": 4368,
   "catering": false,
   "closes_at": "2027-01-01T09:04:19.659574Z",
   "club_registration": false,
   "due_days": 14,
   "expire_unpaid_days": 14,
   "free": 49,
   "guests_allowed": true,
   "health_allowed": false,
   "id": 9,
   "is_open": true,
   "max_persons": 6,
   "minors": false,
   "opens_at": "2026-12-01T09:04:19.659562Z",
   "prices": [
    {
     "age_from": 15,
     "age_to": null,
     "applies": "all",
     "capacity": 40,
     "current": {
      "amount": "25.00",
      "id": 23,
      "name": "Frühbucher",
      "remaining": null,
      "until_date": "2026-12-12"
     },
     "free": 39,
     "id": 17,
     "is_active": true,
     "name": "Erwachsene",
     "name_en": "",
     "next": {
      "amount": "27.00",
      "name": "Kontingent",
      "until_date": null
     },
     "steps": [
      {
       "amount": "25.00",
       "id": 23,
       "name": "Frühbucher",
       "taken": 1,
       "until_count": null,
       "until_date": "2026-12-12"
      },
      {
       "amount": "27.00",
       "id": 24,
       "name": "Kontingent",
       "taken": 0,
       "until_count": 30,
       "until_date": null
      },
      {
       "amount": "29.00",
       "id": 25,
       "name": "Normal",
       "taken": 0,
       "until_count": null,
       "until_date": null
      }
     ],
     "taken": 1,
     "vat_rate": null
    },
    {
     "age_from": null,
     "age_to": 14,
     "applies": "all",
     "capacity": null,
     "current": {
      "amount": "0.00",
      "id": 26,
      "name": "",
      "remaining": null,
      "until_date": null
     },
     "free": null,
     "id": 18,
     "is_active": true,
     "name": "Kinder bis 14",
     "name_en": "",
     "next": null,
     "steps": [
      {
       "amount": "0.00",
       "id": 26,
       "name": "",
       "taken": 0,
       "until_count": null,
       "until_date": null
      }
     ],
     "taken": 0,
     "vat_rate": null
    },
    {
     "age_from": null,
     "age_to": null,
     "applies": "guests",
     "capacity": null,
     "current": {
      "amount": "35.00",
      "id": 27,
      "name": "",
      "remaining": null,
      "until_date": null
     },
     "free": null,
     "id": 19,
     "is_active": true,
     "name": "Gäste",
     "name_en": "",
     "next": null,
     "steps": [
      {
       "amount": "35.00",
       "id": 27,
       "name": "",
       "taken": 0,
       "until_count": null,
       "until_date": null
      }
     ],
     "taken": 0,
     "vat_rate": "19.00"
    }
   ],
   "public": false,
   "public_url": null,
   "questions": [
    {
     "choices": [],
     "id": 4,
     "is_active": true,
     "kind": "text",
     "per": "registration",
     "required": false,
     "text": "Tischwunsch",
     "text_en": ""
    },
    {
     "choices": [
      "Fleisch",
      "Vegetarisch"
     ],
     "id": 5,
     "is_active": true,
     "kind": "choice",
     "per": "registration",
     "required": false,
     "text": "Essen",
     "text_en": ""
    }
   ],
   "state": "open",
   "state_text": "Anmeldung möglich bis 01.01.2027 09:04.",
   "substitute_allowed": true,
   "taken": 1,
   "terms": "",
   "waiting": 0,
   "waitlist": false
  },
  "qualification_kinds": [],
  "registrations": [
   {
    "address": "Mühlenweg 50\n12345 Musterstadt",
    "answers": {},
    "bookings": [],
    "cancel_fee": "0.00",
    "cancel_reason": "",
    "cancelled_at": null,
    "club_id": null,
    "confirmation_sent_at": null,
    "created_at": "2026-12-02T09:04:20.051866Z",
    "email": "mia.erdachtberg2031@sv-musterstadt.test",
    "fee_invoice": null,
    "free_cancel_until": null,
    "has_tickets": true,
    "health_consent_at": null,
    "id": 6,
    "invoice": {
     "due_date": "2026-12-16",
     "id": 550,
     "number": "R2026-0002",
     "paid": "0.00",
     "status": "open",
     "total": "25.00"
    },
    "membership_id": 89443,
    "moved_up_at": null,
    "name": "Mia Erdachtberg",
    "note": "",
    "number": "A2026-0001",
    "paid_state": "open",
    "participants": [
     {
      "amount": "25.00",
      "answers": {},
      "bookings": [],
      "checked_in_at": null,
      "guardians": [],
      "health": "",
      "id": 6,
      "membership_id": 89443,
      "name": "Mia Erdachtberg",
      "price_id": 17,
      "price_name": "Erwachsene – Frühbucher",
      "status": "active"
     }
    ],
    "payment_confirmed_at": null,
    "phone": "0123 456789",
    "source": "member",
    "source_label": "Mitgliederbereich",
    "status": "registered",
    "total": "25.00",
    "waitlist_position": null
   }
  ],
  "setup_version": 1,
  "summary": {
   "fees": "0.00",
   "open": "25.00",
   "paid": "0.00",
   "persons": 1,
   "refund": "0.00",
   "registrations": 1,
   "total": "25.00",
   "waiting": 0
  }
 }
]
