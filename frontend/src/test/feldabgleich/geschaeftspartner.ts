// Erzeugt von scripts/feldabgleich.mjs aus backend/config/feldabgleich, nicht von Hand ändern.
// Echte Antworten des Servers (Demoverein, erfundene Daten). Meldet die Typprüfung
// hier einen Fehler, passen Server und Typ nicht zusammen: den Typ in
// src/api/partners.ts anpassen (oder den Server).
import type { BusinessPartner, FieldDefinition, FieldUsage, MailingRow, MemberField, PartnerAgreement, PartnerDocument, PartnerLogo, Suggestion, Turnover } from '../../api/partners.ts'

export const dokumente: (PartnerDocument[])[] = [
 []
]

export const felder: (FieldDefinition[])[] = [
 [
  {
   "choices": [
    "Gold",
    "Silber"
   ],
   "federation_wide": false,
   "field_type": "choice",
   "help_text": "",
   "id": 2,
   "in_use": true,
   "inherited": false,
   "is_archived": false,
   "key": "sponsorstufe",
   "label": "Sponsorstufe",
   "owner_name": "SV Musterstadt",
   "repeatable": false,
   "sort_order": 0,
   "subfields": []
  }
 ]
]

export const feldnutzung: (FieldUsage)[] = [
 {
  "deletable": false,
  "is_archived": false,
  "value_count": 1
 }
]

export const liste: (BusinessPartner[])[] = [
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
     "email": "bea@musterbrauerei.example",
     "first_name": "Bea",
     "function": "",
     "id": 9,
     "is_primary": false,
     "last_name": "Brauer",
     "notes": "",
     "phone": "",
     "receives_invoices": false,
     "receives_mail": true,
     "version": 1
    }
   ],
   "default_category": null,
   "details": {
    "city": "",
    "contact": "",
    "country": "DE",
    "email": "info@musterbrauerei.example",
    "endpoint_id": "",
    "endpoint_scheme": "EM",
    "identifier": "",
    "leitweg_id": "",
    "name": "Musterbrauerei GmbH",
    "phone": "",
    "postcode": "",
    "street": "",
    "tax_number": "",
    "vat_id": "",
    "website": ""
   },
   "first_contact_note": "",
   "first_contact_on": "2026-01-01",
   "id": 25,
   "is_active": true,
   "is_customer": true,
   "is_supplier": true,
   "kind": "company",
   "liaison": 53111,
   "liaison_name": "Mia Erdachtberg",
   "membership": 53111,
   "membership_name": "Mia Erdachtberg",
   "name": "Musterbrauerei GmbH",
   "notes": "",
   "number": "GP-0001",
   "our_customer_number": "",
   "payment_terms_days": 14,
   "roles": [
    "customer",
    "supplier"
   ],
   "unit": null,
   "unit_name": "",
   "updated_at": "2026-12-02T08:51:14.110381+01:00",
   "version": 1,
   "website_consent": false,
   "website_url": ""
  }
 ]
]

export const logos: (PartnerLogo[])[] = [
 []
]

export const partner: (BusinessPartner)[] = [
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
    "email": "bea@musterbrauerei.example",
    "first_name": "Bea",
    "function": "",
    "id": 9,
    "is_primary": false,
    "last_name": "Brauer",
    "notes": "",
    "phone": "",
    "receives_invoices": false,
    "receives_mail": true,
    "version": 1
   }
  ],
  "default_category": null,
  "details": {
   "city": "",
   "contact": "",
   "country": "DE",
   "email": "info@musterbrauerei.example",
   "endpoint_id": "",
   "endpoint_scheme": "EM",
   "identifier": "",
   "leitweg_id": "",
   "name": "Musterbrauerei GmbH",
   "phone": "",
   "postcode": "",
   "street": "",
   "tax_number": "",
   "vat_id": "",
   "website": ""
  },
  "first_contact_note": "",
  "first_contact_on": "2026-01-01",
  "id": 25,
  "is_active": true,
  "is_customer": true,
  "is_supplier": true,
  "kind": "company",
  "liaison": 53111,
  "liaison_name": "Mia Erdachtberg",
  "membership": 53111,
  "membership_name": "Mia Erdachtberg",
  "name": "Musterbrauerei GmbH",
  "notes": "",
  "number": "GP-0001",
  "our_customer_number": "",
  "payment_terms_days": 14,
  "roles": [
   "customer",
   "supplier"
  ],
  "unit": null,
  "unit_name": "",
  "updated_at": "2026-12-02T08:51:14.110381+01:00",
  "version": 1,
  "website_consent": false,
  "website_url": ""
 }
]

export const serienbrief: (MailingRow[])[] = [
 [
  {
   "emails": [
    "bea@musterbrauerei.example"
   ],
   "has_address": false,
   "id": 25,
   "name": "Musterbrauerei GmbH"
  }
 ]
]

export const umsatz: (Turnover)[] = [
 {
  "recent": [],
  "years": []
 }
]

export const vereinbarungen: (PartnerAgreement[])[] = [
 [
  {
   "amount": null,
   "auto_renew": true,
   "benefits": [],
   "benefits_text": "",
   "category": null,
   "end": "2026-12-31",
   "id": 2,
   "in_kind": "",
   "kind": "contract",
   "notes": "",
   "notice_by": "2026-10-02",
   "notice_days": 90,
   "remind_days": 30,
   "reminder": 1161,
   "reminder_due": "2026-09-02",
   "start": "2026-01-01",
   "tax_kind": "mention",
   "thanked_at": null,
   "title": "Bandenwerbung",
   "updated_at": "2026-12-02T08:51:14.304756+01:00",
   "version": 2
  }
 ]
]

export const vorschlaege: (Suggestion[])[] = [
 [
  {
   "count": 11,
   "name": "Musterbank (erfunden)"
  },
  {
   "count": 9,
   "name": "Gaststätte Zur Linde (erfunden)"
  },
  {
   "count": 2,
   "name": "Festzeltbau Mustermann GmbH (erfunden)"
  },
  {
   "count": 2,
   "name": "Getränke Beispiel KG (erfunden)"
  }
 ]
]

export const werte: (MemberField[])[] = [
 [
  {
   "definition": {
    "choices": [
     "Gold",
     "Silber"
    ],
    "federation_wide": false,
    "field_type": "choice",
    "help_text": "",
    "id": 2,
    "in_use": true,
    "inherited": false,
    "is_archived": false,
    "key": "sponsorstufe",
    "label": "Sponsorstufe",
    "owner_name": "SV Musterstadt",
    "repeatable": false,
    "sort_order": 0,
    "subfields": []
   },
   "value": "Gold"
  }
 ]
]
