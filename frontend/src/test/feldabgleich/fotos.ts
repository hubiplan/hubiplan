// Erzeugt von scripts/feldabgleich.mjs aus backend/config/feldabgleich, nicht von Hand ändern.
// Echte Antworten des Servers (Demoverein, erfundene Daten). Meldet die Typprüfung
// hier einen Fehler, passen Server und Typ nicht zusammen: den Typ in
// src/api/photos.ts anpassen (oder den Server).
import type { UploadLink } from '../../api/photos.ts'

export const links: (UploadLink[])[] = [
 [
  {
   "created_at": "2026-12-02T07:48:03.565124Z",
   "expires_at": "2026-12-16T07:48:03.564899Z",
   "id": 1,
   "sent_to": "",
   "state": "open",
   "used_at": null
  }
 ]
]
