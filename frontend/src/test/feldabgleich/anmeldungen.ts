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
  "count": 2,
  "event_id": 10127,
  "participants": [
   {
    "bookings": [],
    "checked_in_at": null,
    "checked_in_via": "",
    "contact": "Gustav Gast",
    "id": 22,
    "invoice_id": 732,
    "invoice_number": "R2026-0005",
    "minor": false,
    "name": "Gustav Gast",
    "number": "A2026-0004",
    "outstanding": "35.00",
    "paid_state": "open",
    "price_name": "Gäste",
    "registration_id": 22
   },
   {
    "bookings": [],
    "checked_in_at": null,
    "checked_in_via": "",
    "contact": "Mia Erdachtberg",
    "id": 20,
    "invoice_id": 730,
    "invoice_number": "R2026-0003",
    "minor": false,
    "name": "Mia Erdachtberg",
    "number": "A2026-0002",
    "outstanding": "25.00",
    "paid_state": "open",
    "price_name": "Erwachsene – Frühbucher",
    "registration_id": 20
   }
  ],
  "title": "Vereinsausflug"
 }
]

export const material: (MaterialBoard)[] = [
 {
  "can_edit": true,
  "counts": {
   "3": {
    "out": 1,
    "returned": 1
   }
  },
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
     "id": 14,
     "text": "Tischwunsch"
    },
    {
     "id": 15,
     "text": "Essen"
    }
   ]
  },
  "materials": [
   {
    "id": 3,
    "is_active": true,
    "name": "Warnweste",
    "returnable": true
   }
  ],
  "rows": [
   {
    "id": 22,
    "items": {
     "3": {
      "handed_out_at": "2026-12-03T14:57:22.774661Z",
      "returned_at": "2026-12-03T14:57:22.876116Z",
      "via": ""
     }
    },
    "name": "Gustav Gast",
    "number": "A2026-0004",
    "price_name": "Gäste"
   },
   {
    "id": 20,
    "items": {
     "3": null
    },
    "name": "Mia Erdachtberg",
    "number": "A2026-0002",
    "price_name": "Erwachsene – Frühbucher"
   }
  ]
 }
]

