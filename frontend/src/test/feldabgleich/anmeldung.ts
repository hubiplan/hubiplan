// Erzeugt von scripts/feldabgleich.mjs aus backend/config/feldabgleich, nicht von Hand ändern.
// Echte Antworten des Servers (Demoverein, erfundene Daten). Meldet die Typprüfung
// hier einen Fehler, passen Server und Typ nicht zusammen: den Typ in
// src/api/auth.ts anpassen (oder den Server).
import type { AuthBody, PasskeyList } from '../../api/auth.ts'

export const passkeys: (PasskeyList)[] = [
 {
  "enabled": true,
  "host": "testserver",
  "passkeys": []
 }
]

export const sitzung: (AuthBody)[] = [
 {
  "data": {
   "methods": [],
   "user": {
    "display": "vorstand@sv-musterstadt.test",
    "email": "vorstand@sv-musterstadt.test",
    "has_usable_password": true,
    "id": 1960,
    "language": "de",
    "mfa_overdue": false,
    "mfa_required_by": "2126-11-08T08:48:18.530581+00:00",
    "must_change_password": false
   }
  },
  "meta": {
   "is_authenticated": true
  },
  "status": 200
 },
 {
  "data": {
   "methods": [],
   "user": {
    "display": "major.jaeger@sv-musterstadt.test",
    "email": "major.jaeger@sv-musterstadt.test",
    "has_usable_password": true,
    "id": 1963,
    "language": "de",
    "must_change_password": false
   }
  },
  "meta": {
   "is_authenticated": true
  },
  "status": 200
 }
]
