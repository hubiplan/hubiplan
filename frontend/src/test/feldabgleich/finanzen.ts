// Erzeugt von scripts/feldabgleich.mjs aus backend/config/feldabgleich, nicht von Hand ändern.
// Echte Antworten des Servers (Demoverein, erfundene Daten). Meldet die Typprüfung
// hier einen Fehler, passen Server und Typ nicht zusammen: den Typ in
// src/api/finance.ts anpassen (oder den Server).
import type { Account, AllowanceReport, ArtistFeeReport, AssetRegister, Booking, BudgetReport, CashAudit, CashAuditSummary, CashReceipt, Category, CategoryTemplate, Closings, FinanceSettings, NetAssets, Overview, Page, Project, ProjectEvaluation, ProjectSeries, ReserveLimits, ReserveOverview, SeriesComparison, TaxReport, UseOfFunds, VatReport } from '../../api/finance.ts'

export const abschluesse: (Closings)[] = [
 {
  "can_close": true,
  "can_confirm_reopen": true,
  "can_reopen": true,
  "can_request_reopen": true,
  "reopen_four_eyes": false,
  "years": [
   {
    "changes": [],
    "checks": {
     "bookings": 69,
     "categories_without_area": 1,
     "open_invoices": 0,
     "tax_areas_enabled": true,
     "unbooked_debit_runs": 0,
     "without_receipt": 63
    },
    "closed": false,
    "closed_at": null,
    "closed_by": null,
    "end_date": "2026-12-31",
    "label": "2026",
    "reopen_request": null,
    "reopened": [],
    "retention": null,
    "running": true,
    "year": 2026
   }
  ]
 }
]

export const anlagen: (AssetRegister)[] = [
 {
  "assets": [
   {
    "acquired_on": "2022-03-01",
    "booking": null,
    "booking_number": null,
    "cost": "900.00",
    "disposal": "sold",
    "disposal_label": "verkauft",
    "disposed_on": "2026-11-28",
    "id": 31,
    "material_item": null,
    "material_name": null,
    "method": "linear",
    "method_label": "linear über die Nutzungsdauer",
    "name": "Alter Rasenmäher",
    "net_cost": null,
    "note": "",
    "tax_area": "ideal",
    "tax_area_label": "ideeller Bereich",
    "useful_life": 5,
    "values": {
     "book_end": "0.00",
     "book_start": "210.00",
     "depreciation": "165.00",
     "residual": "45.00"
    },
    "version": 1
   },
   {
    "acquired_on": "2026-11-28",
    "booking": 7410,
    "booking_number": "2026-0070",
    "cost": "4800.00",
    "disposal": "",
    "disposal_label": "im Bestand",
    "disposed_on": null,
    "id": 30,
    "material_item": 1172,
    "material_name": "Bierzeltgarnituren (25 Stück)",
    "method": "linear",
    "method_label": "linear über die Nutzungsdauer",
    "name": "Schießstand-Elektronik",
    "net_cost": "4033.61",
    "note": "",
    "tax_area": "purpose",
    "tax_area_label": "Zweckbetrieb",
    "useful_life": 8,
    "values": {
     "book_end": "4700.00",
     "book_start": "0.00",
     "depreciation": "100.00",
     "residual": "0.00"
    },
    "version": 1
   }
  ],
  "end_date": "2026-12-31",
  "label": "2026",
  "start_date": "2026-01-01",
  "suggest_from": "250.00",
  "totals": {
   "book_end": "4700.00",
   "depreciation": "265.00",
   "residual": "45.00"
  },
  "year": 2026
 }
]

export const auswertung: (ProjectEvaluation)[] = [
 {
  "booking_count": 0,
  "bookings": [],
  "categories": [],
  "department_name": "Gren",
  "description": "",
  "ends_on": "2026-11-28",
  "events": [],
  "id": 141,
  "name": "Zugfahrt",
  "open_invoices": {
   "count": 0,
   "outstanding": "0.00"
  },
  "plan": null,
  "plan_expense": null,
  "plan_income": null,
  "series": null,
  "series_name": null,
  "starts_on": "2026-11-28",
  "status": "planned",
  "status_label": "geplant",
  "tax_areas": [],
  "tax_areas_enabled": true,
  "totals": {
   "expense": "0.00",
   "income": "0.00",
   "result": "0.00"
  },
  "version": 1
 },
 {
  "booking_count": 11,
  "bookings": [
   {
    "account_name": "Girokonto",
    "amount": "2500.00",
    "category_name": "Schützenfest Festzelt",
    "date": "2026-06-15",
    "display_number": "2026-0031",
    "id": 7371,
    "kind": "expense",
    "kind_label": "Ausgabe",
    "receipt_count": 0,
    "reference": "AB-2026-17",
    "text": "Anzahlung Festzeltmiete"
   },
   {
    "account_name": "Girokonto",
    "amount": "2200.00",
    "category_name": "Musik und Tambourkorps",
    "date": "2026-08-20",
    "display_number": "2026-0037",
    "id": 7377,
    "kind": "expense",
    "kind_label": "Ausgabe",
    "receipt_count": 0,
    "reference": "RE-M-12",
    "text": "Musikkapelle Festumzug"
   },
   {
    "account_name": "Girokonto",
    "amount": "3970.00",
    "category_name": "Schützenfest Festzelt",
    "date": "2026-08-22",
    "display_number": "2026-0038",
    "id": 7378,
    "kind": "expense",
    "kind_label": "Ausgabe",
    "receipt_count": 0,
    "reference": "RE-2026-88",
    "text": "Restzahlung Festzeltmiete"
   },
   {
    "account_name": "Girokonto",
    "amount": "4215.60",
    "category_name": "Schützenfest Getränke",
    "date": "2026-08-22",
    "display_number": "2026-0039",
    "id": 7379,
    "kind": "expense",
    "kind_label": "Ausgabe",
    "receipt_count": 0,
    "reference": "RE-4410",
    "text": "Getränkelieferung Schützenfest"
   },
   {
    "account_name": "Barkasse",
    "amount": "2350.00",
    "category_name": "Schützenfest Festzelt",
    "date": "2026-08-23",
    "display_number": "2026-0040",
    "id": 7380,
    "kind": "income",
    "kind_label": "Einnahme",
    "receipt_count": 0,
    "reference": "",
    "text": "Eintritt Festzelt Samstag"
   },
   {
    "account_name": "Barkasse",
    "amount": "1980.00",
    "category_name": "Schützenfest Festzelt",
    "date": "2026-08-24",
    "display_number": "2026-0041",
    "id": 7381,
    "kind": "income",
    "kind_label": "Einnahme",
    "receipt_count": 0,
    "reference": "",
    "text": "Eintritt Festzelt Sonntag"
   },
   {
    "account_name": "Barkasse",
    "amount": "5120.50",
    "category_name": "Schützenfest Getränke",
    "date": "2026-08-24",
    "display_number": "2026-0042",
    "id": 7382,
    "kind": "income",
    "kind_label": "Einnahme",
    "receipt_count": 0,
    "reference": "",
    "text": "Getränkeverkauf Festzelt"
   },
   {
    "account_name": "Barkasse",
    "amount": "3045.00",
    "category_name": "Schützenfest Getränke",
    "date": "2026-08-25",
    "display_number": "2026-0043",
    "id": 7383,
    "kind": "income",
    "kind_label": "Einnahme",
    "receipt_count": 0,
    "reference": "",
    "text": "Getränkeverkauf Frühschoppen"
   },
   {
    "account_name": "Girokonto",
    "amount": "300.00",
    "category_name": "Spenden",
    "date": "2026-08-30",
    "display_number": "2026-0046",
    "id": 7386,
    "kind": "income",
    "kind_label": "Einnahme",
    "receipt_count": 0,
    "reference": "",
    "text": "Spende Festbesucher"
   },
   {
    "account_name": "Girokonto",
    "amount": "640.00",
    "category_name": "Schützenfest Getränke",
    "date": "2026-09-02",
    "display_number": "2026-0047",
    "id": 7387,
    "kind": "income",
    "kind_label": "Einnahme",
    "receipt_count": 0,
    "reference": "",
    "text": "Pfandrückgabe Getränke"
   },
   {
    "account_name": "Barkasse",
    "amount": "25.00",
    "category_name": "Mitgliedsbeiträge",
    "date": "2026-11-28",
    "display_number": "2026-0071",
    "id": 7411,
    "kind": "income",
    "kind_label": "Einnahme",
    "receipt_count": 1,
    "reference": "Quittung",
    "text": "Standgebühr"
   }
  ],
  "categories": [
   {
    "expense": "0.00",
    "id": 1488,
    "income": "25.00",
    "name": "Mitgliedsbeiträge",
    "result": "25.00",
    "tax_area": "ideal"
   },
   {
    "expense": "2200.00",
    "id": 1493,
    "income": "0.00",
    "name": "Musik und Tambourkorps",
    "result": "-2200.00",
    "tax_area": "purpose"
   },
   {
    "expense": "6470.00",
    "id": 1491,
    "income": "4330.00",
    "name": "Schützenfest Festzelt",
    "result": "-2140.00",
    "tax_area": "business"
   },
   {
    "expense": "4215.60",
    "id": 1492,
    "income": "8805.50",
    "name": "Schützenfest Getränke",
    "result": "4589.90",
    "tax_area": "business"
   },
   {
    "expense": "0.00",
    "id": 1489,
    "income": "300.00",
    "name": "Spenden",
    "result": "300.00",
    "tax_area": "ideal"
   }
  ],
  "department_name": null,
  "description": "Beispiel: Festzelt, Getränke und Musik des Schützenfests (erfundene Zahlen).",
  "ends_on": "2026-08-25",
  "events": [
   {
    "all_day": false,
    "ends_at": "2026-01-08T20:30:00+00:00",
    "id": 2580,
    "is_cancelled": false,
    "is_series": true,
    "starts_at": "2026-01-08T18:30:00+00:00",
    "title": "Sitzung der Korpsführer"
   }
  ],
  "id": 140,
  "name": "Schützenfest 2026",
  "open_invoices": {
   "count": 0,
   "outstanding": "0.00"
  },
  "plan": {
   "expense": "12500.00",
   "income": "13000.00",
   "result": "500.00"
  },
  "plan_expense": "12500.00",
  "plan_income": "13000.00",
  "series": 124,
  "series_name": "Schützenfest",
  "starts_on": "2026-08-23",
  "status": "done",
  "status_label": "abgeschlossen",
  "tax_areas": [
   {
    "area": "ideal",
    "expense": "0.00",
    "income": "325.00",
    "label": "ideeller Bereich",
    "result": "325.00"
   },
   {
    "area": "purpose",
    "expense": "2200.00",
    "income": "0.00",
    "label": "Zweckbetrieb",
    "result": "-2200.00"
   },
   {
    "area": "business",
    "expense": "10685.60",
    "income": "13135.50",
    "label": "wirtschaftlicher Geschäftsbetrieb",
    "result": "2449.90"
   }
  ],
  "tax_areas_enabled": true,
  "totals": {
   "expense": "12885.60",
   "income": "13460.50",
   "result": "574.90"
  },
  "version": 1
 }
]

export const buchung: (Booking)[] = [
 {
  "account": 372,
  "account_name": "Girokonto",
  "allowance": "",
  "amount": "300.00",
  "artist_fee": false,
  "cancel_reason": "",
  "cancelled_by": null,
  "cancels": null,
  "category": 1497,
  "category_name": "Bankgebühren",
  "counterparty": "",
  "created_at": "2026-11-28T21:42:40.803376+01:00",
  "date": "2026-12-03",
  "deletable": true,
  "department": null,
  "department_name": null,
  "display_number": "2026-0062",
  "earmark": null,
  "earmark_name": null,
  "fixed": false,
  "id": 7402,
  "input_tax_share": 100,
  "invoice": null,
  "kind": "expense",
  "kind_label": "Ausgabe",
  "member_name": null,
  "membership": null,
  "number": 62,
  "partner": null,
  "partner_name": null,
  "project": null,
  "project_name": null,
  "receipts": [],
  "reference": "",
  "split": null,
  "tax_area": "ideal",
  "text": "Miete Festzelt",
  "to_account": null,
  "to_account_name": null,
  "vat_rate": "",
  "version": 1,
  "year": 2026
 },
 {
  "account": 373,
  "account_name": "Barkasse",
  "allowance": "",
  "amount": "10.00",
  "artist_fee": false,
  "cancel_reason": "",
  "cancelled_by": null,
  "cancels": null,
  "category": 1488,
  "category_name": "Mitgliedsbeiträge",
  "counterparty": "Anke Annahmer",
  "created_at": "2026-11-28T21:42:47.906362+01:00",
  "date": "2026-11-28",
  "deletable": false,
  "department": null,
  "department_name": null,
  "display_number": "2026-0074",
  "earmark": null,
  "earmark_name": null,
  "fixed": false,
  "id": 7414,
  "input_tax_share": 100,
  "invoice": {
   "id": 6,
   "number": "R2026-0001"
  },
  "kind": "income",
  "kind_label": "Einnahme",
  "member_name": "Annahmer, Anke",
  "membership": 30550,
  "number": 74,
  "partner": null,
  "partner_name": null,
  "project": null,
  "project_name": null,
  "receipts": [
   {
    "content_type": "application/pdf",
    "created_at": "2026-11-28T21:42:47.944977+01:00",
    "einvoice": {},
    "hidden_at": null,
    "hidden_reason": "",
    "id": 67,
    "name": "Quittung-2026-0074.pdf",
    "size": 3320
   }
  ],
  "reference": "R2026-0001",
  "split": null,
  "tax_area": "ideal",
  "text": "Zahlung R2026-0001 Anke Annahmer",
  "to_account": null,
  "to_account_name": null,
  "vat_rate": "",
  "version": 1,
  "year": 2026
 },
 {
  "account": 373,
  "account_name": "Barkasse",
  "allowance": "",
  "amount": "25.00",
  "artist_fee": false,
  "cancel_reason": "Irrtum",
  "cancelled_by": null,
  "cancels": {
   "id": 7412,
   "number": "2026-0072"
  },
  "category": 1488,
  "category_name": "Mitgliedsbeiträge",
  "counterparty": "Erika Muster",
  "created_at": "2026-11-28T21:42:47.582936+01:00",
  "date": "2026-11-28",
  "deletable": false,
  "department": null,
  "department_name": null,
  "display_number": "2026-0073",
  "earmark": null,
  "earmark_name": null,
  "fixed": false,
  "id": 7413,
  "input_tax_share": 100,
  "invoice": null,
  "kind": "expense",
  "kind_label": "Ausgabe",
  "member_name": null,
  "membership": null,
  "number": 73,
  "partner": null,
  "partner_name": null,
  "project": null,
  "project_name": null,
  "receipts": [
   {
    "content_type": "application/pdf",
    "created_at": "2026-11-28T21:42:47.607577+01:00",
    "einvoice": {},
    "hidden_at": null,
    "hidden_reason": "",
    "id": 66,
    "name": "Quittung-2026-0072-Storno.pdf",
    "size": 3349
   }
  ],
  "reference": "2026-0072",
  "split": null,
  "tax_area": "ideal",
  "text": "Storno Quittung 2026-0072: Irrtum",
  "to_account": null,
  "to_account_name": null,
  "vat_rate": "",
  "version": 1,
  "year": 2026
 },
 {
  "account": 373,
  "account_name": "Barkasse",
  "allowance": "",
  "amount": "25.00",
  "artist_fee": false,
  "cancel_reason": "",
  "cancelled_by": {
   "date": "2026-11-28",
   "id": 7413,
   "number": "2026-0073",
   "reason": "Irrtum"
  },
  "cancels": null,
  "category": 1488,
  "category_name": "Mitgliedsbeiträge",
  "counterparty": "Erika Muster",
  "created_at": "2026-11-28T21:42:47.504862+01:00",
  "date": "2026-11-28",
  "deletable": false,
  "department": null,
  "department_name": null,
  "display_number": "2026-0072",
  "earmark": null,
  "earmark_name": null,
  "fixed": false,
  "id": 7412,
  "input_tax_share": 100,
  "invoice": null,
  "kind": "income",
  "kind_label": "Einnahme",
  "member_name": null,
  "membership": null,
  "number": 72,
  "partner": null,
  "partner_name": null,
  "project": null,
  "project_name": null,
  "receipts": [
   {
    "content_type": "application/pdf",
    "created_at": "2026-11-28T21:42:47.535815+01:00",
    "einvoice": {},
    "hidden_at": null,
    "hidden_reason": "",
    "id": 65,
    "name": "Quittung-2026-0072.pdf",
    "size": 3244
   }
  ],
  "reference": "Quittung",
  "split": null,
  "tax_area": "ideal",
  "text": "Pfand",
  "to_account": null,
  "to_account_name": null,
  "vat_rate": "",
  "version": 1,
  "year": 2026
 },
 {
  "account": 373,
  "account_name": "Barkasse",
  "allowance": "",
  "amount": "25.00",
  "artist_fee": false,
  "cancel_reason": "",
  "cancelled_by": null,
  "cancels": null,
  "category": 1488,
  "category_name": "Mitgliedsbeiträge",
  "counterparty": "Erika Muster",
  "created_at": "2026-11-28T21:42:47.058508+01:00",
  "date": "2026-11-28",
  "deletable": false,
  "department": null,
  "department_name": null,
  "display_number": "2026-0071",
  "earmark": null,
  "earmark_name": null,
  "fixed": false,
  "id": 7411,
  "input_tax_share": 100,
  "invoice": null,
  "kind": "income",
  "kind_label": "Einnahme",
  "member_name": "Annahmer, Anke",
  "membership": 30550,
  "number": 71,
  "partner": null,
  "partner_name": null,
  "project": 140,
  "project_name": "Schützenfest 2026",
  "receipts": [
   {
    "content_type": "application/pdf",
    "created_at": "2026-11-28T21:42:47.090282+01:00",
    "einvoice": {},
    "hidden_at": null,
    "hidden_reason": "",
    "id": 64,
    "name": "Quittung-2026-0071.pdf",
    "size": 3289
   }
  ],
  "reference": "Quittung",
  "split": null,
  "tax_area": "ideal",
  "text": "Standgebühr",
  "to_account": null,
  "to_account_name": null,
  "vat_rate": "19",
  "version": 1,
  "year": 2026
 },
 {
  "account": 372,
  "account_name": "Girokonto",
  "allowance": "",
  "amount": "40.00",
  "artist_fee": false,
  "cancel_reason": "",
  "cancelled_by": null,
  "cancels": null,
  "category": 1500,
  "category_name": "Sonderausgaben",
  "counterparty": "",
  "created_at": "2026-11-28T21:42:41.102534+01:00",
  "date": "2026-11-28",
  "deletable": true,
  "department": 3093,
  "department_name": "Gren",
  "display_number": "2026-0066",
  "earmark": null,
  "earmark_name": null,
  "fixed": false,
  "id": 7406,
  "input_tax_share": 100,
  "invoice": null,
  "kind": "expense",
  "kind_label": "Ausgabe",
  "member_name": null,
  "membership": null,
  "number": 66,
  "partner": null,
  "partner_name": null,
  "project": null,
  "project_name": null,
  "receipts": [],
  "reference": "",
  "split": null,
  "tax_area": "",
  "text": "Blumen",
  "to_account": null,
  "to_account_name": null,
  "vat_rate": "",
  "version": 1,
  "year": 2026
 },
 {
  "account": 372,
  "account_name": "Girokonto",
  "allowance": "",
  "amount": "20.00",
  "artist_fee": false,
  "cancel_reason": "",
  "cancelled_by": null,
  "cancels": null,
  "category": 1498,
  "category_name": "Bürobedarf und Porto",
  "counterparty": "Musterdruck GmbH",
  "created_at": "2026-11-28T21:42:40.682965+01:00",
  "date": "2026-11-28",
  "deletable": true,
  "department": null,
  "department_name": null,
  "display_number": "2026-0061",
  "earmark": 16,
  "earmark_name": "Jugendarbeit",
  "fixed": false,
  "id": 7401,
  "input_tax_share": 100,
  "invoice": null,
  "kind": "expense",
  "kind_label": "Ausgabe",
  "member_name": null,
  "membership": null,
  "number": 61,
  "partner": 15,
  "partner_name": "Musterdruck GmbH",
  "project": null,
  "project_name": null,
  "receipts": [],
  "reference": "",
  "split": {
   "is_lead": false,
   "lead": {
    "id": 7400,
    "number": "2026-0060"
   },
   "parts": [
    {
     "amount": "20.00",
     "id": 7401,
     "number": "2026-0061"
    }
   ]
  },
  "tax_area": "ideal",
  "text": "Versand",
  "to_account": null,
  "to_account_name": null,
  "vat_rate": "",
  "version": 1,
  "year": 2026
 },
 {
  "account": 372,
  "account_name": "Girokonto",
  "allowance": "",
  "amount": "100.00",
  "artist_fee": false,
  "cancel_reason": "",
  "cancelled_by": null,
  "cancels": null,
  "category": 1497,
  "category_name": "Bankgebühren",
  "counterparty": "Musterdruck GmbH",
  "created_at": "2026-11-28T21:42:40.516601+01:00",
  "date": "2026-11-28",
  "deletable": false,
  "department": null,
  "department_name": null,
  "display_number": "2026-0060",
  "earmark": 16,
  "earmark_name": "Jugendarbeit",
  "fixed": false,
  "id": 7400,
  "input_tax_share": 100,
  "invoice": null,
  "kind": "expense",
  "kind_label": "Ausgabe",
  "member_name": null,
  "membership": null,
  "number": 60,
  "partner": 15,
  "partner_name": "Musterdruck GmbH",
  "project": null,
  "project_name": null,
  "receipts": [
   {
    "content_type": "image/jpeg",
    "created_at": "2026-11-27T21:42:40.587837+01:00",
    "einvoice": {},
    "hidden_at": "2026-11-28T21:42:40.601999+01:00",
    "hidden_reason": "falsche Datei, richtiger Beleg folgt",
    "id": 63,
    "name": "foto.jpg",
    "size": 8228
   },
   {
    "content_type": "image/jpeg",
    "created_at": "2026-11-28T21:42:40.555650+01:00",
    "einvoice": {},
    "hidden_at": null,
    "hidden_reason": "",
    "id": 62,
    "name": "foto.jpg",
    "size": 8228
   }
  ],
  "reference": "",
  "split": {
   "is_lead": true,
   "lead": {
    "id": 7400,
    "number": "2026-0060"
   },
   "parts": [
    {
     "amount": "20.00",
     "id": 7401,
     "number": "2026-0061"
    }
   ]
  },
  "tax_area": "ideal",
  "text": "Druck",
  "to_account": null,
  "to_account_name": null,
  "vat_rate": "",
  "version": 1,
  "year": 2026
 },
 {
  "account": 372,
  "account_name": "Girokonto",
  "allowance": "",
  "amount": "5000.00",
  "artist_fee": false,
  "cancel_reason": "",
  "cancelled_by": null,
  "cancels": null,
  "category": null,
  "category_name": null,
  "counterparty": "",
  "created_at": "2026-11-28T21:42:37.143825+01:00",
  "date": "2026-09-15",
  "deletable": false,
  "department": null,
  "department_name": null,
  "display_number": "2026-0050",
  "earmark": null,
  "earmark_name": null,
  "fixed": true,
  "id": 7390,
  "input_tax_share": 100,
  "invoice": null,
  "kind": "transfer",
  "kind_label": "Umbuchung",
  "member_name": null,
  "membership": null,
  "number": 50,
  "partner": null,
  "partner_name": null,
  "project": null,
  "project_name": null,
  "receipts": [],
  "reference": "",
  "split": null,
  "tax_area": "",
  "text": "Rücklage Schützenfest",
  "to_account": 374,
  "to_account_name": "Sparkonto Rücklage",
  "vat_rate": "",
  "version": 1,
  "year": 2026
 }
]

