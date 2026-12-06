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
  "created_at": "2026-12-02T07:18:22.198623Z",
  "decided_at": null,
  "department": null,
  "department_name": "",
  "epc": "",
  "events": [
   {
    "at": "2026-12-02T07:18:22.206431Z",
    "kind": "created",
    "label": "angelegt",
    "text": "von der Kasse erfasst",
    "who": "Vera Vorstand"
   },
   {
    "at": "2026-12-02T07:18:22.260157Z",
    "kind": "submitted",
    "label": "eingereicht",
    "text": "",
    "who": "Vera Vorstand"
   }
  ],
  "file_count": 0,
  "files": [],
  "hints": [],
  "id": 119,
  "invoice_to": "none",
  "kind": "mileage",
  "km": "42.0",
  "km_rate": "0.30",
  "lines": [
   {
    "amount": "12.60",
    "category": null,
    "category_name": "",
    "id": 119,
    "text": "42,0 km × 0,30 €"
   }
  ],
  "membership": 36013,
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
  "purchase_date": "2026-12-02",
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
  "submitted_at": "2026-12-02T07:18:22.256692Z",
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
    "category": 1485,
    "department": null,
    "open": "215.00",
    "plan": "2200.00",
    "with_this": "2550.00"
   }
  ],
  "can_edit": true,
  "can_pay": true,
  "confirm_unit": "",
  "created_at": "2026-12-02T07:18:21.840975Z",
  "decided_at": "2026-12-02T07:18:22.151410Z",
  "department": null,
  "department_name": "",
  "epc": "BCD\n002\n1\nSCT\n\nErika Muster\nDE02120300000000202051\nEUR35.00\n\n\nAuslage A2026-0004 Blumen für die Jubilare",
  "events": [
   {
    "at": "2026-12-02T07:18:21.852347Z",
    "kind": "created",
    "label": "angelegt",
    "text": "von der Kasse erfasst",
    "who": "Vera Vorstand"
   },
   {
    "at": "2026-12-02T07:18:21.935173Z",
    "kind": "file",
    "label": "Beleg ergänzt",
    "text": "",
    "who": "Vera Vorstand"
   },
   {
    "at": "2026-12-02T07:18:22.085284Z",
    "kind": "submitted",
    "label": "eingereicht",
    "text": "",
    "who": "Vera Vorstand"
   },
   {
    "at": "2026-12-02T07:18:22.156209Z",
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
    "created_at": "2026-12-02T07:18:21.933523Z",
    "einvoice": null,
    "id": 115,
    "name": "foto.jpg",
    "size": 8228
   }
  ],
  "hints": [
   "Derselbe Beleg steckt schon in A2026-0001."
  ],
  "id": 118,
  "invoice_to": "none",
  "kind": "expense",
  "km": null,
  "km_rate": null,
  "lines": [
   {
    "amount": "35.00",
    "category": 1485,
    "category_name": "Musik und Tambourkorps",
    "id": 118,
    "text": "Blumen"
   }
  ],
  "membership": 36013,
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
  "purchase_date": "2026-12-02",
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
  "submitted_at": "2026-12-02T07:18:22.081774Z",
  "total": "35.00",
  "version": 3
 },
 {
  "advance": 116,
  "advance_number": "A2026-0002",
  "amount_due": "80.00",
  "approved_amount": null,
  "approved_once": false,
  "budget": [
   {
    "actual": "1285.00",
    "category": 1485,
    "department": 3649,
    "open": "180.00",
    "plan": "1150.00",
    "with_this": "1645.00"
   }
  ],
  "can_edit": true,
  "can_pay": true,
  "confirm_unit": "",
  "created_at": "2026-12-02T07:18:21.327451Z",
  "decided_at": "2026-12-02T07:18:21.765333Z",
  "department": 3649,
  "department_name": "Tambourkorps Musterstadt",
  "epc": "BCD\n002\n1\nSCT\n\nErika Muster\nDE02120300000000202051\nEUR80.00\n\n\nAuslage A2026-0003 Einkauf Sommerfest",
  "events": [
   {
    "at": "2026-12-02T07:18:21.345720Z",
    "kind": "created",
    "label": "angelegt",
    "text": "von der Kasse erfasst",
    "who": "Vera Vorstand"
   },
   {
    "at": "2026-12-02T07:18:21.425871Z",
    "kind": "file",
    "label": "Beleg ergänzt",
    "text": "",
    "who": "Vera Vorstand"
   },
   {
    "at": "2026-12-02T07:18:21.504770Z",
    "kind": "file",
    "label": "Beleg ergänzt",
    "text": "",
    "who": "Vera Vorstand"
   },
   {
    "at": "2026-12-02T07:18:21.677875Z",
    "kind": "submitted",
    "label": "eingereicht",
    "text": "",
    "who": "Vera Vorstand"
   },
   {
    "at": "2026-12-02T07:18:21.772415Z",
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
    "created_at": "2026-12-02T07:18:21.423830Z",
    "einvoice": null,
    "id": 113,
    "name": "foto.jpg",
    "size": 8228
   },
   {
    "content_type": "application/xml",
    "created_at": "2026-12-02T07:18:21.502900Z",
    "einvoice": {
     "date": "2026-11-01",
     "number": "BEISPIEL-001",
     "payable": "119.00",
     "seller": "Lieferant Beispiel"
    },
    "id": 114,
    "name": "rechnung.xml",
    "size": 3962
   }
  ],
  "hints": [
   "Der Kauf liegt mehr als 3 Monate zurück.",
   "Derselbe Beleg steckt schon in A2026-0001.",
   "Die E-Rechnung nennt 119,00 €, beantragt sind 180,00 € ohne Hinweis."
  ],
  "id": 117,
  "invoice_to": "none",
  "kind": "expense",
  "km": null,
  "km_rate": null,
  "lines": [
   {
    "amount": "180.00",
    "category": 1485,
    "category_name": "Musik und Tambourkorps",
    "id": 117,
    "text": "Getränke"
   }
  ],
  "membership": 36013,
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
  "project": 230,
  "project_name": "Biwak",
  "purchase_date": "2026-07-05",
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
  "submitted_at": "2026-12-02T07:18:21.673589Z",
  "total": "180.00",
  "version": 3
 },
 {
  "advance": null,
  "advance_number": "",
  "amount_due": "100.00",
  "approved_amount": null,
  "approved_once": true,
  "booking": 7248,
  "booking_number": "2026-0061",
  "budget": [],
  "can_edit": true,
  "can_pay": true,
  "confirm_unit": "",
  "created_at": "2026-12-02T07:18:20.984253Z",
  "decided_at": "2026-12-02T07:18:21.154243Z",
  "department": null,
  "department_name": "",
  "epc": "",
  "events": [
   {
    "at": "2026-12-02T07:18:20.995794Z",
    "kind": "created",
    "label": "angelegt",
    "text": "von der Kasse erfasst",
    "who": "Vera Vorstand"
   },
   {
    "at": "2026-12-02T07:18:21.076776Z",
    "kind": "submitted",
    "label": "eingereicht",
    "text": "",
    "who": "Vera Vorstand"
   },
   {
    "at": "2026-12-02T07:18:21.158977Z",
    "kind": "self",
    "label": "selbst freigegeben",
    "text": "",
    "who": "Vera Vorstand"
   },
   {
    "at": "2026-12-02T07:18:21.253101Z",
    "kind": "paid",
    "label": "ausgezahlt",
    "text": "100,00 € von Barkasse (2026-0061)",
    "who": "Vera Vorstand"
   }
  ],
  "file_count": 0,
  "files": [],
  "hints": [],
  "id": 116,
  "invoice_to": "none",
  "kind": "advance",
  "km": null,
  "km_rate": null,
  "lines": [
   {
    "amount": "100.00",
    "category": null,
    "category_name": "",
    "id": 116,
    "text": "Einkauf"
   }
  ],
  "membership": 36013,
  "name": "Erdachtberg, Mia",
  "needs_confirm": false,
  "needs_second": false,
  "note": "",
  "number": "A2026-0002",
  "own": true,
  "paid_at": "2026-12-02T07:18:21.249483Z",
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
  "submitted_at": "2026-12-02T07:18:21.072781Z",
  "total": "100.00",
  "version": 4
 },
 {
  "advance": null,
  "advance_number": "",
  "amount_due": "40.00",
  "approved_amount": "40.00",
  "approved_once": true,
  "booking": 7247,
  "booking_number": "2026-0060",
  "budget": [],
  "can_edit": true,
  "can_pay": true,
  "confirm_unit": "",
  "created_at": "2026-12-02T07:18:17.237222Z",
  "decided_at": "2026-12-02T07:18:17.359494Z",
  "department": null,
  "department_name": "",
  "epc": "",
  "events": [
   {
    "at": "2026-12-02T07:18:17.246139Z",
    "kind": "created",
    "label": "angelegt",
    "text": "",
    "who": "Mia Erdachtberg"
   },
   {
    "at": "2026-12-02T07:18:17.253227Z",
    "kind": "submitted",
    "label": "eingereicht",
    "text": "",
    "who": "Mia Erdachtberg"
   },
   {
    "at": "2026-12-02T07:18:17.364626Z",
    "kind": "approved",
    "label": "freigegeben",
    "text": "40,00 € statt 45,90 €: Ein Hemd privat",
    "who": "Vera Vorstand"
   },
   {
    "at": "2026-12-02T07:18:17.488571Z",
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
    "created_at": "2026-12-02T07:18:17.244878Z",
    "einvoice": null,
    "id": 112,
    "name": "foto.jpg",
    "size": 8228
   }
  ],
  "hints": [
   "Derselbe Beleg steckt schon in A2026-0003."
  ],
  "id": 115,
  "invoice_to": "none",
  "kind": "expense",
  "km": null,
  "km_rate": null,
  "lines": [
   {
    "amount": "45.90",
    "category": null,
    "category_name": "",
    "id": 115,
    "text": "Hemden"
   }
  ],
  "membership": 36013,
  "name": "Erdachtberg, Mia",
  "needs_confirm": false,
  "needs_second": false,
  "note": "",
  "number": "A2026-0001",
  "own": false,
  "paid_at": "2026-12-02T07:18:17.483677Z",
  "payee": null,
  "payout": "bank",
  "problems": {},
  "project": null,
  "project_name": "",
  "purchase_date": "2026-11-30",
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
  "submitted_at": "2026-12-02T07:18:17.250767Z",
  "total": "45.90",
  "version": 4
 }
]

