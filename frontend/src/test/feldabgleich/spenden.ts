// Erzeugt von scripts/feldabgleich.mjs aus backend/config/feldabgleich, nicht von Hand ändern.
// Echte Antworten des Servers (Demoverein, erfundene Daten). Meldet die Typprüfung
// hier einen Fehler, passen Server und Typ nicht zusammen: den Typ in
// src/api/donations.ts anpassen (oder den Server).
import type { Donation, DonationCheckData, DonationSettings, DonationStatement, Earmark, Page, SimplifiedText, YearEndPreview, Years } from '../../api/donations.ts'

export const bescheinigungen: (Page<DonationStatement>)[] = [
 {
  "count": 1,
  "next": null,
  "previous": null,
  "results": [
   {
    "cancel_reason": "",
    "cancelled_at": null,
    "donor_address": "Musterweg 1\n12345 Musterstadt",
    "donor_name": "Max Muster",
    "goods": false,
    "id": 4,
    "issued_by_name": "Vera Vorstand",
    "issued_on": "2026-12-02",
    "items": [
     {
      "amount": "100.00",
      "date": "2026-12-01",
      "goods_description": "",
      "goods_documents": false,
      "goods_origin": "",
      "id": 9,
      "kind": "money",
      "waiver": false
     }
    ],
    "kind": "single",
    "kind_label": "Einzelbestätigung",
    "membership": null,
    "number": "ZB-2026-0001",
    "period_from": "2026-12-01",
    "period_to": "2026-12-01",
    "signer_name": "Vera Vorstand",
    "total": "100.00",
    "year": 2026
   }
  ]
 }
]

export const bescheinigungsjahre: (Years)[] = [
 [
  2026
 ]
]

export const einstellungen: (DonationSettings)[] = [
 {
  "assessment_period": "2022 bis 2024",
  "enabled": true,
  "fees_allowed": false,
  "notice": "exemption",
  "notice_date": "2025-10-28",
  "notice_label": "Freistellungsbescheid bzw. Anlage zum Körperschaftsteuerbescheid",
  "place": "Musterstadt",
  "problems": [],
  "purposes": "des traditionellen Brauchtums einschließlich des Schützenwesens",
  "tax_number": "122/5701/0000",
  "tax_office": "Musterstadt",
  "valid_until": "2030-10-28"
 }
]

export const jahre: (Years)[] = [
 [
  2026
 ]
]

export const jahresende: (YearEndPreview)[] = [
 {
  "donors": [
   {
    "count": 1,
    "donor_name": "Erika Beispiel",
    "ids": [
     10
    ],
    "incomplete": "",
    "total": "100.00"
   }
  ],
  "problems": [],
  "year": 2026
 }
]

export const liste: (Page<Donation>)[] = [
 {
  "count": 2,
  "next": null,
  "previous": null,
  "results": [
   {
    "allowance": "",
    "amount": "100.00",
    "booking": null,
    "booking_number": null,
    "created_at": "2026-12-02T09:57:45.159234+01:00",
    "date": "2026-12-01",
    "donor_address": "Musterweg 1\n12345 Musterstadt",
    "donor_name": "Erika Beispiel",
    "earmark": 10,
    "earmark_name": "Jugendarbeit",
    "goods_description": "",
    "goods_documents": false,
    "goods_origin": "",
    "id": 10,
    "kind": "money",
    "kind_label": "Geldzuwendung",
    "membership": 88111,
    "note": "",
    "statement": null,
    "statement_number": null,
    "version": 1,
    "waiver": false
   },
   {
    "allowance": "",
    "amount": "100.00",
    "booking": null,
    "booking_number": null,
    "created_at": "2026-12-02T09:57:45.102108+01:00",
    "date": "2026-12-01",
    "donor_address": "Musterweg 1\n12345 Musterstadt",
    "donor_name": "Max Muster",
    "earmark": null,
    "earmark_name": null,
    "goods_description": "",
    "goods_documents": false,
    "goods_origin": "",
    "id": 9,
    "kind": "money",
    "kind_label": "Geldzuwendung",
    "membership": null,
    "note": "",
    "statement": 4,
    "statement_number": "ZB-2026-0001",
    "version": 1,
    "waiver": false
   }
  ]
 }
]

export const pruefungen: (DonationCheckData)[] = [
 {
  "booking_mismatch": 0,
  "fees_skipped": 0,
  "goods_open": 0,
  "goods_without_documents": 0,
  "open": 1,
  "without_address": 0
 }
]

export const vereinfacht: (SimplifiedText)[] = [
 {
  "text": "Vereinfachter Zuwendungsnachweis für Zuwendungen bis 300 €\n\nFür Zuwendungen bis 300 € genügt als Nachweis für das Finanzamt der Kontoauszug oder die Buchungsbestätigung der Bank zusammen mit diesem Beleg (§ 50 Abs. 4 Satz 1 Nr. 2 EStDV).\n\nZuwendungsempfänger: Schützenverein Musterstadt 1823 e.V.\n\nWir sind wegen Förderung des traditionellen Brauchtums einschließlich des Schützenwesens nach dem Freistellungsbescheid bzw. nach der Anlage zum Körperschaftsteuerbescheid des Finanzamtes Musterstadt, StNr. 122/5701/0000, vom 28.10.2025 für den letzten Veranlagungszeitraum 2022 bis 2024 nach § 5 Abs. 1 Nr. 9 des Körperschaftsteuergesetzes von der Körperschaftsteuer und nach § 3 Nr. 6 des Gewerbesteuergesetzes von der Gewerbesteuer befreit.\n\nDie Zuwendung wird ausschließlich für die genannten steuerbegünstigten Zwecke verwendet.\n\nDer Beleg gilt für Spenden. Mitgliedsbeiträge sind nicht als Zuwendung abziehbar.\n\nKonto für Zuwendungen: Girokonto, IBAN DE14 1234 5678 0000 0047 11; Sparkonto Rücklage, IBAN DE84 1234 5678 0000 0047 12\n\nBitte diesen Beleg zusammen mit dem Kontoauszug aufbewahren."
 }
]

export const zwecke: (Earmark[])[] = [
 [
  {
   "first_donation": "2026-12-01",
   "id": 10,
   "is_active": true,
   "last_donation": "2026-12-01",
   "name": "Jugendarbeit",
   "note": "",
   "overdue": false,
   "received": "100.00",
   "rest": "-20.00",
   "used": "120.00"
  }
 ]
]
