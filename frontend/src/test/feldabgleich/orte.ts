// Erzeugt von scripts/feldabgleich.mjs aus backend/config/feldabgleich, nicht von Hand ändern.
// Echte Antworten des Servers (Demoverein, erfundene Daten). Meldet die Typprüfung
// hier einen Fehler, passen Server und Typ nicht zusammen: den Typ in
// src/api/places.ts anpassen (oder den Server).
import type { PlaceList, PlaceSuggestion } from '../../api/places.ts'

export const liste: (PlaceList)[] = [
 {
  "can_edit": true,
  "can_manage": true,
  "places": [
   {
    "address": "",
    "can_edit": true,
    "directions": "",
    "facilities": [],
    "full_name": "Alte Turnhalle",
    "id": 12,
    "is_active": false,
    "latitude": null,
    "longitude": null,
    "name": "Alte Turnhalle",
    "own": true,
    "owner": null,
    "parent": null,
    "pick": {
     "address": "",
     "directions": "",
     "latitude": null,
     "longitude": null,
     "name": "Alte Turnhalle"
    },
    "version": 2
   },
   {
    "address": "Am Markt 3, 12345 Musterstadt",
    "can_edit": true,
    "directions": "Parkplätze hinter dem Haus",
    "facilities": [],
    "full_name": "Bürgerhaus",
    "id": 10,
    "is_active": true,
    "latitude": 51.2,
    "longitude": 6.7,
    "name": "Bürgerhaus",
    "own": true,
    "owner": null,
    "parent": null,
    "pick": {
     "address": "Am Markt 3, 12345 Musterstadt",
     "directions": "Parkplätze hinter dem Haus",
     "latitude": 51.2,
     "longitude": 6.7,
     "name": "Bürgerhaus"
    },
    "version": 1
   },
   {
    "address": "",
    "can_edit": true,
    "directions": "",
    "facilities": [],
    "full_name": "Bürgerhaus, Schießstand",
    "id": 11,
    "is_active": true,
    "latitude": null,
    "longitude": null,
    "name": "Schießstand",
    "own": true,
    "owner": null,
    "parent": 10,
    "pick": {
     "address": "Am Markt 3, 12345 Musterstadt",
     "directions": "Parkplätze hinter dem Haus",
     "latitude": 51.2,
     "longitude": 6.7,
     "name": "Bürgerhaus, Schießstand"
    },
    "version": 1
   },
   {
    "address": "Am Schützenplatz 3, 12345 Musterstadt",
    "can_edit": true,
    "directions": "",
    "facilities": [
     {
      "id": 25,
      "title": "Schützenhaus"
     }
    ],
    "full_name": "Schützenhaus",
    "id": 7,
    "is_active": true,
    "latitude": null,
    "longitude": null,
    "name": "Schützenhaus",
    "own": true,
    "owner": null,
    "parent": null,
    "pick": {
     "address": "Am Schützenplatz 3, 12345 Musterstadt",
     "directions": "",
     "latitude": null,
     "longitude": null,
     "name": "Schützenhaus"
    },
    "version": 1
   },
   {
    "address": "",
    "can_edit": true,
    "directions": "",
    "facilities": [
     {
      "id": 27,
      "title": "Luftgewehrstand"
     }
    ],
    "full_name": "Schützenhaus, Luftgewehrstand",
    "id": 9,
    "is_active": true,
    "latitude": null,
    "longitude": null,
    "name": "Luftgewehrstand",
    "own": true,
    "owner": null,
    "parent": 7,
    "pick": {
     "address": "Am Schützenplatz 3, 12345 Musterstadt",
     "directions": "",
     "latitude": null,
     "longitude": null,
     "name": "Schützenhaus, Luftgewehrstand"
    },
    "version": 1
   },
   {
    "address": "",
    "can_edit": true,
    "directions": "",
    "facilities": [
     {
      "id": 26,
      "title": "Saal"
     }
    ],
    "full_name": "Schützenhaus, Saal",
    "id": 8,
    "is_active": true,
    "latitude": null,
    "longitude": null,
    "name": "Saal",
    "own": true,
    "owner": null,
    "parent": 7,
    "pick": {
     "address": "Am Schützenplatz 3, 12345 Musterstadt",
     "directions": "",
     "latitude": null,
     "longitude": null,
     "name": "Schützenhaus, Saal"
    },
    "version": 1
   }
  ]
 }
]

export const vorschlaege: (PlaceSuggestion[])[] = [
 [
  {
   "address": "",
   "count": 4,
   "name": "Schießstand am Schützenhaus"
  }
 ]
]
