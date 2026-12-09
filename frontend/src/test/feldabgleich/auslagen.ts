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
  "created_at": "2026-12-09T09:46:26.722944Z",
  "decided_at": null,
  "department": null,
  "department_name": "",
  "epc": "",
  "events": [
   {
    "at": "2026-12-09T09:46:26.742212Z",
    "kind": "created",
    "label": "angelegt",
    "text": "von der Kasse erfasst",
    "who": "Vera Vorstand"
   },
   {
    "at": "2026-12-09T09:46:26.831991Z",
    "kind": "submitted",
    "label": "eingereicht",
    "text": "",
    "who": "Vera Vorstand"
   }
  ],
  "file_count": 0,
  "files": [],
  "hints": [],
  "id": 309,
  "invoice_to": "none",
  "kind": "mileage",
  "km": "42.0",
  "km_rate": "0.30",
  "lines": [
   {
    "amount": "12.60",
    "category": null,
    "category_name": "",
    "id": 246,
    "text": "42,0 km × 0,30 €"
   }
  ],
  "membership": 14082,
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
  "purchase_date": "2026-12-09",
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
  "submitted_at": "2026-12-09T09:46:26.826237Z",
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
  "created_at": "2026-12-09T09:46:13.507020Z",
  "decided_at": null,
  "department": null,
  "department_name": "",
  "epc": "",
  "events": [],
  "file_count": 0,
  "files": [],
  "hints": [],
  "id": 303,
  "invoice_to": "none",
  "kind": "mileage",
  "km": "38.0",
  "km_rate": "0.30",
  "lines": [],
  "membership": 14168,
  "name": "Erdachtberg, Hannes",
  "needs_confirm": false,
  "needs_second": false,
  "note": "",
  "number": "",
  "own": false,
  "paid_at": null,
  "payee": {
   "holder": "Hannes Erdachtberg",
   "iban": "DE79123456780000008100"
  },
  "payout": "bank",
  "problems": {},
  "project": null,
  "project_name": "",
  "purchase_date": "2026-11-27",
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
  "submitted_at": "2026-11-29T09:46:13.171509Z",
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
    "category": 767,
    "department": null,
    "open": "0.00",
    "plan": "100.00",
    "with_this": "151.15"
   }
  ],
  "can_edit": true,
  "can_pay": true,
  "confirm_unit": "",
  "created_at": "2026-12-09T09:46:13.491078Z",
  "decided_at": null,
  "department": null,
  "department_name": "",
  "epc": "",
  "events": [],
  "file_count": 0,
  "files": [],
  "hints": [],
  "id": 301,
  "invoice_to": "none",
  "kind": "expense",
  "km": null,
  "km_rate": null,
  "lines": [
   {
    "amount": "34.90",
    "category": 767,
    "category_name": "Bürobedarf und Porto",
    "id": 239,
    "text": "Druckerpatronen Geschäftsstelle"
   }
  ],
  "membership": 14166,
  "name": "Annahmer, Kurt",
  "needs_confirm": false,
  "needs_second": false,
  "note": "",
  "number": "",
  "own": false,
  "paid_at": null,
  "payee": {
   "holder": "Kurt Annahmer",
   "iban": "DE52123456780000008101"
  },
  "payout": "bank",
  "problems": {},
  "project": null,
  "project_name": "",
  "purchase_date": "2026-11-27",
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
  "submitted_at": "2026-11-29T09:46:13.171509Z",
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
    "category": 762,
    "department": null,
    "open": "215.00",
    "plan": "2200.00",
    "with_this": "2550.00"
   }
  ],
  "can_edit": true,
  "can_pay": true,
  "confirm_unit": "",
  "created_at": "2026-12-09T09:46:26.174585Z",
  "decided_at": "2026-12-09T09:46:26.636682Z",
  "department": null,
  "department_name": "",
  "epc": "BCD\n002\n1\nSCT\n\nErika Muster\nDE02120300000000202051\nEUR35.00\n\n\nAuslage A2026-0004 Blumen für die Jubilare",
  "events": [
   {
    "at": "2026-12-09T09:46:26.187170Z",
    "kind": "created",
    "label": "angelegt",
    "text": "von der Kasse erfasst",
    "who": "Vera Vorstand"
   },
   {
    "at": "2026-12-09T09:46:26.349555Z",
    "kind": "file",
    "label": "Beleg ergänzt",
    "text": "",
    "who": "Vera Vorstand"
   },
   {
    "at": "2026-12-09T09:46:26.544392Z",
    "kind": "submitted",
    "label": "eingereicht",
    "text": "",
    "who": "Vera Vorstand"
   },
   {
    "at": "2026-12-09T09:46:26.645167Z",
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
    "created_at": "2026-12-09T09:46:26.346753Z",
    "einvoice": null,
    "id": 54,
    "name": "foto.jpg",
    "size": 8228
   }
  ],
  "hints": [
   "Derselbe Beleg steckt schon in A2026-0001."
  ],
  "id": 308,
  "invoice_to": "none",
  "kind": "expense",
  "km": null,
  "km_rate": null,
  "lines": [
   {
    "amount": "35.00",
    "category": 762,
    "category_name": "Musik und Tambourkorps",
    "id": 245,
    "text": "Blumen"
   }
  ],
  "membership": 14082,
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
  "purchase_date": "2026-12-09",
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
  "submitted_at": "2026-12-09T09:46:26.538689Z",
  "total": "35.00",
  "version": 3
 },
 {
  "advance": 306,
  "advance_number": "A2026-0002",
  "amount_due": "80.00",
  "approved_amount": null,
  "approved_once": false,
  "budget": [
   {
    "actual": "1285.00",
    "category": 762,
    "department": 1524,
    "open": "180.00",
    "plan": "1150.00",
    "with_this": "1645.00"
   }
  ],
  "can_edit": true,
  "can_pay": true,
  "confirm_unit": "",
  "created_at": "2026-12-09T09:46:25.435675Z",
  "decided_at": "2026-12-09T09:46:26.086624Z",
  "department": 1524,
  "department_name": "Tambourkorps Musterstadt",
  "epc": "BCD\n002\n1\nSCT\n\nErika Muster\nDE02120300000000202051\nEUR80.00\n\n\nAuslage A2026-0003 Einkauf Sommerfest",
  "events": [
   {
    "at": "2026-12-09T09:46:25.459343Z",
    "kind": "created",
    "label": "angelegt",
    "text": "von der Kasse erfasst",
    "who": "Vera Vorstand"
   },
   {
    "at": "2026-12-09T09:46:25.664841Z",
    "kind": "file",
    "label": "Beleg ergänzt",
    "text": "",
    "who": "Vera Vorstand"
   },
   {
    "at": "2026-12-09T09:46:25.769458Z",
    "kind": "file",
    "label": "Beleg ergänzt",
    "text": "",
    "who": "Vera Vorstand"
   },
   {
    "at": "2026-12-09T09:46:25.983668Z",
    "kind": "submitted",
    "label": "eingereicht",
    "text": "",
    "who": "Vera Vorstand"
   },
   {
    "at": "2026-12-09T09:46:26.094518Z",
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
    "created_at": "2026-12-09T09:46:25.662697Z",
    "einvoice": null,
    "id": 52,
    "name": "foto.jpg",
    "size": 8228
   },
   {
    "content_type": "application/xml",
    "created_at": "2026-12-09T09:46:25.767032Z",
    "einvoice": {
     "date": "2026-11-01",
     "number": "BEISPIEL-001",
     "payable": "119.00",
     "seller": "Lieferant Beispiel"
    },
    "id": 53,
    "name": "rechnung.xml",
    "size": 3962
   }
  ],
  "hints": [
   "Der Kauf liegt mehr als 3 Monate zurück.",
   "Derselbe Beleg steckt schon in A2026-0001.",
   "Die E-Rechnung nennt 119,00 €, beantragt sind 180,00 € ohne Hinweis."
  ],
  "id": 307,
  "invoice_to": "none",
  "kind": "expense",
  "km": null,
  "km_rate": null,
  "lines": [
   {
    "amount": "180.00",
    "category": 762,
    "category_name": "Musik und Tambourkorps",
    "id": 244,
    "text": "Getränke"
   }
  ],
  "membership": 14082,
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
  "project": 120,
  "project_name": "Biwak",
  "purchase_date": "2026-07-12",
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
  "submitted_at": "2026-12-09T09:46:25.978327Z",
  "total": "180.00",
  "version": 3
 },
 {
  "advance": null,
  "advance_number": "",
  "amount_due": "100.00",
  "approved_amount": null,
  "approved_once": true,
  "booking": 3930,
  "booking_number": "2026-0062",
  "budget": [],
  "can_edit": true,
  "can_pay": true,
  "confirm_unit": "",
  "created_at": "2026-12-09T09:46:25.007693Z",
  "decided_at": "2026-12-09T09:46:25.205311Z",
  "department": null,
  "department_name": "",
  "epc": "",
  "events": [
   {
    "at": "2026-12-09T09:46:25.022285Z",
    "kind": "created",
    "label": "angelegt",
    "text": "von der Kasse erfasst",
    "who": "Vera Vorstand"
   },
   {
    "at": "2026-12-09T09:46:25.123853Z",
    "kind": "submitted",
    "label": "eingereicht",
    "text": "",
    "who": "Vera Vorstand"
   },
   {
    "at": "2026-12-09T09:46:25.212181Z",
    "kind": "self",
    "label": "selbst freigegeben",
    "text": "",
    "who": "Vera Vorstand"
   },
   {
    "at": "2026-12-09T09:46:25.343258Z",
    "kind": "paid",
    "label": "ausgezahlt",
    "text": "100,00 € von Barkasse (2026-0062)",
    "who": "Vera Vorstand"
   }
  ],
  "file_count": 0,
  "files": [],
  "hints": [],
  "id": 306,
  "invoice_to": "none",
  "kind": "advance",
  "km": null,
  "km_rate": null,
  "lines": [
   {
    "amount": "100.00",
    "category": null,
    "category_name": "",
    "id": 243,
    "text": "Einkauf"
   }
  ],
  "membership": 14082,
  "name": "Erdachtberg, Mia",
  "needs_confirm": false,
  "needs_second": false,
  "note": "",
  "number": "A2026-0002",
  "own": true,
  "paid_at": "2026-12-09T09:46:25.337624Z",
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
  "submitted_at": "2026-12-09T09:46:25.119004Z",
  "total": "100.00",
  "version": 4
 },
 {
  "advance": null,
  "advance_number": "",
  "amount_due": "40.00",
  "approved_amount": "40.00",
  "approved_once": true,
  "booking": 3929,
  "booking_number": "2026-0061",
  "budget": [],
  "can_edit": true,
  "can_pay": true,
  "confirm_unit": "",
  "created_at": "2026-12-09T09:46:20.230484Z",
  "decided_at": "2026-12-09T09:46:20.495722Z",
  "department": null,
  "department_name": "",
  "epc": "",
  "events": [
   {
    "at": "2026-12-09T09:46:20.313236Z",
    "kind": "created",
    "label": "angelegt",
    "text": "",
    "who": "Mia Erdachtberg"
   },
   {
    "at": "2026-12-09T09:46:20.328446Z",
    "kind": "submitted",
    "label": "eingereicht",
    "text": "",
    "who": "Mia Erdachtberg"
   },
   {
    "at": "2026-12-09T09:46:20.504926Z",
    "kind": "approved",
    "label": "freigegeben",
    "text": "40,00 € statt 45,90 €: Ein Hemd privat",
    "who": "Vera Vorstand"
   },
   {
    "at": "2026-12-09T09:46:20.629141Z",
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
    "created_at": "2026-12-09T09:46:20.309872Z",
    "einvoice": null,
    "id": 51,
    "name": "foto.jpg",
    "size": 8228
   }
  ],
  "hints": [
   "Derselbe Beleg steckt schon in A2026-0003."
  ],
  "id": 305,
  "invoice_to": "none",
  "kind": "expense",
  "km": null,
  "km_rate": null,
  "lines": [
   {
    "amount": "45.90",
    "category": null,
    "category_name": "",
    "id": 242,
    "text": "Hemden"
   }
  ],
  "membership": 14082,
  "name": "Erdachtberg, Mia",
  "needs_confirm": false,
  "needs_second": false,
  "note": "",
  "number": "A2026-0001",
  "own": false,
  "paid_at": "2026-12-09T09:46:20.622970Z",
  "payee": null,
  "payout": "bank",
  "problems": {},
  "project": null,
  "project_name": "",
  "purchase_date": "2026-12-07",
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
  "submitted_at": "2026-12-09T09:46:20.323270Z",
  "total": "45.90",
  "version": 4
 }
]

