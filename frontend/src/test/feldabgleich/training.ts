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
    "date": "2026-12-08",
    "ends_at": "21:30",
    "event": 857,
    "kind": "practice",
    "location": "",
    "starts_at": "19:30",
    "title": "Sitzung der Korpsführer"
   },
   {
    "date": "2026-12-15",
    "ends_at": "22:00",
    "event": 875,
    "kind": "practice",
    "location": "Schießstand Schützengilde Probstein",
    "starts_at": "19:30",
    "title": "Schützengilde Probstein – LG 1"
   },
   {
    "date": "2026-12-17",
    "ends_at": "17:05",
    "event": 886,
    "kind": "practice",
    "location": "Schützenhaus Musterstadt",
    "starts_at": "15:05",
    "title": "LG J – TV Beispieldorf"
   },
   {
    "date": "2026-12-22",
    "ends_at": "16:05",
    "event": 885,
    "kind": "practice",
    "location": "Schützenhaus Musterstadt",
    "starts_at": "14:05",
    "title": "LG J – TV Beispieldorf"
   },
   {
    "date": "2026-12-25",
    "ends_at": "20:00",
    "event": 884,
    "kind": "practice",
    "location": "Schützenhaus Beispielhausen",
    "starts_at": "18:00",
    "title": "SV Beispielhausen – LG J"
   },
   {
    "date": "2026-12-27",
    "ends_at": "21:00",
    "event": 888,
    "kind": "practice",
    "location": "Schießstand am Schützenhaus",
    "starts_at": "19:00",
    "title": "Vergleichsschießen"
   },
   {
    "date": "2026-12-29",
    "ends_at": "22:00",
    "event": 876,
    "kind": "practice",
    "location": "Schützenhaus, Luftgewehrstand",
    "starts_at": "19:30",
    "title": "LG 1 – SV Erfundenhausen"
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
    "label": "Probe",
    "value": "rehearsal"
   },
   {
    "label": "Sonstiges",
    "value": "other"
   }
  ],
  "shooting_enabled": true,
  "staff": [
   {
    "activity": "Leitung der Geschäftsstelle",
    "employment": 73,
    "name": "Petra Beispiel"
   }
  ]
 }
]

