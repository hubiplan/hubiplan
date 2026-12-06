// Erzeugt von scripts/feldabgleich.mjs aus backend/config/feldabgleich, nicht von Hand ändern.
// Echte Antworten des Servers (Demoverein, erfundene Daten). Meldet die Typprüfung
// hier einen Fehler, passen Server und Typ nicht zusammen: den Typ in
// src/api/training.ts anpassen (oder den Server).
import type { MemberLog, SessionDetail, SessionList, ShootingOverview, TrainingOptions, TrainingReport } from '../../api/training.ts'

export const auswahl: (TrainingOptions)[] = [
 {
  "can_edit": true,
  "disciplines": [
   {
    "caliber": "4,5 mm",
    "name": "Luftgewehr",
    "permit_required": false,
    "weapon_class": "long"
   },
   {
    "caliber": "4,5 mm",
    "name": "Luftpistole",
    "permit_required": false,
    "weapon_class": "short"
   },
   {
    "caliber": ".22 lfB",
    "name": "KK-Gewehr",
    "permit_required": true,
    "weapon_class": "long"
   },
   {
    "caliber": ".22 lfB",
    "name": "KK-Pistole",
    "permit_required": true,
    "weapon_class": "short"
   },
   {
    "caliber": ".22 lfB",
    "name": "Sportpistole",
    "permit_required": true,
    "weapon_class": "short"
   },
   {
    "caliber": ".32 S&W long",
    "name": "Zentralfeuerpistole",
    "permit_required": true,
    "weapon_class": "short"
   },
   {
    "caliber": "9 mm Luger",
    "name": "Großkaliber-Pistole",
    "permit_required": true,
    "weapon_class": "short"
   },
   {
    "caliber": ".357 Mag.",
    "name": "Großkaliber-Revolver",
    "permit_required": true,
    "weapon_class": "short"
   },
   {
    "caliber": ".308 Win.",
    "name": "Großkaliber-Gewehr",
    "permit_required": true,
    "weapon_class": "long"
   },
   {
    "caliber": "8x57 IS",
    "name": "Ordonnanzgewehr",
    "permit_required": true,
    "weapon_class": "long"
   },
   {
    "caliber": ".44 Mag.",
    "name": "Unterhebelrepetierer",
    "permit_required": true,
    "weapon_class": "long"
   },
   {
    "caliber": "12/70",
    "name": "Flinte (Trap/Skeet)",
    "permit_required": true,
    "weapon_class": "long"
   },
   {
    "caliber": "",
    "name": "Vorderlader",
    "permit_required": true,
    "weapon_class": "long"
   },
   {
    "caliber": "4,5 mm",
    "name": "Luftgewehr 10 m",
    "permit_required": false,
    "weapon_class": "long"
   },
   {
    "caliber": ".22 lr",
    "name": "KK-Gewehr 50 m",
    "permit_required": true,
    "weapon_class": "long"
   }
  ],
  "events": [
   {
    "date": "2026-12-07",
    "ends_at": "21:00",
    "event": 3340,
    "location": "Schießstand am Schützenhaus",
    "starts_at": "19:00",
    "title": "Vergleichsschießen"
   }
  ],
  "kinds": [
   {
    "label": "Übungsabend",
    "value": "practice"
   },
   {
    "label": "Training",
    "value": "training"
   },
   {
    "label": "Wettkampf",
    "value": "competition"
   },
   {
    "label": "Sonstiges",
    "value": "other"
   }
  ],
  "shooting_enabled": true
 }
]

export const bericht: (TrainingReport)[] = [
 {
  "end": "2027-06-20",
  "members": [
   {
    "count": 8,
    "membership": 42234,
    "name": "Nils Modellhaus",
    "share": 73
   },
   {
    "count": 7,
    "membership": 42235,
    "name": "Ludwig Beispielhoff",
    "share": 64
   },
   {
    "count": 7,
    "membership": 42232,
    "name": "Mia Erdachtberg",
    "share": 64
   },
   {
    "count": 7,
    "membership": 42226,
    "name": "Nils Exemplarius",
    "share": 64
   },
   {
    "count": 7,
    "membership": 42227,
    "name": "Viktor Simulanski",
    "share": 64
   },
   {
    "count": 6,
    "membership": 42233,
    "name": "Nils Probst-Erfunden",
    "share": 55
   },
   {
    "count": 6,
    "membership": 42224,
    "name": "Nora Beispielhoff",
    "share": 55
   },
   {
    "count": 6,
    "membership": 42236,
    "name": "Robert Exemplarius",
    "share": 55
   },
   {
    "count": 5,
    "membership": 42229,
    "name": "Felix Skizzenbach",
    "share": 45
   },
   {
    "count": 5,
    "membership": 42231,
    "name": "Timo Probst-Erfunden",
    "share": 45
   },
   {
    "count": 4,
    "membership": 42228,
    "name": "Britta Musterfeld",
    "share": 36
   },
   {
    "count": 4,
    "membership": 42225,
    "name": "Mia Fiktiwski",
    "share": 36
   },
   {
    "count": 4,
    "membership": 42223,
    "name": "Nils Musterkötter",
    "share": 36
   },
   {
    "count": 4,
    "membership": 42230,
    "name": "Walter Annahmer",
    "share": 36
   }
  ],
  "sessions": [
   {
    "caliber": "4,5 mm",
    "cancelled": false,
    "checkin_open": false,
    "count": 6,
    "date": "2026-10-01",
    "department": null,
    "department_name": "",
    "discipline": "Luftgewehr 10 m",
    "ends_at": "21:00",
    "event": null,
    "group": null,
    "group_name": "",
    "hours": 2,
    "id": 1371,
    "kind": "training",
    "kind_label": "Training",
    "leader": "Vera Vorstand",
    "leaders": [],
    "location": "Luftgewehrstand",
    "note": "",
    "permit_required": false,
    "shooting": true,
    "starts_at": "19:00",
    "title": "Luftgewehr-Training",
    "version": 1,
    "weapon_class": "long"
   },
   {
    "caliber": ".22 lr",
    "cancelled": false,
    "checkin_open": false,
    "count": 11,
    "date": "2026-10-08",
    "department": null,
    "department_name": "",
    "discipline": "KK-Gewehr 50 m",
    "ends_at": "21:00",
    "event": null,
    "group": null,
    "group_name": "",
    "hours": 2,
    "id": 1372,
    "kind": "training",
    "kind_label": "Training",
    "leader": "Vera Vorstand",
    "leaders": [],
    "location": "Schießstand am Schützenhaus",
    "note": "",
    "permit_required": true,
    "shooting": true,
    "starts_at": "19:00",
    "title": "Kleinkaliber 50 m",
    "version": 1,
    "weapon_class": "long"
   },
   {
    "caliber": "4,5 mm",
    "cancelled": false,
    "checkin_open": false,
    "count": 8,
    "date": "2026-10-15",
    "department": null,
    "department_name": "",
    "discipline": "Luftgewehr 10 m",
    "ends_at": "21:00",
    "event": null,
    "group": null,
    "group_name": "",
    "hours": 2,
    "id": 1373,
    "kind": "training",
    "kind_label": "Training",
    "leader": "Vera Vorstand",
    "leaders": [],
    "location": "Luftgewehrstand",
    "note": "",
    "permit_required": false,
    "shooting": true,
    "starts_at": "19:00",
    "title": "Luftgewehr-Training",
    "version": 1,
    "weapon_class": "long"
   },
   {
    "caliber": ".22 lr",
    "cancelled": false,
    "checkin_open": false,
    "count": 10,
    "date": "2026-10-22",
    "department": null,
    "department_name": "",
    "discipline": "KK-Gewehr 50 m",
    "ends_at": "21:00",
    "event": null,
    "group": null,
    "group_name": "",
    "hours": 2,
    "id": 1374,
    "kind": "training",
    "kind_label": "Training",
    "leader": "Vera Vorstand",
    "leaders": [],
    "location": "Schießstand am Schützenhaus",
    "note": "",
    "permit_required": true,
    "shooting": true,
    "starts_at": "19:00",
    "title": "Kleinkaliber 50 m",
    "version": 1,
    "weapon_class": "long"
   },
   {
    "caliber": "4,5 mm",
    "cancelled": false,
    "checkin_open": false,
    "count": 6,
    "date": "2026-10-29",
    "department": null,
    "department_name": "",
    "discipline": "Luftgewehr 10 m",
    "ends_at": "21:00",
    "event": null,
    "group": null,
    "group_name": "",
    "hours": 2,
    "id": 1375,
    "kind": "training",
    "kind_label": "Training",
    "leader": "Vera Vorstand",
    "leaders": [],
    "location": "Luftgewehrstand",
    "note": "",
    "permit_required": false,
    "shooting": true,
    "starts_at": "19:00",
    "title": "Luftgewehr-Training",
    "version": 1,
    "weapon_class": "long"
   },
   {
    "caliber": ".22 lr",
    "cancelled": false,
    "checkin_open": false,
    "count": 10,
    "date": "2026-11-05",
    "department": null,
    "department_name": "",
    "discipline": "KK-Gewehr 50 m",
    "ends_at": "21:00",
    "event": null,
    "group": null,
    "group_name": "",
    "hours": 2,
    "id": 1376,
    "kind": "training",
    "kind_label": "Training",
    "leader": "Vera Vorstand",
    "leaders": [],
    "location": "Schießstand am Schützenhaus",
    "note": "",
    "permit_required": true,
    "shooting": true,
    "starts_at": "19:00",
    "title": "Kleinkaliber 50 m",
    "version": 1,
    "weapon_class": "long"
   },
   {
    "caliber": "4,5 mm",
    "cancelled": false,
    "checkin_open": false,
    "count": 10,
    "date": "2026-11-12",
    "department": null,
    "department_name": "",
    "discipline": "Luftgewehr 10 m",
    "ends_at": "21:00",
    "event": null,
    "group": null,
    "group_name": "",
    "hours": 2,
    "id": 1377,
    "kind": "training",
    "kind_label": "Training",
    "leader": "Vera Vorstand",
    "leaders": [],
    "location": "Luftgewehrstand",
    "note": "",
    "permit_required": false,
    "shooting": true,
    "starts_at": "19:00",
    "title": "Luftgewehr-Training",
    "version": 1,
    "weapon_class": "long"
   },
   {
    "caliber": ".22 lr",
    "cancelled": false,
    "checkin_open": false,
    "count": 8,
    "date": "2026-11-19",
    "department": null,
    "department_name": "",
    "discipline": "KK-Gewehr 50 m",
    "ends_at": "21:00",
    "event": null,
    "group": null,
    "group_name": "",
    "hours": 2,
    "id": 1378,
    "kind": "training",
    "kind_label": "Training",
    "leader": "Vera Vorstand",
    "leaders": [],
    "location": "Schießstand am Schützenhaus",
    "note": "",
    "permit_required": true,
    "shooting": true,
    "starts_at": "19:00",
    "title": "Kleinkaliber 50 m",
    "version": 1,
    "weapon_class": "long"
   },
   {
    "caliber": "4,5 mm",
    "cancelled": false,
    "checkin_open": false,
    "count": 11,
    "date": "2026-11-26",
    "department": null,
    "department_name": "",
    "discipline": "Luftgewehr 10 m",
    "ends_at": "21:00",
    "event": null,
    "group": null,
    "group_name": "",
    "hours": 2,
    "id": 1379,
    "kind": "training",
    "kind_label": "Training",
    "leader": "Vera Vorstand",
    "leaders": [],
    "location": "Luftgewehrstand",
    "note": "",
    "permit_required": false,
    "shooting": true,
    "starts_at": "19:00",
    "title": "Luftgewehr-Training",
    "version": 1,
    "weapon_class": "long"
   },
   {
    "caliber": ".22 lr",
    "cancelled": false,
    "checkin_open": false,
    "count": 0,
    "date": "2026-12-03",
    "department": null,
    "department_name": "",
    "discipline": "KK-Gewehr 50 m",
    "ends_at": "21:00",
    "event": null,
    "group": null,
    "group_name": "",
    "hours": 2,
    "id": 1380,
    "kind": "training",
    "kind_label": "Training",
    "leader": "Vera Vorstand",
    "leaders": [],
    "location": "Schießstand am Schützenhaus",
    "note": "",
    "permit_required": true,
    "shooting": true,
    "starts_at": "19:00",
    "title": "Kleinkaliber 50 m",
    "version": 1,
    "weapon_class": "long"
   },
   {
    "caliber": "",
    "cancelled": false,
    "checkin_open": false,
    "count": 0,
    "date": "2026-12-05",
    "department": null,
    "department_name": "",
    "discipline": "",
    "ends_at": "21:00",
    "event": 3339,
    "group": null,
    "group_name": "",
    "hours": 2,
    "id": 1381,
    "kind": "practice",
    "kind_label": "Übungsabend",
    "leader": "",
    "leaders": [],
    "location": "",
    "note": "",
    "permit_required": true,
    "shooting": false,
    "starts_at": "19:00",
    "title": "Übungsschießen",
    "version": 1,
    "weapon_class": ""
   }
  ],
  "start": "2026-05-16",
  "total_attendances": 80,
  "total_hours": 22,
  "total_sessions": 11
 }
]

