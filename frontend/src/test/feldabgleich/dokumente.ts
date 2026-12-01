// Erzeugt von scripts/feldabgleich.mjs aus backend/config/feldabgleich, nicht von Hand ändern.
// Echte Antworten des Servers (Demoverein, erfundene Daten). Meldet die Typprüfung
// hier einen Fehler, passen Server und Typ nicht zusammen: den Typ in
// src/api/documents.ts anpassen (oder den Server).
import type { DocItem, DocOverview } from '../../api/documents.ts'

export const papierkorb: (DocItem[])[] = [
 [
  {
   "created_at": "2026-12-01T21:07:49.846315Z",
   "created_by": "",
   "current": {
    "content_type": "application/pdf",
    "id": 480,
    "inline": true,
    "name": "Protokoll-Generalversammlung.pdf",
    "scan": "",
    "size": 1812,
    "uploaded_at": "2026-12-01T21:07:49.847726Z",
    "uploaded_by": "",
    "url": "/api/orgs/4469/documents/versions/480/"
   },
   "date": "2026-03-06",
   "deleted_at": "2026-12-01T21:08:01.426328Z",
   "deleted_by": "Vera Vorstand",
   "folder": 242,
   "folder_name": "Protokolle",
   "id": 483,
   "note": "",
   "title": "Protokoll Generalversammlung",
   "version_count": 1
  }
 ]
]

