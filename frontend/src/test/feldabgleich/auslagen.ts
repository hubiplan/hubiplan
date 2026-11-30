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
  "created_at": "2026-11-30T08:01:05.092058Z",
  "decided_at": null,
  "department": null,
  "department_name": "",
  "epc": "",
  "events": [
   {
    "at": "2026-11-30T08:01:05.100715Z",
    "kind": "created",
    "label": "angelegt",
    "text": "von der Kasse erfasst",
    "who": "Vera Vorstand"
   },
   {
    "at": "2026-11-30T08:01:05.153125Z",
    "kind": "submitted",
    "label": "eingereicht",
    "text": "",
    "who": "Vera Vorstand"
   }
  ],
  "file_count": 0,
  "files": [],
  "hints": [],
  "id": 25,
  "invoice_to": "none",
  "kind": "mileage",
  "km": "42.0",
  "km_rate": "0.30",
  "lines": [
   {
    "amount": "12.60",
    "category": null,
    "category_name": "",
    "id": 25,
    "text": "42,0 km × 0,30 €"
   }
  ],
  "membership": 2699,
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
  "purchase_date": "2026-11-30",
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
  "submitted_at": "2026-11-30T08:01:05.149836Z",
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
    "category": 150,
    "department": null,
    "open": "215.00",
    "plan": "2200.00",
    "with_this": "2550.00"
   }
  ],
  "can_edit": true,
  "can_pay": true,
  "confirm_unit": "",
  "created_at": "2026-11-30T08:01:04.763840Z",
  "decided_at": "2026-11-30T08:01:05.043657Z",
  "department": null,
  "department_name": "",
  "epc": "BCD\n002\n1\nSCT\n\nErika Muster\nDE02120300000000202051\nEUR35.00\n\n\nAuslage A2026-0004 Blumen für die Jubilare",
  "events": [
   {
    "at": "2026-11-30T08:01:04.773382Z",
    "kind": "created",
    "label": "angelegt",
    "text": "von der Kasse erfasst",
    "who": "Vera Vorstand"
   },
   {
    "at": "2026-11-30T08:01:04.847009Z",
    "kind": "file",
    "label": "Beleg ergänzt",
    "text": "",
    "who": "Vera Vorstand"
   },
   {
    "at": "2026-11-30T08:01:04.991323Z",
    "kind": "submitted",
    "label": "eingereicht",
    "text": "",
    "who": "Vera Vorstand"
   },
   {
    "at": "2026-11-30T08:01:05.048179Z",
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
    "created_at": "2026-11-30T08:01:04.845039Z",
    "einvoice": null,
    "id": 22,
    "name": "foto.jpg",
    "size": 8228
   }
  ],
  "hints": [
   "Derselbe Beleg steckt schon in A2026-0001."
  ],
  "id": 24,
  "invoice_to": "none",
  "kind": "expense",
  "km": null,
  "km_rate": null,
  "lines": [
   {
    "amount": "35.00",
    "category": 150,
    "category_name": "Musik und Tambourkorps",
    "id": 24,
    "text": "Blumen"
   }
  ],
  "membership": 2699,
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
  "purchase_date": "2026-11-30",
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
  "submitted_at": "2026-11-30T08:01:04.988546Z",
  "total": "35.00",
  "version": 3
 },
 {
  "advance": 22,
  "advance_number": "A2026-0002",
  "amount_due": "80.00",
  "approved_amount": null,
  "approved_once": false,
  "budget": [
   {
    "actual": "1285.00",
    "category": 150,
    "department": 312,
    "open": "180.00",
    "plan": "1150.00",
    "with_this": "1645.00"
   }
  ],
  "can_edit": true,
  "can_pay": true,
  "confirm_unit": "",
  "created_at": "2026-11-30T08:01:04.368903Z",
  "decided_at": "2026-11-30T08:01:04.707696Z",
  "department": 312,
  "department_name": "Tambourkorps Musterstadt",
  "epc": "BCD\n002\n1\nSCT\n\nErika Muster\nDE02120300000000202051\nEUR80.00\n\n\nAuslage A2026-0003 Einkauf Sommerfest",
  "events": [
   {
    "at": "2026-11-30T08:01:04.380982Z",
    "kind": "created",
    "label": "angelegt",
    "text": "von der Kasse erfasst",
    "who": "Vera Vorstand"
   },
   {
    "at": "2026-11-30T08:01:04.436509Z",
    "kind": "file",
    "label": "Beleg ergänzt",
    "text": "",
    "who": "Vera Vorstand"
   },
   {
    "at": "2026-11-30T08:01:04.501953Z",
    "kind": "file",
    "label": "Beleg ergänzt",
    "text": "",
    "who": "Vera Vorstand"
   },
   {
    "at": "2026-11-30T08:01:04.633024Z",
    "kind": "submitted",
    "label": "eingereicht",
    "text": "",
    "who": "Vera Vorstand"
   },
   {
    "at": "2026-11-30T08:01:04.712678Z",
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
    "created_at": "2026-11-30T08:01:04.434938Z",
    "einvoice": null,
    "id": 20,
    "name": "foto.jpg",
    "size": 8228
   },
   {
    "content_type": "application/xml",
    "created_at": "2026-11-30T08:01:04.500231Z",
    "einvoice": {
     "date": "2026-11-01",
     "number": "BEISPIEL-001",
     "payable": "119.00",
     "seller": "Lieferant Beispiel"
    },
    "id": 21,
    "name": "rechnung.xml",
    "size": 3962
   }
  ],
  "hints": [
   "Der Kauf liegt mehr als 3 Monate zurück.",
   "Derselbe Beleg steckt schon in A2026-0001.",
   "Die E-Rechnung nennt 119,00 €, beantragt sind 180,00 € ohne Hinweis."
  ],
  "id": 23,
  "invoice_to": "none",
  "kind": "expense",
  "km": null,
  "km_rate": null,
  "lines": [
   {
    "amount": "180.00",
    "category": 150,
    "category_name": "Musik und Tambourkorps",
    "id": 23,
    "text": "Getränke"
   }
  ],
  "membership": 2699,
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
  "project": 26,
  "project_name": "Biwak",
  "purchase_date": "2026-07-03",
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
  "submitted_at": "2026-11-30T08:01:04.629148Z",
  "total": "180.00",
  "version": 3
 },
 {
  "advance": null,
  "advance_number": "",
  "amount_due": "100.00",
  "approved_amount": null,
  "approved_once": true,
  "booking": 791,
  "booking_number": "2026-0061",
  "budget": [],
  "can_edit": true,
  "can_pay": true,
  "confirm_unit": "",
  "created_at": "2026-11-30T08:01:04.117857Z",
  "decided_at": "2026-11-30T08:01:04.220383Z",
  "department": null,
  "department_name": "",
  "epc": "",
  "events": [
   {
    "at": "2026-11-30T08:01:04.124383Z",
    "kind": "created",
    "label": "angelegt",
    "text": "von der Kasse erfasst",
    "who": "Vera Vorstand"
   },
   {
    "at": "2026-11-30T08:01:04.175418Z",
    "kind": "submitted",
    "label": "eingereicht",
    "text": "",
    "who": "Vera Vorstand"
   },
   {
    "at": "2026-11-30T08:01:04.223986Z",
    "kind": "self",
    "label": "selbst freigegeben",
    "text": "",
    "who": "Vera Vorstand"
   },
   {
    "at": "2026-11-30T08:01:04.314528Z",
    "kind": "paid",
    "label": "ausgezahlt",
    "text": "100,00 € von Barkasse (2026-0061)",
    "who": "Vera Vorstand"
   }
  ],
  "file_count": 0,
  "files": [],
  "hints": [],
  "id": 22,
  "invoice_to": "none",
  "kind": "advance",
  "km": null,
  "km_rate": null,
  "lines": [
   {
    "amount": "100.00",
    "category": null,
    "category_name": "",
    "id": 22,
    "text": "Einkauf"
   }
  ],
  "membership": 2699,
  "name": "Erdachtberg, Mia",
  "needs_confirm": false,
  "needs_second": false,
  "note": "",
  "number": "A2026-0002",
  "own": true,
  "paid_at": "2026-11-30T08:01:04.310716Z",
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
  "submitted_at": "2026-11-30T08:01:04.173196Z",
  "total": "100.00",
  "version": 4
 },
 {
  "advance": null,
  "advance_number": "",
  "amount_due": "40.00",
  "approved_amount": "40.00",
  "approved_once": true,
  "booking": 790,
  "booking_number": "2026-0060",
  "budget": [],
  "can_edit": true,
  "can_pay": true,
  "confirm_unit": "",
  "created_at": "2026-11-30T07:59:49.938350Z",
  "decided_at": "2026-11-30T07:59:50.078302Z",
  "department": null,
  "department_name": "",
  "epc": "",
  "events": [
   {
    "at": "2026-11-30T07:59:49.950424Z",
    "kind": "created",
    "label": "angelegt",
    "text": "",
    "who": "Mia Erdachtberg"
   },
   {
    "at": "2026-11-30T07:59:49.960856Z",
    "kind": "submitted",
    "label": "eingereicht",
    "text": "",
    "who": "Mia Erdachtberg"
   },
   {
    "at": "2026-11-30T07:59:50.083831Z",
    "kind": "approved",
    "label": "freigegeben",
    "text": "40,00 € statt 45,90 €: Ein Hemd privat",
    "who": "Vera Vorstand"
   },
   {
    "at": "2026-11-30T07:59:50.182094Z",
    "kind": "paid",
    "label": "ausgezahlt",
    "text": "40,00 € von Girokonto (2026-0060)",
    "who": "Vera Vorstand"
   }
  ],
  "file_count": 1,
  "files": [
   {
    "content_type": "image/jpeg",
    "created_at": "2026-11-30T07:59:49.948527Z",
    "einvoice": null,
    "id": 19,
    "name": "foto.jpg",
    "size": 8228
   }
  ],
  "hints": [
   "Derselbe Beleg steckt schon in A2026-0003."
  ],
  "id": 21,
  "invoice_to": "none",
  "kind": "expense",
  "km": null,
  "km_rate": null,
  "lines": [
   {
    "amount": "45.90",
    "category": null,
    "category_name": "",
    "id": 21,
    "text": "Hemden"
   }
  ],
  "membership": 2699,
  "name": "Erdachtberg, Mia",
  "needs_confirm": false,
  "needs_second": false,
  "note": "",
  "number": "A2026-0001",
  "own": false,
  "paid_at": "2026-11-30T07:59:50.177516Z",
  "payee": null,
  "payout": "bank",
  "problems": {},
  "project": null,
  "project_name": "",
  "purchase_date": "2026-11-28",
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
  "submitted_at": "2026-11-30T07:59:49.957105Z",
  "total": "45.90",
  "version": 4
 }
]

