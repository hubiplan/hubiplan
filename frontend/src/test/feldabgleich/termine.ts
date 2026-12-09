// Erzeugt von scripts/feldabgleich.mjs aus backend/config/feldabgleich, nicht von Hand ändern.
// Echte Antworten des Servers (Demoverein, erfundene Daten). Meldet die Typprüfung
// hier einen Fehler, passen Server und Typ nicht zusammen: den Typ in
// src/api/events.ts anpassen (oder den Server).
import type { EventCategory, EventDetail, EventList, ExternalCalendar, Publication, ResponseList, Sharing } from '../../api/events.ts'

export const freigabe: (Sharing)[] = [
 {
  "down_possible": true,
  "editable": true,
  "share_down": true,
  "share_up": false,
  "units": [
   {
    "has_children": true,
    "id": 1335,
    "name": "Gren",
    "own_admin": false,
    "share_down": true,
    "share_up": true
   },
   {
    "has_children": true,
    "id": 1339,
    "name": "Jäger",
    "own_admin": true,
    "share_down": true,
    "share_up": true
   },
   {
    "has_children": true,
    "id": 1344,
    "name": "Lust",
    "own_admin": false,
    "share_down": true,
    "share_up": true
   },
   {
    "has_children": true,
    "id": 1347,
    "name": "Art",
    "own_admin": false,
    "share_down": true,
    "share_up": true
   },
   {
    "has_children": true,
    "id": 1350,
    "name": "Reiter",
    "own_admin": false,
    "share_down": true,
    "share_up": true
   },
   {
    "has_children": true,
    "id": 1353,
    "name": "Scheibe",
    "own_admin": false,
    "share_down": true,
    "share_up": true
   },
   {
    "has_children": false,
    "id": 1356,
    "name": "Tambour",
    "own_admin": false,
    "share_down": true,
    "share_up": true
   },
   {
    "has_children": false,
    "id": 1357,
    "name": "Jugendgruppe",
    "own_admin": false,
    "share_down": true,
    "share_up": true
   }
  ],
  "up_possible": false
 }
]

export const fremde_kalender: (ExternalCalendar[])[] = [
 [
  {
   "category": {
    "color": "#b5462f",
    "id": 283,
    "name": "Fest"
   },
   "event_count": 1,
   "has_secret": false,
   "has_token": true,
   "hidden": [
    {
     "key": "187a1b26430f84f4aa2f56acc0374892e4be2e57",
     "starts_at": "2027-01-05T09:00:00+00:00",
     "title": "Bezirksjugendtag"
    }
   ],
   "id": 41,
   "is_active": true,
   "kind": "ical",
   "kind_label": "Kalender-Abo (iCal)",
   "last_error": "",
   "last_successful_sync_at": "2026-12-09T09:42:14.335164Z",
   "last_sync_at": "2026-12-09T09:42:14.335164Z",
   "name": "Bezirksverband",
   "share_down": false,
   "stale_hidden": false,
   "visibility": "members"
  }
 ]
]

export const kategorien: (EventCategory[])[] = [
 [
  {
   "color": "#b5462f",
   "id": 283,
   "is_active": true,
   "name": "Fest"
  },
  {
   "color": "#6a4f8f",
   "id": 286,
   "is_active": true,
   "name": "Geselliges"
  },
  {
   "color": "#3f6f2f",
   "id": 285,
   "is_active": true,
   "name": "Schießen"
  },
  {
   "color": "#8a5a12",
   "id": 284,
   "is_active": true,
   "name": "Umzug"
  },
  {
   "color": "#2f5f8f",
   "id": 282,
   "is_active": true,
   "name": "Versammlung"
  }
 ]
]

export const liste: (EventList)[] = [
 {
  "can_manage": true,
  "categories": [
   {
    "color": "#b5462f",
    "id": 283,
    "is_active": true,
    "name": "Fest"
   },
   {
    "color": "#6a4f8f",
    "id": 286,
    "is_active": true,
    "name": "Geselliges"
   },
   {
    "color": "#3f6f2f",
    "id": 285,
    "is_active": true,
    "name": "Schießen"
   },
   {
    "color": "#8a5a12",
    "id": 284,
    "is_active": true,
    "name": "Umzug"
   },
   {
    "color": "#2f5f8f",
    "id": 282,
    "is_active": true,
    "name": "Versammlung"
   }
  ],
  "from": "2026-05-23T00:00:00+02:00",
  "items": [
   {
    "address": "",
    "all_day": false,
    "can_edit": true,
    "category": {
     "color": "#2f5f8f",
     "id": 282,
     "name": "Versammlung"
    },
    "changed_at": null,
    "department_id": null,
    "ends_at": "2026-06-08T21:30:00+02:00",
    "event_id": 1717,
    "hide_end_time": false,
    "is_cancelled": false,
    "is_moved": false,
    "is_series": true,
    "key": "1717-20260608T173000Z",
    "level": "club",
    "location": "",
    "note": "",
    "original_start": "2026-06-08T19:30:00+02:00",
    "own": true,
    "owner": "SV Musterstadt",
    "rsvp_deadline": null,
    "rsvp_enabled": false,
    "source": null,
    "starts_at": "2026-06-08T19:30:00+02:00",
    "title": "Sitzung der Korpsführer",
    "video": null,
    "visibility": "board"
   },
   {
    "address": "",
    "all_day": false,
    "can_edit": false,
    "category": {
     "color": "#6a4f8f",
     "id": 286,
     "name": "Geselliges"
    },
    "changed_at": null,
    "department_id": 1340,
    "ends_at": "2026-06-20T23:00:00+02:00",
    "event_id": 1726,
    "hide_end_time": false,
    "is_cancelled": false,
    "is_moved": false,
    "is_series": true,
    "key": "1726-20260620T180000Z",
    "level": "department",
    "location": "",
    "note": "",
    "original_start": "2026-06-20T20:00:00+02:00",
    "own": false,
    "owner": "Jägerzug Grünröcke",
    "rsvp_deadline": null,
    "rsvp_enabled": false,
    "source": null,
    "starts_at": "2026-06-20T20:00:00+02:00",
    "title": "Zugabend",
    "video": null,
    "visibility": "members"
   },
   {
    "address": "",
    "all_day": false,
    "can_edit": true,
    "category": null,
    "changed_at": null,
    "department_id": null,
    "ends_at": "2026-10-30T13:00:00Z",
    "event_id": 1731,
    "hide_end_time": false,
    "is_cancelled": false,
    "is_moved": false,
    "is_series": false,
    "key": "1731-20261030T080000Z",
    "level": "club",
    "location": "Schützenhaus",
    "note": "",
    "original_start": "2026-10-30T08:00:00Z",
    "own": true,
    "owner": "SV Musterstadt",
    "rsvp_deadline": null,
    "rsvp_enabled": false,
    "source": null,
    "starts_at": "2026-10-30T08:00:00Z",
    "title": "Arbeitseinsatz Schützenhaus",
    "video": null,
    "visibility": "members"
   },
   {
    "address": "",
    "all_day": false,
    "can_edit": false,
    "category": {
     "color": "#b5462f",
     "id": 283,
     "name": "Fest"
    },
    "changed_at": null,
    "department_id": null,
    "ends_at": "2026-12-29T20:00:00Z",
    "event_id": 1739,
    "hide_end_time": false,
    "is_cancelled": false,
    "is_moved": false,
    "is_series": false,
    "key": "1739-20261229T180000Z",
    "level": "club",
    "location": "Musterhalle",
    "note": "",
    "original_start": "2026-12-29T18:00:00Z",
    "own": true,
    "owner": "SV Musterstadt",
    "rsvp_deadline": null,
    "rsvp_enabled": false,
    "source": "Bezirksverband",
    "starts_at": "2026-12-29T18:00:00Z",
    "title": "Bezirksversammlung",
    "video": null,
    "visibility": "members"
   },
   {
    "address": "",
    "all_day": false,
    "can_edit": true,
    "category": {
     "color": "#6a4f8f",
     "id": 286,
     "name": "Geselliges"
    },
    "changed_at": "2026-12-09T09:42:11.445521Z",
    "department_id": null,
    "ends_at": "2027-05-23T13:00:00Z",
    "event_id": 1718,
    "hide_end_time": false,
    "is_cancelled": false,
    "is_moved": false,
    "is_series": false,
    "key": "1718-20270523T100000Z",
    "level": "club",
    "location": "Festwiese",
    "note": "",
    "original_start": "2027-05-23T10:00:00Z",
    "own": true,
    "owner": "SV Musterstadt",
    "rsvp_deadline": "2027-05-21T09:00:00Z",
    "rsvp_enabled": true,
    "source": null,
    "starts_at": "2027-05-23T10:00:00Z",
    "title": "Biwak",
    "video": null,
    "visibility": "public"
   }
  ],
  "rsvp_allowed": true,
  "to": "2027-07-28T00:00:00+02:00",
  "units": [
   {
    "depth": 0,
    "id": 1357,
    "name": "Jugendgruppe",
    "path": "Jugendgruppe"
   }
  ]
 }
]