export const buchungen: (Page<Booking>)[] = [
 {
  "count": 73,
  "next": "http://testserver/api/orgs/3092/finance/bookings/?page=2&page_size=25",
  "previous": null,
  "results": [
   {
    "account": 372,
    "account_name": "Girokonto",
    "allowance": "",
    "amount": "300.00",
    "artist_fee": false,
    "cancel_reason": "",
    "cancelled_by": null,
    "cancels": null,
    "category": 1497,
    "category_name": "Bankgebühren",
    "counterparty": "",
    "created_at": "2026-11-28T21:42:40.803376+01:00",
    "date": "2026-12-03",
    "deletable": true,
    "department": null,
    "department_name": null,
    "display_number": "2026-0062",
    "earmark": null,
    "earmark_name": null,
    "fixed": false,
    "id": 7402,
    "input_tax_share": 100,
    "invoice": null,
    "kind": "expense",
    "kind_label": "Ausgabe",
    "member_name": null,
    "membership": null,
    "number": 62,
    "partner": null,
    "partner_name": null,
    "project": null,
    "project_name": null,
    "receipts": [],
    "reference": "",
    "split": null,
    "tax_area": "ideal",
    "text": "Miete Festzelt",
    "to_account": null,
    "to_account_name": null,
    "vat_rate": "",
    "version": 1,
    "year": 2026
   },
   {
    "account": 373,
    "account_name": "Barkasse",
    "allowance": "",
    "amount": "10.00",
    "artist_fee": false,
    "cancel_reason": "",
    "cancelled_by": null,
    "cancels": null,
    "category": 1488,
    "category_name": "Mitgliedsbeiträge",
    "counterparty": "Anke Annahmer",
    "created_at": "2026-11-28T21:42:47.906362+01:00",
    "date": "2026-11-28",
    "deletable": false,
    "department": null,
    "department_name": null,
    "display_number": "2026-0074",
    "earmark": null,
    "earmark_name": null,
    "fixed": false,
    "id": 7414,
    "input_tax_share": 100,
    "invoice": {
     "id": 6,
     "number": "R2026-0001"
    },
    "kind": "income",
    "kind_label": "Einnahme",
    "member_name": "Annahmer, Anke",
    "membership": 30550,
    "number": 74,
    "partner": null,
    "partner_name": null,
    "project": null,
    "project_name": null,
    "receipts": [
     {
      "content_type": "application/pdf",
      "created_at": "2026-11-28T21:42:47.944977+01:00",
      "einvoice": {},
      "hidden_at": null,
      "hidden_reason": "",
      "id": 67,
      "name": "Quittung-2026-0074.pdf",
      "size": 3320
     }
    ],
    "reference": "R2026-0001",
    "split": null,
    "tax_area": "ideal",
    "text": "Zahlung R2026-0001 Anke Annahmer",
    "to_account": null,
    "to_account_name": null,
    "vat_rate": "",
    "version": 1,
    "year": 2026
   },
   {
    "account": 373,
    "account_name": "Barkasse",
    "allowance": "",
    "amount": "25.00",
    "artist_fee": false,
    "cancel_reason": "Irrtum",
    "cancelled_by": null,
    "cancels": {
     "id": 7412,
     "number": "2026-0072"
    },
    "category": 1488,
    "category_name": "Mitgliedsbeiträge",
    "counterparty": "Erika Muster",
    "created_at": "2026-11-28T21:42:47.582936+01:00",
    "date": "2026-11-28",
    "deletable": false,
    "department": null,
    "department_name": null,
    "display_number": "2026-0073",
    "earmark": null,
    "earmark_name": null,
    "fixed": false,
    "id": 7413,
    "input_tax_share": 100,
    "invoice": null,
    "kind": "expense",
    "kind_label": "Ausgabe",
    "member_name": null,
    "membership": null,
    "number": 73,
    "partner": null,
    "partner_name": null,
    "project": null,
    "project_name": null,
    "receipts": [
     {
      "content_type": "application/pdf",
      "created_at": "2026-11-28T21:42:47.607577+01:00",
      "einvoice": {},
      "hidden_at": null,
      "hidden_reason": "",
      "id": 66,
      "name": "Quittung-2026-0072-Storno.pdf",
      "size": 3349
     }
    ],
    "reference": "2026-0072",
    "split": null,
    "tax_area": "ideal",
    "text": "Storno Quittung 2026-0072: Irrtum",
    "to_account": null,
    "to_account_name": null,
    "vat_rate": "",
    "version": 1,
    "year": 2026
   },
   {
    "account": 373,
    "account_name": "Barkasse",
    "allowance": "",
    "amount": "25.00",
    "artist_fee": false,
    "cancel_reason": "",
    "cancelled_by": {
     "date": "2026-11-28",
     "id": 7413,
     "number": "2026-0073",
     "reason": "Irrtum"
    },
    "cancels": null,
    "category": 1488,
    "category_name": "Mitgliedsbeiträge",
    "counterparty": "Erika Muster",
    "created_at": "2026-11-28T21:42:47.504862+01:00",
    "date": "2026-11-28",
    "deletable": false,
    "department": null,
    "department_name": null,
    "display_number": "2026-0072",
    "earmark": null,
    "earmark_name": null,
    "fixed": false,
    "id": 7412,
    "input_tax_share": 100,
    "invoice": null,
    "kind": "income",
    "kind_label": "Einnahme",
    "member_name": null,
    "membership": null,
    "number": 72,
    "partner": null,
    "partner_name": null,
    "project": null,
    "project_name": null,
    "receipts": [
     {
      "content_type": "application/pdf",
      "created_at": "2026-11-28T21:42:47.535815+01:00",
      "einvoice": {},
      "hidden_at": null,
      "hidden_reason": "",
      "id": 65,
      "name": "Quittung-2026-0072.pdf",
      "size": 3244
     }
    ],
    "reference": "Quittung",
    "split": null,
    "tax_area": "ideal",
    "text": "Pfand",
    "to_account": null,
    "to_account_name": null,
    "vat_rate": "",
    "version": 1,
    "year": 2026
   },
   {
    "account": 373,
    "account_name": "Barkasse",
    "allowance": "",
    "amount": "25.00",
    "artist_fee": false,
    "cancel_reason": "",
    "cancelled_by": null,
    "cancels": null,
    "category": 1488,
    "category_name": "Mitgliedsbeiträge",
    "counterparty": "Erika Muster",
    "created_at": "2026-11-28T21:42:47.058508+01:00",
    "date": "2026-11-28",
    "deletable": false,
    "department": null,
    "department_name": null,
    "display_number": "2026-0071",
    "earmark": null,
    "earmark_name": null,
    "fixed": false,
    "id": 7411,
    "input_tax_share": 100,
    "invoice": null,
    "kind": "income",
    "kind_label": "Einnahme",
    "member_name": "Annahmer, Anke",
    "membership": 30550,
    "number": 71,
    "partner": null,
    "partner_name": null,
    "project": 140,
    "project_name": "Schützenfest 2026",
    "receipts": [
     {
      "content_type": "application/pdf",
      "created_at": "2026-11-28T21:42:47.090282+01:00",
      "einvoice": {},
      "hidden_at": null,
      "hidden_reason": "",
      "id": 64,
      "name": "Quittung-2026-0071.pdf",
      "size": 3289
     }
    ],
    "reference": "Quittung",
    "split": null,
    "tax_area": "ideal",
    "text": "Standgebühr",
    "to_account": null,
    "to_account_name": null,
    "vat_rate": "19",
    "version": 1,
    "year": 2026
   },
   {
    "account": 372,
    "account_name": "Girokonto",
    "allowance": "",
    "amount": "40.00",
    "artist_fee": false,
    "cancel_reason": "",
    "cancelled_by": null,
    "cancels": null,
    "category": 1500,
    "category_name": "Sonderausgaben",
    "counterparty": "",
    "created_at": "2026-11-28T21:42:41.102534+01:00",
    "date": "2026-11-28",
    "deletable": true,
    "department": 3093,
    "department_name": "Gren",
    "display_number": "2026-0066",
    "earmark": null,
    "earmark_name": null,
    "fixed": false,
    "id": 7406,
    "input_tax_share": 100,
    "invoice": null,
    "kind": "expense",
    "kind_label": "Ausgabe",
    "member_name": null,
    "membership": null,
    "number": 66,
    "partner": null,
    "partner_name": null,
    "project": null,
    "project_name": null,
    "receipts": [],
    "reference": "",
    "split": null,
    "tax_area": "",
    "text": "Blumen",
    "to_account": null,
    "to_account_name": null,
    "vat_rate": "",
    "version": 1,
    "year": 2026
   },
   {
    "account": 372,
    "account_name": "Girokonto",
    "allowance": "",
    "amount": "20.00",
    "artist_fee": false,
    "cancel_reason": "",
    "cancelled_by": null,
    "cancels": null,
    "category": 1498,
    "category_name": "Bürobedarf und Porto",
    "counterparty": "Musterdruck GmbH",
    "created_at": "2026-11-28T21:42:40.682965+01:00",
    "date": "2026-11-28",
    "deletable": true,
    "department": null,
    "department_name": null,
    "display_number": "2026-0061",
    "earmark": 16,
    "earmark_name": "Jugendarbeit",
    "fixed": false,
    "id": 7401,
    "input_tax_share": 100,
    "invoice": null,
    "kind": "expense",
    "kind_label": "Ausgabe",
    "member_name": null,
    "membership": null,
    "number": 61,
    "partner": 15,
    "partner_name": "Musterdruck GmbH",
    "project": null,
    "project_name": null,
    "receipts": [],
    "reference": "",
    "split": {
     "is_lead": false,
     "lead": {
      "id": 7400,
      "number": "2026-0060"
     },
     "parts": [
      {
       "amount": "20.00",
       "id": 7401,
       "number": "2026-0061"
      }
     ]
    },
    "tax_area": "ideal",
    "text": "Versand",
    "to_account": null,
    "to_account_name": null,
    "vat_rate": "",
    "version": 1,
    "year": 2026
   },
   {
    "account": 372,
    "account_name": "Girokonto",
    "allowance": "",
    "amount": "100.00",
    "artist_fee": false,
    "cancel_reason": "",
    "cancelled_by": null,
    "cancels": null,
    "category": 1497,
    "category_name": "Bankgebühren",
    "counterparty": "Musterdruck GmbH",
    "created_at": "2026-11-28T21:42:40.516601+01:00",
    "date": "2026-11-28",
    "deletable": false,
    "department": null,
    "department_name": null,
    "display_number": "2026-0060",
    "earmark": 16,
    "earmark_name": "Jugendarbeit",
    "fixed": false,
    "id": 7400,
    "input_tax_share": 100,
    "invoice": null,
    "kind": "expense",
    "kind_label": "Ausgabe",
    "member_name": null,
    "membership": null,
    "number": 60,
    "partner": 15,
    "partner_name": "Musterdruck GmbH",
    "project": null,
    "project_name": null,
    "receipts": [
     {
      "content_type": "image/jpeg",
      "created_at": "2026-11-27T21:42:40.587837+01:00",
      "einvoice": {},
      "hidden_at": "2026-11-28T21:42:40.601999+01:00",
      "hidden_reason": "falsche Datei, richtiger Beleg folgt",
      "id": 63,
      "name": "foto.jpg",
      "size": 8228
     },
     {
      "content_type": "image/jpeg",
      "created_at": "2026-11-28T21:42:40.555650+01:00",
      "einvoice": {},
      "hidden_at": null,
      "hidden_reason": "",
      "id": 62,
      "name": "foto.jpg",
      "size": 8228
     }
    ],
    "reference": "",
    "split": {
     "is_lead": true,
     "lead": {
      "id": 7400,
      "number": "2026-0060"
     },
     "parts": [
      {
       "amount": "20.00",
       "id": 7401,
       "number": "2026-0061"
      }
     ]
    },
    "tax_area": "ideal",
    "text": "Druck",
    "to_account": null,
    "to_account_name": null,
    "vat_rate": "",
    "version": 1,
    "year": 2026
   },
   {
    "account": 372,
    "account_name": "Girokonto",
    "allowance": "",
    "amount": "5000.00",
    "artist_fee": false,
    "cancel_reason": "",
    "cancelled_by": null,
    "cancels": null,
    "category": null,
    "category_name": null,
    "counterparty": "",
    "created_at": "2026-11-28T21:42:37.143825+01:00",
    "date": "2026-09-15",
    "deletable": false,
    "department": null,
    "department_name": null,
    "display_number": "2026-0050",
    "earmark": null,
    "earmark_name": null,
    "fixed": true,
    "id": 7390,
    "input_tax_share": 100,
    "invoice": null,
    "kind": "transfer",
    "kind_label": "Umbuchung",
    "member_name": null,
    "membership": null,
    "number": 50,
    "partner": null,
    "partner_name": null,
    "project": null,
    "project_name": null,
    "receipts": [],
    "reference": "",
    "split": null,
    "tax_area": "",
    "text": "Rücklage Schützenfest",
    "to_account": 374,
    "to_account_name": "Sparkonto Rücklage",
    "vat_rate": "",
    "version": 1,
    "year": 2026
   }
  ]
 },
 {
  "count": 73,
  "next": "http://testserver/api/orgs/3092/finance/bookings/?page=3&page_size=25",
  "previous": "http://testserver/api/orgs/3092/finance/bookings/?page_size=25",
  "results": []
 }
]

export const einstellungen: (FinanceSettings)[] = [
 {
  "auto_locked_until": "2026-09-30",
  "board_pay_allowed": false,
  "can_edit": true,
  "can_edit_four_eyes": true,
  "cash_counts_enabled": true,
  "current_label": "2026",
  "current_year": 2026,
  "datev_account_length": 4,
  "datev_chart": "",
  "datev_client": "12345",
  "datev_consultant": "1234567",
  "datev_enabled": true,
  "fiscal_start_day": 1,
  "fiscal_start_month": 1,
  "locked_until": "2026-10-31",
  "reopen_four_eyes": false,
  "reserves_enabled": true,
  "tax_areas": [
   {
    "label": "ideeller Bereich",
    "value": "ideal"
   },
   {
    "label": "Vermögensverwaltung",
    "value": "assets"
   },
   {
    "label": "Zweckbetrieb",
    "value": "purpose"
   },
   {
    "label": "wirtschaftlicher Geschäftsbetrieb",
    "value": "business"
   }
  ],
  "tax_areas_enabled": true,
  "vat_flat_rate": false,
  "vat_period": "quarter",
  "vat_registered": false,
  "years": [
   {
    "label": "2026",
    "year": 2026
   }
  ]
 }
]

