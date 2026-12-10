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
  "created_at": "2026-12-10T20:58:11.049991Z",
  "decided_at": null,
  "department": null,
  "department_name": "",
  "epc": "",
  "events": [
   {
    "at": "2026-12-10T20:58:11.060697Z",
    "kind": "created",
    "label": "angelegt",
    "text": "von der Kasse erfasst",
    "who": "Vera Vorstand"
   },
   {
    "at": "2026-12-10T20:58:11.135523Z",
    "kind": "submitted",
    "label": "eingereicht",
    "text": "",
    "who": "Vera Vorstand"
   }
  ],
  "file_count": 0,
  "files": [],
  "hints": [],
  "id": 18,
  "invoice_to": "none",
  "kind": "mileage",
  "km": "42.0",
  "km_rate": "0.30",
  "lines": [
   {
    "amount": "12.60",
    "category": null,
    "category_name": "",
    "id": 16,
    "text": "42,0 km × 0,30 €"
   }
  ],
  "membership": 289,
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
  "purchase_date": "2026-12-10",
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
  "submitted_at": "2026-12-10T20:58:11.130573Z",
  "total": "12.60",
  "version": 2
 },
 {
  "advance": null,
  "advance_number": "",
  "amount_due": "0.00",
  "approved_amount": null,
  "approved_once": false,
  "budget": [],
  "can_edit": true,
  "can_pay": true,
  "confirm_unit": "",
  "created_at": "2026-12-10T20:58:00.096217Z",
  "decided_at": null,
  "department": null,
  "department_name": "",
  "epc": "",
  "events": [],
  "file_count": 0,
  "files": [],
  "hints": [],
  "id": 12,
  "invoice_to": "none",
  "kind": "mileage",
  "km": "38.0",
  "km_rate": "0.30",
  "lines": [],
  "membership": 375,
  "name": "Erdachtberg, Hannes",
  "needs_confirm": false,
  "needs_second": false,
  "note": "",
  "number": "",
  "own": false,
  "paid_at": null,
  "payee": {
   "holder": "Hannes Erdachtberg",
   "iban": "DE42123456780000008475"
  },
  "payout": "bank",
  "problems": {},
  "project": null,
  "project_name": "",
  "purchase_date": "2026-11-28",
  "purpose": "Fahrt zur Bezirksversammlung",
  "reduce_reason": "",
  "reject_reason": "",
  "reviewed": false,
  "route": "Musterstadt – Beispielheim und zurück",
  "self_approved": false,
  "self_limit": "200.00",
  "source": "portal",
  "status": "submitted",
  "status_label": "eingereicht",
  "submitted_at": "2026-11-30T20:57:59.846427Z",
  "total": "0.00",
  "version": 1
 },
 {
  "advance": null,
  "advance_number": "",
  "amount_due": "34.90",
  "approved_amount": null,
  "approved_once": false,
  "budget": [
   {
    "actual": "116.25",
    "category": 36,
    "department": null,
    "open": "0.00",
    "plan": "100.00",
    "with_this": "151.15"
   }
  ],
  "can_edit": true,
  "can_pay": true,
  "confirm_unit": "",
  "created_at": "2026-12-10T20:58:00.083084Z",
  "decided_at": null,
  "department": null,
  "department_name": "",
  "epc": "",
  "events": [],
  "file_count": 0,
  "files": [],
  "hints": [],
  "id": 10,
  "invoice_to": "none",
  "kind": "expense",
  "km": null,
  "km_rate": null,
  "lines": [
   {
    "amount": "34.90",
    "category": 36,
    "category_name": "Bürobedarf und Porto",
    "id": 9,
    "text": "Druckerpatronen Geschäftsstelle"
   }
  ],
  "membership": 373,
  "name": "Annahmer, Kurt",
  "needs_confirm": false,
  "needs_second": false,
  "note": "",
  "number": "",
  "own": false,
  "paid_at": null,
  "payee": {
   "holder": "Kurt Annahmer",
   "iban": "DE96123456780000008473"
  },
  "payout": "bank",
  "problems": {},
  "project": null,
  "project_name": "",
  "purchase_date": "2026-11-28",
  "purpose": "Druckerpatronen Geschäftsstelle",
  "reduce_reason": "",
  "reject_reason": "",
  "reviewed": false,
  "route": "",
  "self_approved": false,
  "self_limit": "200.00",
  "source": "portal",
  "status": "submitted",
  "status_label": "eingereicht",
  "submitted_at": "2026-11-30T20:57:59.846427Z",
  "total": "34.90",
  "version": 1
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
    "category": 31,
    "department": null,
    "open": "215.00",
    "plan": "2200.00",
    "with_this": "2550.00"
   }
  ],
  "can_edit": true,
  "can_pay": true,
  "confirm_unit": "",
  "created_at": "2026-12-10T20:58:10.607598Z",
  "decided_at": "2026-12-10T20:58:10.983125Z",
  "department": null,
  "department_name": "",
  "epc": "BCD\n002\n1\nSCT\n\nErika Muster\nDE02120300000000202051\nEUR35.00\n\n\nAuslage A2026-0004 Blumen für die Jubilare",
  "events": [
   {
    "at": "2026-12-10T20:58:10.616209Z",
    "kind": "created",
    "label": "angelegt",
    "text": "von der Kasse erfasst",
    "who": "Vera Vorstand"
   },
   {
    "at": "2026-12-10T20:58:10.758916Z",
    "kind": "file",
    "label": "Beleg ergänzt",
    "text": "",
    "who": "Vera Vorstand"
   },
   {
    "at": "2026-12-10T20:58:10.912360Z",
    "kind": "submitted",
    "label": "eingereicht",
    "text": "",
    "who": "Vera Vorstand"
   },
   {
    "at": "2026-12-10T20:58:10.989744Z",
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
    "created_at": "2026-12-10T20:58:10.756372Z",
    "einvoice": null,
    "id": 8,
    "name": "foto.jpg",
    "size": 8228
   }
  ],
  "hints": [
   "Derselbe Beleg steckt schon in A2026-0001."
  ],
  "id": 17,
  "invoice_to": "none",
  "kind": "expense",
  "km": null,
  "km_rate": null,
  "lines": [
   {
    "amount": "35.00",
    "category": 31,
    "category_name": "Musik und Tambourkorps",
    "id": 15,
    "text": "Blumen"
   }
  ],
  "membership": 289,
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
  "purchase_date": "2026-12-10",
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
  "submitted_at": "2026-12-10T20:58:10.908301Z",
  "total": "35.00",
  "version": 3
 },
 {
  "advance": 15,
  "advance_number": "A2026-0002",
  "amount_due": "80.00",
  "approved_amount": null,
  "approved_once": false,
  "budget": [
   {
    "actual": "1285.00",
    "category": 31,
    "department": 172,
    "open": "180.00",
    "plan": "1150.00",
    "with_this": "1645.00"
   }
  ],
  "can_edit": true,
  "can_pay": true,
  "confirm_unit": "",
  "created_at": "2026-12-10T20:58:10.044791Z",
  "decided_at": "2026-12-10T20:58:10.533845Z",
  "department": 172,
  "department_name": "Tambourkorps Musterstadt",
  "epc": "BCD\n002\n1\nSCT\n\nErika Muster\nDE02120300000000202051\nEUR80.00\n\n\nAuslage A2026-0003 Einkauf Sommerfest",
  "events": [
   {
    "at": "2026-12-10T20:58:10.062621Z",
    "kind": "created",
    "label": "angelegt",
    "text": "von der Kasse erfasst",
    "who": "Vera Vorstand"
   },
   {
    "at": "2026-12-10T20:58:10.209567Z",
    "kind": "file",
    "label": "Beleg ergänzt",
    "text": "",
    "who": "Vera Vorstand"
   },
   {
    "at": "2026-12-10T20:58:10.289774Z",
    "kind": "file",
    "label": "Beleg ergänzt",
    "text": "",
    "who": "Vera Vorstand"
   },
   {
    "at": "2026-12-10T20:58:10.450310Z",
    "kind": "submitted",
    "label": "eingereicht",
    "text": "",
    "who": "Vera Vorstand"
   },
   {
    "at": "2026-12-10T20:58:10.540501Z",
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
    "created_at": "2026-12-10T20:58:10.206967Z",
    "einvoice": null,
    "id": 6,
    "name": "foto.jpg",
    "size": 8228
   },
   {
    "content_type": "application/xml",
    "created_at": "2026-12-10T20:58:10.287731Z",
    "einvoice": {
     "date": "2026-11-01",
     "number": "BEISPIEL-001",
     "payable": "119.00",
     "seller": "Lieferant Beispiel"
    },
    "id": 7,
    "name": "rechnung.xml",
    "size": 3962
   }
  ],
  "hints": [
   "Der Kauf liegt mehr als 3 Monate zurück.",
   "Derselbe Beleg steckt schon in A2026-0001.",
   "Die E-Rechnung nennt 119,00 €, beantragt sind 180,00 € ohne Hinweis."
  ],
  "id": 16,
  "invoice_to": "none",
  "kind": "expense",
  "km": null,
  "km_rate": null,
  "lines": [
   {
    "amount": "180.00",
    "category": 31,
    "category_name": "Musik und Tambourkorps",
    "id": 14,
    "text": "Getränke"
   }
  ],
  "membership": 289,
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
  "project": 4,
  "project_name": "Biwak",
  "purchase_date": "2026-07-13",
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
  "submitted_at": "2026-12-10T20:58:10.445717Z",
  "total": "180.00",
  "version": 3
 },
 {
  "advance": null,
  "advance_number": "",
  "amount_due": "100.00",
  "approved_amount": null,
  "approved_once": true,
  "booking": 128,
  "booking_number": "2026-0062",
  "budget": [],
  "can_edit": true,
  "can_pay": true,
  "confirm_unit": "",
  "created_at": "2026-12-10T20:58:09.728678Z",
  "decided_at": "2026-12-10T20:58:09.870971Z",
  "department": null,
  "department_name": "",
  "epc": "",
  "events": [
   {
    "at": "2026-12-10T20:58:09.737958Z",
    "kind": "created",
    "label": "angelegt",
    "text": "von der Kasse erfasst",
    "who": "Vera Vorstand"
   },
   {
    "at": "2026-12-10T20:58:09.805357Z",
    "kind": "submitted",
    "label": "eingereicht",
    "text": "",
    "who": "Vera Vorstand"
   },
   {
    "at": "2026-12-10T20:58:09.876763Z",
    "kind": "self",
    "label": "selbst freigegeben",
    "text": "",
    "who": "Vera Vorstand"
   },
   {
    "at": "2026-12-10T20:58:09.974329Z",
    "kind": "paid",
    "label": "ausgezahlt",
    "text": "100,00 € von Barkasse (2026-0062)",
    "who": "Vera Vorstand"
   }
  ],
  "file_count": 0,
  "files": [],
  "hints": [],
  "id": 15,
  "invoice_to": "none",
  "kind": "advance",
  "km": null,
  "km_rate": null,
  "lines": [
   {
    "amount": "100.00",
    "category": null,
    "category_name": "",
    "id": 13,
    "text": "Einkauf"
   }
  ],
  "membership": 289,
  "name": "Erdachtberg, Mia",
  "needs_confirm": false,
  "needs_second": false,
  "note": "",
  "number": "A2026-0002",
  "own": true,
  "paid_at": "2026-12-10T20:58:09.970177Z",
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
  "submitted_at": "2026-12-10T20:58:09.802471Z",
  "total": "100.00",
  "version": 4
 },
 {
  "advance": null,
  "advance_number": "",
  "amount_due": "40.00",
  "approved_amount": "40.00",
  "approved_once": true,
  "booking": 127,
  "booking_number": "2026-0061",
  "budget": [],
  "can_edit": true,
  "can_pay": true,
  "confirm_unit": "",
  "created_at": "2026-12-10T20:58:06.631281Z",
  "decided_at": "2026-12-10T20:58:06.868255Z",
  "department": null,
  "department_name": "",
  "epc": "",
  "events": [
   {
    "at": "2026-12-10T20:58:06.717244Z",
    "kind": "created",
    "label": "angelegt",
    "text": "",
    "who": "Mia Erdachtberg"
   },
   {
    "at": "2026-12-10T20:58:06.731278Z",
    "kind": "submitted",
    "label": "eingereicht",
    "text": "",
    "who": "Mia Erdachtberg"
   },
   {
    "at": "2026-12-10T20:58:06.875138Z",
    "kind": "approved",
    "label": "freigegeben",
    "text": "40,00 € statt 45,90 €: Ein Hemd privat",
    "who": "Vera Vorstand"
   },
   {
    "at": "2026-12-10T20:58:06.974704Z",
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
    "created_at": "2026-12-10T20:58:06.714073Z",
    "einvoice": null,
    "id": 5,
    "name": "foto.jpg",
    "size": 8228
   }
  ],
  "hints": [
   "Derselbe Beleg steckt schon in A2026-0003."
  ],
  "id": 14,
  "invoice_to": "none",
  "kind": "expense",
  "km": null,
  "km_rate": null,
  "lines": [
   {
    "amount": "45.90",
    "category": null,
    "category_name": "",
    "id": 12,
    "text": "Hemden"
   }
  ],
  "membership": 289,
  "name": "Erdachtberg, Mia",
  "needs_confirm": false,
  "needs_second": false,
  "note": "",
  "number": "A2026-0001",
  "own": false,
  "paid_at": "2026-12-10T20:58:06.970456Z",
  "payee": null,
  "payout": "bank",
  "problems": {},
  "project": null,
  "project_name": "",
  "purchase_date": "2026-12-08",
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
  "submitted_at": "2026-12-10T20:58:06.726739Z",
  "total": "45.90",
  "version": 4
 }
]