export const rueckmeldungen: (ResponseList)[] = [
 {
  "capacity": null,
  "event_id": 1715,
  "items": [],
  "open": [
   {
    "departments": "Batterie Donnerhall",
    "membership_id": 12602,
    "name": "Annahmer, Anke"
   },
   {
    "departments": "Tambourkorps Musterstadt",
    "membership_id": 12688,
    "name": "Annahmer, Carsten"
   },
   {
    "departments": "Jägerzug Hörnerklang",
    "membership_id": 12557,
    "name": "Annahmer, Dennis"
   },
   {
    "departments": "Grenadierzug Eichenlaub",
    "membership_id": 12507,
    "name": "Annahmer, Emil"
   },
   {
    "departments": "Zug Gut Schuss",
    "membership_id": 12592,
    "name": "Annahmer, Hannes"
   },
   {
    "departments": "Grenadierzug Treue Kameraden",
    "membership_id": 12511,
    "name": "Annahmer, Jakob"
   },
   {
    "departments": "Batterie Donnerhall",
    "membership_id": 12611,
    "name": "Annahmer, Kurt"
   },
   {
    "departments": "Jägerzug Hörnerklang",
    "membership_id": 12566,
    "name": "Annahmer, Nils"
   },
   {
    "departments": "Grenadierzug Treue Kameraden",
    "membership_id": 12514,
    "name": "Annahmer, Theresa"
   },
   {
    "departments": "Jägerzug Grünröcke",
    "membership_id": 12540,
    "name": "Annahmer, Ulrich"
   },
   {
    "departments": "Jägerzug Waldeslust",
    "membership_id": 12541,
    "name": "Annahmer, Ulrich"
   },
   {
    "departments": "Batterie Pulverdampf",
    "membership_id": 12617,
    "name": "Annahmer, Viktor"
   },
   {
    "departments": "Tambourkorps Musterstadt",
    "membership_id": 12683,
    "name": "Annahmer, Viktor"
   },
   {
    "departments": "Tambourkorps Musterstadt",
    "membership_id": 12698,
    "name": "Annahmer, Viktor"
   },
   {
    "departments": "Grenadierzug Frohsinn",
    "membership_id": 12525,
    "name": "Annahmer, Walter"
   },
   {
    "departments": "Jägerzug Hörnerklang",
    "membership_id": 12560,
    "name": "Ausdenk, Bruno"
   },
   {
    "departments": "Batterie Donnerhall",
    "membership_id": 12606,
    "name": "Ausdenk, Carsten"
   },
   {
    "departments": "Jägerzug Waldeslust",
    "membership_id": 12544,
    "name": "Ausdenk, Felix"
   },
   {
    "departments": "Grenadierzug Treue Kameraden",
    "membership_id": 12516,
    "name": "Ausdenk, Greta"
   },
   {
    "departments": "Batterie Donnerhall",
    "membership_id": 12604,
    "name": "Ausdenk, Luise"
   },
   {
    "departments": "Grenadierzug Treue Kameraden",
    "membership_id": 12517,
    "name": "Ausgedachtler, Albert"
   },
   {
    "departments": "Reiterzug Hufeisen",
    "membership_id": 12646,
    "name": "Ausgedachtler, Bruno"
   },
   {
    "departments": "Grenadierzug Treue Kameraden",
    "membership_id": 12510,
    "name": "Ausgedachtler, Carsten"
   },
   {
    "departments": "Jägerzug Hörnerklang",
    "membership_id": 12559,
    "name": "Ausgedachtler, Carsten"
   },
   {
    "departments": "Batterie Pulverdampf",
    "membership_id": 12615,
    "name": "Ausgedachtler, Dennis"
   },
   {
    "departments": "Tambourkorps Musterstadt",
    "membership_id": 12679,
    "name": "Ausgedachtler, Hanna"
   },
   {
    "departments": "Jägerzug Hörnerklang",
    "membership_id": 12554,
    "name": "Ausgedachtler, Hannes"
   },
   {
    "departments": "Zug Zehner",
    "membership_id": 12669,
    "name": "Ausgedachtler, Hannes"
   },
   {
    "departments": "Grenadierzug Eichenlaub",
    "membership_id": 12499,
    "name": "Ausgedachtler, Ida"
   },
   {
    "departments": "Jägerzug Waldeslust",
    "membership_id": 12543,
    "name": "Ausgedachtler, Klara"
   },
   {
    "departments": "Tambourkorps Musterstadt",
    "membership_id": 12673,
    "name": "Ausgedachtler, Kurt"
   },
   {
    "departments": "Zug Fröhliche Runde",
    "membership_id": 12585,
    "name": "Ausgedachtler, Paula"
   },
   {
    "departments": "",
    "membership_id": 12701,
    "name": "Ausgedachtler, Sven"
   },
   {
    "departments": "Grenadierzug Eichenlaub",
    "membership_id": 12505,
    "name": "Ausgedachtler, Walter"
   },
   {
    "departments": "Tambourkorps Musterstadt",
    "membership_id": 12696,
    "name": "Beispielhoff, Bruno"
   },
   {
    "departments": "Reiterzug Hufeisen",
    "membership_id": 12635,
    "name": "Beispielhoff, Dennis"
   },
   {
    "departments": "Zug Fröhliche Runde",
    "membership_id": 12582,
    "name": "Beispielhoff, Frieda"
   },
   {
    "departments": "Jägerzug Edelweiß",
    "membership_id": 12568,
    "name": "Beispielhoff, Hannes"
   },
   {
    "departments": "Zug Ins Schwarze",
    "membership_id": 12658,
    "name": "Beispielhoff, Klara"
   },
   {
    "departments": "Tambourkorps Musterstadt",
    "membership_id": 12687,
    "name": "Beispielhoff, Klara"
   },
   {
    "departments": "Jägerzug Grünröcke",
    "membership_id": 12530,
    "name": "Beispielhoff, Ludwig"
   },
   {
    "departments": "Grenadierzug Treue Kameraden",
    "membership_id": 12519,
    "name": "Beispielhoff, Nora"
   },
   {
    "departments": "Zug Gut Schuss",
    "membership_id": 12600,
    "name": "Beispielhoff, Oskar"
   },
   {
    "departments": "Jägerzug Grünröcke",
    "membership_id": 12533,
    "name": "Beispielhoff, Paul"
   },
   {
    "departments": "",
    "membership_id": 12705,
    "name": "Beispielhoff, Robert"
   },
   {
    "departments": "Tambourkorps Musterstadt",
    "membership_id": 12699,
    "name": "Beispielhoff, Sven"
   },
   {
    "departments": "Zug Fröhliche Runde",
    "membership_id": 12587,
    "name": "Beispielhoff, Yannick"
   },
   {
    "departments": "",
    "membership_id": 12715,
    "name": "Entwurfner, Anke"
   },
   {
    "departments": "Tambourkorps Musterstadt",
    "membership_id": 12680,
    "name": "Entwurfner, Carsten"
   },
   {
    "departments": "Jägerzug Hörnerklang",
    "membership_id": 12558,
    "name": "Entwurfner, Jakob"
   },
   {
    "departments": "Batterie Donnerhall",
    "membership_id": 12610,
    "name": "Entwurfner, Nils"
   },
   {
    "departments": "Grenadierzug Eichenlaub",
    "membership_id": 12502,
    "name": "Entwurfner, Oskar"
   },
   {
    "departments": "Reiterzug Steigbügel",
    "membership_id": 12630,
    "name": "Entwurfner, Paul"
   },
   {
    "departments": "Jägerzug Edelweiß",
    "membership_id": 12578,
    "name": "Entwurfner, Rita"
   },
   {
    "departments": "Tambourkorps Musterstadt",
    "membership_id": 12684,
    "name": "Entwurfner, Sven"
   },
   {
    "departments": "Jägerzug Waldeslust",
    "membership_id": 12542,
    "name": "Entwurfner, Ulrich"
   },
   {
    "departments": "Reiterzug Hufeisen",
    "membership_id": 12643,
    "name": "Erdachtberg, Gregor"
   },
   {
    "departments": "Batterie Donnerhall",
    "membership_id": 12609,
    "name": "Erdachtberg, Hannes"
   },
   {
    "departments": "Batterie Donnerhall",
    "membership_id": 12613,
    "name": "Erdachtberg, Hannes"
   },
   {
    "departments": "Jägerzug Grünröcke",
    "membership_id": 12527,
    "name": "Erdachtberg, Mia"
   },
   {
    "departments": "Zug Fröhliche Runde",
    "membership_id": 12584,
    "name": "Exemplarius, Felix"
   },
   {
    "departments": "Jägerzug Hörnerklang",
    "membership_id": 12563,
    "name": "Exemplarius, Hanna"
   },
   {
    "departments": "Zug Zehner",
    "membership_id": 12660,
    "name": "Exemplarius, Hanna"
   },
   {
    "departments": "Grenadierzug Treue Kameraden",
    "membership_id": 12512,
    "name": "Exemplarius, Hannes"
   },
   {
    "departments": "",
    "membership_id": 12704,
    "name": "Exemplarius, Jakob"
   },
   {
    "departments": "Reiterzug Hufeisen",
    "membership_id": 12636,
    "name": "Exemplarius, Malte"
   },
   {
    "departments": "Grenadierzug Frohsinn",
    "membership_id": 12521,
    "name": "Exemplarius, Nils"
   },
   {
    "departments": "Jägerzug Grünröcke",
    "membership_id": 12531,
    "name": "Exemplarius, Robert"
   },
   {
    "departments": "Jägerzug Grünröcke",
    "membership_id": 12536,
    "name": "Exemplarius, Sven"
   },
   {
    "departments": "Reiterzug Steigbügel",
    "membership_id": 12629,
    "name": "Exemplarius, Sven"
   },
   {
    "departments": "Reiterzug Hufeisen",
    "membership_id": 12642,
    "name": "Fiktiwski, Bruno"
   },
   {
    "departments": "Jägerzug Waldeslust",
    "membership_id": 12552,
    "name": "Fiktiwski, Carsten"
   },
   {
    "departments": "Jägerzug Edelweiß",
    "membership_id": 12572,
    "name": "Fiktiwski, Dana"
   },
   {
    "departments": "Batterie Pulverdampf",
    "membership_id": 12622,
    "name": "Fiktiwski, Felix"
   },
   {
    "departments": "Zug Zehner",
    "membership_id": 12671,
    "name": "Fiktiwski, Ingo"
   },
   {
    "departments": "Batterie Pulverdampf",
    "membership_id": 12614,
    "name": "Fiktiwski, Jakob"
   },
   {
    "departments": "Tambourkorps Musterstadt",
    "membership_id": 12700,
    "name": "Fiktiwski, Jakob"
   },
   {
    "departments": "Grenadierzug Frohsinn",
    "membership_id": 12520,
    "name": "Fiktiwski, Mia"
   },
   {
    "departments": "Reiterzug Steigbügel",
    "membership_id": 12626,
    "name": "Fiktiwski, Paul"
   },
   {
    "departments": "Tambourkorps Musterstadt",
    "membership_id": 12694,
    "name": "Fiktiwski, Rita"
   },
   {
    "departments": "Batterie Pulverdampf",
    "membership_id": 12620,
    "name": "Fiktiwski, Robert"
   },
   {
    "departments": "Jägerzug Hörnerklang",
    "membership_id": 12562,
    "name": "Fiktiwski, Viktor"
   },
   {
    "departments": "Grenadierzug Eichenlaub",
    "membership_id": 12717,
    "name": "Kassenprüfer, Karl"
   },
   {
    "departments": "Zug Fröhliche Runde",
    "membership_id": 12580,
    "name": "Modellhaus, Albert"
   },
   {
    "departments": "Zug Zehner",
    "membership_id": 12666,
    "name": "Modellhaus, Carsten"
   },
   {
    "departments": "Zug Fröhliche Runde",
    "membership_id": 12581,
    "name": "Modellhaus, Gregor"
   },
   {
    "departments": "Tambourkorps Musterstadt",
    "membership_id": 12686,
    "name": "Modellhaus, Gregor"
   },
   {
    "departments": "Reiterzug Hufeisen",
    "membership_id": 12638,
    "name": "Modellhaus, Hannes"
   },
   {
    "departments": "Zug Gut Schuss",
    "membership_id": 12590,
    "name": "Modellhaus, Ingo"
   },
   {
    "departments": "Jägerzug Grünröcke",
    "membership_id": 12529,
    "name": "Modellhaus, Nils"
   },
   {
    "departments": "Tambourkorps Musterstadt",
    "membership_id": 12690,
    "name": "Modellhaus, Oskar"
   },
   {
    "departments": "",
    "membership_id": 12713,
    "name": "Modellhaus, Robert"
   },
   {
    "departments": "Tambourkorps Musterstadt",
    "membership_id": 12681,
    "name": "Modellhaus, Viktor"
   },
   {
    "departments": "Grenadierzug Frohsinn",
    "membership_id": 12523,
    "name": "Musterfeld, Britta"
   },
   {
    "departments": "Zug Gut Schuss",
    "membership_id": 12594,
    "name": "Musterfeld, Britta"
   },
   {
    "departments": "Zug Gut Schuss",
    "membership_id": 12595,
    "name": "Musterfeld, Carsten"
   },
   {
    "departments": "Zug Gut Schuss",
    "membership_id": 12598,
    "name": "Musterfeld, Felix"
   },
   {
    "departments": "Zug Ins Schwarze",
    "membership_id": 12655,
    "name": "Musterfeld, Frieda"
   },
   {
    "departments": "Zug Fröhliche Runde",
    "membership_id": 12586,
    "name": "Musterfeld, Greta"
   },
   {
    "departments": "Jägerzug Waldeslust",
    "membership_id": 12549,
    "name": "Musterfeld, Mia"
   },
   {
    "departments": "Reiterzug Steigbügel",
    "membership_id": 12628,
    "name": "Musterkötter, Anke"
   },
   {
    "departments": "Zug Ins Schwarze",
    "membership_id": 12654,
    "name": "Musterkötter, Britta"
   },
   {
    "departments": "Zug Zehner",
    "membership_id": 12659,
    "name": "Musterkötter, Carsten"
   },
   {
    "departments": "Zug Zehner",
    "membership_id": 12665,
    "name": "Musterkötter, Dana"
   },
   {
    "departments": "Reiterzug Hufeisen",
    "membership_id": 12641,
    "name": "Musterkötter, Eva"
   },
   {
    "departments": "Batterie Donnerhall",
    "membership_id": 12601,
    "name": "Musterkötter, Ida"
   },
   {
    "departments": "Jägerzug Hörnerklang",
    "membership_id": 12561,
    "name": "Musterkötter, Julia"
   },
   {
    "departments": "",
    "membership_id": 12714,
    "name": "Musterkötter, Kurt"
   },
   {
    "departments": "Jägerzug Waldeslust",
    "membership_id": 12548,
    "name": "Musterkötter, Malte"
   },
   {
    "departments": "Batterie Donnerhall",
    "membership_id": 12603,
    "name": "Musterkötter, Malte"
   },
   {
    "departments": "Grenadierzug Treue Kameraden",
    "membership_id": 12518,
    "name": "Musterkötter, Nils"
   },
   {
    "departments": "Reiterzug Steigbügel",
    "membership_id": 12631,
    "name": "Musterkötter, Nils"
   },
   {
    "departments": "Jägerzug Hörnerklang",
    "membership_id": 12567,
    "name": "Musterkötter, Nora"
   },
   {
    "departments": "Reiterzug Hufeisen",
    "membership_id": 12644,
    "name": "Musterkötter, Paul"
   },
   {
    "departments": "Batterie Pulverdampf",
    "membership_id": 12623,
    "name": "Musterkötter, Rita"
   },
   {
    "departments": "Jägerzug Grünröcke",
    "membership_id": 12538,
    "name": "Musterkötter, Sven"
   },
   {
    "departments": "Jägerzug Grünröcke",
    "membership_id": 12534,
    "name": "Musterkötter, Theresa"
   },
   {
    "departments": "",
    "membership_id": 12709,
    "name": "Platzhalter-Berg, Anke"
   },
   {
    "departments": "Batterie Pulverdampf",
    "membership_id": 12624,
    "name": "Platzhalter-Berg, Emil"
   },
   {
    "departments": "Zug Zehner",
    "membership_id": 12670,
    "name": "Platzhalter-Berg, Felix"
   },
   {
    "departments": "Jägerzug Waldeslust",
    "membership_id": 12547,
    "name": "Platzhalter-Berg, Gregor"
   },
   {
    "departments": "Batterie Donnerhall",
    "membership_id": 12612,
    "name": "Platzhalter-Berg, Gregor"
   },
   {
    "departments": "Zug Zehner",
    "membership_id": 12668,
    "name": "Platzhalter-Berg, Klara"
   },
   {
    "departments": "Jägerzug Edelweiß",
    "membership_id": 12569,
    "name": "Platzhalter-Berg, Malte"
   },
   {
    "departments": "Tambourkorps Musterstadt",
    "membership_id": 12674,
    "name": "Platzhalter-Berg, Viktor"
   },
   {
    "departments": "Grenadierzug Eichenlaub",
    "membership_id": 12497,
    "name": "Platzhalter-Berg, Walter"
   },
   {
    "departments": "Grenadierzug Treue Kameraden",
    "membership_id": 12513,
    "name": "Probandt, Albert"
   },
   {
    "departments": "Batterie Donnerhall",
    "membership_id": 12605,
    "name": "Probandt, Britta"
   },
   {
    "departments": "Grenadierzug Eichenlaub",
    "membership_id": 12501,
    "name": "Probandt, Eva"
   },
   {
    "departments": "",
    "membership_id": 12708,
    "name": "Probandt, Hannes"
   },
   {
    "departments": "Zug Gut Schuss",
    "membership_id": 12591,
    "name": "Probandt, Ida"
   },
   {
    "departments": "Jägerzug Edelweiß",
    "membership_id": 12575,
    "name": "Probandt, Ingo"
   },
   {
    "departments": "Tambourkorps Musterstadt",
    "membership_id": 12697,
    "name": "Probandt, Ingo"
   },
   {
    "departments": "Jägerzug Hörnerklang",
    "membership_id": 12555,
    "name": "Probandt, Klara"
   },
   {
    "departments": "Zug Gut Schuss",
    "membership_id": 12597,
    "name": "Probandt, Klara"
   },
   {
    "departments": "Zug Fröhliche Runde",
    "membership_id": 12588,
    "name": "Probandt, Nils"
   },
   {
    "departments": "Jägerzug Grünröcke",
    "membership_id": 12537,
    "name": "Probandt, Timo"
   },
   {
    "departments": "Reiterzug Hufeisen",
    "membership_id": 12634,
    "name": "Probandt, Timo"
   },
   {
    "departments": "Jägerzug Edelweiß",
    "membership_id": 12576,
    "name": "Probandt, Ulrich"
   },
   {
    "departments": "",
    "membership_id": 12707,
    "name": "Probst-Erfunden, Dennis"
   },
   {
    "departments": "Tambourkorps Musterstadt",
    "membership_id": 12695,
    "name": "Probst-Erfunden, Julia"
   },
   {
    "departments": "Tambourkorps Musterstadt",
    "membership_id": 12675,
    "name": "Probst-Erfunden, Luise"
   },
   {
    "departments": "Zug Ins Schwarze",
    "membership_id": 12649,
    "name": "Probst-Erfunden, Malte"
   },
   {
    "departments": "Jägerzug Grünröcke",
    "membership_id": 12528,
    "name": "Probst-Erfunden, Nils"
   },
   {
    "departments": "Batterie Pulverdampf",
    "membership_id": 12619,
    "name": "Probst-Erfunden, Nils"
   },
   {
    "departments": "Grenadierzug Frohsinn",
    "membership_id": 12526,
    "name": "Probst-Erfunden, Timo"
   },
   {
    "departments": "Grenadierzug Eichenlaub",
    "membership_id": 12506,
    "name": "Probst-Erfunden, Viktor"
   },
   {
    "departments": "Grenadierzug Eichenlaub",
    "membership_id": 12503,
    "name": "Pseudonymer, Albert"
   },
   {
    "departments": "",
    "membership_id": 12710,
    "name": "Pseudonymer, Albert"
   },
   {
    "departments": "Jägerzug Grünröcke",
    "membership_id": 12532,
    "name": "Pseudonymer, Dennis"
   },
   {
    "departments": "Grenadierzug Treue Kameraden",
    "membership_id": 12508,
    "name": "Pseudonymer, Jakob"
   },
   {
    "departments": "Grenadierzug Treue Kameraden",
    "membership_id": 12509,
    "name": "Pseudonymer, Jakob"
   },
   {
    "departments": "Reiterzug Hufeisen",
    "membership_id": 12645,
    "name": "Pseudonymer, Kurt"
   },
   {
    "departments": "Zug Zehner",
    "membership_id": 12662,
    "name": "Pseudonymer, Rita"
   },
   {
    "departments": "Grenadierzug Treue Kameraden",
    "membership_id": 12515,
    "name": "Pseudonymer, Viktor"
   },
   {
    "departments": "Zug Ins Schwarze",
    "membership_id": 12648,
    "name": "Pseudonymer, Yannick"
   },
   {
    "departments": "Reiterzug Hufeisen",
    "membership_id": 12639,
    "name": "Schablonenkamp, Albert"
   },
   {
    "departments": "Reiterzug Steigbügel",
    "membership_id": 12632,
    "name": "Schablonenkamp, Carsten"
   },
   {
    "departments": "Zug Ins Schwarze",
    "membership_id": 12647,
    "name": "Schablonenkamp, Frieda"
   },
   {
    "departments": "Tambourkorps Musterstadt",
    "membership_id": 12693,
    "name": "Schablonenkamp, Frieda"
   },
   {
    "departments": "Zug Ins Schwarze",
    "membership_id": 12652,
    "name": "Schablonenkamp, Gregor"
   },
   {
    "departments": "Zug Gut Schuss",
    "membership_id": 12596,
    "name": "Schablonenkamp, Ingo"
   },
   {
    "departments": "Grenadierzug Eichenlaub",
    "membership_id": 12500,
    "name": "Schablonenkamp, Jakob"
   },
   {
    "departments": "Tambourkorps Musterstadt",
    "membership_id": 12689,
    "name": "Schablonenkamp, Jakob"
   },
   {
    "departments": "Zug Fröhliche Runde",
    "membership_id": 12583,
    "name": "Schablonenkamp, Ludwig"
   },
   {
    "departments": "Batterie Donnerhall",
    "membership_id": 12607,
    "name": "Schablonenkamp, Ludwig"
   },
   {
    "departments": "Zug Gut Schuss",
    "membership_id": 12593,
    "name": "Schablonenkamp, Malte"
   },
   {
    "departments": "Jägerzug Waldeslust",
    "membership_id": 12545,
    "name": "Schablonenkamp, Mia"
   },
   {
    "departments": "Batterie Pulverdampf",
    "membership_id": 12621,
    "name": "Schablonenkamp, Nora"
   },
   {
    "departments": "",
    "membership_id": 12706,
    "name": "Schablonenkamp, Oskar"
   },
   {
    "departments": "Jägerzug Waldeslust",
    "membership_id": 12551,
    "name": "Schablonenkamp, Theresa"
   },
   {
    "departments": "Grenadierzug Eichenlaub",
    "membership_id": 12718,
    "name": "Schreiber, Sonja"
   },
   {
    "departments": "Tambourkorps Musterstadt",
    "membership_id": 12691,
    "name": "Simulanski, Albert"
   },
   {
    "departments": "Zug Ins Schwarze",
    "membership_id": 12650,
    "name": "Simulanski, Anke"
   },
   {
    "departments": "Jägerzug Edelweiß",
    "membership_id": 12577,
    "name": "Simulanski, Bruno"
   },
   {
    "departments": "Batterie Pulverdampf",
    "membership_id": 12616,
    "name": "Simulanski, Carsten"
   },
   {
    "departments": "Jägerzug Edelweiß",
    "membership_id": 12570,
    "name": "Simulanski, Emil"
   },
   {
    "departments": "Zug Zehner",
    "membership_id": 12667,
    "name": "Simulanski, Emil"
   },
   {
    "departments": "",
    "membership_id": 12703,
    "name": "Simulanski, Emil"
   },
   {
    "departments": "Jägerzug Hörnerklang",
    "membership_id": 12564,
    "name": "Simulanski, Felix"
   },
   {
    "departments": "Grenadierzug Eichenlaub",
    "membership_id": 12498,
    "name": "Simulanski, Hanna"
   },
   {
    "departments": "Reiterzug Steigbügel",
    "membership_id": 12627,
    "name": "Simulanski, Hannes"
   },
   {
    "departments": "Zug Ins Schwarze",
    "membership_id": 12657,
    "name": "Simulanski, Hannes"
   },
   {
    "departments": "Zug Gut Schuss",
    "membership_id": 12589,
    "name": "Simulanski, Klara"
   },
   {
    "departments": "Jägerzug Hörnerklang",
    "membership_id": 12556,
    "name": "Simulanski, Ludwig"
   },
   {
    "departments": "Reiterzug Hufeisen",
    "membership_id": 12640,
    "name": "Simulanski, Sven"
   },
   {
    "departments": "Grenadierzug Frohsinn",
    "membership_id": 12522,
    "name": "Simulanski, Viktor"
   },
   {
    "departments": "Jägerzug Hörnerklang",
    "membership_id": 12565,
    "name": "Skizzenbach, Bruno"
   },
   {
    "departments": "Grenadierzug Frohsinn",
    "membership_id": 12524,
    "name": "Skizzenbach, Felix"
   },
   {
    "departments": "Jägerzug Edelweiß",
    "membership_id": 12573,
    "name": "Skizzenbach, Gregor"
   },
   {
    "departments": "Batterie Pulverdampf",
    "membership_id": 12625,
    "name": "Skizzenbach, Julia"
   },
   {
    "departments": "Jägerzug Grünröcke",
    "membership_id": 12539,
    "name": "Skizzenbach, Ludwig"
   },
   {
    "departments": "",
    "membership_id": 12711,
    "name": "Skizzenbach, Timo"
   },
   {
    "departments": "Zug Zehner",
    "membership_id": 12664,
    "name": "Testermann, Gregor"
   },
   {
    "departments": "Batterie Pulverdampf",
    "membership_id": 12618,
    "name": "Testermann, Hannes"
   },
   {
    "departments": "Tambourkorps Musterstadt",
    "membership_id": 12678,
    "name": "Testermann, Klara"
   },
   {
    "departments": "Jägerzug Edelweiß",
    "membership_id": 12579,
    "name": "Testermann, Nils"
   },
   {
    "departments": "Tambourkorps Musterstadt",
    "membership_id": 12677,
    "name": "Testermann, Nora"
   },
   {
    "departments": "Jägerzug Waldeslust",
    "membership_id": 12553,
    "name": "Testermann, Oskar"
   },
   {
    "departments": "Reiterzug Hufeisen",
    "membership_id": 12633,
    "name": "Testermann, Paula"
   },
   {
    "departments": "Zug Gut Schuss",
    "membership_id": 12599,
    "name": "Testermann, Svenja"
   },
   {
    "departments": "Zug Zehner",
    "membership_id": 12661,
    "name": "Testermann, Walter"
   },
   {
    "departments": "Zug Ins Schwarze",
    "membership_id": 12653,
    "name": "Vorlagenberg, Dennis"
   },
   {
    "departments": "Reiterzug Hufeisen",
    "membership_id": 12637,
    "name": "Vorlagenberg, Ida"
   },
   {
    "departments": "Jägerzug Edelweiß",
    "membership_id": 12574,
    "name": "Vorlagenberg, Klara"
   },
   {
    "departments": "",
    "membership_id": 12702,
    "name": "Vorlagenberg, Ludwig"
   },
   {
    "departments": "Jägerzug Edelweiß",
    "membership_id": 12571,
    "name": "Vorlagenberg, Luise"
   },
   {
    "departments": "Jägerzug Grünröcke",
    "membership_id": 12535,
    "name": "Vorlagenberg, Oskar"
   },
   {
    "departments": "Zug Ins Schwarze",
    "membership_id": 12656,
    "name": "Vorlagenberg, Oskar"
   },
   {
    "departments": "Zug Zehner",
    "membership_id": 12663,
    "name": "Vorlagenberg, Sven"
   },
   {
    "departments": "Zug Ins Schwarze",
    "membership_id": 12651,
    "name": "Vorlagenberg, Ulrich"
   },
   {
    "departments": "Grenadierzug Eichenlaub",
    "membership_id": 12716,
    "name": "Vorstand, Vera"
   }
  ],
  "scope": "all",
  "summary": {
   "guests": 0,
   "maybe": 0,
   "no": 0,
   "open": 212,
   "persons": 0,
   "yes": 0
  }
 },
 {
  "capacity": 40,
  "event_id": 1718,
  "items": [
   {
    "club_number": "2106",
    "departments": "Batterie Donnerhall",
    "guests": 1,
    "membership_id": 12602,
    "name": "Annahmer, Anke",
    "note": "Kuchen",
    "source": "board",
    "status": "yes",
    "updated_at": "2026-12-09T09:42:12.237699Z"
   }
  ],
  "open": [
   {
    "departments": "Tambourkorps Musterstadt",
    "membership_id": 12688,
    "name": "Annahmer, Carsten"
   },
   {
    "departments": "Jägerzug Hörnerklang",
    "membership_id": 12557,
    "name": "Annahmer, Dennis"
   },
   {
    "departments": "Grenadierzug Eichenlaub",
    "membership_id": 12507,
    "name": "Annahmer, Emil"
   },
   {
    "departments": "Zug Gut Schuss",
    "membership_id": 12592,
    "name": "Annahmer, Hannes"
   },
   {
    "departments": "Grenadierzug Treue Kameraden",
    "membership_id": 12511,
    "name": "Annahmer, Jakob"
   },
   {
    "departments": "Batterie Donnerhall",
    "membership_id": 12611,
    "name": "Annahmer, Kurt"
   },
   {
    "departments": "Jägerzug Hörnerklang",
    "membership_id": 12566,
    "name": "Annahmer, Nils"
   },
   {
    "departments": "Grenadierzug Treue Kameraden",
    "membership_id": 12514,
    "name": "Annahmer, Theresa"
   },
   {
    "departments": "Jägerzug Grünröcke",
    "membership_id": 12540,
    "name": "Annahmer, Ulrich"
   },
   {
    "departments": "Jägerzug Waldeslust",
    "membership_id": 12541,
    "name": "Annahmer, Ulrich"
   },
   {
    "departments": "Batterie Pulverdampf",
    "membership_id": 12617,
    "name": "Annahmer, Viktor"
   },
   {
    "departments": "Tambourkorps Musterstadt",
    "membership_id": 12683,
    "name": "Annahmer, Viktor"
   },
   {
    "departments": "Tambourkorps Musterstadt",
    "membership_id": 12698,
    "name": "Annahmer, Viktor"
   },
   {
    "departments": "Grenadierzug Frohsinn",
    "membership_id": 12525,
    "name": "Annahmer, Walter"
   },
   {
    "departments": "Jägerzug Hörnerklang",
    "membership_id": 12560,
    "name": "Ausdenk, Bruno"
   },
   {
    "departments": "Batterie Donnerhall",
    "membership_id": 12606,
    "name": "Ausdenk, Carsten"
   },
   {
    "departments": "Jägerzug Waldeslust",
    "membership_id": 12544,
    "name": "Ausdenk, Felix"
   },
   {
    "departments": "Grenadierzug Treue Kameraden",
    "membership_id": 12516,
    "name": "Ausdenk, Greta"
   },
   {
    "departments": "Batterie Donnerhall",
    "membership_id": 12604,
    "name": "Ausdenk, Luise"
   },
   {
    "departments": "Grenadierzug Treue Kameraden",
    "membership_id": 12517,
    "name": "Ausgedachtler, Albert"
   },
   {
    "departments": "Reiterzug Hufeisen",
    "membership_id": 12646,
    "name": "Ausgedachtler, Bruno"
   },
   {
    "departments": "Grenadierzug Treue Kameraden",
    "membership_id": 12510,
    "name": "Ausgedachtler, Carsten"
   },
   {
    "departments": "Jägerzug Hörnerklang",
    "membership_id": 12559,
    "name": "Ausgedachtler, Carsten"
   },
   {
    "departments": "Batterie Pulverdampf",
    "membership_id": 12615,
    "name": "Ausgedachtler, Dennis"
   },
   {
    "departments": "Tambourkorps Musterstadt",
    "membership_id": 12679,
    "name": "Ausgedachtler, Hanna"
   },
   {
    "departments": "Jägerzug Hörnerklang",
    "membership_id": 12554,
    "name": "Ausgedachtler, Hannes"
   },
   {
    "departments": "Zug Zehner",
    "membership_id": 12669,
    "name": "Ausgedachtler, Hannes"
   },
   {
    "departments": "Grenadierzug Eichenlaub",
    "membership_id": 12499,
    "name": "Ausgedachtler, Ida"
   },
   {
    "departments": "Jägerzug Waldeslust",
    "membership_id": 12543,
    "name": "Ausgedachtler, Klara"
   },
   {
    "departments": "Tambourkorps Musterstadt",
    "membership_id": 12673,
    "name": "Ausgedachtler, Kurt"
   },
   {
    "departments": "Zug Fröhliche Runde",
    "membership_id": 12585,
    "name": "Ausgedachtler, Paula"
   },
   {
    "departments": "",
    "membership_id": 12701,
    "name": "Ausgedachtler, Sven"
   },
   {
    "departments": "Grenadierzug Eichenlaub",
    "membership_id": 12505,
    "name": "Ausgedachtler, Walter"
   },
   {
    "departments": "Tambourkorps Musterstadt",
    "membership_id": 12696,
    "name": "Beispielhoff, Bruno"
   },
   {
    "departments": "Reiterzug Hufeisen",
    "membership_id": 12635,
    "name": "Beispielhoff, Dennis"
   },
   {
    "departments": "Zug Fröhliche Runde",
    "membership_id": 12582,
    "name": "Beispielhoff, Frieda"
   },
   {
    "departments": "Jägerzug Edelweiß",
    "membership_id": 12568,
    "name": "Beispielhoff, Hannes"
   },
   {
    "departments": "Zug Ins Schwarze",
    "membership_id": 12658,
    "name": "Beispielhoff, Klara"
   },
   {
    "departments": "Tambourkorps Musterstadt",
    "membership_id": 12687,
    "name": "Beispielhoff, Klara"
   },
   {
    "departments": "Jägerzug Grünröcke",
    "membership_id": 12530,
    "name": "Beispielhoff, Ludwig"
   },
   {
    "departments": "Grenadierzug Treue Kameraden",
    "membership_id": 12519,
    "name": "Beispielhoff, Nora"
   },
   {
    "departments": "Zug Gut Schuss",
    "membership_id": 12600,
    "name": "Beispielhoff, Oskar"
   },
   {
    "departments": "Jägerzug Grünröcke",
    "membership_id": 12533,
    "name": "Beispielhoff, Paul"
   },
   {
    "departments": "",
    "membership_id": 12705,
    "name": "Beispielhoff, Robert"
   },
   {
    "departments": "Tambourkorps Musterstadt",
    "membership_id": 12699,
    "name": "Beispielhoff, Sven"
   },
   {
    "departments": "Zug Fröhliche Runde",
    "membership_id": 12587,
    "name": "Beispielhoff, Yannick"
   },
   {
    "departments": "",
    "membership_id": 12715,
    "name": "Entwurfner, Anke"
   },
   {
    "departments": "Tambourkorps Musterstadt",
    "membership_id": 12680,
    "name": "Entwurfner, Carsten"
   },
   {
    "departments": "Jägerzug Hörnerklang",
    "membership_id": 12558,
    "name": "Entwurfner, Jakob"
   },
   {
    "departments": "Batterie Donnerhall",
    "membership_id": 12610,
    "name": "Entwurfner, Nils"
   },
   {
    "departments": "Grenadierzug Eichenlaub",
    "membership_id": 12502,
    "name": "Entwurfner, Oskar"
   },
   {
    "departments": "Reiterzug Steigbügel",
    "membership_id": 12630,
    "name": "Entwurfner, Paul"
   },
   {
    "departments": "Jägerzug Edelweiß",
    "membership_id": 12578,
    "name": "Entwurfner, Rita"
   },
   {
    "departments": "Tambourkorps Musterstadt",
    "membership_id": 12684,
    "name": "Entwurfner, Sven"
   },
   {
    "departments": "Jägerzug Waldeslust",
    "membership_id": 12542,
    "name": "Entwurfner, Ulrich"
   },
   {
    "departments": "Reiterzug Hufeisen",
    "membership_id": 12643,
    "name": "Erdachtberg, Gregor"
   },
   {
    "departments": "Batterie Donnerhall",
    "membership_id": 12609,
    "name": "Erdachtberg, Hannes"
   },
   {
    "departments": "Batterie Donnerhall",
    "membership_id": 12613,
    "name": "Erdachtberg, Hannes"
   },
   {
    "departments": "Jägerzug Grünröcke",
    "membership_id": 12527,
    "name": "Erdachtberg, Mia"
   },
   {
    "departments": "Zug Fröhliche Runde",
    "membership_id": 12584,
    "name": "Exemplarius, Felix"
   },
   {
    "departments": "Jägerzug Hörnerklang",
    "membership_id": 12563,
    "name": "Exemplarius, Hanna"
   },
   {
    "departments": "Zug Zehner",
    "membership_id": 12660,
    "name": "Exemplarius, Hanna"
   },
   {
    "departments": "Grenadierzug Treue Kameraden",
    "membership_id": 12512,
    "name": "Exemplarius, Hannes"
   },
   {
    "departments": "",
    "membership_id": 12704,
    "name": "Exemplarius, Jakob"
   },
   {
    "departments": "Reiterzug Hufeisen",
    "membership_id": 12636,
    "name": "Exemplarius, Malte"
   },
   {
    "departments": "Grenadierzug Frohsinn",
    "membership_id": 12521,
    "name": "Exemplarius, Nils"
   },
   {
    "departments": "Jägerzug Grünröcke",
    "membership_id": 12531,
    "name": "Exemplarius, Robert"
   },
   {
    "departments": "Jägerzug Grünröcke",
    "membership_id": 12536,
    "name": "Exemplarius, Sven"
   },
   {
    "departments": "Reiterzug Steigbügel",
    "membership_id": 12629,
    "name": "Exemplarius, Sven"
   },
   {
    "departments": "Reiterzug Hufeisen",
    "membership_id": 12642,
    "name": "Fiktiwski, Bruno"
   },
   {
    "departments": "Jägerzug Waldeslust",
    "membership_id": 12552,
    "name": "Fiktiwski, Carsten"
   },
   {
    "departments": "Jägerzug Edelweiß",
    "membership_id": 12572,
    "name": "Fiktiwski, Dana"
   },
   {
    "departments": "Batterie Pulverdampf",
    "membership_id": 12622,
    "name": "Fiktiwski, Felix"
   },
   {
    "departments": "Zug Zehner",
    "membership_id": 12671,
    "name": "Fiktiwski, Ingo"
   },
   {
    "departments": "Batterie Pulverdampf",
    "membership_id": 12614,
    "name": "Fiktiwski, Jakob"
   },
   {
    "departments": "Tambourkorps Musterstadt",
    "membership_id": 12700,
    "name": "Fiktiwski, Jakob"
   },
   {
    "departments": "Grenadierzug Frohsinn",
    "membership_id": 12520,
    "name": "Fiktiwski, Mia"
   },
   {
    "departments": "Reiterzug Steigbügel",
    "membership_id": 12626,
    "name": "Fiktiwski, Paul"
   },
   {
    "departments": "Tambourkorps Musterstadt",
    "membership_id": 12694,
    "name": "Fiktiwski, Rita"
   },
   {
    "departments": "Batterie Pulverdampf",
    "membership_id": 12620,
    "name": "Fiktiwski, Robert"
   },
   {
    "departments": "Jägerzug Hörnerklang",
    "membership_id": 12562,
    "name": "Fiktiwski, Viktor"
   },
   {
    "departments": "Grenadierzug Eichenlaub",
    "membership_id": 12717,
    "name": "Kassenprüfer, Karl"
   },
   {
    "departments": "Zug Fröhliche Runde",
    "membership_id": 12580,
    "name": "Modellhaus, Albert"
   },
   {
    "departments": "Zug Zehner",
    "membership_id": 12666,
    "name": "Modellhaus, Carsten"
   },
   {
    "departments": "Zug Fröhliche Runde",
    "membership_id": 12581,
    "name": "Modellhaus, Gregor"
   },
   {
    "departments": "Tambourkorps Musterstadt",
    "membership_id": 12686,
    "name": "Modellhaus, Gregor"
   },
   {
    "departments": "Reiterzug Hufeisen",
    "membership_id": 12638,
    "name": "Modellhaus, Hannes"
   },
   {
    "departments": "Zug Gut Schuss",
    "membership_id": 12590,
    "name": "Modellhaus, Ingo"
   },
   {
    "departments": "Jägerzug Grünröcke",
    "membership_id": 12529,
    "name": "Modellhaus, Nils"
   },
   {
    "departments": "Tambourkorps Musterstadt",
    "membership_id": 12690,
    "name": "Modellhaus, Oskar"
   },
   {
    "departments": "",
    "membership_id": 12713,
    "name": "Modellhaus, Robert"
   },
   {
    "departments": "Tambourkorps Musterstadt",
    "membership_id": 12681,
    "name": "Modellhaus, Viktor"
   },
   {
    "departments": "Grenadierzug Frohsinn",
    "membership_id": 12523,
    "name": "Musterfeld, Britta"
   },
   {
    "departments": "Zug Gut Schuss",
    "membership_id": 12594,
    "name": "Musterfeld, Britta"
   },
   {
    "departments": "Zug Gut Schuss",
    "membership_id": 12595,
    "name": "Musterfeld, Carsten"
   },
   {
    "departments": "Zug Gut Schuss",
    "membership_id": 12598,
    "name": "Musterfeld, Felix"
   },
   {
    "departments": "Zug Ins Schwarze",
    "membership_id": 12655,
    "name": "Musterfeld, Frieda"
   },
   {
    "departments": "Zug Fröhliche Runde",
    "membership_id": 12586,
    "name": "Musterfeld, Greta"
   },
   {
    "departments": "Jägerzug Waldeslust",
    "membership_id": 12549,
    "name": "Musterfeld, Mia"
   },
   {
    "departments": "Reiterzug Steigbügel",
    "membership_id": 12628,
    "name": "Musterkötter, Anke"
   },
   {
    "departments": "Zug Ins Schwarze",
    "membership_id": 12654,
    "name": "Musterkötter, Britta"
   },
   {
    "departments": "Zug Zehner",
    "membership_id": 12659,
    "name": "Musterkötter, Carsten"
   },
   {
    "departments": "Zug Zehner",
    "membership_id": 12665,
    "name": "Musterkötter, Dana"
   },
   {
    "departments": "Reiterzug Hufeisen",
    "membership_id": 12641,
    "name": "Musterkötter, Eva"
   },
   {
    "departments": "Batterie Donnerhall",
    "membership_id": 12601,
    "name": "Musterkötter, Ida"
   },
   {
    "departments": "Jägerzug Hörnerklang",
    "membership_id": 12561,
    "name": "Musterkötter, Julia"
   },
   {
    "departments": "",
    "membership_id": 12714,
    "name": "Musterkötter, Kurt"
   },
   {
    "departments": "Jägerzug Waldeslust",
    "membership_id": 12548,
    "name": "Musterkötter, Malte"
   },
   {
    "departments": "Batterie Donnerhall",
    "membership_id": 12603,
    "name": "Musterkötter, Malte"
   },
   {
    "departments": "Grenadierzug Treue Kameraden",
    "membership_id": 12518,
    "name": "Musterkötter, Nils"
   },
   {
    "departments": "Reiterzug Steigbügel",
    "membership_id": 12631,
    "name": "Musterkötter, Nils"
   },
   {
    "departments": "Jägerzug Hörnerklang",
    "membership_id": 12567,
    "name": "Musterkötter, Nora"
   },
   {
    "departments": "Reiterzug Hufeisen",
    "membership_id": 12644,
    "name": "Musterkötter, Paul"
   },
   {
    "departments": "Batterie Pulverdampf",
    "membership_id": 12623,
    "name": "Musterkötter, Rita"
   },
   {
    "departments": "Jägerzug Grünröcke",
    "membership_id": 12538,
    "name": "Musterkötter, Sven"
   },
   {
    "departments": "Jägerzug Grünröcke",
    "membership_id": 12534,
    "name": "Musterkötter, Theresa"
   },
   {
    "departments": "",
    "membership_id": 12709,
    "name": "Platzhalter-Berg, Anke"
   },
   {
    "departments": "Batterie Pulverdampf",
    "membership_id": 12624,
    "name": "Platzhalter-Berg, Emil"
   },
   {
    "departments": "Zug Zehner",
    "membership_id": 12670,
    "name": "Platzhalter-Berg, Felix"
   },
   {
    "departments": "Jägerzug Waldeslust",
    "membership_id": 12547,
    "name": "Platzhalter-Berg, Gregor"
   },
   {
    "departments": "Batterie Donnerhall",
    "membership_id": 12612,
    "name": "Platzhalter-Berg, Gregor"
   },
   {
    "departments": "Zug Zehner",
    "membership_id": 12668,
    "name": "Platzhalter-Berg, Klara"
   },
   {
    "departments": "Jägerzug Edelweiß",
    "membership_id": 12569,
    "name": "Platzhalter-Berg, Malte"
   },
   {
    "departments": "Tambourkorps Musterstadt",
    "membership_id": 12674,
    "name": "Platzhalter-Berg, Viktor"
   },
   {
    "departments": "Grenadierzug Eichenlaub",
    "membership_id": 12497,
    "name": "Platzhalter-Berg, Walter"
   },
   {
    "departments": "Grenadierzug Treue Kameraden",
    "membership_id": 12513,
    "name": "Probandt, Albert"
   },
   {
    "departments": "Batterie Donnerhall",
    "membership_id": 12605,
    "name": "Probandt, Britta"
   },
   {
    "departments": "Grenadierzug Eichenlaub",
    "membership_id": 12501,
    "name": "Probandt, Eva"
   },
   {
    "departments": "",
    "membership_id": 12708,
    "name": "Probandt, Hannes"
   },
   {
    "departments": "Zug Gut Schuss",
    "membership_id": 12591,
    "name": "Probandt, Ida"
   },
   {
    "departments": "Jägerzug Edelweiß",
    "membership_id": 12575,
    "name": "Probandt, Ingo"
   },
   {
    "departments": "Tambourkorps Musterstadt",
    "membership_id": 12697,
    "name": "Probandt, Ingo"
   },
   {
    "departments": "Jägerzug Hörnerklang",
    "membership_id": 12555,
    "name": "Probandt, Klara"
   },
   {
    "departments": "Zug Gut Schuss",
    "membership_id": 12597,
    "name": "Probandt, Klara"
   },
   {
    "departments": "Zug Fröhliche Runde",
    "membership_id": 12588,
    "name": "Probandt, Nils"
   },
   {
    "departments": "Jägerzug Grünröcke",
    "membership_id": 12537,
    "name": "Probandt, Timo"
   },
   {
    "departments": "Reiterzug Hufeisen",
    "membership_id": 12634,
    "name": "Probandt, Timo"
   },
   {
    "departments": "Jägerzug Edelweiß",
    "membership_id": 12576,
    "name": "Probandt, Ulrich"
   },
   {
    "departments": "",
    "membership_id": 12707,
    "name": "Probst-Erfunden, Dennis"
   },
   {
    "departments": "Tambourkorps Musterstadt",
    "membership_id": 12695,
    "name": "Probst-Erfunden, Julia"
   },
   {
    "departments": "Tambourkorps Musterstadt",
    "membership_id": 12675,
    "name": "Probst-Erfunden, Luise"
   },
   {
    "departments": "Zug Ins Schwarze",
    "membership_id": 12649,
    "name": "Probst-Erfunden, Malte"
   },
   {
    "departments": "Jägerzug Grünröcke",
    "membership_id": 12528,
    "name": "Probst-Erfunden, Nils"
   },
   {
    "departments": "Batterie Pulverdampf",
    "membership_id": 12619,
    "name": "Probst-Erfunden, Nils"
   },
   {
    "departments": "Grenadierzug Frohsinn",
    "membership_id": 12526,
    "name": "Probst-Erfunden, Timo"
   },
   {
    "departments": "Grenadierzug Eichenlaub",
    "membership_id": 12506,
    "name": "Probst-Erfunden, Viktor"
   },
   {
    "departments": "Grenadierzug Eichenlaub",
    "membership_id": 12503,
    "name": "Pseudonymer, Albert"
   },
   {
    "departments": "",
    "membership_id": 12710,
    "name": "Pseudonymer, Albert"
   },
   {
    "departments": "Jägerzug Grünröcke",
    "membership_id": 12532,
    "name": "Pseudonymer, Dennis"
   },
   {
    "departments": "Grenadierzug Treue Kameraden",
    "membership_id": 12508,
    "name": "Pseudonymer, Jakob"
   },
   {
    "departments": "Grenadierzug Treue Kameraden",
    "membership_id": 12509,
    "name": "Pseudonymer, Jakob"
   },
   {
    "departments": "Reiterzug Hufeisen",
    "membership_id": 12645,
    "name": "Pseudonymer, Kurt"
   },
   {
    "departments": "Zug Zehner",
    "membership_id": 12662,
    "name": "Pseudonymer, Rita"
   },
   {
    "departments": "Grenadierzug Treue Kameraden",
    "membership_id": 12515,
    "name": "Pseudonymer, Viktor"
   },
   {
    "departments": "Zug Ins Schwarze",
    "membership_id": 12648,
    "name": "Pseudonymer, Yannick"
   },
   {
    "departments": "Reiterzug Hufeisen",
    "membership_id": 12639,
    "name": "Schablonenkamp, Albert"
   },
   {
    "departments": "Reiterzug Steigbügel",
    "membership_id": 12632,
    "name": "Schablonenkamp, Carsten"
   },
   {
    "departments": "Zug Ins Schwarze",
    "membership_id": 12647,
    "name": "Schablonenkamp, Frieda"
   },
   {
    "departments": "Tambourkorps Musterstadt",
    "membership_id": 12693,
    "name": "Schablonenkamp, Frieda"
   },
   {
    "departments": "Zug Ins Schwarze",
    "membership_id": 12652,
    "name": "Schablonenkamp, Gregor"
   },
   {
    "departments": "Zug Gut Schuss",
    "membership_id": 12596,
    "name": "Schablonenkamp, Ingo"
   },
   {
    "departments": "Grenadierzug Eichenlaub",
    "membership_id": 12500,
    "name": "Schablonenkamp, Jakob"
   },
   {
    "departments": "Tambourkorps Musterstadt",
    "membership_id": 12689,
    "name": "Schablonenkamp, Jakob"
   },
   {
    "departments": "Zug Fröhliche Runde",
    "membership_id": 12583,
    "name": "Schablonenkamp, Ludwig"
   },
   {
    "departments": "Batterie Donnerhall",
    "membership_id": 12607,
    "name": "Schablonenkamp, Ludwig"
   },
   {
    "departments": "Zug Gut Schuss",
    "membership_id": 12593,
    "name": "Schablonenkamp, Malte"
   },
   {
    "departments": "Jägerzug Waldeslust",
    "membership_id": 12545,
    "name": "Schablonenkamp, Mia"
   },
   {
    "departments": "Batterie Pulverdampf",
    "membership_id": 12621,
    "name": "Schablonenkamp, Nora"
   },
   {
    "departments": "",
    "membership_id": 12706,
    "name": "Schablonenkamp, Oskar"
   },
   {
    "departments": "Jägerzug Waldeslust",
    "membership_id": 12551,
    "name": "Schablonenkamp, Theresa"
   },
   {
    "departments": "Grenadierzug Eichenlaub",
    "membership_id": 12718,
    "name": "Schreiber, Sonja"
   },
   {
    "departments": "Tambourkorps Musterstadt",
    "membership_id": 12691,
    "name": "Simulanski, Albert"
   },
   {
    "departments": "Zug Ins Schwarze",
    "membership_id": 12650,
    "name": "Simulanski, Anke"
   },
   {
    "departments": "Jägerzug Edelweiß",
    "membership_id": 12577,
    "name": "Simulanski, Bruno"
   },
   {
    "departments": "Batterie Pulverdampf",
    "membership_id": 12616,
    "name": "Simulanski, Carsten"
   },
   {
    "departments": "Jägerzug Edelweiß",
    "membership_id": 12570,
    "name": "Simulanski, Emil"
   },
   {
    "departments": "Zug Zehner",
    "membership_id": 12667,
    "name": "Simulanski, Emil"
   },
   {
    "departments": "",
    "membership_id": 12703,
    "name": "Simulanski, Emil"
   },
   {
    "departments": "Jägerzug Hörnerklang",
    "membership_id": 12564,
    "name": "Simulanski, Felix"
   },
   {
    "departments": "Grenadierzug Eichenlaub",
    "membership_id": 12498,
    "name": "Simulanski, Hanna"
   },
   {
    "departments": "Reiterzug Steigbügel",
    "membership_id": 12627,
    "name": "Simulanski, Hannes"
   },
   {
    "departments": "Zug Ins Schwarze",
    "membership_id": 12657,
    "name": "Simulanski, Hannes"
   },
   {
    "departments": "Zug Gut Schuss",
    "membership_id": 12589,
    "name": "Simulanski, Klara"
   },
   {
    "departments": "Jägerzug Hörnerklang",
    "membership_id": 12556,
    "name": "Simulanski, Ludwig"
   },
   {
    "departments": "Reiterzug Hufeisen",
    "membership_id": 12640,
    "name": "Simulanski, Sven"
   },
   {
    "departments": "Grenadierzug Frohsinn",
    "membership_id": 12522,
    "name": "Simulanski, Viktor"
   },
   {
    "departments": "Jägerzug Hörnerklang",
    "membership_id": 12565,
    "name": "Skizzenbach, Bruno"
   },
   {
    "departments": "Grenadierzug Frohsinn",
    "membership_id": 12524,
    "name": "Skizzenbach, Felix"
   },
   {
    "departments": "Jägerzug Edelweiß",
    "membership_id": 12573,
    "name": "Skizzenbach, Gregor"
   },
   {
    "departments": "Batterie Pulverdampf",
    "membership_id": 12625,
    "name": "Skizzenbach, Julia"
   },
   {
    "departments": "Jägerzug Grünröcke",
    "membership_id": 12539,
    "name": "Skizzenbach, Ludwig"
   },
   {
    "departments": "",
    "membership_id": 12711,
    "name": "Skizzenbach, Timo"
   },
   {
    "departments": "Zug Zehner",
    "membership_id": 12664,
    "name": "Testermann, Gregor"
   },
   {
    "departments": "Batterie Pulverdampf",
    "membership_id": 12618,
    "name": "Testermann, Hannes"
   },
   {
    "departments": "Tambourkorps Musterstadt",
    "membership_id": 12678,
    "name": "Testermann, Klara"
   },
   {
    "departments": "Jägerzug Edelweiß",
    "membership_id": 12579,
    "name": "Testermann, Nils"
   },
   {
    "departments": "Tambourkorps Musterstadt",
    "membership_id": 12677,
    "name": "Testermann, Nora"
   },
   {
    "departments": "Jägerzug Waldeslust",
    "membership_id": 12553,
    "name": "Testermann, Oskar"
   },
   {
    "departments": "Reiterzug Hufeisen",
    "membership_id": 12633,
    "name": "Testermann, Paula"
   },
   {
    "departments": "Zug Gut Schuss",
    "membership_id": 12599,
    "name": "Testermann, Svenja"
   },
   {
    "departments": "Zug Zehner",
    "membership_id": 12661,
    "name": "Testermann, Walter"
   },
   {
    "departments": "Zug Ins Schwarze",
    "membership_id": 12653,
    "name": "Vorlagenberg, Dennis"
   },
   {
    "departments": "Reiterzug Hufeisen",
    "membership_id": 12637,
    "name": "Vorlagenberg, Ida"
   },
   {
    "departments": "Jägerzug Edelweiß",
    "membership_id": 12574,
    "name": "Vorlagenberg, Klara"
   },
   {
    "departments": "",
    "membership_id": 12702,
    "name": "Vorlagenberg, Ludwig"
   },
   {
    "departments": "Jägerzug Edelweiß",
    "membership_id": 12571,
    "name": "Vorlagenberg, Luise"
   },
   {
    "departments": "Jägerzug Grünröcke",
    "membership_id": 12535,
    "name": "Vorlagenberg, Oskar"
   },
   {
    "departments": "Zug Ins Schwarze",
    "membership_id": 12656,
    "name": "Vorlagenberg, Oskar"
   },
   {
    "departments": "Zug Zehner",
    "membership_id": 12663,
    "name": "Vorlagenberg, Sven"
   },
   {
    "departments": "Zug Ins Schwarze",
    "membership_id": 12651,
    "name": "Vorlagenberg, Ulrich"
   },
   {
    "departments": "Grenadierzug Eichenlaub",
    "membership_id": 12716,
    "name": "Vorstand, Vera"
   }
  ],
  "scope": "all",
  "summary": {
   "guests": 1,
   "maybe": 0,
   "no": 0,
   "open": 211,
   "persons": 2,
   "yes": 1
  }
 }
]

