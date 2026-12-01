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
    "full_name": "Alte Turnhalle",
    "id": 10,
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
    "address": "Am Schützenplatz 3, 12345 Musterstadt",
    "can_edit": true,
    "directions": "Parkplätze hinter dem Haus",
    "full_name": "Schützenhaus",
    "id": 8,
    "is_active": true,
    "latitude": 51.2,
    "longitude": 6.7,
    "name": "Schützenhaus",
    "own": true,
    "owner": null,
    "parent": null,
    "pick": {
     "address": "Am Schützenplatz 3, 12345 Musterstadt",
     "directions": "Parkplätze hinter dem Haus",
     "latitude": 51.2,
     "longitude": 6.7,
     "name": "Schützenhaus"
    },
    "version": 1
   },
   {
    "address": "",
    "can_edit": true,
    "directions": "",
    "full_name": "Schützenhaus, Schießstand",
    "id": 9,
    "is_active": true,
    "latitude": null,
    "longitude": null,
    "name": "Schießstand",
    "own": true,
    "owner": null,
    "parent": 8,
    "pick": {
     "address": "Am Schützenplatz 3, 12345 Musterstadt",
     "directions": "Parkplätze hinter dem Haus",
     "latitude": 51.2,
     "longitude": 6.7,
     "name": "Schützenhaus, Schießstand"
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
