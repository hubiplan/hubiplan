// Erzeugt von scripts/feldabgleich.mjs aus backend/config/feldabgleich, nicht von Hand ändern.
// Echte Antworten des Servers (Demoverein, erfundene Daten). Meldet die Typprüfung
// hier einen Fehler, passen Server und Typ nicht zusammen: den Typ in
// src/api/publicRsvp.ts anpassen (oder den Server).
import type { PublicRsvp } from '../../api/publicRsvp.ts'

export const rueckmeldung: (PublicRsvp)[] = [
 {
  "attachments": [
   {
    "id": 873,
    "name": "foto.jpg",
    "size": 8228,
    "url": "/api/public/rsvp/eyJlIjo5OTQ3LCJtIjoxMDg1NjF9:1xZ85j:q8ZYQ_9nqkEnpjnglzTH60C4kUuK7UCLMSWNlo2qP90/attachments/873/"
   }
  ],
  "club": "Schützenverein Musterstadt 1823 e.V.",
  "event": {
   "address": "Musterweg 1, 12345 Musterstadt",
   "all_day": false,
   "cancel_note": "",
   "description": "Mit Kuchen und Musik.",
   "directions": "Parkplatz hinter der Halle",
   "ends_at": "2026-12-23T19:35:22.645201Z",
   "is_cancelled": false,
   "location": "Festplatz",
   "map_links": {
    "google": "https://www.google.com/maps/dir/?api=1&destination=51.20000%2C6.70000",
    "osm": "https://www.openstreetmap.org/directions?route=%3B51.20000%2C6.70000"
   },
   "starts_at": "2026-12-23T14:47:22.645193Z",
   "title": "Sommerfest",
   "when": "23.12.2026, 15:47 bis 20:35 Uhr"
  },
  "first_name": "Mia",
  "imprint_key": "vj8xfd7q",
  "owner": "Schützenverein Musterstadt 1823 e.V.",
  "rsvp": {
   "can_respond": true,
   "capacity": 80,
   "deadline": "2026-12-21T14:47:22.645208Z",
   "free": 78,
   "guests_allowed": true,
   "max_guests": 10,
   "maybe_allowed": true,
   "mine": {
    "guests": 1,
    "note": "Vegetarisch",
    "status": "yes"
   },
   "note_allowed": true,
   "note_question": "Essenswunsch?",
   "reason": ""
  }
 },
 {
  "attachments": [],
  "club": "Schützenverein Musterstadt 1823 e.V.",
  "event": {
   "address": "",
   "all_day": false,
   "cancel_note": "Regen",
   "description": "",
   "directions": "",
   "ends_at": "2027-01-02T19:35:22.736955Z",
   "is_cancelled": true,
   "location": "",
   "map_links": {},
   "starts_at": "2027-01-02T14:47:22.736943Z",
   "title": "Herbstwanderung",
   "when": "02.01.2027, 15:47 bis 20:35 Uhr"
  },
  "first_name": "Mia",
  "imprint_key": "vj8xfd7q",
  "owner": "Schützenverein Musterstadt 1823 e.V.",
  "rsvp": {
   "can_respond": false,
   "capacity": null,
   "deadline": null,
   "free": null,
   "guests_allowed": false,
   "max_guests": 10,
   "maybe_allowed": false,
   "mine": null,
   "note_allowed": true,
   "note_question": "",
   "reason": "Der Termin ist abgesagt."
  }
 }
]
