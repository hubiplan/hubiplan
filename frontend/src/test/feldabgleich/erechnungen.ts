// Erzeugt von scripts/feldabgleich.mjs aus backend/config/feldabgleich, nicht von Hand ändern.
// Echte Antworten des Servers (Demoverein, erfundene Daten). Meldet die Typprüfung
// hier einen Fehler, passen Server und Typ nicht zusammen: den Typ in
// src/api/einvoices.ts anpassen (oder den Server).
import type { CommercialInvoice, DeliveryOverview, IncomingInvoice, IncomingMail, IncomingMailbox, InvoiceRow, Page, Partner } from '../../api/einvoices.ts'

export const eingang: (Page<IncomingInvoice>)[] = [
 {
  "count": 0,
  "next": null,
  "previous": null,
  "results": []
 }
]

export const liste: (Page<InvoiceRow>)[] = [
 {
  "count": 2,
  "next": null,
  "previous": null,
  "results": [
   {
    "club": null,
    "club_name": null,
    "date": "2026-12-02",
    "department": null,
    "department_name": null,
    "document_kind": "invoice",
    "due_date": "2026-12-16",
    "dunned_at": null,
    "dunning_level": 0,
    "has_cancellation_pdf": false,
    "household": null,
    "household_name": null,
    "id": 553,
    "issuer_name": "SV Musterstadt",
    "membership": null,
    "number": "Entwurf",
    "outstanding": "0.00",
    "overdue": false,
    "paid": "0.00",
    "partner": 40,
    "payment_category": 4380,
    "prepaid": "0.00",
    "project": null,
    "project_name": null,
    "recipient_email": "rechnung@example.org",
    "recipient_kind": "partner",
    "recipient_name": "Veranstalter Beispiel",
    "run": null,
    "run_label": null,
    "sent_at": null,
    "status": "draft",
    "status_label": "Entwurf",
    "subject": "Entwurf",
    "total": "351.05",
    "version": 1
   },
   {
    "club": null,
    "club_name": null,
    "date": "2026-12-02",
    "department": null,
    "department_name": null,
    "document_kind": "invoice",
    "due_date": "2026-12-16",
    "dunned_at": null,
    "dunning_level": 0,
    "has_cancellation_pdf": false,
    "household": null,
    "household_name": null,
    "id": 552,
    "issuer_name": "SV Musterstadt",
    "membership": null,
    "number": "Entwurf",
    "outstanding": "0.00",
    "overdue": false,
    "paid": "0.00",
    "partner": 40,
    "payment_category": 4380,
    "prepaid": "0.00",
    "project": null,
    "project_name": null,
    "recipient_email": "rechnung@example.org",
    "recipient_kind": "partner",
    "recipient_name": "Veranstalter Beispiel",
    "run": null,
    "run_label": null,
    "sent_at": null,
    "status": "draft",
    "status_label": "Entwurf",
    "subject": "Musikalische Begleitung",
    "total": "351.05",
    "version": 1
   }
  ]
 }
]

export const mails: (IncomingMail[])[] = [
 []
]

export const partner: (Partner[])[] = [
 [
  {
   "artist": false,
   "bank": {
    "bic": "",
    "changed_at": "",
    "changed_by": "",
    "holder": "",
    "iban": ""
   },
   "contacts": [
    {
     "email": "",
     "first_name": "Alex",
     "function": "",
     "id": 16,
     "is_primary": true,
     "last_name": "Beispiel",
     "notes": "",
     "phone": "+49 30 123456",
     "receives_invoices": true,
     "receives_mail": true,
     "version": 1
    }
   ],
   "default_category": null,
   "details": {
    "city": "Musterstadt",
    "contact": "Alex Beispiel",
    "country": "DE",
    "email": "rechnung@example.org",
    "endpoint_id": "",
    "endpoint_scheme": "EM",
    "identifier": "",
    "leitweg_id": "",
    "name": "Veranstalter Beispiel",
    "phone": "+49 30 123456",
    "postcode": "12345",
    "street": "Musterstraße 1",
    "tax_number": "",
    "vat_id": "DE123456789",
    "website": ""
   },
   "first_contact_note": "",
   "first_contact_on": "2026-01-01",
   "id": 40,
   "is_active": true,
   "is_customer": true,
   "is_supplier": false,
   "kind": "company",
   "liaison": 89665,
   "liaison_name": "Mia Erdachtberg",
   "membership": 89665,
   "membership_name": "Mia Erdachtberg",
   "name": "Veranstalter Beispiel",
   "notes": "",
   "number": "GP-0001",
   "our_customer_number": "",
   "payment_terms_days": 30,
   "roles": [
    "customer"
   ],
   "unit": null,
   "unit_name": "",
   "updated_at": "2026-12-02T10:04:35.007863+01:00",
   "version": 1,
   "website_consent": false,
   "website_url": ""
  }
 ]
]

