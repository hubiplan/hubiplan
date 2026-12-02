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
    "id": 4274,
    "name": "Gren",
    "own_admin": false,
    "share_down": true,
    "share_up": true
   },
   {
    "has_children": true,
    "id": 4278,
    "name": "Jäger",
    "own_admin": true,
    "share_down": true,
    "share_up": true
   },
   {
    "has_children": true,
    "id": 4283,
    "name": "Lust",
    "own_admin": false,
    "share_down": true,
    "share_up": true
   },
   {
    "has_children": true,
    "id": 4286,
    "name": "Art",
    "own_admin": false,
    "share_down": true,
    "share_up": true
   },
   {
    "has_children": true,
    "id": 4289,
    "name": "Reiter",
    "own_admin": false,
    "share_down": true,
    "share_up": true
   },
   {
    "has_children": true,
    "id": 4292,
    "name": "Scheibe",
    "own_admin": false,
    "share_down": true,
    "share_up": true
   },
   {
    "has_children": false,
    "id": 4295,
    "name": "Tambour",
    "own_admin": false,
    "share_down": true,
    "share_up": true
   },
   {
    "has_children": false,
    "id": 4296,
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
    "id": 777,
    "name": "Fest"
   },
   "event_count": 1,
   "has_secret": false,
   "has_token": true,
   "hidden": [
    {
     "key": "187a1b26430f84f4aa2f56acc0374892e4be2e57",
     "starts_at": "2026-12-29T09:00:00+00:00",
     "title": "Bezirksjugendtag"
    }
   ],
   "id": 130,
   "is_active": true,
   "kind": "ical",
   "kind_label": "Kalender-Abo (iCal)",
   "last_error": "",
   "last_successful_sync_at": "2026-12-02T07:27:58.039887Z",
   "last_sync_at": "2026-12-02T07:27:58.039887Z",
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
   "id": 777,
   "is_active": true,
   "name": "Fest"
  },
  {
   "color": "#6a4f8f",
   "id": 780,
   "is_active": true,
   "name": "Geselliges"
  },
  {
   "color": "#3f6f2f",
   "id": 779,
   "is_active": true,
   "name": "Schießen"
  },
  {
   "color": "#8a5a12",
   "id": 778,
   "is_active": true,
   "name": "Umzug"
  },
  {
   "color": "#2f5f8f",
   "id": 776,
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
    "id": 777,
    "is_active": true,
    "name": "Fest"
   },
   {
    "color": "#6a4f8f",
    "id": 780,
    "is_active": true,
    "name": "Geselliges"
   },
   {
    "color": "#3f6f2f",
    "id": 779,
    "is_active": true,
    "name": "Schießen"
   },
   {
    "color": "#8a5a12",
    "id": 778,
    "is_active": true,
    "name": "Umzug"
   },
   {
    "color": "#2f5f8f",
    "id": 776,
    "is_active": true,
    "name": "Versammlung"
   }
  ],
  "from": "2026-05-16T00:00:00+02:00",
  "items": [
   {
    "address": "",
    "all_day": false,
    "can_edit": false,
    "category": {
     "color": "#6a4f8f",
     "id": 780,
     "name": "Geselliges"
    },
    "changed_at": null,
    "department_id": 4279,
    "ends_at": "2026-05-20T23:00:00+02:00",
    "event_id": 3310,
    "hide_end_time": false,
    "is_cancelled": false,
    "is_moved": false,
    "is_series": true,
    "key": "3310-20260520T180000Z",
    "level": "department",
    "location": "",
    "note": "",
    "original_start": "2026-05-20T20:00:00+02:00",
    "own": false,
    "owner": "Jägerzug Grünröcke",
    "rsvp_deadline": null,
    "rsvp_enabled": false,
    "source": null,
    "starts_at": "2026-05-20T20:00:00+02:00",
    "title": "Zugabend",
    "video": null,
    "visibility": "members"
   },
   {
    "address": "",
    "all_day": false,
    "can_edit": true,
    "category": {
     "color": "#2f5f8f",
     "id": 776,
     "name": "Versammlung"
    },
    "changed_at": null,
    "department_id": null,
    "ends_at": "2026-06-08T21:30:00+02:00",
    "event_id": 3301,
    "hide_end_time": false,
    "is_cancelled": false,
    "is_moved": false,
    "is_series": true,
    "key": "3301-20260608T173000Z",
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
    "can_edit": true,
    "category": null,
    "changed_at": null,
    "department_id": null,
    "ends_at": "2026-11-08T20:30:00Z",
    "event_id": 3314,
    "hide_end_time": false,
    "is_cancelled": false,
    "is_moved": false,
    "is_series": false,
    "key": "3314-20261108T183000Z",
    "level": "club",
    "location": "Schützenhaus",
    "note": "",
    "original_start": "2026-11-08T18:30:00Z",
    "own": true,
    "owner": "SV Musterstadt",
    "rsvp_deadline": null,
    "rsvp_enabled": false,
    "source": null,
    "starts_at": "2026-11-08T18:30:00Z",
    "title": "Vorstandssitzung",
    "video": null,
    "visibility": "board"
   },
   {
    "address": "",
    "all_day": false,
    "can_edit": false,
    "category": {
     "color": "#b5462f",
     "id": 777,
     "name": "Fest"
    },
    "changed_at": null,
    "department_id": null,
    "ends_at": "2026-12-22T20:00:00Z",
    "event_id": 3315,
    "hide_end_time": false,
    "is_cancelled": false,
    "is_moved": false,
    "is_series": false,
    "key": "3315-20261222T180000Z",
    "level": "club",
    "location": "Musterhalle",
    "note": "",
    "original_start": "2026-12-22T18:00:00Z",
    "own": true,
    "owner": "SV Musterstadt",
    "rsvp_deadline": null,
    "rsvp_enabled": false,
    "source": "Bezirksverband",
    "starts_at": "2026-12-22T18:00:00Z",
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
     "id": 780,
     "name": "Geselliges"
    },
    "changed_at": "2026-12-02T07:27:56.264449Z",
    "department_id": null,
    "ends_at": "2027-05-23T13:00:00Z",
    "event_id": 3302,
    "hide_end_time": false,
    "is_cancelled": false,
    "is_moved": false,
    "is_series": false,
    "key": "3302-20270523T100000Z",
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
  "to": "2027-07-21T00:00:00+02:00",
  "units": [
   {
    "depth": 0,
    "id": 4296,
    "name": "Jugendgruppe",
    "path": "Jugendgruppe"
   }
  ]
 }
]

