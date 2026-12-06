// Erzeugt von scripts/feldabgleich.mjs aus backend/config/feldabgleich, nicht von Hand ändern.
// Echte Antworten des Servers (Demoverein, erfundene Daten). Meldet die Typprüfung
// hier einen Fehler, passen Server und Typ nicht zusammen: den Typ in
// src/api/expenses.ts anpassen (oder den Server).
import type { ExpenseClaim, ExpenseList, ExpenseSettings, TransferOverview } from '../../api/expenses.ts'

export const auslage: (ExpenseClaim)[] = [
 {
  "advance": null,
  "advance_number": "",
  "amount_due": "12.60",
  "approved_amount": null,
  "approved_once": false,
  "budget": [],
  "can_edit": true,
  "can_pay": true,
  "confirm_unit": "",
  "created_at": "2026-12-06T22:14:23.767708Z",
  "decided_at": null,
  "department": null,
  "department_name": "",
  "epc": "",
  "events": [
   {
    "at": "2026-12-06T22:14:23.777417Z",
    "kind": "created",
    "label": "angelegt",
    "text": "von der Kasse erfasst",
    "who": "Vera Vorstand"
   },
   {
    "at": "2026-12-06T22:14:23.850300Z",
    "kind": "submitted",
    "label": "eingereicht",
    "text": "",
    "who": "Vera Vorstand"
   }
  ],
  "file_count": 0,
  "files": [],
  "hints": [],
  "id": 5,
  "invoice_to": "none",
  "kind": "mileage",
  "km": "42.0",
  "km_rate": "0.30",
  "lines": [
   {
    "amount": "12.60",
    "category": null,
    "category_name": "",
    "id": 5,
    "text": "42,0 km × 0,30 €"
   }
  ],
  "membership": 31,
  "name": "Erdachtberg, Mia",
  "needs_confirm": false,
  "needs_second": false,
  "note": "",
  "number": "A2026-0005",
  "own": true,
  "paid_at": null,
  "payee": {
   "bic": "",
   "holder": "Erika Muster",
   "iban": "DE02120300000000202051"
  },
  "payout": "bank",
  "problems": {},
  "project": null,
  "project_name": "",
  "purchase_date": "2026-12-06",
  "purpose": "Fahrt zum Bezirksschießen",
  "reduce_reason": "",
  "reject_reason": "",
  "reviewed": false,
  "route": "Musterstadt – Beispielhausen und zurück",
  "self_approved": false,
  "self_limit": "200.00",
  "source": "treasury",
  "status": "submitted",
  "status_label": "eingereicht",
  "submitted_at": "2026-12-06T22:14:23.845731Z",
  "total": "12.60",
  "version": 2
 },
 {
  "advance": null,
  "advance_number": "",
  "amount_due": "35.00",
  "approved_amount": null,
  "approved_once": false,
  "budget": [
   {
    "actual": "2300.00",
    "category": 6,
    "department": null,
    "open": "215.00",
    "plan": "2200.00",
    "with_this": "2550.00"
   }
  ],
  "can_edit": true,
  "can_pay": true,
  "confirm_unit": "",
  "created_at": "2026-12-06T22:14:23.436104Z",
  "decided_at": "2026-12-06T22:14:23.712256Z",
  "department": null,
  "department_name": "",
  "epc": "BCD\n002\n1\nSCT\n\nErika Muster\nDE02120300000000202051\nEUR35.00\n\n\nAuslage A2026-0004 Blumen für die Jubilare",
  "events": [
   {
    "at": "2026-12-06T22:14:23.444164Z",
    "kind": "created",
    "label": "angelegt",
    "text": "von der Kasse erfasst",
    "who": "Vera Vorstand"
   },
   {
    "at": "2026-12-06T22:14:23.512833Z",
    "kind": "file",
    "label": "Beleg ergänzt",
    "text": "",
    "who": "Vera Vorstand"
   },
   {
    "at": "2026-12-06T22:14:23.648720Z",
    "kind": "submitted",
    "label": "eingereicht",
    "text": "",
    "who": "Vera Vorstand"
   },
   {
    "at": "2026-12-06T22:14:23.717150Z",
    "kind": "self",
    "label": "selbst freigegeben",
    "text": "",
    "who": "Vera Vorstand"
   }
  ],
  "file_count": 1,
  "files": [
   {
    "content_type": "image/jpeg",
    "created_at": "2026-12-06T22:14:23.511099Z",
    "einvoice": null,
    "id": 4,
    "name": "foto.jpg",
    "size": 8228
   }
  ],
  "hints": [
   "Derselbe Beleg steckt schon in A2026-0001."
  ],
  "id": 4,
  "invoice_to": "none",
  "kind": "expense",
  "km": null,
  "km_rate": null,
  "lines": [
   {
    "amount": "35.00",
    "category": 6,
    "category_name": "Musik und Tambourkorps",
    "id": 4,
    "text": "Blumen"
   }
  ],
  "membership": 31,
  "name": "Erdachtberg, Mia",
  "needs_confirm": false,
  "needs_second": false,
  "note": "",
  "number": "A2026-0004",
  "own": true,
  "paid_at": null,
  "payee": {
   "bic": "",
   "holder": "Erika Muster",
   "iban": "DE02120300000000202051"
  },
  "payout": "bank",
  "problems": {},
  "project": null,
  "project_name": "",
  "purchase_date": "2026-12-06",
  "purpose": "Blumen für die Jubilare",
  "reduce_reason": "",
  "reject_reason": "",
  "reviewed": false,
  "route": "",
  "self_approved": true,
  "self_limit": "200.00",
  "source": "treasury",
  "status": "approved",
  "status_label": "freigegeben",
  "submitted_at": "2026-12-06T22:14:23.645391Z",
  "total": "35.00",
  "version": 3
 },
 {
  "advance": 2,
  "advance_number": "A2026-0002",
  "amount_due": "80.00",
  "approved_amount": null,
  "approved_once": false,
  "budget": [
   {
    "actual": "1285.00",
    "category": 6,
    "department": 24,
    "open": "180.00",
    "plan": "1150.00",
    "with_this": "1645.00"
   }
  ],
  "can_edit": true,
  "can_pay": true,
  "confirm_unit": "",
  "created_at": "2026-12-06T22:14:23.023806Z",
  "decided_at": "2026-12-06T22:14:23.378248Z",
  "department": 24,
  "department_name": "Tambourkorps Musterstadt",
  "epc": "BCD\n002\n1\nSCT\n\nErika Muster\nDE02120300000000202051\nEUR80.00\n\n\nAuslage A2026-0003 Einkauf Sommerfest",
  "events": [
   {
    "at": "2026-12-06T22:14:23.040387Z",
    "kind": "created",
    "label": "angelegt",
    "text": "von der Kasse erfasst",
    "who": "Vera Vorstand"
   },
   {
    "at": "2026-12-06T22:14:23.106042Z",
    "kind": "file",
    "label": "Beleg ergänzt",
    "text": "",
    "who": "Vera Vorstand"
   },
   {
    "at": "2026-12-06T22:14:23.172575Z",
    "kind": "file",
    "label": "Beleg ergänzt",
    "text": "",
    "who": "Vera Vorstand"
   },
   {
    "at": "2026-12-06T22:14:23.305779Z",
    "kind": "submitted",
    "label": "eingereicht",
    "text": "",
    "who": "Vera Vorstand"
   },
   {
    "at": "2026-12-06T22:14:23.382940Z",
    "kind": "self",
    "label": "selbst freigegeben",
    "text": "",
    "who": "Vera Vorstand"
   }
  ],
  "file_count": 2,
  "files": [
   {
    "content_type": "image/jpeg",
    "created_at": "2026-12-06T22:14:23.104216Z",
    "einvoice": null,
    "id": 2,
    "name": "foto.jpg",
    "size": 8228
   },
   {
    "content_type": "application/xml",
    "created_at": "2026-12-06T22:14:23.170919Z",
    "einvoice": {
     "date": "2026-11-01",
     "number": "BEISPIEL-001",
     "payable": "119.00",
     "seller": "Lieferant Beispiel"
    },
    "id": 3,
    "name": "rechnung.xml",
    "size": 3962
   }
  ],
  "hints": [
   "Der Kauf liegt mehr als 3 Monate zurück.",
   "Derselbe Beleg steckt schon in A2026-0001.",
   "Die E-Rechnung nennt 119,00 €, beantragt sind 180,00 € ohne Hinweis."
  ],
  "id": 3,
  "invoice_to": "none",
  "kind": "expense",
  "km": null,
  "km_rate": null,
  "lines": [
   {
    "amount": "180.00",
    "category": 6,
    "category_name": "Musik und Tambourkorps",
    "id": 3,
    "text": "Getränke"
   }
  ],
  "membership": 31,
  "name": "Erdachtberg, Mia",
  "needs_confirm": false,
  "needs_second": false,
  "note": "",
  "number": "A2026-0003",
  "own": true,
  "paid_at": null,
  "payee": {
   "bic": "",
   "holder": "Erika Muster",
   "iban": "DE02120300000000202051"
  },
  "payout": "bank",
  "problems": {},
  "project": 2,
  "project_name": "Biwak",
  "purchase_date": "2026-07-09",
  "purpose": "Einkauf Sommerfest",
  "reduce_reason": "",
  "reject_reason": "",
  "reviewed": false,
  "route": "",
  "self_approved": true,
  "self_limit": "200.00",
  "source": "treasury",
  "status": "approved",
  "status_label": "freigegeben",
  "submitted_at": "2026-12-06T22:14:23.302232Z",
  "total": "180.00",
  "version": 3
 },
 {
  "advance": null,
  "advance_number": "",
  "amount_due": "100.00",
  "approved_amount": null,
  "approved_once": true,
  "booking": 62,
  "booking_number": "2026-0062",
  "budget": [],
  "can_edit": true,
  "can_pay": true,
  "confirm_unit": "",
  "created_at": "2026-12-06T22:14:22.742744Z",
  "decided_at": "2026-12-06T22:14:22.868963Z",
  "department": null,
  "department_name": "",
  "epc": "",
  "events": [
   {
    "at": "2026-12-06T22:14:22.749429Z",
    "kind": "created",
    "label": "angelegt",
    "text": "von der Kasse erfasst",
    "who": "Vera Vorstand"
   },
   {
    "at": "2026-12-06T22:14:22.812177Z",
    "kind": "submitted",
    "label": "eingereicht",
    "text": "",
    "who": "Vera Vorstand"
   },
   {
    "at": "2026-12-06T22:14:22.873327Z",
    "kind": "self",
    "label": "selbst freigegeben",
    "text": "",
    "who": "Vera Vorstand"
   },
   {
    "at": "2026-12-06T22:14:22.955492Z",
    "kind": "paid",
    "label": "ausgezahlt",
    "text": "100,00 € von Barkasse (2026-0062)",
    "who": "Vera Vorstand"
   }
  ],
  "file_count": 0,
  "files": [],
  "hints": [],
  "id": 2,
  "invoice_to": "none",
  "kind": "advance",
  "km": null,
  "km_rate": null,
  "lines": [
   {
    "amount": "100.00",
    "category": null,
    "category_name": "",
    "id": 2,
    "text": "Einkauf"
   }
  ],
  "membership": 31,
  "name": "Erdachtberg, Mia",
  "needs_confirm": false,
  "needs_second": false,
  "note": "",
  "number": "A2026-0002",
  "own": true,
  "paid_at": "2026-12-06T22:14:22.952199Z",
  "payee": null,
  "payout": "cash",
  "problems": {},
  "project": null,
  "project_name": "",
  "purchase_date": null,
  "purpose": "Vorschuss für das Sommerfest",
  "reduce_reason": "",
  "reject_reason": "",
  "reviewed": false,
  "route": "",
  "self_approved": true,
  "self_limit": "200.00",
  "source": "treasury",
  "status": "paid",
  "status_label": "ausgezahlt",
  "submitted_at": "2026-12-06T22:14:22.809334Z",
  "total": "100.00",
  "version": 4
 },
 {
  "advance": null,
  "advance_number": "",
  "amount_due": "40.00",
  "approved_amount": "40.00",
  "approved_once": true,
  "booking": 61,
  "booking_number": "2026-0061",
  "budget": [],
  "can_edit": true,
  "can_pay": true,
  "confirm_unit": "",
  "created_at": "2026-12-06T22:14:18.419358Z",
  "decided_at": "2026-12-06T22:14:18.598960Z",
  "department": null,
  "department_name": "",
  "epc": "",
  "events": [
   {
    "at": "2026-12-06T22:14:18.434441Z",
    "kind": "created",
    "label": "angelegt",
    "text": "",
    "who": "Mia Erdachtberg"
   },
   {
    "at": "2026-12-06T22:14:18.448565Z",
    "kind": "submitted",
    "label": "eingereicht",
    "text": "",
    "who": "Mia Erdachtberg"
   },
   {
    "at": "2026-12-06T22:14:18.605101Z",
    "kind": "approved",
    "label": "freigegeben",
    "text": "40,00 € statt 45,90 €: Ein Hemd privat",
    "who": "Vera Vorstand"
   },
   {
    "at": "2026-12-06T22:14:18.731966Z",
    "kind": "paid",
    "label": "ausgezahlt",
    "text": "40,00 € von Girokonto (2026-0061)",
    "who": "Vera Vorstand"
   }
  ],
  "file_count": 1,
  "files": [
   {
    "content_type": "image/jpeg",
    "created_at": "2026-12-06T22:14:18.431695Z",
    "einvoice": null,
    "id": 1,
    "name": "foto.jpg",
    "size": 8228
   }
  ],
  "hints": [
   "Derselbe Beleg steckt schon in A2026-0003."
  ],
  "id": 1,
  "invoice_to": "none",
  "kind": "expense",
  "km": null,
  "km_rate": null,
  "lines": [
   {
    "amount": "45.90",
    "category": null,
    "category_name": "",
    "id": 1,
    "text": "Hemden"
   }
  ],
  "membership": 31,
  "name": "Erdachtberg, Mia",
  "needs_confirm": false,
  "needs_second": false,
  "note": "",
  "number": "A2026-0001",
  "own": false,
  "paid_at": "2026-12-06T22:14:18.727052Z",
  "payee": null,
  "payout": "bank",
  "problems": {},
  "project": null,
  "project_name": "",
  "purchase_date": "2026-12-04",
  "purpose": "Uniformteile für die Jugend",
  "reduce_reason": "Ein Hemd privat",
  "reject_reason": "",
  "reviewed": false,
  "route": "",
  "self_approved": false,
  "self_limit": "200.00",
  "source": "portal",
  "status": "paid",
  "status_label": "ausgezahlt",
  "submitted_at": "2026-12-06T22:14:18.444353Z",
  "total": "45.90",
  "version": 4
 }
]