export const mitglied: (MemberRegistrations)[] = [
 {
  "can_cancel": true,
  "event_id": 10127,
  "mine": [
   {
    "answers": {},
    "bookings": [],
    "can_cancel": true,
    "can_substitute": true,
    "cancel_fee": "0.00",
    "cancelled_at": null,
    "created_at": "2026-12-03T14:57:21.661001Z",
    "fee_invoice": null,
    "free_cancel_until": null,
    "has_tickets": false,
    "id": 23,
    "invoice": null,
    "moved_up_at": null,
    "name": "Mia Erdachtberg",
    "number": "A2026-0005",
    "paid_state": "waiting",
    "participants": [
     {
      "amount": "35.00",
      "answers": {},
      "bookings": [],
      "guardians": [],
      "id": 23,
      "membership_id": null,
      "name": "Gina Gast",
      "price_id": 37,
      "price_name": "Gäste",
      "status": "active"
     }
    ],
    "status": "waiting",
    "total": "35.00",
    "waitlist_position": 1
   },
   {
    "answers": {},
    "bookings": [],
    "can_cancel": false,
    "can_substitute": false,
    "cancel_fee": "0.00",
    "cancelled_at": "2026-12-03T14:57:22.432923Z",
    "created_at": "2026-12-03T14:57:21.389492Z",
    "fee_invoice": null,
    "free_cancel_until": "2026-12-05T14:57:21.963776Z",
    "has_tickets": false,
    "id": 21,
    "invoice": {
     "due_date": "2026-12-17",
     "id": 731,
     "number": "R2026-0004",
     "paid": "0.00",
     "status": "cancelled",
     "total": "35.00"
    },
    "moved_up_at": "2026-12-03T14:57:21.963776Z",
    "name": "Mia Erdachtberg",
    "number": "A2026-0003",
    "paid_state": "cancelled",
    "participants": [
     {
      "amount": "35.00",
      "answers": {},
      "bookings": [],
      "guardians": [],
      "id": 21,
      "membership_id": null,
      "name": "Greta Gast",
      "price_id": 37,
      "price_name": "Gäste",
      "status": "cancelled"
     }
    ],
    "status": "cancelled",
    "total": "0.00",
    "waitlist_position": null
   },
   {
    "answers": {},
    "bookings": [],
    "can_cancel": true,
    "can_substitute": true,
    "cancel_fee": "0.00",
    "cancelled_at": null,
    "created_at": "2026-12-03T14:57:21.198777Z",
    "fee_invoice": null,
    "free_cancel_until": null,
    "has_tickets": true,
    "id": 20,
    "invoice": {
     "due_date": "2026-12-17",
     "id": 730,
     "number": "R2026-0003",
     "paid": "0.00",
     "status": "open",
     "total": "25.00"
    },
    "moved_up_at": null,
    "name": "Mia Erdachtberg",
    "number": "A2026-0002",
    "paid_state": "open",
    "participants": [
     {
      "amount": "25.00",
      "answers": {},
      "bookings": [],
      "guardians": [],
      "id": 20,
      "membership_id": 110338,
      "name": "Mia Erdachtberg",
      "price_id": 34,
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
       "id": 9,
       "is_active": true,
       "name": "Busfahrt",
       "name_en": "",
       "vat_rate": "7.00"
      }
     ],
     "id": 9,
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
   "capacity": 2,
   "category": 5507,
   "catering": false,
   "closes_at": "2027-01-02T14:57:20.163119Z",
   "club_registration": false,
   "due_days": 14,
   "expire_unpaid_days": 14,
   "free": 0,
   "guests_allowed": true,
   "health_allowed": false,
   "id": 14,
   "is_open": true,
   "max_persons": 6,
   "minors": false,
   "opens_at": "2026-12-02T14:57:20.163104Z",
   "prices": [
    {
     "age_from": 15,
     "age_to": null,
     "applies": "all",
     "capacity": 40,
     "current": {
      "amount": "25.00",
      "id": 54,
      "name": "Frühbucher",
      "remaining": null,
      "until_date": "2026-12-13"
     },
     "free": 39,
     "id": 34,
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
      "id": 57,
      "name": "",
      "remaining": null,
      "until_date": null
     },
     "free": null,
     "id": 35,
     "is_active": true,
     "name": "Kinder bis 14",
     "name_en": "",
     "next": null,
     "vat_rate": null
    },
    {
     "age_from": null,
     "age_to": null,
     "applies": "all",
     "capacity": null,
     "current": {
      "amount": "10.00",
      "id": 58,
      "name": "Kontingent",
      "remaining": 5,
      "until_date": null
     },
     "free": null,
     "id": 36,
     "is_active": true,
     "name": "Vereinsjugend",
     "name_en": "",
     "next": {
      "amount": "12.00",
      "name": "Spät",
      "until_date": "2026-12-23"
     },
     "vat_rate": null
    },
    {
     "age_from": null,
     "age_to": null,
     "applies": "guests",
     "capacity": null,
     "current": {
      "amount": "35.00",
      "id": 61,
      "name": "",
      "remaining": null,
      "until_date": null
     },
     "free": null,
     "id": 37,
     "is_active": true,
     "name": "Gäste",
     "name_en": "",
     "next": null,
     "vat_rate": "19.00"
    }
   ],
   "public": true,
   "public_url": null,
   "questions": [
    {
     "choices": [],
     "id": 14,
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
     "id": 15,
     "is_active": true,
     "kind": "choice",
     "per": "registration",
     "required": false,
     "text": "Essen",
     "text_en": ""
    }
   ],
   "state": "full",
   "state_text": "Alle Plätze sind vergeben. Neue Anmeldungen kommen bis 02.01.2027 14:57 auf die Warteliste.",
   "substitute_allowed": true,
   "taken": 2,
   "terms": "",
   "waiting": 1,
   "waitlist": true
  },
  "persons": [
   {
    "has_birth_date": true,
    "membership_id": 110338,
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
    "id": 9,
    "name": "Busfahrt"
   }
  ],
  "cash_accounts": [
   {
    "id": 1407,
    "name": "Barkasse"
   }
  ],
  "default_expires_at": "2027-01-13T23:59:00+01:00",
  "links": [
   {
    "active": true,
    "addon_id": null,
    "allow_search": false,
    "cash": false,
    "cashier": "",
    "created_at": "2026-12-03T14:57:20.394373Z",
    "expires_at": "2027-01-13T22:59:00Z",
    "id": 15,
    "kind": "entry",
    "label": "Eingang Nord",
    "last_used_at": null,
    "material_id": null,
    "material_return": false,
    "revoked": false,
    "scans": 0,
    "station": "Einlass",
    "url": "http://localhost:5173/kartenscan/NTh1HssdCqMS92d8cBwNkNMvql6d5pFS"
   },
   {
    "active": true,
    "addon_id": null,
    "allow_search": false,
    "cash": false,
    "cashier": "",
    "created_at": "2026-12-03T14:57:20.582384Z",
    "expires_at": "2027-01-13T22:59:00Z",
    "id": 16,
    "kind": "material_out",
    "label": "Ausgabe",
    "last_used_at": null,
    "material_id": 3,
    "material_return": false,
    "revoked": false,
    "scans": 0,
    "station": "Ausgabe: Warnweste",
    "url": "http://localhost:5173/kartenscan/-3piQulBiaCb8iTql5WkkNBshtUo3WuZ"
   },
   {
    "active": true,
    "addon_id": 9,
    "allow_search": false,
    "cash": false,
    "cashier": "",
    "created_at": "2026-12-03T14:57:20.752730Z",
    "expires_at": "2027-01-13T22:59:00Z",
    "id": 17,
    "kind": "addon",
    "label": "Bus",
    "last_used_at": null,
    "material_id": null,
    "material_return": false,
    "revoked": false,
    "scans": 0,
    "station": "Busfahrt",
    "url": "http://localhost:5173/kartenscan/hXZNQxYSu2OaE-5gAJZGShzKt5m-JtCU"
   }
  ],
  "materials": [
   {
    "id": 3,
    "is_active": true,
    "name": "Warnweste",
    "returnable": true
   }
  ]
 }
]