export const haushalt: (BudgetReport)[] = [
 {
  "budget": {
   "adopted_by": "Generalversammlung",
   "adopted_on": "2026-03-06",
   "id": 133,
   "note": "",
   "status": "adopted",
   "status_label": "beschlossen",
   "updated_at": "2026-11-28T20:42:39.887024+00:00",
   "version": 1
  },
  "elapsed_percent": 91,
  "end_date": "2026-12-31",
  "label": "2026",
  "lines": [
   {
    "actual": "12995.00",
    "amount": "11650.00",
    "category": 1488,
    "category_active": true,
    "category_name": "Mitgliedsbeiträge",
    "department": null,
    "department_name": null,
    "forecast": "12995.00",
    "id": 2225,
    "kind": "income",
    "note": "",
    "previous_actual": "0.00",
    "previous_plan": null
   },
   {
    "actual": "8805.50",
    "amount": "9250.00",
    "category": 1492,
    "category_active": true,
    "category_name": "Schützenfest Getränke",
    "department": null,
    "department_name": null,
    "forecast": "9250.00",
    "id": 2226,
    "kind": "income",
    "note": "",
    "previous_actual": "0.00",
    "previous_plan": null
   },
   {
    "actual": "4330.00",
    "amount": "3900.00",
    "category": 1491,
    "category_active": true,
    "category_name": "Schützenfest Festzelt",
    "department": null,
    "department_name": null,
    "forecast": "4330.00",
    "id": 2227,
    "kind": "income",
    "note": "",
    "previous_actual": "0.00",
    "previous_plan": null
   },
   {
    "actual": "1200.00",
    "amount": "1200.00",
    "category": 1489,
    "category_active": true,
    "category_name": "Spenden",
    "department": null,
    "department_name": null,
    "forecast": "1200.00",
    "id": 2228,
    "kind": "income",
    "note": "",
    "previous_actual": "0.00",
    "previous_plan": null
   },
   {
    "actual": "37.50",
    "amount": "50.00",
    "category": 1490,
    "category_active": true,
    "category_name": "Zinsen",
    "department": null,
    "department_name": null,
    "forecast": "50.00",
    "id": 2229,
    "kind": "income",
    "note": "",
    "previous_actual": "0.00",
    "previous_plan": null
   },
   {
    "actual": "6470.00",
    "amount": "7450.00",
    "category": 1491,
    "category_active": true,
    "category_name": "Schützenfest Festzelt",
    "department": null,
    "department_name": null,
    "forecast": "7450.00",
    "id": 2230,
    "kind": "expense",
    "note": "",
    "previous_actual": "0.00",
    "previous_plan": null
   },
   {
    "actual": "4215.60",
    "amount": "4850.00",
    "category": 1492,
    "category_active": true,
    "category_name": "Schützenfest Getränke",
    "department": null,
    "department_name": null,
    "forecast": "4850.00",
    "id": 2231,
    "kind": "expense",
    "note": "",
    "previous_actual": "0.00",
    "previous_plan": null
   },
   {
    "actual": "2200.00",
    "amount": "2200.00",
    "category": 1493,
    "category_active": true,
    "category_name": "Musik und Tambourkorps",
    "department": null,
    "department_name": null,
    "forecast": "2200.00",
    "id": 2232,
    "kind": "expense",
    "note": "",
    "previous_actual": "0.00",
    "previous_plan": null
   },
   {
    "actual": "1620.00",
    "amount": "1450.00",
    "category": 1494,
    "category_active": true,
    "category_name": "Saalmiete",
    "department": null,
    "department_name": null,
    "forecast": "1620.00",
    "id": 2233,
    "kind": "expense",
    "note": "",
    "previous_actual": "0.00",
    "previous_plan": null
   },
   {
    "actual": "1285.00",
    "amount": "1150.00",
    "category": 1493,
    "category_active": true,
    "category_name": "Musik und Tambourkorps",
    "department": 3114,
    "department_name": "Tambour",
    "forecast": "1285.00",
    "id": 2234,
    "kind": "expense",
    "note": "",
    "previous_actual": "0.00",
    "previous_plan": null
   },
   {
    "actual": "633.50",
    "amount": "550.00",
    "category": 1495,
    "category_active": true,
    "category_name": "Ehrungen und Orden",
    "department": null,
    "department_name": null,
    "forecast": "633.50",
    "id": 2235,
    "kind": "expense",
    "note": "",
    "previous_actual": "0.00",
    "previous_plan": null
   },
   {
    "actual": "612.40",
    "amount": "650.00",
    "category": 1496,
    "category_active": true,
    "category_name": "Versicherungen",
    "department": null,
    "department_name": null,
    "forecast": "650.00",
    "id": 2236,
    "kind": "expense",
    "note": "",
    "previous_actual": "0.00",
    "previous_plan": null
   },
   {
    "actual": "150.00",
    "amount": "150.00",
    "category": 1499,
    "category_active": true,
    "category_name": "Zuschüsse Korps und Züge",
    "department": 3093,
    "department_name": "Gren",
    "forecast": "150.00",
    "id": 2237,
    "kind": "expense",
    "note": "",
    "previous_actual": "0.00",
    "previous_plan": null
   },
   {
    "actual": "150.00",
    "amount": "150.00",
    "category": 1499,
    "category_active": true,
    "category_name": "Zuschüsse Korps und Züge",
    "department": 3097,
    "department_name": "Jäger",
    "forecast": "150.00",
    "id": 2238,
    "kind": "expense",
    "note": "",
    "previous_actual": "0.00",
    "previous_plan": null
   },
   {
    "actual": "150.00",
    "amount": "150.00",
    "category": 1499,
    "category_active": true,
    "category_name": "Zuschüsse Korps und Züge",
    "department": 3108,
    "department_name": "Reiter",
    "forecast": "150.00",
    "id": 2239,
    "kind": "expense",
    "note": "",
    "previous_actual": "0.00",
    "previous_plan": null
   },
   {
    "actual": "6644.70",
    "amount": "150.00",
    "category": 1497,
    "category_active": true,
    "category_name": "Bankgebühren",
    "department": null,
    "department_name": null,
    "forecast": "6644.70",
    "id": 2240,
    "kind": "expense",
    "note": "",
    "previous_actual": "0.00",
    "previous_plan": null
   },
   {
    "actual": "136.25",
    "amount": "100.00",
    "category": 1498,
    "category_active": true,
    "category_name": "Bürobedarf und Porto",
    "department": null,
    "department_name": null,
    "forecast": "136.25",
    "id": 2241,
    "kind": "expense",
    "note": "",
    "previous_actual": "0.00",
    "previous_plan": null
   }
  ],
  "phase": "current",
  "previous_has_budget": false,
  "previous_label": "2025",
  "start_date": "2026-01-01",
  "totals": {
   "expense": {
    "actual": "24382.45",
    "forecast": "26034.45",
    "plan": "19000.00",
    "previous_actual": "0.00",
    "previous_plan": "0.00"
   },
   "income": {
    "actual": "27368.00",
    "forecast": "27825.00",
    "plan": "26050.00",
    "previous_actual": "0.00",
    "previous_plan": "0.00"
   },
   "result": {
    "actual": "2985.55",
    "forecast": "1790.55",
    "plan": "7050.00",
    "previous_actual": "0.00",
    "previous_plan": "0.00"
   }
  },
  "unplanned": [
   {
    "actual": "40.00",
    "category": 1500,
    "category_name": "Sonderausgaben",
    "department": 3093,
    "department_name": "Gren",
    "kind": "expense"
   },
   {
    "actual": "75.00",
    "category": 1500,
    "category_name": "Sonderausgaben",
    "department": null,
    "department_name": null,
    "kind": "expense"
   }
  ],
  "year": 2026,
  "years": [
   {
    "label": "2027",
    "year": 2027
   },
   {
    "label": "2026",
    "year": 2026
   }
  ]
 },
 {
  "budget": {
   "adopted_by": "",
   "adopted_on": null,
   "id": 134,
   "note": "",
   "status": "draft",
   "status_label": "Entwurf",
   "updated_at": "2026-11-28T20:42:41.140842+00:00",
   "version": 1
  },
  "elapsed_percent": null,
  "end_date": "2027-12-31",
  "label": "2027",
  "lines": [
   {
    "actual": null,
    "amount": "11650.00",
    "category": 1488,
    "category_active": true,
    "category_name": "Mitgliedsbeiträge",
    "department": null,
    "department_name": null,
    "forecast": null,
    "id": 2242,
    "kind": "income",
    "note": "",
    "previous_actual": "12995.00",
    "previous_plan": "11650.00"
   },
   {
    "actual": null,
    "amount": "9250.00",
    "category": 1492,
    "category_active": true,
    "category_name": "Schützenfest Getränke",
    "department": null,
    "department_name": null,
    "forecast": null,
    "id": 2243,
    "kind": "income",
    "note": "",
    "previous_actual": "8805.50",
    "previous_plan": "9250.00"
   },
   {
    "actual": null,
    "amount": "3900.00",
    "category": 1491,
    "category_active": true,
    "category_name": "Schützenfest Festzelt",
    "department": null,
    "department_name": null,
    "forecast": null,
    "id": 2244,
    "kind": "income",
    "note": "",
    "previous_actual": "4330.00",
    "previous_plan": "3900.00"
   },
   {
    "actual": null,
    "amount": "1200.00",
    "category": 1489,
    "category_active": true,
    "category_name": "Spenden",
    "department": null,
    "department_name": null,
    "forecast": null,
    "id": 2245,
    "kind": "income",
    "note": "",
    "previous_actual": "1200.00",
    "previous_plan": "1200.00"
   },
   {
    "actual": null,
    "amount": "50.00",
    "category": 1490,
    "category_active": true,
    "category_name": "Zinsen",
    "department": null,
    "department_name": null,
    "forecast": null,
    "id": 2246,
    "kind": "income",
    "note": "",
    "previous_actual": "37.50",
    "previous_plan": "50.00"
   },
   {
    "actual": null,
    "amount": "7450.00",
    "category": 1491,
    "category_active": true,
    "category_name": "Schützenfest Festzelt",
    "department": null,
    "department_name": null,
    "forecast": null,
    "id": 2247,
    "kind": "expense",
    "note": "",
    "previous_actual": "6470.00",
    "previous_plan": "7450.00"
   },
   {
    "actual": null,
    "amount": "4850.00",
    "category": 1492,
    "category_active": true,
    "category_name": "Schützenfest Getränke",
    "department": null,
    "department_name": null,
    "forecast": null,
    "id": 2248,
    "kind": "expense",
    "note": "",
    "previous_actual": "4215.60",
    "previous_plan": "4850.00"
   },
   {
    "actual": null,
    "amount": "2200.00",
    "category": 1493,
    "category_active": true,
    "category_name": "Musik und Tambourkorps",
    "department": null,
    "department_name": null,
    "forecast": null,
    "id": 2249,
    "kind": "expense",
    "note": "",
    "previous_actual": "2200.00",
    "previous_plan": "2200.00"
   },
   {
    "actual": null,
    "amount": "1450.00",
    "category": 1494,
    "category_active": true,
    "category_name": "Saalmiete",
    "department": null,
    "department_name": null,
    "forecast": null,
    "id": 2250,
    "kind": "expense",
    "note": "",
    "previous_actual": "1620.00",
    "previous_plan": "1450.00"
   },
   {
    "actual": null,
    "amount": "1150.00",
    "category": 1493,
    "category_active": true,
    "category_name": "Musik und Tambourkorps",
    "department": 3114,
    "department_name": "Tambour",
    "forecast": null,
    "id": 2251,
    "kind": "expense",
    "note": "",
    "previous_actual": "1285.00",
    "previous_plan": "1150.00"
   },
   {
    "actual": null,
    "amount": "550.00",
    "category": 1495,
    "category_active": true,
    "category_name": "Ehrungen und Orden",
    "department": null,
    "department_name": null,
    "forecast": null,
    "id": 2252,
    "kind": "expense",
    "note": "",
    "previous_actual": "633.50",
    "previous_plan": "550.00"
   },
   {
    "actual": null,
    "amount": "650.00",
    "category": 1496,
    "category_active": true,
    "category_name": "Versicherungen",
    "department": null,
    "department_name": null,
    "forecast": null,
    "id": 2253,
    "kind": "expense",
    "note": "",
    "previous_actual": "612.40",
    "previous_plan": "650.00"
   },
   {
    "actual": null,
    "amount": "150.00",
    "category": 1499,
    "category_active": true,
    "category_name": "Zuschüsse Korps und Züge",
    "department": 3093,
    "department_name": "Gren",
    "forecast": null,
    "id": 2254,
    "kind": "expense",
    "note": "",
    "previous_actual": "150.00",
    "previous_plan": "150.00"
   },
   {
    "actual": null,
    "amount": "150.00",
    "category": 1499,
    "category_active": true,
    "category_name": "Zuschüsse Korps und Züge",
    "department": 3097,
    "department_name": "Jäger",
    "forecast": null,
    "id": 2255,
    "kind": "expense",
    "note": "",
    "previous_actual": "150.00",
    "previous_plan": "150.00"
   },
   {
    "actual": null,
    "amount": "150.00",
    "category": 1499,
    "category_active": true,
    "category_name": "Zuschüsse Korps und Züge",
    "department": 3108,
    "department_name": "Reiter",
    "forecast": null,
    "id": 2256,
    "kind": "expense",
    "note": "",
    "previous_actual": "150.00",
    "previous_plan": "150.00"
   },
   {
    "actual": null,
    "amount": "150.00",
    "category": 1497,
    "category_active": true,
    "category_name": "Bankgebühren",
    "department": null,
    "department_name": null,
    "forecast": null,
    "id": 2257,
    "kind": "expense",
    "note": "",
    "previous_actual": "6644.70",
    "previous_plan": "150.00"
   },
   {
    "actual": null,
    "amount": "100.00",
    "category": 1498,
    "category_active": true,
    "category_name": "Bürobedarf und Porto",
    "department": null,
    "department_name": null,
    "forecast": null,
    "id": 2258,
    "kind": "expense",
    "note": "",
    "previous_actual": "136.25",
    "previous_plan": "100.00"
   }
  ],
  "phase": "future",
  "previous_has_budget": true,
  "previous_label": "2026",
  "start_date": "2027-01-01",
  "totals": {
   "expense": {
    "actual": null,
    "forecast": null,
    "plan": "19000.00",
    "previous_actual": "24267.45",
    "previous_plan": "19000.00"
   },
   "income": {
    "actual": null,
    "forecast": null,
    "plan": "26050.00",
    "previous_actual": "27368.00",
    "previous_plan": "26050.00"
   },
   "result": {
    "actual": null,
    "forecast": null,
    "plan": "7050.00",
    "previous_actual": "3100.55",
    "previous_plan": "7050.00"
   }
  },
  "unplanned": [],
  "year": 2027,
  "years": [
   {
    "label": "2027",
    "year": 2027
   },
   {
    "label": "2026",
    "year": 2026
   }
  ]
 }
]

