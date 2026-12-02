// Erzeugt von scripts/feldabgleich.mjs aus backend/config/feldabgleich, nicht von Hand ändern.
// Echte Antworten des Servers (Demoverein, erfundene Daten). Meldet die Typprüfung
// hier einen Fehler, passen Server und Typ nicht zusammen: den Typ in
// src/api/account.ts anpassen (oder den Server).
import type { AccountData } from '../../api/account.ts'

export const konto: (AccountData)[] = [
 {
  "delete_blockers": [
   "Schützenverein Musterstadt 1823 e.V."
  ],
  "email": "vorstand@sv-musterstadt.test",
  "first_name": "Vera",
  "has_password": true,
  "last_name": "Vorstand",
  "pending_email": null
 },
 {
  "delete_blockers": [],
  "email": "major.jaeger@sv-musterstadt.test",
  "first_name": "Mia",
  "has_password": true,
  "last_name": "Erdachtberg",
  "pending_email": null
 }
]