export const postfach: (IncomingMailbox)[] = [
 {
  "address": "",
  "enabled": false
 }
]

export const rechnung: (CommercialInvoice)[] = [
 {
  "advance_invoices": [],
  "cancel_reason": "",
  "cancellation_date": null,
  "cancellation_number": "",
  "cancellation_sent_at": null,
  "cancelled_at": null,
  "club": null,
  "club_name": null,
  "copyable": true,
  "credit": "0.00",
  "date": "2026-12-02",
  "department": null,
  "department_name": null,
  "document_kind": "invoice",
  "due_date": "2026-12-16",
  "dunned_at": null,
  "dunning_level": 0,
  "dunnings": [],
  "electronic_data": {
   "buyer": {
    "address_extra": "",
    "city": "Musterstadt",
    "contact": "Alex Beispiel",
    "country": "DE",
    "email": "rechnung@example.org",
    "endpoint_id": "",
    "endpoint_scheme": "EM",
    "identifier": "",
    "name": "Veranstalter Beispiel",
    "phone": "+49 30 123456",
    "postcode": "12345",
    "street": "Musterstraße 1",
    "tax_number": "",
    "vat_id": "DE123456789"
   },
   "buyer_reference": "AUFTRAG-1",
   "currency": "EUR",
   "iban": "DE89370400440532013000",
   "order_reference": "",
   "seller": {
    "address_extra": "",
    "city": "Musterstadt",
    "contact": "Alex Beispiel",
    "country": "DE",
    "email": "rechnung@example.org",
    "endpoint_id": "",
    "endpoint_scheme": "EM",
    "identifier": "",
    "name": "Schützenverein Musterstadt",
    "phone": "+49 30 123456",
    "postcode": "12345",
    "street": "Musterstraße 1",
    "tax_number": "",
    "vat_id": "DE123456789"
   },
   "service_end": "2026-12-02",
   "service_start": "2026-12-02"
  },
  "has_cancellation_hybrid": false,
  "has_cancellation_pdf": false,
  "has_hybrid": false,
  "household": null,
  "household_name": null,
  "id": 552,
  "issuer_name": "SV Musterstadt",
  "lines": [
   {
    "amount": "351.05",
    "detail": "",
    "electronic_data": {
     "adjustment_reason": "Vereinbarter Nachlass und Anfahrt",
     "allowance": "10.00",
     "charge": "5.00",
     "gross": "351.05",
     "net": "295.00",
     "quantity": "3.0000",
     "tax": "56.05",
     "tax_category": "S",
     "tax_rate": "19.00",
     "tax_reason": "",
     "text": "Musikalische Begleitung",
     "unit": "C62",
     "unit_price": "100.000000"
    },
    "id": 2358,
    "is_dunning_fee": false,
    "is_fee": false,
    "member_name": null,
    "membership": null,
    "text": "Musikalische Begleitung",
    "vat_rate": "19.00"
   }
  ],
  "membership": null,
  "note": "",
  "number": "Entwurf",
  "outstanding": "0.00",
  "overdue": false,
  "paid": "0.00",
  "partner": 40,
  "payment_category": 4380,
  "payments": [],
  "prepaid": "0.00",
  "project": null,
  "project_name": null,
  "recipient_address": "Musterstraße 1\n12345 Musterstadt\nDE",
  "recipient_email": "rechnung@example.org",
  "recipient_kind": "partner",
  "recipient_name": "Veranstalter Beispiel",
  "run": null,
  "run_label": null,
  "sent_at": null,
  "status": "draft",
  "status_label": "Entwurf",
  "subject": "Musikalische Begleitung",
  "total": "351.05",
  "vat": [
   {
    "gross": "351.05",
    "net": "295.00",
    "rate": "19",
    "vat": "56.05"
   }
  ],
  "version": 1
 }
]

export const zustellung: (DeliveryOverview)[] = [
 {
  "configuration": {
   "enabled": false
  },
  "deliveries": []
 }
]
