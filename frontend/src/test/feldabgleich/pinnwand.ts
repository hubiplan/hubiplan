// Erzeugt von scripts/feldabgleich.mjs aus backend/config/feldabgleich, nicht von Hand ändern.
// Echte Antworten des Servers (Demoverein, erfundene Daten). Meldet die Typprüfung
// hier einen Fehler, passen Server und Typ nicht zusammen: den Typ in
// src/api/pinboard.ts anpassen (oder den Server).
import type { NoticeList } from '../../api/pinboard.ts'

export const liste: (NoticeList)[] = [
 {
  "can_edit": true,
  "max_photos": 6,
  "max_text": 2000,
  "notices": [
   {
    "author": "Vera Vorstand",
    "can_edit": true,
    "created_at": "2026-12-01T06:25:15.981677Z",
    "department": null,
    "edited_at": null,
    "expired": false,
    "from": "Schützenverein Musterstadt 1823 e.V.",
    "id": 774,
    "photos": [],
    "pinned": true,
    "push": false,
    "pushed": false,
    "text": "Arbeitseinsatz am Schützenhaus am Samstag ab 9 Uhr: Dachrinnen, Hecke und Festplatz. Für Brötchen und Kaffee ist gesorgt. Bitte kurz zurückmelden, wer kommt.",
    "unit": "",
    "version": 1,
    "visible_until": null
   },
   {
    "author": "Vera Vorstand",
    "can_edit": true,
    "created_at": "2026-12-02T07:25:19.770911Z",
    "department": null,
    "edited_at": "2026-12-02T07:25:19.808814Z",
    "expired": false,
    "from": "Schützenverein Musterstadt 1823 e.V.",
    "id": 779,
    "photos": [
     {
      "height": 800,
      "id": 123,
      "url": "/api/orgs/4153/pinboard/779/photos/123/",
      "width": 600
     }
    ],
    "pinned": false,
    "push": false,
    "pushed": false,
    "text": "Fundsache: Schlüsselbund",
    "unit": "",
    "version": 2,
    "visible_until": "2026-12-11"
   },
   {
    "author": "Vera Vorstand",
    "can_edit": true,
    "created_at": "2026-11-29T04:25:15.981677Z",
    "department": null,
    "edited_at": null,
    "expired": false,
    "from": "Schützenverein Musterstadt 1823 e.V.",
    "id": 775,
    "photos": [],
    "pinned": false,
    "push": false,
    "pushed": false,
    "text": "Die Sammelbestellung für Vereinsjacken und Poloshirts läuft. Größen und Mengen bitte im Mitgliederbereich unter „Bestellungen“ eintragen.",
    "unit": "",
    "version": 1,
    "visible_until": null
   },
   {
    "author": "Vera Vorstand",
    "can_edit": true,
    "created_at": "2026-11-26T06:25:15.981677Z",
    "department": null,
    "edited_at": null,
    "expired": false,
    "from": "Schützenverein Musterstadt 1823 e.V.",
    "id": 776,
    "photos": [],
    "pinned": false,
    "push": false,
    "pushed": false,
    "text": "Herzlichen Glückwunsch an unsere Jugendmannschaft zum zweiten Platz beim Kreisjugendpokal!",
    "unit": "",
    "version": 1,
    "visible_until": null
   },
   {
    "author": "Vera Vorstand",
    "can_edit": true,
    "created_at": "2026-11-20T05:25:15.981677Z",
    "department": null,
    "edited_at": null,
    "expired": false,
    "from": "Schützenverein Musterstadt 1823 e.V.",
    "id": 777,
    "photos": [],
    "pinned": false,
    "push": false,
    "pushed": false,
    "text": "Der Saal im Schützenhaus ist frisch gestrichen. Danke an alle Helferinnen und Helfer vom letzten Wochenende.",
    "unit": "",
    "version": 1,
    "visible_until": null
   }
  ]
 }
]
