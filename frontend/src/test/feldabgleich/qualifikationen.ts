// Erzeugt von scripts/feldabgleich.mjs aus backend/config/feldabgleich, nicht von Hand ändern.
// Echte Antworten des Servers (Demoverein, erfundene Daten). Meldet die Typprüfung
// hier einen Fehler, passen Server und Typ nicht zusammen: den Typ in
// src/api/qualifications.ts anpassen (oder den Server).
import type { Qualification, QualificationRow, QualificationType } from '../../api/qualifications.ts'

export const arten: (QualificationType[])[] = [
 [
  {
   "description": "",
   "id": 4,
   "in_use": true,
   "inspection_only": false,
   "is_archived": false,
   "name": "Erste Hilfe",
   "remind_days": 60,
   "sort_order": 1,
   "validity_months": null,
   "version": 1
  }
 ]
]

export const liste: (QualificationRow[])[] = [
 [
  {
   "acquired_on": "2026-10-03",
   "first_name": "Mia",
   "id": 3,
   "inspection_only": false,
   "kind": 4,
   "kind_name": "Erste Hilfe",
   "last_name": "Erdachtberg",
   "member": 52445,
   "status": "valid",
   "valid_until": null
  }
 ]
]

export const mitglied: (Qualification[])[] = [
 [
  {
   "acquired_on": "2026-10-03",
   "current": true,
   "id": 3,
   "inspection_only": false,
   "kind": 4,
   "kind_name": "Erste Hilfe",
   "note": "",
   "status": "valid",
   "valid_until": null,
   "version": 1
  }
 ]
]