export const kassenpruefung: (CashAudit)[] = [
 {
  "access": [
   {
    "name": "Schreiber, Sonja",
    "until": "2027-02-26"
   }
  ],
  "accounts": [
   {
    "account": 372,
    "book_balance": "4454.17",
    "checked_at": "2026-11-28T20:42:46.604060Z",
    "checked_by": "Sonja Schreiber",
    "difference": "-4354.17",
    "id": 40,
    "kind": "bank",
    "name": "Girokonto",
    "note": "Auszug fehlt",
    "statement_balance": "100.00"
   },
   {
    "account": 373,
    "book_balance": "2264.25",
    "checked_at": "2026-11-28T20:42:46.660973Z",
    "checked_by": "Sonja Schreiber",
    "difference": "-2164.25",
    "id": 41,
    "kind": "cash",
    "name": "Barkasse",
    "note": "Auszug fehlt",
    "statement_balance": "100.00"
   },
   {
    "account": 374,
    "book_balance": "20037.50",
    "checked_at": "2026-11-28T20:42:46.717994Z",
    "checked_by": "Sonja Schreiber",
    "difference": "-19937.50",
    "id": 42,
    "kind": "savings",
    "name": "Sparkonto Rücklage",
    "note": "Auszug fehlt",
    "statement_balance": "100.00"
   }
  ],
  "auditors": "Petra Prüfer, Karl Kasse",
  "can_audit": false,
  "can_manage": true,
  "checks": [
   {
    "key": "receipts",
    "label": "Belege vollständig und geordnet",
    "note": "",
    "result": "ok"
   },
   {
    "key": "numbering",
    "label": "Buchungen lückenlos nummeriert",
    "note": "",
    "result": "ok"
   },
   {
    "key": "accounts",
    "label": "Kontenstände stimmen mit den Kontoauszügen überein",
    "note": "",
    "result": "ok"
   },
   {
    "key": "cash",
    "label": "Barkasse gezählt, Bestand stimmt mit dem Kassenbuch überein",
    "note": "",
    "result": "ok"
   },
   {
    "key": "reserves",
    "label": "Rücklagen nachvollziehbar gebildet und verwendet",
    "note": "",
    "result": "ok"
   },
   {
    "key": "donations",
    "label": "Zuwendungsbestätigungen passen zu den Spenden",
    "note": "",
    "result": "ok"
   },
   {
    "key": "allowances",
    "label": "Aufwandsvergütungen innerhalb der Freibeträge",
    "note": "",
    "result": "ok"
   },
   {
    "key": "purpose",
    "label": "Ausgaben im Rahmen der Satzungszwecke",
    "note": "",
    "result": "ok"
   }
  ],
  "closed_at": "2026-11-28T21:42:46.852021+01:00",
  "due_on": "2026-12-28",
  "facts": {
   "bookings": 73,
   "cash_counts": 0,
   "closed": false,
   "gap_count": 1,
   "gaps": [
    "2026-0067"
   ],
   "without_receipt": 61
  },
  "findings": "",
  "id": 14,
  "label": "2026",
  "meeting": 247,
  "meeting_title": "Generalversammlung (06.03.2027)",
  "open_points": 0,
  "recommendation": "notes",
  "recommendation_label": "Entlastung mit Anmerkungen empfohlen",
  "sample_size": 20,
  "samples": [
   {
    "account": "Girokonto",
    "amount": "180.00",
    "booking": 7341,
    "category": "Saalmiete",
    "checked_at": "2026-11-28T20:42:42.451098Z",
    "checked_by": "Sonja Schreiber",
    "counterparty": "Gaststätte Zur Linde (erfunden)",
    "date": "2026-01-05",
    "id": 509,
    "kind": "expense",
    "kind_label": "Ausgabe",
    "note": "",
    "number": "2026-0001",
    "receipts": [],
    "result": "ok",
    "text": "Saalmiete Vereinslokal"
   },
   {
    "account": "Girokonto",
    "amount": "200.00",
    "booking": 7342,
    "category": "",
    "checked_at": "2026-11-28T20:42:42.521805Z",
    "checked_by": "Sonja Schreiber",
    "counterparty": "",
    "date": "2026-01-08",
    "id": 513,
    "kind": "transfer",
    "kind_label": "Umbuchung",
    "note": "",
    "number": "2026-0002",
    "receipts": [],
    "result": "ok",
    "text": "Bargeldabhebung für die Barkasse"
   },
   {
    "account": "Barkasse",
    "amount": "23.80",
    "booking": 7343,
    "category": "Bürobedarf und Porto",
    "checked_at": "2026-11-28T20:42:42.592722Z",
    "checked_by": "Sonja Schreiber",
    "counterparty": "",
    "date": "2026-01-09",
    "id": 520,
    "kind": "expense",
    "kind_label": "Ausgabe",
    "note": "",
    "number": "2026-0003",
    "receipts": [],
    "result": "ok",
    "text": "Briefmarken Einladungen"
   },
   {
    "account": "Girokonto",
    "amount": "250.00",
    "booking": 7344,
    "category": "Spenden",
    "checked_at": "2026-11-28T20:42:42.663263Z",
    "checked_by": "Sonja Schreiber",
    "counterparty": "",
    "date": "2026-01-12",
    "id": 495,
    "kind": "income",
    "kind_label": "Einnahme",
    "note": "",
    "number": "2026-0004",
    "receipts": [],
    "result": "ok",
    "text": "Spende Neujahrsempfang"
   },
   {
    "account": "Girokonto",
    "amount": "612.40",
    "booking": 7345,
    "category": "Versicherungen",
    "checked_at": "2026-11-28T20:42:42.734396Z",
    "checked_by": "Sonja Schreiber",
    "counterparty": "Beispiel Versicherung AG (erfunden)",
    "date": "2026-01-20",
    "id": 518,
    "kind": "expense",
    "kind_label": "Ausgabe",
    "note": "",
    "number": "2026-0005",
    "receipts": [],
    "result": "ok",
    "text": "Vereinshaftpflicht und Unfall"
   },
   {
    "account": "Girokonto",
    "amount": "12.93",
    "booking": 7346,
    "category": "Bankgebühren",
    "checked_at": "2026-11-28T20:42:42.810956Z",
    "checked_by": "Sonja Schreiber",
    "counterparty": "Musterbank (erfunden)",
    "date": "2026-01-28",
    "id": 507,
    "kind": "expense",
    "kind_label": "Ausgabe",
    "note": "",
    "number": "2026-0006",
    "receipts": [],
    "result": "ok",
    "text": "Kontoführungsgebühren"
   },
   {
    "account": "Barkasse",
    "amount": "41.15",
    "booking": 7347,
    "category": "Bürobedarf und Porto",
    "checked_at": "2026-11-28T20:42:42.881626Z",
    "checked_by": "Sonja Schreiber",
    "counterparty": "",
    "date": "2026-02-03",
    "id": 530,
    "kind": "expense",
    "kind_label": "Ausgabe",
    "note": "",
    "number": "2026-0007",
    "receipts": [],
    "result": "ok",
    "text": "Druckerpapier und Toner"
   },
   {
    "account": "Girokonto",
    "amount": "180.00",
    "booking": 7348,
    "category": "Saalmiete",
    "checked_at": "2026-11-28T20:42:42.953765Z",
    "checked_by": "Sonja Schreiber",
    "counterparty": "Gaststätte Zur Linde (erfunden)",
    "date": "2026-02-05",
    "id": 488,
    "kind": "expense",
    "kind_label": "Ausgabe",
    "note": "",
    "number": "2026-0008",
    "receipts": [],
    "result": "ok",
    "text": "Saalmiete Vereinslokal"
   },
   {
    "account": "Girokonto",
    "amount": "6840.00",
    "booking": 7349,
    "category": "Mitgliedsbeiträge",
    "checked_at": "2026-11-28T20:42:43.021521Z",
    "checked_by": "Sonja Schreiber",
    "counterparty": "",
    "date": "2026-02-15",
    "id": 506,
    "kind": "income",
    "kind_label": "Einnahme",
    "note": "",
    "number": "2026-0009",
    "receipts": [],
    "result": "ok",
    "text": "Beitragseinzug Lastschrift A–K"
   },
   {
    "account": "Girokonto",
    "amount": "5760.00",
    "booking": 7350,
    "category": "Mitgliedsbeiträge",
    "checked_at": "2026-11-28T20:42:43.109317Z",
    "checked_by": "Sonja Schreiber",
    "counterparty": "",
    "date": "2026-02-16",
    "id": 521,
    "kind": "income",
    "kind_label": "Einnahme",
    "note": "",
    "number": "2026-0010",
    "receipts": [],
    "result": "ok",
    "text": "Beitragseinzug Lastschrift L–Z"
   },
   {
    "account": "Girokonto",
    "amount": "13.19",
    "booking": 7351,
    "category": "Bankgebühren",
    "checked_at": "2026-11-28T20:42:43.176334Z",
    "checked_by": "Sonja Schreiber",
    "counterparty": "Musterbank (erfunden)",
    "date": "2026-02-28",
    "id": 528,
    "kind": "expense",
    "kind_label": "Ausgabe",
    "note": "",
    "number": "2026-0011",
    "receipts": [],
    "result": "ok",
    "text": "Kontoführungsgebühren"
   },
   {
    "account": "Girokonto",
    "amount": "72.00",
    "booking": 7352,
    "category": "Mitgliedsbeiträge",
    "checked_at": "2026-11-28T20:42:43.241172Z",
    "checked_by": "Sonja Schreiber",
    "counterparty": "Jakob Schablonenkamp",
    "date": "2026-03-04",
    "id": 496,
    "kind": "income",
    "kind_label": "Einnahme",
    "note": "",
    "number": "2026-0012",
    "receipts": [],
    "result": "ok",
    "text": "Mitgliedsbeitrag Überweisung Jakob Schablonenkamp"
   },
   {
    "account": "Girokonto",
    "amount": "180.00",
    "booking": 7353,
    "category": "Saalmiete",
    "checked_at": "2026-11-28T20:42:43.306868Z",
    "checked_by": "Sonja Schreiber",
    "counterparty": "Gaststätte Zur Linde (erfunden)",
    "date": "2026-03-05",
    "id": 529,
    "kind": "expense",
    "kind_label": "Ausgabe",
    "note": "",
    "number": "2026-0013",
    "receipts": [],
    "result": "ok",
    "text": "Saalmiete Vereinslokal"
   },
   {
    "account": "Girokonto",
    "amount": "3.50",
    "booking": 7354,
    "category": "Bankgebühren",
    "checked_at": "2026-11-28T20:42:43.375204Z",
    "checked_by": "Sonja Schreiber",
    "counterparty": "Viktor Probst-Erfunden",
    "date": "2026-03-11",
    "id": 493,
    "kind": "expense",
    "kind_label": "Ausgabe",
    "note": "",
    "number": "2026-0014",
    "receipts": [],
    "result": "ok",
    "text": "Gebühr Rücklastschrift Beitrag Viktor Probst-Erfunden"
   },
   {
    "account": "Girokonto",
    "amount": "72.00",
    "booking": 7355,
    "category": "Mitgliedsbeiträge",
    "checked_at": "2026-11-28T20:42:43.433505Z",
    "checked_by": "Sonja Schreiber",
    "counterparty": "Jakob Pseudonymer",
    "date": "2026-03-18",
    "id": 486,
    "kind": "income",
    "kind_label": "Einnahme",
    "note": "",
    "number": "2026-0015",
    "receipts": [],
    "result": "ok",
    "text": "Mitgliedsbeitrag Überweisung Jakob Pseudonymer"
   },
   {
    "account": "Girokonto",
    "amount": "150.00",
    "booking": 7356,
    "category": "Zuschüsse Korps und Züge",
    "checked_at": "2026-11-28T20:42:43.492496Z",
    "checked_by": "Sonja Schreiber",
    "counterparty": "",
    "date": "2026-03-21",
    "id": 514,
    "kind": "expense",
    "kind_label": "Ausgabe",
    "note": "",
    "number": "2026-0016",
    "receipts": [],
    "result": "ok",
    "text": "Zuschuss Zugabend Grenadierkorps"
   },
   {
    "account": "Girokonto",
    "amount": "11.53",
    "booking": 7357,
    "category": "Bankgebühren",
    "checked_at": "2026-11-28T20:42:43.551470Z",
    "checked_by": "Sonja Schreiber",
    "counterparty": "Musterbank (erfunden)",
    "date": "2026-03-28",
    "id": 516,
    "kind": "expense",
    "kind_label": "Ausgabe",
    "note": "",
    "number": "2026-0017",
    "receipts": [],
    "result": "ok",
    "text": "Kontoführungsgebühren"
   },
   {
    "account": "Girokonto",
    "amount": "180.00",
    "booking": 7358,
    "category": "Saalmiete",
    "checked_at": "2026-11-28T20:42:43.616115Z",
    "checked_by": "Sonja Schreiber",
    "counterparty": "Gaststätte Zur Linde (erfunden)",
    "date": "2026-04-05",
    "id": 501,
    "kind": "expense",
    "kind_label": "Ausgabe",
    "note": "",
    "number": "2026-0018",
    "receipts": [],
    "result": "ok",
    "text": "Saalmiete Vereinslokal"
   },
   {
    "account": "Girokonto",
    "amount": "72.00",
    "booking": 7359,
    "category": "Mitgliedsbeiträge",
    "checked_at": "2026-11-28T20:42:43.675271Z",
    "checked_by": "Sonja Schreiber",
    "counterparty": "Britta Musterfeld",
    "date": "2026-04-09",
    "id": 504,
    "kind": "income",
    "kind_label": "Einnahme",
    "note": "",
    "number": "2026-0019",
    "receipts": [],
    "result": "ok",
    "text": "Mitgliedsbeitrag Überweisung Britta Musterfeld"
   },
   {
    "account": "Girokonto",
    "amount": "420.00",
    "booking": 7360,
    "category": "Musik und Tambourkorps",
    "checked_at": "2026-11-28T20:42:43.733628Z",
    "checked_by": "Sonja Schreiber",
    "counterparty": "",
    "date": "2026-04-14",
    "id": 522,
    "kind": "expense",
    "kind_label": "Ausgabe",
    "note": "",
    "number": "2026-0020",
    "receipts": [],
    "result": "ok",
    "text": "Notenmaterial Tambourkorps"
   },
   {
    "account": "Barkasse",
    "amount": "18.90",
    "booking": 7361,
    "category": "Bürobedarf und Porto",
    "checked_at": "2026-11-28T20:42:43.791301Z",
    "checked_by": "Sonja Schreiber",
    "counterparty": "",
    "date": "2026-04-27",
    "id": 485,
    "kind": "expense",
    "kind_label": "Ausgabe",
    "note": "",
    "number": "2026-0021",
    "receipts": [],
    "result": "ok",
    "text": "Porto Jahreshauptversammlung"
   },
   {
    "account": "Girokonto",
    "amount": "12.51",
    "booking": 7362,
    "category": "Bankgebühren",
    "checked_at": "2026-11-28T20:42:43.855071Z",
    "checked_by": "Sonja Schreiber",
    "counterparty": "Musterbank (erfunden)",
    "date": "2026-04-28",
    "id": 477,
    "kind": "expense",
    "kind_label": "Ausgabe",
    "note": "",
    "number": "2026-0022",
    "receipts": [],
    "result": "ok",
    "text": "Kontoführungsgebühren"
   },
   {
    "account": "Girokonto",
    "amount": "180.00",
    "booking": 7363,
    "category": "Saalmiete",
    "checked_at": "2026-11-28T20:42:43.911649Z",
    "checked_by": "Sonja Schreiber",
    "counterparty": "Gaststätte Zur Linde (erfunden)",
    "date": "2026-05-05",
    "id": 482,
    "kind": "expense",
    "kind_label": "Ausgabe",
    "note": "",
    "number": "2026-0023",
    "receipts": [],
    "result": "ok",
    "text": "Saalmiete Vereinslokal"
   },
   {
    "account": "Girokonto",
    "amount": "500.00",
    "booking": 7364,
    "category": "Spenden",
    "checked_at": "2026-11-28T20:42:43.969654Z",
    "checked_by": "Sonja Schreiber",
    "counterparty": "Bäckerei am Markt (erfunden)",
    "date": "2026-05-08",
    "id": 525,
    "kind": "income",
    "kind_label": "Einnahme",
    "note": "",
    "number": "2026-0024",
    "receipts": [],
    "result": "ok",
    "text": "Spende Bäckerei am Markt (erfunden)"
   },
   {
    "account": "Girokonto",
    "amount": "72.00",
    "booking": 7365,
    "category": "Mitgliedsbeiträge",
    "checked_at": "2026-11-28T20:42:44.029419Z",
    "checked_by": "Sonja Schreiber",
    "counterparty": "Nils Probst-Erfunden",
    "date": "2026-05-22",
    "id": 479,
    "kind": "income",
    "kind_label": "Einnahme",
    "note": "",
    "number": "2026-0025",
    "receipts": [],
    "result": "ok",
    "text": "Mitgliedsbeitrag Überweisung Nils Probst-Erfunden"
   },
   {
    "account": "Girokonto",
    "amount": "13.27",
    "booking": 7366,
    "category": "Bankgebühren",
    "checked_at": "2026-11-28T20:42:44.099461Z",
    "checked_by": "Sonja Schreiber",
    "counterparty": "Musterbank (erfunden)",
    "date": "2026-05-28",
    "id": 508,
    "kind": "expense",
    "kind_label": "Ausgabe",
    "note": "",
    "number": "2026-0026",
    "receipts": [],
    "result": "ok",
    "text": "Kontoführungsgebühren"
   },
   {
    "account": "Girokonto",
    "amount": "348.50",
    "booking": 7367,
    "category": "Ehrungen und Orden",
    "checked_at": "2026-11-28T20:42:44.160442Z",
    "checked_by": "Sonja Schreiber",
    "counterparty": "Ordenmanufaktur Muster (erfunden)",
    "date": "2026-05-30",
    "id": 510,
    "kind": "expense",
    "kind_label": "Ausgabe",
    "note": "",
    "number": "2026-0027",
    "receipts": [],
    "result": "ok",
    "text": "Orden und Ehrennadeln"
   },
   {
    "account": "Girokonto",
    "amount": "72.00",
    "booking": 7368,
    "category": "Mitgliedsbeiträge",
    "checked_at": "2026-11-28T20:42:44.220178Z",
    "checked_by": "Sonja Schreiber",
    "counterparty": "Theresa Musterkötter",
    "date": "2026-06-03",
    "id": 474,
    "kind": "income",
    "kind_label": "Einnahme",
    "note": "",
    "number": "2026-0028",
    "receipts": [],
    "result": "ok",
    "text": "Mitgliedsbeitrag Überweisung Theresa Musterkötter"
   },
   {
    "account": "Girokonto",
    "amount": "180.00",
    "booking": 7369,
    "category": "Saalmiete",
    "checked_at": "2026-11-28T20:42:44.279385Z",
    "checked_by": "Sonja Schreiber",
    "counterparty": "Gaststätte Zur Linde (erfunden)",
    "date": "2026-06-05",
    "id": 489,
    "kind": "expense",
    "kind_label": "Ausgabe",
    "note": "",
    "number": "2026-0029",
    "receipts": [],
    "result": "ok",
    "text": "Saalmiete Vereinslokal"
   },
   {
    "account": "Girokonto",
    "amount": "150.00",
    "booking": 7370,
    "category": "Zuschüsse Korps und Züge",
    "checked_at": "2026-11-28T20:42:44.344885Z",
    "checked_by": "Sonja Schreiber",
    "counterparty": "",
    "date": "2026-06-12",
    "id": 490,
    "kind": "expense",
    "kind_label": "Ausgabe",
    "note": "",
    "number": "2026-0030",
    "receipts": [],
    "result": "ok",
    "text": "Zuschuss Zugabend Jägerkorps"
   },
   {
    "account": "Girokonto",
    "amount": "2500.00",
    "booking": 7371,
    "category": "Schützenfest Festzelt",
    "checked_at": "2026-11-28T20:42:44.401671Z",
    "checked_by": "Sonja Schreiber",
    "counterparty": "Festzeltbau Mustermann GmbH (erfunden)",
    "date": "2026-06-15",
    "id": 472,
    "kind": "expense",
    "kind_label": "Ausgabe",
    "note": "",
    "number": "2026-0031",
    "receipts": [],
    "result": "ok",
    "text": "Anzahlung Festzeltmiete"
   },
   {
    "account": "Girokonto",
    "amount": "11.87",
    "booking": 7372,
    "category": "Bankgebühren",
    "checked_at": "2026-11-28T20:42:44.459102Z",
    "checked_by": "Sonja Schreiber",
    "counterparty": "Musterbank (erfunden)",
    "date": "2026-06-28",
    "id": 502,
    "kind": "expense",
    "kind_label": "Ausgabe",
    "note": "",
    "number": "2026-0032",
    "receipts": [],
    "result": "ok",
    "text": "Kontoführungsgebühren"
   },
   {
    "account": "Sparkonto Rücklage",
    "amount": "37.50",
    "booking": 7373,
    "category": "Zinsen",
    "checked_at": "2026-11-28T20:42:44.516797Z",
    "checked_by": "Sonja Schreiber",
    "counterparty": "",
    "date": "2026-06-30",
    "id": 476,
    "kind": "income",
    "kind_label": "Einnahme",
    "note": "",
    "number": "2026-0033",
    "receipts": [],
    "result": "ok",
    "text": "Zinsen erstes Halbjahr"
   },
   {
    "account": "Girokonto",
    "amount": "14.48",
    "booking": 7374,
    "category": "Bankgebühren",
    "checked_at": "2026-11-28T20:42:44.582341Z",
    "checked_by": "Sonja Schreiber",
    "counterparty": "Musterbank (erfunden)",
    "date": "2026-07-28",
    "id": 491,
    "kind": "expense",
    "kind_label": "Ausgabe",
    "note": "",
    "number": "2026-0034",
    "receipts": [],
    "result": "ok",
    "text": "Kontoführungsgebühren"
   },
   {
    "account": "Girokonto",
    "amount": "800.00",
    "booking": 7375,
    "category": "",
    "checked_at": "2026-11-28T20:42:44.641195Z",
    "checked_by": "Sonja Schreiber",
    "counterparty": "",
    "date": "2026-07-31",
    "id": 478,
    "kind": "transfer",
    "kind_label": "Umbuchung",
    "note": "",
    "number": "2026-0035",
    "receipts": [],
    "result": "ok",
    "text": "Wechselgeld für das Schützenfest"
   },
   {
    "account": "Girokonto",
    "amount": "189.00",
    "booking": 7376,
    "category": "Ehrungen und Orden",
    "checked_at": "2026-11-28T20:42:44.703195Z",
    "checked_by": "Sonja Schreiber",
    "counterparty": "",
    "date": "2026-08-18",
    "id": 487,
    "kind": "expense",
    "kind_label": "Ausgabe",
    "note": "",
    "number": "2026-0036",
    "receipts": [],
    "result": "ok",
    "text": "Königsplakette Gravur"
   },
   {
    "account": "Girokonto",
    "amount": "2200.00",
    "booking": 7377,
    "category": "Musik und Tambourkorps",
    "checked_at": "2026-11-28T20:42:44.760537Z",
    "checked_by": "Sonja Schreiber",
    "counterparty": "Blasorchester Beispielstadt (erfunden)",
    "date": "2026-08-20",
    "id": 473,
    "kind": "expense",
    "kind_label": "Ausgabe",
    "note": "",
    "number": "2026-0037",
    "receipts": [],
    "result": "ok",
    "text": "Musikkapelle Festumzug"
   },
   {
    "account": "Girokonto",
    "amount": "3970.00",
    "booking": 7378,
    "category": "Schützenfest Festzelt",
    "checked_at": "2026-11-28T20:42:44.826515Z",
    "checked_by": "Sonja Schreiber",
    "counterparty": "Festzeltbau Mustermann GmbH (erfunden)",
    "date": "2026-08-22",
    "id": 471,
    "kind": "expense",
    "kind_label": "Ausgabe",
    "note": "",
    "number": "2026-0038",
    "receipts": [],
    "result": "ok",
    "text": "Restzahlung Festzeltmiete"
   },
   {
    "account": "Girokonto",
    "amount": "4215.60",
    "booking": 7379,
    "category": "Schützenfest Getränke",
    "checked_at": "2026-11-28T20:42:44.883239Z",
    "checked_by": "Sonja Schreiber",
    "counterparty": "Getränke Beispiel KG (erfunden)",
    "date": "2026-08-22",
    "id": 470,
    "kind": "expense",
    "kind_label": "Ausgabe",
    "note": "",
    "number": "2026-0039",
    "receipts": [],
    "result": "ok",
    "text": "Getränkelieferung Schützenfest"
   },
   {
    "account": "Barkasse",
    "amount": "2350.00",
    "booking": 7380,
    "category": "Schützenfest Festzelt",
    "checked_at": "2026-11-28T20:42:44.947727Z",
    "checked_by": "Sonja Schreiber",
    "counterparty": "",
    "date": "2026-08-23",
    "id": 483,
    "kind": "income",
    "kind_label": "Einnahme",
    "note": "",
    "number": "2026-0040",
    "receipts": [],
    "result": "ok",
    "text": "Eintritt Festzelt Samstag"
   },
   {
    "account": "Barkasse",
    "amount": "1980.00",
    "booking": 7381,
    "category": "Schützenfest Festzelt",
    "checked_at": "2026-11-28T20:42:45.013950Z",
    "checked_by": "Sonja Schreiber",
    "counterparty": "",
    "date": "2026-08-24",
    "id": 523,
    "kind": "income",
    "kind_label": "Einnahme",
    "note": "",
    "number": "2026-0041",
    "receipts": [],
    "result": "ok",
    "text": "Eintritt Festzelt Sonntag"
   },
   {
    "account": "Barkasse",
    "amount": "5120.50",
    "booking": 7382,
    "category": "Schützenfest Getränke",
    "checked_at": "2026-11-28T20:42:45.090651Z",
    "checked_by": "Sonja Schreiber",
    "counterparty": "",
    "date": "2026-08-24",
    "id": 512,
    "kind": "income",
    "kind_label": "Einnahme",
    "note": "",
    "number": "2026-0042",
    "receipts": [],
    "result": "ok",
    "text": "Getränkeverkauf Festzelt"
   },
   {
    "account": "Barkasse",
    "amount": "3045.00",
    "booking": 7383,
    "category": "Schützenfest Getränke",
    "checked_at": "2026-11-28T20:42:45.154012Z",
    "checked_by": "Sonja Schreiber",
    "counterparty": "",
    "date": "2026-08-25",
    "id": 505,
    "kind": "income",
    "kind_label": "Einnahme",
    "note": "",
    "number": "2026-0043",
    "receipts": [],
    "result": "ok",
    "text": "Getränkeverkauf Frühschoppen"
   },
   {
    "account": "Barkasse",
    "amount": "11500.00",
    "booking": 7384,
    "category": "",
    "checked_at": "2026-11-28T20:42:45.214094Z",
    "checked_by": "Sonja Schreiber",
    "counterparty": "",
    "date": "2026-08-26",
    "id": 500,
    "kind": "transfer",
    "kind_label": "Umbuchung",
    "note": "",
    "number": "2026-0044",
    "receipts": [],
    "result": "ok",
    "text": "Einzahlung Festeinnahmen"
   },
   {
    "account": "Girokonto",
    "amount": "12.73",
    "booking": 7385,
    "category": "Bankgebühren",
    "checked_at": "2026-11-28T20:42:45.272801Z",
    "checked_by": "Sonja Schreiber",
    "counterparty": "Musterbank (erfunden)",
    "date": "2026-08-28",
    "id": 484,
    "kind": "expense",
    "kind_label": "Ausgabe",
    "note": "",
    "number": "2026-0045",
    "receipts": [],
    "result": "ok",
    "text": "Kontoführungsgebühren"
   },
   {
    "account": "Girokonto",
    "amount": "300.00",
    "booking": 7386,
    "category": "Spenden",
    "checked_at": "2026-11-28T20:42:45.339728Z",
    "checked_by": "Sonja Schreiber",
    "counterparty": "",
    "date": "2026-08-30",
    "id": 532,
    "kind": "income",
    "kind_label": "Einnahme",
    "note": "",
    "number": "2026-0046",
    "receipts": [],
    "result": "ok",
    "text": "Spende Festbesucher"
   },
   {
    "account": "Girokonto",
    "amount": "640.00",
    "booking": 7387,
    "category": "Schützenfest Getränke",
    "checked_at": "2026-11-28T20:42:45.398570Z",
    "checked_by": "Sonja Schreiber",
    "counterparty": "Getränke Beispiel KG (erfunden)",
    "date": "2026-09-02",
    "id": 481,
    "kind": "income",
    "kind_label": "Einnahme",
    "note": "",
    "number": "2026-0047",
    "receipts": [],
    "result": "ok",
    "text": "Pfandrückgabe Getränke"
   },
   {
    "account": "Girokonto",
    "amount": "180.00",
    "booking": 7388,
    "category": "Saalmiete",
    "checked_at": "2026-11-28T20:42:45.458216Z",
    "checked_by": "Sonja Schreiber",
    "counterparty": "Gaststätte Zur Linde (erfunden)",
    "date": "2026-09-05",
    "id": 527,
    "kind": "expense",
    "kind_label": "Ausgabe",
    "note": "",
    "number": "2026-0048",
    "receipts": [],
    "result": "ok",
    "text": "Saalmiete Vereinslokal"
   },
   {
    "account": "Barkasse",
    "amount": "32.40",
    "booking": 7389,
    "category": "Bürobedarf und Porto",
    "checked_at": "2026-11-28T20:42:45.516841Z",
    "checked_by": "Sonja Schreiber",
    "counterparty": "",
    "date": "2026-09-12",
    "id": 497,
    "kind": "expense",
    "kind_label": "Ausgabe",
    "note": "",
    "number": "2026-0049",
    "receipts": [],
    "result": "ok",
    "text": "Kerzen und Dekoration"
   },
   {
    "account": "Girokonto",
    "amount": "5000.00",
    "booking": 7390,
    "category": "",
    "checked_at": "2026-11-28T20:42:45.581958Z",
    "checked_by": "Sonja Schreiber",
    "counterparty": "",
    "date": "2026-09-15",
    "id": 498,
    "kind": "transfer",
    "kind_label": "Umbuchung",
    "note": "",
    "number": "2026-0050",
    "receipts": [],
    "result": "ok",
    "text": "Rücklage Schützenfest"
   },
   {
    "account": "Girokonto",
    "amount": "150.00",
    "booking": 7391,
    "category": "Zuschüsse Korps und Züge",
    "checked_at": "2026-11-28T20:42:45.638114Z",
    "checked_by": "Sonja Schreiber",
    "counterparty": "",
    "date": "2026-09-19",
    "id": 517,
    "kind": "expense",
    "kind_label": "Ausgabe",
    "note": "",
    "number": "2026-0051",
    "receipts": [],
    "result": "ok",
    "text": "Zuschuss Zugabend Reiterkorps"
   },
   {
    "account": "Girokonto",
    "amount": "12.14",
    "booking": 7392,
    "category": "Bankgebühren",
    "checked_at": "2026-11-28T20:42:45.696135Z",
    "checked_by": "Sonja Schreiber",
    "counterparty": "Musterbank (erfunden)",
    "date": "2026-09-28",
    "id": 503,
    "kind": "expense",
    "kind_label": "Ausgabe",
    "note": "",
    "number": "2026-0052",
    "receipts": [],
    "result": "ok",
    "text": "Kontoführungsgebühren"
   },
   {
    "account": "Girokonto",
    "amount": "180.00",
    "booking": 7393,
    "category": "Saalmiete",
    "checked_at": "2026-11-28T20:42:45.754490Z",
    "checked_by": "Sonja Schreiber",
    "counterparty": "Gaststätte Zur Linde (erfunden)",
    "date": "2026-10-05",
    "id": 534,
    "kind": "expense",
    "kind_label": "Ausgabe",
    "note": "",
    "number": "2026-0053",
    "receipts": [],
    "result": "ok",
    "text": "Saalmiete Vereinslokal"
   },
   {
    "account": "Girokonto",
    "amount": "865.00",
    "booking": 7394,
    "category": "Musik und Tambourkorps",
    "checked_at": "2026-11-28T20:42:45.820887Z",
    "checked_by": "Sonja Schreiber",
    "counterparty": "",
    "date": "2026-10-07",
    "id": 524,
    "kind": "expense",
    "kind_label": "Ausgabe",
    "note": "",
    "number": "2026-0054",
    "receipts": [],
    "result": "ok",
    "text": "Reparatur Trommeln"
   },
   {
    "account": "Girokonto",
    "amount": "12.28",
    "booking": 7395,
    "category": "Bankgebühren",
    "checked_at": "2026-11-28T20:42:45.879990Z",
    "checked_by": "Sonja Schreiber",
    "counterparty": "Musterbank (erfunden)",
    "date": "2026-10-28",
    "id": 494,
    "kind": "expense",
    "kind_label": "Ausgabe",
    "note": "",
    "number": "2026-0055",
    "receipts": [],
    "result": "ok",
    "text": "Kontoführungsgebühren"
   },
   {
    "account": "Girokonto",
    "amount": "180.00",
    "booking": 7396,
    "category": "Saalmiete",
    "checked_at": "2026-11-28T20:42:45.939232Z",
    "checked_by": "Sonja Schreiber",
    "counterparty": "Gaststätte Zur Linde (erfunden)",
    "date": "2026-11-05",
    "id": 511,
    "kind": "expense",
    "kind_label": "Ausgabe",
    "note": "",
    "number": "2026-0056",
    "receipts": [],
    "result": "ok",
    "text": "Saalmiete Vereinslokal"
   },
   {
    "account": "Girokonto",
    "amount": "150.00",
    "booking": 7397,
    "category": "Spenden",
    "checked_at": "2026-11-28T20:42:45.996631Z",
    "checked_by": "Sonja Schreiber",
    "counterparty": "",
    "date": "2026-11-19",
    "id": 531,
    "kind": "income",
    "kind_label": "Einnahme",
    "note": "",
    "number": "2026-0057",
    "receipts": [],
    "result": "ok",
    "text": "Spende Martinsfeuer"
   },
   {
    "account": "Girokonto",
    "amount": "14.27",
    "booking": 7398,
    "category": "Bankgebühren",
    "checked_at": "2026-11-28T20:42:46.061667Z",
    "checked_by": "Sonja Schreiber",
    "counterparty": "Musterbank (erfunden)",
    "date": "2026-11-28",
    "id": 519,
    "kind": "expense",
    "kind_label": "Ausgabe",
    "note": "",
    "number": "2026-0058",
    "receipts": [],
    "result": "ok",
    "text": "Kontoführungsgebühren"
   },
   {
    "account": "Girokonto",
    "amount": "96.00",
    "booking": 7399,
    "category": "Ehrungen und Orden",
    "checked_at": "2026-11-28T20:42:46.118194Z",
    "checked_by": "Sonja Schreiber",
    "counterparty": "",
    "date": "2026-11-28",
    "id": 515,
    "kind": "expense",
    "kind_label": "Ausgabe",
    "note": "",
    "number": "2026-0059",
    "receipts": [],
    "result": "ok",
    "text": "Urkunden Jubilare"
   },
   {
    "account": "Girokonto",
    "amount": "100.00",
    "booking": 7400,
    "category": "Bankgebühren",
    "checked_at": "2026-11-28T20:42:46.174243Z",
    "checked_by": "Sonja Schreiber",
    "counterparty": "Musterdruck GmbH",
    "date": "2026-11-28",
    "id": 492,
    "kind": "expense",
    "kind_label": "Ausgabe",
    "note": "",
    "number": "2026-0060",
    "receipts": [
     {
      "id": 62,
      "name": "foto.jpg"
     }
    ],
    "result": "ok",
    "text": "Druck"
   },
   {
    "account": "Girokonto",
    "amount": "300.00",
    "booking": 7403,
    "category": "Bankgebühren",
    "checked_at": "2026-11-28T20:42:46.232286Z",
    "checked_by": "Sonja Schreiber",
    "counterparty": "Kapelle Beispiel",
    "date": "2026-11-28",
    "id": 533,
    "kind": "expense",
    "kind_label": "Ausgabe",
    "note": "",
    "number": "2026-0063",
    "receipts": [],
    "result": "ok",
    "text": "Honorar Tanzkapelle"
   },
   {
    "account": "Girokonto",
    "amount": "1000.00",
    "booking": 7404,
    "category": "Bankgebühren",
    "checked_at": "2026-11-28T20:42:46.299872Z",
    "checked_by": "Sonja Schreiber",
    "counterparty": "",
    "date": "2026-11-28",
    "id": 526,
    "kind": "expense",
    "kind_label": "Ausgabe",
    "note": "",
    "number": "2026-0064",
    "receipts": [],
    "result": "ok",
    "text": "Aufwand Platzwart"
   },
   {
    "account": "Girokonto",
    "amount": "75.00",
    "booking": 7405,
    "category": "Sonderausgaben",
    "checked_at": "2026-11-28T20:42:46.357349Z",
    "checked_by": "Sonja Schreiber",
    "counterparty": "",
    "date": "2026-11-28",
    "id": 499,
    "kind": "expense",
    "kind_label": "Ausgabe",
    "note": "",
    "number": "2026-0065",
    "receipts": [],
    "result": "ok",
    "text": "Kranz"
   },
   {
    "account": "Girokonto",
    "amount": "40.00",
    "booking": 7406,
    "category": "Sonderausgaben",
    "checked_at": "2026-11-28T20:42:46.416636Z",
    "checked_by": "Sonja Schreiber",
    "counterparty": "",
    "date": "2026-11-28",
    "id": 480,
    "kind": "expense",
    "kind_label": "Ausgabe",
    "note": "",
    "number": "2026-0066",
    "receipts": [],
    "result": "ok",
    "text": "Blumen"
   },
   {
    "account": "Girokonto",
    "amount": "4800.00",
    "booking": 7410,
    "category": "Bankgebühren",
    "checked_at": "2026-11-28T20:42:46.476402Z",
    "checked_by": "Sonja Schreiber",
    "counterparty": "",
    "date": "2026-11-28",
    "id": 469,
    "kind": "expense",
    "kind_label": "Ausgabe",
    "note": "",
    "number": "2026-0070",
    "receipts": [],
    "result": "ok",
    "text": "Schießstand-Elektronik"
   },
   {
    "account": "Girokonto",
    "amount": "300.00",
    "booking": 7402,
    "category": "Bankgebühren",
    "checked_at": "2026-11-28T20:42:46.547042Z",
    "checked_by": "Sonja Schreiber",
    "counterparty": "",
    "date": "2026-12-03",
    "id": 475,
    "kind": "expense",
    "kind_label": "Ausgabe",
    "note": "",
    "number": "2026-0062",
    "receipts": [],
    "result": "ok",
    "text": "Miete Festzelt"
   }
  ],
  "status": "done",
  "status_label": "abgeschlossen",
  "year": 2026
 }
]

