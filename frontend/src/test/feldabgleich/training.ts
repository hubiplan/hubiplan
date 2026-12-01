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
    "date": "2026-12-06",
    "ends_at": "21:00",
    "event": 2206,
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
  "end": "2027-06-19",
  "members": [
   {
    "count": 8,
    "membership": 20724,
    "name": "Nils Modellhaus",
    "share": 73
   },
   {
    "count": 7,
    "membership": 20725,
    "name": "Ludwig Beispielhoff",
    "share": 64
   },
   {
    "count": 7,
    "membership": 20722,
    "name": "Mia Erdachtberg",
    "share": 64
   },
   {
    "count": 7,
    "membership": 20716,
    "name": "Nils Exemplarius",
    "share": 64
   },
   {
    "count": 7,
    "membership": 20717,
    "name": "Viktor Simulanski",
    "share": 64
   },
   {
    "count": 6,
    "membership": 20723,
    "name": "Nils Probst-Erfunden",
    "share": 55
   },
   {
    "count": 6,
    "membership": 20714,
    "name": "Nora Beispielhoff",
    "share": 55
   },
   {
    "count": 6,
    "membership": 20726,
    "name": "Robert Exemplarius",
    "share": 55
   },
   {
    "count": 5,
    "membership": 20719,
    "name": "Felix Skizzenbach",
    "share": 45
   },
   {
    "count": 5,
    "membership": 20721,
    "name": "Timo Probst-Erfunden",
    "share": 45
   },
   {
    "count": 4,
    "membership": 20718,
    "name": "Britta Musterfeld",
    "share": 36
   },
   {
    "count": 4,
    "membership": 20715,
    "name": "Mia Fiktiwski",
    "share": 36
   },
   {
    "count": 4,
    "membership": 20713,
    "name": "Nils Musterkötter",
    "share": 36
   },
   {
    "count": 4,
    "membership": 20720,
    "name": "Walter Annahmer",
    "share": 36
   }
  ],
  "sessions": [
   {
    "caliber": "4,5 mm",
    "checkin_open": false,
    "count": 6,
    "date": "2026-10-01",
    "department": null,
    "department_name": "",
    "discipline": "Luftgewehr 10 m",
    "ends_at": "21:00",
    "event": null,
    "hours": 2,
    "id": 909,
    "kind": "training",
    "kind_label": "Training",
    "leader": "Vera Vorstand",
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
    "checkin_open": false,
    "count": 11,
    "date": "2026-10-08",
    "department": null,
    "department_name": "",
    "discipline": "KK-Gewehr 50 m",
    "ends_at": "21:00",
    "event": null,
    "hours": 2,
    "id": 910,
    "kind": "training",
    "kind_label": "Training",
    "leader": "Vera Vorstand",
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
    "checkin_open": false,
    "count": 8,
    "date": "2026-10-15",
    "department": null,
    "department_name": "",
    "discipline": "Luftgewehr 10 m",
    "ends_at": "21:00",
    "event": null,
    "hours": 2,
    "id": 911,
    "kind": "training",
    "kind_label": "Training",
    "leader": "Vera Vorstand",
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
    "checkin_open": false,
    "count": 10,
    "date": "2026-10-22",
    "department": null,
    "department_name": "",
    "discipline": "KK-Gewehr 50 m",
    "ends_at": "21:00",
    "event": null,
    "hours": 2,
    "id": 912,
    "kind": "training",
    "kind_label": "Training",
    "leader": "Vera Vorstand",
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
    "checkin_open": false,
    "count": 6,
    "date": "2026-10-29",
    "department": null,
    "department_name": "",
    "discipline": "Luftgewehr 10 m",
    "ends_at": "21:00",
    "event": null,
    "hours": 2,
    "id": 913,
    "kind": "training",
    "kind_label": "Training",
    "leader": "Vera Vorstand",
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
    "checkin_open": false,
    "count": 10,
    "date": "2026-11-05",
    "department": null,
    "department_name": "",
    "discipline": "KK-Gewehr 50 m",
    "ends_at": "21:00",
    "event": null,
    "hours": 2,
    "id": 914,
    "kind": "training",
    "kind_label": "Training",
    "leader": "Vera Vorstand",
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
    "checkin_open": false,
    "count": 10,
    "date": "2026-11-12",
    "department": null,
    "department_name": "",
    "discipline": "Luftgewehr 10 m",
    "ends_at": "21:00",
    "event": null,
    "hours": 2,
    "id": 915,
    "kind": "training",
    "kind_label": "Training",
    "leader": "Vera Vorstand",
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
    "checkin_open": false,
    "count": 8,
    "date": "2026-11-19",
    "department": null,
    "department_name": "",
    "discipline": "KK-Gewehr 50 m",
    "ends_at": "21:00",
    "event": null,
    "hours": 2,
    "id": 916,
    "kind": "training",
    "kind_label": "Training",
    "leader": "Vera Vorstand",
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
    "checkin_open": false,
    "count": 11,
    "date": "2026-11-26",
    "department": null,
    "department_name": "",
    "discipline": "Luftgewehr 10 m",
    "ends_at": "21:00",
    "event": null,
    "hours": 2,
    "id": 917,
    "kind": "training",
    "kind_label": "Training",
    "leader": "Vera Vorstand",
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
    "checkin_open": false,
    "count": 0,
    "date": "2026-12-03",
    "department": null,
    "department_name": "",
    "discipline": "KK-Gewehr 50 m",
    "ends_at": "21:00",
    "event": null,
    "hours": 2,
    "id": 918,
    "kind": "training",
    "kind_label": "Training",
    "leader": "Vera Vorstand",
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
    "checkin_open": false,
    "count": 0,
    "date": "2026-12-04",
    "department": null,
    "department_name": "",
    "discipline": "",
    "ends_at": "21:00",
    "event": 2205,
    "hours": 2,
    "id": 919,
    "kind": "practice",
    "kind_label": "Übungsabend",
    "leader": "",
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
  "start": "2026-05-15",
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
    "last_name": "Annahmer",
    "membership": 20797,
    "name": "Anke Annahmer",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Carsten",
    "last_name": "Annahmer",
    "membership": 20883,
    "name": "Carsten Annahmer",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Dennis",
    "last_name": "Annahmer",
    "membership": 20752,
    "name": "Dennis Annahmer",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Emil",
    "last_name": "Annahmer",
    "membership": 20702,
    "name": "Emil Annahmer",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Hannes",
    "last_name": "Annahmer",
    "membership": 20787,
    "name": "Hannes Annahmer",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Jakob",
    "last_name": "Annahmer",
    "membership": 20706,
    "name": "Jakob Annahmer",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Kurt",
    "last_name": "Annahmer",
    "membership": 20806,
    "name": "Kurt Annahmer",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Nils",
    "last_name": "Annahmer",
    "membership": 20761,
    "name": "Nils Annahmer",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Theresa",
    "last_name": "Annahmer",
    "membership": 20709,
    "name": "Theresa Annahmer",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Ulrich",
    "last_name": "Annahmer",
    "membership": 20735,
    "name": "Ulrich Annahmer",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Ulrich",
    "last_name": "Annahmer",
    "membership": 20736,
    "name": "Ulrich Annahmer",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Viktor",
    "last_name": "Annahmer",
    "membership": 20812,
    "name": "Viktor Annahmer",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Viktor",
    "last_name": "Annahmer",
    "membership": 20878,
    "name": "Viktor Annahmer",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Viktor",
    "last_name": "Annahmer",
    "membership": 20893,
    "name": "Viktor Annahmer",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Walter",
    "last_name": "Annahmer",
    "membership": 20720,
    "name": "Walter Annahmer",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Bruno",
    "last_name": "Ausdenk",
    "membership": 20755,
    "name": "Bruno Ausdenk",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Carsten",
    "last_name": "Ausdenk",
    "membership": 20801,
    "name": "Carsten Ausdenk",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Felix",
    "last_name": "Ausdenk",
    "membership": 20739,
    "name": "Felix Ausdenk",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Greta",
    "last_name": "Ausdenk",
    "membership": 20711,
    "name": "Greta Ausdenk",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Luise",
    "last_name": "Ausdenk",
    "membership": 20799,
    "name": "Luise Ausdenk",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Albert",
    "last_name": "Ausgedachtler",
    "membership": 20712,
    "name": "Albert Ausgedachtler",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Bruno",
    "last_name": "Ausgedachtler",
    "membership": 20841,
    "name": "Bruno Ausgedachtler",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Carsten",
    "last_name": "Ausgedachtler",
    "membership": 20705,
    "name": "Carsten Ausgedachtler",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Carsten",
    "last_name": "Ausgedachtler",
    "membership": 20754,
    "name": "Carsten Ausgedachtler",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Dennis",
    "last_name": "Ausgedachtler",
    "membership": 20810,
    "name": "Dennis Ausgedachtler",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Hanna",
    "last_name": "Ausgedachtler",
    "membership": 20874,
    "name": "Hanna Ausgedachtler",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Hannes",
    "last_name": "Ausgedachtler",
    "membership": 20749,
    "name": "Hannes Ausgedachtler",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Hannes",
    "last_name": "Ausgedachtler",
    "membership": 20864,
    "name": "Hannes Ausgedachtler",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Ida",
    "last_name": "Ausgedachtler",
    "membership": 20694,
    "name": "Ida Ausgedachtler",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Klara",
    "last_name": "Ausgedachtler",
    "membership": 20738,
    "name": "Klara Ausgedachtler",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Kurt",
    "last_name": "Ausgedachtler",
    "membership": 20868,
    "name": "Kurt Ausgedachtler",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Paula",
    "last_name": "Ausgedachtler",
    "membership": 20780,
    "name": "Paula Ausgedachtler",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Sven",
    "last_name": "Ausgedachtler",
    "membership": 20896,
    "name": "Sven Ausgedachtler",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Walter",
    "last_name": "Ausgedachtler",
    "membership": 20700,
    "name": "Walter Ausgedachtler",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Bruno",
    "last_name": "Beispielhoff",
    "membership": 20891,
    "name": "Bruno Beispielhoff",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Dennis",
    "last_name": "Beispielhoff",
    "membership": 20830,
    "name": "Dennis Beispielhoff",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Frieda",
    "last_name": "Beispielhoff",
    "membership": 20777,
    "name": "Frieda Beispielhoff",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Hannes",
    "last_name": "Beispielhoff",
    "membership": 20763,
    "name": "Hannes Beispielhoff",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Klara",
    "last_name": "Beispielhoff",
    "membership": 20853,
    "name": "Klara Beispielhoff",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Klara",
    "last_name": "Beispielhoff",
    "membership": 20882,
    "name": "Klara Beispielhoff",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Ludwig",
    "last_name": "Beispielhoff",
    "membership": 20725,
    "name": "Ludwig Beispielhoff",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Nora",
    "last_name": "Beispielhoff",
    "membership": 20714,
    "name": "Nora Beispielhoff",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Oskar",
    "last_name": "Beispielhoff",
    "membership": 20795,
    "name": "Oskar Beispielhoff",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Paul",
    "last_name": "Beispielhoff",
    "membership": 20728,
    "name": "Paul Beispielhoff",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Robert",
    "last_name": "Beispielhoff",
    "membership": 20900,
    "name": "Robert Beispielhoff",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Sven",
    "last_name": "Beispielhoff",
    "membership": 20894,
    "name": "Sven Beispielhoff",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Yannick",
    "last_name": "Beispielhoff",
    "membership": 20782,
    "name": "Yannick Beispielhoff",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Anke",
    "last_name": "Entwurfner",
    "membership": 20910,
    "name": "Anke Entwurfner",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Carsten",
    "last_name": "Entwurfner",
    "membership": 20875,
    "name": "Carsten Entwurfner",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Jakob",
    "last_name": "Entwurfner",
    "membership": 20753,
    "name": "Jakob Entwurfner",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Nils",
    "last_name": "Entwurfner",
    "membership": 20805,
    "name": "Nils Entwurfner",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Oskar",
    "last_name": "Entwurfner",
    "membership": 20697,
    "name": "Oskar Entwurfner",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Paul",
    "last_name": "Entwurfner",
    "membership": 20825,
    "name": "Paul Entwurfner",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Rita",
    "last_name": "Entwurfner",
    "membership": 20773,
    "name": "Rita Entwurfner",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Sven",
    "last_name": "Entwurfner",
    "membership": 20879,
    "name": "Sven Entwurfner",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Ulrich",
    "last_name": "Entwurfner",
    "membership": 20737,
    "name": "Ulrich Entwurfner",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Gregor",
    "last_name": "Erdachtberg",
    "membership": 20838,
    "name": "Gregor Erdachtberg",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Hannes",
    "last_name": "Erdachtberg",
    "membership": 20804,
    "name": "Hannes Erdachtberg",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Hannes",
    "last_name": "Erdachtberg",
    "membership": 20808,
    "name": "Hannes Erdachtberg",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Mia",
    "last_name": "Erdachtberg",
    "membership": 20722,
    "name": "Mia Erdachtberg",
    "present": true,
    "shooting": true,
    "shooting_open": false,
    "source": "hand"
   },
   {
    "first_name": "Felix",
    "last_name": "Exemplarius",
    "membership": 20779,
    "name": "Felix Exemplarius",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Hanna",
    "last_name": "Exemplarius",
    "membership": 20758,
    "name": "Hanna Exemplarius",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Hanna",
    "last_name": "Exemplarius",
    "membership": 20855,
    "name": "Hanna Exemplarius",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Hannes",
    "last_name": "Exemplarius",
    "membership": 20707,
    "name": "Hannes Exemplarius",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Jakob",
    "last_name": "Exemplarius",
    "membership": 20899,
    "name": "Jakob Exemplarius",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Malte",
    "last_name": "Exemplarius",
    "membership": 20831,
    "name": "Malte Exemplarius",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Nils",
    "last_name": "Exemplarius",
    "membership": 20716,
    "name": "Nils Exemplarius",
    "present": true,
    "shooting": true,
    "shooting_open": false,
    "source": "hand"
   },
   {
    "first_name": "Robert",
    "last_name": "Exemplarius",
    "membership": 20726,
    "name": "Robert Exemplarius",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Sven",
    "last_name": "Exemplarius",
    "membership": 20731,
    "name": "Sven Exemplarius",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Sven",
    "last_name": "Exemplarius",
    "membership": 20824,
    "name": "Sven Exemplarius",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Bruno",
    "last_name": "Fiktiwski",
    "membership": 20837,
    "name": "Bruno Fiktiwski",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Carsten",
    "last_name": "Fiktiwski",
    "membership": 20747,
    "name": "Carsten Fiktiwski",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Dana",
    "last_name": "Fiktiwski",
    "membership": 20767,
    "name": "Dana Fiktiwski",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Felix",
    "last_name": "Fiktiwski",
    "membership": 20817,
    "name": "Felix Fiktiwski",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Ingo",
    "last_name": "Fiktiwski",
    "membership": 20866,
    "name": "Ingo Fiktiwski",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Jakob",
    "last_name": "Fiktiwski",
    "membership": 20809,
    "name": "Jakob Fiktiwski",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Jakob",
    "last_name": "Fiktiwski",
    "membership": 20895,
    "name": "Jakob Fiktiwski",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Mia",
    "last_name": "Fiktiwski",
    "membership": 20715,
    "name": "Mia Fiktiwski",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Paul",
    "last_name": "Fiktiwski",
    "membership": 20821,
    "name": "Paul Fiktiwski",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Rita",
    "last_name": "Fiktiwski",
    "membership": 20889,
    "name": "Rita Fiktiwski",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Robert",
    "last_name": "Fiktiwski",
    "membership": 20815,
    "name": "Robert Fiktiwski",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Viktor",
    "last_name": "Fiktiwski",
    "membership": 20757,
    "name": "Viktor Fiktiwski",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Karl",
    "last_name": "Kassenprüfer",
    "membership": 20912,
    "name": "Karl Kassenprüfer",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Albert",
    "last_name": "Modellhaus",
    "membership": 20775,
    "name": "Albert Modellhaus",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Carsten",
    "last_name": "Modellhaus",
    "membership": 20861,
    "name": "Carsten Modellhaus",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Gregor",
    "last_name": "Modellhaus",
    "membership": 20776,
    "name": "Gregor Modellhaus",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Gregor",
    "last_name": "Modellhaus",
    "membership": 20881,
    "name": "Gregor Modellhaus",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Hannes",
    "last_name": "Modellhaus",
    "membership": 20833,
    "name": "Hannes Modellhaus",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Ingo",
    "last_name": "Modellhaus",
    "membership": 20785,
    "name": "Ingo Modellhaus",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Nils",
    "last_name": "Modellhaus",
    "membership": 20724,
    "name": "Nils Modellhaus",
    "present": true,
    "shooting": true,
    "shooting_open": false,
    "source": "hand"
   },
   {
    "first_name": "Oskar",
    "last_name": "Modellhaus",
    "membership": 20885,
    "name": "Oskar Modellhaus",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Robert",
    "last_name": "Modellhaus",
    "membership": 20908,
    "name": "Robert Modellhaus",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Viktor",
    "last_name": "Modellhaus",
    "membership": 20876,
    "name": "Viktor Modellhaus",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Britta",
    "last_name": "Musterfeld",
    "membership": 20718,
    "name": "Britta Musterfeld",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Britta",
    "last_name": "Musterfeld",
    "membership": 20789,
    "name": "Britta Musterfeld",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Carsten",
    "last_name": "Musterfeld",
    "membership": 20790,
    "name": "Carsten Musterfeld",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Felix",
    "last_name": "Musterfeld",
    "membership": 20793,
    "name": "Felix Musterfeld",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Frieda",
    "last_name": "Musterfeld",
    "membership": 20850,
    "name": "Frieda Musterfeld",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Greta",
    "last_name": "Musterfeld",
    "membership": 20781,
    "name": "Greta Musterfeld",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Mia",
    "last_name": "Musterfeld",
    "membership": 20744,
    "name": "Mia Musterfeld",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Anke",
    "last_name": "Musterkötter",
    "membership": 20823,
    "name": "Anke Musterkötter",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Britta",
    "last_name": "Musterkötter",
    "membership": 20849,
    "name": "Britta Musterkötter",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Carsten",
    "last_name": "Musterkötter",
    "membership": 20854,
    "name": "Carsten Musterkötter",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Dana",
    "last_name": "Musterkötter",
    "membership": 20860,
    "name": "Dana Musterkötter",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Eva",
    "last_name": "Musterkötter",
    "membership": 20836,
    "name": "Eva Musterkötter",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Ida",
    "last_name": "Musterkötter",
    "membership": 20796,
    "name": "Ida Musterkötter",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Julia",
    "last_name": "Musterkötter",
    "membership": 20756,
    "name": "Julia Musterkötter",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Kurt",
    "last_name": "Musterkötter",
    "membership": 20909,
    "name": "Kurt Musterkötter",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Malte",
    "last_name": "Musterkötter",
    "membership": 20743,
    "name": "Malte Musterkötter",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Malte",
    "last_name": "Musterkötter",
    "membership": 20798,
    "name": "Malte Musterkötter",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Nils",
    "last_name": "Musterkötter",
    "membership": 20713,
    "name": "Nils Musterkötter",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Nils",
    "last_name": "Musterkötter",
    "membership": 20826,
    "name": "Nils Musterkötter",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Nora",
    "last_name": "Musterkötter",
    "membership": 20762,
    "name": "Nora Musterkötter",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Paul",
    "last_name": "Musterkötter",
    "membership": 20839,
    "name": "Paul Musterkötter",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Rita",
    "last_name": "Musterkötter",
    "membership": 20818,
    "name": "Rita Musterkötter",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Sven",
    "last_name": "Musterkötter",
    "membership": 20733,
    "name": "Sven Musterkötter",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Theresa",
    "last_name": "Musterkötter",
    "membership": 20729,
    "name": "Theresa Musterkötter",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Anke",
    "last_name": "Platzhalter-Berg",
    "membership": 20904,
    "name": "Anke Platzhalter-Berg",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Emil",
    "last_name": "Platzhalter-Berg",
    "membership": 20819,
    "name": "Emil Platzhalter-Berg",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Felix",
    "last_name": "Platzhalter-Berg",
    "membership": 20865,
    "name": "Felix Platzhalter-Berg",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Gregor",
    "last_name": "Platzhalter-Berg",
    "membership": 20742,
    "name": "Gregor Platzhalter-Berg",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Gregor",
    "last_name": "Platzhalter-Berg",
    "membership": 20807,
    "name": "Gregor Platzhalter-Berg",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Klara",
    "last_name": "Platzhalter-Berg",
    "membership": 20863,
    "name": "Klara Platzhalter-Berg",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Malte",
    "last_name": "Platzhalter-Berg",
    "membership": 20764,
    "name": "Malte Platzhalter-Berg",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Viktor",
    "last_name": "Platzhalter-Berg",
    "membership": 20869,
    "name": "Viktor Platzhalter-Berg",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Walter",
    "last_name": "Platzhalter-Berg",
    "membership": 20692,
    "name": "Walter Platzhalter-Berg",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Albert",
    "last_name": "Probandt",
    "membership": 20708,
    "name": "Albert Probandt",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Britta",
    "last_name": "Probandt",
    "membership": 20800,
    "name": "Britta Probandt",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Eva",
    "last_name": "Probandt",
    "membership": 20696,
    "name": "Eva Probandt",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Hannes",
    "last_name": "Probandt",
    "membership": 20903,
    "name": "Hannes Probandt",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Ida",
    "last_name": "Probandt",
    "membership": 20786,
    "name": "Ida Probandt",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Ingo",
    "last_name": "Probandt",
    "membership": 20770,
    "name": "Ingo Probandt",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Ingo",
    "last_name": "Probandt",
    "membership": 20892,
    "name": "Ingo Probandt",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Klara",
    "last_name": "Probandt",
    "membership": 20750,
    "name": "Klara Probandt",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Klara",
    "last_name": "Probandt",
    "membership": 20792,
    "name": "Klara Probandt",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Nils",
    "last_name": "Probandt",
    "membership": 20783,
    "name": "Nils Probandt",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Timo",
    "last_name": "Probandt",
    "membership": 20732,
    "name": "Timo Probandt",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Timo",
    "last_name": "Probandt",
    "membership": 20829,
    "name": "Timo Probandt",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Ulrich",
    "last_name": "Probandt",
    "membership": 20771,
    "name": "Ulrich Probandt",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Dennis",
    "last_name": "Probst-Erfunden",
    "membership": 20902,
    "name": "Dennis Probst-Erfunden",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Julia",
    "last_name": "Probst-Erfunden",
    "membership": 20890,
    "name": "Julia Probst-Erfunden",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Luise",
    "last_name": "Probst-Erfunden",
    "membership": 20870,
    "name": "Luise Probst-Erfunden",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Malte",
    "last_name": "Probst-Erfunden",
    "membership": 20844,
    "name": "Malte Probst-Erfunden",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Nils",
    "last_name": "Probst-Erfunden",
    "membership": 20723,
    "name": "Nils Probst-Erfunden",
    "present": true,
    "shooting": true,
    "shooting_open": false,
    "source": "hand"
   },
   {
    "first_name": "Nils",
    "last_name": "Probst-Erfunden",
    "membership": 20814,
    "name": "Nils Probst-Erfunden",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Timo",
    "last_name": "Probst-Erfunden",
    "membership": 20721,
    "name": "Timo Probst-Erfunden",
    "present": true,
    "shooting": true,
    "shooting_open": false,
    "source": "hand"
   },
   {
    "first_name": "Viktor",
    "last_name": "Probst-Erfunden",
    "membership": 20701,
    "name": "Viktor Probst-Erfunden",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Albert",
    "last_name": "Pseudonymer",
    "membership": 20698,
    "name": "Albert Pseudonymer",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Albert",
    "last_name": "Pseudonymer",
    "membership": 20905,
    "name": "Albert Pseudonymer",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Dennis",
    "last_name": "Pseudonymer",
    "membership": 20727,
    "name": "Dennis Pseudonymer",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Jakob",
    "last_name": "Pseudonymer",
    "membership": 20703,
    "name": "Jakob Pseudonymer",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Jakob",
    "last_name": "Pseudonymer",
    "membership": 20704,
    "name": "Jakob Pseudonymer",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Kurt",
    "last_name": "Pseudonymer",
    "membership": 20840,
    "name": "Kurt Pseudonymer",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Rita",
    "last_name": "Pseudonymer",
    "membership": 20857,
    "name": "Rita Pseudonymer",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Viktor",
    "last_name": "Pseudonymer",
    "membership": 20710,
    "name": "Viktor Pseudonymer",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Yannick",
    "last_name": "Pseudonymer",
    "membership": 20843,
    "name": "Yannick Pseudonymer",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Albert",
    "last_name": "Schablonenkamp",
    "membership": 20834,
    "name": "Albert Schablonenkamp",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Carsten",
    "last_name": "Schablonenkamp",
    "membership": 20827,
    "name": "Carsten Schablonenkamp",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Frieda",
    "last_name": "Schablonenkamp",
    "membership": 20842,
    "name": "Frieda Schablonenkamp",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Frieda",
    "last_name": "Schablonenkamp",
    "membership": 20888,
    "name": "Frieda Schablonenkamp",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Gregor",
    "last_name": "Schablonenkamp",
    "membership": 20847,
    "name": "Gregor Schablonenkamp",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Ingo",
    "last_name": "Schablonenkamp",
    "membership": 20791,
    "name": "Ingo Schablonenkamp",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Jakob",
    "last_name": "Schablonenkamp",
    "membership": 20695,
    "name": "Jakob Schablonenkamp",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Jakob",
    "last_name": "Schablonenkamp",
    "membership": 20884,
    "name": "Jakob Schablonenkamp",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Ludwig",
    "last_name": "Schablonenkamp",
    "membership": 20778,
    "name": "Ludwig Schablonenkamp",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Ludwig",
    "last_name": "Schablonenkamp",
    "membership": 20802,
    "name": "Ludwig Schablonenkamp",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Malte",
    "last_name": "Schablonenkamp",
    "membership": 20788,
    "name": "Malte Schablonenkamp",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Mia",
    "last_name": "Schablonenkamp",
    "membership": 20740,
    "name": "Mia Schablonenkamp",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Nora",
    "last_name": "Schablonenkamp",
    "membership": 20816,
    "name": "Nora Schablonenkamp",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Oskar",
    "last_name": "Schablonenkamp",
    "membership": 20901,
    "name": "Oskar Schablonenkamp",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Theresa",
    "last_name": "Schablonenkamp",
    "membership": 20746,
    "name": "Theresa Schablonenkamp",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Sonja",
    "last_name": "Schreiber",
    "membership": 20913,
    "name": "Sonja Schreiber",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Albert",
    "last_name": "Simulanski",
    "membership": 20886,
    "name": "Albert Simulanski",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Anke",
    "last_name": "Simulanski",
    "membership": 20845,
    "name": "Anke Simulanski",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Bruno",
    "last_name": "Simulanski",
    "membership": 20772,
    "name": "Bruno Simulanski",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Carsten",
    "last_name": "Simulanski",
    "membership": 20811,
    "name": "Carsten Simulanski",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Emil",
    "last_name": "Simulanski",
    "membership": 20765,
    "name": "Emil Simulanski",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Emil",
    "last_name": "Simulanski",
    "membership": 20862,
    "name": "Emil Simulanski",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Emil",
    "last_name": "Simulanski",
    "membership": 20898,
    "name": "Emil Simulanski",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Felix",
    "last_name": "Simulanski",
    "membership": 20759,
    "name": "Felix Simulanski",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Hanna",
    "last_name": "Simulanski",
    "membership": 20693,
    "name": "Hanna Simulanski",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Hannes",
    "last_name": "Simulanski",
    "membership": 20822,
    "name": "Hannes Simulanski",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Hannes",
    "last_name": "Simulanski",
    "membership": 20852,
    "name": "Hannes Simulanski",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Klara",
    "last_name": "Simulanski",
    "membership": 20784,
    "name": "Klara Simulanski",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Ludwig",
    "last_name": "Simulanski",
    "membership": 20751,
    "name": "Ludwig Simulanski",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Sven",
    "last_name": "Simulanski",
    "membership": 20835,
    "name": "Sven Simulanski",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Viktor",
    "last_name": "Simulanski",
    "membership": 20717,
    "name": "Viktor Simulanski",
    "present": true,
    "shooting": true,
    "shooting_open": false,
    "source": "hand"
   },
   {
    "first_name": "Bruno",
    "last_name": "Skizzenbach",
    "membership": 20760,
    "name": "Bruno Skizzenbach",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Felix",
    "last_name": "Skizzenbach",
    "membership": 20719,
    "name": "Felix Skizzenbach",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Gregor",
    "last_name": "Skizzenbach",
    "membership": 20768,
    "name": "Gregor Skizzenbach",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Julia",
    "last_name": "Skizzenbach",
    "membership": 20820,
    "name": "Julia Skizzenbach",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Ludwig",
    "last_name": "Skizzenbach",
    "membership": 20734,
    "name": "Ludwig Skizzenbach",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Timo",
    "last_name": "Skizzenbach",
    "membership": 20906,
    "name": "Timo Skizzenbach",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Gregor",
    "last_name": "Testermann",
    "membership": 20859,
    "name": "Gregor Testermann",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Hannes",
    "last_name": "Testermann",
    "membership": 20813,
    "name": "Hannes Testermann",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Klara",
    "last_name": "Testermann",
    "membership": 20873,
    "name": "Klara Testermann",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Nils",
    "last_name": "Testermann",
    "membership": 20774,
    "name": "Nils Testermann",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Nora",
    "last_name": "Testermann",
    "membership": 20872,
    "name": "Nora Testermann",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Oskar",
    "last_name": "Testermann",
    "membership": 20748,
    "name": "Oskar Testermann",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Paula",
    "last_name": "Testermann",
    "membership": 20828,
    "name": "Paula Testermann",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Svenja",
    "last_name": "Testermann",
    "membership": 20794,
    "name": "Svenja Testermann",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Walter",
    "last_name": "Testermann",
    "membership": 20856,
    "name": "Walter Testermann",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Dennis",
    "last_name": "Vorlagenberg",
    "membership": 20848,
    "name": "Dennis Vorlagenberg",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Ida",
    "last_name": "Vorlagenberg",
    "membership": 20832,
    "name": "Ida Vorlagenberg",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Klara",
    "last_name": "Vorlagenberg",
    "membership": 20769,
    "name": "Klara Vorlagenberg",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Ludwig",
    "last_name": "Vorlagenberg",
    "membership": 20897,
    "name": "Ludwig Vorlagenberg",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Luise",
    "last_name": "Vorlagenberg",
    "membership": 20766,
    "name": "Luise Vorlagenberg",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Oskar",
    "last_name": "Vorlagenberg",
    "membership": 20730,
    "name": "Oskar Vorlagenberg",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Oskar",
    "last_name": "Vorlagenberg",
    "membership": 20851,
    "name": "Oskar Vorlagenberg",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Sven",
    "last_name": "Vorlagenberg",
    "membership": 20858,
    "name": "Sven Vorlagenberg",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Ulrich",
    "last_name": "Vorlagenberg",
    "membership": 20846,
    "name": "Ulrich Vorlagenberg",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Vera",
    "last_name": "Vorstand",
    "membership": 20911,
    "name": "Vera Vorstand",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   }
  ],
  "caliber": "4,5 mm",
  "can_edit": true,
  "checkin_open": false,
  "checkin_possible": false,
  "count": 6,
  "date": "2026-10-01",
  "department": null,
  "department_name": "",
  "discipline": "Luftgewehr 10 m",
  "ends_at": "21:00",
  "event": null,
  "hours": 2,
  "id": 909,
  "kind": "training",
  "kind_label": "Training",
  "leader": "Vera Vorstand",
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
    "last_name": "Annahmer",
    "membership": 20797,
    "name": "Anke Annahmer",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Carsten",
    "last_name": "Annahmer",
    "membership": 20883,
    "name": "Carsten Annahmer",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Dennis",
    "last_name": "Annahmer",
    "membership": 20752,
    "name": "Dennis Annahmer",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Emil",
    "last_name": "Annahmer",
    "membership": 20702,
    "name": "Emil Annahmer",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Hannes",
    "last_name": "Annahmer",
    "membership": 20787,
    "name": "Hannes Annahmer",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Jakob",
    "last_name": "Annahmer",
    "membership": 20706,
    "name": "Jakob Annahmer",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Kurt",
    "last_name": "Annahmer",
    "membership": 20806,
    "name": "Kurt Annahmer",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Nils",
    "last_name": "Annahmer",
    "membership": 20761,
    "name": "Nils Annahmer",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Theresa",
    "last_name": "Annahmer",
    "membership": 20709,
    "name": "Theresa Annahmer",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Ulrich",
    "last_name": "Annahmer",
    "membership": 20735,
    "name": "Ulrich Annahmer",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Ulrich",
    "last_name": "Annahmer",
    "membership": 20736,
    "name": "Ulrich Annahmer",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Viktor",
    "last_name": "Annahmer",
    "membership": 20812,
    "name": "Viktor Annahmer",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Viktor",
    "last_name": "Annahmer",
    "membership": 20878,
    "name": "Viktor Annahmer",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Viktor",
    "last_name": "Annahmer",
    "membership": 20893,
    "name": "Viktor Annahmer",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Walter",
    "last_name": "Annahmer",
    "membership": 20720,
    "name": "Walter Annahmer",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Bruno",
    "last_name": "Ausdenk",
    "membership": 20755,
    "name": "Bruno Ausdenk",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Carsten",
    "last_name": "Ausdenk",
    "membership": 20801,
    "name": "Carsten Ausdenk",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Felix",
    "last_name": "Ausdenk",
    "membership": 20739,
    "name": "Felix Ausdenk",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Greta",
    "last_name": "Ausdenk",
    "membership": 20711,
    "name": "Greta Ausdenk",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Luise",
    "last_name": "Ausdenk",
    "membership": 20799,
    "name": "Luise Ausdenk",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Albert",
    "last_name": "Ausgedachtler",
    "membership": 20712,
    "name": "Albert Ausgedachtler",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Bruno",
    "last_name": "Ausgedachtler",
    "membership": 20841,
    "name": "Bruno Ausgedachtler",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Carsten",
    "last_name": "Ausgedachtler",
    "membership": 20705,
    "name": "Carsten Ausgedachtler",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Carsten",
    "last_name": "Ausgedachtler",
    "membership": 20754,
    "name": "Carsten Ausgedachtler",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Dennis",
    "last_name": "Ausgedachtler",
    "membership": 20810,
    "name": "Dennis Ausgedachtler",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Hanna",
    "last_name": "Ausgedachtler",
    "membership": 20874,
    "name": "Hanna Ausgedachtler",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Hannes",
    "last_name": "Ausgedachtler",
    "membership": 20749,
    "name": "Hannes Ausgedachtler",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Hannes",
    "last_name": "Ausgedachtler",
    "membership": 20864,
    "name": "Hannes Ausgedachtler",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Ida",
    "last_name": "Ausgedachtler",
    "membership": 20694,
    "name": "Ida Ausgedachtler",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Klara",
    "last_name": "Ausgedachtler",
    "membership": 20738,
    "name": "Klara Ausgedachtler",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Kurt",
    "last_name": "Ausgedachtler",
    "membership": 20868,
    "name": "Kurt Ausgedachtler",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Paula",
    "last_name": "Ausgedachtler",
    "membership": 20780,
    "name": "Paula Ausgedachtler",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Sven",
    "last_name": "Ausgedachtler",
    "membership": 20896,
    "name": "Sven Ausgedachtler",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Walter",
    "last_name": "Ausgedachtler",
    "membership": 20700,
    "name": "Walter Ausgedachtler",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Bruno",
    "last_name": "Beispielhoff",
    "membership": 20891,
    "name": "Bruno Beispielhoff",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Dennis",
    "last_name": "Beispielhoff",
    "membership": 20830,
    "name": "Dennis Beispielhoff",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Frieda",
    "last_name": "Beispielhoff",
    "membership": 20777,
    "name": "Frieda Beispielhoff",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Hannes",
    "last_name": "Beispielhoff",
    "membership": 20763,
    "name": "Hannes Beispielhoff",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Klara",
    "last_name": "Beispielhoff",
    "membership": 20853,
    "name": "Klara Beispielhoff",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Klara",
    "last_name": "Beispielhoff",
    "membership": 20882,
    "name": "Klara Beispielhoff",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Ludwig",
    "last_name": "Beispielhoff",
    "membership": 20725,
    "name": "Ludwig Beispielhoff",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Nora",
    "last_name": "Beispielhoff",
    "membership": 20714,
    "name": "Nora Beispielhoff",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Oskar",
    "last_name": "Beispielhoff",
    "membership": 20795,
    "name": "Oskar Beispielhoff",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Paul",
    "last_name": "Beispielhoff",
    "membership": 20728,
    "name": "Paul Beispielhoff",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Robert",
    "last_name": "Beispielhoff",
    "membership": 20900,
    "name": "Robert Beispielhoff",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Sven",
    "last_name": "Beispielhoff",
    "membership": 20894,
    "name": "Sven Beispielhoff",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Yannick",
    "last_name": "Beispielhoff",
    "membership": 20782,
    "name": "Yannick Beispielhoff",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Anke",
    "last_name": "Entwurfner",
    "membership": 20910,
    "name": "Anke Entwurfner",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Carsten",
    "last_name": "Entwurfner",
    "membership": 20875,
    "name": "Carsten Entwurfner",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Jakob",
    "last_name": "Entwurfner",
    "membership": 20753,
    "name": "Jakob Entwurfner",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Nils",
    "last_name": "Entwurfner",
    "membership": 20805,
    "name": "Nils Entwurfner",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Oskar",
    "last_name": "Entwurfner",
    "membership": 20697,
    "name": "Oskar Entwurfner",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Paul",
    "last_name": "Entwurfner",
    "membership": 20825,
    "name": "Paul Entwurfner",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Rita",
    "last_name": "Entwurfner",
    "membership": 20773,
    "name": "Rita Entwurfner",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Sven",
    "last_name": "Entwurfner",
    "membership": 20879,
    "name": "Sven Entwurfner",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Ulrich",
    "last_name": "Entwurfner",
    "membership": 20737,
    "name": "Ulrich Entwurfner",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Gregor",
    "last_name": "Erdachtberg",
    "membership": 20838,
    "name": "Gregor Erdachtberg",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Hannes",
    "last_name": "Erdachtberg",
    "membership": 20804,
    "name": "Hannes Erdachtberg",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Hannes",
    "last_name": "Erdachtberg",
    "membership": 20808,
    "name": "Hannes Erdachtberg",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Mia",
    "last_name": "Erdachtberg",
    "membership": 20722,
    "name": "Mia Erdachtberg",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Felix",
    "last_name": "Exemplarius",
    "membership": 20779,
    "name": "Felix Exemplarius",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Hanna",
    "last_name": "Exemplarius",
    "membership": 20758,
    "name": "Hanna Exemplarius",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Hanna",
    "last_name": "Exemplarius",
    "membership": 20855,
    "name": "Hanna Exemplarius",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Hannes",
    "last_name": "Exemplarius",
    "membership": 20707,
    "name": "Hannes Exemplarius",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Jakob",
    "last_name": "Exemplarius",
    "membership": 20899,
    "name": "Jakob Exemplarius",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Malte",
    "last_name": "Exemplarius",
    "membership": 20831,
    "name": "Malte Exemplarius",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Nils",
    "last_name": "Exemplarius",
    "membership": 20716,
    "name": "Nils Exemplarius",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Robert",
    "last_name": "Exemplarius",
    "membership": 20726,
    "name": "Robert Exemplarius",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Sven",
    "last_name": "Exemplarius",
    "membership": 20731,
    "name": "Sven Exemplarius",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Sven",
    "last_name": "Exemplarius",
    "membership": 20824,
    "name": "Sven Exemplarius",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Bruno",
    "last_name": "Fiktiwski",
    "membership": 20837,
    "name": "Bruno Fiktiwski",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Carsten",
    "last_name": "Fiktiwski",
    "membership": 20747,
    "name": "Carsten Fiktiwski",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Dana",
    "last_name": "Fiktiwski",
    "membership": 20767,
    "name": "Dana Fiktiwski",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Felix",
    "last_name": "Fiktiwski",
    "membership": 20817,
    "name": "Felix Fiktiwski",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Ingo",
    "last_name": "Fiktiwski",
    "membership": 20866,
    "name": "Ingo Fiktiwski",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Jakob",
    "last_name": "Fiktiwski",
    "membership": 20809,
    "name": "Jakob Fiktiwski",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Jakob",
    "last_name": "Fiktiwski",
    "membership": 20895,
    "name": "Jakob Fiktiwski",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Mia",
    "last_name": "Fiktiwski",
    "membership": 20715,
    "name": "Mia Fiktiwski",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Paul",
    "last_name": "Fiktiwski",
    "membership": 20821,
    "name": "Paul Fiktiwski",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Rita",
    "last_name": "Fiktiwski",
    "membership": 20889,
    "name": "Rita Fiktiwski",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Robert",
    "last_name": "Fiktiwski",
    "membership": 20815,
    "name": "Robert Fiktiwski",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Viktor",
    "last_name": "Fiktiwski",
    "membership": 20757,
    "name": "Viktor Fiktiwski",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Karl",
    "last_name": "Kassenprüfer",
    "membership": 20912,
    "name": "Karl Kassenprüfer",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Albert",
    "last_name": "Modellhaus",
    "membership": 20775,
    "name": "Albert Modellhaus",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Carsten",
    "last_name": "Modellhaus",
    "membership": 20861,
    "name": "Carsten Modellhaus",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Gregor",
    "last_name": "Modellhaus",
    "membership": 20776,
    "name": "Gregor Modellhaus",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Gregor",
    "last_name": "Modellhaus",
    "membership": 20881,
    "name": "Gregor Modellhaus",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Hannes",
    "last_name": "Modellhaus",
    "membership": 20833,
    "name": "Hannes Modellhaus",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Ingo",
    "last_name": "Modellhaus",
    "membership": 20785,
    "name": "Ingo Modellhaus",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Nils",
    "last_name": "Modellhaus",
    "membership": 20724,
    "name": "Nils Modellhaus",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Oskar",
    "last_name": "Modellhaus",
    "membership": 20885,
    "name": "Oskar Modellhaus",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Robert",
    "last_name": "Modellhaus",
    "membership": 20908,
    "name": "Robert Modellhaus",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Viktor",
    "last_name": "Modellhaus",
    "membership": 20876,
    "name": "Viktor Modellhaus",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Britta",
    "last_name": "Musterfeld",
    "membership": 20718,
    "name": "Britta Musterfeld",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Britta",
    "last_name": "Musterfeld",
    "membership": 20789,
    "name": "Britta Musterfeld",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Carsten",
    "last_name": "Musterfeld",
    "membership": 20790,
    "name": "Carsten Musterfeld",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Felix",
    "last_name": "Musterfeld",
    "membership": 20793,
    "name": "Felix Musterfeld",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Frieda",
    "last_name": "Musterfeld",
    "membership": 20850,
    "name": "Frieda Musterfeld",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Greta",
    "last_name": "Musterfeld",
    "membership": 20781,
    "name": "Greta Musterfeld",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Mia",
    "last_name": "Musterfeld",
    "membership": 20744,
    "name": "Mia Musterfeld",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Anke",
    "last_name": "Musterkötter",
    "membership": 20823,
    "name": "Anke Musterkötter",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Britta",
    "last_name": "Musterkötter",
    "membership": 20849,
    "name": "Britta Musterkötter",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Carsten",
    "last_name": "Musterkötter",
    "membership": 20854,
    "name": "Carsten Musterkötter",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Dana",
    "last_name": "Musterkötter",
    "membership": 20860,
    "name": "Dana Musterkötter",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Eva",
    "last_name": "Musterkötter",
    "membership": 20836,
    "name": "Eva Musterkötter",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Ida",
    "last_name": "Musterkötter",
    "membership": 20796,
    "name": "Ida Musterkötter",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Julia",
    "last_name": "Musterkötter",
    "membership": 20756,
    "name": "Julia Musterkötter",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Kurt",
    "last_name": "Musterkötter",
    "membership": 20909,
    "name": "Kurt Musterkötter",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Malte",
    "last_name": "Musterkötter",
    "membership": 20743,
    "name": "Malte Musterkötter",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Malte",
    "last_name": "Musterkötter",
    "membership": 20798,
    "name": "Malte Musterkötter",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Nils",
    "last_name": "Musterkötter",
    "membership": 20713,
    "name": "Nils Musterkötter",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Nils",
    "last_name": "Musterkötter",
    "membership": 20826,
    "name": "Nils Musterkötter",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Nora",
    "last_name": "Musterkötter",
    "membership": 20762,
    "name": "Nora Musterkötter",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Paul",
    "last_name": "Musterkötter",
    "membership": 20839,
    "name": "Paul Musterkötter",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Rita",
    "last_name": "Musterkötter",
    "membership": 20818,
    "name": "Rita Musterkötter",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Sven",
    "last_name": "Musterkötter",
    "membership": 20733,
    "name": "Sven Musterkötter",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Theresa",
    "last_name": "Musterkötter",
    "membership": 20729,
    "name": "Theresa Musterkötter",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Anke",
    "last_name": "Platzhalter-Berg",
    "membership": 20904,
    "name": "Anke Platzhalter-Berg",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Emil",
    "last_name": "Platzhalter-Berg",
    "membership": 20819,
    "name": "Emil Platzhalter-Berg",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Felix",
    "last_name": "Platzhalter-Berg",
    "membership": 20865,
    "name": "Felix Platzhalter-Berg",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Gregor",
    "last_name": "Platzhalter-Berg",
    "membership": 20742,
    "name": "Gregor Platzhalter-Berg",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Gregor",
    "last_name": "Platzhalter-Berg",
    "membership": 20807,
    "name": "Gregor Platzhalter-Berg",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Klara",
    "last_name": "Platzhalter-Berg",
    "membership": 20863,
    "name": "Klara Platzhalter-Berg",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Malte",
    "last_name": "Platzhalter-Berg",
    "membership": 20764,
    "name": "Malte Platzhalter-Berg",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Viktor",
    "last_name": "Platzhalter-Berg",
    "membership": 20869,
    "name": "Viktor Platzhalter-Berg",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Walter",
    "last_name": "Platzhalter-Berg",
    "membership": 20692,
    "name": "Walter Platzhalter-Berg",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Albert",
    "last_name": "Probandt",
    "membership": 20708,
    "name": "Albert Probandt",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Britta",
    "last_name": "Probandt",
    "membership": 20800,
    "name": "Britta Probandt",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Eva",
    "last_name": "Probandt",
    "membership": 20696,
    "name": "Eva Probandt",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Hannes",
    "last_name": "Probandt",
    "membership": 20903,
    "name": "Hannes Probandt",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Ida",
    "last_name": "Probandt",
    "membership": 20786,
    "name": "Ida Probandt",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Ingo",
    "last_name": "Probandt",
    "membership": 20770,
    "name": "Ingo Probandt",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Ingo",
    "last_name": "Probandt",
    "membership": 20892,
    "name": "Ingo Probandt",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Klara",
    "last_name": "Probandt",
    "membership": 20750,
    "name": "Klara Probandt",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Klara",
    "last_name": "Probandt",
    "membership": 20792,
    "name": "Klara Probandt",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Nils",
    "last_name": "Probandt",
    "membership": 20783,
    "name": "Nils Probandt",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Timo",
    "last_name": "Probandt",
    "membership": 20732,
    "name": "Timo Probandt",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Timo",
    "last_name": "Probandt",
    "membership": 20829,
    "name": "Timo Probandt",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Ulrich",
    "last_name": "Probandt",
    "membership": 20771,
    "name": "Ulrich Probandt",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Dennis",
    "last_name": "Probst-Erfunden",
    "membership": 20902,
    "name": "Dennis Probst-Erfunden",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Julia",
    "last_name": "Probst-Erfunden",
    "membership": 20890,
    "name": "Julia Probst-Erfunden",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Luise",
    "last_name": "Probst-Erfunden",
    "membership": 20870,
    "name": "Luise Probst-Erfunden",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Malte",
    "last_name": "Probst-Erfunden",
    "membership": 20844,
    "name": "Malte Probst-Erfunden",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Nils",
    "last_name": "Probst-Erfunden",
    "membership": 20723,
    "name": "Nils Probst-Erfunden",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Nils",
    "last_name": "Probst-Erfunden",
    "membership": 20814,
    "name": "Nils Probst-Erfunden",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Timo",
    "last_name": "Probst-Erfunden",
    "membership": 20721,
    "name": "Timo Probst-Erfunden",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Viktor",
    "last_name": "Probst-Erfunden",
    "membership": 20701,
    "name": "Viktor Probst-Erfunden",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Albert",
    "last_name": "Pseudonymer",
    "membership": 20698,
    "name": "Albert Pseudonymer",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Albert",
    "last_name": "Pseudonymer",
    "membership": 20905,
    "name": "Albert Pseudonymer",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Dennis",
    "last_name": "Pseudonymer",
    "membership": 20727,
    "name": "Dennis Pseudonymer",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Jakob",
    "last_name": "Pseudonymer",
    "membership": 20703,
    "name": "Jakob Pseudonymer",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Jakob",
    "last_name": "Pseudonymer",
    "membership": 20704,
    "name": "Jakob Pseudonymer",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Kurt",
    "last_name": "Pseudonymer",
    "membership": 20840,
    "name": "Kurt Pseudonymer",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Rita",
    "last_name": "Pseudonymer",
    "membership": 20857,
    "name": "Rita Pseudonymer",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Viktor",
    "last_name": "Pseudonymer",
    "membership": 20710,
    "name": "Viktor Pseudonymer",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Yannick",
    "last_name": "Pseudonymer",
    "membership": 20843,
    "name": "Yannick Pseudonymer",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Albert",
    "last_name": "Schablonenkamp",
    "membership": 20834,
    "name": "Albert Schablonenkamp",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Carsten",
    "last_name": "Schablonenkamp",
    "membership": 20827,
    "name": "Carsten Schablonenkamp",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Frieda",
    "last_name": "Schablonenkamp",
    "membership": 20842,
    "name": "Frieda Schablonenkamp",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Frieda",
    "last_name": "Schablonenkamp",
    "membership": 20888,
    "name": "Frieda Schablonenkamp",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Gregor",
    "last_name": "Schablonenkamp",
    "membership": 20847,
    "name": "Gregor Schablonenkamp",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Ingo",
    "last_name": "Schablonenkamp",
    "membership": 20791,
    "name": "Ingo Schablonenkamp",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Jakob",
    "last_name": "Schablonenkamp",
    "membership": 20695,
    "name": "Jakob Schablonenkamp",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Jakob",
    "last_name": "Schablonenkamp",
    "membership": 20884,
    "name": "Jakob Schablonenkamp",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Ludwig",
    "last_name": "Schablonenkamp",
    "membership": 20778,
    "name": "Ludwig Schablonenkamp",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Ludwig",
    "last_name": "Schablonenkamp",
    "membership": 20802,
    "name": "Ludwig Schablonenkamp",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Malte",
    "last_name": "Schablonenkamp",
    "membership": 20788,
    "name": "Malte Schablonenkamp",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Mia",
    "last_name": "Schablonenkamp",
    "membership": 20740,
    "name": "Mia Schablonenkamp",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Nora",
    "last_name": "Schablonenkamp",
    "membership": 20816,
    "name": "Nora Schablonenkamp",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Oskar",
    "last_name": "Schablonenkamp",
    "membership": 20901,
    "name": "Oskar Schablonenkamp",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Theresa",
    "last_name": "Schablonenkamp",
    "membership": 20746,
    "name": "Theresa Schablonenkamp",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Sonja",
    "last_name": "Schreiber",
    "membership": 20913,
    "name": "Sonja Schreiber",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Albert",
    "last_name": "Simulanski",
    "membership": 20886,
    "name": "Albert Simulanski",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Anke",
    "last_name": "Simulanski",
    "membership": 20845,
    "name": "Anke Simulanski",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Bruno",
    "last_name": "Simulanski",
    "membership": 20772,
    "name": "Bruno Simulanski",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Carsten",
    "last_name": "Simulanski",
    "membership": 20811,
    "name": "Carsten Simulanski",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Emil",
    "last_name": "Simulanski",
    "membership": 20765,
    "name": "Emil Simulanski",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Emil",
    "last_name": "Simulanski",
    "membership": 20862,
    "name": "Emil Simulanski",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Emil",
    "last_name": "Simulanski",
    "membership": 20898,
    "name": "Emil Simulanski",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Felix",
    "last_name": "Simulanski",
    "membership": 20759,
    "name": "Felix Simulanski",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Hanna",
    "last_name": "Simulanski",
    "membership": 20693,
    "name": "Hanna Simulanski",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Hannes",
    "last_name": "Simulanski",
    "membership": 20822,
    "name": "Hannes Simulanski",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Hannes",
    "last_name": "Simulanski",
    "membership": 20852,
    "name": "Hannes Simulanski",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Klara",
    "last_name": "Simulanski",
    "membership": 20784,
    "name": "Klara Simulanski",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Ludwig",
    "last_name": "Simulanski",
    "membership": 20751,
    "name": "Ludwig Simulanski",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Sven",
    "last_name": "Simulanski",
    "membership": 20835,
    "name": "Sven Simulanski",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Viktor",
    "last_name": "Simulanski",
    "membership": 20717,
    "name": "Viktor Simulanski",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Bruno",
    "last_name": "Skizzenbach",
    "membership": 20760,
    "name": "Bruno Skizzenbach",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Felix",
    "last_name": "Skizzenbach",
    "membership": 20719,
    "name": "Felix Skizzenbach",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Gregor",
    "last_name": "Skizzenbach",
    "membership": 20768,
    "name": "Gregor Skizzenbach",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Julia",
    "last_name": "Skizzenbach",
    "membership": 20820,
    "name": "Julia Skizzenbach",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Ludwig",
    "last_name": "Skizzenbach",
    "membership": 20734,
    "name": "Ludwig Skizzenbach",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Timo",
    "last_name": "Skizzenbach",
    "membership": 20906,
    "name": "Timo Skizzenbach",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Gregor",
    "last_name": "Testermann",
    "membership": 20859,
    "name": "Gregor Testermann",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Hannes",
    "last_name": "Testermann",
    "membership": 20813,
    "name": "Hannes Testermann",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Klara",
    "last_name": "Testermann",
    "membership": 20873,
    "name": "Klara Testermann",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Nils",
    "last_name": "Testermann",
    "membership": 20774,
    "name": "Nils Testermann",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Nora",
    "last_name": "Testermann",
    "membership": 20872,
    "name": "Nora Testermann",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Oskar",
    "last_name": "Testermann",
    "membership": 20748,
    "name": "Oskar Testermann",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Paula",
    "last_name": "Testermann",
    "membership": 20828,
    "name": "Paula Testermann",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Svenja",
    "last_name": "Testermann",
    "membership": 20794,
    "name": "Svenja Testermann",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Walter",
    "last_name": "Testermann",
    "membership": 20856,
    "name": "Walter Testermann",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Dennis",
    "last_name": "Vorlagenberg",
    "membership": 20848,
    "name": "Dennis Vorlagenberg",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Ida",
    "last_name": "Vorlagenberg",
    "membership": 20832,
    "name": "Ida Vorlagenberg",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Klara",
    "last_name": "Vorlagenberg",
    "membership": 20769,
    "name": "Klara Vorlagenberg",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Ludwig",
    "last_name": "Vorlagenberg",
    "membership": 20897,
    "name": "Ludwig Vorlagenberg",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Luise",
    "last_name": "Vorlagenberg",
    "membership": 20766,
    "name": "Luise Vorlagenberg",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Oskar",
    "last_name": "Vorlagenberg",
    "membership": 20730,
    "name": "Oskar Vorlagenberg",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Oskar",
    "last_name": "Vorlagenberg",
    "membership": 20851,
    "name": "Oskar Vorlagenberg",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Sven",
    "last_name": "Vorlagenberg",
    "membership": 20858,
    "name": "Sven Vorlagenberg",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Ulrich",
    "last_name": "Vorlagenberg",
    "membership": 20846,
    "name": "Ulrich Vorlagenberg",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   },
   {
    "first_name": "Vera",
    "last_name": "Vorstand",
    "membership": 20911,
    "name": "Vera Vorstand",
    "present": false,
    "shooting": false,
    "shooting_open": false,
    "source": null
   }
  ],
  "caliber": "",
  "can_edit": true,
  "checkin_open": false,
  "checkin_possible": false,
  "count": 0,
  "date": "2026-12-04",
  "department": null,
  "department_name": "",
  "discipline": "",
  "ends_at": "21:00",
  "event": 2205,
  "hours": 2,
  "id": 919,
  "kind": "practice",
  "kind_label": "Übungsabend",
  "leader": "",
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
  "end": "2027-06-19",
  "sessions": [
   {
    "caliber": "4,5 mm",
    "checkin_open": false,
    "count": 6,
    "date": "2026-10-01",
    "department": null,
    "department_name": "",
    "discipline": "Luftgewehr 10 m",
    "ends_at": "21:00",
    "event": null,
    "hours": 2,
    "id": 909,
    "kind": "training",
    "kind_label": "Training",
    "leader": "Vera Vorstand",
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
    "checkin_open": false,
    "count": 0,
    "date": "2026-12-04",
    "department": null,
    "department_name": "",
    "discipline": "",
    "ends_at": "21:00",
    "event": 2205,
    "hours": 2,
    "id": 919,
    "kind": "practice",
    "kind_label": "Übungsabend",
    "leader": "",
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
  "start": "2026-05-15"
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
    "confirmed_at": "2026-12-01T21:13:24.199907Z",
    "confirmed_by": "Vera Vorstand",
    "date": "2026-11-26",
    "discipline": "Luftgewehr 10 m",
    "external": false,
    "from_training": true,
    "id": 7282,
    "membership": 20718,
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
    "confirmed_at": "2026-12-01T21:13:24.018919Z",
    "confirmed_by": "Vera Vorstand",
    "date": "2026-11-05",
    "discipline": "KK-Gewehr 50 m",
    "external": false,
    "from_training": true,
    "id": 7251,
    "membership": 20718,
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
    "confirmed_at": "2026-12-01T21:13:23.847767Z",
    "confirmed_by": "Vera Vorstand",
    "date": "2026-10-15",
    "discipline": "Luftgewehr 10 m",
    "external": false,
    "from_training": true,
    "id": 7223,
    "membership": 20718,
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
    "confirmed_at": "2026-12-01T21:13:23.820413Z",
    "confirmed_by": "Vera Vorstand",
    "date": "2026-10-08",
    "discipline": "KK-Gewehr 50 m",
    "external": false,
    "from_training": true,
    "id": 7218,
    "membership": 20718,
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
    "longest_gap_days": 310,
    "member_12_months": true,
    "months": [
     {
      "count": 0,
      "end": "2026-01-01",
      "start": "2025-12-02"
     },
     {
      "count": 0,
      "end": "2026-02-01",
      "start": "2026-01-02"
     },
     {
      "count": 0,
      "end": "2026-03-01",
      "start": "2026-02-02"
     },
     {
      "count": 0,
      "end": "2026-04-01",
      "start": "2026-03-02"
     },
     {
      "count": 0,
      "end": "2026-05-01",
      "start": "2026-04-02"
     },
     {
      "count": 0,
      "end": "2026-06-01",
      "start": "2026-05-02"
     },
     {
      "count": 0,
      "end": "2026-07-01",
      "start": "2026-06-02"
     },
     {
      "count": 0,
      "end": "2026-08-01",
      "start": "2026-07-02"
     },
     {
      "count": 0,
      "end": "2026-09-01",
      "start": "2026-08-02"
     },
     {
      "count": 0,
      "end": "2026-10-01",
      "start": "2026-09-02"
     },
     {
      "count": 1,
      "end": "2026-11-01",
      "start": "2026-10-02"
     },
     {
      "count": 1,
      "end": "2026-12-01",
      "start": "2026-11-02"
     }
    ],
    "mostly_own_club": true,
    "needed": 18,
    "ok": false
   },
   "member_since": "2020-11-01",
   "on": "2026-12-01",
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
       "end": "2025-03-01",
       "start": "2024-12-02"
      },
      {
       "count": 0,
       "end": "2025-06-01",
       "start": "2025-03-02"
      },
      {
       "count": 0,
       "end": "2025-09-01",
       "start": "2025-06-02"
      },
      {
       "count": 0,
       "end": "2025-12-01",
       "start": "2025-09-02"
      },
      {
       "count": 0,
       "end": "2026-03-01",
       "start": "2025-12-02"
      },
      {
       "count": 0,
       "end": "2026-06-01",
       "start": "2026-03-02"
      },
      {
       "count": 0,
       "end": "2026-09-01",
       "start": "2026-06-02"
      },
      {
       "count": 0,
       "end": "2026-12-01",
       "start": "2026-09-02"
      }
     ],
     "weapon_class": "short",
     "years": [
      {
       "count": 0,
       "end": "2025-12-01",
       "start": "2024-12-02"
      },
      {
       "count": 0,
       "end": "2026-12-01",
       "start": "2025-12-02"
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
       "end": "2025-03-01",
       "start": "2024-12-02"
      },
      {
       "count": 0,
       "end": "2025-06-01",
       "start": "2025-03-02"
      },
      {
       "count": 0,
       "end": "2025-09-01",
       "start": "2025-06-02"
      },
      {
       "count": 0,
       "end": "2025-12-01",
       "start": "2025-09-02"
      },
      {
       "count": 0,
       "end": "2026-03-01",
       "start": "2025-12-02"
      },
      {
       "count": 0,
       "end": "2026-06-01",
       "start": "2026-03-02"
      },
      {
       "count": 0,
       "end": "2026-09-01",
       "start": "2026-06-02"
      },
      {
       "count": 2,
       "end": "2026-12-01",
       "start": "2026-09-02"
      }
     ],
     "weapon_class": "long",
     "years": [
      {
       "count": 0,
       "end": "2025-12-01",
       "start": "2024-12-02"
      },
      {
       "count": 2,
       "end": "2026-12-01",
       "start": "2025-12-02"
      }
     ]
    }
   ],
   "start_12": "2025-12-02",
   "start_24": "2024-12-02"
  },
  "membership": 20718,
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
    "date": "2026-12-01",
    "discipline": "KK-Pistole",
    "external": true,
    "from_training": false,
    "id": 7286,
    "membership": 20722,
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
    "confirmed_at": "2026-12-01T21:13:32.692428Z",
    "confirmed_by": "Vera Vorstand",
    "date": "2026-12-01",
    "discipline": "KK-Pistole",
    "external": false,
    "from_training": false,
    "id": 7285,
    "membership": 20722,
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
    "confirmed_at": "2026-12-01T21:13:24.179686Z",
    "confirmed_by": "Vera Vorstand",
    "date": "2026-11-26",
    "discipline": "Luftgewehr 10 m",
    "external": false,
    "from_training": true,
    "id": 7278,
    "membership": 20722,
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
    "confirmed_at": "2026-12-01T21:13:24.073191Z",
    "confirmed_by": "Vera Vorstand",
    "date": "2026-11-12",
    "discipline": "Luftgewehr 10 m",
    "external": false,
    "from_training": true,
    "id": 7260,
    "membership": 20722,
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
    "confirmed_at": "2026-12-01T21:13:24.013934Z",
    "confirmed_by": "Vera Vorstand",
    "date": "2026-11-05",
    "discipline": "KK-Gewehr 50 m",
    "external": false,
    "from_training": true,
    "id": 7250,
    "membership": 20722,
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
    "confirmed_at": "2026-12-01T21:13:23.976664Z",
    "confirmed_by": "Vera Vorstand",
    "date": "2026-10-29",
    "discipline": "Luftgewehr 10 m",
    "external": false,
    "from_training": true,
    "id": 7244,
    "membership": 20722,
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
    "confirmed_at": "2026-12-01T21:13:23.943373Z",
    "confirmed_by": "Vera Vorstand",
    "date": "2026-10-22",
    "discipline": "KK-Gewehr 50 m",
    "external": false,
    "from_training": true,
    "id": 7239,
    "membership": 20722,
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
    "confirmed_at": "2026-12-01T21:13:23.815102Z",
    "confirmed_by": "Vera Vorstand",
    "date": "2026-10-08",
    "discipline": "KK-Gewehr 50 m",
    "external": false,
    "from_training": true,
    "id": 7217,
    "membership": 20722,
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
    "confirmed_at": "2026-12-01T21:13:23.743845Z",
    "confirmed_by": "Vera Vorstand",
    "date": "2026-10-01",
    "discipline": "Luftgewehr 10 m",
    "external": false,
    "from_training": true,
    "id": 7205,
    "membership": 20722,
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
    "longest_gap_days": 310,
    "member_12_months": true,
    "months": [
     {
      "count": 0,
      "end": "2026-01-01",
      "start": "2025-12-02"
     },
     {
      "count": 0,
      "end": "2026-02-01",
      "start": "2026-01-02"
     },
     {
      "count": 0,
      "end": "2026-03-01",
      "start": "2026-02-02"
     },
     {
      "count": 0,
      "end": "2026-04-01",
      "start": "2026-03-02"
     },
     {
      "count": 0,
      "end": "2026-05-01",
      "start": "2026-04-02"
     },
     {
      "count": 0,
      "end": "2026-06-01",
      "start": "2026-05-02"
     },
     {
      "count": 0,
      "end": "2026-07-01",
      "start": "2026-06-02"
     },
     {
      "count": 0,
      "end": "2026-08-01",
      "start": "2026-07-02"
     },
     {
      "count": 0,
      "end": "2026-09-01",
      "start": "2026-08-02"
     },
     {
      "count": 0,
      "end": "2026-10-01",
      "start": "2026-09-02"
     },
     {
      "count": 2,
      "end": "2026-11-01",
      "start": "2026-10-02"
     },
     {
      "count": 2,
      "end": "2026-12-01",
      "start": "2026-11-02"
     }
    ],
    "mostly_own_club": true,
    "needed": 18,
    "ok": false
   },
   "member_since": "2021-04-01",
   "on": "2026-12-01",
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
       "end": "2025-03-01",
       "start": "2024-12-02"
      },
      {
       "count": 0,
       "end": "2025-06-01",
       "start": "2025-03-02"
      },
      {
       "count": 0,
       "end": "2025-09-01",
       "start": "2025-06-02"
      },
      {
       "count": 0,
       "end": "2025-12-01",
       "start": "2025-09-02"
      },
      {
       "count": 0,
       "end": "2026-03-01",
       "start": "2025-12-02"
      },
      {
       "count": 0,
       "end": "2026-06-01",
       "start": "2026-03-02"
      },
      {
       "count": 0,
       "end": "2026-09-01",
       "start": "2026-06-02"
      },
      {
       "count": 1,
       "end": "2026-12-01",
       "start": "2026-09-02"
      }
     ],
     "weapon_class": "short",
     "years": [
      {
       "count": 0,
       "end": "2025-12-01",
       "start": "2024-12-02"
      },
      {
       "count": 1,
       "end": "2026-12-01",
       "start": "2025-12-02"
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
       "end": "2025-03-01",
       "start": "2024-12-02"
      },
      {
       "count": 0,
       "end": "2025-06-01",
       "start": "2025-03-02"
      },
      {
       "count": 0,
       "end": "2025-09-01",
       "start": "2025-06-02"
      },
      {
       "count": 0,
       "end": "2025-12-01",
       "start": "2025-09-02"
      },
      {
       "count": 0,
       "end": "2026-03-01",
       "start": "2025-12-02"
      },
      {
       "count": 0,
       "end": "2026-06-01",
       "start": "2026-03-02"
      },
      {
       "count": 0,
       "end": "2026-09-01",
       "start": "2026-06-02"
      },
      {
       "count": 3,
       "end": "2026-12-01",
       "start": "2026-09-02"
      }
     ],
     "weapon_class": "long",
     "years": [
      {
       "count": 0,
       "end": "2025-12-01",
       "start": "2024-12-02"
      },
      {
       "count": 3,
       "end": "2026-12-01",
       "start": "2025-12-02"
      }
     ]
    }
   ],
   "start_12": "2025-12-02",
   "start_24": "2024-12-02"
  },
  "membership": 20722,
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
    "membership": 20718,
    "name": "Britta Musterfeld",
    "pending": 0
   },
   {
    "count_24": 5,
    "last": "2026-11-26",
    "membership": 20719,
    "name": "Felix Skizzenbach",
    "pending": 0
   },
   {
    "count_24": 7,
    "last": "2026-11-26",
    "membership": 20725,
    "name": "Ludwig Beispielhoff",
    "pending": 0
   },
   {
    "count_24": 8,
    "last": "2026-12-01",
    "membership": 20722,
    "name": "Mia Erdachtberg",
    "pending": 1
   },
   {
    "count_24": 4,
    "last": "2026-11-12",
    "membership": 20715,
    "name": "Mia Fiktiwski",
    "pending": 0
   },
   {
    "count_24": 7,
    "last": "2026-11-26",
    "membership": 20716,
    "name": "Nils Exemplarius",
    "pending": 0
   },
   {
    "count_24": 8,
    "last": "2026-11-26",
    "membership": 20724,
    "name": "Nils Modellhaus",
    "pending": 0
   },
   {
    "count_24": 4,
    "last": "2026-11-19",
    "membership": 20713,
    "name": "Nils Musterkötter",
    "pending": 0
   },
   {
    "count_24": 6,
    "last": "2026-11-26",
    "membership": 20723,
    "name": "Nils Probst-Erfunden",
    "pending": 0
   },
   {
    "count_24": 6,
    "last": "2026-11-26",
    "membership": 20714,
    "name": "Nora Beispielhoff",
    "pending": 0
   },
   {
    "count_24": 6,
    "last": "2026-11-26",
    "membership": 20726,
    "name": "Robert Exemplarius",
    "pending": 0
   },
   {
    "count_24": 5,
    "last": "2026-11-26",
    "membership": 20721,
    "name": "Timo Probst-Erfunden",
    "pending": 0
   },
   {
    "count_24": 7,
    "last": "2026-11-19",
    "membership": 20717,
    "name": "Viktor Simulanski",
    "pending": 0
   },
   {
    "count_24": 4,
    "last": "2026-11-26",
    "membership": 20720,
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
    "date": "2026-12-01",
    "discipline": "KK-Pistole",
    "external": true,
    "from_training": false,
    "id": 7286,
    "membership": 20722,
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
