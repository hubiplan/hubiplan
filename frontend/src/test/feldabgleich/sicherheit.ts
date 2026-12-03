// Erzeugt von scripts/feldabgleich.mjs aus backend/config/feldabgleich, nicht von Hand ändern.
// Echte Antworten des Servers (Demoverein, erfundene Daten). Meldet die Typprüfung
// hier einen Fehler, passen Server und Typ nicht zusammen: den Typ in
// src/api/security.ts anpassen (oder den Server).
import type { CspState, DecoyState } from '../../api/security.ts'

export const koeder: (DecoyState)[] = [
 {
  "decoys": [
   {
    "created": "2026-12-03",
    "email": "lockvogel@postfach.example",
    "id": 108753,
    "name": "Monika Hansen",
    "place": "54321 Musterdorf"
   }
  ],
  "domain": "verteiler.example",
  "hits": [
   {
    "count": 1,
    "decoy": "Monika Hansen",
    "detail": "GET /api/orgs/11523/members/108753/, vorstand@sv-musterstadt.test, Adresse 127.0.0.1",
    "id": 1,
    "kind": "lookup",
    "last_at": "2026-12-03T14:47:23.290355+00:00"
   }
  ],
  "limit": 5
 }
]

export const meldungen: (CspState)[] = [
 {
  "entries": [
   {
    "blocked": "https://bilder.example",
    "count": 1,
    "directive": "img-src",
    "first_day": "2026-12-03",
    "id": 2,
    "last_day": "2026-12-03",
    "page": "/termine",
    "script": false,
    "version": ""
   },
   {
    "blocked": "https://fremd.example",
    "count": 1,
    "directive": "script-src-elem",
    "first_day": "2026-12-03",
    "id": 1,
    "last_day": "2026-12-03",
    "page": "/finanzen",
    "script": true,
    "version": ""
   }
  ],
  "limit": 500,
  "total": 2
 }
]