export const kassenpruefungen: (CashAuditSummary[])[] = [
 [
  {
   "auditors": "Petra Prüfer, Karl Kasse",
   "closed_at": "2026-11-28T21:42:46.852021+01:00",
   "due_on": "2026-12-28",
   "id": 14,
   "label": "2026",
   "open_points": 0,
   "recommendation": "notes",
   "recommendation_label": "Entlastung mit Anmerkungen empfohlen",
   "status": "done",
   "status_label": "abgeschlossen",
   "year": 2026
  }
 ]
]

export const kategorien: (Category[])[] = [
 [
  {
   "artist_fees": false,
   "booking_count": 19,
   "datev_account": "",
   "donations": false,
   "id": 1497,
   "is_active": true,
   "kind": "expense",
   "kind_label": "Ausgaben",
   "name": "Bankgebühren",
   "tax_area": "ideal",
   "tax_area_label": "ideeller Bereich",
   "vat_rate": ""
  },
  {
   "artist_fees": false,
   "booking_count": 5,
   "datev_account": "",
   "donations": false,
   "id": 1498,
   "is_active": true,
   "kind": "expense",
   "kind_label": "Ausgaben",
   "name": "Bürobedarf und Porto",
   "tax_area": "ideal",
   "tax_area_label": "ideeller Bereich",
   "vat_rate": ""
  },
  {
   "artist_fees": false,
   "booking_count": 3,
   "datev_account": "",
   "donations": false,
   "id": 1495,
   "is_active": true,
   "kind": "expense",
   "kind_label": "Ausgaben",
   "name": "Ehrungen und Orden",
   "tax_area": "ideal",
   "tax_area_label": "ideeller Bereich",
   "vat_rate": ""
  },
  {
   "artist_fees": false,
   "booking_count": 11,
   "datev_account": "",
   "donations": false,
   "id": 1488,
   "is_active": true,
   "kind": "income",
   "kind_label": "Einnahmen",
   "name": "Mitgliedsbeiträge",
   "tax_area": "ideal",
   "tax_area_label": "ideeller Bereich",
   "vat_rate": ""
  },
  {
   "artist_fees": false,
   "booking_count": 3,
   "datev_account": "",
   "donations": false,
   "id": 1493,
   "is_active": true,
   "kind": "expense",
   "kind_label": "Ausgaben",
   "name": "Musik und Tambourkorps",
   "tax_area": "purpose",
   "tax_area_label": "Zweckbetrieb",
   "vat_rate": ""
  },
  {
   "artist_fees": false,
   "booking_count": 9,
   "datev_account": "",
   "donations": false,
   "id": 1494,
   "is_active": true,
   "kind": "expense",
   "kind_label": "Ausgaben",
   "name": "Saalmiete",
   "tax_area": "ideal",
   "tax_area_label": "ideeller Bereich",
   "vat_rate": ""
  },
  {
   "artist_fees": false,
   "booking_count": 4,
   "datev_account": "",
   "donations": false,
   "id": 1491,
   "is_active": true,
   "kind": "both",
   "kind_label": "Einnahmen und Ausgaben",
   "name": "Schützenfest Festzelt",
   "tax_area": "business",
   "tax_area_label": "wirtschaftlicher Geschäftsbetrieb",
   "vat_rate": ""
  },
  {
   "artist_fees": false,
   "booking_count": 4,
   "datev_account": "",
   "donations": false,
   "id": 1492,
   "is_active": true,
   "kind": "both",
   "kind_label": "Einnahmen und Ausgaben",
   "name": "Schützenfest Getränke",
   "tax_area": "business",
   "tax_area_label": "wirtschaftlicher Geschäftsbetrieb",
   "vat_rate": ""
  },
  {
   "artist_fees": false,
   "booking_count": 2,
   "datev_account": "",
   "donations": false,
   "id": 1500,
   "is_active": true,
   "kind": "expense",
   "kind_label": "Ausgaben",
   "name": "Sonderausgaben",
   "tax_area": "",
   "tax_area_label": "",
   "vat_rate": ""
  },
  {
   "artist_fees": false,
   "booking_count": 4,
   "datev_account": "",
   "donations": false,
   "id": 1489,
   "is_active": true,
   "kind": "income",
   "kind_label": "Einnahmen",
   "name": "Spenden",
   "tax_area": "ideal",
   "tax_area_label": "ideeller Bereich",
   "vat_rate": ""
  },
  {
   "artist_fees": false,
   "booking_count": 1,
   "datev_account": "",
   "donations": false,
   "id": 1496,
   "is_active": true,
   "kind": "expense",
   "kind_label": "Ausgaben",
   "name": "Versicherungen",
   "tax_area": "ideal",
   "tax_area_label": "ideeller Bereich",
   "vat_rate": ""
  },
  {
   "artist_fees": false,
   "booking_count": 1,
   "datev_account": "",
   "donations": false,
   "id": 1490,
   "is_active": true,
   "kind": "income",
   "kind_label": "Einnahmen",
   "name": "Zinsen",
   "tax_area": "assets",
   "tax_area_label": "Vermögensverwaltung",
   "vat_rate": ""
  },
  {
   "artist_fees": false,
   "booking_count": 3,
   "datev_account": "",
   "donations": false,
   "id": 1499,
   "is_active": true,
   "kind": "expense",
   "kind_label": "Ausgaben",
   "name": "Zuschüsse Korps und Züge",
   "tax_area": "ideal",
   "tax_area_label": "ideeller Bereich",
   "vat_rate": ""
  }
 ]
]