export const einheit: (SessionDetail)[] = [
 {
  "attendance": [
   {
    "first_name": "Anke",
    "in_group": false,
    "last_name": "Annahmer",
    "membership": 42307,
    "name": "Anke Annahmer",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Carsten",
    "in_group": false,
    "last_name": "Annahmer",
    "membership": 42393,
    "name": "Carsten Annahmer",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Dennis",
    "in_group": false,
    "last_name": "Annahmer",
    "membership": 42262,
    "name": "Dennis Annahmer",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Emil",
    "in_group": false,
    "last_name": "Annahmer",
    "membership": 42212,
    "name": "Emil Annahmer",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Hannes",
    "in_group": false,
    "last_name": "Annahmer",
    "membership": 42297,
    "name": "Hannes Annahmer",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Jakob",
    "in_group": false,
    "last_name": "Annahmer",
    "membership": 42216,
    "name": "Jakob Annahmer",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Kurt",
    "in_group": false,
    "last_name": "Annahmer",
    "membership": 42316,
    "name": "Kurt Annahmer",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Nils",
    "in_group": false,
    "last_name": "Annahmer",
    "membership": 42271,
    "name": "Nils Annahmer",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Theresa",
    "in_group": false,
    "last_name": "Annahmer",
    "membership": 42219,
    "name": "Theresa Annahmer",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Ulrich",
    "in_group": false,
    "last_name": "Annahmer",
    "membership": 42245,
    "name": "Ulrich Annahmer",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Ulrich",
    "in_group": false,
    "last_name": "Annahmer",
    "membership": 42246,
    "name": "Ulrich Annahmer",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Viktor",
    "in_group": false,
    "last_name": "Annahmer",
    "membership": 42322,
    "name": "Viktor Annahmer",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Viktor",
    "in_group": false,
    "last_name": "Annahmer",
    "membership": 42388,
    "name": "Viktor Annahmer",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Viktor",
    "in_group": false,
    "last_name": "Annahmer",
    "membership": 42403,
    "name": "Viktor Annahmer",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Walter",
    "in_group": false,
    "last_name": "Annahmer",
    "membership": 42230,
    "name": "Walter Annahmer",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Bruno",
    "in_group": false,
    "last_name": "Ausdenk",
    "membership": 42265,
    "name": "Bruno Ausdenk",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Carsten",
    "in_group": false,
    "last_name": "Ausdenk",
    "membership": 42311,
    "name": "Carsten Ausdenk",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Felix",
    "in_group": false,
    "last_name": "Ausdenk",
    "membership": 42249,
    "name": "Felix Ausdenk",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Greta",
    "in_group": false,
    "last_name": "Ausdenk",
    "membership": 42221,
    "name": "Greta Ausdenk",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Luise",
    "in_group": false,
    "last_name": "Ausdenk",
    "membership": 42309,
    "name": "Luise Ausdenk",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Albert",
    "in_group": false,
    "last_name": "Ausgedachtler",
    "membership": 42222,
    "name": "Albert Ausgedachtler",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Bruno",
    "in_group": false,
    "last_name": "Ausgedachtler",
    "membership": 42351,
    "name": "Bruno Ausgedachtler",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Carsten",
    "in_group": false,
    "last_name": "Ausgedachtler",
    "membership": 42215,
    "name": "Carsten Ausgedachtler",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Carsten",
    "in_group": false,
    "last_name": "Ausgedachtler",
    "membership": 42264,
    "name": "Carsten Ausgedachtler",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Dennis",
    "in_group": false,
    "last_name": "Ausgedachtler",
    "membership": 42320,
    "name": "Dennis Ausgedachtler",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Hanna",
    "in_group": false,
    "last_name": "Ausgedachtler",
    "membership": 42384,
    "name": "Hanna Ausgedachtler",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Hannes",
    "in_group": false,
    "last_name": "Ausgedachtler",
    "membership": 42259,
    "name": "Hannes Ausgedachtler",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Hannes",
    "in_group": false,
    "last_name": "Ausgedachtler",
    "membership": 42374,
    "name": "Hannes Ausgedachtler",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Ida",
    "in_group": false,
    "last_name": "Ausgedachtler",
    "membership": 42204,
    "name": "Ida Ausgedachtler",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Klara",
    "in_group": false,
    "last_name": "Ausgedachtler",
    "membership": 42248,
    "name": "Klara Ausgedachtler",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Kurt",
    "in_group": false,
    "last_name": "Ausgedachtler",
    "membership": 42378,
    "name": "Kurt Ausgedachtler",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Paula",
    "in_group": false,
    "last_name": "Ausgedachtler",
    "membership": 42290,
    "name": "Paula Ausgedachtler",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Sven",
    "in_group": false,
    "last_name": "Ausgedachtler",
    "membership": 42406,
    "name": "Sven Ausgedachtler",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Walter",
    "in_group": false,
    "last_name": "Ausgedachtler",
    "membership": 42210,
    "name": "Walter Ausgedachtler",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Bruno",
    "in_group": false,
    "last_name": "Beispielhoff",
    "membership": 42401,
    "name": "Bruno Beispielhoff",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Dennis",
    "in_group": false,
    "last_name": "Beispielhoff",
    "membership": 42340,
    "name": "Dennis Beispielhoff",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Frieda",
    "in_group": false,
    "last_name": "Beispielhoff",
    "membership": 42287,
    "name": "Frieda Beispielhoff",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Hannes",
    "in_group": false,
    "last_name": "Beispielhoff",
    "membership": 42273,
    "name": "Hannes Beispielhoff",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Klara",
    "in_group": false,
    "last_name": "Beispielhoff",
    "membership": 42363,
    "name": "Klara Beispielhoff",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Klara",
    "in_group": false,
    "last_name": "Beispielhoff",
    "membership": 42392,
    "name": "Klara Beispielhoff",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Ludwig",
    "in_group": false,
    "last_name": "Beispielhoff",
    "membership": 42235,
    "name": "Ludwig Beispielhoff",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Nora",
    "in_group": false,
    "last_name": "Beispielhoff",
    "membership": 42224,
    "name": "Nora Beispielhoff",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Oskar",
    "in_group": false,
    "last_name": "Beispielhoff",
    "membership": 42305,
    "name": "Oskar Beispielhoff",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Paul",
    "in_group": false,
    "last_name": "Beispielhoff",
    "membership": 42238,
    "name": "Paul Beispielhoff",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Robert",
    "in_group": false,
    "last_name": "Beispielhoff",
    "membership": 42410,
    "name": "Robert Beispielhoff",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Sven",
    "in_group": false,
    "last_name": "Beispielhoff",
    "membership": 42404,
    "name": "Sven Beispielhoff",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Yannick",
    "in_group": false,
    "last_name": "Beispielhoff",
    "membership": 42292,
    "name": "Yannick Beispielhoff",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Anke",
    "in_group": false,
    "last_name": "Entwurfner",
    "membership": 42420,
    "name": "Anke Entwurfner",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Carsten",
    "in_group": false,
    "last_name": "Entwurfner",
    "membership": 42385,
    "name": "Carsten Entwurfner",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Jakob",
    "in_group": false,
    "last_name": "Entwurfner",
    "membership": 42263,
    "name": "Jakob Entwurfner",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Nils",
    "in_group": false,
    "last_name": "Entwurfner",
    "membership": 42315,
    "name": "Nils Entwurfner",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Oskar",
    "in_group": false,
    "last_name": "Entwurfner",
    "membership": 42207,
    "name": "Oskar Entwurfner",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Paul",
    "in_group": false,
    "last_name": "Entwurfner",
    "membership": 42335,
    "name": "Paul Entwurfner",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Rita",
    "in_group": false,
    "last_name": "Entwurfner",
    "membership": 42283,
    "name": "Rita Entwurfner",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Sven",
    "in_group": false,
    "last_name": "Entwurfner",
    "membership": 42389,
    "name": "Sven Entwurfner",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Ulrich",
    "in_group": false,
    "last_name": "Entwurfner",
    "membership": 42247,
    "name": "Ulrich Entwurfner",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Gregor",
    "in_group": false,
    "last_name": "Erdachtberg",
    "membership": 42348,
    "name": "Gregor Erdachtberg",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Hannes",
    "in_group": false,
    "last_name": "Erdachtberg",
    "membership": 42314,
    "name": "Hannes Erdachtberg",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Hannes",
    "in_group": false,
    "last_name": "Erdachtberg",
    "membership": 42318,
    "name": "Hannes Erdachtberg",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Mia",
    "in_group": false,
    "last_name": "Erdachtberg",
    "membership": 42232,
    "name": "Mia Erdachtberg",
    "present": true,
    "shooting": true,
    "shooting_open": false,
    "source": "hand"
   },
   {
    "first_name": "Felix",
    "in_group": false,
    "last_name": "Exemplarius",
    "membership": 42289,
    "name": "Felix Exemplarius",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Hanna",
    "in_group": false,
    "last_name": "Exemplarius",
    "membership": 42268,
    "name": "Hanna Exemplarius",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Hanna",
    "in_group": false,
    "last_name": "Exemplarius",
    "membership": 42365,
    "name": "Hanna Exemplarius",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Hannes",
    "in_group": false,
    "last_name": "Exemplarius",
    "membership": 42217,
    "name": "Hannes Exemplarius",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Jakob",
    "in_group": false,
    "last_name": "Exemplarius",
    "membership": 42409,
    "name": "Jakob Exemplarius",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Malte",
    "in_group": false,
    "last_name": "Exemplarius",
    "membership": 42341,
    "name": "Malte Exemplarius",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Nils",
    "in_group": false,
    "last_name": "Exemplarius",
    "membership": 42226,
    "name": "Nils Exemplarius",
    "present": true,
    "shooting": true,
    "shooting_open": false,
    "source": "hand"
   },
   {
    "first_name": "Robert",
    "in_group": false,
    "last_name": "Exemplarius",
    "membership": 42236,
    "name": "Robert Exemplarius",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Sven",
    "in_group": false,
    "last_name": "Exemplarius",
    "membership": 42241,
    "name": "Sven Exemplarius",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Sven",
    "in_group": false,
    "last_name": "Exemplarius",
    "membership": 42334,
    "name": "Sven Exemplarius",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Bruno",
    "in_group": false,
    "last_name": "Fiktiwski",
    "membership": 42347,
    "name": "Bruno Fiktiwski",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Carsten",
    "in_group": false,
    "last_name": "Fiktiwski",
    "membership": 42257,
    "name": "Carsten Fiktiwski",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Dana",
    "in_group": false,
    "last_name": "Fiktiwski",
    "membership": 42277,
    "name": "Dana Fiktiwski",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Felix",
    "in_group": false,
    "last_name": "Fiktiwski",
    "membership": 42327,
    "name": "Felix Fiktiwski",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Ingo",
    "in_group": false,
    "last_name": "Fiktiwski",
    "membership": 42376,
    "name": "Ingo Fiktiwski",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Jakob",
    "in_group": false,
    "last_name": "Fiktiwski",
    "membership": 42319,
    "name": "Jakob Fiktiwski",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Jakob",
    "in_group": false,
    "last_name": "Fiktiwski",
    "membership": 42405,
    "name": "Jakob Fiktiwski",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Mia",
    "in_group": false,
    "last_name": "Fiktiwski",
    "membership": 42225,
    "name": "Mia Fiktiwski",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Paul",
    "in_group": false,
    "last_name": "Fiktiwski",
    "membership": 42331,
    "name": "Paul Fiktiwski",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Rita",
    "in_group": false,
    "last_name": "Fiktiwski",
    "membership": 42399,
    "name": "Rita Fiktiwski",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Robert",
    "in_group": false,
    "last_name": "Fiktiwski",
    "membership": 42325,
    "name": "Robert Fiktiwski",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Viktor",
    "in_group": false,
    "last_name": "Fiktiwski",
    "membership": 42267,
    "name": "Viktor Fiktiwski",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Karl",
    "in_group": false,
    "last_name": "Kassenprüfer",
    "membership": 42422,
    "name": "Karl Kassenprüfer",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Albert",
    "in_group": false,
    "last_name": "Modellhaus",
    "membership": 42285,
    "name": "Albert Modellhaus",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Carsten",
    "in_group": false,
    "last_name": "Modellhaus",
    "membership": 42371,
    "name": "Carsten Modellhaus",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Gregor",
    "in_group": false,
    "last_name": "Modellhaus",
    "membership": 42286,
    "name": "Gregor Modellhaus",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Gregor",
    "in_group": false,
    "last_name": "Modellhaus",
    "membership": 42391,
    "name": "Gregor Modellhaus",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Hannes",
    "in_group": false,
    "last_name": "Modellhaus",
    "membership": 42343,
    "name": "Hannes Modellhaus",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Ingo",
    "in_group": false,
    "last_name": "Modellhaus",
    "membership": 42295,
    "name": "Ingo Modellhaus",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Nils",
    "in_group": false,
    "last_name": "Modellhaus",
    "membership": 42234,
    "name": "Nils Modellhaus",
    "present": true,
    "shooting": true,
    "shooting_open": false,
    "source": "hand"
   },
   {
    "first_name": "Oskar",
    "in_group": false,
    "last_name": "Modellhaus",
    "membership": 42395,
    "name": "Oskar Modellhaus",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Robert",
    "in_group": false,
    "last_name": "Modellhaus",
    "membership": 42418,
    "name": "Robert Modellhaus",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Viktor",
    "in_group": false,
    "last_name": "Modellhaus",
    "membership": 42386,
    "name": "Viktor Modellhaus",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Britta",
    "in_group": false,
    "last_name": "Musterfeld",
    "membership": 42228,
    "name": "Britta Musterfeld",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Britta",
    "in_group": false,
    "last_name": "Musterfeld",
    "membership": 42299,
    "name": "Britta Musterfeld",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Carsten",
    "in_group": false,
    "last_name": "Musterfeld",
    "membership": 42300,
    "name": "Carsten Musterfeld",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Felix",
    "in_group": false,
    "last_name": "Musterfeld",
    "membership": 42303,
    "name": "Felix Musterfeld",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Frieda",
    "in_group": false,
    "last_name": "Musterfeld",
    "membership": 42360,
    "name": "Frieda Musterfeld",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Greta",
    "in_group": false,
    "last_name": "Musterfeld",
    "membership": 42291,
    "name": "Greta Musterfeld",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Mia",
    "in_group": false,
    "last_name": "Musterfeld",
    "membership": 42254,
    "name": "Mia Musterfeld",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Anke",
    "in_group": false,
    "last_name": "Musterkötter",
    "membership": 42333,
    "name": "Anke Musterkötter",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Britta",
    "in_group": false,
    "last_name": "Musterkötter",
    "membership": 42359,
    "name": "Britta Musterkötter",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Carsten",
    "in_group": false,
    "last_name": "Musterkötter",
    "membership": 42364,
    "name": "Carsten Musterkötter",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Dana",
    "in_group": false,
    "last_name": "Musterkötter",
    "membership": 42370,
    "name": "Dana Musterkötter",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Eva",
    "in_group": false,
    "last_name": "Musterkötter",
    "membership": 42346,
    "name": "Eva Musterkötter",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Ida",
    "in_group": false,
    "last_name": "Musterkötter",
    "membership": 42306,
    "name": "Ida Musterkötter",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Julia",
    "in_group": false,
    "last_name": "Musterkötter",
    "membership": 42266,
    "name": "Julia Musterkötter",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Kurt",
    "in_group": false,
    "last_name": "Musterkötter",
    "membership": 42419,
    "name": "Kurt Musterkötter",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Malte",
    "in_group": false,
    "last_name": "Musterkötter",
    "membership": 42253,
    "name": "Malte Musterkötter",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Malte",
    "in_group": false,
    "last_name": "Musterkötter",
    "membership": 42308,
    "name": "Malte Musterkötter",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Nils",
    "in_group": false,
    "last_name": "Musterkötter",
    "membership": 42223,
    "name": "Nils Musterkötter",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Nils",
    "in_group": false,
    "last_name": "Musterkötter",
    "membership": 42336,
    "name": "Nils Musterkötter",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Nora",
    "in_group": false,
    "last_name": "Musterkötter",
    "membership": 42272,
    "name": "Nora Musterkötter",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Paul",
    "in_group": false,
    "last_name": "Musterkötter",
    "membership": 42349,
    "name": "Paul Musterkötter",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Rita",
    "in_group": false,
    "last_name": "Musterkötter",
    "membership": 42328,
    "name": "Rita Musterkötter",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Sven",
    "in_group": false,
    "last_name": "Musterkötter",
    "membership": 42243,
    "name": "Sven Musterkötter",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Theresa",
    "in_group": false,
    "last_name": "Musterkötter",
    "membership": 42239,
    "name": "Theresa Musterkötter",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Anke",
    "in_group": false,
    "last_name": "Platzhalter-Berg",
    "membership": 42414,
    "name": "Anke Platzhalter-Berg",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Emil",
    "in_group": false,
    "last_name": "Platzhalter-Berg",
    "membership": 42329,
    "name": "Emil Platzhalter-Berg",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Felix",
    "in_group": false,
    "last_name": "Platzhalter-Berg",
    "membership": 42375,
    "name": "Felix Platzhalter-Berg",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Gregor",
    "in_group": false,
    "last_name": "Platzhalter-Berg",
    "membership": 42252,
    "name": "Gregor Platzhalter-Berg",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Gregor",
    "in_group": false,
    "last_name": "Platzhalter-Berg",
    "membership": 42317,
    "name": "Gregor Platzhalter-Berg",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Klara",
    "in_group": false,
    "last_name": "Platzhalter-Berg",
    "membership": 42373,
    "name": "Klara Platzhalter-Berg",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Malte",
    "in_group": false,
    "last_name": "Platzhalter-Berg",
    "membership": 42274,
    "name": "Malte Platzhalter-Berg",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Viktor",
    "in_group": false,
    "last_name": "Platzhalter-Berg",
    "membership": 42379,
    "name": "Viktor Platzhalter-Berg",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Walter",
    "in_group": false,
    "last_name": "Platzhalter-Berg",
    "membership": 42202,
    "name": "Walter Platzhalter-Berg",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Albert",
    "in_group": false,
    "last_name": "Probandt",
    "membership": 42218,
    "name": "Albert Probandt",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Britta",
    "in_group": false,
    "last_name": "Probandt",
    "membership": 42310,
    "name": "Britta Probandt",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Eva",
    "in_group": false,
    "last_name": "Probandt",
    "membership": 42206,
    "name": "Eva Probandt",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Hannes",
    "in_group": false,
    "last_name": "Probandt",
    "membership": 42413,
    "name": "Hannes Probandt",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Ida",
    "in_group": false,
    "last_name": "Probandt",
    "membership": 42296,
    "name": "Ida Probandt",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Ingo",
    "in_group": false,
    "last_name": "Probandt",
    "membership": 42280,
    "name": "Ingo Probandt",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Ingo",
    "in_group": false,
    "last_name": "Probandt",
    "membership": 42402,
    "name": "Ingo Probandt",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Klara",
    "in_group": false,
    "last_name": "Probandt",
    "membership": 42260,
    "name": "Klara Probandt",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Klara",
    "in_group": false,
    "last_name": "Probandt",
    "membership": 42302,
    "name": "Klara Probandt",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Nils",
    "in_group": false,
    "last_name": "Probandt",
    "membership": 42293,
    "name": "Nils Probandt",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Timo",
    "in_group": false,
    "last_name": "Probandt",
    "membership": 42242,
    "name": "Timo Probandt",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Timo",
    "in_group": false,
    "last_name": "Probandt",
    "membership": 42339,
    "name": "Timo Probandt",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Ulrich",
    "in_group": false,
    "last_name": "Probandt",
    "membership": 42281,
    "name": "Ulrich Probandt",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Dennis",
    "in_group": false,
    "last_name": "Probst-Erfunden",
    "membership": 42412,
    "name": "Dennis Probst-Erfunden",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Julia",
    "in_group": false,
    "last_name": "Probst-Erfunden",
    "membership": 42400,
    "name": "Julia Probst-Erfunden",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Luise",
    "in_group": false,
    "last_name": "Probst-Erfunden",
    "membership": 42380,
    "name": "Luise Probst-Erfunden",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Malte",
    "in_group": false,
    "last_name": "Probst-Erfunden",
    "membership": 42354,
    "name": "Malte Probst-Erfunden",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Nils",
    "in_group": false,
    "last_name": "Probst-Erfunden",
    "membership": 42233,
    "name": "Nils Probst-Erfunden",
    "present": true,
    "shooting": true,
    "shooting_open": false,
    "source": "hand"
   },
   {
    "first_name": "Nils",
    "in_group": false,
    "last_name": "Probst-Erfunden",
    "membership": 42324,
    "name": "Nils Probst-Erfunden",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Timo",
    "in_group": false,
    "last_name": "Probst-Erfunden",
    "membership": 42231,
    "name": "Timo Probst-Erfunden",
    "present": true,
    "shooting": true,
    "shooting_open": false,
    "source": "hand"
   },
   {
    "first_name": "Viktor",
    "in_group": false,
    "last_name": "Probst-Erfunden",
    "membership": 42211,
    "name": "Viktor Probst-Erfunden",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Albert",
    "in_group": false,
    "last_name": "Pseudonymer",
    "membership": 42208,
    "name": "Albert Pseudonymer",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Albert",
    "in_group": false,
    "last_name": "Pseudonymer",
    "membership": 42415,
    "name": "Albert Pseudonymer",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Dennis",
    "in_group": false,
    "last_name": "Pseudonymer",
    "membership": 42237,
    "name": "Dennis Pseudonymer",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Jakob",
    "in_group": false,
    "last_name": "Pseudonymer",
    "membership": 42213,
    "name": "Jakob Pseudonymer",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Jakob",
    "in_group": false,
    "last_name": "Pseudonymer",
    "membership": 42214,
    "name": "Jakob Pseudonymer",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Kurt",
    "in_group": false,
    "last_name": "Pseudonymer",
    "membership": 42350,
    "name": "Kurt Pseudonymer",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Rita",
    "in_group": false,
    "last_name": "Pseudonymer",
    "membership": 42367,
    "name": "Rita Pseudonymer",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Viktor",
    "in_group": false,
    "last_name": "Pseudonymer",
    "membership": 42220,
    "name": "Viktor Pseudonymer",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Yannick",
    "in_group": false,
    "last_name": "Pseudonymer",
    "membership": 42353,
    "name": "Yannick Pseudonymer",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Albert",
    "in_group": false,
    "last_name": "Schablonenkamp",
    "membership": 42344,
    "name": "Albert Schablonenkamp",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Carsten",
    "in_group": false,
    "last_name": "Schablonenkamp",
    "membership": 42337,
    "name": "Carsten Schablonenkamp",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Frieda",
    "in_group": false,
    "last_name": "Schablonenkamp",
    "membership": 42352,
    "name": "Frieda Schablonenkamp",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Frieda",
    "in_group": false,
    "last_name": "Schablonenkamp",
    "membership": 42398,
    "name": "Frieda Schablonenkamp",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Gregor",
    "in_group": false,
    "last_name": "Schablonenkamp",
    "membership": 42357,
    "name": "Gregor Schablonenkamp",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Ingo",
    "in_group": false,
    "last_name": "Schablonenkamp",
    "membership": 42301,
    "name": "Ingo Schablonenkamp",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Jakob",
    "in_group": false,
    "last_name": "Schablonenkamp",
    "membership": 42205,
    "name": "Jakob Schablonenkamp",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Jakob",
    "in_group": false,
    "last_name": "Schablonenkamp",
    "membership": 42394,
    "name": "Jakob Schablonenkamp",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Ludwig",
    "in_group": false,
    "last_name": "Schablonenkamp",
    "membership": 42288,
    "name": "Ludwig Schablonenkamp",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Ludwig",
    "in_group": false,
    "last_name": "Schablonenkamp",
    "membership": 42312,
    "name": "Ludwig Schablonenkamp",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Malte",
    "in_group": false,
    "last_name": "Schablonenkamp",
    "membership": 42298,
    "name": "Malte Schablonenkamp",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Mia",
    "in_group": false,
    "last_name": "Schablonenkamp",
    "membership": 42250,
    "name": "Mia Schablonenkamp",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Nora",
    "in_group": false,
    "last_name": "Schablonenkamp",
    "membership": 42326,
    "name": "Nora Schablonenkamp",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Oskar",
    "in_group": false,
    "last_name": "Schablonenkamp",
    "membership": 42411,
    "name": "Oskar Schablonenkamp",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Theresa",
    "in_group": false,
    "last_name": "Schablonenkamp",
    "membership": 42256,
    "name": "Theresa Schablonenkamp",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Sonja",
    "in_group": false,
    "last_name": "Schreiber",
    "membership": 42423,
    "name": "Sonja Schreiber",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Albert",
    "in_group": false,
    "last_name": "Simulanski",
    "membership": 42396,
    "name": "Albert Simulanski",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Anke",
    "in_group": false,
    "last_name": "Simulanski",
    "membership": 42355,
    "name": "Anke Simulanski",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Bruno",
    "in_group": false,
    "last_name": "Simulanski",
    "membership": 42282,
    "name": "Bruno Simulanski",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Carsten",
    "in_group": false,
    "last_name": "Simulanski",
    "membership": 42321,
    "name": "Carsten Simulanski",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Emil",
    "in_group": false,
    "last_name": "Simulanski",
    "membership": 42275,
    "name": "Emil Simulanski",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Emil",
    "in_group": false,
    "last_name": "Simulanski",
    "membership": 42372,
    "name": "Emil Simulanski",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Emil",
    "in_group": false,
    "last_name": "Simulanski",
    "membership": 42408,
    "name": "Emil Simulanski",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Felix",
    "in_group": false,
    "last_name": "Simulanski",
    "membership": 42269,
    "name": "Felix Simulanski",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Hanna",
    "in_group": false,
    "last_name": "Simulanski",
    "membership": 42203,
    "name": "Hanna Simulanski",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Hannes",
    "in_group": false,
    "last_name": "Simulanski",
    "membership": 42332,
    "name": "Hannes Simulanski",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Hannes",
    "in_group": false,
    "last_name": "Simulanski",
    "membership": 42362,
    "name": "Hannes Simulanski",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Klara",
    "in_group": false,
    "last_name": "Simulanski",
    "membership": 42294,
    "name": "Klara Simulanski",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Ludwig",
    "in_group": false,
    "last_name": "Simulanski",
    "membership": 42261,
    "name": "Ludwig Simulanski",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Sven",
    "in_group": false,
    "last_name": "Simulanski",
    "membership": 42345,
    "name": "Sven Simulanski",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Viktor",
    "in_group": false,
    "last_name": "Simulanski",
    "membership": 42227,
    "name": "Viktor Simulanski",
    "present": true,
    "shooting": true,
    "shooting_open": false,
    "source": "hand"
   },
   {
    "first_name": "Bruno",
    "in_group": false,
    "last_name": "Skizzenbach",
    "membership": 42270,
    "name": "Bruno Skizzenbach",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Felix",
    "in_group": false,
    "last_name": "Skizzenbach",
    "membership": 42229,
    "name": "Felix Skizzenbach",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Gregor",
    "in_group": false,
    "last_name": "Skizzenbach",
    "membership": 42278,
    "name": "Gregor Skizzenbach",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Julia",
    "in_group": false,
    "last_name": "Skizzenbach",
    "membership": 42330,
    "name": "Julia Skizzenbach",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Ludwig",
    "in_group": false,
    "last_name": "Skizzenbach",
    "membership": 42244,
    "name": "Ludwig Skizzenbach",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Timo",
    "in_group": false,
    "last_name": "Skizzenbach",
    "membership": 42416,
    "name": "Timo Skizzenbach",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Gregor",
    "in_group": false,
    "last_name": "Testermann",
    "membership": 42369,
    "name": "Gregor Testermann",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Hannes",
    "in_group": false,
    "last_name": "Testermann",
    "membership": 42323,
    "name": "Hannes Testermann",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Klara",
    "in_group": false,
    "last_name": "Testermann",
    "membership": 42383,
    "name": "Klara Testermann",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Nils",
    "in_group": false,
    "last_name": "Testermann",
    "membership": 42284,
    "name": "Nils Testermann",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Nora",
    "in_group": false,
    "last_name": "Testermann",
    "membership": 42382,
    "name": "Nora Testermann",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Oskar",
    "in_group": false,
    "last_name": "Testermann",
    "membership": 42258,
    "name": "Oskar Testermann",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Paula",
    "in_group": false,
    "last_name": "Testermann",
    "membership": 42338,
    "name": "Paula Testermann",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Svenja",
    "in_group": false,
    "last_name": "Testermann",
    "membership": 42304,
    "name": "Svenja Testermann",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Walter",
    "in_group": false,
    "last_name": "Testermann",
    "membership": 42366,
    "name": "Walter Testermann",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Dennis",
    "in_group": false,
    "last_name": "Vorlagenberg",
    "membership": 42358,
    "name": "Dennis Vorlagenberg",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Ida",
    "in_group": false,
    "last_name": "Vorlagenberg",
    "membership": 42342,
    "name": "Ida Vorlagenberg",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Klara",
    "in_group": false,
    "last_name": "Vorlagenberg",
    "membership": 42279,
    "name": "Klara Vorlagenberg",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Ludwig",
    "in_group": false,
    "last_name": "Vorlagenberg",
    "membership": 42407,
    "name": "Ludwig Vorlagenberg",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Luise",
    "in_group": false,
    "last_name": "Vorlagenberg",
    "membership": 42276,
    "name": "Luise Vorlagenberg",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Oskar",
    "in_group": false,
    "last_name": "Vorlagenberg",
    "membership": 42240,
    "name": "Oskar Vorlagenberg",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Oskar",
    "in_group": false,
    "last_name": "Vorlagenberg",
    "membership": 42361,
    "name": "Oskar Vorlagenberg",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Sven",
    "in_group": false,
    "last_name": "Vorlagenberg",
    "membership": 42368,
    "name": "Sven Vorlagenberg",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Ulrich",
    "in_group": false,
    "last_name": "Vorlagenberg",
    "membership": 42356,
    "name": "Ulrich Vorlagenberg",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Vera",
    "in_group": false,
    "last_name": "Vorstand",
    "membership": 42421,
    "name": "Vera Vorstand",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   }
  ],
  "caliber": "4,5 mm",
  "can_edit": true,
  "cancelled": false,
  "checkin_open": false,
  "checkin_possible": false,
  "count": 6,
  "date": "2026-10-01",
  "department": null,
  "department_name": "",
  "discipline": "Luftgewehr 10 m",
  "ends_at": "21:00",
  "event": null,
  "group": null,
  "group_name": "",
  "hours": 2,
  "id": 1371,
  "kind": "training",
  "kind_label": "Training",
  "leader": "Vera Vorstand",
  "leaders": [],
  "location": "Luftgewehrstand",
  "note": "",
  "permit_required": false,
  "shooting": true,
  "shooting_enabled": true,
  "starts_at": "19:00",
  "title": "Luftgewehr-Training",
  "version": 1,
  "weapon_class": "long"
 },
 {
  "attendance": [
   {
    "first_name": "Anke",
    "in_group": false,
    "last_name": "Annahmer",
    "membership": 42307,
    "name": "Anke Annahmer",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Carsten",
    "in_group": false,
    "last_name": "Annahmer",
    "membership": 42393,
    "name": "Carsten Annahmer",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Dennis",
    "in_group": false,
    "last_name": "Annahmer",
    "membership": 42262,
    "name": "Dennis Annahmer",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Emil",
    "in_group": false,
    "last_name": "Annahmer",
    "membership": 42212,
    "name": "Emil Annahmer",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Hannes",
    "in_group": false,
    "last_name": "Annahmer",
    "membership": 42297,
    "name": "Hannes Annahmer",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Jakob",
    "in_group": false,
    "last_name": "Annahmer",
    "membership": 42216,
    "name": "Jakob Annahmer",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Kurt",
    "in_group": false,
    "last_name": "Annahmer",
    "membership": 42316,
    "name": "Kurt Annahmer",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Nils",
    "in_group": false,
    "last_name": "Annahmer",
    "membership": 42271,
    "name": "Nils Annahmer",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Theresa",
    "in_group": false,
    "last_name": "Annahmer",
    "membership": 42219,
    "name": "Theresa Annahmer",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Ulrich",
    "in_group": false,
    "last_name": "Annahmer",
    "membership": 42245,
    "name": "Ulrich Annahmer",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Ulrich",
    "in_group": false,
    "last_name": "Annahmer",
    "membership": 42246,
    "name": "Ulrich Annahmer",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Viktor",
    "in_group": false,
    "last_name": "Annahmer",
    "membership": 42322,
    "name": "Viktor Annahmer",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Viktor",
    "in_group": false,
    "last_name": "Annahmer",
    "membership": 42388,
    "name": "Viktor Annahmer",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Viktor",
    "in_group": false,
    "last_name": "Annahmer",
    "membership": 42403,
    "name": "Viktor Annahmer",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Walter",
    "in_group": false,
    "last_name": "Annahmer",
    "membership": 42230,
    "name": "Walter Annahmer",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Bruno",
    "in_group": false,
    "last_name": "Ausdenk",
    "membership": 42265,
    "name": "Bruno Ausdenk",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Carsten",
    "in_group": false,
    "last_name": "Ausdenk",
    "membership": 42311,
    "name": "Carsten Ausdenk",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Felix",
    "in_group": false,
    "last_name": "Ausdenk",
    "membership": 42249,
    "name": "Felix Ausdenk",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Greta",
    "in_group": false,
    "last_name": "Ausdenk",
    "membership": 42221,
    "name": "Greta Ausdenk",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Luise",
    "in_group": false,
    "last_name": "Ausdenk",
    "membership": 42309,
    "name": "Luise Ausdenk",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Albert",
    "in_group": false,
    "last_name": "Ausgedachtler",
    "membership": 42222,
    "name": "Albert Ausgedachtler",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Bruno",
    "in_group": false,
    "last_name": "Ausgedachtler",
    "membership": 42351,
    "name": "Bruno Ausgedachtler",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Carsten",
    "in_group": false,
    "last_name": "Ausgedachtler",
    "membership": 42215,
    "name": "Carsten Ausgedachtler",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Carsten",
    "in_group": false,
    "last_name": "Ausgedachtler",
    "membership": 42264,
    "name": "Carsten Ausgedachtler",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Dennis",
    "in_group": false,
    "last_name": "Ausgedachtler",
    "membership": 42320,
    "name": "Dennis Ausgedachtler",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Hanna",
    "in_group": false,
    "last_name": "Ausgedachtler",
    "membership": 42384,
    "name": "Hanna Ausgedachtler",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Hannes",
    "in_group": false,
    "last_name": "Ausgedachtler",
    "membership": 42259,
    "name": "Hannes Ausgedachtler",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Hannes",
    "in_group": false,
    "last_name": "Ausgedachtler",
    "membership": 42374,
    "name": "Hannes Ausgedachtler",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Ida",
    "in_group": false,
    "last_name": "Ausgedachtler",
    "membership": 42204,
    "name": "Ida Ausgedachtler",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Klara",
    "in_group": false,
    "last_name": "Ausgedachtler",
    "membership": 42248,
    "name": "Klara Ausgedachtler",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Kurt",
    "in_group": false,
    "last_name": "Ausgedachtler",
    "membership": 42378,
    "name": "Kurt Ausgedachtler",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Paula",
    "in_group": false,
    "last_name": "Ausgedachtler",
    "membership": 42290,
    "name": "Paula Ausgedachtler",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Sven",
    "in_group": false,
    "last_name": "Ausgedachtler",
    "membership": 42406,
    "name": "Sven Ausgedachtler",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Walter",
    "in_group": false,
    "last_name": "Ausgedachtler",
    "membership": 42210,
    "name": "Walter Ausgedachtler",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Bruno",
    "in_group": false,
    "last_name": "Beispielhoff",
    "membership": 42401,
    "name": "Bruno Beispielhoff",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Dennis",
    "in_group": false,
    "last_name": "Beispielhoff",
    "membership": 42340,
    "name": "Dennis Beispielhoff",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Frieda",
    "in_group": false,
    "last_name": "Beispielhoff",
    "membership": 42287,
    "name": "Frieda Beispielhoff",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Hannes",
    "in_group": false,
    "last_name": "Beispielhoff",
    "membership": 42273,
    "name": "Hannes Beispielhoff",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Klara",
    "in_group": false,
    "last_name": "Beispielhoff",
    "membership": 42363,
    "name": "Klara Beispielhoff",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Klara",
    "in_group": false,
    "last_name": "Beispielhoff",
    "membership": 42392,
    "name": "Klara Beispielhoff",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Ludwig",
    "in_group": false,
    "last_name": "Beispielhoff",
    "membership": 42235,
    "name": "Ludwig Beispielhoff",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Nora",
    "in_group": false,
    "last_name": "Beispielhoff",
    "membership": 42224,
    "name": "Nora Beispielhoff",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Oskar",
    "in_group": false,
    "last_name": "Beispielhoff",
    "membership": 42305,
    "name": "Oskar Beispielhoff",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Paul",
    "in_group": false,
    "last_name": "Beispielhoff",
    "membership": 42238,
    "name": "Paul Beispielhoff",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Robert",
    "in_group": false,
    "last_name": "Beispielhoff",
    "membership": 42410,
    "name": "Robert Beispielhoff",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Sven",
    "in_group": false,
    "last_name": "Beispielhoff",
    "membership": 42404,
    "name": "Sven Beispielhoff",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Yannick",
    "in_group": false,
    "last_name": "Beispielhoff",
    "membership": 42292,
    "name": "Yannick Beispielhoff",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Anke",
    "in_group": false,
    "last_name": "Entwurfner",
    "membership": 42420,
    "name": "Anke Entwurfner",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Carsten",
    "in_group": false,
    "last_name": "Entwurfner",
    "membership": 42385,
    "name": "Carsten Entwurfner",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Jakob",
    "in_group": false,
    "last_name": "Entwurfner",
    "membership": 42263,
    "name": "Jakob Entwurfner",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Nils",
    "in_group": false,
    "last_name": "Entwurfner",
    "membership": 42315,
    "name": "Nils Entwurfner",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Oskar",
    "in_group": false,
    "last_name": "Entwurfner",
    "membership": 42207,
    "name": "Oskar Entwurfner",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Paul",
    "in_group": false,
    "last_name": "Entwurfner",
    "membership": 42335,
    "name": "Paul Entwurfner",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Rita",
    "in_group": false,
    "last_name": "Entwurfner",
    "membership": 42283,
    "name": "Rita Entwurfner",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Sven",
    "in_group": false,
    "last_name": "Entwurfner",
    "membership": 42389,
    "name": "Sven Entwurfner",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Ulrich",
    "in_group": false,
    "last_name": "Entwurfner",
    "membership": 42247,
    "name": "Ulrich Entwurfner",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Gregor",
    "in_group": false,
    "last_name": "Erdachtberg",
    "membership": 42348,
    "name": "Gregor Erdachtberg",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Hannes",
    "in_group": false,
    "last_name": "Erdachtberg",
    "membership": 42314,
    "name": "Hannes Erdachtberg",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Hannes",
    "in_group": false,
    "last_name": "Erdachtberg",
    "membership": 42318,
    "name": "Hannes Erdachtberg",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Mia",
    "in_group": false,
    "last_name": "Erdachtberg",
    "membership": 42232,
    "name": "Mia Erdachtberg",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Felix",
    "in_group": false,
    "last_name": "Exemplarius",
    "membership": 42289,
    "name": "Felix Exemplarius",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Hanna",
    "in_group": false,
    "last_name": "Exemplarius",
    "membership": 42268,
    "name": "Hanna Exemplarius",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Hanna",
    "in_group": false,
    "last_name": "Exemplarius",
    "membership": 42365,
    "name": "Hanna Exemplarius",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Hannes",
    "in_group": false,
    "last_name": "Exemplarius",
    "membership": 42217,
    "name": "Hannes Exemplarius",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Jakob",
    "in_group": false,
    "last_name": "Exemplarius",
    "membership": 42409,
    "name": "Jakob Exemplarius",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Malte",
    "in_group": false,
    "last_name": "Exemplarius",
    "membership": 42341,
    "name": "Malte Exemplarius",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Nils",
    "in_group": false,
    "last_name": "Exemplarius",
    "membership": 42226,
    "name": "Nils Exemplarius",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Robert",
    "in_group": false,
    "last_name": "Exemplarius",
    "membership": 42236,
    "name": "Robert Exemplarius",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Sven",
    "in_group": false,
    "last_name": "Exemplarius",
    "membership": 42241,
    "name": "Sven Exemplarius",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Sven",
    "in_group": false,
    "last_name": "Exemplarius",
    "membership": 42334,
    "name": "Sven Exemplarius",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Bruno",
    "in_group": false,
    "last_name": "Fiktiwski",
    "membership": 42347,
    "name": "Bruno Fiktiwski",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Carsten",
    "in_group": false,
    "last_name": "Fiktiwski",
    "membership": 42257,
    "name": "Carsten Fiktiwski",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Dana",
    "in_group": false,
    "last_name": "Fiktiwski",
    "membership": 42277,
    "name": "Dana Fiktiwski",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Felix",
    "in_group": false,
    "last_name": "Fiktiwski",
    "membership": 42327,
    "name": "Felix Fiktiwski",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Ingo",
    "in_group": false,
    "last_name": "Fiktiwski",
    "membership": 42376,
    "name": "Ingo Fiktiwski",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Jakob",
    "in_group": false,
    "last_name": "Fiktiwski",
    "membership": 42319,
    "name": "Jakob Fiktiwski",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Jakob",
    "in_group": false,
    "last_name": "Fiktiwski",
    "membership": 42405,
    "name": "Jakob Fiktiwski",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Mia",
    "in_group": false,
    "last_name": "Fiktiwski",
    "membership": 42225,
    "name": "Mia Fiktiwski",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Paul",
    "in_group": false,
    "last_name": "Fiktiwski",
    "membership": 42331,
    "name": "Paul Fiktiwski",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Rita",
    "in_group": false,
    "last_name": "Fiktiwski",
    "membership": 42399,
    "name": "Rita Fiktiwski",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Robert",
    "in_group": false,
    "last_name": "Fiktiwski",
    "membership": 42325,
    "name": "Robert Fiktiwski",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Viktor",
    "in_group": false,
    "last_name": "Fiktiwski",
    "membership": 42267,
    "name": "Viktor Fiktiwski",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Karl",
    "in_group": false,
    "last_name": "Kassenprüfer",
    "membership": 42422,
    "name": "Karl Kassenprüfer",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Albert",
    "in_group": false,
    "last_name": "Modellhaus",
    "membership": 42285,
    "name": "Albert Modellhaus",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Carsten",
    "in_group": false,
    "last_name": "Modellhaus",
    "membership": 42371,
    "name": "Carsten Modellhaus",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Gregor",
    "in_group": false,
    "last_name": "Modellhaus",
    "membership": 42286,
    "name": "Gregor Modellhaus",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Gregor",
    "in_group": false,
    "last_name": "Modellhaus",
    "membership": 42391,
    "name": "Gregor Modellhaus",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Hannes",
    "in_group": false,
    "last_name": "Modellhaus",
    "membership": 42343,
    "name": "Hannes Modellhaus",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Ingo",
    "in_group": false,
    "last_name": "Modellhaus",
    "membership": 42295,
    "name": "Ingo Modellhaus",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Nils",
    "in_group": false,
    "last_name": "Modellhaus",
    "membership": 42234,
    "name": "Nils Modellhaus",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Oskar",
    "in_group": false,
    "last_name": "Modellhaus",
    "membership": 42395,
    "name": "Oskar Modellhaus",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Robert",
    "in_group": false,
    "last_name": "Modellhaus",
    "membership": 42418,
    "name": "Robert Modellhaus",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Viktor",
    "in_group": false,
    "last_name": "Modellhaus",
    "membership": 42386,
    "name": "Viktor Modellhaus",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Britta",
    "in_group": false,
    "last_name": "Musterfeld",
    "membership": 42228,
    "name": "Britta Musterfeld",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Britta",
    "in_group": false,
    "last_name": "Musterfeld",
    "membership": 42299,
    "name": "Britta Musterfeld",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Carsten",
    "in_group": false,
    "last_name": "Musterfeld",
    "membership": 42300,
    "name": "Carsten Musterfeld",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Felix",
    "in_group": false,
    "last_name": "Musterfeld",
    "membership": 42303,
    "name": "Felix Musterfeld",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Frieda",
    "in_group": false,
    "last_name": "Musterfeld",
    "membership": 42360,
    "name": "Frieda Musterfeld",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Greta",
    "in_group": false,
    "last_name": "Musterfeld",
    "membership": 42291,
    "name": "Greta Musterfeld",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Mia",
    "in_group": false,
    "last_name": "Musterfeld",
    "membership": 42254,
    "name": "Mia Musterfeld",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Anke",
    "in_group": false,
    "last_name": "Musterkötter",
    "membership": 42333,
    "name": "Anke Musterkötter",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Britta",
    "in_group": false,
    "last_name": "Musterkötter",
    "membership": 42359,
    "name": "Britta Musterkötter",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Carsten",
    "in_group": false,
    "last_name": "Musterkötter",
    "membership": 42364,
    "name": "Carsten Musterkötter",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Dana",
    "in_group": false,
    "last_name": "Musterkötter",
    "membership": 42370,
    "name": "Dana Musterkötter",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Eva",
    "in_group": false,
    "last_name": "Musterkötter",
    "membership": 42346,
    "name": "Eva Musterkötter",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Ida",
    "in_group": false,
    "last_name": "Musterkötter",
    "membership": 42306,
    "name": "Ida Musterkötter",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Julia",
    "in_group": false,
    "last_name": "Musterkötter",
    "membership": 42266,
    "name": "Julia Musterkötter",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Kurt",
    "in_group": false,
    "last_name": "Musterkötter",
    "membership": 42419,
    "name": "Kurt Musterkötter",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Malte",
    "in_group": false,
    "last_name": "Musterkötter",
    "membership": 42253,
    "name": "Malte Musterkötter",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Malte",
    "in_group": false,
    "last_name": "Musterkötter",
    "membership": 42308,
    "name": "Malte Musterkötter",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Nils",
    "in_group": false,
    "last_name": "Musterkötter",
    "membership": 42223,
    "name": "Nils Musterkötter",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Nils",
    "in_group": false,
    "last_name": "Musterkötter",
    "membership": 42336,
    "name": "Nils Musterkötter",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Nora",
    "in_group": false,
    "last_name": "Musterkötter",
    "membership": 42272,
    "name": "Nora Musterkötter",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Paul",
    "in_group": false,
    "last_name": "Musterkötter",
    "membership": 42349,
    "name": "Paul Musterkötter",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Rita",
    "in_group": false,
    "last_name": "Musterkötter",
    "membership": 42328,
    "name": "Rita Musterkötter",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Sven",
    "in_group": false,
    "last_name": "Musterkötter",
    "membership": 42243,
    "name": "Sven Musterkötter",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Theresa",
    "in_group": false,
    "last_name": "Musterkötter",
    "membership": 42239,
    "name": "Theresa Musterkötter",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Anke",
    "in_group": false,
    "last_name": "Platzhalter-Berg",
    "membership": 42414,
    "name": "Anke Platzhalter-Berg",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Emil",
    "in_group": false,
    "last_name": "Platzhalter-Berg",
    "membership": 42329,
    "name": "Emil Platzhalter-Berg",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Felix",
    "in_group": false,
    "last_name": "Platzhalter-Berg",
    "membership": 42375,
    "name": "Felix Platzhalter-Berg",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Gregor",
    "in_group": false,
    "last_name": "Platzhalter-Berg",
    "membership": 42252,
    "name": "Gregor Platzhalter-Berg",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Gregor",
    "in_group": false,
    "last_name": "Platzhalter-Berg",
    "membership": 42317,
    "name": "Gregor Platzhalter-Berg",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Klara",
    "in_group": false,
    "last_name": "Platzhalter-Berg",
    "membership": 42373,
    "name": "Klara Platzhalter-Berg",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Malte",
    "in_group": false,
    "last_name": "Platzhalter-Berg",
    "membership": 42274,
    "name": "Malte Platzhalter-Berg",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Viktor",
    "in_group": false,
    "last_name": "Platzhalter-Berg",
    "membership": 42379,
    "name": "Viktor Platzhalter-Berg",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Walter",
    "in_group": false,
    "last_name": "Platzhalter-Berg",
    "membership": 42202,
    "name": "Walter Platzhalter-Berg",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Albert",
    "in_group": false,
    "last_name": "Probandt",
    "membership": 42218,
    "name": "Albert Probandt",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Britta",
    "in_group": false,
    "last_name": "Probandt",
    "membership": 42310,
    "name": "Britta Probandt",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Eva",
    "in_group": false,
    "last_name": "Probandt",
    "membership": 42206,
    "name": "Eva Probandt",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Hannes",
    "in_group": false,
    "last_name": "Probandt",
    "membership": 42413,
    "name": "Hannes Probandt",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Ida",
    "in_group": false,
    "last_name": "Probandt",
    "membership": 42296,
    "name": "Ida Probandt",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Ingo",
    "in_group": false,
    "last_name": "Probandt",
    "membership": 42280,
    "name": "Ingo Probandt",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Ingo",
    "in_group": false,
    "last_name": "Probandt",
    "membership": 42402,
    "name": "Ingo Probandt",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Klara",
    "in_group": false,
    "last_name": "Probandt",
    "membership": 42260,
    "name": "Klara Probandt",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Klara",
    "in_group": false,
    "last_name": "Probandt",
    "membership": 42302,
    "name": "Klara Probandt",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Nils",
    "in_group": false,
    "last_name": "Probandt",
    "membership": 42293,
    "name": "Nils Probandt",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Timo",
    "in_group": false,
    "last_name": "Probandt",
    "membership": 42242,
    "name": "Timo Probandt",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Timo",
    "in_group": false,
    "last_name": "Probandt",
    "membership": 42339,
    "name": "Timo Probandt",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Ulrich",
    "in_group": false,
    "last_name": "Probandt",
    "membership": 42281,
    "name": "Ulrich Probandt",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Dennis",
    "in_group": false,
    "last_name": "Probst-Erfunden",
    "membership": 42412,
    "name": "Dennis Probst-Erfunden",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Julia",
    "in_group": false,
    "last_name": "Probst-Erfunden",
    "membership": 42400,
    "name": "Julia Probst-Erfunden",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Luise",
    "in_group": false,
    "last_name": "Probst-Erfunden",
    "membership": 42380,
    "name": "Luise Probst-Erfunden",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Malte",
    "in_group": false,
    "last_name": "Probst-Erfunden",
    "membership": 42354,
    "name": "Malte Probst-Erfunden",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Nils",
    "in_group": false,
    "last_name": "Probst-Erfunden",
    "membership": 42233,
    "name": "Nils Probst-Erfunden",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Nils",
    "in_group": false,
    "last_name": "Probst-Erfunden",
    "membership": 42324,
    "name": "Nils Probst-Erfunden",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Timo",
    "in_group": false,
    "last_name": "Probst-Erfunden",
    "membership": 42231,
    "name": "Timo Probst-Erfunden",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Viktor",
    "in_group": false,
    "last_name": "Probst-Erfunden",
    "membership": 42211,
    "name": "Viktor Probst-Erfunden",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Albert",
    "in_group": false,
    "last_name": "Pseudonymer",
    "membership": 42208,
    "name": "Albert Pseudonymer",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Albert",
    "in_group": false,
    "last_name": "Pseudonymer",
    "membership": 42415,
    "name": "Albert Pseudonymer",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Dennis",
    "in_group": false,
    "last_name": "Pseudonymer",
    "membership": 42237,
    "name": "Dennis Pseudonymer",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Jakob",
    "in_group": false,
    "last_name": "Pseudonymer",
    "membership": 42213,
    "name": "Jakob Pseudonymer",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Jakob",
    "in_group": false,
    "last_name": "Pseudonymer",
    "membership": 42214,
    "name": "Jakob Pseudonymer",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Kurt",
    "in_group": false,
    "last_name": "Pseudonymer",
    "membership": 42350,
    "name": "Kurt Pseudonymer",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Rita",
    "in_group": false,
    "last_name": "Pseudonymer",
    "membership": 42367,
    "name": "Rita Pseudonymer",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Viktor",
    "in_group": false,
    "last_name": "Pseudonymer",
    "membership": 42220,
    "name": "Viktor Pseudonymer",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Yannick",
    "in_group": false,
    "last_name": "Pseudonymer",
    "membership": 42353,
    "name": "Yannick Pseudonymer",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Albert",
    "in_group": false,
    "last_name": "Schablonenkamp",
    "membership": 42344,
    "name": "Albert Schablonenkamp",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Carsten",
    "in_group": false,
    "last_name": "Schablonenkamp",
    "membership": 42337,
    "name": "Carsten Schablonenkamp",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Frieda",
    "in_group": false,
    "last_name": "Schablonenkamp",
    "membership": 42352,
    "name": "Frieda Schablonenkamp",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Frieda",
    "in_group": false,
    "last_name": "Schablonenkamp",
    "membership": 42398,
    "name": "Frieda Schablonenkamp",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Gregor",
    "in_group": false,
    "last_name": "Schablonenkamp",
    "membership": 42357,
    "name": "Gregor Schablonenkamp",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Ingo",
    "in_group": false,
    "last_name": "Schablonenkamp",
    "membership": 42301,
    "name": "Ingo Schablonenkamp",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Jakob",
    "in_group": false,
    "last_name": "Schablonenkamp",
    "membership": 42205,
    "name": "Jakob Schablonenkamp",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Jakob",
    "in_group": false,
    "last_name": "Schablonenkamp",
    "membership": 42394,
    "name": "Jakob Schablonenkamp",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Ludwig",
    "in_group": false,
    "last_name": "Schablonenkamp",
    "membership": 42288,
    "name": "Ludwig Schablonenkamp",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Ludwig",
    "in_group": false,
    "last_name": "Schablonenkamp",
    "membership": 42312,
    "name": "Ludwig Schablonenkamp",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Malte",
    "in_group": false,
    "last_name": "Schablonenkamp",
    "membership": 42298,
    "name": "Malte Schablonenkamp",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Mia",
    "in_group": false,
    "last_name": "Schablonenkamp",
    "membership": 42250,
    "name": "Mia Schablonenkamp",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Nora",
    "in_group": false,
    "last_name": "Schablonenkamp",
    "membership": 42326,
    "name": "Nora Schablonenkamp",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Oskar",
    "in_group": false,
    "last_name": "Schablonenkamp",
    "membership": 42411,
    "name": "Oskar Schablonenkamp",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Theresa",
    "in_group": false,
    "last_name": "Schablonenkamp",
    "membership": 42256,
    "name": "Theresa Schablonenkamp",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Sonja",
    "in_group": false,
    "last_name": "Schreiber",
    "membership": 42423,
    "name": "Sonja Schreiber",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Albert",
    "in_group": false,
    "last_name": "Simulanski",
    "membership": 42396,
    "name": "Albert Simulanski",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Anke",
    "in_group": false,
    "last_name": "Simulanski",
    "membership": 42355,
    "name": "Anke Simulanski",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Bruno",
    "in_group": false,
    "last_name": "Simulanski",
    "membership": 42282,
    "name": "Bruno Simulanski",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Carsten",
    "in_group": false,
    "last_name": "Simulanski",
    "membership": 42321,
    "name": "Carsten Simulanski",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Emil",
    "in_group": false,
    "last_name": "Simulanski",
    "membership": 42275,
    "name": "Emil Simulanski",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Emil",
    "in_group": false,
    "last_name": "Simulanski",
    "membership": 42372,
    "name": "Emil Simulanski",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Emil",
    "in_group": false,
    "last_name": "Simulanski",
    "membership": 42408,
    "name": "Emil Simulanski",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Felix",
    "in_group": false,
    "last_name": "Simulanski",
    "membership": 42269,
    "name": "Felix Simulanski",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Hanna",
    "in_group": false,
    "last_name": "Simulanski",
    "membership": 42203,
    "name": "Hanna Simulanski",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Hannes",
    "in_group": false,
    "last_name": "Simulanski",
    "membership": 42332,
    "name": "Hannes Simulanski",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Hannes",
    "in_group": false,
    "last_name": "Simulanski",
    "membership": 42362,
    "name": "Hannes Simulanski",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Klara",
    "in_group": false,
    "last_name": "Simulanski",
    "membership": 42294,
    "name": "Klara Simulanski",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Ludwig",
    "in_group": false,
    "last_name": "Simulanski",
    "membership": 42261,
    "name": "Ludwig Simulanski",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Sven",
    "in_group": false,
    "last_name": "Simulanski",
    "membership": 42345,
    "name": "Sven Simulanski",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Viktor",
    "in_group": false,
    "last_name": "Simulanski",
    "membership": 42227,
    "name": "Viktor Simulanski",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Bruno",
    "in_group": false,
    "last_name": "Skizzenbach",
    "membership": 42270,
    "name": "Bruno Skizzenbach",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Felix",
    "in_group": false,
    "last_name": "Skizzenbach",
    "membership": 42229,
    "name": "Felix Skizzenbach",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Gregor",
    "in_group": false,
    "last_name": "Skizzenbach",
    "membership": 42278,
    "name": "Gregor Skizzenbach",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Julia",
    "in_group": false,
    "last_name": "Skizzenbach",
    "membership": 42330,
    "name": "Julia Skizzenbach",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Ludwig",
    "in_group": false,
    "last_name": "Skizzenbach",
    "membership": 42244,
    "name": "Ludwig Skizzenbach",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Timo",
    "in_group": false,
    "last_name": "Skizzenbach",
    "membership": 42416,
    "name": "Timo Skizzenbach",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Gregor",
    "in_group": false,
    "last_name": "Testermann",
    "membership": 42369,
    "name": "Gregor Testermann",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Hannes",
    "in_group": false,
    "last_name": "Testermann",
    "membership": 42323,
    "name": "Hannes Testermann",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Klara",
    "in_group": false,
    "last_name": "Testermann",
    "membership": 42383,
    "name": "Klara Testermann",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Nils",
    "in_group": false,
    "last_name": "Testermann",
    "membership": 42284,
    "name": "Nils Testermann",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Nora",
    "in_group": false,
    "last_name": "Testermann",
    "membership": 42382,
    "name": "Nora Testermann",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Oskar",
    "in_group": false,
    "last_name": "Testermann",
    "membership": 42258,
    "name": "Oskar Testermann",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Paula",
    "in_group": false,
    "last_name": "Testermann",
    "membership": 42338,
    "name": "Paula Testermann",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Svenja",
    "in_group": false,
    "last_name": "Testermann",
    "membership": 42304,
    "name": "Svenja Testermann",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Walter",
    "in_group": false,
    "last_name": "Testermann",
    "membership": 42366,
    "name": "Walter Testermann",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Dennis",
    "in_group": false,
    "last_name": "Vorlagenberg",
    "membership": 42358,
    "name": "Dennis Vorlagenberg",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Ida",
    "in_group": false,
    "last_name": "Vorlagenberg",
    "membership": 42342,
    "name": "Ida Vorlagenberg",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Klara",
    "in_group": false,
    "last_name": "Vorlagenberg",
    "membership": 42279,
    "name": "Klara Vorlagenberg",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Ludwig",
    "in_group": false,
    "last_name": "Vorlagenberg",
    "membership": 42407,
    "name": "Ludwig Vorlagenberg",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Luise",
    "in_group": false,
    "last_name": "Vorlagenberg",
    "membership": 42276,
    "name": "Luise Vorlagenberg",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Oskar",
    "in_group": false,
    "last_name": "Vorlagenberg",
    "membership": 42240,
    "name": "Oskar Vorlagenberg",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Oskar",
    "in_group": false,
    "last_name": "Vorlagenberg",
    "membership": 42361,
    "name": "Oskar Vorlagenberg",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Sven",
    "in_group": false,
    "last_name": "Vorlagenberg",
    "membership": 42368,
    "name": "Sven Vorlagenberg",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Ulrich",
    "in_group": false,
    "last_name": "Vorlagenberg",
    "membership": 42356,
    "name": "Ulrich Vorlagenberg",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Vera",
    "in_group": false,
    "last_name": "Vorstand",
    "membership": 42421,
    "name": "Vera Vorstand",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   }
  ],
  "caliber": "",
  "can_edit": true,
  "cancelled": false,
  "checkin_open": false,
  "checkin_possible": false,
  "count": 0,
  "date": "2026-12-05",
  "department": null,
  "department_name": "",
  "discipline": "",
  "ends_at": "21:00",
  "event": 3339,
  "group": null,
  "group_name": "",
  "hours": 2,
  "id": 1381,
  "kind": "practice",
  "kind_label": "Übungsabend",
  "leader": "",
  "leaders": [],
  "location": "",
  "note": "",
  "permit_required": true,
  "shooting": false,
  "shooting_enabled": true,
  "starts_at": "19:00",
  "title": "Übungsschießen",
  "version": 1,
  "weapon_class": ""
 }
]