export const einstellungen: (ExpenseSettings)[] = [
 {
  "advances_enabled": true,
  "can_edit": true,
  "confirm_departments": [
   16
  ],
  "departments": [
   {
    "id": 16,
    "name": "Batterie Donnerhall"
   },
   {
    "id": 3,
    "name": "Grenadierkorps"
   },
   {
    "id": 4,
    "name": "Grenadierzug Eichenlaub"
   },
   {
    "id": 8,
    "name": "Jägerzug Grünröcke"
   },
   {
    "id": 19,
    "name": "Reiterzug Steigbügel"
   },
   {
    "id": 13,
    "name": "Zug Fröhliche Runde"
   },
   {
    "id": 22,
    "name": "Zug Ins Schwarze"
   },
   {
    "id": 17,
    "name": "Batterie Pulverdampf"
   },
   {
    "id": 5,
    "name": "Grenadierzug Treue Kameraden"
   },
   {
    "id": 7,
    "name": "Jägerkorps"
   },
   {
    "id": 9,
    "name": "Jägerzug Waldeslust"
   },
   {
    "id": 20,
    "name": "Reiterzug Hufeisen"
   },
   {
    "id": 14,
    "name": "Zug Gut Schuss"
   },
   {
    "id": 23,
    "name": "Zug Zehner"
   },
   {
    "id": 6,
    "name": "Grenadierzug Frohsinn"
   },
   {
    "id": 10,
    "name": "Jägerzug Hörnerklang"
   },
   {
    "id": 12,
    "name": "Schützenlust"
   },
   {
    "id": 15,
    "name": "Artilleriekorps"
   },
   {
    "id": 11,
    "name": "Jägerzug Edelweiß"
   },
   {
    "id": 18,
    "name": "Reiterkorps"
   },
   {
    "id": 21,
    "name": "Scheibenschützen"
   },
   {
    "id": 24,
    "name": "Tambourkorps Musterstadt"
   },
   {
    "id": 25,
    "name": "Jugendgruppe"
   }
  ],
  "donations_enabled": true,
  "hint_months": 3,
  "km_rate": "0.30",
  "links_enabled": false,
  "mileage_enabled": true,
  "second_from": "500.00",
  "self_limit": "200.00",
  "submitters": "members",
  "waiver_basis": "Vorstandsbeschluss über Spenden statt Erstattung",
  "waiver_basis_date": "2026-08-28"
 }
]