export const konten: (Account[])[] = [
 [
  {
   "balance": "4754.17",
   "bank_name": "Musterbank (erfunden)",
   "bic": "",
   "booking_count": 60,
   "datev_account": "",
   "iban": "DE14123456780000004711",
   "id": 372,
   "is_active": true,
   "kind": "bank",
   "kind_label": "Bankkonto",
   "name": "Girokonto",
   "opening_balance": "8420.37",
   "opening_date": "2026-01-01",
   "planned_balance": "4454.17",
   "position": 0
  },
  {
   "balance": "2264.25",
   "bank_name": "",
   "bic": "",
   "booking_count": 15,
   "datev_account": "",
   "iban": "",
   "id": 373,
   "is_active": true,
   "kind": "cash",
   "kind_label": "Barkasse",
   "name": "Barkasse",
   "opening_balance": "350.00",
   "opening_date": "2026-01-01",
   "planned_balance": null,
   "position": 1
  },
  {
   "balance": "20037.50",
   "bank_name": "Musterbank (erfunden)",
   "bic": "",
   "booking_count": 2,
   "datev_account": "",
   "iban": "DE84123456780000004712",
   "id": 374,
   "is_active": true,
   "kind": "savings",
   "kind_label": "Sparkonto",
   "name": "Sparkonto Rücklage",
   "opening_balance": "15000.00",
   "opening_date": "2026-01-01",
   "planned_balance": null,
   "position": 2
  }
 ]
]

export const kuenstlersozial: (ArtistFeeReport)[] = [
 {
  "bookings": [
   {
    "amount": "300.00",
    "category": "Bankgebühren",
    "date": "2026-11-28",
    "display_number": "2026-0063",
    "id": 7403,
    "name": "Kapelle Beispiel",
    "text": "Honorar Tanzkapelle"
   }
  ],
  "due": "2027-03-31",
  "levy": "14.70",
  "over_threshold": false,
  "rate": "4.90",
  "recipients": [
   {
    "count": 1,
    "name": "Kapelle Beispiel",
    "total": "300.00"
   }
  ],
  "threshold": "450.00",
  "total": "300.00",
  "year": 2026
 }
]

export const mittelverwendung: (UseOfFunds)[] = [
 {
  "by_origin": [
   {
    "amount": "985.55",
    "deadline": "2028",
    "due_now": false,
    "label": "2026",
    "overdue": false,
    "year": 2026
   }
  ],
  "current": {
   "carry_in": "0.00",
   "carry_out": "985.55",
   "inflow": "16682.40",
   "label": "2026",
   "reserve_add": "2000.00",
   "reserve_release": "0.00",
   "uncovered": "0.00",
   "used": "13696.85",
   "year": 2026
  },
  "due_now": "0.00",
  "label": "2026",
  "overdue": "0.00",
  "year": 2026,
  "years": [
   {
    "carry_in": "0.00",
    "carry_out": "0.00",
    "inflow": "0.00",
    "label": "2024",
    "reserve_add": "0.00",
    "reserve_release": "0.00",
    "uncovered": "0.00",
    "used": "0.00",
    "year": 2024
   },
   {
    "carry_in": "0.00",
    "carry_out": "0.00",
    "inflow": "0.00",
    "label": "2025",
    "reserve_add": "0.00",
    "reserve_release": "0.00",
    "uncovered": "0.00",
    "used": "0.00",
    "year": 2025
   },
   {
    "carry_in": "0.00",
    "carry_out": "985.55",
    "inflow": "16682.40",
    "label": "2026",
    "reserve_add": "2000.00",
    "reserve_release": "0.00",
    "uncovered": "0.00",
    "used": "13696.85",
    "year": 2026
   }
  ]
 }
]

export const pauschalen: (AllowanceReport)[] = [
 {
  "board_pay_allowed": false,
  "counted_at": "",
  "limits": {
   "trainer": "3300.00",
   "volunteer": "960.00"
  },
  "people": [
   {
    "board": false,
    "board_warning": false,
    "bookings": [
     {
      "allowance": "volunteer",
      "amount": "1000.00",
      "date": "2026-11-28",
      "display_number": "2026-0064",
      "id": 7404,
      "source": "booking",
      "text": "Aufwand Platzwart",
      "unit": ""
     }
    ],
    "key": "p30550",
    "kinds": [
     {
      "kind": "volunteer",
      "label": "Ehrenamtspauschale (§ 3 Nr. 26a EStG)",
      "limit": "960.00",
      "percent": 104,
      "status": "over",
      "total": "1000.00"
     }
    ],
    "membership": 30550,
    "name": "Anke Annahmer"
   }
  ],
  "units": [],
  "warnings": [
   {
    "kind": "over",
    "text": "Über dem Freibetrag ist die Vergütung steuer- und meist sozialversicherungspflichtig (z. B. als Minijob). Bitte mit der Steuerberatung bzw. Lohnabrechnung klären."
   }
  ],
  "year": 2026
 }
]

export const quittung: (CashReceipt)[] = [
 {
  "account": 373,
  "account_name": "Barkasse",
  "amount": "10.00",
  "booking": 7414,
  "booking_number": "2026-0074",
  "cancel_number": null,
  "cancel_reason": "",
  "cancel_sha256": "",
  "cancelled_at": null,
  "category": 1488,
  "category_name": "Mitgliedsbeiträge",
  "confirmation_text": "Ich habe 10,00 € an Schützenverein Musterstadt 1823 e.V. gezahlt. Zweck: Rechnung (R2026-0001)",
  "counterparty_address": "Kirchstraße 70\n12345 Musterstadt",
  "counterparty_name": "Anke Annahmer",
  "counterparty_signature": {
   "h": 333,
   "s": [
    [
     33,
     33,
     267,
     200,
     500,
     67
    ]
   ],
   "w": 1000
  },
  "counterparty_signed_at": "2026-11-28T21:42:47.847714+01:00",
  "created_at": "2026-11-28T21:42:47.772214+01:00",
  "direction": "in",
  "direction_label": "Verein erhält Geld",
  "email": "anke.annahmer2106@sv-musterstadt.test",
  "finalized_at": "2026-11-28T21:42:47.922626+01:00",
  "has_stored_signature": false,
  "id": 42,
  "invoice": 6,
  "invoice_number": "R2026-0001",
  "membership": 30550,
  "missing": [],
  "no_signature_reason": "",
  "number": "2026-0074",
  "pdf_sha256": "c118c5c28610996894460f41526d855885295c8c6cfef278ca40e16a18acb568",
  "project": null,
  "purpose": "Rechnung (R2026-0001)",
  "receipt_date": "2026-11-28",
  "sent_at": null,
  "source": "Browser",
  "status": "final",
  "status_label": "abgeschlossen",
  "treasurer_name": "Vera Vorstand",
  "treasurer_signature": {
   "h": 333,
   "s": [
    [
     33,
     33,
     267,
     200,
     500,
     67
    ]
   ],
   "w": 1000
  },
  "treasurer_signed_at": "2026-11-28T21:42:47.812372+01:00",
  "updated_at": "2026-11-28T21:42:47.946593+01:00",
  "vat_rate": null,
  "version": 1
 },
 {
  "account": 373,
  "account_name": "Barkasse",
  "amount": "25.00",
  "booking": null,
  "booking_number": null,
  "cancel_number": null,
  "cancel_reason": "",
  "cancel_sha256": "",
  "cancelled_at": null,
  "category": 1488,
  "category_name": "Mitgliedsbeiträge",
  "confirmation_text": "Ich habe 25,00 € an Schützenverein Musterstadt 1823 e.V. gezahlt. Zweck: Spende Tombola",
  "counterparty_address": "Musterweg 1, 12345 Musterstadt",
  "counterparty_name": "Erika Muster",
  "counterparty_signature": null,
  "counterparty_signed_at": null,
  "created_at": "2026-11-28T21:42:47.638308+01:00",
  "direction": "in",
  "direction_label": "Verein erhält Geld",
  "email": "erika.muster@example.org",
  "finalized_at": null,
  "has_stored_signature": false,
  "id": 41,
  "invoice": null,
  "invoice_number": null,
  "membership": null,
  "missing": [
   "Unterschrift des Kassierers",
   "Unterschrift des Zahlers"
  ],
  "no_signature_reason": "",
  "number": "",
  "pdf_sha256": "",
  "project": null,
  "purpose": "Spende Tombola",
  "receipt_date": null,
  "sent_at": null,
  "source": "Browser",
  "status": "draft",
  "status_label": "Entwurf",
  "treasurer_name": "",
  "treasurer_signature": null,
  "treasurer_signed_at": null,
  "updated_at": "2026-11-28T21:42:47.638315+01:00",
  "vat_rate": null,
  "version": 1
 },
 {
  "account": 373,
  "account_name": "Barkasse",
  "amount": "25.00",
  "booking": 7412,
  "booking_number": "2026-0072",
  "cancel_number": "2026-0073",
  "cancel_reason": "Irrtum",
  "cancel_sha256": "5896b1f55d308c38f0a8388e61aacb4e143bf534a7b5662209b011b55c2ab65f",
  "cancelled_at": "2026-11-28T21:42:47.587320+01:00",
  "category": 1488,
  "category_name": "Mitgliedsbeiträge",
  "confirmation_text": "Ich habe 25,00 € an Schützenverein Musterstadt 1823 e.V. gezahlt. Zweck: Pfand",
  "counterparty_address": "Musterweg 1, 12345 Musterstadt",
  "counterparty_name": "Erika Muster",
  "counterparty_signature": {
   "h": 333,
   "s": [
    [
     33,
     33,
     267,
     200,
     500,
     67
    ]
   ],
   "w": 1000
  },
  "counterparty_signed_at": "2026-11-28T21:42:47.462269+01:00",
  "created_at": "2026-11-28T21:42:47.170877+01:00",
  "direction": "in",
  "direction_label": "Verein erhält Geld",
  "email": "erika.muster@example.org",
  "finalized_at": "2026-11-28T21:42:47.514956+01:00",
  "has_stored_signature": false,
  "id": 40,
  "invoice": null,
  "invoice_number": null,
  "membership": null,
  "missing": [],
  "no_signature_reason": "",
  "number": "2026-0072",
  "pdf_sha256": "6edd97d4ccdab1cca0671be33a47bba23c18aa66bce68ae2983725324d2e89d4",
  "project": null,
  "purpose": "Pfand",
  "receipt_date": "2026-11-28",
  "sent_at": null,
  "source": "Browser",
  "status": "cancelled",
  "status_label": "storniert",
  "treasurer_name": "Vera Vorstand",
  "treasurer_signature": {
   "h": 333,
   "s": [
    [
     33,
     33,
     267,
     200,
     500,
     67
    ]
   ],
   "w": 1000
  },
  "treasurer_signed_at": "2026-11-28T21:42:47.425555+01:00",
  "updated_at": "2026-11-28T21:42:47.609073+01:00",
  "vat_rate": null,
  "version": 1
 },
 {
  "account": 373,
  "account_name": "Barkasse",
  "amount": "25.00",
  "booking": 7411,
  "booking_number": "2026-0071",
  "cancel_number": null,
  "cancel_reason": "",
  "cancel_sha256": "",
  "cancelled_at": null,
  "category": 1488,
  "category_name": "Mitgliedsbeiträge",
  "confirmation_text": "Ich habe 25,00 € an Schützenverein Musterstadt 1823 e.V. gezahlt. Zweck: Standgebühr",
  "counterparty_address": "Musterweg 1, 12345 Musterstadt",
  "counterparty_name": "Erika Muster",
  "counterparty_signature": {
   "h": 333,
   "s": [
    [
     33,
     33,
     267,
     200,
     500,
     67
    ]
   ],
   "w": 1000
  },
  "counterparty_signed_at": "2026-11-28T21:42:47.011095+01:00",
  "created_at": "2026-11-28T21:42:46.942645+01:00",
  "direction": "in",
  "direction_label": "Verein erhält Geld",
  "email": "erika.muster@example.org",
  "finalized_at": "2026-11-28T21:42:47.067992+01:00",
  "has_stored_signature": false,
  "id": 39,
  "invoice": null,
  "invoice_number": null,
  "membership": 30550,
  "missing": [],
  "no_signature_reason": "",
  "number": "2026-0071",
  "pdf_sha256": "6ff64e762ea97e614c96ca305ed354c6b5d86ea426159af869401a176d59789e",
  "project": 140,
  "purpose": "Standgebühr",
  "receipt_date": "2026-11-28",
  "sent_at": "2026-11-28T21:42:47.134972+01:00",
  "source": "Browser",
  "status": "final",
  "status_label": "abgeschlossen",
  "treasurer_name": "Vera Vorstand",
  "treasurer_signature": {
   "h": 333,
   "s": [
    [
     33,
     33,
     267,
     200,
     500,
     67
    ]
   ],
   "w": 1000
  },
  "treasurer_signed_at": "2026-11-28T21:42:46.974820+01:00",
  "updated_at": "2026-11-28T21:42:47.136327+01:00",
  "vat_rate": "19.0",
  "version": 1
 }
]

export const quittungen: (Page<CashReceipt>)[] = [
 {
  "count": 4,
  "next": "http://testserver/api/orgs/3092/finance/cash-receipts/?page=2&page_size=2",
  "previous": null,
  "results": [
   {
    "account": 373,
    "account_name": "Barkasse",
    "amount": "10.00",
    "booking": 7414,
    "booking_number": "2026-0074",
    "cancel_number": null,
    "cancel_reason": "",
    "cancel_sha256": "",
    "cancelled_at": null,
    "category": 1488,
    "category_name": "Mitgliedsbeiträge",
    "confirmation_text": "Ich habe 10,00 € an Schützenverein Musterstadt 1823 e.V. gezahlt. Zweck: Rechnung (R2026-0001)",
    "counterparty_address": "Kirchstraße 70\n12345 Musterstadt",
    "counterparty_name": "Anke Annahmer",
    "counterparty_signature": {
     "h": 333,
     "s": [
      [
       33,
       33,
       267,
       200,
       500,
       67
      ]
     ],
     "w": 1000
    },
    "counterparty_signed_at": "2026-11-28T21:42:47.847714+01:00",
    "created_at": "2026-11-28T21:42:47.772214+01:00",
    "direction": "in",
    "direction_label": "Verein erhält Geld",
    "email": "anke.annahmer2106@sv-musterstadt.test",
    "finalized_at": "2026-11-28T21:42:47.922626+01:00",
    "has_stored_signature": false,
    "id": 42,
    "invoice": 6,
    "invoice_number": "R2026-0001",
    "membership": 30550,
    "missing": [],
    "no_signature_reason": "",
    "number": "2026-0074",
    "pdf_sha256": "c118c5c28610996894460f41526d855885295c8c6cfef278ca40e16a18acb568",
    "project": null,
    "purpose": "Rechnung (R2026-0001)",
    "receipt_date": "2026-11-28",
    "sent_at": null,
    "source": "Browser",
    "status": "final",
    "status_label": "abgeschlossen",
    "treasurer_name": "Vera Vorstand",
    "treasurer_signature": {
     "h": 333,
     "s": [
      [
       33,
       33,
       267,
       200,
       500,
       67
      ]
     ],
     "w": 1000
    },
    "treasurer_signed_at": "2026-11-28T21:42:47.812372+01:00",
    "updated_at": "2026-11-28T21:42:47.946593+01:00",
    "vat_rate": null,
    "version": 1
   },
   {
    "account": 373,
    "account_name": "Barkasse",
    "amount": "25.00",
    "booking": null,
    "booking_number": null,
    "cancel_number": null,
    "cancel_reason": "",
    "cancel_sha256": "",
    "cancelled_at": null,
    "category": 1488,
    "category_name": "Mitgliedsbeiträge",
    "confirmation_text": "Ich habe 25,00 € an Schützenverein Musterstadt 1823 e.V. gezahlt. Zweck: Spende Tombola",
    "counterparty_address": "Musterweg 1, 12345 Musterstadt",
    "counterparty_name": "Erika Muster",
    "counterparty_signature": null,
    "counterparty_signed_at": null,
    "created_at": "2026-11-28T21:42:47.638308+01:00",
    "direction": "in",
    "direction_label": "Verein erhält Geld",
    "email": "erika.muster@example.org",
    "finalized_at": null,
    "has_stored_signature": false,
    "id": 41,
    "invoice": null,
    "invoice_number": null,
    "membership": null,
    "missing": [
     "Unterschrift des Kassierers",
     "Unterschrift des Zahlers"
    ],
    "no_signature_reason": "",
    "number": "",
    "pdf_sha256": "",
    "project": null,
    "purpose": "Spende Tombola",
    "receipt_date": null,
    "sent_at": null,
    "source": "Browser",
    "status": "draft",
    "status_label": "Entwurf",
    "treasurer_name": "",
    "treasurer_signature": null,
    "treasurer_signed_at": null,
    "updated_at": "2026-11-28T21:42:47.638315+01:00",
    "vat_rate": null,
    "version": 1
   },
   {
    "account": 373,
    "account_name": "Barkasse",
    "amount": "25.00",
    "booking": 7412,
    "booking_number": "2026-0072",
    "cancel_number": "2026-0073",
    "cancel_reason": "Irrtum",
    "cancel_sha256": "5896b1f55d308c38f0a8388e61aacb4e143bf534a7b5662209b011b55c2ab65f",
    "cancelled_at": "2026-11-28T21:42:47.587320+01:00",
    "category": 1488,
    "category_name": "Mitgliedsbeiträge",
    "confirmation_text": "Ich habe 25,00 € an Schützenverein Musterstadt 1823 e.V. gezahlt. Zweck: Pfand",
    "counterparty_address": "Musterweg 1, 12345 Musterstadt",
    "counterparty_name": "Erika Muster",
    "counterparty_signature": {
     "h": 333,
     "s": [
      [
       33,
       33,
       267,
       200,
       500,
       67
      ]
     ],
     "w": 1000
    },
    "counterparty_signed_at": "2026-11-28T21:42:47.462269+01:00",
    "created_at": "2026-11-28T21:42:47.170877+01:00",
    "direction": "in",
    "direction_label": "Verein erhält Geld",
    "email": "erika.muster@example.org",
    "finalized_at": "2026-11-28T21:42:47.514956+01:00",
    "has_stored_signature": false,
    "id": 40,
    "invoice": null,
    "invoice_number": null,
    "membership": null,
    "missing": [],
    "no_signature_reason": "",
    "number": "2026-0072",
    "pdf_sha256": "6edd97d4ccdab1cca0671be33a47bba23c18aa66bce68ae2983725324d2e89d4",
    "project": null,
    "purpose": "Pfand",
    "receipt_date": "2026-11-28",
    "sent_at": null,
    "source": "Browser",
    "status": "cancelled",
    "status_label": "storniert",
    "treasurer_name": "Vera Vorstand",
    "treasurer_signature": {
     "h": 333,
     "s": [
      [
       33,
       33,
       267,
       200,
       500,
       67
      ]
     ],
     "w": 1000
    },
    "treasurer_signed_at": "2026-11-28T21:42:47.425555+01:00",
    "updated_at": "2026-11-28T21:42:47.609073+01:00",
    "vat_rate": null,
    "version": 1
   },
   {
    "account": 373,
    "account_name": "Barkasse",
    "amount": "25.00",
    "booking": 7411,
    "booking_number": "2026-0071",
    "cancel_number": null,
    "cancel_reason": "",
    "cancel_sha256": "",
    "cancelled_at": null,
    "category": 1488,
    "category_name": "Mitgliedsbeiträge",
    "confirmation_text": "Ich habe 25,00 € an Schützenverein Musterstadt 1823 e.V. gezahlt. Zweck: Standgebühr",
    "counterparty_address": "Musterweg 1, 12345 Musterstadt",
    "counterparty_name": "Erika Muster",
    "counterparty_signature": {
     "h": 333,
     "s": [
      [
       33,
       33,
       267,
       200,
       500,
       67
      ]
     ],
     "w": 1000
    },
    "counterparty_signed_at": "2026-11-28T21:42:47.011095+01:00",
    "created_at": "2026-11-28T21:42:46.942645+01:00",
    "direction": "in",
    "direction_label": "Verein erhält Geld",
    "email": "erika.muster@example.org",
    "finalized_at": "2026-11-28T21:42:47.067992+01:00",
    "has_stored_signature": false,
    "id": 39,
    "invoice": null,
    "invoice_number": null,
    "membership": 30550,
    "missing": [],
    "no_signature_reason": "",
    "number": "2026-0071",
    "pdf_sha256": "6ff64e762ea97e614c96ca305ed354c6b5d86ea426159af869401a176d59789e",
    "project": 140,
    "purpose": "Standgebühr",
    "receipt_date": "2026-11-28",
    "sent_at": "2026-11-28T21:42:47.134972+01:00",
    "source": "Browser",
    "status": "final",
    "status_label": "abgeschlossen",
    "treasurer_name": "Vera Vorstand",
    "treasurer_signature": {
     "h": 333,
     "s": [
      [
       33,
       33,
       267,
       200,
       500,
       67
      ]
     ],
     "w": 1000
    },
    "treasurer_signed_at": "2026-11-28T21:42:46.974820+01:00",
    "updated_at": "2026-11-28T21:42:47.136327+01:00",
    "vat_rate": "19.0",
    "version": 1
   }
  ]
 },
 {
  "count": 4,
  "next": null,
  "previous": "http://testserver/api/orgs/3092/finance/cash-receipts/?page_size=2",
  "results": []
 }
]