export const liste: (SessionList)[] = [
 {
  "can_edit": true,
  "end": "2027-06-20",
  "sessions": [
   {
    "caliber": "4,5 mm",
    "cancelled": false,
    "checkin_open": false,
    "count": 6,
    "date": "2026-10-01",
    "department": null,
    "department_name": "",
    "discipline": "Luftgewehr 10 m",
    "ends_at": "21:00",
    "event": null,
    "group": null,
    "group_name": "",
    "hours": 2,
    "id": 1371,
    "kind": "training",
    "kind_label": "Training",
    "leader": "Vera Vorstand",
    "leaders": [],
    "location": "Luftgewehrstand",
    "note": "",
    "permit_required": false,
    "shooting": true,
    "starts_at": "19:00",
    "title": "Luftgewehr-Training",
    "version": 1,
    "weapon_class": "long"
   },
   {
    "caliber": "",
    "cancelled": false,
    "checkin_open": false,
    "count": 0,
    "date": "2026-12-05",
    "department": null,
    "department_name": "",
    "discipline": "",
    "ends_at": "21:00",
    "event": 3339,
    "group": null,
    "group_name": "",
    "hours": 2,
    "id": 1381,
    "kind": "practice",
    "kind_label": "Übungsabend",
    "leader": "",
    "leaders": [],
    "location": "",
    "note": "",
    "permit_required": true,
    "shooting": false,
    "starts_at": "19:00",
    "title": "Übungsschießen",
    "version": 1,
    "weapon_class": ""
   }
  ],
  "start": "2026-05-16"
 }
]