export const vorstand: (BoardRegistrations)[] = [
 {
  "can_edit": true,
  "can_set_prices": true,
  "club_registration_possible": false,
  "event_id": 10127,
  "offer": {
   "addons": [
    {
     "choices": [
      {
       "amount": "12.00",
       "capacity": 20,
       "free": 20,
       "id": 9,
       "is_active": true,
       "name": "Busfahrt",
       "name_en": "",
       "taken": 0,
       "vat_rate": "7.00"
      }
     ],
     "id": 9,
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
   "capacity": 2,
   "category": 5507,
   "catering": false,
   "closes_at": "2027-01-02T14:57:20.163119Z",
   "club_registration": false,
   "due_days": 14,
   "expire_unpaid_days": 14,
   "free": 0,
   "guests_allowed": true,
   "health_allowed": false,
   "id": 14,
   "is_open": true,
   "max_persons": 6,
   "minors": false,
   "opens_at": "2026-12-02T14:57:20.163104Z",
   "prices": [
    {
     "age_from": 15,
     "age_to": null,
     "applies": "all",
     "capacity": 40,
     "current": {
      "amount": "25.00",
      "id": 54,
      "name": "Frühbucher",
      "remaining": null,
      "until_date": "2026-12-13"
     },
     "free": 39,
     "id": 34,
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
       "id": 54,
       "name": "Frühbucher",
       "taken": 1,
       "until_count": null,
       "until_date": "2026-12-13"
      },
      {
       "amount": "27.00",
       "id": 55,
       "name": "Kontingent",
       "taken": 0,
       "until_count": 30,
       "until_date": null
      },
      {
       "amount": "29.00",
       "id": 56,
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
      "id": 57,
      "name": "",
      "remaining": null,
      "until_date": null
     },
     "free": null,
     "id": 35,
     "is_active": true,
     "name": "Kinder bis 14",
     "name_en": "",
     "next": null,
     "steps": [
      {
       "amount": "0.00",
       "id": 57,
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
     "applies": "all",
     "capacity": null,
     "current": {
      "amount": "10.00",
      "id": 58,
      "name": "Kontingent",
      "remaining": 5,
      "until_date": null
     },
     "free": null,
     "id": 36,
     "is_active": true,
     "name": "Vereinsjugend",
     "name_en": "",
     "next": {
      "amount": "12.00",
      "name": "Spät",
      "until_date": "2026-12-23"
     },
     "steps": [
      {
       "amount": "10.00",
       "id": 58,
       "name": "Kontingent",
       "taken": 0,
       "until_count": 5,
       "until_date": null
      },
      {
       "amount": "12.00",
       "id": 59,
       "name": "Spät",
       "taken": 0,
       "until_count": null,
       "until_date": "2026-12-23"
      },
      {
       "amount": "15.00",
       "id": 60,
       "name": "Normal",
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
      "id": 61,
      "name": "",
      "remaining": null,
      "until_date": null
     },
     "free": null,
     "id": 37,
     "is_active": true,
     "name": "Gäste",
     "name_en": "",
     "next": null,
     "steps": [
      {
       "amount": "35.00",
       "id": 61,
       "name": "",
       "taken": 1,
       "until_count": null,
       "until_date": null
      }
     ],
     "taken": 1,
     "vat_rate": "19.00"
    }
   ],
   "public": true,
   "public_url": "http://localhost:5173/anmeldung/0wUFJuJqGGLu9LEk",
   "questions": [
    {
     "choices": [],
     "id": 14,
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
     "id": 15,
     "is_active": true,
     "kind": "choice",
     "per": "registration",
     "required": false,
     "text": "Essen",
     "text_en": ""
    }
   ],
   "state": "full",
   "state_text": "Alle Plätze sind vergeben. Neue Anmeldungen kommen bis 02.01.2027 14:57 auf die Warteliste.",
   "substitute_allowed": true,
   "taken": 2,
   "terms": "",
   "waiting": 1,
   "waitlist": true
  },
  "qualification_kinds": [
   {
    "id": 17,
    "name": "Fahrtenbegleitung"
   }
  ],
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
    "created_at": "2026-12-03T14:57:21.198777Z",
    "email": "mia.erdachtberg2031@sv-musterstadt.test",
    "fee_invoice": null,
    "free_cancel_until": null,
    "has_tickets": true,
    "health_consent_at": null,
    "id": 20,
    "invoice": {
     "due_date": "2026-12-17",
     "id": 730,
     "number": "R2026-0003",
     "paid": "0.00",
     "status": "open",
     "total": "25.00"
    },
    "membership_id": 110338,
    "moved_up_at": null,
    "name": "Mia Erdachtberg",
    "note": "",
    "number": "A2026-0002",
    "paid_state": "open",
    "participants": [
     {
      "amount": "25.00",
      "answers": {},
      "bookings": [],
      "checked_in_at": null,
      "guardians": [],
      "health": "",
      "id": 20,
      "membership_id": 110338,
      "name": "Mia Erdachtberg",
      "price_id": 34,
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
   },
   {
    "address": "",
    "answers": {},
    "bookings": [],
    "cancel_fee": "0.00",
    "cancel_reason": "",
    "cancelled_at": null,
    "club_id": null,
    "confirmation_sent_at": null,
    "created_at": "2026-12-03T14:57:21.525931Z",
    "email": "",
    "fee_invoice": null,
    "free_cancel_until": "2026-12-05T14:57:22.439673Z",
    "has_tickets": true,
    "health_consent_at": null,
    "id": 22,
    "invoice": {
     "due_date": "2026-12-17",
     "id": 732,
     "number": "R2026-0005",
     "paid": "0.00",
     "status": "open",
     "total": "35.00"
    },
    "membership_id": null,
    "moved_up_at": "2026-12-03T14:57:22.439673Z",
    "name": "Gustav Gast",
    "note": "",
    "number": "A2026-0004",
    "paid_state": "open",
    "participants": [
     {
      "amount": "35.00",
      "answers": {},
      "bookings": [],
      "checked_in_at": null,
      "guardians": [],
      "health": "",
      "id": 22,
      "membership_id": null,
      "name": "Gustav Gast",
      "price_id": 37,
      "price_name": "Gäste",
      "status": "active"
     }
    ],
    "payment_confirmed_at": null,
    "phone": "",
    "source": "board",
    "source_label": "Verwaltung",
    "status": "registered",
    "total": "35.00",
    "waitlist_position": null
   },
   {
    "address": "Mühlenweg 50\n12345 Musterstadt",
    "answers": {},
    "bookings": [],
    "cancel_fee": "0.00",
    "cancel_reason": "",
    "cancelled_at": null,
    "club_id": null,
    "confirmation_sent_at": null,
    "created_at": "2026-12-03T14:57:21.661001Z",
    "email": "mia.erdachtberg2031@sv-musterstadt.test",
    "fee_invoice": null,
    "free_cancel_until": null,
    "has_tickets": false,
    "health_consent_at": null,
    "id": 23,
    "invoice": null,
    "membership_id": 110338,
    "moved_up_at": null,
    "name": "Mia Erdachtberg",
    "note": "",
    "number": "A2026-0005",
    "paid_state": "waiting",
    "participants": [
     {
      "amount": "35.00",
      "answers": {},
      "bookings": [],
      "checked_in_at": null,
      "guardians": [],
      "health": "",
      "id": 23,
      "membership_id": null,
      "name": "Gina Gast",
      "price_id": 37,
      "price_name": "Gäste",
      "status": "active"
     }
    ],
    "payment_confirmed_at": null,
    "phone": "0123 456789",
    "source": "member",
    "source_label": "Mitgliederbereich",
    "status": "waiting",
    "total": "35.00",
    "waitlist_position": 1
   },
   {
    "address": "",
    "answers": {},
    "bookings": [],
    "cancel_fee": "0.00",
    "cancel_reason": "verhindert",
    "cancelled_at": "2026-12-03T14:57:21.956145Z",
    "club_id": null,
    "confirmation_sent_at": null,
    "created_at": "2026-12-03T14:57:21.006117Z",
    "email": "",
    "fee_invoice": null,
    "free_cancel_until": null,
    "has_tickets": false,
    "health_consent_at": null,
    "id": 19,
    "invoice": {
     "due_date": "2026-12-17",
     "id": 729,
     "number": "R2026-0002",
     "paid": "0.00",
     "status": "cancelled",
     "total": "35.00"
    },
    "membership_id": null,
    "moved_up_at": null,
    "name": "Gerd Gast",
    "note": "",
    "number": "A2026-0001",
    "paid_state": "cancelled",
    "participants": [
     {
      "amount": "35.00",
      "answers": {},
      "bookings": [],
      "checked_in_at": null,
      "guardians": [],
      "health": "",
      "id": 19,
      "membership_id": null,
      "name": "Gerd Gast",
      "price_id": 37,
      "price_name": "Gäste",
      "status": "cancelled"
     }
    ],
    "payment_confirmed_at": null,
    "phone": "",
    "source": "board",
    "source_label": "Verwaltung",
    "status": "cancelled",
    "total": "0.00",
    "waitlist_position": null
   },
   {
    "address": "Mühlenweg 50\n12345 Musterstadt",
    "answers": {},
    "bookings": [],
    "cancel_fee": "0.00",
    "cancel_reason": "",
    "cancelled_at": "2026-12-03T14:57:22.432923Z",
    "club_id": null,
    "confirmation_sent_at": null,
    "created_at": "2026-12-03T14:57:21.389492Z",
    "email": "mia.erdachtberg2031@sv-musterstadt.test",
    "fee_invoice": null,
    "free_cancel_until": "2026-12-05T14:57:21.963776Z",
    "has_tickets": false,
    "health_consent_at": null,
    "id": 21,
    "invoice": {
     "due_date": "2026-12-17",
     "id": 731,
     "number": "R2026-0004",
     "paid": "0.00",
     "status": "cancelled",
     "total": "35.00"
    },
    "membership_id": 110338,
    "moved_up_at": "2026-12-03T14:57:21.963776Z",
    "name": "Mia Erdachtberg",
    "note": "",
    "number": "A2026-0003",
    "paid_state": "cancelled",
    "participants": [
     {
      "amount": "35.00",
      "answers": {},
      "bookings": [],
      "checked_in_at": null,
      "guardians": [],
      "health": "",
      "id": 21,
      "membership_id": null,
      "name": "Greta Gast",
      "price_id": 37,
      "price_name": "Gäste",
      "status": "cancelled"
     }
    ],
    "payment_confirmed_at": null,
    "phone": "0123 456789",
    "source": "member",
    "source_label": "Mitgliederbereich",
    "status": "cancelled",
    "total": "0.00",
    "waitlist_position": null
   }
  ],
  "setup_version": 1,
  "summary": {
   "fees": "0.00",
   "open": "60.00",
   "paid": "0.00",
   "persons": 2,
   "refund": "0.00",
   "registrations": 2,
   "total": "60.00",
   "waiting": 1
  }
 }
]