export const reihen: (ProjectSeries[])[] = [
 [
  {
   "id": 124,
   "name": "Schützenfest",
   "project_count": 1
  }
 ]
]

export const reihenvergleich: (SeriesComparison)[] = [
 {
  "categories": [
   {
    "id": 1488,
    "name": "Mitgliedsbeiträge",
    "values": [
     {
      "expense": "0.00",
      "income": "25.00",
      "result": "25.00"
     }
    ]
   },
   {
    "id": 1493,
    "name": "Musik und Tambourkorps",
    "values": [
     {
      "expense": "2200.00",
      "income": "0.00",
      "result": "-2200.00"
     }
    ]
   },
   {
    "id": 1491,
    "name": "Schützenfest Festzelt",
    "values": [
     {
      "expense": "6470.00",
      "income": "4330.00",
      "result": "-2140.00"
     }
    ]
   },
   {
    "id": 1492,
    "name": "Schützenfest Getränke",
    "values": [
     {
      "expense": "4215.60",
      "income": "8805.50",
      "result": "4589.90"
     }
    ]
   },
   {
    "id": 1489,
    "name": "Spenden",
    "values": [
     {
      "expense": "0.00",
      "income": "300.00",
      "result": "300.00"
     }
    ]
   }
  ],
  "id": 124,
  "name": "Schützenfest",
  "projects": [
   {
    "booking_count": 11,
    "expense": "12885.60",
    "id": 140,
    "income": "13460.50",
    "name": "Schützenfest 2026",
    "result": "574.90",
    "starts_on": "2026-08-23",
    "status": "done",
    "status_label": "abgeschlossen"
   }
  ]
 }
]

export const ruecklagen: (ReserveOverview)[] = [
 {
  "free": "25055.92",
  "funds": "27055.92",
  "reserves": [
   {
    "balance": "2000.00",
    "id": 15,
    "is_active": true,
    "kind": "purpose",
    "kind_label": "Projektrücklage (§ 62 Abs. 1 Nr. 1 AO)",
    "movements": [
     {
      "amount": "2000.00",
      "created_at": "2026-11-28T21:42:41.567974+01:00",
      "created_by_name": "Vera Vorstand",
      "date": "2026-11-28",
      "direction": "add",
      "direction_label": "Zuführung",
      "id": 14,
      "note": "",
      "open": true,
      "year": 2026,
      "year_label": "2026"
     }
    ],
    "name": "Dach Schützenhaus",
    "purpose": "Neues Dach 2028"
   }
  ],
  "total": "2000.00"
 }
]

export const ruecklagengrenzen: (ReserveLimits)[] = [
 {
  "free": {
   "added": "0.00",
   "assets_surplus": "37.50",
   "available": "1676.99",
   "business_surplus": "2449.90",
   "carry": "0.00",
   "ideal_income": "14195.00",
   "income": "27368.00",
   "limit": "1676.99",
   "other_funds": "16644.90",
   "over": "0.00",
   "purpose_surplus": "0.00"
  },
  "label": "2026",
  "replacement": {
   "added": "0.00",
   "depreciation": "265.00"
  },
  "use_of_funds": false,
  "use_of_funds_from": "100000.00",
  "year": 2026
 }
]

export const steuer: (TaxReport)[] = [
 {
  "areas": [
   {
    "area": "ideal",
    "expense": "10096.85",
    "income": "14195.00",
    "label": "ideeller Bereich",
    "result": "4098.15"
   },
   {
    "area": "assets",
    "expense": "0.00",
    "income": "37.50",
    "label": "Vermögensverwaltung",
    "result": "37.50"
   },
   {
    "area": "purpose",
    "expense": "3485.00",
    "income": "0.00",
    "label": "Zweckbetrieb",
    "result": "-3485.00"
   },
   {
    "area": "business",
    "expense": "10685.60",
    "income": "13135.50",
    "label": "wirtschaftlicher Geschäftsbetrieb",
    "result": "2449.90"
   },
   {
    "area": "",
    "expense": "115.00",
    "income": "0.00",
    "label": "ohne Zuordnung",
    "result": "-115.00"
   }
  ],
  "business_result": "2449.90",
  "business_result_after": "2449.90",
  "declaration": {
   "checked_until": 2024,
   "due": false,
   "known": true,
   "next_from": 2025,
   "next_to": 2027,
   "text": "Die Jahre 2025 bis 2027 sind noch nicht vom Finanzamt geprüft. Die Steuererklärung dafür ist fällig, sobald das Finanzamt dazu auffordert, spätestens im Jahr 2028 (Erklärung samt Anlage Gem)."
  },
  "depreciation": {
   "areas": [
    {
     "adjustment": "-210.00",
     "area": "ideal",
     "depreciation": "165.00",
     "label": "ideeller Bereich",
     "purchases": "0.00",
     "residual": "45.00"
    },
    {
     "adjustment": "4700.00",
     "area": "purpose",
     "depreciation": "100.00",
     "label": "Zweckbetrieb",
     "purchases": "4800.00",
     "residual": "0.00"
    }
   ],
   "business_adjustment": "0.00"
  },
  "enabled": true,
  "end_date": "2026-12-31",
  "free_limit": {
   "income": "13135.50",
   "limit": "50000.00",
   "percent": 26,
   "status": "ok"
  },
  "history": [
   {
    "income": "0.00",
    "label": "2024",
    "result": "0.00",
    "year": 2024
   },
   {
    "income": "0.00",
    "label": "2025",
    "result": "0.00",
    "year": 2025
   }
  ],
  "label": "2026",
  "own_areas": [
   {
    "area": "ideal",
    "expense": "10096.85",
    "income": "14195.00",
    "label": "ideeller Bereich",
    "result": "4098.15"
   },
   {
    "area": "assets",
    "expense": "0.00",
    "income": "37.50",
    "label": "Vermögensverwaltung",
    "result": "37.50"
   },
   {
    "area": "purpose",
    "expense": "3485.00",
    "income": "0.00",
    "label": "Zweckbetrieb",
    "result": "-3485.00"
   },
   {
    "area": "business",
    "expense": "10685.60",
    "income": "13135.50",
    "label": "wirtschaftlicher Geschäftsbetrieb",
    "result": "2449.90"
   },
   {
    "area": "",
    "expense": "115.00",
    "income": "0.00",
    "label": "ohne Zuordnung",
    "result": "-115.00"
   }
  ],
  "period": 2026,
  "root": {
   "id": 3092,
   "is_self": true,
   "name": "Schützenverein Musterstadt 1823 e.V."
  },
  "small_business": {
   "current": "13135.50",
   "current_limit": "100000.00",
   "previous": "0.00",
   "previous_limit": "25000.00",
   "status": "ok"
  },
  "start_date": "2026-01-01",
  "today": "2026-11-28",
  "units": [],
  "warnings": [
   {
    "kind": "unassigned",
    "text": "Buchungen über 115,00 € haben keinen steuerlichen Bereich. Bitte den Kategorien einen Bereich zuordnen, sonst fehlen sie in der Ampel."
   }
  ],
  "year": 2026
 }
]

export const ueberblick: (Overview)[] = [
 {
  "accounts": [
   {
    "end": "4454.17",
    "expense": "24281.20",
    "id": 372,
    "income": "14815.00",
    "is_active": true,
    "kind": "bank",
    "kind_label": "Bankkonto",
    "name": "Girokonto",
    "start": "8420.37",
    "transfer_in": "11500.00",
    "transfer_out": "6000.00"
   },
   {
    "end": "2264.25",
    "expense": "141.25",
    "id": 373,
    "income": "12555.50",
    "is_active": true,
    "kind": "cash",
    "kind_label": "Barkasse",
    "name": "Barkasse",
    "start": "350.00",
    "transfer_in": "1000.00",
    "transfer_out": "11500.00"
   },
   {
    "end": "20037.50",
    "expense": "0.00",
    "id": 374,
    "income": "37.50",
    "is_active": true,
    "kind": "savings",
    "kind_label": "Sparkonto",
    "name": "Sparkonto Rücklage",
    "start": "15000.00",
    "transfer_in": "5000.00",
    "transfer_out": "0.00"
   }
  ],
  "booking_count": 73,
  "categories": [
   {
    "expense": "6659.70",
    "id": 1497,
    "income": "15.00",
    "name": "Bankgebühren",
    "tax_area": "ideal"
   },
   {
    "expense": "136.25",
    "id": 1498,
    "income": "0.00",
    "name": "Bürobedarf und Porto",
    "tax_area": "ideal"
   },
   {
    "expense": "633.50",
    "id": 1495,
    "income": "0.00",
    "name": "Ehrungen und Orden",
    "tax_area": "ideal"
   },
   {
    "expense": "25.00",
    "id": 1488,
    "income": "13020.00",
    "name": "Mitgliedsbeiträge",
    "tax_area": "ideal"
   },
   {
    "expense": "3485.00",
    "id": 1493,
    "income": "0.00",
    "name": "Musik und Tambourkorps",
    "tax_area": "purpose"
   },
   {
    "expense": "1620.00",
    "id": 1494,
    "income": "0.00",
    "name": "Saalmiete",
    "tax_area": "ideal"
   },
   {
    "expense": "6470.00",
    "id": 1491,
    "income": "4330.00",
    "name": "Schützenfest Festzelt",
    "tax_area": "business"
   },
   {
    "expense": "4215.60",
    "id": 1492,
    "income": "8805.50",
    "name": "Schützenfest Getränke",
    "tax_area": "business"
   },
   {
    "expense": "115.00",
    "id": 1500,
    "income": "0.00",
    "name": "Sonderausgaben",
    "tax_area": ""
   },
   {
    "expense": "0.00",
    "id": 1489,
    "income": "1200.00",
    "name": "Spenden",
    "tax_area": "ideal"
   },
   {
    "expense": "612.40",
    "id": 1496,
    "income": "0.00",
    "name": "Versicherungen",
    "tax_area": "ideal"
   },
   {
    "expense": "0.00",
    "id": 1490,
    "income": "37.50",
    "name": "Zinsen",
    "tax_area": "assets"
   },
   {
    "expense": "450.00",
    "id": 1499,
    "income": "0.00",
    "name": "Zuschüsse Korps und Züge",
    "tax_area": "ideal"
   }
  ],
  "end_date": "2026-12-31",
  "label": "2026",
  "start_date": "2026-01-01",
  "tax_areas": [
   {
    "area": "ideal",
    "expense": "10136.85",
    "income": "14235.00",
    "label": "ideeller Bereich"
   },
   {
    "area": "assets",
    "expense": "0.00",
    "income": "37.50",
    "label": "Vermögensverwaltung"
   },
   {
    "area": "purpose",
    "expense": "3485.00",
    "income": "0.00",
    "label": "Zweckbetrieb"
   },
   {
    "area": "business",
    "expense": "10685.60",
    "income": "13135.50",
    "label": "wirtschaftlicher Geschäftsbetrieb"
   },
   {
    "area": "",
    "expense": "115.00",
    "income": "0.00",
    "label": "ohne Zuordnung"
   }
  ],
  "tax_areas_enabled": true,
  "totals": {
   "end": "26755.92",
   "expense": "24422.45",
   "income": "27408.00",
   "result": "2985.55",
   "start": "23770.37"
  },
  "year": 2026,
  "years": [
   {
    "label": "2026",
    "year": 2026
   }
  ]
 },
 {
  "accounts": [],
  "booking_count": 0,
  "categories": [],
  "end_date": "2025-12-31",
  "label": "2025",
  "start_date": "2025-01-01",
  "tax_areas": [],
  "tax_areas_enabled": true,
  "totals": {
   "end": "0.00",
   "expense": "0.00",
   "income": "0.00",
   "result": "0.00",
   "start": "0.00"
  },
  "year": 2025,
  "years": [
   {
    "label": "2026",
    "year": 2026
   }
  ]
 }
]

export const umsatzsteuer: (VatReport)[] = [
 {
  "actual_input_tax": "0.00",
  "counted_at": "",
  "end": "2026-12-31",
  "flat_input_tax": "1.47",
  "flat_rate": false,
  "flat_rate_allowed": true,
  "flat_rate_used": false,
  "index": 1,
  "label": "2026",
  "lines": [
   {
    "base": "21.01",
    "base_euros": 21,
    "code": "81",
    "label": "Steuerpflichtige Umsätze zu 19 %",
    "tax": "3.99"
   },
   {
    "base": "0.00",
    "base_euros": 0,
    "code": "86",
    "label": "Steuerpflichtige Umsätze zu 7 %",
    "tax": "0.00"
   },
   {
    "base": "0.00",
    "base_euros": 0,
    "code": "48",
    "label": "Steuerfreie Umsätze ohne Vorsteuerabzug",
    "tax": null
   },
   {
    "base": null,
    "base_euros": null,
    "code": "66",
    "label": "Vorsteuerbeträge aus Rechnungen",
    "tax": "0.00"
   },
   {
    "base": null,
    "base_euros": null,
    "code": "83",
    "label": "Verbleibende Umsatzsteuer-Vorauszahlung bzw. Überschuss (−)",
    "tax": "3.99"
   }
  ],
  "period": "year",
  "periods": [
   {
    "index": 1,
    "label": "2026"
   }
  ],
  "previous_taxable": "0.00",
  "registered": false,
  "start": "2026-01-01",
  "units": [],
  "warnings": [
   {
    "kind": "small",
    "text": "Der Verein ist als Kleinunternehmer eingetragen (§ 19 UStG). Dann wird keine Umsatzsteuer abgeführt und keine Vorsteuer abgezogen; die Auswertung zeigt nur, was bei Steuerpflicht anfiele."
   },
   {
    "kind": "ideal",
    "text": "1 Einnahmen im ideellen Bereich oder ohne Bereich haben einen Steuersatz. Mitgliedsbeiträge und Spenden sind nicht steuerbar; bitte die Buchungen prüfen."
   }
  ],
  "year": 2026
 }
]

export const veranstaltungen: (Project[])[] = [
 [
  {
   "booking_count": 0,
   "department": 3093,
   "department_name": "Gren",
   "description": "",
   "ends_on": "2026-11-28",
   "event_count": 0,
   "expense": "0.00",
   "id": 141,
   "income": "0.00",
   "name": "Zugfahrt",
   "plan_expense": null,
   "plan_income": null,
   "result": "0.00",
   "series": null,
   "series_name": null,
   "starts_on": "2026-11-28",
   "status": "planned",
   "status_label": "geplant",
   "version": 1
  },
  {
   "booking_count": 11,
   "department": null,
   "department_name": null,
   "description": "Beispiel: Festzelt, Getränke und Musik des Schützenfests (erfundene Zahlen).",
   "ends_on": "2026-08-25",
   "event_count": 1,
   "expense": "12885.60",
   "id": 140,
   "income": "13460.50",
   "name": "Schützenfest 2026",
   "plan_expense": "12500.00",
   "plan_income": "13000.00",
   "result": "574.90",
   "series": 124,
   "series_name": "Schützenfest",
   "starts_on": "2026-08-23",
   "status": "done",
   "status_label": "abgeschlossen",
   "version": 1
  }
 ]
]

export const vermoegen: (NetAssets)[] = [
 {
  "accounts": [
   {
    "balance": "4454.17",
    "id": 372,
    "kind": "bank",
    "name": "Girokonto"
   },
   {
    "balance": "2264.25",
    "id": 373,
    "kind": "cash",
    "name": "Barkasse"
   },
   {
    "balance": "20037.50",
    "id": 374,
    "kind": "savings",
    "name": "Sparkonto Rücklage"
   }
  ],
  "assets_total": "31455.92",
  "cash": "26755.92",
  "end_date": "2026-12-31",
  "fixed_assets": {
   "count": 1,
   "total": "4700.00"
  },
  "free": "29455.92",
  "label": "2026",
  "liabilities": {
   "count": 0,
   "items": [],
   "total": "0.00"
  },
  "net": "31455.92",
  "receivables": {
   "count": 0,
   "total": "0.00"
  },
  "reserves": {
   "items": [
    {
     "balance": "2000.00",
     "name": "Dach Schützenhaus"
    }
   ],
   "total": "2000.00"
  },
  "start_date": "2026-01-01",
  "year": 2026
 }
]