export const termine: (EventDetail)[] = [
 {
  "address": "",
  "all_day": false,
  "attachments": [],
  "bookings": [],
  "can_circular": false,
  "can_create_helper_plan": true,
  "can_edit": true,
  "can_hide": false,
  "can_link_project": true,
  "cancel_note": "",
  "category": {
   "color": "#2f5f8f",
   "id": 282,
   "name": "Versammlung"
  },
  "changed_at": null,
  "circulars": [],
  "created_at": "2026-12-09T09:41:15.298644Z",
  "created_by": "",
  "department_id": null,
  "description": "",
  "directions": "",
  "ends_at": "2026-01-08T20:30:00Z",
  "exceptions": [
   {
    "ends_at": null,
    "is_cancelled": true,
    "note": "Halle belegt",
    "original_start": "2027-01-08T18:30:00Z",
    "starts_at": null
   },
   {
    "ends_at": "2027-02-09T20:30:00Z",
    "is_cancelled": false,
    "note": "einen Tag später",
    "original_start": "2027-02-08T18:30:00Z",
    "starts_at": "2027-02-09T18:30:00Z"
   }
  ],
  "from_mail": false,
  "helper_plans": [],
  "hide_end_time": false,
  "id": 1717,
  "is_cancelled": false,
  "latitude": null,
  "level": "club",
  "location": "",
  "longitude": null,
  "map_links": {},
  "meeting": null,
  "owner": "Schützenverein Musterstadt 1823 e.V.",
  "programme": "",
  "project": null,
  "registration": {
   "can_setup": true,
   "enabled": false
  },
  "remind_days": null,
  "reminded_at": null,
  "repeat": "monthly",
  "repeat_interval": 1,
  "repeat_label": "monatlich",
  "repeat_until": "2027-10-05",
  "rsvp": {
   "capacity": null,
   "deadline": null,
   "enabled": false,
   "guests_allowed": false,
   "max_guests": 10,
   "maybe_allowed": false,
   "note_allowed": true,
   "note_question": ""
  },
  "share_defaults": {
   "down": true,
   "up": false
  },
  "share_down": null,
  "share_up": null,
  "source": null,
  "starts_at": "2026-01-08T18:30:00Z",
  "title": "Sitzung der Korpsführer",
  "version": 2,
  "video": null,
  "video_available": false,
  "video_url": "",
  "visibility": "board",
  "visibility_label": "nur Vorstand"
 },
 {
  "address": "",
  "all_day": false,
  "attachments": [],
  "can_edit": false,
  "can_hide": false,
  "cancel_note": "",
  "category": {
   "color": "#6a4f8f",
   "id": 286,
   "name": "Geselliges"
  },
  "changed_at": null,
  "department_id": 1340,
  "description": "",
  "directions": "",
  "ends_at": "2026-01-20T22:00:00Z",
  "exceptions": [],
  "from_mail": false,
  "hide_end_time": false,
  "id": 1726,
  "is_cancelled": false,
  "latitude": null,
  "level": "department",
  "location": "",
  "longitude": null,
  "map_links": {},
  "owner": "Jägerzug Grünröcke",
  "programme": "",
  "registration": null,
  "repeat": "monthly",
  "repeat_interval": 1,
  "repeat_label": "monatlich",
  "repeat_until": null,
  "rsvp": {
   "capacity": null,
   "deadline": null,
   "enabled": false,
   "guests_allowed": false,
   "max_guests": 10,
   "maybe_allowed": false,
   "note_allowed": true,
   "note_question": ""
  },
  "source": null,
  "starts_at": "2026-01-20T19:00:00Z",
  "title": "Zugabend",
  "version": 1,
  "video": null,
  "video_url": "",
  "visibility": "members",
  "visibility_label": "Mitglieder"
 },
 {
  "address": "",
  "all_day": false,
  "attachments": [],
  "bookings": [],
  "can_circular": true,
  "can_create_helper_plan": true,
  "can_edit": true,
  "can_hide": false,
  "can_link_project": true,
  "cancel_note": "",
  "category": null,
  "changed_at": null,
  "circulars": [],
  "created_at": "2026-12-09T09:41:21.408346Z",
  "created_by": "Vera Vorstand",
  "department_id": null,
  "description": "",
  "directions": "",
  "ends_at": "2026-10-30T13:00:00Z",
  "exceptions": [],
  "from_mail": false,
  "helper_plans": [
   {
    "id": 192,
    "status_label": "abgeschlossen",
    "title": "Arbeitseinsatz Schützenhaus"
   }
  ],
  "hide_end_time": false,
  "id": 1731,
  "is_cancelled": false,
  "latitude": null,
  "level": "club",
  "location": "Schützenhaus",
  "longitude": null,
  "map_links": {},
  "meeting": null,
  "owner": "Schützenverein Musterstadt 1823 e.V.",
  "programme": "",
  "project": null,
  "registration": {
   "can_setup": true,
   "enabled": false
  },
  "remind_days": null,
  "reminded_at": null,
  "repeat": "none",
  "repeat_interval": 1,
  "repeat_label": "einmalig",
  "repeat_until": null,
  "rsvp": {
   "capacity": null,
   "deadline": null,
   "enabled": false,
   "guests_allowed": false,
   "max_guests": 10,
   "maybe_allowed": false,
   "note_allowed": true,
   "note_question": ""
  },
  "share_defaults": {
   "down": true,
   "up": false
  },
  "share_down": null,
  "share_up": null,
  "source": null,
  "starts_at": "2026-10-30T08:00:00Z",
  "title": "Arbeitseinsatz Schützenhaus",
  "version": 1,
  "video": null,
  "video_available": false,
  "video_url": "",
  "visibility": "members",
  "visibility_label": "Mitglieder"
 },
 {
  "address": "",
  "all_day": false,
  "attachments": [],
  "bookings": [],
  "can_circular": false,
  "can_create_helper_plan": true,
  "can_edit": true,
  "can_hide": false,
  "can_link_project": true,
  "cancel_note": "",
  "category": null,
  "changed_at": null,
  "circulars": [],
  "created_at": "2026-12-09T09:41:19.885719Z",
  "created_by": "Vera Vorstand",
  "department_id": null,
  "description": "",
  "directions": "",
  "ends_at": "2026-11-15T20:30:00Z",
  "exceptions": [],
  "from_mail": false,
  "helper_plans": [],
  "hide_end_time": false,
  "id": 1730,
  "is_cancelled": false,
  "latitude": null,
  "level": "club",
  "location": "Schützenhaus",
  "longitude": null,
  "map_links": {},
  "meeting": {
   "id": 200,
   "status_label": "Protokoll freigegeben"
  },
  "owner": "Schützenverein Musterstadt 1823 e.V.",
  "programme": "",
  "project": null,
  "registration": {
   "can_setup": true,
   "enabled": false
  },
  "remind_days": null,
  "reminded_at": null,
  "repeat": "none",
  "repeat_interval": 1,
  "repeat_label": "einmalig",
  "repeat_until": null,
  "rsvp": {
   "capacity": null,
   "deadline": null,
   "enabled": false,
   "guests_allowed": false,
   "max_guests": 10,
   "maybe_allowed": false,
   "note_allowed": true,
   "note_question": ""
  },
  "share_defaults": {
   "down": true,
   "up": false
  },
  "share_down": null,
  "share_up": null,
  "source": null,
  "starts_at": "2026-11-15T18:30:00Z",
  "title": "Vorstandssitzung",
  "version": 1,
  "video": null,
  "video_available": false,
  "video_url": "",
  "visibility": "board",
  "visibility_label": "nur Vorstand"
 },
 {
  "address": "Am Schützenplatz 3, 12345 Musterstadt",
  "all_day": false,
  "attachments": [],
  "bookings": [],
  "can_create_helper_plan": true,
  "can_edit": false,
  "can_hide": false,
  "can_link_project": false,
  "cancel_note": "",
  "category": null,
  "changed_at": null,
  "department_id": null,
  "description": "",
  "directions": "",
  "ends_at": "2026-11-18T21:00:00Z",
  "exceptions": [],
  "from_mail": false,
  "helper_plans": [],
  "hide_end_time": false,
  "id": 1734,
  "is_cancelled": false,
  "latitude": null,
  "level": "club",
  "location": "Schützenhaus, Luftgewehrstand",
  "longitude": null,
  "map_links": {
   "google": "https://www.google.com/maps/dir/?api=1&destination=Sch%C3%BCtzenhaus%2C+Luftgewehrstand%2C+Am+Sch%C3%BCtzenplatz+3%2C+12345+Musterstadt",
   "osm": "https://www.openstreetmap.org/search?query=Am+Sch%C3%BCtzenplatz+3%2C+12345+Musterstadt"
  },
  "meeting": null,
  "owner": "Schützenverein Musterstadt 1823 e.V.",
  "programme": "",
  "project": null,
  "registration": null,
  "repeat": "none",
  "repeat_interval": 1,
  "repeat_label": "einmalig",
  "repeat_until": null,
  "rsvp": {
   "capacity": null,
   "deadline": null,
   "enabled": false,
   "guests_allowed": false,
   "max_guests": 10,
   "maybe_allowed": false,
   "note_allowed": true,
   "note_question": ""
  },
  "source": null,
  "starts_at": "2026-11-18T18:30:00Z",
  "title": "LG 1 – SSV Beispielheim",
  "version": 1,
  "video": null,
  "video_url": "",
  "visibility": "team",
  "visibility_label": "nur Mannschaft"
 },
 {
  "address": "Am Schützenplatz 3, 12345 Musterstadt",
  "all_day": false,
  "attachments": [],
  "bookings": [
   {
    "id": 425,
    "item": "Luftgewehrstand",
    "status_label": "bestätigt"
   }
  ],
  "can_create_helper_plan": true,
  "can_edit": false,
  "can_hide": false,
  "can_link_project": false,
  "cancel_note": "",
  "category": null,
  "changed_at": null,
  "department_id": null,
  "description": "",
  "directions": "",
  "ends_at": "2026-12-16T21:00:00Z",
  "exceptions": [],
  "from_mail": false,
  "helper_plans": [],
  "hide_end_time": false,
  "id": 1736,
  "is_cancelled": false,
  "latitude": null,
  "level": "club",
  "location": "Schützenhaus, Luftgewehrstand",
  "longitude": null,
  "map_links": {
   "google": "https://www.google.com/maps/dir/?api=1&destination=Sch%C3%BCtzenhaus%2C+Luftgewehrstand%2C+Am+Sch%C3%BCtzenplatz+3%2C+12345+Musterstadt",
   "osm": "https://www.openstreetmap.org/search?query=Am+Sch%C3%BCtzenplatz+3%2C+12345+Musterstadt"
  },
  "meeting": null,
  "owner": "Schützenverein Musterstadt 1823 e.V.",
  "programme": "",
  "project": null,
  "registration": null,
  "repeat": "none",
  "repeat_interval": 1,
  "repeat_label": "einmalig",
  "repeat_until": null,
  "rsvp": {
   "capacity": null,
   "deadline": null,
   "enabled": false,
   "guests_allowed": false,
   "max_guests": 10,
   "maybe_allowed": false,
   "note_allowed": true,
   "note_question": ""
  },
  "source": null,
  "starts_at": "2026-12-16T18:30:00Z",
  "title": "LG 1 – SV Erfundenhausen",
  "version": 1,
  "video": null,
  "video_url": "",
  "visibility": "team",
  "visibility_label": "nur Mannschaft"
 },
 {
  "address": "",
  "all_day": false,
  "attachments": [],
  "bookings": [],
  "can_create_helper_plan": true,
  "can_edit": false,
  "can_hide": true,
  "can_link_project": false,
  "cancel_note": "",
  "category": {
   "color": "#b5462f",
   "id": 283,
   "name": "Fest"
  },
  "changed_at": null,
  "department_id": null,
  "description": "",
  "directions": "",
  "ends_at": "2026-12-29T20:00:00Z",
  "exceptions": [],
  "from_mail": false,
  "helper_plans": [],
  "hide_end_time": false,
  "id": 1739,
  "is_cancelled": false,
  "latitude": null,
  "level": "club",
  "location": "Musterhalle",
  "longitude": null,
  "map_links": {},
  "meeting": null,
  "owner": "Schützenverein Musterstadt 1823 e.V.",
  "programme": "",
  "project": null,
  "registration": null,
  "repeat": "none",
  "repeat_interval": 1,
  "repeat_label": "einmalig",
  "repeat_until": null,
  "rsvp": {
   "capacity": null,
   "deadline": null,
   "enabled": false,
   "guests_allowed": false,
   "max_guests": 10,
   "maybe_allowed": false,
   "note_allowed": true,
   "note_question": ""
  },
  "source": {
   "kind": "ical",
   "kind_label": "Kalender-Abo (iCal)",
   "name": "Bezirksverband"
  },
  "starts_at": "2026-12-29T18:00:00Z",
  "title": "Bezirksversammlung",
  "version": 1,
  "video": null,
  "video_url": "",
  "visibility": "members",
  "visibility_label": "Mitglieder"
 },
 {
  "address": "",
  "all_day": false,
  "attachments": [],
  "bookings": [],
  "can_circular": true,
  "can_create_helper_plan": true,
  "can_edit": true,
  "can_hide": false,
  "can_link_project": true,
  "cancel_note": "",
  "category": null,
  "changed_at": null,
  "circulars": [],
  "created_at": "2026-12-09T09:41:21.450128Z",
  "created_by": "Vera Vorstand",
  "department_id": null,
  "description": "",
  "directions": "",
  "ends_at": "2027-01-23T17:00:00Z",
  "exceptions": [],
  "from_mail": false,
  "helper_plans": [],
  "hide_end_time": false,
  "id": 1732,
  "is_cancelled": false,
  "latitude": null,
  "level": "club",
  "location": "Festplatz am Schützenhaus",
  "longitude": null,
  "map_links": {},
  "meeting": null,
  "owner": "Schützenverein Musterstadt 1823 e.V.",
  "programme": "",
  "project": null,
  "registration": {
   "can_register": false,
   "can_setup": true,
   "can_view_list": true,
   "closes_at": "2027-01-18T10:00:00Z",
   "enabled": true,
   "free": 104,
   "state": "open",
   "state_text": "Anmeldung möglich bis 18.01.2027 10:00."
  },
  "remind_days": null,
  "reminded_at": null,
  "repeat": "none",
  "repeat_interval": 1,
  "repeat_label": "einmalig",
  "repeat_until": null,
  "rsvp": {
   "capacity": null,
   "deadline": null,
   "enabled": false,
   "guests_allowed": false,
   "max_guests": 10,
   "maybe_allowed": false,
   "note_allowed": true,
   "note_question": ""
  },
  "share_defaults": {
   "down": true,
   "up": false
  },
  "share_down": null,
  "share_up": null,
  "source": null,
  "starts_at": "2027-01-23T10:00:00Z",
  "title": "Familienfest mit Kinderschützenfest",
  "version": 1,
  "video": null,
  "video_available": false,
  "video_url": "",
  "visibility": "members",
  "visibility_label": "Mitglieder"
 },
 {
  "address": "Am Schützenplatz 3, 12345 Musterstadt",
  "all_day": false,
  "attachments": [],
  "bookings": [],
  "can_circular": true,
  "can_create_helper_plan": true,
  "can_edit": true,
  "can_hide": false,
  "can_link_project": true,
  "cancel_note": "",
  "category": {
   "color": "#2f5f8f",
   "id": 282,
   "name": "Versammlung"
  },
  "changed_at": null,
  "circulars": [],
  "created_at": "2026-12-09T09:41:15.289946Z",
  "created_by": "",
  "department_id": null,
  "description": "",
  "directions": "",
  "ends_at": "2027-03-06T21:00:00Z",
  "exceptions": [],
  "from_mail": false,
  "helper_plans": [],
  "hide_end_time": false,
  "id": 1715,
  "is_cancelled": false,
  "latitude": null,
  "level": "club",
  "location": "Schützenhaus",
  "longitude": null,
  "map_links": {
   "google": "https://www.google.com/maps/dir/?api=1&destination=Sch%C3%BCtzenhaus%2C+Am+Sch%C3%BCtzenplatz+3%2C+12345+Musterstadt",
   "osm": "https://www.openstreetmap.org/search?query=Am+Sch%C3%BCtzenplatz+3%2C+12345+Musterstadt"
  },
  "meeting": {
   "id": 199,
   "status_label": "in Vorbereitung"
  },
  "owner": "Schützenverein Musterstadt 1823 e.V.",
  "programme": "",
  "project": null,
  "registration": {
   "can_setup": true,
   "enabled": false
  },
  "remind_days": 2,
  "reminded_at": null,
  "repeat": "none",
  "repeat_interval": 1,
  "repeat_label": "einmalig",
  "repeat_until": null,
  "rsvp": {
   "can_enter": true,
   "can_view_list": true,
   "capacity": null,
   "deadline": null,
   "enabled": true,
   "guests_allowed": false,
   "max_guests": 10,
   "maybe_allowed": false,
   "note_allowed": true,
   "note_question": "",
   "summary": {
    "guests": 0,
    "maybe": 0,
    "no": 0,
    "persons": 0,
    "yes": 0
   }
  },
  "share_defaults": {
   "down": true,
   "up": false
  },
  "share_down": null,
  "share_up": null,
  "source": null,
  "starts_at": "2027-03-06T18:00:00Z",
  "title": "Generalversammlung",
  "version": 1,
  "video": null,
  "video_available": false,
  "video_url": "",
  "visibility": "members",
  "visibility_label": "Mitglieder"
 },
 {
  "address": "",
  "all_day": false,
  "attachments": [
   {
    "available": true,
    "content_type": "image/jpeg",
    "document": null,
    "file_name": "foto.jpg",
    "id": 89,
    "kind": "file",
    "name": "foto.jpg",
    "on_website": false,
    "size": 8228,
    "url": "/api/orgs/1334/events/1718/attachments/89/"
   },
   {
    "available": true,
    "content_type": "application/pdf",
    "document": 395,
    "file_name": "Antreteplan-Parade.pdf",
    "id": 90,
    "kind": "document",
    "name": "Antreteplan Parade",
    "on_website": false,
    "size": 1786,
    "url": "/api/orgs/1334/events/1718/attachments/90/"
   }
  ],
  "bookings": [
   {
    "id": 431,
    "item": "Vereinsfahne von 1923",
    "status_label": "bestätigt"
   }
  ],
  "can_circular": true,
  "can_create_helper_plan": true,
  "can_edit": true,
  "can_hide": false,
  "can_link_project": true,
  "cancel_note": "",
  "category": {
   "color": "#6a4f8f",
   "id": 286,
   "name": "Geselliges"
  },
  "changed_at": "2026-12-09T09:42:11.445521Z",
  "circulars": [
   {
    "id": 162,
    "sent_at": null,
    "status": "draft",
    "status_label": "Entwurf",
    "subject": "Biwak am 23.05.2027"
   }
  ],
  "created_at": "2026-12-09T09:41:15.303692Z",
  "created_by": "",
  "department_id": null,
  "description": "",
  "directions": "",
  "ends_at": "2027-05-23T13:00:00Z",
  "exceptions": [],
  "from_mail": false,
  "helper_plans": [
   {
    "id": 193,
    "status_label": "in Vorbereitung",
    "title": "Thekendienst"
   }
  ],
  "hide_end_time": false,
  "id": 1718,
  "is_cancelled": false,
  "latitude": 51.2,
  "level": "club",
  "location": "Festwiese",
  "longitude": 6.7,
  "map_links": {
   "google": "https://www.google.com/maps/dir/?api=1&destination=51.20000%2C6.70000",
   "osm": "https://www.openstreetmap.org/directions?route=%3B51.20000%2C6.70000"
  },
  "meeting": null,
  "owner": "Schützenverein Musterstadt 1823 e.V.",
  "programme": "",
  "project": {
   "id": 105,
   "name": "Biwak"
  },
  "registration": {
   "can_setup": true,
   "enabled": false
  },
  "remind_days": 3,
  "reminded_at": null,
  "repeat": "none",
  "repeat_interval": 1,
  "repeat_label": "einmalig",
  "repeat_until": null,
  "rsvp": {
   "can_enter": true,
   "can_view_list": true,
   "capacity": 40,
   "deadline": "2027-05-21T09:00:00Z",
   "enabled": true,
   "free": 38,
   "guests_allowed": true,
   "max_guests": 10,
   "maybe_allowed": true,
   "note_allowed": true,
   "note_question": "Was bringst du mit?",
   "summary": {
    "guests": 1,
    "maybe": 0,
    "no": 0,
    "persons": 2,
    "yes": 1
   }
  },
  "share_defaults": {
   "down": true,
   "up": false
  },
  "share_down": false,
  "share_up": true,
  "source": null,
  "starts_at": "2027-05-23T10:00:00Z",
  "title": "Biwak",
  "version": 4,
  "video": null,
  "video_available": false,
  "video_url": "",
  "visibility": "public",
  "visibility_label": "nach außen öffentlich",
  "web_page": {
   "id": 221,
   "is_published": false,
   "title": "Biwak"
  }
 },
 {
  "address": "",
  "all_day": false,
  "attachments": [],
  "bookings": [],
  "can_circular": true,
  "can_create_helper_plan": true,
  "can_edit": true,
  "can_hide": false,
  "can_link_project": true,
  "cancel_note": "",
  "category": {
   "color": "#3f6f2f",
   "id": 285,
   "name": "Schießen"
  },
  "changed_at": null,
  "circulars": [],
  "created_at": "2026-12-09T09:41:15.295735Z",
  "created_by": "",
  "department_id": null,
  "description": "",
  "directions": "",
  "ends_at": "2027-06-20T17:00:00Z",
  "exceptions": [],
  "from_mail": false,
  "helper_plans": [],
  "hide_end_time": false,
  "id": 1716,
  "is_cancelled": false,
  "latitude": null,
  "level": "club",
  "location": "Schießstand am Schützenhaus",
  "longitude": null,
  "map_links": {},
  "meeting": null,
  "owner": "Schützenverein Musterstadt 1823 e.V.",
  "programme": "",
  "project": null,
  "registration": {
   "can_setup": true,
   "enabled": false
  },
  "remind_days": null,
  "reminded_at": null,
  "repeat": "none",
  "repeat_interval": 1,
  "repeat_label": "einmalig",
  "repeat_until": null,
  "rsvp": {
   "can_enter": true,
   "can_view_list": true,
   "capacity": null,
   "deadline": null,
   "enabled": true,
   "guests_allowed": true,
   "max_guests": 10,
   "maybe_allowed": false,
   "note_allowed": true,
   "note_question": "",
   "summary": {
    "guests": 0,
    "maybe": 0,
    "no": 0,
    "persons": 0,
    "yes": 0
   }
  },
  "share_defaults": {
   "down": true,
   "up": false
  },
  "share_down": null,
  "share_up": null,
  "source": null,
  "starts_at": "2027-06-20T12:00:00Z",
  "title": "Königsschießen",
  "version": 1,
  "video": null,
  "video_available": false,
  "video_url": "",
  "visibility": "public",
  "visibility_label": "nach außen öffentlich",
  "web_page": null
 }
]

export const veroeffentlichung: (Publication)[] = [
 {
  "ics_url": "http://testserver/api/public/calendar/LzpQMDEQv9Wrfx8zdyZilVRD9YalQUhm/termine.ics",
  "is_public": true,
  "json_url": "http://testserver/api/public/calendar/LzpQMDEQv9Wrfx8zdyZilVRD9YalQUhm/"
 }
]
