// Erzeugt von scripts/feldabgleich.mjs aus backend/config/feldabgleich, nicht von Hand ändern.
// Echte Antworten des Servers (Demoverein, erfundene Daten). Meldet die Typprüfung
// hier einen Fehler, passen Server und Typ nicht zusammen: den Typ in
// src/api/datatransfer.ts anpassen (oder den Server).
import type { TransferJob } from '../../api/datatransfer.ts'

export const exporte: (TransferJob[])[] = [
 [
  {
   "created_at": "2026-12-02T07:47:48.863753Z",
   "created_by": "vorstand@sv-musterstadt.test",
   "decisions": {},
   "department": null,
   "direction": "export",
   "error": "",
   "expires_at": "2026-12-09T07:47:48.863580Z",
   "file_name": "",
   "finished_at": null,
   "has_file": false,
   "id": 1,
   "kind": "organization",
   "options": {},
   "preview": {},
   "result_organization": null,
   "size": 0,
   "status": "pending",
   "status_label": "wartet",
   "subject": null,
   "summary": {},
   "with_files": false
  }
 ]
]

export const importe: (TransferJob[])[] = [
 []
]
