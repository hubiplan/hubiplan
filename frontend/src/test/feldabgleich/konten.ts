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
   "id": 1085,
   "invitation_expired": false,
   "last_login": null,
   "member_area": false,
   "membership": 47085,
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
   "id": 1088,
   "invitation_expired": false,
   "last_login": null,
   "member_area": true,
   "membership": 46961,
   "mfa_missing": false,
   "name": "Malte Schablonenkamp",
   "rights": false,
   "roles": []
  },
  {
   "awaiting_password": false,
   "email": "major.jaeger@sv-musterstadt.test",
   "has_mfa": false,
   "id": 1087,
   "invitation_expired": false,
   "last_login": "2026-12-02T07:36:14.773375Z",
   "member_area": true,
   "membership": 46895,
   "mfa_missing": false,
   "name": "Mia Erdachtberg",
   "rights": false,
   "roles": []
  },
  {
   "awaiting_password": false,
   "email": "schriftfuehrer@sv-musterstadt.test",
   "has_mfa": false,
   "id": 1086,
   "invitation_expired": false,
   "last_login": null,
   "member_area": false,
   "membership": 47086,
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
   "id": 1084,
   "invitation_expired": false,
   "last_login": "2026-12-02T07:36:14.762614Z",
   "member_area": false,
   "membership": 47084,
   "mfa_missing": true,
   "name": "Vera Vorstand",
   "rights": true,
   "roles": [
    "Vorstand"
   ]
  }
 ]
]