export const einstellungen: (ExpenseSettings)[] = [
 {
  "advances_enabled": true,
  "can_edit": true,
  "confirm_departments": [
   1516
  ],
  "departments": [
   {
    "id": 1516,
    "name": "Batterie Donnerhall"
   },
   {
    "id": 1503,
    "name": "Grenadierkorps"
   },
   {
    "id": 1504,
    "name": "Grenadierzug Eichenlaub"
   },
   {
    "id": 1508,
    "name": "Jägerzug Grünröcke"
   },
   {
    "id": 1519,
    "name": "Reiterzug Steigbügel"
   },
   {
    "id": 1513,
    "name": "Zug Fröhliche Runde"
   },
   {
    "id": 1522,
    "name": "Zug Ins Schwarze"
   },
   {
    "id": 1517,
    "name": "Batterie Pulverdampf"
   },
   {
    "id": 1505,
    "name": "Grenadierzug Treue Kameraden"
   },
   {
    "id": 1507,
    "name": "Jägerkorps"
   },
   {
    "id": 1509,
    "name": "Jägerzug Waldeslust"
   },
   {
    "id": 1520,
    "name": "Reiterzug Hufeisen"
   },
   {
    "id": 1514,
    "name": "Zug Gut Schuss"
   },
   {
    "id": 1523,
    "name": "Zug Zehner"
   },
   {
    "id": 1506,
    "name": "Grenadierzug Frohsinn"
   },
   {
    "id": 1510,
    "name": "Jägerzug Hörnerklang"
   },
   {
    "id": 1512,
    "name": "Schützenlust"
   },
   {
    "id": 1515,
    "name": "Artilleriekorps"
   },
   {
    "id": 1511,
    "name": "Jägerzug Edelweiß"
   },
   {
    "id": 1518,
    "name": "Reiterkorps"
   },
   {
    "id": 1521,
    "name": "Scheibenschützen"
   },
   {
    "id": 1524,
    "name": "Tambourkorps Musterstadt"
   },
   {
    "id": 1525,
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
  "waiver_basis_date": "2026-08-31"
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
    "created_at": "2026-12-09T09:46:26.722944Z",
    "decided_at": null,
    "department": null,
    "department_name": "",
    "file_count": 0,
    "id": 309,
    "invoice_to": "none",
    "kind": "mileage",
    "km": "42.0",
    "km_rate": "0.30",
    "lines": [
     {
      "amount": "12.60",
      "category": null,
      "category_name": "",
      "id": 246,
      "text": "42,0 km × 0,30 €"
     }
    ],
    "membership": 14082,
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
    "purchase_date": "2026-12-09",
    "purpose": "Fahrt zum Bezirksschießen",
    "reduce_reason": "",
    "reject_reason": "",
    "reviewed": false,
    "route": "Musterstadt – Beispielhausen und zurück",
    "self_approved": false,
    "source": "treasury",
    "status": "submitted",
    "status_label": "eingereicht",
    "submitted_at": "2026-12-09T09:46:26.826237Z",
    "total": "12.60",
    "version": 2
   },
   {
    "advance": null,
    "advance_number": "",
    "amount_due": "0.00",
    "approved_amount": null,
    "approved_once": false,
    "created_at": "2026-12-09T09:46:13.507020Z",
    "decided_at": null,
    "department": null,
    "department_name": "",
    "file_count": 0,
    "id": 303,
    "invoice_to": "none",
    "kind": "mileage",
    "km": "38.0",
    "km_rate": "0.30",
    "lines": [],
    "membership": 14168,
    "name": "Erdachtberg, Hannes",
    "note": "",
    "number": "",
    "own": false,
    "paid_at": null,
    "payee": {
     "holder": "Hannes Erdachtberg",
     "iban": "DE25123456780000008102"
    },
    "payout": "bank",
    "project": null,
    "project_name": "",
    "purchase_date": "2026-11-27",
    "purpose": "Fahrt zur Bezirksversammlung",
    "reduce_reason": "",
    "reject_reason": "",
    "reviewed": false,
    "route": "Musterstadt – Beispielheim und zurück",
    "self_approved": false,
    "source": "portal",
    "status": "submitted",
    "status_label": "eingereicht",
    "submitted_at": "2026-11-29T09:46:13.171509Z",
    "total": "0.00",
    "version": 1
   },
   {
    "advance": null,
    "advance_number": "",
    "amount_due": "34.90",
    "approved_amount": null,
    "approved_once": false,
    "created_at": "2026-12-09T09:46:13.491078Z",
    "decided_at": null,
    "department": null,
    "department_name": "",
    "file_count": 0,
    "id": 301,
    "invoice_to": "none",
    "kind": "expense",
    "km": null,
    "km_rate": null,
    "lines": [
     {
      "amount": "34.90",
      "category": 767,
      "category_name": "Bürobedarf und Porto",
      "id": 239,
      "text": "Druckerpatronen Geschäftsstelle"
     }
    ],
    "membership": 14166,
    "name": "Annahmer, Kurt",
    "note": "",
    "number": "",
    "own": false,
    "paid_at": null,
    "payee": {
     "holder": "Kurt Annahmer",
     "iban": "DE95123456780000008103"
    },
    "payout": "bank",
    "project": null,
    "project_name": "",
    "purchase_date": "2026-11-27",
    "purpose": "Druckerpatronen Geschäftsstelle",
    "reduce_reason": "",
    "reject_reason": "",
    "reviewed": false,
    "route": "",
    "self_approved": false,
    "source": "portal",
    "status": "submitted",
    "status_label": "eingereicht",
    "submitted_at": "2026-11-29T09:46:13.171509Z",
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
    "created_at": "2026-12-09T09:46:26.174585Z",
    "decided_at": "2026-12-09T09:46:26.636682Z",
    "department": null,
    "department_name": "",
    "file_count": 1,
    "id": 308,
    "invoice_to": "none",
    "kind": "expense",
    "km": null,
    "km_rate": null,
    "lines": [
     {
      "amount": "35.00",
      "category": 762,
      "category_name": "Musik und Tambourkorps",
      "id": 245,
      "text": "Blumen"
     }
    ],
    "membership": 14082,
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
    "purchase_date": "2026-12-09",
    "purpose": "Blumen für die Jubilare",
    "reduce_reason": "",
    "reject_reason": "",
    "reviewed": false,
    "route": "",
    "self_approved": true,
    "source": "treasury",
    "status": "approved",
    "status_label": "freigegeben",
    "submitted_at": "2026-12-09T09:46:26.538689Z",
    "total": "35.00",
    "version": 3
   },
   {
    "advance": 306,
    "advance_number": "A2026-0002",
    "amount_due": "80.00",
    "approved_amount": null,
    "approved_once": false,
    "created_at": "2026-12-09T09:46:25.435675Z",
    "decided_at": "2026-12-09T09:46:26.086624Z",
    "department": 1524,
    "department_name": "Tambourkorps Musterstadt",
    "file_count": 2,
    "id": 307,
    "invoice_to": "none",
    "kind": "expense",
    "km": null,
    "km_rate": null,
    "lines": [
     {
      "amount": "180.00",
      "category": 762,
      "category_name": "Musik und Tambourkorps",
      "id": 244,
      "text": "Getränke"
     }
    ],
    "membership": 14082,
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
    "project": 120,
    "project_name": "Biwak",
    "purchase_date": "2026-07-12",
    "purpose": "Einkauf Sommerfest",
    "reduce_reason": "",
    "reject_reason": "",
    "reviewed": false,
    "route": "",
    "self_approved": true,
    "source": "treasury",
    "status": "approved",
    "status_label": "freigegeben",
    "submitted_at": "2026-12-09T09:46:25.978327Z",
    "total": "180.00",
    "version": 3
   },
   {
    "advance": null,
    "advance_number": "",
    "amount_due": "45.00",
    "approved_amount": null,
    "approved_once": false,
    "created_at": "2026-12-09T09:46:13.498906Z",
    "decided_at": "2026-12-04T09:46:13.171509Z",
    "department": null,
    "department_name": "",
    "file_count": 0,
    "id": 302,
    "invoice_to": "none",
    "kind": "expense",
    "km": null,
    "km_rate": null,
    "lines": [
     {
      "amount": "45.00",
      "category": 764,
      "category_name": "Ehrungen und Orden",
      "id": 240,
      "text": "Blumen Königsehrung"
     }
    ],
    "membership": 14167,
    "name": "Platzhalter-Berg, Gregor",
    "note": "",
    "number": "",
    "own": false,
    "paid_at": null,
    "payee": {
     "holder": "Gregor Platzhalter-Berg",
     "iban": "DE68123456780000008104"
    },
    "payout": "bank",
    "project": null,
    "project_name": "",
    "purchase_date": "2026-11-27",
    "purpose": "Blumen Königsehrung",
    "reduce_reason": "",
    "reject_reason": "",
    "reviewed": false,
    "route": "",
    "self_approved": false,
    "source": "portal",
    "status": "approved",
    "status_label": "freigegeben",
    "submitted_at": "2026-11-29T09:46:13.171509Z",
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
    "booking": 3930,
    "booking_number": "2026-0062",
    "created_at": "2026-12-09T09:46:25.007693Z",
    "decided_at": "2026-12-09T09:46:25.205311Z",
    "department": null,
    "department_name": "",
    "file_count": 0,
    "id": 306,
    "invoice_to": "none",
    "kind": "advance",
    "km": null,
    "km_rate": null,
    "lines": [
     {
      "amount": "100.00",
      "category": null,
      "category_name": "",
      "id": 243,
      "text": "Einkauf"
     }
    ],
    "membership": 14082,
    "name": "Erdachtberg, Mia",
    "note": "",
    "number": "A2026-0002",
    "own": true,
    "paid_at": "2026-12-09T09:46:25.337624Z",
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
    "submitted_at": "2026-12-09T09:46:25.119004Z",
    "total": "100.00",
    "version": 4
   },
   {
    "advance": null,
    "advance_number": "",
    "amount_due": "40.00",
    "approved_amount": "40.00",
    "approved_once": true,
    "booking": 3929,
    "booking_number": "2026-0061",
    "created_at": "2026-12-09T09:46:20.230484Z",
    "decided_at": "2026-12-09T09:46:20.495722Z",
    "department": null,
    "department_name": "",
    "file_count": 1,
    "id": 305,
    "invoice_to": "none",
    "kind": "expense",
    "km": null,
    "km_rate": null,
    "lines": [
     {
      "amount": "45.90",
      "category": null,
      "category_name": "",
      "id": 242,
      "text": "Hemden"
     }
    ],
    "membership": 14082,
    "name": "Erdachtberg, Mia",
    "note": "",
    "number": "A2026-0001",
    "own": false,
    "paid_at": "2026-12-09T09:46:20.622970Z",
    "payee": null,
    "payout": "bank",
    "project": null,
    "project_name": "",
    "purchase_date": "2026-12-07",
    "purpose": "Uniformteile für die Jugend",
    "reduce_reason": "Ein Hemd privat",
    "reject_reason": "",
    "reviewed": false,
    "route": "",
    "self_approved": false,
    "source": "portal",
    "status": "paid",
    "status_label": "ausgezahlt",
    "submitted_at": "2026-12-09T09:46:20.323270Z",
    "total": "45.90",
    "version": 4
   },
   {
    "advance": null,
    "advance_number": "",
    "amount_due": "62.40",
    "approved_amount": null,
    "approved_once": false,
    "created_at": "2026-12-09T09:46:13.511647Z",
    "decided_at": "2026-12-04T09:46:13.171509Z",
    "department": null,
    "department_name": "",
    "file_count": 0,
    "id": 304,
    "invoice_to": "none",
    "kind": "expense",
    "km": null,
    "km_rate": null,
    "lines": [
     {
      "amount": "62.40",
      "category": 767,
      "category_name": "Bürobedarf und Porto",
      "id": 241,
      "text": "Porto Einladungen Generalversammlung"
     }
    ],
    "membership": 14169,
    "name": "Fiktiwski, Jakob",
    "note": "",
    "number": "",
    "own": false,
    "paid_at": "2026-12-07T09:46:13.171509Z",
    "payee": {
     "holder": "Jakob Fiktiwski",
     "iban": "DE41123456780000008105"
    },
    "payout": "bank",
    "project": null,
    "project_name": "",
    "purchase_date": "2026-11-27",
    "purpose": "Porto Einladungen Generalversammlung",
    "reduce_reason": "",
    "reject_reason": "",
    "reviewed": false,
    "route": "",
    "self_approved": false,
    "source": "portal",
    "status": "paid",
    "status_label": "ausgezahlt",
    "submitted_at": "2026-11-29T09:46:13.171509Z",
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
    "id": 193,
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
    "id": 308,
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
    "bank_account": 193,
    "bank_orders": [
     {
      "at": "2026-12-09T09:46:26.945516+00:00",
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
    "bank_submitted_at": "2026-12-09T09:46:26.945516Z",
    "bank_submitted_by_name": "",
    "cancelled": false,
    "created_at": "2026-12-09T09:46:26.902642Z",
    "execution_date": "2026-12-11",
    "exported": false,
    "id": 3,
    "items": [
     {
      "amount": "80.00",
      "claim": 307,
      "holder": "Erika Muster",
      "iban": "DE02 …2051",
      "name": "Erdachtberg, Mia",
      "number": "A2026-0003",
      "paid": false
     }
    ],
    "reference": "204c61fc-e399-4753-a545-691253ed8336",
    "total": "80.00"
   }
  ]
 }
]