export const vorlagen: (CategoryTemplate[])[] = [
 [
  {
   "categories": [
    {
     "artist_fees": false,
     "donations": false,
     "exists": true,
     "kind": "income",
     "kind_label": "Einnahmen",
     "name": "Mitgliedsbeiträge",
     "tax_area": "ideal",
     "tax_area_label": "ideeller Bereich"
    },
    {
     "artist_fees": false,
     "donations": false,
     "exists": false,
     "kind": "income",
     "kind_label": "Einnahmen",
     "name": "Aufnahmegebühren",
     "tax_area": "ideal",
     "tax_area_label": "ideeller Bereich"
    },
    {
     "artist_fees": false,
     "donations": true,
     "exists": true,
     "kind": "income",
     "kind_label": "Einnahmen",
     "name": "Spenden",
     "tax_area": "ideal",
     "tax_area_label": "ideeller Bereich"
    },
    {
     "artist_fees": false,
     "donations": false,
     "exists": false,
     "kind": "income",
     "kind_label": "Einnahmen",
     "name": "Zuschüsse",
     "tax_area": "ideal",
     "tax_area_label": "ideeller Bereich"
    },
    {
     "artist_fees": false,
     "donations": false,
     "exists": true,
     "kind": "income",
     "kind_label": "Einnahmen",
     "name": "Zinsen",
     "tax_area": "assets",
     "tax_area_label": "Vermögensverwaltung"
    },
    {
     "artist_fees": false,
     "donations": false,
     "exists": false,
     "kind": "income",
     "kind_label": "Einnahmen",
     "name": "Sponsoring (nur Nennung)",
     "tax_area": "assets",
     "tax_area_label": "Vermögensverwaltung"
    },
    {
     "artist_fees": false,
     "donations": false,
     "exists": false,
     "kind": "income",
     "kind_label": "Einnahmen",
     "name": "Werbeeinnahmen (Bande, Anzeigen)",
     "tax_area": "business",
     "tax_area_label": "wirtschaftlicher Geschäftsbetrieb"
    },
    {
     "artist_fees": false,
     "donations": false,
     "exists": false,
     "kind": "both",
     "kind_label": "Einnahmen und Ausgaben",
     "name": "Vereinsfest Speisen und Getränke",
     "tax_area": "business",
     "tax_area_label": "wirtschaftlicher Geschäftsbetrieb"
    },
    {
     "artist_fees": false,
     "donations": false,
     "exists": false,
     "kind": "expense",
     "kind_label": "Ausgaben",
     "name": "Verbandsbeiträge",
     "tax_area": "ideal",
     "tax_area_label": "ideeller Bereich"
    },
    {
     "artist_fees": false,
     "donations": false,
     "exists": true,
     "kind": "expense",
     "kind_label": "Ausgaben",
     "name": "Versicherungen",
     "tax_area": "ideal",
     "tax_area_label": "ideeller Bereich"
    },
    {
     "artist_fees": false,
     "donations": false,
     "exists": true,
     "kind": "expense",
     "kind_label": "Ausgaben",
     "name": "Bankgebühren",
     "tax_area": "ideal",
     "tax_area_label": "ideeller Bereich"
    },
    {
     "artist_fees": false,
     "donations": false,
     "exists": true,
     "kind": "expense",
     "kind_label": "Ausgaben",
     "name": "Bürobedarf und Porto",
     "tax_area": "ideal",
     "tax_area_label": "ideeller Bereich"
    },
    {
     "artist_fees": false,
     "donations": false,
     "exists": false,
     "kind": "expense",
     "kind_label": "Ausgaben",
     "name": "Ehrungen und Geschenke",
     "tax_area": "ideal",
     "tax_area_label": "ideeller Bereich"
    },
    {
     "artist_fees": false,
     "donations": false,
     "exists": false,
     "kind": "expense",
     "kind_label": "Ausgaben",
     "name": "Versammlungen",
     "tax_area": "ideal",
     "tax_area_label": "ideeller Bereich"
    },
    {
     "artist_fees": false,
     "donations": false,
     "exists": false,
     "kind": "both",
     "kind_label": "Einnahmen und Ausgaben",
     "name": "Veranstaltungen",
     "tax_area": "purpose",
     "tax_area_label": "Zweckbetrieb"
    },
    {
     "artist_fees": false,
     "donations": false,
     "exists": false,
     "kind": "expense",
     "kind_label": "Ausgaben",
     "name": "Miete und Nebenkosten",
     "tax_area": "ideal",
     "tax_area_label": "ideeller Bereich"
    },
    {
     "artist_fees": false,
     "donations": false,
     "exists": false,
     "kind": "expense",
     "kind_label": "Ausgaben",
     "name": "Anschaffungen",
     "tax_area": "ideal",
     "tax_area_label": "ideeller Bereich"
    },
    {
     "artist_fees": false,
     "donations": false,
     "exists": false,
     "kind": "expense",
     "kind_label": "Ausgaben",
     "name": "Reisekosten",
     "tax_area": "ideal",
     "tax_area_label": "ideeller Bereich"
    },
    {
     "artist_fees": false,
     "donations": false,
     "exists": false,
     "kind": "both",
     "kind_label": "Einnahmen und Ausgaben",
     "name": "Sonstiges",
     "tax_area": "ideal",
     "tax_area_label": "ideeller Bereich"
    }
   ],
   "key": "allgemein",
   "label": "Allgemeiner Verein"
  },
  {
   "categories": [
    {
     "artist_fees": false,
     "donations": false,
     "exists": true,
     "kind": "income",
     "kind_label": "Einnahmen",
     "name": "Mitgliedsbeiträge",
     "tax_area": "ideal",
     "tax_area_label": "ideeller Bereich"
    },
    {
     "artist_fees": false,
     "donations": false,
     "exists": false,
     "kind": "income",
     "kind_label": "Einnahmen",
     "name": "Aufnahmegebühren",
     "tax_area": "ideal",
     "tax_area_label": "ideeller Bereich"
    },
    {
     "artist_fees": false,
     "donations": true,
     "exists": true,
     "kind": "income",
     "kind_label": "Einnahmen",
     "name": "Spenden",
     "tax_area": "ideal",
     "tax_area_label": "ideeller Bereich"
    },
    {
     "artist_fees": false,
     "donations": false,
     "exists": false,
     "kind": "income",
     "kind_label": "Einnahmen",
     "name": "Zuschüsse",
     "tax_area": "ideal",
     "tax_area_label": "ideeller Bereich"
    },
    {
     "artist_fees": false,
     "donations": false,
     "exists": true,
     "kind": "income",
     "kind_label": "Einnahmen",
     "name": "Zinsen",
     "tax_area": "assets",
     "tax_area_label": "Vermögensverwaltung"
    },
    {
     "artist_fees": false,
     "donations": false,
     "exists": false,
     "kind": "income",
     "kind_label": "Einnahmen",
     "name": "Sponsoring (nur Nennung)",
     "tax_area": "assets",
     "tax_area_label": "Vermögensverwaltung"
    },
    {
     "artist_fees": false,
     "donations": false,
     "exists": false,
     "kind": "income",
     "kind_label": "Einnahmen",
     "name": "Werbeeinnahmen (Bande, Anzeigen)",
     "tax_area": "business",
     "tax_area_label": "wirtschaftlicher Geschäftsbetrieb"
    },
    {
     "artist_fees": false,
     "donations": false,
     "exists": false,
     "kind": "both",
     "kind_label": "Einnahmen und Ausgaben",
     "name": "Vereinsfest Speisen und Getränke",
     "tax_area": "business",
     "tax_area_label": "wirtschaftlicher Geschäftsbetrieb"
    },
    {
     "artist_fees": false,
     "donations": false,
     "exists": false,
     "kind": "expense",
     "kind_label": "Ausgaben",
     "name": "Verbandsbeiträge",
     "tax_area": "ideal",
     "tax_area_label": "ideeller Bereich"
    },
    {
     "artist_fees": false,
     "donations": false,
     "exists": true,
     "kind": "expense",
     "kind_label": "Ausgaben",
     "name": "Versicherungen",
     "tax_area": "ideal",
     "tax_area_label": "ideeller Bereich"
    },
    {
     "artist_fees": false,
     "donations": false,
     "exists": true,
     "kind": "expense",
     "kind_label": "Ausgaben",
     "name": "Bankgebühren",
     "tax_area": "ideal",
     "tax_area_label": "ideeller Bereich"
    },
    {
     "artist_fees": false,
     "donations": false,
     "exists": true,
     "kind": "expense",
     "kind_label": "Ausgaben",
     "name": "Bürobedarf und Porto",
     "tax_area": "ideal",
     "tax_area_label": "ideeller Bereich"
    },
    {
     "artist_fees": false,
     "donations": false,
     "exists": false,
     "kind": "expense",
     "kind_label": "Ausgaben",
     "name": "Ehrungen und Geschenke",
     "tax_area": "ideal",
     "tax_area_label": "ideeller Bereich"
    },
    {
     "artist_fees": false,
     "donations": false,
     "exists": false,
     "kind": "expense",
     "kind_label": "Ausgaben",
     "name": "Versammlungen",
     "tax_area": "ideal",
     "tax_area_label": "ideeller Bereich"
    },
    {
     "artist_fees": false,
     "donations": false,
     "exists": true,
     "kind": "both",
     "kind_label": "Einnahmen und Ausgaben",
     "name": "Schützenfest Festzelt",
     "tax_area": "business",
     "tax_area_label": "wirtschaftlicher Geschäftsbetrieb"
    },
    {
     "artist_fees": false,
     "donations": false,
     "exists": false,
     "kind": "income",
     "kind_label": "Einnahmen",
     "name": "Schützenfest Eintritt",
     "tax_area": "business",
     "tax_area_label": "wirtschaftlicher Geschäftsbetrieb"
    },
    {
     "artist_fees": true,
     "donations": false,
     "exists": false,
     "kind": "expense",
     "kind_label": "Ausgaben",
     "name": "Musik und Spielmannszüge",
     "tax_area": "business",
     "tax_area_label": "wirtschaftlicher Geschäftsbetrieb"
    },
    {
     "artist_fees": false,
     "donations": false,
     "exists": false,
     "kind": "expense",
     "kind_label": "Ausgaben",
     "name": "Schießsport Munition und Scheiben",
     "tax_area": "ideal",
     "tax_area_label": "ideeller Bereich"
    },
    {
     "artist_fees": false,
     "donations": false,
     "exists": false,
     "kind": "expense",
     "kind_label": "Ausgaben",
     "name": "Schießstand",
     "tax_area": "ideal",
     "tax_area_label": "ideeller Bereich"
    },
    {
     "artist_fees": false,
     "donations": false,
     "exists": false,
     "kind": "expense",
     "kind_label": "Ausgaben",
     "name": "Orden und Königssilber",
     "tax_area": "ideal",
     "tax_area_label": "ideeller Bereich"
    },
    {
     "artist_fees": false,
     "donations": false,
     "exists": false,
     "kind": "expense",
     "kind_label": "Ausgaben",
     "name": "Uniformen und Fahnen",
     "tax_area": "ideal",
     "tax_area_label": "ideeller Bereich"
    }
   ],
   "key": "schuetzen",
   "label": "Schützenverein"
  },
  {
   "categories": [
    {
     "artist_fees": false,
     "donations": false,
     "exists": true,
     "kind": "income",
     "kind_label": "Einnahmen",
     "name": "Mitgliedsbeiträge",
     "tax_area": "ideal",
     "tax_area_label": "ideeller Bereich"
    },
    {
     "artist_fees": false,
     "donations": false,
     "exists": false,
     "kind": "income",
     "kind_label": "Einnahmen",
     "name": "Aufnahmegebühren",
     "tax_area": "ideal",
     "tax_area_label": "ideeller Bereich"
    },
    {
     "artist_fees": false,
     "donations": true,
     "exists": true,
     "kind": "income",
     "kind_label": "Einnahmen",
     "name": "Spenden",
     "tax_area": "ideal",
     "tax_area_label": "ideeller Bereich"
    },
    {
     "artist_fees": false,
     "donations": false,
     "exists": false,
     "kind": "income",
     "kind_label": "Einnahmen",
     "name": "Zuschüsse",
     "tax_area": "ideal",
     "tax_area_label": "ideeller Bereich"
    },
    {
     "artist_fees": false,
     "donations": false,
     "exists": true,
     "kind": "income",
     "kind_label": "Einnahmen",
     "name": "Zinsen",
     "tax_area": "assets",
     "tax_area_label": "Vermögensverwaltung"
    },
    {
     "artist_fees": false,
     "donations": false,
     "exists": false,
     "kind": "income",
     "kind_label": "Einnahmen",
     "name": "Sponsoring (nur Nennung)",
     "tax_area": "assets",
     "tax_area_label": "Vermögensverwaltung"
    },
    {
     "artist_fees": false,
     "donations": false,
     "exists": false,
     "kind": "income",
     "kind_label": "Einnahmen",
     "name": "Werbeeinnahmen (Bande, Anzeigen)",
     "tax_area": "business",
     "tax_area_label": "wirtschaftlicher Geschäftsbetrieb"
    },
    {
     "artist_fees": false,
     "donations": false,
     "exists": false,
     "kind": "both",
     "kind_label": "Einnahmen und Ausgaben",
     "name": "Vereinsfest Speisen und Getränke",
     "tax_area": "business",
     "tax_area_label": "wirtschaftlicher Geschäftsbetrieb"
    },
    {
     "artist_fees": false,
     "donations": false,
     "exists": false,
     "kind": "expense",
     "kind_label": "Ausgaben",
     "name": "Verbandsbeiträge",
     "tax_area": "ideal",
     "tax_area_label": "ideeller Bereich"
    },
    {
     "artist_fees": false,
     "donations": false,
     "exists": true,
     "kind": "expense",
     "kind_label": "Ausgaben",
     "name": "Versicherungen",
     "tax_area": "ideal",
     "tax_area_label": "ideeller Bereich"
    },
    {
     "artist_fees": false,
     "donations": false,
     "exists": true,
     "kind": "expense",
     "kind_label": "Ausgaben",
     "name": "Bankgebühren",
     "tax_area": "ideal",
     "tax_area_label": "ideeller Bereich"
    },
    {
     "artist_fees": false,
     "donations": false,
     "exists": true,
     "kind": "expense",
     "kind_label": "Ausgaben",
     "name": "Bürobedarf und Porto",
     "tax_area": "ideal",
     "tax_area_label": "ideeller Bereich"
    },
    {
     "artist_fees": false,
     "donations": false,
     "exists": false,
     "kind": "expense",
     "kind_label": "Ausgaben",
     "name": "Ehrungen und Geschenke",
     "tax_area": "ideal",
     "tax_area_label": "ideeller Bereich"
    },
    {
     "artist_fees": false,
     "donations": false,
     "exists": false,
     "kind": "expense",
     "kind_label": "Ausgaben",
     "name": "Versammlungen",
     "tax_area": "ideal",
     "tax_area_label": "ideeller Bereich"
    },
    {
     "artist_fees": false,
     "donations": false,
     "exists": false,
     "kind": "income",
     "kind_label": "Einnahmen",
     "name": "Sportveranstaltungen Eintritt",
     "tax_area": "purpose",
     "tax_area_label": "Zweckbetrieb"
    },
    {
     "artist_fees": false,
     "donations": false,
     "exists": false,
     "kind": "expense",
     "kind_label": "Ausgaben",
     "name": "Übungsleiter",
     "tax_area": "ideal",
     "tax_area_label": "ideeller Bereich"
    },
    {
     "artist_fees": false,
     "donations": false,
     "exists": false,
     "kind": "expense",
     "kind_label": "Ausgaben",
     "name": "Startgelder und Meldegebühren",
     "tax_area": "ideal",
     "tax_area_label": "ideeller Bereich"
    },
    {
     "artist_fees": false,
     "donations": false,
     "exists": false,
     "kind": "expense",
     "kind_label": "Ausgaben",
     "name": "Sportgeräte und Trikots",
     "tax_area": "ideal",
     "tax_area_label": "ideeller Bereich"
    },
    {
     "artist_fees": false,
     "donations": false,
     "exists": false,
     "kind": "expense",
     "kind_label": "Ausgaben",
     "name": "Hallen- und Platzmiete",
     "tax_area": "ideal",
     "tax_area_label": "ideeller Bereich"
    },
    {
     "artist_fees": false,
     "donations": false,
     "exists": false,
     "kind": "both",
     "kind_label": "Einnahmen und Ausgaben",
     "name": "Vereinsheim Bewirtung",
     "tax_area": "business",
     "tax_area_label": "wirtschaftlicher Geschäftsbetrieb"
    }
   ],
   "key": "sport",
   "label": "Sportverein"
  },
  {
   "categories": [
    {
     "artist_fees": false,
     "donations": false,
     "exists": true,
     "kind": "income",
     "kind_label": "Einnahmen",
     "name": "Mitgliedsbeiträge",
     "tax_area": "ideal",
     "tax_area_label": "ideeller Bereich"
    },
    {
     "artist_fees": false,
     "donations": false,
     "exists": false,
     "kind": "income",
     "kind_label": "Einnahmen",
     "name": "Aufnahmegebühren",
     "tax_area": "ideal",
     "tax_area_label": "ideeller Bereich"
    },
    {
     "artist_fees": false,
     "donations": true,
     "exists": true,
     "kind": "income",
     "kind_label": "Einnahmen",
     "name": "Spenden",
     "tax_area": "ideal",
     "tax_area_label": "ideeller Bereich"
    },
    {
     "artist_fees": false,
     "donations": false,
     "exists": false,
     "kind": "income",
     "kind_label": "Einnahmen",
     "name": "Zuschüsse",
     "tax_area": "ideal",
     "tax_area_label": "ideeller Bereich"
    },
    {
     "artist_fees": false,
     "donations": false,
     "exists": true,
     "kind": "income",
     "kind_label": "Einnahmen",
     "name": "Zinsen",
     "tax_area": "assets",
     "tax_area_label": "Vermögensverwaltung"
    },
    {
     "artist_fees": false,
     "donations": false,
     "exists": false,
     "kind": "income",
     "kind_label": "Einnahmen",
     "name": "Sponsoring (nur Nennung)",
     "tax_area": "assets",
     "tax_area_label": "Vermögensverwaltung"
    },
    {
     "artist_fees": false,
     "donations": false,
     "exists": false,
     "kind": "income",
     "kind_label": "Einnahmen",
     "name": "Werbeeinnahmen (Bande, Anzeigen)",
     "tax_area": "business",
     "tax_area_label": "wirtschaftlicher Geschäftsbetrieb"
    },
    {
     "artist_fees": false,
     "donations": false,
     "exists": false,
     "kind": "both",
     "kind_label": "Einnahmen und Ausgaben",
     "name": "Vereinsfest Speisen und Getränke",
     "tax_area": "business",
     "tax_area_label": "wirtschaftlicher Geschäftsbetrieb"
    },
    {
     "artist_fees": false,
     "donations": false,
     "exists": false,
     "kind": "expense",
     "kind_label": "Ausgaben",
     "name": "Verbandsbeiträge",
     "tax_area": "ideal",
     "tax_area_label": "ideeller Bereich"
    },
    {
     "artist_fees": false,
     "donations": false,
     "exists": true,
     "kind": "expense",
     "kind_label": "Ausgaben",
     "name": "Versicherungen",
     "tax_area": "ideal",
     "tax_area_label": "ideeller Bereich"
    },
    {
     "artist_fees": false,
     "donations": false,
     "exists": true,
     "kind": "expense",
     "kind_label": "Ausgaben",
     "name": "Bankgebühren",
     "tax_area": "ideal",
     "tax_area_label": "ideeller Bereich"
    },
    {
     "artist_fees": false,
     "donations": false,
     "exists": true,
     "kind": "expense",
     "kind_label": "Ausgaben",
     "name": "Bürobedarf und Porto",
     "tax_area": "ideal",
     "tax_area_label": "ideeller Bereich"
    },
    {
     "artist_fees": false,
     "donations": false,
     "exists": false,
     "kind": "expense",
     "kind_label": "Ausgaben",
     "name": "Ehrungen und Geschenke",
     "tax_area": "ideal",
     "tax_area_label": "ideeller Bereich"
    },
    {
     "artist_fees": false,
     "donations": false,
     "exists": false,
     "kind": "expense",
     "kind_label": "Ausgaben",
     "name": "Versammlungen",
     "tax_area": "ideal",
     "tax_area_label": "ideeller Bereich"
    },
    {
     "artist_fees": false,
     "donations": false,
     "exists": false,
     "kind": "income",
     "kind_label": "Einnahmen",
     "name": "Konzerte Eintritt",
     "tax_area": "purpose",
     "tax_area_label": "Zweckbetrieb"
    },
    {
     "artist_fees": false,
     "donations": false,
     "exists": false,
     "kind": "income",
     "kind_label": "Einnahmen",
     "name": "Auftritte gegen Entgelt",
     "tax_area": "business",
     "tax_area_label": "wirtschaftlicher Geschäftsbetrieb"
    },
    {
     "artist_fees": true,
     "donations": false,
     "exists": false,
     "kind": "expense",
     "kind_label": "Ausgaben",
     "name": "Dirigent und Ausbilder",
     "tax_area": "ideal",
     "tax_area_label": "ideeller Bereich"
    },
    {
     "artist_fees": false,
     "donations": false,
     "exists": false,
     "kind": "expense",
     "kind_label": "Ausgaben",
     "name": "Noten und Instrumente",
     "tax_area": "ideal",
     "tax_area_label": "ideeller Bereich"
    },
    {
     "artist_fees": false,
     "donations": false,
     "exists": false,
     "kind": "expense",
     "kind_label": "Ausgaben",
     "name": "Probenraum",
     "tax_area": "ideal",
     "tax_area_label": "ideeller Bereich"
    },
    {
     "artist_fees": false,
     "donations": false,
     "exists": false,
     "kind": "expense",
     "kind_label": "Ausgaben",
     "name": "Trachten und Uniformen",
     "tax_area": "ideal",
     "tax_area_label": "ideeller Bereich"
    }
   ],
   "key": "musik",
   "label": "Musikverein"
  }
 ]
]