export const ueberblick: (DocOverview)[] = [
 {
  "budget_bytes": 5368709120,
  "can_manage": true,
  "folders": [
   {
    "documents": [
     {
      "created_at": "2026-12-01T21:07:49.862593Z",
      "created_by": "",
      "current": {
       "content_type": "application/pdf",
       "id": 484,
       "inline": true,
       "name": "Aufnahmeantrag.pdf",
       "scan": "",
       "size": 1786,
       "uploaded_at": "2026-12-01T21:07:49.863840Z",
       "uploaded_by": "",
       "url": "/api/orgs/4469/documents/versions/484/"
      },
      "date": "2024-01-15",
      "folder": 244,
      "id": 487,
      "note": "",
      "title": "Aufnahmeantrag",
      "version_count": 1,
      "versions": [
       {
        "content_type": "application/pdf",
        "id": 484,
        "inline": true,
        "name": "Aufnahmeantrag.pdf",
        "scan": "",
        "size": 1786,
        "uploaded_at": "2026-12-01T21:07:49.863840Z",
        "uploaded_by": "",
        "url": "/api/orgs/4469/documents/versions/484/"
       }
      ]
     }
    ],
    "id": 244,
    "name": "Aufnahme",
    "public_url": "http://testserver/api/public/documents/A9-zNKvHw6hysEZ1Wiyoq8NH/",
    "shared_up": false,
    "visibility": "public",
    "visibility_label": "öffentlich per Link"
   },
   {
    "documents": [
     {
      "created_at": "2026-12-01T21:07:49.857843Z",
      "created_by": "",
      "current": {
       "content_type": "application/pdf",
       "id": 483,
       "inline": true,
       "name": "Antreteplan-Parade.pdf",
       "scan": "",
       "size": 1786,
       "uploaded_at": "2026-12-01T21:07:49.859218Z",
       "uploaded_by": "",
       "url": "/api/orgs/4469/documents/versions/483/"
      },
      "date": "2026-07-01",
      "folder": 243,
      "id": 486,
      "note": "",
      "title": "Antreteplan Parade",
      "version_count": 1,
      "versions": [
       {
        "content_type": "application/pdf",
        "id": 483,
        "inline": true,
        "name": "Antreteplan-Parade.pdf",
        "scan": "",
        "size": 1786,
        "uploaded_at": "2026-12-01T21:07:49.859218Z",
        "uploaded_by": "",
        "url": "/api/orgs/4469/documents/versions/483/"
       }
      ]
     },
     {
      "created_at": "2026-12-01T21:07:49.854411Z",
      "created_by": "",
      "current": {
       "content_type": "application/pdf",
       "id": 482,
       "inline": true,
       "name": "Aufstellung-Festzug.pdf",
       "scan": "",
       "size": 1793,
       "uploaded_at": "2026-12-01T21:07:49.855580Z",
       "uploaded_by": "",
       "url": "/api/orgs/4469/documents/versions/482/"
      },
      "date": "2026-07-01",
      "folder": 243,
      "id": 485,
      "note": "",
      "title": "Aufstellung Festzug",
      "version_count": 1,
      "versions": [
       {
        "content_type": "application/pdf",
        "id": 482,
        "inline": true,
        "name": "Aufstellung-Festzug.pdf",
        "scan": "",
        "size": 1793,
        "uploaded_at": "2026-12-01T21:07:49.855580Z",
        "uploaded_by": "",
        "url": "/api/orgs/4469/documents/versions/482/"
       }
      ]
     }
    ],
    "id": 243,
    "name": "Festordnung",
    "public_url": null,
    "shared_up": false,
    "visibility": "members",
    "visibility_label": "alle Mitglieder"
   },
   {
    "documents": [
     {
      "created_at": "2026-12-01T21:08:01.138056Z",
      "created_by": "Vera Vorstand",
      "current": {
       "content_type": "application/pdf",
       "id": 485,
       "inline": true,
       "name": "protokoll-2026-11-11-334.pdf",
       "scan": "",
       "size": 2342,
       "uploaded_at": "2026-12-01T21:08:01.139174Z",
       "uploaded_by": "Vera Vorstand",
       "url": "/api/orgs/4469/documents/versions/485/"
      },
      "date": "2026-11-11",
      "folder": 242,
      "id": 488,
      "note": "",
      "title": "Protokoll Jahreshauptversammlung",
      "version_count": 1,
      "versions": [
       {
        "content_type": "application/pdf",
        "id": 485,
        "inline": true,
        "name": "protokoll-2026-11-11-334.pdf",
        "scan": "",
        "size": 2342,
        "uploaded_at": "2026-12-01T21:08:01.139174Z",
        "uploaded_by": "Vera Vorstand",
        "url": "/api/orgs/4469/documents/versions/485/"
       }
      ]
     },
     {
      "created_at": "2026-12-01T21:07:49.850137Z",
      "created_by": "",
      "current": {
       "content_type": "application/pdf",
       "id": 481,
       "inline": true,
       "name": "Protokoll-Sitzung-der-Korpsführer.pdf",
       "scan": "",
       "size": 1829,
       "uploaded_at": "2026-12-01T21:07:49.851472Z",
       "uploaded_by": "",
       "url": "/api/orgs/4469/documents/versions/481/"
      },
      "date": "2026-05-12",
      "folder": 242,
      "id": 484,
      "note": "",
      "title": "Protokoll Sitzung der Korpsführer",
      "version_count": 1,
      "versions": [
       {
        "content_type": "application/pdf",
        "id": 481,
        "inline": true,
        "name": "Protokoll-Sitzung-der-Korpsführer.pdf",
        "scan": "",
        "size": 1829,
        "uploaded_at": "2026-12-01T21:07:49.851472Z",
        "uploaded_by": "",
        "url": "/api/orgs/4469/documents/versions/481/"
       }
      ]
     }
    ],
    "id": 242,
    "name": "Protokolle",
    "public_url": null,
    "shared_up": false,
    "visibility": "board",
    "visibility_label": "nur Vorstand"
   }
  ],
  "from_below": [],
  "org_kind": "club",
  "share_up_label": null,
  "shared": [],
  "total_bytes": 27804,
  "trash_count": 1,
  "used_bytes": 11348,
  "visibilities": [
   {
    "label": "nur Vorstand",
    "value": "board"
   },
   {
    "label": "alle Mitglieder",
    "value": "members"
   },
   {
    "label": "öffentlich per Link",
    "value": "public"
   }
  ]
 }
]
