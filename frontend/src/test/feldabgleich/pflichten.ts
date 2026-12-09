// Erzeugt von scripts/feldabgleich.mjs aus backend/config/feldabgleich, nicht von Hand ändern.
// Echte Antworten des Servers (Demoverein, erfundene Daten). Meldet die Typprüfung
// hier einen Fehler, passen Server und Typ nicht zusammen: den Typ in
// src/api/obligations.ts anpassen (oder den Server).
import type { ObligationList } from '../../api/obligations.ts'

export const liste: (ObligationList)[] = [
 {
  "can_edit": true,
  "items": [
   {
    "active": true,
    "days_after": 14,
    "due_date": "2027-03-02",
    "history": [],
    "id": 6,
    "interval_months": 24,
    "key": "",
    "note": "Wartungsfirma beauftragen",
    "remind_days": 30,
    "role": 12618,
    "role_name": "Vorstand",
    "status": "planned",
    "title": "Feuerlöscher prüfen lassen",
    "trigger": "date",
    "version": 1
   },
   {
    "active": true,
    "days_after": 14,
    "due_date": "2030-07-31",
    "history": [
     {
      "done_by": "Vera Vorstand",
      "done_on": "2026-12-02",
      "due_date": "2027-07-31",
      "id": 3,
      "note": "Bescheid liegt vor"
     }
    ],
    "id": 5,
    "interval_months": 36,
    "key": "tax_exemption",
    "note": "Gemeinnützige Vereine geben in der Regel alle drei Jahre eine Steuererklärung ab (mit Anlage Gem). Das Finanzamt prüft dabei die Gemeinnützigkeit und erteilt einen neuen Freistellungsbescheid. Zuwendungsbestätigungen darf der Verein nur ausstellen, solange der Bescheid nicht älter als fünf Jahre ist (§ 63 Abs. 5 AO). Die genaue Frist steht im Schreiben des Finanzamts.",
    "remind_days": 60,
    "role": null,
    "role_name": "",
    "status": "planned",
    "title": "Steuererklärung und Freistellungsbescheid",
    "trigger": "date",
    "version": 2
   }
  ],
  "registered": true,
  "roles": [
   {
    "id": 12618,
    "name": "Vorstand"
   },
   {
    "id": 12619,
    "name": "Kassierer"
   },
   {
    "id": 12620,
    "name": "Schriftführer"
   },
   {
    "id": 12621,
    "name": "Präsident"
   },
   {
    "id": 12622,
    "name": "Vizepräsident"
   },
   {
    "id": 12623,
    "name": "Oberst"
   },
   {
    "id": 12624,
    "name": "Geschäftsführer"
   },
   {
    "id": 12625,
    "name": "Schatzmeister"
   }
  ],
  "suggestions": [
   {
    "due_date": "2027-01-01",
    "interval_months": 12,
    "key": "cash_audit",
    "note": "Die Kassenprüfer prüfen Kasse, Konten und Belege des abgelaufenen Jahres und berichten der Mitgliederversammlung; danach folgt die Entlastung des Vorstands. Wer prüft und wann, regelt die Satzung.",
    "registered_only": false,
    "remind_days": 45,
    "title": "Kassenprüfung vor der Jahreshauptversammlung",
    "trigger": "date"
   },
   {
    "due_date": "2027-01-01",
    "interval_months": 12,
    "key": "transparency_register",
    "note": "Eingetragene Vereine stehen mit den Angaben aus dem Vereinsregister im Transparenzregister. Weichen die wirtschaftlich Berechtigten davon ab (zum Beispiel nach einer Vorstandswahl vor der Eintragung oder bei besonderen Stimmrechten), muss der Vorstand sie selbst melden (§ 20 GwG).",
    "registered_only": true,
    "remind_days": 30,
    "title": "Angaben im Transparenzregister prüfen",
    "trigger": "date"
   },
   {
    "due_date": null,
    "interval_months": null,
    "key": "register_board",
    "note": "Jede Änderung des Vorstands ist zum Vereinsregister anzumelden (§ 67 BGB), durch Vorstandsmitglieder in vertretungsberechtigter Zahl und öffentlich beglaubigt, meist über einen Notar (§ 77 BGB). Eine Abschrift des Wahlprotokolls gehört dazu. Nach jeder Wahl in ein Amt, das den Verein vertritt, legt HUBIplan dafür eine Aufgabe an.",
    "registered_only": true,
    "remind_days": 30,
    "title": "Vorstandsänderung beim Registergericht anmelden",
    "trigger": "election"
   },
   {
    "due_date": "2027-01-01",
    "interval_months": 12,
    "key": "insurance",
    "note": "Vereinshaftpflicht, Veranstaltungen, Unfallversicherung der Helfer, Gebäude und Inventar: Passen Deckung und Beiträge noch zu Mitgliederzahl und Vorhaben? Oft lohnt ein Blick auf die Sammelverträge des Verbands.",
    "registered_only": false,
    "remind_days": 30,
    "title": "Versicherungen prüfen",
    "trigger": "date"
   },
   {
    "due_date": "2027-01-31",
    "interval_months": 12,
    "key": "membership_report",
    "note": "Viele Verbände und Landessportbünde erheben einmal im Jahr die Mitgliederzahlen, oft zum 1. Januar. Davon hängen Beiträge und Zuschüsse ab.",
    "registered_only": false,
    "remind_days": 30,
    "title": "Bestandsmeldung an Verband oder Sportbund",
    "trigger": "date"
   },
   {
    "due_date": "2027-01-01",
    "interval_months": 12,
    "key": "data_protection",
    "note": "Verzeichnis der Verarbeitungstätigkeiten, Datenschutzhinweise, Einwilligungen für Fotos und die Zugriffsrechte im Vorstand einmal im Jahr durchsehen (Art. 30 DSGVO) und das Datenschutzkonzept unter Einstellungen › DSGVO neu freigeben.",
    "registered_only": false,
    "remind_days": 30,
    "title": "Datenschutz prüfen",
    "trigger": "date"
   }
  ]
 }
]