export const liste: (ExpenseList)[] = [
 {
  "can_edit": true,
  "can_pay": true,
  "claims": [
   {
    "advance": null,
    "advance_number": "",
    "amount_due": "12.60",
    "approved_amount": null,
    "approved_once": false,
    "created_at": "2026-12-06T22:14:23.767708Z",
    "decided_at": null,
    "department": null,
    "department_name": "",
    "file_count": 0,
    "id": 5,
    "invoice_to": "none",
    "kind": "mileage",
    "km": "42.0",
    "km_rate": "0.30",
    "lines": [
     {
      "amount": "12.60",
      "category": null,
      "category_name": "",
      "id": 5,
      "text": "42,0 km × 0,30 €"
     }
    ],
    "membership": 31,
    "name": "Erdachtberg, Mia",
    "note": "",
    "number": "A2026-0005",
    "own": true,
    "paid_at": null,
    "payee": {
     "bic": "",
     "holder": "Erika Muster",
     "iban": "DE02120300000000202051"
    },
    "payout": "bank",
    "project": null,
    "project_name": "",
    "purchase_date": "2026-12-06",
    "purpose": "Fahrt zum Bezirksschießen",
    "reduce_reason": "",
    "reject_reason": "",
    "reviewed": false,
    "route": "Musterstadt – Beispielhausen und zurück",
    "self_approved": false,
    "source": "treasury",
    "status": "submitted",
    "status_label": "eingereicht",
    "submitted_at": "2026-12-06T22:14:23.845731Z",
    "total": "12.60",
    "version": 2
   }
  ],
  "counts": {
   "approved": 2,
   "review": 1,
   "unreviewed": 3
  },
  "summary": {
   "approved_count": 2,
   "approved_sum": "115.00",
   "in_review": 1,
   "unreviewed": 3
  }
 },
 {
  "can_edit": true,
  "can_pay": true,
  "claims": [
   {
    "advance": null,
    "advance_number": "",
    "amount_due": "35.00",
    "approved_amount": null,
    "approved_once": false,
    "created_at": "2026-12-06T22:14:23.436104Z",
    "decided_at": "2026-12-06T22:14:23.712256Z",
    "department": null,
    "department_name": "",
    "file_count": 1,
    "id": 4,
    "invoice_to": "none",
    "kind": "expense",
    "km": null,
    "km_rate": null,
    "lines": [
     {
      "amount": "35.00",
      "category": 6,
      "category_name": "Musik und Tambourkorps",
      "id": 4,
      "text": "Blumen"
     }
    ],
    "membership": 31,
    "name": "Erdachtberg, Mia",
    "note": "",
    "number": "A2026-0004",
    "own": true,
    "paid_at": null,
    "payee": {
     "bic": "",
     "holder": "Erika Muster",
     "iban": "DE02120300000000202051"
    },
    "payout": "bank",
    "project": null,
    "project_name": "",
    "purchase_date": "2026-12-06",
    "purpose": "Blumen für die Jubilare",
    "reduce_reason": "",
    "reject_reason": "",
    "reviewed": false,
    "route": "",
    "self_approved": true,
    "source": "treasury",
    "status": "approved",
    "status_label": "freigegeben",
    "submitted_at": "2026-12-06T22:14:23.645391Z",
    "total": "35.00",
    "version": 3
   },
   {
    "advance": 2,
    "advance_number": "A2026-0002",
    "amount_due": "80.00",
    "approved_amount": null,
    "approved_once": false,
    "created_at": "2026-12-06T22:14:23.023806Z",
    "decided_at": "2026-12-06T22:14:23.378248Z",
    "department": 24,
    "department_name": "Tambourkorps Musterstadt",
    "file_count": 2,
    "id": 3,
    "invoice_to": "none",
    "kind": "expense",
    "km": null,
    "km_rate": null,
    "lines": [
     {
      "amount": "180.00",
      "category": 6,
      "category_name": "Musik und Tambourkorps",
      "id": 3,
      "text": "Getränke"
     }
    ],
    "membership": 31,
    "name": "Erdachtberg, Mia",
    "note": "",
    "number": "A2026-0003",
    "own": true,
    "paid_at": null,
    "payee": {
     "bic": "",
     "holder": "Erika Muster",
     "iban": "DE02120300000000202051"
    },
    "payout": "bank",
    "project": 2,
    "project_name": "Biwak",
    "purchase_date": "2026-07-09",
    "purpose": "Einkauf Sommerfest",
    "reduce_reason": "",
    "reject_reason": "",
    "reviewed": false,
    "route": "",
    "self_approved": true,
    "source": "treasury",
    "status": "approved",
    "status_label": "freigegeben",
    "submitted_at": "2026-12-06T22:14:23.302232Z",
    "total": "180.00",
    "version": 3
   }
  ],
  "counts": {
   "approved": 2,
   "review": 1,
   "unreviewed": 3
  },
  "summary": {
   "approved_count": 2,
   "approved_sum": "115.00",
   "in_review": 1,
   "unreviewed": 3
  }
 },
 {
  "can_edit": true,
  "can_pay": true,
  "claims": [
   {
    "advance": null,
    "advance_number": "",
    "amount_due": "100.00",
    "approved_amount": null,
    "approved_once": true,
    "booking": 62,
    "booking_number": "2026-0062",
    "created_at": "2026-12-06T22:14:22.742744Z",
    "decided_at": "2026-12-06T22:14:22.868963Z",
    "department": null,
    "department_name": "",
    "file_count": 0,
    "id": 2,
    "invoice_to": "none",
    "kind": "advance",
    "km": null,
    "km_rate": null,
    "lines": [
     {
      "amount": "100.00",
      "category": null,
      "category_name": "",
      "id": 2,
      "text": "Einkauf"
     }
    ],
    "membership": 31,
    "name": "Erdachtberg, Mia",
    "note": "",
    "number": "A2026-0002",
    "own": true,
    "paid_at": "2026-12-06T22:14:22.952199Z",
    "payee": null,
    "payout": "cash",
    "project": null,
    "project_name": "",
    "purchase_date": null,
    "purpose": "Vorschuss für das Sommerfest",
    "reduce_reason": "",
    "reject_reason": "",
    "reviewed": false,
    "route": "",
    "self_approved": true,
    "source": "treasury",
    "status": "paid",
    "status_label": "ausgezahlt",
    "submitted_at": "2026-12-06T22:14:22.809334Z",
    "total": "100.00",
    "version": 4
   },
   {
    "advance": null,
    "advance_number": "",
    "amount_due": "40.00",
    "approved_amount": "40.00",
    "approved_once": true,
    "booking": 61,
    "booking_number": "2026-0061",
    "created_at": "2026-12-06T22:14:18.419358Z",
    "decided_at": "2026-12-06T22:14:18.598960Z",
    "department": null,
    "department_name": "",
    "file_count": 1,
    "id": 1,
    "invoice_to": "none",
    "kind": "expense",
    "km": null,
    "km_rate": null,
    "lines": [
     {
      "amount": "45.90",
      "category": null,
      "category_name": "",
      "id": 1,
      "text": "Hemden"
     }
    ],
    "membership": 31,
    "name": "Erdachtberg, Mia",
    "note": "",
    "number": "A2026-0001",
    "own": false,
    "paid_at": "2026-12-06T22:14:18.727052Z",
    "payee": null,
    "payout": "bank",
    "project": null,
    "project_name": "",
    "purchase_date": "2026-12-04",
    "purpose": "Uniformteile für die Jugend",
    "reduce_reason": "Ein Hemd privat",
    "reject_reason": "",
    "reviewed": false,
    "route": "",
    "self_approved": false,
    "source": "portal",
    "status": "paid",
    "status_label": "ausgezahlt",
    "submitted_at": "2026-12-06T22:14:18.444353Z",
    "total": "45.90",
    "version": 4
   }
  ],
  "counts": {
   "approved": 2,
   "review": 1,
   "unreviewed": 3
  },
  "summary": {
   "approved_count": 2,
   "approved_sum": "115.00",
   "in_review": 1,
   "unreviewed": 3
  }
 }
]