export const rueckmeldungen: (ResponseList)[] = [
 {
  "capacity": null,
  "event_id": 3299,
  "items": [],
  "open": [
   {
    "departments": "Batterie Donnerhall",
    "membership_id": 42085,
    "name": "Annahmer, Anke"
   },
   {
    "departments": "Tambourkorps Musterstadt",
    "membership_id": 42171,
    "name": "Annahmer, Carsten"
   },
   {
    "departments": "Jägerzug Hörnerklang",
    "membership_id": 42040,
    "name": "Annahmer, Dennis"
   },
   {
    "departments": "Grenadierzug Eichenlaub",
    "membership_id": 41990,
    "name": "Annahmer, Emil"
   },
   {
    "departments": "Zug Gut Schuss",
    "membership_id": 42075,
    "name": "Annahmer, Hannes"
   },
   {
    "departments": "Grenadierzug Treue Kameraden",
    "membership_id": 41994,
    "name": "Annahmer, Jakob"
   },
   {
    "departments": "Batterie Donnerhall",
    "membership_id": 42094,
    "name": "Annahmer, Kurt"
   },
   {
    "departments": "Jägerzug Hörnerklang",
    "membership_id": 42049,
    "name": "Annahmer, Nils"
   },
   {
    "departments": "Grenadierzug Treue Kameraden",
    "membership_id": 41997,
    "name": "Annahmer, Theresa"
   },
   {
    "departments": "Jägerzug Grünröcke",
    "membership_id": 42023,
    "name": "Annahmer, Ulrich"
   },
   {
    "departments": "Jägerzug Waldeslust",
    "membership_id": 42024,
    "name": "Annahmer, Ulrich"
   },
   {
    "departments": "Batterie Pulverdampf",
    "membership_id": 42100,
    "name": "Annahmer, Viktor"
   },
   {
    "departments": "Tambourkorps Musterstadt",
    "membership_id": 42166,
    "name": "Annahmer, Viktor"
   },
   {
    "departments": "Tambourkorps Musterstadt",
    "membership_id": 42181,
    "name": "Annahmer, Viktor"
   },
   {
    "departments": "Grenadierzug Frohsinn",
    "membership_id": 42008,
    "name": "Annahmer, Walter"
   },
   {
    "departments": "Jägerzug Hörnerklang",
    "membership_id": 42043,
    "name": "Ausdenk, Bruno"
   },
   {
    "departments": "Batterie Donnerhall",
    "membership_id": 42089,
    "name": "Ausdenk, Carsten"
   },
   {
    "departments": "Jägerzug Waldeslust",
    "membership_id": 42027,
    "name": "Ausdenk, Felix"
   },
   {
    "departments": "Grenadierzug Treue Kameraden",
    "membership_id": 41999,
    "name": "Ausdenk, Greta"
   },
   {
    "departments": "Batterie Donnerhall",
    "membership_id": 42087,
    "name": "Ausdenk, Luise"
   },
   {
    "departments": "Grenadierzug Treue Kameraden",
    "membership_id": 42000,
    "name": "Ausgedachtler, Albert"
   },
   {
    "departments": "Reiterzug Hufeisen",
    "membership_id": 42129,
    "name": "Ausgedachtler, Bruno"
   },
   {
    "departments": "Grenadierzug Treue Kameraden",
    "membership_id": 41993,
    "name": "Ausgedachtler, Carsten"
   },
   {
    "departments": "Jägerzug Hörnerklang",
    "membership_id": 42042,
    "name": "Ausgedachtler, Carsten"
   },
   {
    "departments": "Batterie Pulverdampf",
    "membership_id": 42098,
    "name": "Ausgedachtler, Dennis"
   },
   {
    "departments": "Tambourkorps Musterstadt",
    "membership_id": 42162,
    "name": "Ausgedachtler, Hanna"
   },
   {
    "departments": "Jägerzug Hörnerklang",
    "membership_id": 42037,
    "name": "Ausgedachtler, Hannes"
   },
   {
    "departments": "Zug Zehner",
    "membership_id": 42152,
    "name": "Ausgedachtler, Hannes"
   },
   {
    "departments": "Grenadierzug Eichenlaub",
    "membership_id": 41982,
    "name": "Ausgedachtler, Ida"
   },
   {
    "departments": "Jägerzug Waldeslust",
    "membership_id": 42026,
    "name": "Ausgedachtler, Klara"
   },
   {
    "departments": "Tambourkorps Musterstadt",
    "membership_id": 42156,
    "name": "Ausgedachtler, Kurt"
   },
   {
    "departments": "Zug Fröhliche Runde",
    "membership_id": 42068,
    "name": "Ausgedachtler, Paula"
   },
   {
    "departments": "",
    "membership_id": 42184,
    "name": "Ausgedachtler, Sven"
   },
   {
    "departments": "Grenadierzug Eichenlaub",
    "membership_id": 41988,
    "name": "Ausgedachtler, Walter"
   },
   {
    "departments": "Tambourkorps Musterstadt",
    "membership_id": 42179,
    "name": "Beispielhoff, Bruno"
   },
   {
    "departments": "Reiterzug Hufeisen",
    "membership_id": 42118,
    "name": "Beispielhoff, Dennis"
   },
   {
    "departments": "Zug Fröhliche Runde",
    "membership_id": 42065,
    "name": "Beispielhoff, Frieda"
   },
   {
    "departments": "Jägerzug Edelweiß",
    "membership_id": 42051,
    "name": "Beispielhoff, Hannes"
   },
   {
    "departments": "Zug Ins Schwarze",
    "membership_id": 42141,
    "name": "Beispielhoff, Klara"
   },
   {
    "departments": "Tambourkorps Musterstadt",
    "membership_id": 42170,
    "name": "Beispielhoff, Klara"
   },
   {
    "departments": "Jägerzug Grünröcke",
    "membership_id": 42013,
    "name": "Beispielhoff, Ludwig"
   },
   {
    "departments": "Grenadierzug Treue Kameraden",
    "membership_id": 42002,
    "name": "Beispielhoff, Nora"
   },
   {
    "departments": "Zug Gut Schuss",
    "membership_id": 42083,
    "name": "Beispielhoff, Oskar"
   },
   {
    "departments": "Jägerzug Grünröcke",
    "membership_id": 42016,
    "name": "Beispielhoff, Paul"
   },
   {
    "departments": "",
    "membership_id": 42188,
    "name": "Beispielhoff, Robert"
   },
   {
    "departments": "Tambourkorps Musterstadt",
    "membership_id": 42182,
    "name": "Beispielhoff, Sven"
   },
   {
    "departments": "Zug Fröhliche Runde",
    "membership_id": 42070,
    "name": "Beispielhoff, Yannick"
   },
   {
    "departments": "",
    "membership_id": 42198,
    "name": "Entwurfner, Anke"
   },
   {
    "departments": "Tambourkorps Musterstadt",
    "membership_id": 42163,
    "name": "Entwurfner, Carsten"
   },
   {
    "departments": "Jägerzug Hörnerklang",
    "membership_id": 42041,
    "name": "Entwurfner, Jakob"
   },
   {
    "departments": "Batterie Donnerhall",
    "membership_id": 42093,
    "name": "Entwurfner, Nils"
   },
   {
    "departments": "Grenadierzug Eichenlaub",
    "membership_id": 41985,
    "name": "Entwurfner, Oskar"
   },
   {
    "departments": "Reiterzug Steigbügel",
    "membership_id": 42113,
    "name": "Entwurfner, Paul"
   },
   {
    "departments": "Jägerzug Edelweiß",
    "membership_id": 42061,
    "name": "Entwurfner, Rita"
   },
   {
    "departments": "Tambourkorps Musterstadt",
    "membership_id": 42167,
    "name": "Entwurfner, Sven"
   },
   {
    "departments": "Jägerzug Waldeslust",
    "membership_id": 42025,
    "name": "Entwurfner, Ulrich"
   },
   {
    "departments": "Reiterzug Hufeisen",
    "membership_id": 42126,
    "name": "Erdachtberg, Gregor"
   },
   {
    "departments": "Batterie Donnerhall",
    "membership_id": 42092,
    "name": "Erdachtberg, Hannes"
   },
   {
    "departments": "Batterie Donnerhall",
    "membership_id": 42096,
    "name": "Erdachtberg, Hannes"
   },
   {
    "departments": "Jägerzug Grünröcke",
    "membership_id": 42010,
    "name": "Erdachtberg, Mia"
   },
   {
    "departments": "Zug Fröhliche Runde",
    "membership_id": 42067,
    "name": "Exemplarius, Felix"
   },
   {
    "departments": "Jägerzug Hörnerklang",
    "membership_id": 42046,
    "name": "Exemplarius, Hanna"
   },
   {
    "departments": "Zug Zehner",
    "membership_id": 42143,
    "name": "Exemplarius, Hanna"
   },
   {
    "departments": "Grenadierzug Treue Kameraden",
    "membership_id": 41995,
    "name": "Exemplarius, Hannes"
   },
   {
    "departments": "",
    "membership_id": 42187,
    "name": "Exemplarius, Jakob"
   },
   {
    "departments": "Reiterzug Hufeisen",
    "membership_id": 42119,
    "name": "Exemplarius, Malte"
   },
   {
    "departments": "Grenadierzug Frohsinn",
    "membership_id": 42004,
    "name": "Exemplarius, Nils"
   },
   {
    "departments": "Jägerzug Grünröcke",
    "membership_id": 42014,
    "name": "Exemplarius, Robert"
   },
   {
    "departments": "Jägerzug Grünröcke",
    "membership_id": 42019,
    "name": "Exemplarius, Sven"
   },
   {
    "departments": "Reiterzug Steigbügel",
    "membership_id": 42112,
    "name": "Exemplarius, Sven"
   },
   {
    "departments": "Reiterzug Hufeisen",
    "membership_id": 42125,
    "name": "Fiktiwski, Bruno"
   },
   {
    "departments": "Jägerzug Waldeslust",
    "membership_id": 42035,
    "name": "Fiktiwski, Carsten"
   },
   {
    "departments": "Jägerzug Edelweiß",
    "membership_id": 42055,
    "name": "Fiktiwski, Dana"
   },
   {
    "departments": "Batterie Pulverdampf",
    "membership_id": 42105,
    "name": "Fiktiwski, Felix"
   },
   {
    "departments": "Zug Zehner",
    "membership_id": 42154,
    "name": "Fiktiwski, Ingo"
   },
   {
    "departments": "Batterie Pulverdampf",
    "membership_id": 42097,
    "name": "Fiktiwski, Jakob"
   },
   {
    "departments": "Tambourkorps Musterstadt",
    "membership_id": 42183,
    "name": "Fiktiwski, Jakob"
   },
   {
    "departments": "Grenadierzug Frohsinn",
    "membership_id": 42003,
    "name": "Fiktiwski, Mia"
   },
   {
    "departments": "Reiterzug Steigbügel",
    "membership_id": 42109,
    "name": "Fiktiwski, Paul"
   },
   {
    "departments": "Tambourkorps Musterstadt",
    "membership_id": 42177,
    "name": "Fiktiwski, Rita"
   },
   {
    "departments": "Batterie Pulverdampf",
    "membership_id": 42103,
    "name": "Fiktiwski, Robert"
   },
   {
    "departments": "Jägerzug Hörnerklang",
    "membership_id": 42045,
    "name": "Fiktiwski, Viktor"
   },
   {
    "departments": "Grenadierzug Eichenlaub",
    "membership_id": 42200,
    "name": "Kassenprüfer, Karl"
   },
   {
    "departments": "Zug Fröhliche Runde",
    "membership_id": 42063,
    "name": "Modellhaus, Albert"
   },
   {
    "departments": "Zug Zehner",
    "membership_id": 42149,
    "name": "Modellhaus, Carsten"
   },
   {
    "departments": "Zug Fröhliche Runde",
    "membership_id": 42064,
    "name": "Modellhaus, Gregor"
   },
   {
    "departments": "Tambourkorps Musterstadt",
    "membership_id": 42169,
    "name": "Modellhaus, Gregor"
   },
   {
    "departments": "Reiterzug Hufeisen",
    "membership_id": 42121,
    "name": "Modellhaus, Hannes"
   },
   {
    "departments": "Zug Gut Schuss",
    "membership_id": 42073,
    "name": "Modellhaus, Ingo"
   },
   {
    "departments": "Jägerzug Grünröcke",
    "membership_id": 42012,
    "name": "Modellhaus, Nils"
   },
   {
    "departments": "Tambourkorps Musterstadt",
    "membership_id": 42173,
    "name": "Modellhaus, Oskar"
   },
   {
    "departments": "",
    "membership_id": 42196,
    "name": "Modellhaus, Robert"
   },
   {
    "departments": "Tambourkorps Musterstadt",
    "membership_id": 42164,
    "name": "Modellhaus, Viktor"
   },
   {
    "departments": "Grenadierzug Frohsinn",
    "membership_id": 42006,
    "name": "Musterfeld, Britta"
   },
   {
    "departments": "Zug Gut Schuss",
    "membership_id": 42077,
    "name": "Musterfeld, Britta"
   },
   {
    "departments": "Zug Gut Schuss",
    "membership_id": 42078,
    "name": "Musterfeld, Carsten"
   },
   {
    "departments": "Zug Gut Schuss",
    "membership_id": 42081,
    "name": "Musterfeld, Felix"
   },
   {
    "departments": "Zug Ins Schwarze",
    "membership_id": 42138,
    "name": "Musterfeld, Frieda"
   },
   {
    "departments": "Zug Fröhliche Runde",
    "membership_id": 42069,
    "name": "Musterfeld, Greta"
   },
   {
    "departments": "Jägerzug Waldeslust",
    "membership_id": 42032,
    "name": "Musterfeld, Mia"
   },
   {
    "departments": "Reiterzug Steigbügel",
    "membership_id": 42111,
    "name": "Musterkötter, Anke"
   },
   {
    "departments": "Zug Ins Schwarze",
    "membership_id": 42137,
    "name": "Musterkötter, Britta"
   },
   {
    "departments": "Zug Zehner",
    "membership_id": 42142,
    "name": "Musterkötter, Carsten"
   },
   {
    "departments": "Zug Zehner",
    "membership_id": 42148,
    "name": "Musterkötter, Dana"
   },
   {
    "departments": "Reiterzug Hufeisen",
    "membership_id": 42124,
    "name": "Musterkötter, Eva"
   },
   {
    "departments": "Batterie Donnerhall",
    "membership_id": 42084,
    "name": "Musterkötter, Ida"
   },
   {
    "departments": "Jägerzug Hörnerklang",
    "membership_id": 42044,
    "name": "Musterkötter, Julia"
   },
   {
    "departments": "",
    "membership_id": 42197,
    "name": "Musterkötter, Kurt"
   },
   {
    "departments": "Jägerzug Waldeslust",
    "membership_id": 42031,
    "name": "Musterkötter, Malte"
   },
   {
    "departments": "Batterie Donnerhall",
    "membership_id": 42086,
    "name": "Musterkötter, Malte"
   },
   {
    "departments": "Grenadierzug Treue Kameraden",
    "membership_id": 42001,
    "name": "Musterkötter, Nils"
   },
   {
    "departments": "Reiterzug Steigbügel",
    "membership_id": 42114,
    "name": "Musterkötter, Nils"
   },
   {
    "departments": "Jägerzug Hörnerklang",
    "membership_id": 42050,
    "name": "Musterkötter, Nora"
   },
   {
    "departments": "Reiterzug Hufeisen",
    "membership_id": 42127,
    "name": "Musterkötter, Paul"
   },
   {
    "departments": "Batterie Pulverdampf",
    "membership_id": 42106,
    "name": "Musterkötter, Rita"
   },
   {
    "departments": "Jägerzug Grünröcke",
    "membership_id": 42021,
    "name": "Musterkötter, Sven"
   },
   {
    "departments": "Jägerzug Grünröcke",
    "membership_id": 42017,
    "name": "Musterkötter, Theresa"
   },
   {
    "departments": "",
    "membership_id": 42192,
    "name": "Platzhalter-Berg, Anke"
   },
   {
    "departments": "Batterie Pulverdampf",
    "membership_id": 42107,
    "name": "Platzhalter-Berg, Emil"
   },
   {
    "departments": "Zug Zehner",
    "membership_id": 42153,
    "name": "Platzhalter-Berg, Felix"
   },
   {
    "departments": "Jägerzug Waldeslust",
    "membership_id": 42030,
    "name": "Platzhalter-Berg, Gregor"
   },
   {
    "departments": "Batterie Donnerhall",
    "membership_id": 42095,
    "name": "Platzhalter-Berg, Gregor"
   },
   {
    "departments": "Zug Zehner",
    "membership_id": 42151,
    "name": "Platzhalter-Berg, Klara"
   },
   {
    "departments": "Jägerzug Edelweiß",
    "membership_id": 42052,
    "name": "Platzhalter-Berg, Malte"
   },
   {
    "departments": "Tambourkorps Musterstadt",
    "membership_id": 42157,
    "name": "Platzhalter-Berg, Viktor"
   },
   {
    "departments": "Grenadierzug Eichenlaub",
    "membership_id": 41980,
    "name": "Platzhalter-Berg, Walter"
   },
   {
    "departments": "Grenadierzug Treue Kameraden",
    "membership_id": 41996,
    "name": "Probandt, Albert"
   },
   {
    "departments": "Batterie Donnerhall",
    "membership_id": 42088,
    "name": "Probandt, Britta"
   },
   {
    "departments": "Grenadierzug Eichenlaub",
    "membership_id": 41984,
    "name": "Probandt, Eva"
   },
   {
    "departments": "",
    "membership_id": 42191,
    "name": "Probandt, Hannes"
   },
   {
    "departments": "Zug Gut Schuss",
    "membership_id": 42074,
    "name": "Probandt, Ida"
   },
   {
    "departments": "Jägerzug Edelweiß",
    "membership_id": 42058,
    "name": "Probandt, Ingo"
   },
   {
    "departments": "Tambourkorps Musterstadt",
    "membership_id": 42180,
    "name": "Probandt, Ingo"
   },
   {
    "departments": "Jägerzug Hörnerklang",
    "membership_id": 42038,
    "name": "Probandt, Klara"
   },
   {
    "departments": "Zug Gut Schuss",
    "membership_id": 42080,
    "name": "Probandt, Klara"
   },
   {
    "departments": "Zug Fröhliche Runde",
    "membership_id": 42071,
    "name": "Probandt, Nils"
   },
   {
    "departments": "Jägerzug Grünröcke",
    "membership_id": 42020,
    "name": "Probandt, Timo"
   },
   {
    "departments": "Reiterzug Hufeisen",
    "membership_id": 42117,
    "name": "Probandt, Timo"
   },
   {
    "departments": "Jägerzug Edelweiß",
    "membership_id": 42059,
    "name": "Probandt, Ulrich"
   },
   {
    "departments": "",
    "membership_id": 42190,
    "name": "Probst-Erfunden, Dennis"
   },
   {
    "departments": "Tambourkorps Musterstadt",
    "membership_id": 42178,
    "name": "Probst-Erfunden, Julia"
   },
   {
    "departments": "Tambourkorps Musterstadt",
    "membership_id": 42158,
    "name": "Probst-Erfunden, Luise"
   },
   {
    "departments": "Zug Ins Schwarze",
    "membership_id": 42132,
    "name": "Probst-Erfunden, Malte"
   },
   {
    "departments": "Jägerzug Grünröcke",
    "membership_id": 42011,
    "name": "Probst-Erfunden, Nils"
   },
   {
    "departments": "Batterie Pulverdampf",
    "membership_id": 42102,
    "name": "Probst-Erfunden, Nils"
   },
   {
    "departments": "Grenadierzug Frohsinn",
    "membership_id": 42009,
    "name": "Probst-Erfunden, Timo"
   },
   {
    "departments": "Grenadierzug Eichenlaub",
    "membership_id": 41989,
    "name": "Probst-Erfunden, Viktor"
   },
   {
    "departments": "Grenadierzug Eichenlaub",
    "membership_id": 41986,
    "name": "Pseudonymer, Albert"
   },
   {
    "departments": "",
    "membership_id": 42193,
    "name": "Pseudonymer, Albert"
   },
   {
    "departments": "Jägerzug Grünröcke",
    "membership_id": 42015,
    "name": "Pseudonymer, Dennis"
   },
   {
    "departments": "Grenadierzug Treue Kameraden",
    "membership_id": 41991,
    "name": "Pseudonymer, Jakob"
   },
   {
    "departments": "Grenadierzug Treue Kameraden",
    "membership_id": 41992,
    "name": "Pseudonymer, Jakob"
   },
   {
    "departments": "Reiterzug Hufeisen",
    "membership_id": 42128,
    "name": "Pseudonymer, Kurt"
   },
   {
    "departments": "Zug Zehner",
    "membership_id": 42145,
    "name": "Pseudonymer, Rita"
   },
   {
    "departments": "Grenadierzug Treue Kameraden",
    "membership_id": 41998,
    "name": "Pseudonymer, Viktor"
   },
   {
    "departments": "Zug Ins Schwarze",
    "membership_id": 42131,
    "name": "Pseudonymer, Yannick"
   },
   {
    "departments": "Reiterzug Hufeisen",
    "membership_id": 42122,
    "name": "Schablonenkamp, Albert"
   },
   {
    "departments": "Reiterzug Steigbügel",
    "membership_id": 42115,
    "name": "Schablonenkamp, Carsten"
   },
   {
    "departments": "Zug Ins Schwarze",
    "membership_id": 42130,
    "name": "Schablonenkamp, Frieda"
   },
   {
    "departments": "Tambourkorps Musterstadt",
    "membership_id": 42176,
    "name": "Schablonenkamp, Frieda"
   },
   {
    "departments": "Zug Ins Schwarze",
    "membership_id": 42135,
    "name": "Schablonenkamp, Gregor"
   },
   {
    "departments": "Zug Gut Schuss",
    "membership_id": 42079,
    "name": "Schablonenkamp, Ingo"
   },
   {
    "departments": "Grenadierzug Eichenlaub",
    "membership_id": 41983,
    "name": "Schablonenkamp, Jakob"
   },
   {
    "departments": "Tambourkorps Musterstadt",
    "membership_id": 42172,
    "name": "Schablonenkamp, Jakob"
   },
   {
    "departments": "Zug Fröhliche Runde",
    "membership_id": 42066,
    "name": "Schablonenkamp, Ludwig"
   },
   {
    "departments": "Batterie Donnerhall",
    "membership_id": 42090,
    "name": "Schablonenkamp, Ludwig"
   },
   {
    "departments": "Zug Gut Schuss",
    "membership_id": 42076,
    "name": "Schablonenkamp, Malte"
   },
   {
    "departments": "Jägerzug Waldeslust",
    "membership_id": 42028,
    "name": "Schablonenkamp, Mia"
   },
   {
    "departments": "Batterie Pulverdampf",
    "membership_id": 42104,
    "name": "Schablonenkamp, Nora"
   },
   {
    "departments": "",
    "membership_id": 42189,
    "name": "Schablonenkamp, Oskar"
   },
   {
    "departments": "Jägerzug Waldeslust",
    "membership_id": 42034,
    "name": "Schablonenkamp, Theresa"
   },
   {
    "departments": "Grenadierzug Eichenlaub",
    "membership_id": 42201,
    "name": "Schreiber, Sonja"
   },
   {
    "departments": "Tambourkorps Musterstadt",
    "membership_id": 42174,
    "name": "Simulanski, Albert"
   },
   {
    "departments": "Zug Ins Schwarze",
    "membership_id": 42133,
    "name": "Simulanski, Anke"
   },
   {
    "departments": "Jägerzug Edelweiß",
    "membership_id": 42060,
    "name": "Simulanski, Bruno"
   },
   {
    "departments": "Batterie Pulverdampf",
    "membership_id": 42099,
    "name": "Simulanski, Carsten"
   },
   {
    "departments": "Jägerzug Edelweiß",
    "membership_id": 42053,
    "name": "Simulanski, Emil"
   },
   {
    "departments": "Zug Zehner",
    "membership_id": 42150,
    "name": "Simulanski, Emil"
   },
   {
    "departments": "",
    "membership_id": 42186,
    "name": "Simulanski, Emil"
   },
   {
    "departments": "Jägerzug Hörnerklang",
    "membership_id": 42047,
    "name": "Simulanski, Felix"
   },
   {
    "departments": "Grenadierzug Eichenlaub",
    "membership_id": 41981,
    "name": "Simulanski, Hanna"
   },
   {
    "departments": "Reiterzug Steigbügel",
    "membership_id": 42110,
    "name": "Simulanski, Hannes"
   },
   {
    "departments": "Zug Ins Schwarze",
    "membership_id": 42140,
    "name": "Simulanski, Hannes"
   },
   {
    "departments": "Zug Gut Schuss",
    "membership_id": 42072,
    "name": "Simulanski, Klara"
   },
   {
    "departments": "Jägerzug Hörnerklang",
    "membership_id": 42039,
    "name": "Simulanski, Ludwig"
   },
   {
    "departments": "Reiterzug Hufeisen",
    "membership_id": 42123,
    "name": "Simulanski, Sven"
   },
   {
    "departments": "Grenadierzug Frohsinn",
    "membership_id": 42005,
    "name": "Simulanski, Viktor"
   },
   {
    "departments": "Jägerzug Hörnerklang",
    "membership_id": 42048,
    "name": "Skizzenbach, Bruno"
   },
   {
    "departments": "Grenadierzug Frohsinn",
    "membership_id": 42007,
    "name": "Skizzenbach, Felix"
   },
   {
    "departments": "Jägerzug Edelweiß",
    "membership_id": 42056,
    "name": "Skizzenbach, Gregor"
   },
   {
    "departments": "Batterie Pulverdampf",
    "membership_id": 42108,
    "name": "Skizzenbach, Julia"
   },
   {
    "departments": "Jägerzug Grünröcke",
    "membership_id": 42022,
    "name": "Skizzenbach, Ludwig"
   },
   {
    "departments": "",
    "membership_id": 42194,
    "name": "Skizzenbach, Timo"
   },
   {
    "departments": "Zug Zehner",
    "membership_id": 42147,
    "name": "Testermann, Gregor"
   },
   {
    "departments": "Batterie Pulverdampf",
    "membership_id": 42101,
    "name": "Testermann, Hannes"
   },
   {
    "departments": "Tambourkorps Musterstadt",
    "membership_id": 42161,
    "name": "Testermann, Klara"
   },
   {
    "departments": "Jägerzug Edelweiß",
    "membership_id": 42062,
    "name": "Testermann, Nils"
   },
   {
    "departments": "Tambourkorps Musterstadt",
    "membership_id": 42160,
    "name": "Testermann, Nora"
   },
   {
    "departments": "Jägerzug Waldeslust",
    "membership_id": 42036,
    "name": "Testermann, Oskar"
   },
   {
    "departments": "Reiterzug Hufeisen",
    "membership_id": 42116,
    "name": "Testermann, Paula"
   },
   {
    "departments": "Zug Gut Schuss",
    "membership_id": 42082,
    "name": "Testermann, Svenja"
   },
   {
    "departments": "Zug Zehner",
    "membership_id": 42144,
    "name": "Testermann, Walter"
   },
   {
    "departments": "Zug Ins Schwarze",
    "membership_id": 42136,
    "name": "Vorlagenberg, Dennis"
   },
   {
    "departments": "Reiterzug Hufeisen",
    "membership_id": 42120,
    "name": "Vorlagenberg, Ida"
   },
   {
    "departments": "Jägerzug Edelweiß",
    "membership_id": 42057,
    "name": "Vorlagenberg, Klara"
   },
   {
    "departments": "",
    "membership_id": 42185,
    "name": "Vorlagenberg, Ludwig"
   },
   {
    "departments": "Jägerzug Edelweiß",
    "membership_id": 42054,
    "name": "Vorlagenberg, Luise"
   },
   {
    "departments": "Jägerzug Grünröcke",
    "membership_id": 42018,
    "name": "Vorlagenberg, Oskar"
   },
   {
    "departments": "Zug Ins Schwarze",
    "membership_id": 42139,
    "name": "Vorlagenberg, Oskar"
   },
   {
    "departments": "Zug Zehner",
    "membership_id": 42146,
    "name": "Vorlagenberg, Sven"
   },
   {
    "departments": "Zug Ins Schwarze",
    "membership_id": 42134,
    "name": "Vorlagenberg, Ulrich"
   },
   {
    "departments": "Grenadierzug Eichenlaub",
    "membership_id": 42199,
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
  "event_id": 3302,
  "items": [
   {
    "club_number": "2106",
    "departments": "Batterie Donnerhall",
    "guests": 1,
    "membership_id": 42085,
    "name": "Annahmer, Anke",
    "note": "Kuchen",
    "source": "board",
    "status": "yes",
    "updated_at": "2026-12-02T07:27:56.638241Z"
   }
  ],
  "open": [
   {
    "departments": "Tambourkorps Musterstadt",
    "membership_id": 42171,
    "name": "Annahmer, Carsten"
   },
   {
    "departments": "Jägerzug Hörnerklang",
    "membership_id": 42040,
    "name": "Annahmer, Dennis"
   },
   {
    "departments": "Grenadierzug Eichenlaub",
    "membership_id": 41990,
    "name": "Annahmer, Emil"
   },
   {
    "departments": "Zug Gut Schuss",
    "membership_id": 42075,
    "name": "Annahmer, Hannes"
   },
   {
    "departments": "Grenadierzug Treue Kameraden",
    "membership_id": 41994,
    "name": "Annahmer, Jakob"
   },
   {
    "departments": "Batterie Donnerhall",
    "membership_id": 42094,
    "name": "Annahmer, Kurt"
   },
   {
    "departments": "Jägerzug Hörnerklang",
    "membership_id": 42049,
    "name": "Annahmer, Nils"
   },
   {
    "departments": "Grenadierzug Treue Kameraden",
    "membership_id": 41997,
    "name": "Annahmer, Theresa"
   },
   {
    "departments": "Jägerzug Grünröcke",
    "membership_id": 42023,
    "name": "Annahmer, Ulrich"
   },
   {
    "departments": "Jägerzug Waldeslust",
    "membership_id": 42024,
    "name": "Annahmer, Ulrich"
   },
   {
    "departments": "Batterie Pulverdampf",
    "membership_id": 42100,
    "name": "Annahmer, Viktor"
   },
   {
    "departments": "Tambourkorps Musterstadt",
    "membership_id": 42166,
    "name": "Annahmer, Viktor"
   },
   {
    "departments": "Tambourkorps Musterstadt",
    "membership_id": 42181,
    "name": "Annahmer, Viktor"
   },
   {
    "departments": "Grenadierzug Frohsinn",
    "membership_id": 42008,
    "name": "Annahmer, Walter"
   },
   {
    "departments": "Jägerzug Hörnerklang",
    "membership_id": 42043,
    "name": "Ausdenk, Bruno"
   },
   {
    "departments": "Batterie Donnerhall",
    "membership_id": 42089,
    "name": "Ausdenk, Carsten"
   },
   {
    "departments": "Jägerzug Waldeslust",
    "membership_id": 42027,
    "name": "Ausdenk, Felix"
   },
   {
    "departments": "Grenadierzug Treue Kameraden",
    "membership_id": 41999,
    "name": "Ausdenk, Greta"
   },
   {
    "departments": "Batterie Donnerhall",
    "membership_id": 42087,
    "name": "Ausdenk, Luise"
   },
   {
    "departments": "Grenadierzug Treue Kameraden",
    "membership_id": 42000,
    "name": "Ausgedachtler, Albert"
   },
   {
    "departments": "Reiterzug Hufeisen",
    "membership_id": 42129,
    "name": "Ausgedachtler, Bruno"
   },
   {
    "departments": "Grenadierzug Treue Kameraden",
    "membership_id": 41993,
    "name": "Ausgedachtler, Carsten"
   },
   {
    "departments": "Jägerzug Hörnerklang",
    "membership_id": 42042,
    "name": "Ausgedachtler, Carsten"
   },
   {
    "departments": "Batterie Pulverdampf",
    "membership_id": 42098,
    "name": "Ausgedachtler, Dennis"
   },
   {
    "departments": "Tambourkorps Musterstadt",
    "membership_id": 42162,
    "name": "Ausgedachtler, Hanna"
   },
   {
    "departments": "Jägerzug Hörnerklang",
    "membership_id": 42037,
    "name": "Ausgedachtler, Hannes"
   },
   {
    "departments": "Zug Zehner",
    "membership_id": 42152,
    "name": "Ausgedachtler, Hannes"
   },
   {
    "departments": "Grenadierzug Eichenlaub",
    "membership_id": 41982,
    "name": "Ausgedachtler, Ida"
   },
   {
    "departments": "Jägerzug Waldeslust",
    "membership_id": 42026,
    "name": "Ausgedachtler, Klara"
   },
   {
    "departments": "Tambourkorps Musterstadt",
    "membership_id": 42156,
    "name": "Ausgedachtler, Kurt"
   },
   {
    "departments": "Zug Fröhliche Runde",
    "membership_id": 42068,
    "name": "Ausgedachtler, Paula"
   },
   {
    "departments": "",
    "membership_id": 42184,
    "name": "Ausgedachtler, Sven"
   },
   {
    "departments": "Grenadierzug Eichenlaub",
    "membership_id": 41988,
    "name": "Ausgedachtler, Walter"
   },
   {
    "departments": "Tambourkorps Musterstadt",
    "membership_id": 42179,
    "name": "Beispielhoff, Bruno"
   },
   {
    "departments": "Reiterzug Hufeisen",
    "membership_id": 42118,
    "name": "Beispielhoff, Dennis"
   },
   {
    "departments": "Zug Fröhliche Runde",
    "membership_id": 42065,
    "name": "Beispielhoff, Frieda"
   },
   {
    "departments": "Jägerzug Edelweiß",
    "membership_id": 42051,
    "name": "Beispielhoff, Hannes"
   },
   {
    "departments": "Zug Ins Schwarze",
    "membership_id": 42141,
    "name": "Beispielhoff, Klara"
   },
   {
    "departments": "Tambourkorps Musterstadt",
    "membership_id": 42170,
    "name": "Beispielhoff, Klara"
   },
   {
    "departments": "Jägerzug Grünröcke",
    "membership_id": 42013,
    "name": "Beispielhoff, Ludwig"
   },
   {
    "departments": "Grenadierzug Treue Kameraden",
    "membership_id": 42002,
    "name": "Beispielhoff, Nora"
   },
   {
    "departments": "Zug Gut Schuss",
    "membership_id": 42083,
    "name": "Beispielhoff, Oskar"
   },
   {
    "departments": "Jägerzug Grünröcke",
    "membership_id": 42016,
    "name": "Beispielhoff, Paul"
   },
   {
    "departments": "",
    "membership_id": 42188,
    "name": "Beispielhoff, Robert"
   },
   {
    "departments": "Tambourkorps Musterstadt",
    "membership_id": 42182,
    "name": "Beispielhoff, Sven"
   },
   {
    "departments": "Zug Fröhliche Runde",
    "membership_id": 42070,
    "name": "Beispielhoff, Yannick"
   },
   {
    "departments": "",
    "membership_id": 42198,
    "name": "Entwurfner, Anke"
   },
   {
    "departments": "Tambourkorps Musterstadt",
    "membership_id": 42163,
    "name": "Entwurfner, Carsten"
   },
   {
    "departments": "Jägerzug Hörnerklang",
    "membership_id": 42041,
    "name": "Entwurfner, Jakob"
   },
   {
    "departments": "Batterie Donnerhall",
    "membership_id": 42093,
    "name": "Entwurfner, Nils"
   },
   {
    "departments": "Grenadierzug Eichenlaub",
    "membership_id": 41985,
    "name": "Entwurfner, Oskar"
   },
   {
    "departments": "Reiterzug Steigbügel",
    "membership_id": 42113,
    "name": "Entwurfner, Paul"
   },
   {
    "departments": "Jägerzug Edelweiß",
    "membership_id": 42061,
    "name": "Entwurfner, Rita"
   },
   {
    "departments": "Tambourkorps Musterstadt",
    "membership_id": 42167,
    "name": "Entwurfner, Sven"
   },
   {
    "departments": "Jägerzug Waldeslust",
    "membership_id": 42025,
    "name": "Entwurfner, Ulrich"
   },
   {
    "departments": "Reiterzug Hufeisen",
    "membership_id": 42126,
    "name": "Erdachtberg, Gregor"
   },
   {
    "departments": "Batterie Donnerhall",
    "membership_id": 42092,
    "name": "Erdachtberg, Hannes"
   },
   {
    "departments": "Batterie Donnerhall",
    "membership_id": 42096,
    "name": "Erdachtberg, Hannes"
   },
   {
    "departments": "Jägerzug Grünröcke",
    "membership_id": 42010,
    "name": "Erdachtberg, Mia"
   },
   {
    "departments": "Zug Fröhliche Runde",
    "membership_id": 42067,
    "name": "Exemplarius, Felix"
   },
   {
    "departments": "Jägerzug Hörnerklang",
    "membership_id": 42046,
    "name": "Exemplarius, Hanna"
   },
   {
    "departments": "Zug Zehner",
    "membership_id": 42143,
    "name": "Exemplarius, Hanna"
   },
   {
    "departments": "Grenadierzug Treue Kameraden",
    "membership_id": 41995,
    "name": "Exemplarius, Hannes"
   },
   {
    "departments": "",
    "membership_id": 42187,
    "name": "Exemplarius, Jakob"
   },
   {
    "departments": "Reiterzug Hufeisen",
    "membership_id": 42119,
    "name": "Exemplarius, Malte"
   },
   {
    "departments": "Grenadierzug Frohsinn",
    "membership_id": 42004,
    "name": "Exemplarius, Nils"
   },
   {
    "departments": "Jägerzug Grünröcke",
    "membership_id": 42014,
    "name": "Exemplarius, Robert"
   },
   {
    "departments": "Jägerzug Grünröcke",
    "membership_id": 42019,
    "name": "Exemplarius, Sven"
   },
   {
    "departments": "Reiterzug Steigbügel",
    "membership_id": 42112,
    "name": "Exemplarius, Sven"
   },
   {
    "departments": "Reiterzug Hufeisen",
    "membership_id": 42125,
    "name": "Fiktiwski, Bruno"
   },
   {
    "departments": "Jägerzug Waldeslust",
    "membership_id": 42035,
    "name": "Fiktiwski, Carsten"
   },
   {
    "departments": "Jägerzug Edelweiß",
    "membership_id": 42055,
    "name": "Fiktiwski, Dana"
   },
   {
    "departments": "Batterie Pulverdampf",
    "membership_id": 42105,
    "name": "Fiktiwski, Felix"
   },
   {
    "departments": "Zug Zehner",
    "membership_id": 42154,
    "name": "Fiktiwski, Ingo"
   },
   {
    "departments": "Batterie Pulverdampf",
    "membership_id": 42097,
    "name": "Fiktiwski, Jakob"
   },
   {
    "departments": "Tambourkorps Musterstadt",
    "membership_id": 42183,
    "name": "Fiktiwski, Jakob"
   },
   {
    "departments": "Grenadierzug Frohsinn",
    "membership_id": 42003,
    "name": "Fiktiwski, Mia"
   },
   {
    "departments": "Reiterzug Steigbügel",
    "membership_id": 42109,
    "name": "Fiktiwski, Paul"
   },
   {
    "departments": "Tambourkorps Musterstadt",
    "membership_id": 42177,
    "name": "Fiktiwski, Rita"
   },
   {
    "departments": "Batterie Pulverdampf",
    "membership_id": 42103,
    "name": "Fiktiwski, Robert"
   },
   {
    "departments": "Jägerzug Hörnerklang",
    "membership_id": 42045,
    "name": "Fiktiwski, Viktor"
   },
   {
    "departments": "Grenadierzug Eichenlaub",
    "membership_id": 42200,
    "name": "Kassenprüfer, Karl"
   },
   {
    "departments": "Zug Fröhliche Runde",
    "membership_id": 42063,
    "name": "Modellhaus, Albert"
   },
   {
    "departments": "Zug Zehner",
    "membership_id": 42149,
    "name": "Modellhaus, Carsten"
   },
   {
    "departments": "Zug Fröhliche Runde",
    "membership_id": 42064,
    "name": "Modellhaus, Gregor"
   },
   {
    "departments": "Tambourkorps Musterstadt",
    "membership_id": 42169,
    "name": "Modellhaus, Gregor"
   },
   {
    "departments": "Reiterzug Hufeisen",
    "membership_id": 42121,
    "name": "Modellhaus, Hannes"
   },
   {
    "departments": "Zug Gut Schuss",
    "membership_id": 42073,
    "name": "Modellhaus, Ingo"
   },
   {
    "departments": "Jägerzug Grünröcke",
    "membership_id": 42012,
    "name": "Modellhaus, Nils"
   },
   {
    "departments": "Tambourkorps Musterstadt",
    "membership_id": 42173,
    "name": "Modellhaus, Oskar"
   },
   {
    "departments": "",
    "membership_id": 42196,
    "name": "Modellhaus, Robert"
   },
   {
    "departments": "Tambourkorps Musterstadt",
    "membership_id": 42164,
    "name": "Modellhaus, Viktor"
   },
   {
    "departments": "Grenadierzug Frohsinn",
    "membership_id": 42006,
    "name": "Musterfeld, Britta"
   },
   {
    "departments": "Zug Gut Schuss",
    "membership_id": 42077,
    "name": "Musterfeld, Britta"
   },
   {
    "departments": "Zug Gut Schuss",
    "membership_id": 42078,
    "name": "Musterfeld, Carsten"
   },
   {
    "departments": "Zug Gut Schuss",
    "membership_id": 42081,
    "name": "Musterfeld, Felix"
   },
   {
    "departments": "Zug Ins Schwarze",
    "membership_id": 42138,
    "name": "Musterfeld, Frieda"
   },
   {
    "departments": "Zug Fröhliche Runde",
    "membership_id": 42069,
    "name": "Musterfeld, Greta"
   },
   {
    "departments": "Jägerzug Waldeslust",
    "membership_id": 42032,
    "name": "Musterfeld, Mia"
   },
   {
    "departments": "Reiterzug Steigbügel",
    "membership_id": 42111,
    "name": "Musterkötter, Anke"
   },
   {
    "departments": "Zug Ins Schwarze",
    "membership_id": 42137,
    "name": "Musterkötter, Britta"
   },
   {
    "departments": "Zug Zehner",
    "membership_id": 42142,
    "name": "Musterkötter, Carsten"
   },
   {
    "departments": "Zug Zehner",
    "membership_id": 42148,
    "name": "Musterkötter, Dana"
   },
   {
    "departments": "Reiterzug Hufeisen",
    "membership_id": 42124,
    "name": "Musterkötter, Eva"
   },
   {
    "departments": "Batterie Donnerhall",
    "membership_id": 42084,
    "name": "Musterkötter, Ida"
   },
   {
    "departments": "Jägerzug Hörnerklang",
    "membership_id": 42044,
    "name": "Musterkötter, Julia"
   },
   {
    "departments": "",
    "membership_id": 42197,
    "name": "Musterkötter, Kurt"
   },
   {
    "departments": "Jägerzug Waldeslust",
    "membership_id": 42031,
    "name": "Musterkötter, Malte"
   },
   {
    "departments": "Batterie Donnerhall",
    "membership_id": 42086,
    "name": "Musterkötter, Malte"
   },
   {
    "departments": "Grenadierzug Treue Kameraden",
    "membership_id": 42001,
    "name": "Musterkötter, Nils"
   },
   {
    "departments": "Reiterzug Steigbügel",
    "membership_id": 42114,
    "name": "Musterkötter, Nils"
   },
   {
    "departments": "Jägerzug Hörnerklang",
    "membership_id": 42050,
    "name": "Musterkötter, Nora"
   },
   {
    "departments": "Reiterzug Hufeisen",
    "membership_id": 42127,
    "name": "Musterkötter, Paul"
   },
   {
    "departments": "Batterie Pulverdampf",
    "membership_id": 42106,
    "name": "Musterkötter, Rita"
   },
   {
    "departments": "Jägerzug Grünröcke",
    "membership_id": 42021,
    "name": "Musterkötter, Sven"
   },
   {
    "departments": "Jägerzug Grünröcke",
    "membership_id": 42017,
    "name": "Musterkötter, Theresa"
   },
   {
    "departments": "",
    "membership_id": 42192,
    "name": "Platzhalter-Berg, Anke"
   },
   {
    "departments": "Batterie Pulverdampf",
    "membership_id": 42107,
    "name": "Platzhalter-Berg, Emil"
   },
   {
    "departments": "Zug Zehner",
    "membership_id": 42153,
    "name": "Platzhalter-Berg, Felix"
   },
   {
    "departments": "Jägerzug Waldeslust",
    "membership_id": 42030,
    "name": "Platzhalter-Berg, Gregor"
   },
   {
    "departments": "Batterie Donnerhall",
    "membership_id": 42095,
    "name": "Platzhalter-Berg, Gregor"
   },
   {
    "departments": "Zug Zehner",
    "membership_id": 42151,
    "name": "Platzhalter-Berg, Klara"
   },
   {
    "departments": "Jägerzug Edelweiß",
    "membership_id": 42052,
    "name": "Platzhalter-Berg, Malte"
   },
   {
    "departments": "Tambourkorps Musterstadt",
    "membership_id": 42157,
    "name": "Platzhalter-Berg, Viktor"
   },
   {
    "departments": "Grenadierzug Eichenlaub",
    "membership_id": 41980,
    "name": "Platzhalter-Berg, Walter"
   },
   {
    "departments": "Grenadierzug Treue Kameraden",
    "membership_id": 41996,
    "name": "Probandt, Albert"
   },
   {
    "departments": "Batterie Donnerhall",
    "membership_id": 42088,
    "name": "Probandt, Britta"
   },
   {
    "departments": "Grenadierzug Eichenlaub",
    "membership_id": 41984,
    "name": "Probandt, Eva"
   },
   {
    "departments": "",
    "membership_id": 42191,
    "name": "Probandt, Hannes"
   },
   {
    "departments": "Zug Gut Schuss",
    "membership_id": 42074,
    "name": "Probandt, Ida"
   },
   {
    "departments": "Jägerzug Edelweiß",
    "membership_id": 42058,
    "name": "Probandt, Ingo"
   },
   {
    "departments": "Tambourkorps Musterstadt",
    "membership_id": 42180,
    "name": "Probandt, Ingo"
   },
   {
    "departments": "Jägerzug Hörnerklang",
    "membership_id": 42038,
    "name": "Probandt, Klara"
   },
   {
    "departments": "Zug Gut Schuss",
    "membership_id": 42080,
    "name": "Probandt, Klara"
   },
   {
    "departments": "Zug Fröhliche Runde",
    "membership_id": 42071,
    "name": "Probandt, Nils"
   },
   {
    "departments": "Jägerzug Grünröcke",
    "membership_id": 42020,
    "name": "Probandt, Timo"
   },
   {
    "departments": "Reiterzug Hufeisen",
    "membership_id": 42117,
    "name": "Probandt, Timo"
   },
   {
    "departments": "Jägerzug Edelweiß",
    "membership_id": 42059,
    "name": "Probandt, Ulrich"
   },
   {
    "departments": "",
    "membership_id": 42190,
    "name": "Probst-Erfunden, Dennis"
   },
   {
    "departments": "Tambourkorps Musterstadt",
    "membership_id": 42178,
    "name": "Probst-Erfunden, Julia"
   },
   {
    "departments": "Tambourkorps Musterstadt",
    "membership_id": 42158,
    "name": "Probst-Erfunden, Luise"
   },
   {
    "departments": "Zug Ins Schwarze",
    "membership_id": 42132,
    "name": "Probst-Erfunden, Malte"
   },
   {
    "departments": "Jägerzug Grünröcke",
    "membership_id": 42011,
    "name": "Probst-Erfunden, Nils"
   },
   {
    "departments": "Batterie Pulverdampf",
    "membership_id": 42102,
    "name": "Probst-Erfunden, Nils"
   },
   {
    "departments": "Grenadierzug Frohsinn",
    "membership_id": 42009,
    "name": "Probst-Erfunden, Timo"
   },
   {
    "departments": "Grenadierzug Eichenlaub",
    "membership_id": 41989,
    "name": "Probst-Erfunden, Viktor"
   },
   {
    "departments": "Grenadierzug Eichenlaub",
    "membership_id": 41986,
    "name": "Pseudonymer, Albert"
   },
   {
    "departments": "",
    "membership_id": 42193,
    "name": "Pseudonymer, Albert"
   },
   {
    "departments": "Jägerzug Grünröcke",
    "membership_id": 42015,
    "name": "Pseudonymer, Dennis"
   },
   {
    "departments": "Grenadierzug Treue Kameraden",
    "membership_id": 41991,
    "name": "Pseudonymer, Jakob"
   },
   {
    "departments": "Grenadierzug Treue Kameraden",
    "membership_id": 41992,
    "name": "Pseudonymer, Jakob"
   },
   {
    "departments": "Reiterzug Hufeisen",
    "membership_id": 42128,
    "name": "Pseudonymer, Kurt"
   },
   {
    "departments": "Zug Zehner",
    "membership_id": 42145,
    "name": "Pseudonymer, Rita"
   },
   {
    "departments": "Grenadierzug Treue Kameraden",
    "membership_id": 41998,
    "name": "Pseudonymer, Viktor"
   },
   {
    "departments": "Zug Ins Schwarze",
    "membership_id": 42131,
    "name": "Pseudonymer, Yannick"
   },
   {
    "departments": "Reiterzug Hufeisen",
    "membership_id": 42122,
    "name": "Schablonenkamp, Albert"
   },
   {
    "departments": "Reiterzug Steigbügel",
    "membership_id": 42115,
    "name": "Schablonenkamp, Carsten"
   },
   {
    "departments": "Zug Ins Schwarze",
    "membership_id": 42130,
    "name": "Schablonenkamp, Frieda"
   },
   {
    "departments": "Tambourkorps Musterstadt",
    "membership_id": 42176,
    "name": "Schablonenkamp, Frieda"
   },
   {
    "departments": "Zug Ins Schwarze",
    "membership_id": 42135,
    "name": "Schablonenkamp, Gregor"
   },
   {
    "departments": "Zug Gut Schuss",
    "membership_id": 42079,
    "name": "Schablonenkamp, Ingo"
   },
   {
    "departments": "Grenadierzug Eichenlaub",
    "membership_id": 41983,
    "name": "Schablonenkamp, Jakob"
   },
   {
    "departments": "Tambourkorps Musterstadt",
    "membership_id": 42172,
    "name": "Schablonenkamp, Jakob"
   },
   {
    "departments": "Zug Fröhliche Runde",
    "membership_id": 42066,
    "name": "Schablonenkamp, Ludwig"
   },
   {
    "departments": "Batterie Donnerhall",
    "membership_id": 42090,
    "name": "Schablonenkamp, Ludwig"
   },
   {
    "departments": "Zug Gut Schuss",
    "membership_id": 42076,
    "name": "Schablonenkamp, Malte"
   },
   {
    "departments": "Jägerzug Waldeslust",
    "membership_id": 42028,
    "name": "Schablonenkamp, Mia"
   },
   {
    "departments": "Batterie Pulverdampf",
    "membership_id": 42104,
    "name": "Schablonenkamp, Nora"
   },
   {
    "departments": "",
    "membership_id": 42189,
    "name": "Schablonenkamp, Oskar"
   },
   {
    "departments": "Jägerzug Waldeslust",
    "membership_id": 42034,
    "name": "Schablonenkamp, Theresa"
   },
   {
    "departments": "Grenadierzug Eichenlaub",
    "membership_id": 42201,
    "name": "Schreiber, Sonja"
   },
   {
    "departments": "Tambourkorps Musterstadt",
    "membership_id": 42174,
    "name": "Simulanski, Albert"
   },
   {
    "departments": "Zug Ins Schwarze",
    "membership_id": 42133,
    "name": "Simulanski, Anke"
   },
   {
    "departments": "Jägerzug Edelweiß",
    "membership_id": 42060,
    "name": "Simulanski, Bruno"
   },
   {
    "departments": "Batterie Pulverdampf",
    "membership_id": 42099,
    "name": "Simulanski, Carsten"
   },
   {
    "departments": "Jägerzug Edelweiß",
    "membership_id": 42053,
    "name": "Simulanski, Emil"
   },
   {
    "departments": "Zug Zehner",
    "membership_id": 42150,
    "name": "Simulanski, Emil"
   },
   {
    "departments": "",
    "membership_id": 42186,
    "name": "Simulanski, Emil"
   },
   {
    "departments": "Jägerzug Hörnerklang",
    "membership_id": 42047,
    "name": "Simulanski, Felix"
   },
   {
    "departments": "Grenadierzug Eichenlaub",
    "membership_id": 41981,
    "name": "Simulanski, Hanna"
   },
   {
    "departments": "Reiterzug Steigbügel",
    "membership_id": 42110,
    "name": "Simulanski, Hannes"
   },
   {
    "departments": "Zug Ins Schwarze",
    "membership_id": 42140,
    "name": "Simulanski, Hannes"
   },
   {
    "departments": "Zug Gut Schuss",
    "membership_id": 42072,
    "name": "Simulanski, Klara"
   },
   {
    "departments": "Jägerzug Hörnerklang",
    "membership_id": 42039,
    "name": "Simulanski, Ludwig"
   },
   {
    "departments": "Reiterzug Hufeisen",
    "membership_id": 42123,
    "name": "Simulanski, Sven"
   },
   {
    "departments": "Grenadierzug Frohsinn",
    "membership_id": 42005,
    "name": "Simulanski, Viktor"
   },
   {
    "departments": "Jägerzug Hörnerklang",
    "membership_id": 42048,
    "name": "Skizzenbach, Bruno"
   },
   {
    "departments": "Grenadierzug Frohsinn",
    "membership_id": 42007,
    "name": "Skizzenbach, Felix"
   },
   {
    "departments": "Jägerzug Edelweiß",
    "membership_id": 42056,
    "name": "Skizzenbach, Gregor"
   },
   {
    "departments": "Batterie Pulverdampf",
    "membership_id": 42108,
    "name": "Skizzenbach, Julia"
   },
   {
    "departments": "Jägerzug Grünröcke",
    "membership_id": 42022,
    "name": "Skizzenbach, Ludwig"
   },
   {
    "departments": "",
    "membership_id": 42194,
    "name": "Skizzenbach, Timo"
   },
   {
    "departments": "Zug Zehner",
    "membership_id": 42147,
    "name": "Testermann, Gregor"
   },
   {
    "departments": "Batterie Pulverdampf",
    "membership_id": 42101,
    "name": "Testermann, Hannes"
   },
   {
    "departments": "Tambourkorps Musterstadt",
    "membership_id": 42161,
    "name": "Testermann, Klara"
   },
   {
    "departments": "Jägerzug Edelweiß",
    "membership_id": 42062,
    "name": "Testermann, Nils"
   },
   {
    "departments": "Tambourkorps Musterstadt",
    "membership_id": 42160,
    "name": "Testermann, Nora"
   },
   {
    "departments": "Jägerzug Waldeslust",
    "membership_id": 42036,
    "name": "Testermann, Oskar"
   },
   {
    "departments": "Reiterzug Hufeisen",
    "membership_id": 42116,
    "name": "Testermann, Paula"
   },
   {
    "departments": "Zug Gut Schuss",
    "membership_id": 42082,
    "name": "Testermann, Svenja"
   },
   {
    "departments": "Zug Zehner",
    "membership_id": 42144,
    "name": "Testermann, Walter"
   },
   {
    "departments": "Zug Ins Schwarze",
    "membership_id": 42136,
    "name": "Vorlagenberg, Dennis"
   },
   {
    "departments": "Reiterzug Hufeisen",
    "membership_id": 42120,
    "name": "Vorlagenberg, Ida"
   },
   {
    "departments": "Jägerzug Edelweiß",
    "membership_id": 42057,
    "name": "Vorlagenberg, Klara"
   },
   {
    "departments": "",
    "membership_id": 42185,
    "name": "Vorlagenberg, Ludwig"
   },
   {
    "departments": "Jägerzug Edelweiß",
    "membership_id": 42054,
    "name": "Vorlagenberg, Luise"
   },
   {
    "departments": "Jägerzug Grünröcke",
    "membership_id": 42018,
    "name": "Vorlagenberg, Oskar"
   },
   {
    "departments": "Zug Ins Schwarze",
    "membership_id": 42139,
    "name": "Vorlagenberg, Oskar"
   },
   {
    "departments": "Zug Zehner",
    "membership_id": 42146,
    "name": "Vorlagenberg, Sven"
   },
   {
    "departments": "Zug Ins Schwarze",
    "membership_id": 42134,
    "name": "Vorlagenberg, Ulrich"
   },
   {
    "departments": "Grenadierzug Eichenlaub",
    "membership_id": 42199,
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
  "can_edit": false,
  "can_hide": false,
  "cancel_note": "",
  "category": {
   "color": "#6a4f8f",
   "id": 780,
   "name": "Geselliges"
  },
  "changed_at": null,
  "department_id": 4279,
  "description": "",
  "directions": "",
  "ends_at": "2026-01-20T22:00:00Z",
  "exceptions": [],
  "from_mail": false,
  "hide_end_time": false,
  "id": 3310,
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
  "can_circular": false,
  "can_create_helper_plan": true,
  "can_edit": true,
  "can_hide": false,
  "can_link_project": true,
  "cancel_note": "",
  "category": {
   "color": "#2f5f8f",
   "id": 776,
   "name": "Versammlung"
  },
  "changed_at": null,
  "circulars": [],
  "created_at": "2026-12-02T07:27:53.464846Z",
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
    "original_start": "2026-12-08T18:30:00Z",
    "starts_at": null
   },
   {
    "ends_at": "2027-01-09T20:30:00Z",
    "is_cancelled": false,
    "note": "einen Tag später",
    "original_start": "2027-01-08T18:30:00Z",
    "starts_at": "2027-01-09T18:30:00Z"
   }
  ],
  "from_mail": false,
  "helper_plans": [],
  "hide_end_time": false,
  "id": 3301,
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
  "repeat_until": "2027-09-28",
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
  "created_at": "2026-12-02T07:27:56.087892Z",
  "created_by": "Vera Vorstand",
  "department_id": null,
  "description": "",
  "directions": "",
  "ends_at": "2026-11-08T20:30:00Z",
  "exceptions": [],
  "from_mail": false,
  "helper_plans": [],
  "hide_end_time": false,
  "id": 3314,
  "is_cancelled": false,
  "latitude": null,
  "level": "club",
  "location": "Schützenhaus",
  "longitude": null,
  "map_links": {},
  "meeting": {
   "id": 553,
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
  "starts_at": "2026-11-08T18:30:00Z",
  "title": "Vorstandssitzung",
  "version": 1,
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
  "bookings": [],
  "can_create_helper_plan": true,
  "can_edit": false,
  "can_hide": true,
  "can_link_project": false,
  "cancel_note": "",
  "category": {
   "color": "#b5462f",
   "id": 777,
   "name": "Fest"
  },
  "changed_at": null,
  "department_id": null,
  "description": "",
  "directions": "",
  "ends_at": "2026-12-22T20:00:00Z",
  "exceptions": [],
  "from_mail": false,
  "helper_plans": [],
  "hide_end_time": false,
  "id": 3315,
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
  "starts_at": "2026-12-22T18:00:00Z",
  "title": "Bezirksversammlung",
  "version": 1,
  "video": null,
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
   "id": 776,
   "name": "Versammlung"
  },
  "changed_at": null,
  "circulars": [],
  "created_at": "2026-12-02T07:27:53.459321Z",
  "created_by": "",
  "department_id": null,
  "description": "",
  "directions": "",
  "ends_at": "2027-03-06T21:00:00Z",
  "exceptions": [],
  "from_mail": false,
  "helper_plans": [],
  "hide_end_time": false,
  "id": 3299,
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
   "id": 552,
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
    "id": 259,
    "kind": "file",
    "name": "foto.jpg",
    "on_website": false,
    "size": 8228,
    "url": "/api/orgs/4273/events/3302/attachments/259/"
   },
   {
    "available": true,
    "content_type": "application/pdf",
    "document": 1100,
    "file_name": "Antreteplan-Parade.pdf",
    "id": 260,
    "kind": "document",
    "name": "Antreteplan Parade",
    "on_website": false,
    "size": 1786,
    "url": "/api/orgs/4273/events/3302/attachments/260/"
   }
  ],
  "bookings": [
   {
    "id": 276,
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
   "id": 780,
   "name": "Geselliges"
  },
  "changed_at": "2026-12-02T07:27:56.264449Z",
  "circulars": [
   {
    "id": 425,
    "sent_at": null,
    "status": "draft",
    "status_label": "Entwurf",
    "subject": "Biwak am 23.05.2027"
   }
  ],
  "created_at": "2026-12-02T07:27:53.467709Z",
  "created_by": "",
  "department_id": null,
  "description": "",
  "directions": "",
  "ends_at": "2027-05-23T13:00:00Z",
  "exceptions": [],
  "from_mail": false,
  "helper_plans": [
   {
    "id": 260,
    "status_label": "in Vorbereitung",
    "title": "Thekendienst"
   }
  ],
  "hide_end_time": false,
  "id": 3302,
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
   "id": 283,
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
   "id": 422,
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
   "id": 779,
   "name": "Schießen"
  },
  "changed_at": null,
  "circulars": [],
  "created_at": "2026-12-02T07:27:53.461992Z",
  "created_by": "",
  "department_id": null,
  "description": "",
  "directions": "",
  "ends_at": "2027-06-20T17:00:00Z",
  "exceptions": [],
  "from_mail": false,
  "helper_plans": [],
  "hide_end_time": false,
  "id": 3300,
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
  "ics_url": "http://testserver/api/public/calendar/5dxpLpeL7CaWBJZXkY1hbDUNAfuCPLpR/termine.ics",
  "is_public": true,
  "json_url": "http://testserver/api/public/calendar/5dxpLpeL7CaWBJZXkY1hbDUNAfuCPLpR/"
 }
]
