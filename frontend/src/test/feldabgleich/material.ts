// Erzeugt von scripts/feldabgleich.mjs aus backend/config/feldabgleich, nicht von Hand ändern.
// Echte Antworten des Servers (Demoverein, erfundene Daten). Meldet die Typprüfung
// hier einen Fehler, passen Server und Typ nicht zusammen: den Typ in
// src/api/materials.ts anpassen (oder den Server).
import type { Material, MaterialPage } from '../../api/materials.ts'

export const gegenstand: (Material)[] = [
 {
  "address": {
   "city": "Musterstadt",
   "country": "DE",
   "name": "Schützenhaus",
   "postal_code": "12345",
   "street": "Am Schützenplatz 3"
  },
  "belongs_to": null,
  "belongs_to_title": "",
  "booking_rules": {
   "approval": false,
   "enabled": true
  },
  "condition": "ready",
  "condition_note": "",
  "deleted_at": null,
  "description": "Seidenfahne mit Stickerei, Fahnenstange und Schärpe",
  "documents": [],
  "events": [
   {
    "all_day": true,
    "cancelled": false,
    "event": 3060,
    "id": 383,
    "kind": "event",
    "needs_review": false,
    "note": "",
    "original_start": null,
    "title": "Schützenfest",
    "valid_from": null,
    "valid_until": null
   }
  ],
  "facility": null,
  "facility_title": "",
  "id": 1264,
  "inventory_number": "MAT-001264",
  "kind": "material",
  "location_kind": "address",
  "location_note": "",
  "location_review": false,
  "member": null,
  "member_name": "",
  "photo_url": null,
  "purpose": "Festzug, Parade, Beerdigungen von Ehrenmitgliedern",
  "title": "Vereinsfahne von 1923",
  "todos": [],
  "usage_review": false,
  "uses": [
   {
    "all_day": true,
    "event": 3060,
    "kind": "event",
    "original_start": "2027-07-10T22:00:00Z",
    "starts_at": "2027-07-10T22:00:00Z",
    "title": "Schützenfest"
   }
  ],
  "version": 1
 },
 {
  "address": {
   "city": "Musterstadt",
   "country": "DE",
   "name": "Schützenhaus",
   "postal_code": "12345",
   "street": "Am Schützenplatz 3"
  },
  "belongs_to": null,
  "belongs_to_title": "",
  "booking_rules": {},
  "condition": "ready",
  "condition_note": "",
  "deleted_at": null,
  "description": "Zelt mit Seitenwänden, Boden und Beleuchtung",
  "documents": [],
  "events": [
   {
    "all_day": true,
    "cancelled": false,
    "event": 3060,
    "id": 384,
    "kind": "event",
    "needs_review": false,
    "note": "",
    "original_start": null,
    "title": "Schützenfest",
    "valid_from": null,
    "valid_until": null
   }
  ],
  "facility": null,
  "facility_title": "",
  "id": 1265,
  "inventory_number": "MAT-001265",
  "kind": "material",
  "location_kind": "address",
  "location_note": "",
  "location_review": false,
  "member": null,
  "member_name": "",
  "photo_url": null,
  "purpose": "Schützenfest und Biwak",
  "title": "Festzelt 10 × 20 m",
  "todos": [
   {
    "id": 789,
    "status": "open",
    "title": "Festzelt für das Schützenfest bestellen"
   }
  ],
  "usage_review": false,
  "uses": [
   {
    "all_day": true,
    "event": 3060,
    "kind": "event",
    "original_start": "2027-07-10T22:00:00Z",
    "starts_at": "2027-07-10T22:00:00Z",
    "title": "Schützenfest"
   }
  ],
  "version": 1
 },
 {
  "address": {},
  "belongs_to": null,
  "belongs_to_title": "",
  "booking_rules": {},
  "condition": "ready",
  "condition_note": "",
  "deleted_at": null,
  "description": "Glockenspiel in Lyraform mit Tragegurt",
  "documents": [],
  "events": [],
  "facility": null,
  "facility_title": "",
  "id": 1268,
  "inventory_number": "MAT-001268",
  "kind": "material",
  "location_kind": "member",
  "location_note": "",
  "location_review": false,
  "member": 39713,
  "member_name": "Ausgedachtler, Kurt",
  "music_equipment": {
   "due_date": null,
   "id": 132,
   "loaned": false
  },
  "photo_url": null,
  "purpose": "Auftritte des Tambourkorps",
  "title": "Lyra Nr. 2",
  "todos": [],
  "usage_review": false,
  "uses": [],
  "version": 1
 },
 {
  "address": {
   "city": "Musterstadt",
   "country": "DE",
   "name": "Schützenhaus",
   "postal_code": "12345",
   "street": "Am Schützenplatz 3"
  },
  "belongs_to": 1269,
  "belongs_to_title": "Schützenhaus",
  "booking_rules": {},
  "condition": "ready",
  "condition_note": "",
  "deleted_at": null,
  "description": "Sicherheitsschlüssel mit rotem Anhänger",
  "documents": [],
  "events": [],
  "facility": null,
  "facility_title": "",
  "id": 1272,
  "inventory_number": "MAT-001272",
  "kind": "material",
  "location_kind": "address",
  "location_note": "Schlüsselkasten",
  "location_review": false,
  "member": null,
  "member_name": "",
  "photo_url": null,
  "purpose": "Zugang zum Schützenhaus",
  "title": "Schlüssel Haupteingang",
  "todos": [],
  "usage_review": false,
  "uses": [],
  "version": 1
 },
 {
  "address": {},
  "belongs_to": null,
  "belongs_to_title": "",
  "booking_rules": {},
  "condition": "ready",
  "condition_note": "",
  "deleted_at": null,
  "description": "Zwei Boxen, Mischpult und Funkmikrofon",
  "documents": [
   {
    "id": 1016,
    "title": "Aufnahmeantrag"
   }
  ],
  "events": [
   {
    "all_day": false,
    "cancelled": false,
    "event": 3063,
    "id": 386,
    "kind": "series",
    "needs_review": false,
    "note": "",
    "original_start": null,
    "title": "Sitzung der Korpsführer",
    "valid_from": "2026-12-02",
    "valid_until": "2027-09-28"
   },
   {
    "all_day": false,
    "cancelled": false,
    "event": 3063,
    "id": 387,
    "kind": "exclude",
    "needs_review": false,
    "note": "",
    "original_start": "2027-01-08T18:30:00Z",
    "title": "Sitzung der Korpsführer",
    "valid_from": null,
    "valid_until": null
   }
  ],
  "facility": 1269,
  "facility_title": "Schützenhaus",
  "id": 1274,
  "inventory_number": "MAT-001274",
  "kind": "material",
  "location_kind": "facility",
  "location_note": "",
  "location_review": false,
  "member": null,
  "member_name": "",
  "photo_url": "/api/orgs/4010/materials/1274/photo/?v=5",
  "purpose": "Ansprachen beim Schützenfest",
  "title": "Lautsprecheranlage",
  "todos": [
   {
    "id": 791,
    "status": "done",
    "title": "Einladung zur Generalversammlung versenden"
   }
  ],
  "usage_review": false,
  "uses": [
   {
    "all_day": false,
    "event": 3063,
    "kind": "series",
    "original_start": "2027-02-08T19:30:00+01:00",
    "starts_at": "2027-02-08T19:30:00+01:00",
    "title": "Sitzung der Korpsführer"
   },
   {
    "all_day": false,
    "event": 3063,
    "kind": "series",
    "original_start": "2027-03-08T19:30:00+01:00",
    "starts_at": "2027-03-08T19:30:00+01:00",
    "title": "Sitzung der Korpsführer"
   },
   {
    "all_day": false,
    "event": 3063,
    "kind": "series",
    "original_start": "2027-04-08T19:30:00+02:00",
    "starts_at": "2027-04-08T19:30:00+02:00",
    "title": "Sitzung der Korpsführer"
   },
   {
    "all_day": false,
    "event": 3063,
    "kind": "series",
    "original_start": "2027-05-08T19:30:00+02:00",
    "starts_at": "2027-05-08T19:30:00+02:00",
    "title": "Sitzung der Korpsführer"
   },
   {
    "all_day": false,
    "event": 3063,
    "kind": "series",
    "original_start": "2027-06-08T19:30:00+02:00",
    "starts_at": "2027-06-08T19:30:00+02:00",
    "title": "Sitzung der Korpsführer"
   },
   {
    "all_day": false,
    "event": 3063,
    "kind": "series",
    "original_start": "2027-07-08T19:30:00+02:00",
    "starts_at": "2027-07-08T19:30:00+02:00",
    "title": "Sitzung der Korpsführer"
   },
   {
    "all_day": false,
    "event": 3063,
    "kind": "series",
    "original_start": "2027-08-08T19:30:00+02:00",
    "starts_at": "2027-08-08T19:30:00+02:00",
    "title": "Sitzung der Korpsführer"
   },
   {
    "all_day": false,
    "event": 3063,
    "kind": "series",
    "original_start": "2027-09-08T19:30:00+02:00",
    "starts_at": "2027-09-08T19:30:00+02:00",
    "title": "Sitzung der Korpsführer"
   }
  ],
  "version": 7
 },
 {
  "address": {
   "city": "Musterstadt",
   "country": "DE",
   "name": "Schuppen",
   "postal_code": "12345",
   "street": "Musterweg 1"
  },
  "belongs_to": null,
  "belongs_to_title": "",
  "booking_rules": {},
  "condition": "ready",
  "condition_note": "",
  "deleted_at": "2026-12-02T07:23:23.797282Z",
  "description": "Plane mit Rissen",
  "documents": [],
  "events": [],
  "facility": null,
  "facility_title": "",
  "id": 1275,
  "inventory_number": "MAT-001275",
  "kind": "material",
  "location_kind": "address",
  "location_note": "",
  "location_review": false,
  "member": null,
  "member_name": "",
  "photo_url": null,
  "purpose": "Ersatz",
  "title": "Alte Festzeltplane",
  "todos": [],
  "usage_review": false,
  "uses": [],
  "version": 3
 }
]

