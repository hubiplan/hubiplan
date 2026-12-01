// Erzeugt von scripts/feldabgleich.mjs aus backend/config/feldabgleich, nicht von Hand ändern.
// Echte Antworten des Servers (Demoverein, erfundene Daten). Meldet die Typprüfung
// hier einen Fehler, passen Server und Typ nicht zusammen: den Typ in
// src/api/statutes.ts anpassen (oder den Server).
import type { StatuteData } from '../../api/statutes.ts'

export const satzung: (StatuteData)[] = [
 {
  "can_manage": true,
  "kind": "statute",
  "publication": {
   "info_url": "http://testserver/api/public/statutes/3eaO0Exw1eo69IItt9EOiXHV/info/",
   "is_public": true,
   "pdf_url": "http://testserver/api/public/statutes/3eaO0Exw1eo69IItt9EOiXHV/"
  },
  "versions": [
   {
    "id": 178,
    "is_current": true,
    "name": "Satzung-2022-02-18.pdf",
    "note": "Änderung § 5 (Korps und Züge)",
    "size": 2235,
    "uploaded_at": "2026-12-01T21:12:42.968952Z",
    "uploaded_by": "",
    "url": "/api/orgs/4767/statutes/178/",
    "valid_from": "2022-02-18"
   },
   {
    "id": 177,
    "is_current": false,
    "name": "Satzung-2001-03-09.pdf",
    "note": "Neufassung",
    "size": 2211,
    "uploaded_at": "2026-12-01T21:12:42.965449Z",
    "uploaded_by": "",
    "url": "/api/orgs/4767/statutes/177/",
    "valid_from": "2001-03-09"
   }
  ]
 }
]