export const einstellungen: (ExpenseSettings)[] = [
 {
  "advances_enabled": true,
  "can_edit": true,
  "confirm_departments": [
   304
  ],
  "departments": [
   {
    "id": 304,
    "name": "Batterie Donnerhall"
   },
   {
    "id": 291,
    "name": "Grenadierkorps"
   },
   {
    "id": 292,
    "name": "Grenadierzug Eichenlaub"
   },
   {
    "id": 296,
    "name": "Jägerzug Grünröcke"
   },
   {
    "id": 307,
    "name": "Reiterzug Steigbügel"
   },
   {
    "id": 301,
    "name": "Zug Fröhliche Runde"
   },
   {
    "id": 310,
    "name": "Zug Ins Schwarze"
   },
   {
    "id": 305,
    "name": "Batterie Pulverdampf"
   },
   {
    "id": 293,
    "name": "Grenadierzug Treue Kameraden"
   },
   {
    "id": 295,
    "name": "Jägerkorps"
   },
   {
    "id": 297,
    "name": "Jägerzug Waldeslust"
   },
   {
    "id": 308,
    "name": "Reiterzug Hufeisen"
   },
   {
    "id": 302,
    "name": "Zug Gut Schuss"
   },
   {
    "id": 311,
    "name": "Zug Zehner"
   },
   {
    "id": 294,
    "name": "Grenadierzug Frohsinn"
   },
   {
    "id": 298,
    "name": "Jägerzug Hörnerklang"
   },
   {
    "id": 300,
    "name": "Schützenlust"
   },
   {
    "id": 303,
    "name": "Artilleriekorps"
   },
   {
    "id": 299,
    "name": "Jägerzug Edelweiß"
   },
   {
    "id": 306,
    "name": "Reiterkorps"
   },
   {
    "id": 309,
    "name": "Scheibenschützen"
   },
   {
    "id": 312,
    "name": "Tambourkorps Musterstadt"
   },
   {
    "id": 313,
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
  "waiver_basis_date": "2026-08-22"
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
    "created_at": "2026-11-30T08:01:05.092058Z",
    "decided_at": null,
    "department": null,
    "department_name": "",
    "file_count": 0,
    "id": 25,
    "invoice_to": "none",
    "kind": "mileage",
    "km": "42.0",
    "km_rate": "0.30",
    "lines": [
     {
      "amount": "12.60",
      "category": null,
      "category_name": "",
      "id": 25,
      "text": "42,0 km × 0,30 €"
     }
    ],
    "membership": 2699,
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
    "purchase_date": "2026-11-30",
    "purpose": "Fahrt zum Bezirksschießen",
    "reduce_reason": "",
    "reject_reason": "",
    "reviewed": false,
    "route": "Musterstadt – Beispielhausen und zurück",
    "self_approved": false,
    "source": "treasury",
    "status": "submitted",
    "status_label": "eingereicht",
    "submitted_at": "2026-11-30T08:01:05.149836Z",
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
    "created_at": "2026-11-30T08:01:04.763840Z",
    "decided_at": "2026-11-30T08:01:05.043657Z",
    "department": null,
    "department_name": "",
    "file_count": 1,
    "id": 24,
    "invoice_to": "none",
    "kind": "expense",
    "km": null,
    "km_rate": null,
    "lines": [
     {
      "amount": "35.00",
      "category": 150,
      "category_name": "Musik und Tambourkorps",
      "id": 24,
      "text": "Blumen"
     }
    ],
    "membership": 2699,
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
    "purchase_date": "2026-11-30",
    "purpose": "Blumen für die Jubilare",
    "reduce_reason": "",
    "reject_reason": "",
    "reviewed": false,
    "route": "",
    "self_approved": true,
    "source": "treasury",
    "status": "approved",
    "status_label": "freigegeben",
    "submitted_at": "2026-11-30T08:01:04.988546Z",
    "total": "35.00",
    "version": 3
   },
   {
    "advance": 22,
    "advance_number": "A2026-0002",
    "amount_due": "80.00",
    "approved_amount": null,
    "approved_once": false,
    "created_at": "2026-11-30T08:01:04.368903Z",
    "decided_at": "2026-11-30T08:01:04.707696Z",
    "department": 312,
    "department_name": "Tambourkorps Musterstadt",
    "file_count": 2,
    "id": 23,
    "invoice_to": "none",
    "kind": "expense",
    "km": null,
    "km_rate": null,
    "lines": [
     {
      "amount": "180.00",
      "category": 150,
      "category_name": "Musik und Tambourkorps",
      "id": 23,
      "text": "Getränke"
     }
    ],
    "membership": 2699,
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
    "project": 26,
    "project_name": "Biwak",
    "purchase_date": "2026-07-03",
    "purpose": "Einkauf Sommerfest",
    "reduce_reason": "",
    "reject_reason": "",
    "reviewed": false,
    "route": "",
    "self_approved": true,
    "source": "treasury",
    "status": "approved",
    "status_label": "freigegeben",
    "submitted_at": "2026-11-30T08:01:04.629148Z",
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
    "booking": 791,
    "booking_number": "2026-0061",
    "created_at": "2026-11-30T08:01:04.117857Z",
    "decided_at": "2026-11-30T08:01:04.220383Z",
    "department": null,
    "department_name": "",
    "file_count": 0,
    "id": 22,
    "invoice_to": "none",
    "kind": "advance",
    "km": null,
    "km_rate": null,
    "lines": [
     {
      "amount": "100.00",
      "category": null,
      "category_name": "",
      "id": 22,
      "text": "Einkauf"
     }
    ],
    "membership": 2699,
    "name": "Erdachtberg, Mia",
    "note": "",
    "number": "A2026-0002",
    "own": true,
    "paid_at": "2026-11-30T08:01:04.310716Z",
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
    "submitted_at": "2026-11-30T08:01:04.173196Z",
    "total": "100.00",
    "version": 4
   },
   {
    "advance": null,
    "advance_number": "",
    "amount_due": "40.00",
    "approved_amount": "40.00",
    "approved_once": true,
    "booking": 790,
    "booking_number": "2026-0060",
    "created_at": "2026-11-30T07:59:49.938350Z",
    "decided_at": "2026-11-30T07:59:50.078302Z",
    "department": null,
    "department_name": "",
    "file_count": 1,
    "id": 21,
    "invoice_to": "none",
    "kind": "expense",
    "km": null,
    "km_rate": null,
    "lines": [
     {
      "amount": "45.90",
      "category": null,
      "category_name": "",
      "id": 21,
      "text": "Hemden"
     }
    ],
    "membership": 2699,
    "name": "Erdachtberg, Mia",
    "note": "",
    "number": "A2026-0001",
    "own": false,
    "paid_at": "2026-11-30T07:59:50.177516Z",
    "payee": null,
    "payout": "bank",
    "project": null,
    "project_name": "",
    "purchase_date": "2026-11-28",
    "purpose": "Uniformteile für die Jugend",
    "reduce_reason": "Ein Hemd privat",
    "reject_reason": "",
    "reviewed": false,
    "route": "",
    "self_approved": false,
    "source": "portal",
    "status": "paid",
    "status_label": "ausgezahlt",
    "submitted_at": "2026-11-30T07:59:49.957105Z",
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
    "id": 37,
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
    "id": 24,
    "name": "Erdachtberg, Mia",
    "number": "A2026-0004",
    "purpose": "Blumen für die Jubilare"
   }
  ],
  "runs": [
   {
    "bank_account": 37,
    "cancelled": false,
    "created_at": "2026-11-30T08:01:05.192820Z",
    "execution_date": "2026-12-02",
    "exported": false,
    "id": 3,
    "items": [
     {
      "amount": "80.00",
      "claim": 23,
      "holder": "Erika Muster",
      "iban": "DE02 …2051",
      "name": "Erdachtberg, Mia",
      "number": "A2026-0003",
      "paid": false
     }
    ],
    "reference": "9b5b1a41-5721-4ced-b6b9-85db61e7b808",
    "total": "80.00"
   }
  ]
 }
]