export const schiessnachweis: (MemberLog)[] = [
 {
  "can_edit": true,
  "disciplines": [
   {
    "caliber": "4,5 mm",
    "name": "Luftgewehr",
    "permit_required": false,
    "weapon_class": "long"
   },
   {
    "caliber": "4,5 mm",
    "name": "Luftpistole",
    "permit_required": false,
    "weapon_class": "short"
   },
   {
    "caliber": ".22 lfB",
    "name": "KK-Gewehr",
    "permit_required": true,
    "weapon_class": "long"
   },
   {
    "caliber": ".22 lfB",
    "name": "KK-Pistole",
    "permit_required": true,
    "weapon_class": "short"
   },
   {
    "caliber": ".22 lfB",
    "name": "Sportpistole",
    "permit_required": true,
    "weapon_class": "short"
   },
   {
    "caliber": ".32 S&W long",
    "name": "Zentralfeuerpistole",
    "permit_required": true,
    "weapon_class": "short"
   },
   {
    "caliber": "9 mm Luger",
    "name": "Großkaliber-Pistole",
    "permit_required": true,
    "weapon_class": "short"
   },
   {
    "caliber": ".357 Mag.",
    "name": "Großkaliber-Revolver",
    "permit_required": true,
    "weapon_class": "short"
   },
   {
    "caliber": ".308 Win.",
    "name": "Großkaliber-Gewehr",
    "permit_required": true,
    "weapon_class": "long"
   },
   {
    "caliber": "8x57 IS",
    "name": "Ordonnanzgewehr",
    "permit_required": true,
    "weapon_class": "long"
   },
   {
    "caliber": ".44 Mag.",
    "name": "Unterhebelrepetierer",
    "permit_required": true,
    "weapon_class": "long"
   },
   {
    "caliber": "12/70",
    "name": "Flinte (Trap/Skeet)",
    "permit_required": true,
    "weapon_class": "long"
   },
   {
    "caliber": "",
    "name": "Vorderlader",
    "permit_required": true,
    "weapon_class": "long"
   },
   {
    "caliber": "4,5 mm",
    "name": "Luftgewehr 10 m",
    "permit_required": false,
    "weapon_class": "long"
   },
   {
    "caliber": ".22 lr",
    "name": "KK-Gewehr 50 m",
    "permit_required": true,
    "weapon_class": "long"
   }
  ],
  "entries": [
   {
    "caliber": "4,5 mm",
    "competition": false,
    "confirmed_at": "2026-12-02T07:28:07.674370Z",
    "confirmed_by": "Vera Vorstand",
    "date": "2026-11-26",
    "discipline": "Luftgewehr 10 m",
    "external": false,
    "from_training": true,
    "id": 10970,
    "membership": 42228,
    "note": "",
    "own_weapon": null,
    "permit_required": false,
    "place": "Luftgewehrstand",
    "source": "training",
    "source_label": "aus dem Training",
    "status": "confirmed",
    "status_label": "bestätigt",
    "weapon_class": "long",
    "weapon_class_label": "Langwaffe"
   },
   {
    "caliber": ".22 lr",
    "competition": false,
    "confirmed_at": "2026-12-02T07:28:07.500970Z",
    "confirmed_by": "Vera Vorstand",
    "date": "2026-11-05",
    "discipline": "KK-Gewehr 50 m",
    "external": false,
    "from_training": true,
    "id": 10939,
    "membership": 42228,
    "note": "",
    "own_weapon": null,
    "permit_required": true,
    "place": "Schießstand am Schützenhaus",
    "source": "training",
    "source_label": "aus dem Training",
    "status": "confirmed",
    "status_label": "bestätigt",
    "weapon_class": "long",
    "weapon_class_label": "Langwaffe"
   },
   {
    "caliber": "4,5 mm",
    "competition": false,
    "confirmed_at": "2026-12-02T07:28:07.349467Z",
    "confirmed_by": "Vera Vorstand",
    "date": "2026-10-15",
    "discipline": "Luftgewehr 10 m",
    "external": false,
    "from_training": true,
    "id": 10911,
    "membership": 42228,
    "note": "",
    "own_weapon": null,
    "permit_required": false,
    "place": "Luftgewehrstand",
    "source": "training",
    "source_label": "aus dem Training",
    "status": "confirmed",
    "status_label": "bestätigt",
    "weapon_class": "long",
    "weapon_class_label": "Langwaffe"
   },
   {
    "caliber": ".22 lr",
    "competition": false,
    "confirmed_at": "2026-12-02T07:28:07.325909Z",
    "confirmed_by": "Vera Vorstand",
    "date": "2026-10-08",
    "discipline": "KK-Gewehr 50 m",
    "external": false,
    "from_training": true,
    "id": 10906,
    "membership": 42228,
    "note": "",
    "own_weapon": null,
    "permit_required": true,
    "place": "Schießstand am Schützenhaus",
    "source": "training",
    "source_label": "aus dem Training",
    "status": "confirmed",
    "status_label": "bestätigt",
    "weapon_class": "long",
    "weapon_class_label": "Langwaffe"
   }
  ],
  "evaluation": {
   "acquisition": {
    "by_count": false,
    "by_months": false,
    "count": 2,
    "external": 0,
    "gap_ok": false,
    "internal": 2,
    "longest_gap_days": 309,
    "member_12_months": true,
    "months": [
     {
      "count": 0,
      "end": "2026-01-02",
      "start": "2025-12-03"
     },
     {
      "count": 0,
      "end": "2026-02-02",
      "start": "2026-01-03"
     },
     {
      "count": 0,
      "end": "2026-03-02",
      "start": "2026-02-03"
     },
     {
      "count": 0,
      "end": "2026-04-02",
      "start": "2026-03-03"
     },
     {
      "count": 0,
      "end": "2026-05-02",
      "start": "2026-04-03"
     },
     {
      "count": 0,
      "end": "2026-06-02",
      "start": "2026-05-03"
     },
     {
      "count": 0,
      "end": "2026-07-02",
      "start": "2026-06-03"
     },
     {
      "count": 0,
      "end": "2026-08-02",
      "start": "2026-07-03"
     },
     {
      "count": 0,
      "end": "2026-09-02",
      "start": "2026-08-03"
     },
     {
      "count": 0,
      "end": "2026-10-02",
      "start": "2026-09-03"
     },
     {
      "count": 1,
      "end": "2026-11-02",
      "start": "2026-10-03"
     },
     {
      "count": 1,
      "end": "2026-12-02",
      "start": "2026-11-03"
     }
    ],
    "mostly_own_club": true,
    "needed": 18,
    "ok": false
   },
   "member_since": "2020-11-01",
   "on": "2026-12-02",
   "pending": 0,
   "possession": [
    {
     "by_quarters": false,
     "by_six": false,
     "count": 0,
     "label": "Kurzwaffe",
     "ok": false,
     "quarters": [
      {
       "count": 0,
       "end": "2025-03-02",
       "start": "2024-12-03"
      },
      {
       "count": 0,
       "end": "2025-06-02",
       "start": "2025-03-03"
      },
      {
       "count": 0,
       "end": "2025-09-02",
       "start": "2025-06-03"
      },
      {
       "count": 0,
       "end": "2025-12-02",
       "start": "2025-09-03"
      },
      {
       "count": 0,
       "end": "2026-03-02",
       "start": "2025-12-03"
      },
      {
       "count": 0,
       "end": "2026-06-02",
       "start": "2026-03-03"
      },
      {
       "count": 0,
       "end": "2026-09-02",
       "start": "2026-06-03"
      },
      {
       "count": 0,
       "end": "2026-12-02",
       "start": "2026-09-03"
      }
     ],
     "weapon_class": "short",
     "years": [
      {
       "count": 0,
       "end": "2025-12-02",
       "start": "2024-12-03"
      },
      {
       "count": 0,
       "end": "2026-12-02",
       "start": "2025-12-03"
      }
     ]
    },
    {
     "by_quarters": false,
     "by_six": false,
     "count": 2,
     "label": "Langwaffe",
     "ok": false,
     "quarters": [
      {
       "count": 0,
       "end": "2025-03-02",
       "start": "2024-12-03"
      },
      {
       "count": 0,
       "end": "2025-06-02",
       "start": "2025-03-03"
      },
      {
       "count": 0,
       "end": "2025-09-02",
       "start": "2025-06-03"
      },
      {
       "count": 0,
       "end": "2025-12-02",
       "start": "2025-09-03"
      },
      {
       "count": 0,
       "end": "2026-03-02",
       "start": "2025-12-03"
      },
      {
       "count": 0,
       "end": "2026-06-02",
       "start": "2026-03-03"
      },
      {
       "count": 0,
       "end": "2026-09-02",
       "start": "2026-06-03"
      },
      {
       "count": 2,
       "end": "2026-12-02",
       "start": "2026-09-03"
      }
     ],
     "weapon_class": "long",
     "years": [
      {
       "count": 0,
       "end": "2025-12-02",
       "start": "2024-12-03"
      },
      {
       "count": 2,
       "end": "2026-12-02",
       "start": "2025-12-03"
      }
     ]
    }
   ],
   "start_12": "2025-12-03",
   "start_24": "2024-12-03"
  },
  "membership": 42228,
  "name": "Britta Musterfeld"
 },
 {
  "can_edit": true,
  "disciplines": [
   {
    "caliber": "4,5 mm",
    "name": "Luftgewehr",
    "permit_required": false,
    "weapon_class": "long"
   },
   {
    "caliber": "4,5 mm",
    "name": "Luftpistole",
    "permit_required": false,
    "weapon_class": "short"
   },
   {
    "caliber": ".22 lfB",
    "name": "KK-Gewehr",
    "permit_required": true,
    "weapon_class": "long"
   },
   {
    "caliber": ".22 lfB",
    "name": "KK-Pistole",
    "permit_required": true,
    "weapon_class": "short"
   },
   {
    "caliber": ".22 lfB",
    "name": "Sportpistole",
    "permit_required": true,
    "weapon_class": "short"
   },
   {
    "caliber": ".32 S&W long",
    "name": "Zentralfeuerpistole",
    "permit_required": true,
    "weapon_class": "short"
   },
   {
    "caliber": "9 mm Luger",
    "name": "Großkaliber-Pistole",
    "permit_required": true,
    "weapon_class": "short"
   },
   {
    "caliber": ".357 Mag.",
    "name": "Großkaliber-Revolver",
    "permit_required": true,
    "weapon_class": "short"
   },
   {
    "caliber": ".308 Win.",
    "name": "Großkaliber-Gewehr",
    "permit_required": true,
    "weapon_class": "long"
   },
   {
    "caliber": "8x57 IS",
    "name": "Ordonnanzgewehr",
    "permit_required": true,
    "weapon_class": "long"
   },
   {
    "caliber": ".44 Mag.",
    "name": "Unterhebelrepetierer",
    "permit_required": true,
    "weapon_class": "long"
   },
   {
    "caliber": "12/70",
    "name": "Flinte (Trap/Skeet)",
    "permit_required": true,
    "weapon_class": "long"
   },
   {
    "caliber": "",
    "name": "Vorderlader",
    "permit_required": true,
    "weapon_class": "long"
   },
   {
    "caliber": "4,5 mm",
    "name": "Luftgewehr 10 m",
    "permit_required": false,
    "weapon_class": "long"
   },
   {
    "caliber": ".22 lr",
    "name": "KK-Gewehr 50 m",
    "permit_required": true,
    "weapon_class": "long"
   }
  ],
  "entries": [
   {
    "caliber": ".22 lfB",
    "competition": false,
    "confirmed_at": null,
    "confirmed_by": "",
    "date": "2026-12-02",
    "discipline": "KK-Pistole",
    "external": true,
    "from_training": false,
    "id": 10974,
    "membership": 42232,
    "note": "",
    "own_weapon": false,
    "permit_required": true,
    "place": "Schießanlage Beispielhausen",
    "source": "member",
    "source_label": "vom Mitglied gemeldet",
    "status": "reported",
    "status_label": "gemeldet",
    "weapon_class": "short",
    "weapon_class_label": "Kurzwaffe"
   },
   {
    "caliber": ".22 lfB",
    "competition": false,
    "confirmed_at": "2026-12-02T07:28:16.551621Z",
    "confirmed_by": "Vera Vorstand",
    "date": "2026-12-02",
    "discipline": "KK-Pistole",
    "external": false,
    "from_training": false,
    "id": 10973,
    "membership": 42232,
    "note": "",
    "own_weapon": true,
    "permit_required": true,
    "place": "Schießstand am Schützenhaus",
    "source": "board",
    "source_label": "vom Vorstand eingetragen",
    "status": "confirmed",
    "status_label": "bestätigt",
    "weapon_class": "short",
    "weapon_class_label": "Kurzwaffe"
   },
   {
    "caliber": "4,5 mm",
    "competition": false,
    "confirmed_at": "2026-12-02T07:28:07.644866Z",
    "confirmed_by": "Vera Vorstand",
    "date": "2026-11-26",
    "discipline": "Luftgewehr 10 m",
    "external": false,
    "from_training": true,
    "id": 10966,
    "membership": 42232,
    "note": "",
    "own_weapon": null,
    "permit_required": false,
    "place": "Luftgewehrstand",
    "source": "training",
    "source_label": "aus dem Training",
    "status": "confirmed",
    "status_label": "bestätigt",
    "weapon_class": "long",
    "weapon_class_label": "Langwaffe"
   },
   {
    "caliber": "4,5 mm",
    "competition": false,
    "confirmed_at": "2026-12-02T07:28:07.549921Z",
    "confirmed_by": "Vera Vorstand",
    "date": "2026-11-12",
    "discipline": "Luftgewehr 10 m",
    "external": false,
    "from_training": true,
    "id": 10948,
    "membership": 42232,
    "note": "",
    "own_weapon": null,
    "permit_required": false,
    "place": "Luftgewehrstand",
    "source": "training",
    "source_label": "aus dem Training",
    "status": "confirmed",
    "status_label": "bestätigt",
    "weapon_class": "long",
    "weapon_class_label": "Langwaffe"
   },
   {
    "caliber": ".22 lr",
    "competition": false,
    "confirmed_at": "2026-12-02T07:28:07.495970Z",
    "confirmed_by": "Vera Vorstand",
    "date": "2026-11-05",
    "discipline": "KK-Gewehr 50 m",
    "external": false,
    "from_training": true,
    "id": 10938,
    "membership": 42232,
    "note": "",
    "own_weapon": null,
    "permit_required": true,
    "place": "Schießstand am Schützenhaus",
    "source": "training",
    "source_label": "aus dem Training",
    "status": "confirmed",
    "status_label": "bestätigt",
    "weapon_class": "long",
    "weapon_class_label": "Langwaffe"
   },
   {
    "caliber": "4,5 mm",
    "competition": false,
    "confirmed_at": "2026-12-02T07:28:07.463821Z",
    "confirmed_by": "Vera Vorstand",
    "date": "2026-10-29",
    "discipline": "Luftgewehr 10 m",
    "external": false,
    "from_training": true,
    "id": 10932,
    "membership": 42232,
    "note": "",
    "own_weapon": null,
    "permit_required": false,
    "place": "Luftgewehrstand",
    "source": "training",
    "source_label": "aus dem Training",
    "status": "confirmed",
    "status_label": "bestätigt",
    "weapon_class": "long",
    "weapon_class_label": "Langwaffe"
   },
   {
    "caliber": ".22 lr",
    "competition": false,
    "confirmed_at": "2026-12-02T07:28:07.434362Z",
    "confirmed_by": "Vera Vorstand",
    "date": "2026-10-22",
    "discipline": "KK-Gewehr 50 m",
    "external": false,
    "from_training": true,
    "id": 10927,
    "membership": 42232,
    "note": "",
    "own_weapon": null,
    "permit_required": true,
    "place": "Schießstand am Schützenhaus",
    "source": "training",
    "source_label": "aus dem Training",
    "status": "confirmed",
    "status_label": "bestätigt",
    "weapon_class": "long",
    "weapon_class_label": "Langwaffe"
   },
   {
    "caliber": ".22 lr",
    "competition": false,
    "confirmed_at": "2026-12-02T07:28:07.319676Z",
    "confirmed_by": "Vera Vorstand",
    "date": "2026-10-08",
    "discipline": "KK-Gewehr 50 m",
    "external": false,
    "from_training": true,
    "id": 10905,
    "membership": 42232,
    "note": "",
    "own_weapon": null,
    "permit_required": true,
    "place": "Schießstand am Schützenhaus",
    "source": "training",
    "source_label": "aus dem Training",
    "status": "confirmed",
    "status_label": "bestätigt",
    "weapon_class": "long",
    "weapon_class_label": "Langwaffe"
   },
   {
    "caliber": "4,5 mm",
    "competition": false,
    "confirmed_at": "2026-12-02T07:28:07.252675Z",
    "confirmed_by": "Vera Vorstand",
    "date": "2026-10-01",
    "discipline": "Luftgewehr 10 m",
    "external": false,
    "from_training": true,
    "id": 10893,
    "membership": 42232,
    "note": "",
    "own_weapon": null,
    "permit_required": false,
    "place": "Luftgewehrstand",
    "source": "training",
    "source_label": "aus dem Training",
    "status": "confirmed",
    "status_label": "bestätigt",
    "weapon_class": "long",
    "weapon_class_label": "Langwaffe"
   }
  ],
  "evaluation": {
   "acquisition": {
    "by_count": false,
    "by_months": false,
    "count": 4,
    "external": 0,
    "gap_ok": false,
    "internal": 4,
    "longest_gap_days": 309,
    "member_12_months": true,
    "months": [
     {
      "count": 0,
      "end": "2026-01-02",
      "start": "2025-12-03"
     },
     {
      "count": 0,
      "end": "2026-02-02",
      "start": "2026-01-03"
     },
     {
      "count": 0,
      "end": "2026-03-02",
      "start": "2026-02-03"
     },
     {
      "count": 0,
      "end": "2026-04-02",
      "start": "2026-03-03"
     },
     {
      "count": 0,
      "end": "2026-05-02",
      "start": "2026-04-03"
     },
     {
      "count": 0,
      "end": "2026-06-02",
      "start": "2026-05-03"
     },
     {
      "count": 0,
      "end": "2026-07-02",
      "start": "2026-06-03"
     },
     {
      "count": 0,
      "end": "2026-08-02",
      "start": "2026-07-03"
     },
     {
      "count": 0,
      "end": "2026-09-02",
      "start": "2026-08-03"
     },
     {
      "count": 0,
      "end": "2026-10-02",
      "start": "2026-09-03"
     },
     {
      "count": 2,
      "end": "2026-11-02",
      "start": "2026-10-03"
     },
     {
      "count": 2,
      "end": "2026-12-02",
      "start": "2026-11-03"
     }
    ],
    "mostly_own_club": true,
    "needed": 18,
    "ok": false
   },
   "member_since": "2021-04-01",
   "on": "2026-12-02",
   "pending": 1,
   "possession": [
    {
     "by_quarters": false,
     "by_six": false,
     "count": 1,
     "label": "Kurzwaffe",
     "ok": false,
     "quarters": [
      {
       "count": 0,
       "end": "2025-03-02",
       "start": "2024-12-03"
      },
      {
       "count": 0,
       "end": "2025-06-02",
       "start": "2025-03-03"
      },
      {
       "count": 0,
       "end": "2025-09-02",
       "start": "2025-06-03"
      },
      {
       "count": 0,
       "end": "2025-12-02",
       "start": "2025-09-03"
      },
      {
       "count": 0,
       "end": "2026-03-02",
       "start": "2025-12-03"
      },
      {
       "count": 0,
       "end": "2026-06-02",
       "start": "2026-03-03"
      },
      {
       "count": 0,
       "end": "2026-09-02",
       "start": "2026-06-03"
      },
      {
       "count": 1,
       "end": "2026-12-02",
       "start": "2026-09-03"
      }
     ],
     "weapon_class": "short",
     "years": [
      {
       "count": 0,
       "end": "2025-12-02",
       "start": "2024-12-03"
      },
      {
       "count": 1,
       "end": "2026-12-02",
       "start": "2025-12-03"
      }
     ]
    },
    {
     "by_quarters": false,
     "by_six": false,
     "count": 3,
     "label": "Langwaffe",
     "ok": false,
     "quarters": [
      {
       "count": 0,
       "end": "2025-03-02",
       "start": "2024-12-03"
      },
      {
       "count": 0,
       "end": "2025-06-02",
       "start": "2025-03-03"
      },
      {
       "count": 0,
       "end": "2025-09-02",
       "start": "2025-06-03"
      },
      {
       "count": 0,
       "end": "2025-12-02",
       "start": "2025-09-03"
      },
      {
       "count": 0,
       "end": "2026-03-02",
       "start": "2025-12-03"
      },
      {
       "count": 0,
       "end": "2026-06-02",
       "start": "2026-03-03"
      },
      {
       "count": 0,
       "end": "2026-09-02",
       "start": "2026-06-03"
      },
      {
       "count": 3,
       "end": "2026-12-02",
       "start": "2026-09-03"
      }
     ],
     "weapon_class": "long",
     "years": [
      {
       "count": 0,
       "end": "2025-12-02",
       "start": "2024-12-03"
      },
      {
       "count": 3,
       "end": "2026-12-02",
       "start": "2025-12-03"
      }
     ]
    }
   ],
   "start_12": "2025-12-03",
   "start_24": "2024-12-03"
  },
  "membership": 42232,
  "name": "Mia Erdachtberg"
 }
]

