// Erzeugt von scripts/feldabgleich.mjs aus backend/config/feldabgleich, nicht von Hand ändern.
// Echte Antworten des Servers (Demoverein, erfundene Daten). Meldet die Typprüfung
// hier einen Fehler, passen Server und Typ nicht zusammen: den Typ in
// src/api/accounts.ts anpassen (oder den Server).
import type { Account } from '../../api/accounts.ts'

export const liste: (Account[])[] = [
 [
  {
   "awaiting_password": false,
   "email": "kasse@sv-musterstadt.test",
   "has_mfa": false,
   "id": 1996,
   "invitation_expired": false,
   "last_login": null,
   "member_area": false,
   "membership": 7231,
   "mfa_missing": true,
   "name": "Karl Kassenprüfer",
   "rights": true,
   "roles": [
    "Kassierer"
   ]
  },
  {
   "awaiting_password": false,
   "email": "mitglied@sv-musterstadt.test",
   "has_mfa": false,
   "id": 1999,
   "invitation_expired": false,
   "last_login": null,
   "member_area": true,
   "membership": 7107,
   "mfa_missing": false,
   "name": "Malte Schablonenkamp",
   "rights": false,
   "roles": []
  },
  {
   "awaiting_password": false,
   "email": "major.jaeger@sv-musterstadt.test",
   "has_mfa": false,
   "id": 1998,
   "invitation_expired": false,
   "last_login": "2026-12-22T14:02:48.045588Z",
   "member_area": true,
   "membership": 7041,
   "mfa_missing": false,
   "name": "Mia Erdachtberg",
   "rights": false,
   "roles": []
  },
  {
   "awaiting_password": false,
   "email": "geschaeftsstelle@sv-musterstadt.test",
   "has_mfa": false,
   "id": 2000,
   "invitation_expired": false,
   "last_login": null,
   "member_area": false,
   "membership": null,
   "mfa_missing": true,
   "name": "Petra Beispiel",
   "rights": true,
   "roles": [
    "Geschäftsstelle"
   ]
  },
  {
   "awaiting_password": false,
   "email": "schriftfuehrer@sv-musterstadt.test",
   "has_mfa": false,
   "id": 1997,
   "invitation_expired": false,
   "last_login": null,
   "member_area": false,
   "membership": 7232,
   "mfa_missing": true,
   "name": "Sonja Schreiber",
   "rights": true,
   "roles": [
    "Schriftführer"
   ]
  },
  {
   "awaiting_password": false,
   "email": "vorstand@sv-musterstadt.test",
   "has_mfa": false,
   "id": 1995,
   "invitation_expired": false,
   "last_login": "2026-12-22T14:02:48.033410Z",
   "member_area": false,
   "membership": 7230,
   "mfa_missing": true,
   "name": "Vera Vorstand",
   "rights": true,
   "roles": [
    "Vorstand"
   ]
  }
 ]
]