export const einstellungen: (ExpenseSettings)[] = [
 {
  "advances_enabled": true,
  "can_edit": true,
  "confirm_departments": [
   164
  ],
  "departments": [
   {
    "id": 164,
    "name": "Batterie Donnerhall"
   },
   {
    "id": 151,
    "name": "Grenadierkorps"
   },
   {
    "id": 152,
    "name": "Grenadierzug Eichenlaub"
   },
   {
    "id": 156,
    "name": "Jägerzug Grünröcke"
   },
   {
    "id": 167,
    "name": "Reiterzug Steigbügel"
   },
   {
    "id": 161,
    "name": "Zug Fröhliche Runde"
   },
   {
    "id": 170,
    "name": "Zug Ins Schwarze"
   },
   {
    "id": 165,
    "name": "Batterie Pulverdampf"
   },
   {
    "id": 153,
    "name": "Grenadierzug Treue Kameraden"
   },
   {
    "id": 155,
    "name": "Jägerkorps"
   },
   {
    "id": 157,
    "name": "Jägerzug Waldeslust"
   },
   {
    "id": 168,
    "name": "Reiterzug Hufeisen"
   },
   {
    "id": 162,
    "name": "Zug Gut Schuss"
   },
   {
    "id": 171,
    "name": "Zug Zehner"
   },
   {
    "id": 154,
    "name": "Grenadierzug Frohsinn"
   },
   {
    "id": 158,
    "name": "Jägerzug Hörnerklang"
   },
   {
    "id": 160,
    "name": "Schützenlust"
   },
   {
    "id": 163,
    "name": "Artilleriekorps"
   },
   {
    "id": 159,
    "name": "Jägerzug Edelweiß"
   },
   {
    "id": 166,
    "name": "Reiterkorps"
   },
   {
    "id": 169,
    "name": "Scheibenschützen"
   },
   {
    "id": 172,
    "name": "Tambourkorps Musterstadt"
   },
   {
    "id": 173,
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
  "waiver_basis_date": "2026-09-01"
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
    "created_at": "2026-12-10T20:58:11.049991Z",
    "decided_at": null,
    "department": null,
    "department_name": "",
    "file_count": 0,
    "id": 18,
    "invoice_to": "none",
    "kind": "mileage",
    "km": "42.0",
    "km_rate": "0.30",
    "lines": [
     {
      "amount": "12.60",
      "category": null,
      "category_name": "",
      "id": 16,
      "text": "42,0 km × 0,30 €"
     }
    ],
    "membership": 289,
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
    "purchase_date": "2026-12-10",
    "purpose": "Fahrt zum Bezirksschießen",
    "reduce_reason": "",
    "reject_reason": "",
    "reviewed": false,
    "route": "Musterstadt – Beispielhausen und zurück",
    "self_approved": false,
    "source": "treasury",
    "status": "submitted",
    "status_label": "eingereicht",
    "submitted_at": "2026-12-10T20:58:11.130573Z",
    "total": "12.60",
    "version": 2
   },
   {
    "advance": null,
    "advance_number": "",
    "amount_due": "0.00",
    "approved_amount": null,
    "approved_once": false,
    "created_at": "2026-12-10T20:58:00.096217Z",
    "decided_at": null,
    "department": null,
    "department_name": "",
    "file_count": 0,
    "id": 12,
    "invoice_to": "none",
    "kind": "mileage",
    "km": "38.0",
    "km_rate": "0.30",
    "lines": [],
    "membership": 375,
    "name": "Erdachtberg, Hannes",
    "note": "",
    "number": "",
    "own": false,
    "paid_at": null,
    "payee": {
     "holder": "Hannes Erdachtberg",
     "iban": "DE42123456780000008475"
    },
    "payout": "bank",
    "project": null,
    "project_name": "",
    "purchase_date": "2026-11-28",
    "purpose": "Fahrt zur Bezirksversammlung",
    "reduce_reason": "",
    "reject_reason": "",
    "reviewed": false,
    "route": "Musterstadt – Beispielheim und zurück",
    "self_approved": false,
    "source": "portal",
    "status": "submitted",
    "status_label": "eingereicht",
    "submitted_at": "2026-11-30T20:57:59.846427Z",
    "total": "0.00",
    "version": 1
   },
   {
    "advance": null,
    "advance_number": "",
    "amount_due": "34.90",
    "approved_amount": null,
    "approved_once": false,
    "created_at": "2026-12-10T20:58:00.083084Z",
    "decided_at": null,
    "department": null,
    "department_name": "",
    "file_count": 0,
    "id": 10,
    "invoice_to": "none",
    "kind": "expense",
    "km": null,
    "km_rate": null,
    "lines": [
     {
      "amount": "34.90",
      "category": 36,
      "category_name": "Bürobedarf und Porto",
      "id": 9,
      "text": "Druckerpatronen Geschäftsstelle"
     }
    ],
    "membership": 373,
    "name": "Annahmer, Kurt",
    "note": "",
    "number": "",
    "own": false,
    "paid_at": null,
    "payee": {
     "holder": "Kurt Annahmer",
     "iban": "DE96123456780000008473"
    },
    "payout": "bank",
    "project": null,
    "project_name": "",
    "purchase_date": "2026-11-28",
    "purpose": "Druckerpatronen Geschäftsstelle",
    "reduce_reason": "",
    "reject_reason": "",
    "reviewed": false,
    "route": "",
    "self_approved": false,
    "source": "portal",
    "status": "submitted",
    "status_label": "eingereicht",
    "submitted_at": "2026-11-30T20:57:59.846427Z",
    "total": "34.90",
    "version": 1
   }
  ],
  "counts": {
   "approved": 3,
   "review": 3,
   "unreviewed": 3
  },
  "summary": {
   "approved_count": 3,
   "approved_sum": "160.00",
   "in_review": 3,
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
    "created_at": "2026-12-10T20:58:10.607598Z",
    "decided_at": "2026-12-10T20:58:10.983125Z",
    "department": null,
    "department_name": "",
    "file_count": 1,
    "id": 17,
    "invoice_to": "none",
    "kind": "expense",
    "km": null,
    "km_rate": null,
    "lines": [
     {
      "amount": "35.00",
      "category": 31,
      "category_name": "Musik und Tambourkorps",
      "id": 15,
      "text": "Blumen"
     }
    ],
    "membership": 289,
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
    "purchase_date": "2026-12-10",
    "purpose": "Blumen für die Jubilare",
    "reduce_reason": "",
    "reject_reason": "",
    "reviewed": false,
    "route": "",
    "self_approved": true,
    "source": "treasury",
    "status": "approved",
    "status_label": "freigegeben",
    "submitted_at": "2026-12-10T20:58:10.908301Z",
    "total": "35.00",
    "version": 3
   },
   {
    "advance": 15,
    "advance_number": "A2026-0002",
    "amount_due": "80.00",
    "approved_amount": null,
    "approved_once": false,
    "created_at": "2026-12-10T20:58:10.044791Z",
    "decided_at": "2026-12-10T20:58:10.533845Z",
    "department": 172,
    "department_name": "Tambourkorps Musterstadt",
    "file_count": 2,
    "id": 16,
    "invoice_to": "none",
    "kind": "expense",
    "km": null,
    "km_rate": null,
    "lines": [
     {
      "amount": "180.00",
      "category": 31,
      "category_name": "Musik und Tambourkorps",
      "id": 14,
      "text": "Getränke"
     }
    ],
    "membership": 289,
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
    "project": 4,
    "project_name": "Biwak",
    "purchase_date": "2026-07-13",
    "purpose": "Einkauf Sommerfest",
    "reduce_reason": "",
    "reject_reason": "",
    "reviewed": false,
    "route": "",
    "self_approved": true,
    "source": "treasury",
    "status": "approved",
    "status_label": "freigegeben",
    "submitted_at": "2026-12-10T20:58:10.445717Z",
    "total": "180.00",
    "version": 3
   },
   {
    "advance": null,
    "advance_number": "",
    "amount_due": "45.00",
    "approved_amount": null,
    "approved_once": false,
    "created_at": "2026-12-10T20:58:00.090475Z",
    "decided_at": "2026-12-05T20:57:59.846427Z",
    "department": null,
    "department_name": "",
    "file_count": 0,
    "id": 11,
    "invoice_to": "none",
    "kind": "expense",
    "km": null,
    "km_rate": null,
    "lines": [
     {
      "amount": "45.00",
      "category": 33,
      "category_name": "Ehrungen und Orden",
      "id": 10,
      "text": "Blumen Königsehrung"
     }
    ],
    "membership": 374,
    "name": "Platzhalter-Berg, Gregor",
    "note": "",
    "number": "",
    "own": false,
    "paid_at": null,
    "payee": {
     "holder": "Gregor Platzhalter-Berg",
     "iban": "DE69123456780000008474"
    },
    "payout": "bank",
    "project": null,
    "project_name": "",
    "purchase_date": "2026-11-28",
    "purpose": "Blumen Königsehrung",
    "reduce_reason": "",
    "reject_reason": "",
    "reviewed": false,
    "route": "",
    "self_approved": false,
    "source": "portal",
    "status": "approved",
    "status_label": "freigegeben",
    "submitted_at": "2026-11-30T20:57:59.846427Z",
    "total": "45.00",
    "version": 1
   }
  ],
  "counts": {
   "approved": 3,
   "review": 3,
   "unreviewed": 3
  },
  "summary": {
   "approved_count": 3,
   "approved_sum": "160.00",
   "in_review": 3,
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
    "booking": 128,
    "booking_number": "2026-0062",
    "created_at": "2026-12-10T20:58:09.728678Z",
    "decided_at": "2026-12-10T20:58:09.870971Z",
    "department": null,
    "department_name": "",
    "file_count": 0,
    "id": 15,
    "invoice_to": "none",
    "kind": "advance",
    "km": null,
    "km_rate": null,
    "lines": [
     {
      "amount": "100.00",
      "category": null,
      "category_name": "",
      "id": 13,
      "text": "Einkauf"
     }
    ],
    "membership": 289,
    "name": "Erdachtberg, Mia",
    "note": "",
    "number": "A2026-0002",
    "own": true,
    "paid_at": "2026-12-10T20:58:09.970177Z",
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
    "submitted_at": "2026-12-10T20:58:09.802471Z",
    "total": "100.00",
    "version": 4
   },
   {
    "advance": null,
    "advance_number": "",
    "amount_due": "40.00",
    "approved_amount": "40.00",
    "approved_once": true,
    "booking": 127,
    "booking_number": "2026-0061",
    "created_at": "2026-12-10T20:58:06.631281Z",
    "decided_at": "2026-12-10T20:58:06.868255Z",
    "department": null,
    "department_name": "",
    "file_count": 1,
    "id": 14,
    "invoice_to": "none",
    "kind": "expense",
    "km": null,
    "km_rate": null,
    "lines": [
     {
      "amount": "45.90",
      "category": null,
      "category_name": "",
      "id": 12,
      "text": "Hemden"
     }
    ],
    "membership": 289,
    "name": "Erdachtberg, Mia",
    "note": "",
    "number": "A2026-0001",
    "own": false,
    "paid_at": "2026-12-10T20:58:06.970456Z",
    "payee": null,
    "payout": "bank",
    "project": null,
    "project_name": "",
    "purchase_date": "2026-12-08",
    "purpose": "Uniformteile für die Jugend",
    "reduce_reason": "Ein Hemd privat",
    "reject_reason": "",
    "reviewed": false,
    "route": "",
    "self_approved": false,
    "source": "portal",
    "status": "paid",
    "status_label": "ausgezahlt",
    "submitted_at": "2026-12-10T20:58:06.726739Z",
    "total": "45.90",
    "version": 4
   },
   {
    "advance": null,
    "advance_number": "",
    "amount_due": "62.40",
    "approved_amount": null,
    "approved_once": false,
    "created_at": "2026-12-10T20:58:00.100571Z",
    "decided_at": "2026-12-05T20:57:59.846427Z",
    "department": null,
    "department_name": "",
    "file_count": 0,
    "id": 13,
    "invoice_to": "none",
    "kind": "expense",
    "km": null,
    "km_rate": null,
    "lines": [
     {
      "amount": "62.40",
      "category": 36,
      "category_name": "Bürobedarf und Porto",
      "id": 11,
      "text": "Porto Einladungen Generalversammlung"
     }
    ],
    "membership": 376,
    "name": "Fiktiwski, Jakob",
    "note": "",
    "number": "",
    "own": false,
    "paid_at": "2026-12-08T20:57:59.846427Z",
    "payee": {
     "holder": "Jakob Fiktiwski",
     "iban": "DE15123456780000008476"
    },
    "payout": "bank",
    "project": null,
    "project_name": "",
    "purchase_date": "2026-11-28",
    "purpose": "Porto Einladungen Generalversammlung",
    "reduce_reason": "",
    "reject_reason": "",
    "reviewed": false,
    "route": "",
    "self_approved": false,
    "source": "portal",
    "status": "paid",
    "status_label": "ausgezahlt",
    "submitted_at": "2026-11-30T20:57:59.846427Z",
    "total": "62.40",
    "version": 1
   }
  ],
  "counts": {
   "approved": 3,
   "review": 3,
   "unreviewed": 3
  },
  "summary": {
   "approved_count": 3,
   "approved_sum": "160.00",
   "in_review": 3,
   "unreviewed": 3
  }
 }
]

