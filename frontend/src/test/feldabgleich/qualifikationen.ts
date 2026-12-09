// Erzeugt von scripts/feldabgleich.mjs aus backend/config/feldabgleich, nicht von Hand ändern.
// Echte Antworten des Servers (Demoverein, erfundene Daten). Meldet die Typprüfung
// hier einen Fehler, passen Server und Typ nicht zusammen: den Typ in
// src/api/qualifications.ts anpassen (oder den Server).
import type { Qualification, QualificationRow, QualificationType } from '../../api/qualifications.ts'

export const arten: (QualificationType[])[] = [
 [
  {
   "description": "Grundkurs Erste Hilfe (9 Unterrichtseinheiten)",
   "id": 293,
   "in_use": true,
   "inspection_only": false,
   "is_archived": false,
   "name": "Ersthelfer",
   "remind_days": 60,
   "sort_order": 1,
   "validity_months": 24,
   "version": 1
  },
  {
   "description": "Verantwortliche Aufsichtsperson nach WaffG",
   "id": 292,
   "in_use": true,
   "inspection_only": false,
   "is_archived": false,
   "name": "Standaufsicht",
   "remind_days": 60,
   "sort_order": 1,
   "validity_months": 60,
   "version": 1
  },
  {
   "description": "Lizenz für die Jugendarbeit im Schützenverband",
   "id": 294,
   "in_use": true,
   "inspection_only": false,
   "is_archived": false,
   "name": "Jugendbasislizenz",
   "remind_days": 60,
   "sort_order": 2,
   "validity_months": 36,
   "version": 1
  },
  {
   "description": "Einsicht für die Jugendarbeit",
   "id": 295,
   "in_use": true,
   "inspection_only": true,
   "is_archived": false,
   "name": "Erweitertes Führungszeugnis",
   "remind_days": 60,
   "sort_order": 3,
   "validity_months": 60,
   "version": 1
  },
  {
   "description": "",
   "id": 296,
   "in_use": false,
   "inspection_only": false,
   "is_archived": false,
   "name": "Spielerpass",
   "remind_days": 60,
   "sort_order": 4,
   "validity_months": null,
   "version": 1
  },
  {
   "description": "",
   "id": 297,
   "in_use": true,
   "inspection_only": false,
   "is_archived": false,
   "name": "Erste Hilfe",
   "remind_days": 60,
   "sort_order": 5,
   "validity_months": null,
   "version": 1
  },
  {
   "description": "",
   "id": 298,
   "in_use": false,
   "inspection_only": false,
   "is_archived": false,
   "name": "Jugendleiter",
   "remind_days": 60,
   "sort_order": 6,
   "validity_months": 24,
   "version": 1
  }
 ]
]

export const liste: (QualificationRow[])[] = [
 [
  {
   "acquired_on": "2022-03-15",
   "first_name": "Mia",
   "id": 734,
   "inspection_only": false,
   "kind": 293,
   "kind_name": "Ersthelfer",
   "last_name": "Erdachtberg",
   "member": 13638,
   "status": "expired",
   "valid_until": "2024-03-04"
  },
  {
   "acquired_on": "2021-09-26",
   "first_name": "Nils",
   "id": 735,
   "inspection_only": false,
   "kind": 294,
   "kind_name": "Jugendbasislizenz",
   "last_name": "Probst-Erfunden",
   "member": 13639,
   "status": "expired",
   "valid_until": "2024-09-10"
  },
  {
   "acquired_on": "2024-01-24",
   "first_name": "Britta",
   "id": 730,
   "inspection_only": false,
   "kind": 293,
   "kind_name": "Ersthelfer",
   "last_name": "Musterfeld",
   "member": 13634,
   "status": "expired",
   "valid_until": "2026-01-13"
  },
  {
   "acquired_on": "2021-04-09",
   "first_name": "Nils",
   "id": 736,
   "inspection_only": true,
   "kind": 295,
   "kind_name": "Erweitertes Führungszeugnis",
   "last_name": "Modellhaus",
   "member": 13640,
   "status": "expired",
   "valid_until": "2026-03-14"
  },
  {
   "acquired_on": "2023-08-07",
   "first_name": "Felix",
   "id": 731,
   "inspection_only": false,
   "kind": 294,
   "kind_name": "Jugendbasislizenz",
   "last_name": "Skizzenbach",
   "member": 13635,
   "status": "expired",
   "valid_until": "2026-07-22"
  },
  {
   "acquired_on": "2022-09-01",
   "first_name": "Timo",
   "id": 733,
   "inspection_only": false,
   "kind": 292,
   "kind_name": "Standaufsicht",
   "last_name": "Probst-Erfunden",
   "member": 13637,
   "status": "valid",
   "valid_until": "2027-08-06"
  },
  {
   "acquired_on": "2025-12-04",
   "first_name": "Nora",
   "id": 726,
   "inspection_only": false,
   "kind": 293,
   "kind_name": "Ersthelfer",
   "last_name": "Beispielhoff",
   "member": 13630,
   "status": "valid",
   "valid_until": "2027-11-24"
  },
  {
   "acquired_on": "2023-02-18",
   "first_name": "Walter",
   "id": 732,
   "inspection_only": true,
   "kind": 295,
   "kind_name": "Erweitertes Führungszeugnis",
   "last_name": "Annahmer",
   "member": 13636,
   "status": "valid",
   "valid_until": "2028-01-23"
  },
  {
   "acquired_on": "2025-06-17",
   "first_name": "Mia",
   "id": 727,
   "inspection_only": false,
   "kind": 294,
   "kind_name": "Jugendbasislizenz",
   "last_name": "Fiktiwski",
   "member": 13631,
   "status": "valid",
   "valid_until": "2028-06-01"
  },
  {
   "acquired_on": "2024-07-12",
   "first_name": "Viktor",
   "id": 729,
   "inspection_only": false,
   "kind": 292,
   "kind_name": "Standaufsicht",
   "last_name": "Simulanski",
   "member": 13633,
   "status": "valid",
   "valid_until": "2029-06-16"
  },
  {
   "acquired_on": "2024-12-29",
   "first_name": "Nils",
   "id": 728,
   "inspection_only": true,
   "kind": 295,
   "kind_name": "Erweitertes Führungszeugnis",
   "last_name": "Exemplarius",
   "member": 13632,
   "status": "valid",
   "valid_until": "2029-12-03"
  },
  {
   "acquired_on": "2026-05-23",
   "first_name": "Nils",
   "id": 725,
   "inspection_only": false,
   "kind": 292,
   "kind_name": "Standaufsicht",
   "last_name": "Musterkötter",
   "member": 13629,
   "status": "valid",
   "valid_until": "2031-04-27"
  },
  {
   "acquired_on": "2026-10-10",
   "first_name": "Mia",
   "id": 737,
   "inspection_only": false,
   "kind": 297,
   "kind_name": "Erste Hilfe",
   "last_name": "Erdachtberg",
   "member": 13638,
   "status": "valid",
   "valid_until": null
  }
 ]
]

export const mitglied: (Qualification[])[] = [
 [
  {
   "acquired_on": "2026-10-10",
   "current": true,
   "id": 737,
   "inspection_only": false,
   "kind": 297,
   "kind_name": "Erste Hilfe",
   "note": "",
   "status": "valid",
   "valid_until": null,
   "version": 1
  },
  {
   "acquired_on": "2022-03-15",
   "current": true,
   "id": 734,
   "inspection_only": false,
   "kind": 293,
   "kind_name": "Ersthelfer",
   "note": "",
   "status": "expired",
   "valid_until": "2024-03-04",
   "version": 1
  }
 ]
]