export const einstellungen: (ExpenseSettings)[] = [
 {
  "advances_enabled": true,
  "can_edit": true,
  "confirm_departments": [
   3641
  ],
  "departments": [
   {
    "id": 3641,
    "name": "Batterie Donnerhall"
   },
   {
    "id": 3628,
    "name": "Grenadierkorps"
   },
   {
    "id": 3629,
    "name": "Grenadierzug Eichenlaub"
   },
   {
    "id": 3633,
    "name": "Jägerzug Grünröcke"
   },
   {
    "id": 3644,
    "name": "Reiterzug Steigbügel"
   },
   {
    "id": 3638,
    "name": "Zug Fröhliche Runde"
   },
   {
    "id": 3647,
    "name": "Zug Ins Schwarze"
   },
   {
    "id": 3642,
    "name": "Batterie Pulverdampf"
   },
   {
    "id": 3630,
    "name": "Grenadierzug Treue Kameraden"
   },
   {
    "id": 3632,
    "name": "Jägerkorps"
   },
   {
    "id": 3634,
    "name": "Jägerzug Waldeslust"
   },
   {
    "id": 3645,
    "name": "Reiterzug Hufeisen"
   },
   {
    "id": 3639,
    "name": "Zug Gut Schuss"
   },
   {
    "id": 3648,
    "name": "Zug Zehner"
   },
   {
    "id": 3631,
    "name": "Grenadierzug Frohsinn"
   },
   {
    "id": 3635,
    "name": "Jägerzug Hörnerklang"
   },
   {
    "id": 3637,
    "name": "Schützenlust"
   },
   {
    "id": 3640,
    "name": "Artilleriekorps"
   },
   {
    "id": 3636,
    "name": "Jägerzug Edelweiß"
   },
   {
    "id": 3643,
    "name": "Reiterkorps"
   },
   {
    "id": 3646,
    "name": "Scheibenschützen"
   },
   {
    "id": 3649,
    "name": "Tambourkorps Musterstadt"
   },
   {
    "id": 3650,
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
  "waiver_basis_date": "2026-08-24"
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
    "created_at": "2026-12-02T07:18:22.198623Z",
    "decided_at": null,
    "department": null,
    "department_name": "",
    "file_count": 0,
    "id": 119,
    "invoice_to": "none",
    "kind": "mileage",
    "km": "42.0",
    "km_rate": "0.30",
    "lines": [
     {
      "amount": "12.60",
      "category": null,
      "category_name": "",
      "id": 119,
      "text": "42,0 km × 0,30 €"
     }
    ],
    "membership": 36013,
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
    "purchase_date": "2026-12-02",
    "purpose": "Fahrt zum Bezirksschießen",
    "reduce_reason": "",
    "reject_reason": "",
    "reviewed": false,
    "route": "Musterstadt – Beispielhausen und zurück",
    "self_approved": false,
    "source": "treasury",
    "status": "submitted",
    "status_label": "eingereicht",
    "submitted_at": "2026-12-02T07:18:22.256692Z",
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
    "created_at": "2026-12-02T07:18:21.840975Z",
    "decided_at": "2026-12-02T07:18:22.151410Z",
    "department": null,
    "department_name": "",
    "file_count": 1,
    "id": 118,
    "invoice_to": "none",
    "kind": "expense",
    "km": null,
    "km_rate": null,
    "lines": [
     {
      "amount": "35.00",
      "category": 1485,
      "category_name": "Musik und Tambourkorps",
      "id": 118,
      "text": "Blumen"
     }
    ],
    "membership": 36013,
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
    "purchase_date": "2026-12-02",
    "purpose": "Blumen für die Jubilare",
    "reduce_reason": "",
    "reject_reason": "",
    "reviewed": false,
    "route": "",
    "self_approved": true,
    "source": "treasury",
    "status": "approved",
    "status_label": "freigegeben",
    "submitted_at": "2026-12-02T07:18:22.081774Z",
    "total": "35.00",
    "version": 3
   },
   {
    "advance": 116,
    "advance_number": "A2026-0002",
    "amount_due": "80.00",
    "approved_amount": null,
    "approved_once": false,
    "created_at": "2026-12-02T07:18:21.327451Z",
    "decided_at": "2026-12-02T07:18:21.765333Z",
    "department": 3649,
    "department_name": "Tambourkorps Musterstadt",
    "file_count": 2,
    "id": 117,
    "invoice_to": "none",
    "kind": "expense",
    "km": null,
    "km_rate": null,
    "lines": [
     {
      "amount": "180.00",
      "category": 1485,
      "category_name": "Musik und Tambourkorps",
      "id": 117,
      "text": "Getränke"
     }
    ],
    "membership": 36013,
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
    "project": 230,
    "project_name": "Biwak",
    "purchase_date": "2026-07-05",
    "purpose": "Einkauf Sommerfest",
    "reduce_reason": "",
    "reject_reason": "",
    "reviewed": false,
    "route": "",
    "self_approved": true,
    "source": "treasury",
    "status": "approved",
    "status_label": "freigegeben",
    "submitted_at": "2026-12-02T07:18:21.673589Z",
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
    "booking": 7248,
    "booking_number": "2026-0061",
    "created_at": "2026-12-02T07:18:20.984253Z",
    "decided_at": "2026-12-02T07:18:21.154243Z",
    "department": null,
    "department_name": "",
    "file_count": 0,
    "id": 116,
    "invoice_to": "none",
    "kind": "advance",
    "km": null,
    "km_rate": null,
    "lines": [
     {
      "amount": "100.00",
      "category": null,
      "category_name": "",
      "id": 116,
      "text": "Einkauf"
     }
    ],
    "membership": 36013,
    "name": "Erdachtberg, Mia",
    "note": "",
    "number": "A2026-0002",
    "own": true,
    "paid_at": "2026-12-02T07:18:21.249483Z",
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
    "submitted_at": "2026-12-02T07:18:21.072781Z",
    "total": "100.00",
    "version": 4
   },
   {
    "advance": null,
    "advance_number": "",
    "amount_due": "40.00",
    "approved_amount": "40.00",
    "approved_once": true,
    "booking": 7247,
    "booking_number": "2026-0060",
    "created_at": "2026-12-02T07:18:17.237222Z",
    "decided_at": "2026-12-02T07:18:17.359494Z",
    "department": null,
    "department_name": "",
    "file_count": 1,
    "id": 115,
    "invoice_to": "none",
    "kind": "expense",
    "km": null,
    "km_rate": null,
    "lines": [
     {
      "amount": "45.90",
      "category": null,
      "category_name": "",
      "id": 115,
      "text": "Hemden"
     }
    ],
    "membership": 36013,
    "name": "Erdachtberg, Mia",
    "note": "",
    "number": "A2026-0001",
    "own": false,
    "paid_at": "2026-12-02T07:18:17.483677Z",
    "payee": null,
    "payout": "bank",
    "project": null,
    "project_name": "",
    "purchase_date": "2026-11-30",
    "purpose": "Uniformteile für die Jugend",
    "reduce_reason": "Ein Hemd privat",
    "reject_reason": "",
    "reviewed": false,
    "route": "",
    "self_approved": false,
    "source": "portal",
    "status": "paid",
    "status_label": "ausgezahlt",
    "submitted_at": "2026-12-02T07:18:17.250767Z",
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
    "id": 377,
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
    "id": 118,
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
    "bank_account": 377,
    "bank_orders": [],
    "bank_submitted_at": null,
    "bank_submitted_by_name": "",
    "cancelled": false,
    "created_at": "2026-12-02T07:18:22.304110Z",
    "execution_date": "2026-12-04",
    "exported": false,
    "id": 4,
    "items": [
     {
      "amount": "80.00",
      "claim": 117,
      "holder": "Erika Muster",
      "iban": "DE02 …2051",
      "name": "Erdachtberg, Mia",
      "number": "A2026-0003",
      "paid": false
     }
    ],
    "reference": "1d04e624-d884-4591-9750-07d7f19fbac0",
    "total": "80.00"
   }
  ]
 }
]