export const ueberweisungen: (TransferOverview)[] = [
 {
  "banks": [
   {
    "id": 17,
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
    "id": 17,
    "name": "Erdachtberg, Mia",
    "number": "A2026-0004",
    "purpose": "Blumen für die Jubilare"
   },
   {
    "amount": "45.00",
    "categories_ok": true,
    "holder": "Gregor Platzhalter-Berg",
    "iban": "DE69 …8474",
    "id": 11,
    "name": "Platzhalter-Berg, Gregor",
    "number": "",
    "purpose": "Blumen Königsehrung"
   }
  ],
  "runs": [
   {
    "bank": {
     "connected": false,
     "obstacle": ""
    },
    "bank_account": 17,
    "bank_orders": [
     {
      "at": "2026-12-10T20:58:11.222240+00:00",
      "count": 1,
      "instant": true,
      "order": "AUFTRAG-1",
      "vop": [
       {
        "name": "Erika Muster",
        "status": "RCVC"
       }
      ]
     }
    ],
    "bank_submitted_at": "2026-12-10T20:58:11.222240Z",
    "bank_submitted_by_name": "",
    "cancelled": false,
    "created_at": "2026-12-10T20:58:11.188343Z",
    "execution_date": "2026-12-12",
    "exported": false,
    "id": 2,
    "items": [
     {
      "amount": "80.00",
      "claim": 16,
      "holder": "Erika Muster",
      "iban": "DE02 …2051",
      "name": "Erdachtberg, Mia",
      "number": "A2026-0003",
      "paid": false
     }
    ],
    "reference": "509a2e9d-7591-45c3-aa00-32da6c8703a3",
    "total": "80.00"
   }
  ]
 }
]