export const liste: (MaterialPage)[] = [
 {
  "can_edit": true,
  "count": 7,
  "items": [
   {
    "address": {
     "city": "Musterstadt",
     "country": "DE",
     "name": "Schützenhaus",
     "postal_code": "12345",
     "street": "Am Schützenplatz 3"
    },
    "belongs_to": null,
    "belongs_to_title": "",
    "booking_rules": {
     "approval": false,
     "enabled": true
    },
    "condition": "ready",
    "condition_note": "",
    "deleted_at": null,
    "description": "Seidenfahne mit Stickerei, Fahnenstange und Schärpe",
    "facility": null,
    "facility_title": "",
    "id": 1264,
    "inventory_number": "MAT-001264",
    "kind": "material",
    "location_kind": "address",
    "location_note": "",
    "location_review": false,
    "member": null,
    "member_name": "",
    "next_use": {
     "all_day": true,
     "event": 3060,
     "kind": "event",
     "original_start": "2027-07-10T22:00:00Z",
     "starts_at": "2027-07-10T22:00:00Z",
     "title": "Schützenfest"
    },
    "photo_url": null,
    "purpose": "Festzug, Parade, Beerdigungen von Ehrenmitgliedern",
    "title": "Vereinsfahne von 1923",
    "version": 1
   },
   {
    "address": {
     "city": "Musterstadt",
     "country": "DE",
     "name": "Schützenhaus",
     "postal_code": "12345",
     "street": "Am Schützenplatz 3"
    },
    "belongs_to": null,
    "belongs_to_title": "",
    "booking_rules": {},
    "condition": "ready",
    "condition_note": "",
    "deleted_at": null,
    "description": "Zelt mit Seitenwänden, Boden und Beleuchtung",
    "facility": null,
    "facility_title": "",
    "id": 1265,
    "inventory_number": "MAT-001265",
    "kind": "material",
    "location_kind": "address",
    "location_note": "",
    "location_review": false,
    "member": null,
    "member_name": "",
    "next_use": {
     "all_day": true,
     "event": 3060,
     "kind": "event",
     "original_start": "2027-07-10T22:00:00Z",
     "starts_at": "2027-07-10T22:00:00Z",
     "title": "Schützenfest"
    },
    "photo_url": null,
    "purpose": "Schützenfest und Biwak",
    "title": "Festzelt 10 × 20 m",
    "version": 1
   },
   {
    "address": {
     "city": "Musterstadt",
     "country": "DE",
     "name": "Schützenhaus",
     "postal_code": "12345",
     "street": "Am Schützenplatz 3"
    },
    "belongs_to": null,
    "belongs_to_title": "",
    "booking_rules": {},
    "condition": "limited",
    "condition_note": "",
    "deleted_at": null,
    "description": "Tische und Bänke, klappbar",
    "facility": null,
    "facility_title": "",
    "id": 1266,
    "inventory_number": "MAT-001266",
    "kind": "material",
    "location_kind": "address",
    "location_note": "",
    "location_review": false,
    "member": null,
    "member_name": "",
    "next_use": null,
    "photo_url": null,
    "purpose": "Biwak, Sommerfest, Generalversammlung",
    "title": "Bierzeltgarnituren (25 Stück)",
    "version": 1
   },
   {
    "address": {},
    "belongs_to": null,
    "belongs_to_title": "",
    "booking_rules": {},
    "condition": "ready",
    "condition_note": "",
    "deleted_at": null,
    "description": "Glockenspiel in Lyraform mit Tragegurt",
    "facility": null,
    "facility_title": "",
    "id": 1268,
    "inventory_number": "MAT-001268",
    "kind": "material",
    "location_kind": "member",
    "location_note": "",
    "location_review": false,
    "member": 39713,
    "member_name": "Ausgedachtler, Kurt",
    "next_use": null,
    "photo_url": null,
    "purpose": "Auftritte des Tambourkorps",
    "title": "Lyra Nr. 2",
    "version": 1
   },
   {
    "address": {
     "city": "Musterstadt",
     "country": "DE",
     "name": "Schützenhaus",
     "postal_code": "12345",
     "street": "Am Schützenplatz 3"
    },
    "belongs_to": 1269,
    "belongs_to_title": "Schützenhaus",
    "booking_rules": {},
    "condition": "ready",
    "condition_note": "",
    "deleted_at": null,
    "description": "Sicherheitsschlüssel mit rotem Anhänger",
    "facility": null,
    "facility_title": "",
    "id": 1272,
    "inventory_number": "MAT-001272",
    "kind": "material",
    "location_kind": "address",
    "location_note": "Schlüsselkasten",
    "location_review": false,
    "member": null,
    "member_name": "",
    "next_use": null,
    "photo_url": null,
    "purpose": "Zugang zum Schützenhaus",
    "title": "Schlüssel Haupteingang",
    "version": 1
   },
   {
    "address": {},
    "belongs_to": null,
    "belongs_to_title": "",
    "booking_rules": {},
    "condition": "ready",
    "condition_note": "",
    "deleted_at": null,
    "description": "Zwei Boxen, Mischpult und Funkmikrofon",
    "facility": 1269,
    "facility_title": "Schützenhaus",
    "id": 1274,
    "inventory_number": "MAT-001274",
    "kind": "material",
    "location_kind": "facility",
    "location_note": "",
    "location_review": false,
    "member": null,
    "member_name": "",
    "next_use": {
     "all_day": false,
     "event": 3063,
     "kind": "series",
     "original_start": "2027-02-08T19:30:00+01:00",
     "starts_at": "2027-02-08T19:30:00+01:00",
     "title": "Sitzung der Korpsführer"
    },
    "photo_url": "/api/orgs/4010/materials/1274/photo/?v=5",
    "purpose": "Ansprachen beim Schützenfest",
    "title": "Lautsprecheranlage",
    "version": 7
   },
   {
    "address": {
     "city": "Musterstadt",
     "country": "DE",
     "name": "Schuppen",
     "postal_code": "12345",
     "street": "Musterweg 1"
    },
    "belongs_to": null,
    "belongs_to_title": "",
    "booking_rules": {},
    "condition": "ready",
    "condition_note": "",
    "deleted_at": "2026-12-02T07:23:23.797282Z",
    "description": "Plane mit Rissen",
    "facility": null,
    "facility_title": "",
    "id": 1275,
    "inventory_number": "MAT-001275",
    "kind": "material",
    "location_kind": "address",
    "location_note": "",
    "location_review": false,
    "member": null,
    "member_name": "",
    "next_use": null,
    "photo_url": null,
    "purpose": "Ersatz",
    "title": "Alte Festzeltplane",
    "version": 3
   }
  ],
  "page": 1
 },
 {
  "can_edit": true,
  "count": 1,
  "items": [],
  "page": 1
 }
]