export const bericht: (TrainingReport)[] = [
 {
  "end": "2027-07-10",
  "members": [
   {
    "count": 8,
    "membership": 7487,
    "name": "Nils Modellhaus",
    "share": 62
   },
   {
    "count": 7,
    "membership": 7488,
    "name": "Ludwig Beispielhoff",
    "share": 54
   },
   {
    "count": 7,
    "membership": 7485,
    "name": "Mia Erdachtberg",
    "share": 54
   },
   {
    "count": 7,
    "membership": 7479,
    "name": "Nils Exemplarius",
    "share": 54
   },
   {
    "count": 7,
    "membership": 7480,
    "name": "Viktor Simulanski",
    "share": 54
   },
   {
    "count": 6,
    "membership": 7486,
    "name": "Nils Probst-Erfunden",
    "share": 46
   },
   {
    "count": 6,
    "membership": 7477,
    "name": "Nora Beispielhoff",
    "share": 46
   },
   {
    "count": 6,
    "membership": 7489,
    "name": "Robert Exemplarius",
    "share": 46
   },
   {
    "count": 5,
    "membership": 7482,
    "name": "Felix Skizzenbach",
    "share": 38
   },
   {
    "count": 5,
    "membership": 7484,
    "name": "Timo Probst-Erfunden",
    "share": 38
   },
   {
    "count": 4,
    "membership": 7481,
    "name": "Britta Musterfeld",
    "share": 31
   },
   {
    "count": 4,
    "membership": 7478,
    "name": "Mia Fiktiwski",
    "share": 31
   },
   {
    "count": 4,
    "membership": 7476,
    "name": "Nils Musterkötter",
    "share": 31
   },
   {
    "count": 4,
    "membership": 7483,
    "name": "Walter Annahmer",
    "share": 31
   }
  ],
  "sessions": [
   {
    "caliber": "4,5 mm",
    "cancelled": false,
    "checkin_open": false,
    "count": 6,
    "date": "2026-10-22",
    "department": null,
    "department_name": "",
    "discipline": "Luftgewehr 10 m",
    "ends_at": "21:00",
    "event": null,
    "group": null,
    "group_name": "",
    "hours": 2,
    "id": 280,
    "kind": "training",
    "kind_label": "Training",
    "leader": "Vera Vorstand",
    "leaders": [],
    "location": "Luftgewehrstand",
    "note": "",
    "permit_required": false,
    "shooting": true,
    "staff_leaders": [],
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
    "date": "2026-10-29",
    "department": null,
    "department_name": "",
    "discipline": "KK-Gewehr 50 m",
    "ends_at": "21:00",
    "event": null,
    "group": null,
    "group_name": "",
    "hours": 2,
    "id": 281,
    "kind": "training",
    "kind_label": "Training",
    "leader": "Vera Vorstand",
    "leaders": [],
    "location": "Schießstand am Schützenhaus",
    "note": "",
    "permit_required": true,
    "shooting": true,
    "staff_leaders": [],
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
    "date": "2026-11-05",
    "department": null,
    "department_name": "",
    "discipline": "Luftgewehr 10 m",
    "ends_at": "21:00",
    "event": null,
    "group": null,
    "group_name": "",
    "hours": 2,
    "id": 282,
    "kind": "training",
    "kind_label": "Training",
    "leader": "Vera Vorstand",
    "leaders": [],
    "location": "Luftgewehrstand",
    "note": "",
    "permit_required": false,
    "shooting": true,
    "staff_leaders": [],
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
    "date": "2026-11-12",
    "department": null,
    "department_name": "",
    "discipline": "KK-Gewehr 50 m",
    "ends_at": "21:00",
    "event": null,
    "group": null,
    "group_name": "",
    "hours": 2,
    "id": 283,
    "kind": "training",
    "kind_label": "Training",
    "leader": "Vera Vorstand",
    "leaders": [],
    "location": "Schießstand am Schützenhaus",
    "note": "",
    "permit_required": true,
    "shooting": true,
    "staff_leaders": [],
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
    "date": "2026-11-19",
    "department": null,
    "department_name": "",
    "discipline": "Luftgewehr 10 m",
    "ends_at": "21:00",
    "event": null,
    "group": null,
    "group_name": "",
    "hours": 2,
    "id": 284,
    "kind": "training",
    "kind_label": "Training",
    "leader": "Vera Vorstand",
    "leaders": [],
    "location": "Luftgewehrstand",
    "note": "",
    "permit_required": false,
    "shooting": true,
    "staff_leaders": [],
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
    "date": "2026-11-26",
    "department": null,
    "department_name": "",
    "discipline": "KK-Gewehr 50 m",
    "ends_at": "21:00",
    "event": null,
    "group": null,
    "group_name": "",
    "hours": 2,
    "id": 285,
    "kind": "training",
    "kind_label": "Training",
    "leader": "Vera Vorstand",
    "leaders": [],
    "location": "Schießstand am Schützenhaus",
    "note": "",
    "permit_required": true,
    "shooting": true,
    "staff_leaders": [],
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
    "date": "2026-12-03",
    "department": null,
    "department_name": "",
    "discipline": "Luftgewehr 10 m",
    "ends_at": "21:00",
    "event": null,
    "group": null,
    "group_name": "",
    "hours": 2,
    "id": 286,
    "kind": "training",
    "kind_label": "Training",
    "leader": "Vera Vorstand",
    "leaders": [],
    "location": "Luftgewehrstand",
    "note": "",
    "permit_required": false,
    "shooting": true,
    "staff_leaders": [],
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
    "date": "2026-12-10",
    "department": null,
    "department_name": "",
    "discipline": "KK-Gewehr 50 m",
    "ends_at": "21:00",
    "event": null,
    "group": null,
    "group_name": "",
    "hours": 2,
    "id": 287,
    "kind": "training",
    "kind_label": "Training",
    "leader": "Vera Vorstand",
    "leaders": [],
    "location": "Schießstand am Schützenhaus",
    "note": "",
    "permit_required": true,
    "shooting": true,
    "staff_leaders": [],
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
    "date": "2026-12-17",
    "department": null,
    "department_name": "",
    "discipline": "Luftgewehr 10 m",
    "ends_at": "21:00",
    "event": null,
    "group": null,
    "group_name": "",
    "hours": 2,
    "id": 288,
    "kind": "training",
    "kind_label": "Training",
    "leader": "Vera Vorstand",
    "leaders": [],
    "location": "Luftgewehrstand",
    "note": "",
    "permit_required": false,
    "shooting": true,
    "staff_leaders": [],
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
    "date": "2026-12-22",
    "department": null,
    "department_name": "",
    "discipline": "",
    "ends_at": "19:30",
    "event": null,
    "group": 60,
    "group_name": "Jugendtraining",
    "hours": 1.5,
    "id": 298,
    "kind": "training",
    "kind_label": "Training",
    "leader": "Mia Erdachtberg, Petra Beispiel",
    "leaders": [
     {
      "membership": 7485,
      "name": "Mia Erdachtberg"
     }
    ],
    "location": "Halle Musterweg",
    "note": "",
    "permit_required": true,
    "shooting": false,
    "staff_leaders": [
     {
      "employment": 73,
      "name": "Petra Beispiel"
     }
    ],
    "starts_at": "18:00",
    "title": "Jugendtraining",
    "version": 1,
    "weapon_class": ""
   },
   {
    "caliber": ".22 lr",
    "cancelled": false,
    "checkin_open": false,
    "count": 0,
    "date": "2026-12-24",
    "department": null,
    "department_name": "",
    "discipline": "KK-Gewehr 50 m",
    "ends_at": "21:00",
    "event": null,
    "group": null,
    "group_name": "",
    "hours": 2,
    "id": 289,
    "kind": "training",
    "kind_label": "Training",
    "leader": "Vera Vorstand",
    "leaders": [],
    "location": "Schießstand am Schützenhaus",
    "note": "",
    "permit_required": true,
    "shooting": true,
    "staff_leaders": [],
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
    "date": "2026-12-25",
    "department": null,
    "department_name": "",
    "discipline": "",
    "ends_at": "21:00",
    "event": 887,
    "group": null,
    "group_name": "",
    "hours": 2,
    "id": 297,
    "kind": "practice",
    "kind_label": "Übungsabend",
    "leader": "",
    "leaders": [],
    "location": "",
    "note": "",
    "permit_required": true,
    "shooting": false,
    "staff_leaders": [],
    "starts_at": "19:00",
    "title": "Übungsschießen",
    "version": 1,
    "weapon_class": ""
   },
   {
    "caliber": "",
    "cancelled": false,
    "checkin_open": false,
    "count": 0,
    "date": "2026-12-29",
    "department": null,
    "department_name": "",
    "discipline": "",
    "ends_at": "19:30",
    "event": null,
    "group": 60,
    "group_name": "Jugendtraining",
    "hours": 1.5,
    "id": 299,
    "kind": "training",
    "kind_label": "Training",
    "leader": "Mia Erdachtberg, Petra Beispiel",
    "leaders": [
     {
      "membership": 7485,
      "name": "Mia Erdachtberg"
     }
    ],
    "location": "Halle Musterweg",
    "note": "",
    "permit_required": true,
    "shooting": false,
    "staff_leaders": [
     {
      "employment": 73,
      "name": "Petra Beispiel"
     }
    ],
    "starts_at": "18:00",
    "title": "Jugendtraining",
    "version": 1,
    "weapon_class": ""
   }
  ],
  "start": "2026-06-05",
  "total_attendances": 80,
  "total_hours": 25,
  "total_sessions": 13
 }
]