export const ueberweisungen: (TransferOverview)[] = [
 {
  "banks": [
   {
    "id": 1,
    "name": "Girokonto"
   }
  ],
  "can_pay": true,
  "ready": [
   {
    "amount": "35.00",
    "categories_ok": true,
    "holder": "Erika Muster",
    "iban": "DE02 …2051",
    "id": 4,
    "name": "Erdachtberg, Mia",
    "number": "A2026-0004",
    "purpose": "Blumen für die Jubilare"
   }
  ],
  "runs": [
   {
    "bank": {
     "connected": false,
     "obstacle": ""
    },
    "bank_account": 1,
    "bank_orders": [
     {
      "at": "2026-12-06T22:14:23.943330+00:00",
      "count": 1,
      "order": "AUFTRAG-1",
      "vop": [
       {
        "name": "Erika Muster",
        "status": "RCVC"
       }
      ]
     }
    ],
    "bank_submitted_at": "2026-12-06T22:14:23.943330Z",
    "bank_submitted_by_name": "",
    "cancelled": false,
    "created_at": "2026-12-06T22:14:23.904665Z",
    "execution_date": "2026-12-08",
    "exported": false,
    "id": 1,
    "items": [
     {
      "amount": "80.00",
      "claim": 3,
      "holder": "Erika Muster",
      "iban": "DE02 …2051",
      "name": "Erdachtberg, Mia",
      "number": "A2026-0003",
      "paid": false
     }
    ],
    "reference": "1129c94c-0275-4d9e-ab91-b94090fb517d",
    "total": "80.00"
   }
  ]
 }
]