export const schiessnachweise: (ShootingOverview)[] = [
 {
  "can_edit": true,
  "disciplines": [
   {
    "caliber": "4,5 mm",
    "name": "Luftgewehr",
    "permit_required": false,
    "weapon_class": "long"
   },
   {
    "caliber": "4,5 mm",
    "name": "Luftpistole",
    "permit_required": false,
    "weapon_class": "short"
   },
   {
    "caliber": ".22 lfB",
    "name": "KK-Gewehr",
    "permit_required": true,
    "weapon_class": "long"
   },
   {
    "caliber": ".22 lfB",
    "name": "KK-Pistole",
    "permit_required": true,
    "weapon_class": "short"
   },
   {
    "caliber": ".22 lfB",
    "name": "Sportpistole",
    "permit_required": true,
    "weapon_class": "short"
   },
   {
    "caliber": ".32 S&W long",
    "name": "Zentralfeuerpistole",
    "permit_required": true,
    "weapon_class": "short"
   },
   {
    "caliber": "9 mm Luger",
    "name": "Großkaliber-Pistole",
    "permit_required": true,
    "weapon_class": "short"
   },
   {
    "caliber": ".357 Mag.",
    "name": "Großkaliber-Revolver",
    "permit_required": true,
    "weapon_class": "short"
   },
   {
    "caliber": ".308 Win.",
    "name": "Großkaliber-Gewehr",
    "permit_required": true,
    "weapon_class": "long"
   },
   {
    "caliber": "8x57 IS",
    "name": "Ordonnanzgewehr",
    "permit_required": true,
    "weapon_class": "long"
   },
   {
    "caliber": ".44 Mag.",
    "name": "Unterhebelrepetierer",
    "permit_required": true,
    "weapon_class": "long"
   },
   {
    "caliber": "12/70",
    "name": "Flinte (Trap/Skeet)",
    "permit_required": true,
    "weapon_class": "long"
   },
   {
    "caliber": "",
    "name": "Vorderlader",
    "permit_required": true,
    "weapon_class": "long"
   },
   {
    "caliber": "4,5 mm",
    "name": "Luftgewehr 10 m",
    "permit_required": false,
    "weapon_class": "long"
   },
   {
    "caliber": ".22 lr",
    "name": "KK-Gewehr 50 m",
    "permit_required": true,
    "weapon_class": "long"
   }
  ],
  "members": [
   {
    "count_24": 4,
    "last": "2026-11-26",
    "membership": 42228,
    "name": "Britta Musterfeld",
    "pending": 0
   },
   {
    "count_24": 5,
    "last": "2026-11-26",
    "membership": 42229,
    "name": "Felix Skizzenbach",
    "pending": 0
   },
   {
    "count_24": 7,
    "last": "2026-11-26",
    "membership": 42235,
    "name": "Ludwig Beispielhoff",
    "pending": 0
   },
   {
    "count_24": 8,
    "last": "2026-12-02",
    "membership": 42232,
    "name": "Mia Erdachtberg",
    "pending": 1
   },
   {
    "count_24": 4,
    "last": "2026-11-12",
    "membership": 42225,
    "name": "Mia Fiktiwski",
    "pending": 0
   },
   {
    "count_24": 7,
    "last": "2026-11-26",
    "membership": 42226,
    "name": "Nils Exemplarius",
    "pending": 0
   },
   {
    "count_24": 8,
    "last": "2026-11-26",
    "membership": 42234,
    "name": "Nils Modellhaus",
    "pending": 0
   },
   {
    "count_24": 4,
    "last": "2026-11-19",
    "membership": 42223,
    "name": "Nils Musterkötter",
    "pending": 0
   },
   {
    "count_24": 6,
    "last": "2026-11-26",
    "membership": 42233,
    "name": "Nils Probst-Erfunden",
    "pending": 0
   },
   {
    "count_24": 6,
    "last": "2026-11-26",
    "membership": 42224,
    "name": "Nora Beispielhoff",
    "pending": 0
   },
   {
    "count_24": 6,
    "last": "2026-11-26",
    "membership": 42236,
    "name": "Robert Exemplarius",
    "pending": 0
   },
   {
    "count_24": 5,
    "last": "2026-11-26",
    "membership": 42231,
    "name": "Timo Probst-Erfunden",
    "pending": 0
   },
   {
    "count_24": 7,
    "last": "2026-11-19",
    "membership": 42227,
    "name": "Viktor Simulanski",
    "pending": 0
   },
   {
    "count_24": 4,
    "last": "2026-11-26",
    "membership": 42230,
    "name": "Walter Annahmer",
    "pending": 0
   }
  ],
  "reported": [
   {
    "caliber": ".22 lfB",
    "competition": false,
    "confirmed_at": null,
    "confirmed_by": "",
    "date": "2026-12-02",
    "discipline": "KK-Pistole",
    "external": true,
    "from_training": false,
    "id": 10974,
    "membership": 42232,
    "name": "Mia Erdachtberg",
    "note": "",
    "own_weapon": false,
    "permit_required": true,
    "place": "Schießanlage Beispielhausen",
    "source": "member",
    "source_label": "vom Mitglied gemeldet",
    "status": "reported",
    "status_label": "gemeldet",
    "weapon_class": "short",
    "weapon_class_label": "Kurzwaffe"
   }
  ]
 }
]