export const einheit: (SessionDetail)[] = [
 {
  "attendance": [
   {
    "first_name": "Anke",
    "in_group": false,
    "last_name": "Annahmer",
    "membership": 7560,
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
    "membership": 7646,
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
    "membership": 7515,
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
    "membership": 7465,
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
    "membership": 7550,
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
    "membership": 7469,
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
    "membership": 7569,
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
    "membership": 7524,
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
    "membership": 7472,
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
    "membership": 7498,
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
    "membership": 7499,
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
    "membership": 7575,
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
    "membership": 7641,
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
    "membership": 7656,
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
    "membership": 7483,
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
    "membership": 7518,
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
    "membership": 7564,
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
    "membership": 7502,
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
    "membership": 7474,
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
    "membership": 7562,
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
    "membership": 7475,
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
    "membership": 7604,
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
    "membership": 7468,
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
    "membership": 7517,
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
    "membership": 7573,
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
    "membership": 7637,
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
    "membership": 7512,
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
    "membership": 7627,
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
    "membership": 7457,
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
    "membership": 7501,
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
    "membership": 7631,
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
    "membership": 7543,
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
    "membership": 7659,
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
    "membership": 7463,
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
    "membership": 7654,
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
    "membership": 7593,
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
    "membership": 7540,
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
    "membership": 7526,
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
    "membership": 7616,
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
    "membership": 7645,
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
    "membership": 7488,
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
    "membership": 7477,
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
    "membership": 7558,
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
    "membership": 7491,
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
    "membership": 7663,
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
    "membership": 7657,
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
    "membership": 7545,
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
    "membership": 7673,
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
    "membership": 7638,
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
    "membership": 7516,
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
    "membership": 7568,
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
    "membership": 7460,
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
    "membership": 7588,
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
    "membership": 7536,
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
    "membership": 7642,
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
    "membership": 7500,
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
    "membership": 7601,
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
    "membership": 7567,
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
    "membership": 7571,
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
    "membership": 7485,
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
    "membership": 7542,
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
    "membership": 7521,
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
    "membership": 7618,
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
    "membership": 7470,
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
    "membership": 7662,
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
    "membership": 7594,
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
    "membership": 7479,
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
    "membership": 7489,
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
    "membership": 7494,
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
    "membership": 7587,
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
    "membership": 7600,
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
    "membership": 7510,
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
    "membership": 7530,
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
    "membership": 7580,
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
    "membership": 7629,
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
    "membership": 7572,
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
    "membership": 7658,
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
    "membership": 7478,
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
    "membership": 7584,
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
    "membership": 7652,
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
    "membership": 7578,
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
    "membership": 7520,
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
    "membership": 7675,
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
    "membership": 7538,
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
    "membership": 7624,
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
    "membership": 7539,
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
    "membership": 7644,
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
    "membership": 7596,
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
    "membership": 7548,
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
    "membership": 7487,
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
    "membership": 7648,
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
    "membership": 7671,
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
    "membership": 7639,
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
    "membership": 7481,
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
    "membership": 7552,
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
    "membership": 7553,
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
    "membership": 7556,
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
    "membership": 7613,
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
    "membership": 7544,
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
    "membership": 7507,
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
    "membership": 7586,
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
    "membership": 7612,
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
    "membership": 7617,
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
    "membership": 7623,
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
    "membership": 7599,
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
    "membership": 7559,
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
    "membership": 7519,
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
    "membership": 7672,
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
    "membership": 7506,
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
    "membership": 7561,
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
    "membership": 7476,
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
    "membership": 7589,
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
    "membership": 7525,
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
    "membership": 7602,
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
    "membership": 7581,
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
    "membership": 7496,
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
    "membership": 7492,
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
    "membership": 7667,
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
    "membership": 7582,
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
    "membership": 7628,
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
    "membership": 7505,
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
    "membership": 7570,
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
    "membership": 7626,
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
    "membership": 7527,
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
    "membership": 7632,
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
    "membership": 7455,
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
    "membership": 7471,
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
    "membership": 7563,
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
    "membership": 7459,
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
    "membership": 7666,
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
    "membership": 7549,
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
    "membership": 7533,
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
    "membership": 7655,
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
    "membership": 7513,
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
    "membership": 7555,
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
    "membership": 7546,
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
    "membership": 7495,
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
    "membership": 7592,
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
    "membership": 7534,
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
    "membership": 7665,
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
    "membership": 7653,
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
    "membership": 7633,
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
    "membership": 7607,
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
    "membership": 7486,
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
    "membership": 7577,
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
    "membership": 7484,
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
    "membership": 7464,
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
    "membership": 7461,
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
    "membership": 7668,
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
    "membership": 7490,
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
    "membership": 7466,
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
    "membership": 7467,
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
    "membership": 7603,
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
    "membership": 7620,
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
    "membership": 7473,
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
    "membership": 7606,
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
    "membership": 7597,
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
    "membership": 7590,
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
    "membership": 7605,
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
    "membership": 7651,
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
    "membership": 7610,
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
    "membership": 7554,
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
    "membership": 7458,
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
    "membership": 7647,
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
    "membership": 7541,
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
    "membership": 7565,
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
    "membership": 7551,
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
    "membership": 7503,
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
    "membership": 7579,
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
    "membership": 7664,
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
    "membership": 7509,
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
    "membership": 7676,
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
    "membership": 7649,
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
    "membership": 7608,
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
    "membership": 7535,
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
    "membership": 7574,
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
    "membership": 7528,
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
    "membership": 7625,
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
    "membership": 7661,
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
    "membership": 7522,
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
    "membership": 7456,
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
    "membership": 7585,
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
    "membership": 7615,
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
    "membership": 7547,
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
    "membership": 7514,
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
    "membership": 7598,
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
    "membership": 7480,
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
    "membership": 7523,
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
    "membership": 7482,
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
    "membership": 7531,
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
    "membership": 7583,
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
    "membership": 7497,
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
    "membership": 7669,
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
    "membership": 7622,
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
    "membership": 7576,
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
    "membership": 7636,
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
    "membership": 7537,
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
    "membership": 7635,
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
    "membership": 7511,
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
    "membership": 7591,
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
    "membership": 7557,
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
    "membership": 7619,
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
    "membership": 7611,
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
    "membership": 7595,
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
    "membership": 7532,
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
    "membership": 7660,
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
    "membership": 7529,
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
    "membership": 7493,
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
    "membership": 7614,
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
    "membership": 7621,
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
    "membership": 7609,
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
    "membership": 7674,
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
  "date": "2026-10-22",
  "department": null,
  "department_name": "",
  "discipline": "Luftgewehr 10 m",
  "ends_at": "21:00",
  "event": null,
  "group": null,
  "group_name": "",
  "hours": 2,
  "id": 280,
  "kind": "training",
  "kind_label": "Training",
  "leader": "Vera Vorstand",
  "leaders": [],
  "location": "Luftgewehrstand",
  "note": "",
  "permit_required": false,
  "shooting": true,
  "shooting_enabled": true,
  "staff_leaders": [],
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
    "membership": 7560,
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
    "membership": 7646,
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
    "membership": 7515,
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
    "membership": 7465,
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
    "membership": 7550,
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
    "membership": 7469,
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
    "membership": 7569,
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
    "membership": 7524,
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
    "membership": 7472,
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
    "membership": 7498,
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
    "membership": 7499,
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
    "membership": 7575,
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
    "membership": 7641,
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
    "membership": 7656,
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
    "membership": 7483,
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
    "membership": 7518,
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
    "membership": 7564,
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
    "membership": 7502,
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
    "membership": 7474,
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
    "membership": 7562,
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
    "membership": 7475,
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
    "membership": 7604,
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
    "membership": 7468,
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
    "membership": 7517,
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
    "membership": 7573,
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
    "membership": 7637,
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
    "membership": 7512,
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
    "membership": 7627,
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
    "membership": 7457,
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
    "membership": 7501,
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
    "membership": 7631,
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
    "membership": 7543,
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
    "membership": 7659,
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
    "membership": 7463,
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
    "membership": 7654,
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
    "membership": 7593,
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
    "membership": 7540,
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
    "membership": 7526,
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
    "membership": 7616,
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
    "membership": 7645,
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
    "membership": 7488,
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
    "membership": 7477,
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
    "membership": 7558,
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
    "membership": 7491,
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
    "membership": 7663,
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
    "membership": 7657,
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
    "membership": 7545,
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
    "membership": 7673,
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
    "membership": 7638,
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
    "membership": 7516,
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
    "membership": 7568,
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
    "membership": 7460,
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
    "membership": 7588,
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
    "membership": 7536,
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
    "membership": 7642,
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
    "membership": 7500,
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
    "membership": 7601,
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
    "membership": 7567,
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
    "membership": 7571,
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
    "membership": 7485,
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
    "membership": 7542,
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
    "membership": 7521,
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
    "membership": 7618,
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
    "membership": 7470,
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
    "membership": 7662,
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
    "membership": 7594,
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
    "membership": 7479,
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
    "membership": 7489,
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
    "membership": 7494,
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
    "membership": 7587,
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
    "membership": 7600,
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
    "membership": 7510,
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
    "membership": 7530,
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
    "membership": 7580,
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
    "membership": 7629,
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
    "membership": 7572,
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
    "membership": 7658,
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
    "membership": 7478,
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
    "membership": 7584,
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
    "membership": 7652,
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
    "membership": 7578,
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
    "membership": 7520,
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
    "membership": 7675,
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
    "membership": 7538,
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
    "membership": 7624,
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
    "membership": 7539,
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
    "membership": 7644,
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
    "membership": 7596,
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
    "membership": 7548,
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
    "membership": 7487,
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
    "membership": 7648,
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
    "membership": 7671,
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
    "membership": 7639,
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
    "membership": 7481,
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
    "membership": 7552,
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
    "membership": 7553,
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
    "membership": 7556,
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
    "membership": 7613,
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
    "membership": 7544,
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
    "membership": 7507,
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
    "membership": 7586,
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
    "membership": 7612,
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
    "membership": 7617,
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
    "membership": 7623,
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
    "membership": 7599,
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
    "membership": 7559,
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
    "membership": 7519,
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
    "membership": 7672,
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
    "membership": 7506,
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
    "membership": 7561,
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
    "membership": 7476,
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
    "membership": 7589,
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
    "membership": 7525,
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
    "membership": 7602,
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
    "membership": 7581,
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
    "membership": 7496,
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
    "membership": 7492,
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
    "membership": 7667,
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
    "membership": 7582,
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
    "membership": 7628,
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
    "membership": 7505,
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
    "membership": 7570,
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
    "membership": 7626,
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
    "membership": 7527,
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
    "membership": 7632,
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
    "membership": 7455,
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
    "membership": 7471,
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
    "membership": 7563,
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
    "membership": 7459,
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
    "membership": 7666,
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
    "membership": 7549,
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
    "membership": 7533,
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
    "membership": 7655,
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
    "membership": 7513,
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
    "membership": 7555,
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
    "membership": 7546,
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
    "membership": 7495,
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
    "membership": 7592,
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
    "membership": 7534,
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
    "membership": 7665,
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
    "membership": 7653,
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
    "membership": 7633,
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
    "membership": 7607,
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
    "membership": 7486,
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
    "membership": 7577,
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
    "membership": 7484,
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
    "membership": 7464,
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
    "membership": 7461,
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
    "membership": 7668,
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
    "membership": 7490,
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
    "membership": 7466,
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
    "membership": 7467,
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
    "membership": 7603,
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
    "membership": 7620,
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
    "membership": 7473,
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
    "membership": 7606,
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
    "membership": 7597,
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
    "membership": 7590,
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
    "membership": 7605,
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
    "membership": 7651,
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
    "membership": 7610,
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
    "membership": 7554,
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
    "membership": 7458,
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
    "membership": 7647,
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
    "membership": 7541,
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
    "membership": 7565,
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
    "membership": 7551,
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
    "membership": 7503,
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
    "membership": 7579,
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
    "membership": 7664,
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
    "membership": 7509,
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
    "membership": 7676,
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
    "membership": 7649,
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
    "membership": 7608,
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
    "membership": 7535,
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
    "membership": 7574,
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
    "membership": 7528,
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
    "membership": 7625,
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
    "membership": 7661,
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
    "membership": 7522,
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
    "membership": 7456,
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
    "membership": 7585,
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
    "membership": 7615,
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
    "membership": 7547,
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
    "membership": 7514,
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
    "membership": 7598,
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
    "membership": 7480,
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
    "membership": 7523,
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
    "membership": 7482,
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
    "membership": 7531,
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
    "membership": 7583,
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
    "membership": 7497,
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
    "membership": 7669,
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
    "membership": 7622,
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
    "membership": 7576,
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
    "membership": 7636,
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
    "membership": 7537,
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
    "membership": 7635,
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
    "membership": 7511,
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
    "membership": 7591,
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
    "membership": 7557,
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
    "membership": 7619,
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
    "membership": 7611,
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
    "membership": 7595,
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
    "membership": 7532,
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
    "membership": 7660,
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
    "membership": 7529,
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
    "membership": 7493,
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
    "membership": 7614,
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
    "membership": 7621,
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
    "membership": 7609,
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
    "membership": 7674,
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
  "date": "2026-12-25",
  "department": null,
  "department_name": "",
  "discipline": "",
  "ends_at": "21:00",
  "event": 887,
  "group": null,
  "group_name": "",
  "hours": 2,
  "id": 297,
  "kind": "practice",
  "kind_label": "Übungsabend",
  "leader": "",
  "leaders": [],
  "location": "",
  "note": "",
  "permit_required": true,
  "shooting": false,
  "shooting_enabled": true,
  "staff_leaders": [],
  "starts_at": "19:00",
  "title": "Übungsschießen",
  "version": 1,
  "weapon_class": ""
 },
 {
  "attendance": [
   {
    "first_name": "Anke",
    "in_group": false,
    "last_name": "Annahmer",
    "membership": 7560,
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
    "membership": 7646,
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
    "membership": 7515,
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
    "membership": 7465,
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
    "membership": 7550,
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
    "membership": 7469,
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
    "membership": 7569,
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
    "membership": 7524,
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
    "membership": 7472,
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
    "membership": 7498,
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
    "membership": 7499,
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
    "membership": 7575,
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
    "membership": 7641,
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
    "membership": 7656,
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
    "membership": 7483,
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
    "membership": 7518,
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
    "membership": 7564,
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
    "membership": 7502,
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
    "membership": 7474,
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
    "membership": 7562,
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
    "membership": 7475,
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
    "membership": 7604,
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
    "membership": 7468,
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
    "membership": 7517,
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
    "membership": 7573,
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
    "membership": 7637,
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
    "membership": 7512,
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
    "membership": 7627,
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
    "membership": 7457,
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
    "membership": 7501,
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
    "membership": 7631,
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
    "membership": 7543,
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
    "membership": 7659,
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
    "membership": 7463,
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
    "membership": 7654,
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
    "membership": 7593,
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
    "membership": 7540,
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
    "membership": 7526,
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
    "membership": 7616,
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
    "membership": 7645,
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
    "membership": 7488,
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
    "membership": 7477,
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
    "membership": 7558,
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
    "membership": 7491,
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
    "membership": 7663,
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
    "membership": 7657,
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
    "membership": 7545,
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
    "membership": 7673,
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
    "membership": 7638,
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
    "membership": 7516,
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
    "membership": 7568,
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
    "membership": 7460,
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
    "membership": 7588,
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
    "membership": 7536,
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
    "membership": 7642,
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
    "membership": 7500,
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
    "membership": 7601,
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
    "membership": 7567,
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
    "membership": 7571,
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
    "membership": 7485,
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
    "membership": 7542,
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
    "membership": 7521,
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
    "membership": 7618,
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
    "membership": 7470,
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
    "membership": 7662,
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
    "membership": 7594,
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
    "membership": 7479,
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
    "membership": 7489,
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
    "membership": 7494,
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
    "membership": 7587,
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
    "membership": 7600,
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
    "membership": 7510,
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
    "membership": 7530,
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
    "membership": 7580,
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
    "membership": 7629,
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
    "membership": 7572,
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
    "membership": 7658,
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
    "membership": 7478,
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
    "membership": 7584,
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
    "membership": 7652,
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
    "membership": 7578,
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
    "membership": 7520,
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
    "membership": 7675,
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
    "membership": 7538,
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
    "membership": 7624,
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
    "membership": 7539,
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
    "membership": 7644,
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
    "membership": 7596,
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
    "membership": 7548,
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
    "membership": 7487,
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
    "membership": 7648,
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
    "membership": 7671,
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
    "membership": 7639,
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
    "membership": 7481,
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
    "membership": 7552,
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
    "membership": 7553,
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
    "membership": 7556,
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
    "membership": 7613,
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
    "membership": 7544,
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
    "membership": 7507,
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
    "membership": 7586,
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
    "membership": 7612,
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
    "membership": 7617,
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
    "membership": 7623,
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
    "membership": 7599,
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
    "membership": 7559,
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
    "membership": 7519,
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
    "membership": 7672,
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
    "membership": 7506,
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
    "membership": 7561,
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
    "membership": 7476,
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
    "membership": 7589,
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
    "membership": 7525,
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
    "membership": 7602,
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
    "membership": 7581,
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
    "membership": 7496,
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
    "membership": 7492,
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
    "membership": 7667,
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
    "membership": 7582,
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
    "membership": 7628,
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
    "membership": 7505,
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
    "membership": 7570,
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
    "membership": 7626,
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
    "membership": 7527,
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
    "membership": 7632,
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
    "membership": 7455,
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
    "membership": 7471,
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
    "membership": 7563,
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
    "membership": 7459,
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
    "membership": 7666,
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
    "membership": 7549,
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
    "membership": 7533,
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
    "membership": 7655,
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
    "membership": 7513,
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
    "membership": 7555,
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
    "membership": 7546,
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
    "membership": 7495,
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
    "membership": 7592,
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
    "membership": 7534,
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
    "membership": 7665,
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
    "membership": 7653,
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
    "membership": 7633,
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
    "membership": 7607,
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
    "membership": 7486,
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
    "membership": 7577,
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
    "membership": 7484,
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
    "membership": 7464,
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
    "membership": 7461,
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
    "membership": 7668,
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
    "membership": 7490,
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
    "membership": 7466,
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
    "membership": 7467,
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
    "membership": 7603,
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
    "membership": 7620,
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
    "membership": 7473,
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
    "membership": 7606,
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
    "membership": 7597,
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
    "membership": 7590,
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
    "membership": 7605,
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
    "membership": 7651,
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
    "membership": 7610,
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
    "membership": 7554,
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
    "membership": 7458,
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
    "membership": 7647,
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
    "membership": 7541,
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
    "membership": 7565,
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
    "membership": 7551,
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
    "membership": 7503,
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
    "membership": 7579,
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
    "membership": 7664,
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
    "membership": 7509,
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
    "membership": 7676,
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
    "membership": 7649,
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
    "membership": 7608,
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
    "membership": 7535,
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
    "membership": 7574,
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
    "membership": 7528,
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
    "membership": 7625,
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
    "membership": 7661,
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
    "membership": 7522,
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
    "membership": 7456,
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
    "membership": 7585,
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
    "membership": 7615,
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
    "membership": 7547,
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
    "membership": 7514,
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
    "membership": 7598,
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
    "membership": 7480,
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
    "membership": 7523,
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
    "membership": 7482,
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
    "membership": 7531,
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
    "membership": 7583,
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
    "membership": 7497,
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
    "membership": 7669,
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
    "membership": 7622,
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
    "membership": 7576,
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
    "membership": 7636,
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
    "membership": 7537,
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
    "membership": 7635,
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
    "membership": 7511,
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
    "membership": 7591,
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
    "membership": 7557,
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
    "membership": 7619,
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
    "membership": 7611,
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
    "membership": 7595,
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
    "membership": 7532,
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
    "membership": 7660,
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
    "membership": 7529,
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
    "membership": 7493,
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
    "membership": 7614,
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
    "membership": 7621,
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
    "membership": 7609,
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
    "membership": 7674,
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
  "checkin_possible": true,
  "count": 0,
  "date": "2026-12-22",
  "department": null,
  "department_name": "",
  "discipline": "",
  "ends_at": "19:30",
  "event": null,
  "group": 60,
  "group_name": "Jugendtraining",
  "hours": 1.5,
  "id": 298,
  "kind": "training",
  "kind_label": "Training",
  "leader": "Mia Erdachtberg, Petra Beispiel",
  "leaders": [
   {
    "membership": 7485,
    "name": "Mia Erdachtberg"
   }
  ],
  "location": "Halle Musterweg",
  "note": "",
  "permit_required": true,
  "shooting": false,
  "shooting_enabled": true,
  "staff_leaders": [
   {
    "employment": 73,
    "name": "Petra Beispiel"
   }
  ],
  "starts_at": "18:00",
  "title": "Jugendtraining",
  "version": 1,
  "weapon_class": ""
 }
]

export const liste: (SessionList)[] = [
 {
  "can_edit": true,
  "end": "2027-07-10",
  "sessions": [
   {
    "caliber": "4,5 mm",
    "cancelled": false,
    "checkin_open": false,
    "count": 6,
    "date": "2026-10-22",
    "department": null,
    "department_name": "",
    "discipline": "Luftgewehr 10 m",
    "ends_at": "21:00",
    "event": null,
    "group": null,
    "group_name": "",
    "hours": 2,
    "id": 280,
    "kind": "training",
    "kind_label": "Training",
    "leader": "Vera Vorstand",
    "leaders": [],
    "location": "Luftgewehrstand",
    "note": "",
    "permit_required": false,
    "shooting": true,
    "staff_leaders": [],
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
    "date": "2026-12-25",
    "department": null,
    "department_name": "",
    "discipline": "",
    "ends_at": "21:00",
    "event": 887,
    "group": null,
    "group_name": "",
    "hours": 2,
    "id": 297,
    "kind": "practice",
    "kind_label": "Übungsabend",
    "leader": "",
    "leaders": [],
    "location": "",
    "note": "",
    "permit_required": true,
    "shooting": false,
    "staff_leaders": [],
    "starts_at": "19:00",
    "title": "Übungsschießen",
    "version": 1,
    "weapon_class": ""
   },
   {
    "caliber": "",
    "cancelled": false,
    "checkin_open": false,
    "count": 0,
    "date": "2026-12-22",
    "department": null,
    "department_name": "",
    "discipline": "",
    "ends_at": "19:30",
    "event": null,
    "group": 60,
    "group_name": "Jugendtraining",
    "hours": 1.5,
    "id": 298,
    "kind": "training",
    "kind_label": "Training",
    "leader": "Mia Erdachtberg, Petra Beispiel",
    "leaders": [
     {
      "membership": 7485,
      "name": "Mia Erdachtberg"
     }
    ],
    "location": "Halle Musterweg",
    "note": "",
    "permit_required": true,
    "shooting": false,
    "staff_leaders": [
     {
      "employment": 73,
      "name": "Petra Beispiel"
     }
    ],
    "starts_at": "18:00",
    "title": "Jugendtraining",
    "version": 1,
    "weapon_class": ""
   }
  ],
  "start": "2026-06-05"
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
    "confirmed_at": "2026-12-22T14:05:02.706462Z",
    "confirmed_by": "Vera Vorstand",
    "date": "2026-12-17",
    "discipline": "Luftgewehr 10 m",
    "external": false,
    "from_training": true,
    "id": 1270,
    "membership": 7481,
    "note": "",
    "own_weapon": null,
    "permit_required": false,
    "place": "Luftgewehrstand",
    "self_confirmed": false,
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
    "confirmed_at": "2026-12-22T14:05:02.489416Z",
    "confirmed_by": "Vera Vorstand",
    "date": "2026-11-26",
    "discipline": "KK-Gewehr 50 m",
    "external": false,
    "from_training": true,
    "id": 1239,
    "membership": 7481,
    "note": "",
    "own_weapon": null,
    "permit_required": true,
    "place": "Schießstand am Schützenhaus",
    "self_confirmed": false,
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
    "confirmed_at": "2026-12-22T14:05:02.311044Z",
    "confirmed_by": "Vera Vorstand",
    "date": "2026-11-05",
    "discipline": "Luftgewehr 10 m",
    "external": false,
    "from_training": true,
    "id": 1211,
    "membership": 7481,
    "note": "",
    "own_weapon": null,
    "permit_required": false,
    "place": "Luftgewehrstand",
    "self_confirmed": false,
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
    "confirmed_at": "2026-12-22T14:05:02.283241Z",
    "confirmed_by": "Vera Vorstand",
    "date": "2026-10-29",
    "discipline": "KK-Gewehr 50 m",
    "external": false,
    "from_training": true,
    "id": 1206,
    "membership": 7481,
    "note": "",
    "own_weapon": null,
    "permit_required": true,
    "place": "Schießstand am Schützenhaus",
    "self_confirmed": false,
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
      "end": "2026-01-22",
      "start": "2025-12-23"
     },
     {
      "count": 0,
      "end": "2026-02-22",
      "start": "2026-01-23"
     },
     {
      "count": 0,
      "end": "2026-03-22",
      "start": "2026-02-23"
     },
     {
      "count": 0,
      "end": "2026-04-22",
      "start": "2026-03-23"
     },
     {
      "count": 0,
      "end": "2026-05-22",
      "start": "2026-04-23"
     },
     {
      "count": 0,
      "end": "2026-06-22",
      "start": "2026-05-23"
     },
     {
      "count": 0,
      "end": "2026-07-22",
      "start": "2026-06-23"
     },
     {
      "count": 0,
      "end": "2026-08-22",
      "start": "2026-07-23"
     },
     {
      "count": 0,
      "end": "2026-09-22",
      "start": "2026-08-23"
     },
     {
      "count": 0,
      "end": "2026-10-22",
      "start": "2026-09-23"
     },
     {
      "count": 1,
      "end": "2026-11-22",
      "start": "2026-10-23"
     },
     {
      "count": 1,
      "end": "2026-12-22",
      "start": "2026-11-23"
     }
    ],
    "mostly_own_club": true,
    "needed": 18,
    "ok": false
   },
   "member_since": "2020-11-01",
   "on": "2026-12-22",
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
       "end": "2025-03-22",
       "start": "2024-12-23"
      },
      {
       "count": 0,
       "end": "2025-06-22",
       "start": "2025-03-23"
      },
      {
       "count": 0,
       "end": "2025-09-22",
       "start": "2025-06-23"
      },
      {
       "count": 0,
       "end": "2025-12-22",
       "start": "2025-09-23"
      },
      {
       "count": 0,
       "end": "2026-03-22",
       "start": "2025-12-23"
      },
      {
       "count": 0,
       "end": "2026-06-22",
       "start": "2026-03-23"
      },
      {
       "count": 0,
       "end": "2026-09-22",
       "start": "2026-06-23"
      },
      {
       "count": 0,
       "end": "2026-12-22",
       "start": "2026-09-23"
      }
     ],
     "weapon_class": "short",
     "years": [
      {
       "count": 0,
       "end": "2025-12-22",
       "start": "2024-12-23"
      },
      {
       "count": 0,
       "end": "2026-12-22",
       "start": "2025-12-23"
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
       "end": "2025-03-22",
       "start": "2024-12-23"
      },
      {
       "count": 0,
       "end": "2025-06-22",
       "start": "2025-03-23"
      },
      {
       "count": 0,
       "end": "2025-09-22",
       "start": "2025-06-23"
      },
      {
       "count": 0,
       "end": "2025-12-22",
       "start": "2025-09-23"
      },
      {
       "count": 0,
       "end": "2026-03-22",
       "start": "2025-12-23"
      },
      {
       "count": 0,
       "end": "2026-06-22",
       "start": "2026-03-23"
      },
      {
       "count": 0,
       "end": "2026-09-22",
       "start": "2026-06-23"
      },
      {
       "count": 2,
       "end": "2026-12-22",
       "start": "2026-09-23"
      }
     ],
     "weapon_class": "long",
     "years": [
      {
       "count": 0,
       "end": "2025-12-22",
       "start": "2024-12-23"
      },
      {
       "count": 2,
       "end": "2026-12-22",
       "start": "2025-12-23"
      }
     ]
    }
   ],
   "start_12": "2025-12-23",
   "start_24": "2024-12-23"
  },
  "membership": 7481,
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
    "date": "2026-12-22",
    "discipline": "KK-Pistole",
    "external": true,
    "from_training": false,
    "id": 1274,
    "membership": 7485,
    "note": "",
    "own_weapon": false,
    "permit_required": true,
    "place": "Schießanlage Beispielhausen",
    "self_confirmed": false,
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
    "confirmed_at": "2026-12-22T14:05:26.154091Z",
    "confirmed_by": "Vera Vorstand",
    "date": "2026-12-22",
    "discipline": "KK-Pistole",
    "external": false,
    "from_training": false,
    "id": 1273,
    "membership": 7485,
    "note": "",
    "own_weapon": true,
    "permit_required": true,
    "place": "Schießstand am Schützenhaus",
    "self_confirmed": false,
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
    "confirmed_at": "2026-12-22T14:05:02.673791Z",
    "confirmed_by": "Vera Vorstand",
    "date": "2026-12-17",
    "discipline": "Luftgewehr 10 m",
    "external": false,
    "from_training": true,
    "id": 1266,
    "membership": 7485,
    "note": "",
    "own_weapon": null,
    "permit_required": false,
    "place": "Luftgewehrstand",
    "self_confirmed": false,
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
    "confirmed_at": "2026-12-22T14:05:02.564590Z",
    "confirmed_by": "Vera Vorstand",
    "date": "2026-12-03",
    "discipline": "Luftgewehr 10 m",
    "external": false,
    "from_training": true,
    "id": 1248,
    "membership": 7485,
    "note": "",
    "own_weapon": null,
    "permit_required": false,
    "place": "Luftgewehrstand",
    "self_confirmed": false,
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
    "confirmed_at": "2026-12-22T14:05:02.483379Z",
    "confirmed_by": "Vera Vorstand",
    "date": "2026-11-26",
    "discipline": "KK-Gewehr 50 m",
    "external": false,
    "from_training": true,
    "id": 1238,
    "membership": 7485,
    "note": "",
    "own_weapon": null,
    "permit_required": true,
    "place": "Schießstand am Schützenhaus",
    "self_confirmed": false,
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
    "confirmed_at": "2026-12-22T14:05:02.452139Z",
    "confirmed_by": "Vera Vorstand",
    "date": "2026-11-19",
    "discipline": "Luftgewehr 10 m",
    "external": false,
    "from_training": true,
    "id": 1232,
    "membership": 7485,
    "note": "",
    "own_weapon": null,
    "permit_required": false,
    "place": "Luftgewehrstand",
    "self_confirmed": false,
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
    "confirmed_at": "2026-12-22T14:05:02.425034Z",
    "confirmed_by": "Vera Vorstand",
    "date": "2026-11-12",
    "discipline": "KK-Gewehr 50 m",
    "external": false,
    "from_training": true,
    "id": 1227,
    "membership": 7485,
    "note": "",
    "own_weapon": null,
    "permit_required": true,
    "place": "Schießstand am Schützenhaus",
    "self_confirmed": false,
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
    "confirmed_at": "2026-12-22T14:05:02.275899Z",
    "confirmed_by": "Vera Vorstand",
    "date": "2026-10-29",
    "discipline": "KK-Gewehr 50 m",
    "external": false,
    "from_training": true,
    "id": 1205,
    "membership": 7485,
    "note": "",
    "own_weapon": null,
    "permit_required": true,
    "place": "Schießstand am Schützenhaus",
    "self_confirmed": false,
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
    "confirmed_at": "2026-12-22T14:05:02.198373Z",
    "confirmed_by": "Vera Vorstand",
    "date": "2026-10-22",
    "discipline": "Luftgewehr 10 m",
    "external": false,
    "from_training": true,
    "id": 1193,
    "membership": 7485,
    "note": "",
    "own_weapon": null,
    "permit_required": false,
    "place": "Luftgewehrstand",
    "self_confirmed": false,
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
      "end": "2026-01-22",
      "start": "2025-12-23"
     },
     {
      "count": 0,
      "end": "2026-02-22",
      "start": "2026-01-23"
     },
     {
      "count": 0,
      "end": "2026-03-22",
      "start": "2026-02-23"
     },
     {
      "count": 0,
      "end": "2026-04-22",
      "start": "2026-03-23"
     },
     {
      "count": 0,
      "end": "2026-05-22",
      "start": "2026-04-23"
     },
     {
      "count": 0,
      "end": "2026-06-22",
      "start": "2026-05-23"
     },
     {
      "count": 0,
      "end": "2026-07-22",
      "start": "2026-06-23"
     },
     {
      "count": 0,
      "end": "2026-08-22",
      "start": "2026-07-23"
     },
     {
      "count": 0,
      "end": "2026-09-22",
      "start": "2026-08-23"
     },
     {
      "count": 0,
      "end": "2026-10-22",
      "start": "2026-09-23"
     },
     {
      "count": 2,
      "end": "2026-11-22",
      "start": "2026-10-23"
     },
     {
      "count": 2,
      "end": "2026-12-22",
      "start": "2026-11-23"
     }
    ],
    "mostly_own_club": true,
    "needed": 18,
    "ok": false
   },
   "member_since": "2021-04-01",
   "on": "2026-12-22",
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
       "end": "2025-03-22",
       "start": "2024-12-23"
      },
      {
       "count": 0,
       "end": "2025-06-22",
       "start": "2025-03-23"
      },
      {
       "count": 0,
       "end": "2025-09-22",
       "start": "2025-06-23"
      },
      {
       "count": 0,
       "end": "2025-12-22",
       "start": "2025-09-23"
      },
      {
       "count": 0,
       "end": "2026-03-22",
       "start": "2025-12-23"
      },
      {
       "count": 0,
       "end": "2026-06-22",
       "start": "2026-03-23"
      },
      {
       "count": 0,
       "end": "2026-09-22",
       "start": "2026-06-23"
      },
      {
       "count": 1,
       "end": "2026-12-22",
       "start": "2026-09-23"
      }
     ],
     "weapon_class": "short",
     "years": [
      {
       "count": 0,
       "end": "2025-12-22",
       "start": "2024-12-23"
      },
      {
       "count": 1,
       "end": "2026-12-22",
       "start": "2025-12-23"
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
       "end": "2025-03-22",
       "start": "2024-12-23"
      },
      {
       "count": 0,
       "end": "2025-06-22",
       "start": "2025-03-23"
      },
      {
       "count": 0,
       "end": "2025-09-22",
       "start": "2025-06-23"
      },
      {
       "count": 0,
       "end": "2025-12-22",
       "start": "2025-09-23"
      },
      {
       "count": 0,
       "end": "2026-03-22",
       "start": "2025-12-23"
      },
      {
       "count": 0,
       "end": "2026-06-22",
       "start": "2026-03-23"
      },
      {
       "count": 0,
       "end": "2026-09-22",
       "start": "2026-06-23"
      },
      {
       "count": 3,
       "end": "2026-12-22",
       "start": "2026-09-23"
      }
     ],
     "weapon_class": "long",
     "years": [
      {
       "count": 0,
       "end": "2025-12-22",
       "start": "2024-12-23"
      },
      {
       "count": 3,
       "end": "2026-12-22",
       "start": "2025-12-23"
      }
     ]
    }
   ],
   "start_12": "2025-12-23",
   "start_24": "2024-12-23"
  },
  "membership": 7485,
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
    "last": "2026-12-17",
    "membership": 7481,
    "name": "Britta Musterfeld",
    "pending": 0
   },
   {
    "count_24": 5,
    "last": "2026-12-17",
    "membership": 7482,
    "name": "Felix Skizzenbach",
    "pending": 0
   },
   {
    "count_24": 7,
    "last": "2026-12-17",
    "membership": 7488,
    "name": "Ludwig Beispielhoff",
    "pending": 0
   },
   {
    "count_24": 8,
    "last": "2026-12-22",
    "membership": 7485,
    "name": "Mia Erdachtberg",
    "pending": 1
   },
   {
    "count_24": 4,
    "last": "2026-12-03",
    "membership": 7478,
    "name": "Mia Fiktiwski",
    "pending": 0
   },
   {
    "count_24": 7,
    "last": "2026-12-17",
    "membership": 7479,
    "name": "Nils Exemplarius",
    "pending": 0
   },
   {
    "count_24": 8,
    "last": "2026-12-17",
    "membership": 7487,
    "name": "Nils Modellhaus",
    "pending": 0
   },
   {
    "count_24": 4,
    "last": "2026-12-10",
    "membership": 7476,
    "name": "Nils Musterkötter",
    "pending": 0
   },
   {
    "count_24": 6,
    "last": "2026-12-17",
    "membership": 7486,
    "name": "Nils Probst-Erfunden",
    "pending": 0
   },
   {
    "count_24": 6,
    "last": "2026-12-17",
    "membership": 7477,
    "name": "Nora Beispielhoff",
    "pending": 0
   },
   {
    "count_24": 6,
    "last": "2026-12-17",
    "membership": 7489,
    "name": "Robert Exemplarius",
    "pending": 0
   },
   {
    "count_24": 5,
    "last": "2026-12-17",
    "membership": 7484,
    "name": "Timo Probst-Erfunden",
    "pending": 0
   },
   {
    "count_24": 7,
    "last": "2026-12-10",
    "membership": 7480,
    "name": "Viktor Simulanski",
    "pending": 0
   },
   {
    "count_24": 4,
    "last": "2026-12-17",
    "membership": 7483,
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
    "date": "2026-12-22",
    "discipline": "KK-Pistole",
    "external": true,
    "from_training": false,
    "id": 1274,
    "membership": 7485,
    "name": "Mia Erdachtberg",
    "note": "",
    "own_weapon": false,
    "permit_required": true,
    "place": "Schießanlage Beispielhausen",
    "self_confirmed": false,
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
