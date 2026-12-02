// Erzeugt von scripts/feldabgleich.mjs aus backend/config/feldabgleich, nicht von Hand ändern.
// Echte Antworten des Servers (Demoverein, erfundene Daten). Meldet die Typprüfung
// hier einen Fehler, passen Server und Typ nicht zusammen: den Typ in
// src/api/documents.ts anpassen (oder den Server).
import type { DocItem, DocOverview } from '../../api/documents.ts'

export const papierkorb: (DocItem[])[] = [
 [
  {
   "created_at": "2026-12-02T06:58:59.182644Z",
   "created_by": "",
   "current": {
    "content_type": "application/pdf",
    "id": 588,
    "inline": true,
    "name": "Protokoll-Generalversammlung.pdf",
    "scan": "",
    "size": 1812,
    "uploaded_at": "2026-12-02T06:58:59.184983Z",
    "uploaded_by": "",
    "url": "/api/orgs/2739/documents/versions/588/"
   },
   "date": "2026-03-06",
   "deleted_at": "2026-12-02T06:59:10.966649Z",
   "deleted_by": "Vera Vorstand",
   "folder": 312,
   "folder_name": "Protokolle",
   "id": 591,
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
      "created_at": "2026-12-02T06:58:59.198796Z",
      "created_by": "",
      "current": {
       "content_type": "application/pdf",
       "id": 592,
       "inline": true,
       "name": "Aufnahmeantrag.pdf",
       "scan": "",
       "size": 1786,
       "uploaded_at": "2026-12-02T06:58:59.199853Z",
       "uploaded_by": "",
       "url": "/api/orgs/2739/documents/versions/592/"
      },
      "date": "2024-01-15",
      "folder": 314,
      "id": 595,
      "note": "",
      "title": "Aufnahmeantrag",
      "version_count": 1,
      "versions": [
       {
        "content_type": "application/pdf",
        "id": 592,
        "inline": true,
        "name": "Aufnahmeantrag.pdf",
        "scan": "",
        "size": 1786,
        "uploaded_at": "2026-12-02T06:58:59.199853Z",
        "uploaded_by": "",
        "url": "/api/orgs/2739/documents/versions/592/"
       }
      ]
     }
    ],
    "id": 314,
    "name": "Aufnahme",
    "public_url": "http://testserver/api/public/documents/W6kLOENmHeK5dnqa9bcVI-QO/",
    "shared_up": false,
    "visibility": "public",
    "visibility_label": "öffentlich per Link"
   },
   {
    "documents": [
     {
      "created_at": "2026-12-02T06:58:59.195498Z",
      "created_by": "",
      "current": {
       "content_type": "application/pdf",
       "id": 591,
       "inline": true,
       "name": "Antreteplan-Parade.pdf",
       "scan": "",
       "size": 1786,
       "uploaded_at": "2026-12-02T06:58:59.196398Z",
       "uploaded_by": "",
       "url": "/api/orgs/2739/documents/versions/591/"
      },
      "date": "2026-07-01",
      "folder": 313,
      "id": 594,
      "note": "",
      "title": "Antreteplan Parade",
      "version_count": 1,
      "versions": [
       {
        "content_type": "application/pdf",
        "id": 591,
        "inline": true,
        "name": "Antreteplan-Parade.pdf",
        "scan": "",
        "size": 1786,
        "uploaded_at": "2026-12-02T06:58:59.196398Z",
        "uploaded_by": "",
        "url": "/api/orgs/2739/documents/versions/591/"
       }
      ]
     },
     {
      "created_at": "2026-12-02T06:58:59.192955Z",
      "created_by": "",
      "current": {
       "content_type": "application/pdf",
       "id": 590,
       "inline": true,
       "name": "Aufstellung-Festzug.pdf",
       "scan": "",
       "size": 1793,
       "uploaded_at": "2026-12-02T06:58:59.193886Z",
       "uploaded_by": "",
       "url": "/api/orgs/2739/documents/versions/590/"
      },
      "date": "2026-07-01",
      "folder": 313,
      "id": 593,
      "note": "",
      "title": "Aufstellung Festzug",
      "version_count": 1,
      "versions": [
       {
        "content_type": "application/pdf",
        "id": 590,
        "inline": true,
        "name": "Aufstellung-Festzug.pdf",
        "scan": "",
        "size": 1793,
        "uploaded_at": "2026-12-02T06:58:59.193886Z",
        "uploaded_by": "",
        "url": "/api/orgs/2739/documents/versions/590/"
       }
      ]
     }
    ],
    "id": 313,
    "name": "Festordnung",
    "public_url": null,
    "shared_up": false,
    "visibility": "members",
    "visibility_label": "alle Mitglieder"
   },
   {
    "documents": [
     {
      "created_at": "2026-12-02T06:59:10.894402Z",
      "created_by": "",
      "current": {
       "content_type": "application/pdf",
       "id": 594,
       "inline": true,
       "name": "Alte Kameraden.pdf",
       "scan": "",
       "size": 22,
       "uploaded_at": "2026-12-02T06:59:10.894968Z",
       "uploaded_by": "",
       "url": "/api/orgs/2739/documents/versions/594/"
      },
      "date": null,
      "folder": 315,
      "id": 597,
      "note": "",
      "title": "Alte Kameraden Tenorhorn",
      "version_count": 1,
      "versions": [
       {
        "content_type": "application/pdf",
        "id": 594,
        "inline": true,
        "name": "Alte Kameraden.pdf",
        "scan": "",
        "size": 22,
        "uploaded_at": "2026-12-02T06:59:10.894968Z",
        "uploaded_by": "",
        "url": "/api/orgs/2739/documents/versions/594/"
       }
      ]
     },
     {
      "created_at": "2026-12-02T06:59:10.901301Z",
      "created_by": "",
      "current": {
       "content_type": "application/pdf",
       "id": 595,
       "inline": true,
       "name": "Florentiner Marsch.pdf",
       "scan": "",
       "size": 22,
       "uploaded_at": "2026-12-02T06:59:10.901780Z",
       "uploaded_by": "",
       "url": "/api/orgs/2739/documents/versions/595/"
      },
      "date": null,
      "folder": 315,
      "id": 598,
      "note": "",
      "title": "Florentiner Marsch Tenorhorn",
      "version_count": 1,
      "versions": [
       {
        "content_type": "application/pdf",
        "id": 595,
        "inline": true,
        "name": "Florentiner Marsch.pdf",
        "scan": "",
        "size": 22,
        "uploaded_at": "2026-12-02T06:59:10.901780Z",
        "uploaded_by": "",
        "url": "/api/orgs/2739/documents/versions/595/"
       }
      ]
     }
    ],
    "id": 315,
    "name": "Noten",
    "public_url": null,
    "shared_up": false,
    "visibility": "members",
    "visibility_label": "alle Mitglieder"
   },
   {
    "documents": [
     {
      "created_at": "2026-12-02T06:59:10.289566Z",
      "created_by": "Vera Vorstand",
      "current": {
       "content_type": "application/pdf",
       "id": 593,
       "inline": true,
       "name": "protokoll-2026-11-12-303.pdf",
       "scan": "",
       "size": 2342,
       "uploaded_at": "2026-12-02T06:59:10.290160Z",
       "uploaded_by": "Vera Vorstand",
       "url": "/api/orgs/2739/documents/versions/593/"
      },
      "date": "2026-11-12",
      "folder": 312,
      "id": 596,
      "note": "",
      "title": "Protokoll Jahreshauptversammlung",
      "version_count": 1,
      "versions": [
       {
        "content_type": "application/pdf",
        "id": 593,
        "inline": true,
        "name": "protokoll-2026-11-12-303.pdf",
        "scan": "",
        "size": 2342,
        "uploaded_at": "2026-12-02T06:59:10.290160Z",
        "uploaded_by": "Vera Vorstand",
        "url": "/api/orgs/2739/documents/versions/593/"
       }
      ]
     },
     {
      "created_at": "2026-12-02T06:58:59.189096Z",
      "created_by": "",
      "current": {
       "content_type": "application/pdf",
       "id": 589,
       "inline": true,
       "name": "Protokoll-Sitzung-der-Korpsführer.pdf",
       "scan": "",
       "size": 1829,
       "uploaded_at": "2026-12-02T06:58:59.190371Z",
       "uploaded_by": "",
       "url": "/api/orgs/2739/documents/versions/589/"
      },
      "date": "2026-05-12",
      "folder": 312,
      "id": 592,
      "note": "",
      "title": "Protokoll Sitzung der Korpsführer",
      "version_count": 1,
      "versions": [
       {
        "content_type": "application/pdf",
        "id": 589,
        "inline": true,
        "name": "Protokoll-Sitzung-der-Korpsführer.pdf",
        "scan": "",
        "size": 1829,
        "uploaded_at": "2026-12-02T06:58:59.190371Z",
        "uploaded_by": "",
        "url": "/api/orgs/2739/documents/versions/589/"
       }
      ]
     }
    ],
    "id": 312,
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
  "total_bytes": 27848,
  "trash_count": 1,
  "used_bytes": 11392,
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
