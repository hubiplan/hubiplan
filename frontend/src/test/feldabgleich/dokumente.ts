// Erzeugt von scripts/feldabgleich.mjs aus backend/config/feldabgleich, nicht von Hand ändern.
// Echte Antworten des Servers (Demoverein, erfundene Daten). Meldet die Typprüfung
// hier einen Fehler, passen Server und Typ nicht zusammen: den Typ in
// src/api/documents.ts anpassen (oder den Server).
import type { DocItem, DocOverview } from '../../api/documents.ts'

export const papierkorb: (DocItem[])[] = [
 [
  {
   "created_at": "2026-12-02T07:20:13.568693Z",
   "created_by": "",
   "current": {
    "content_type": "application/pdf",
    "id": 940,
    "inline": true,
    "name": "Protokoll-Generalversammlung.pdf",
    "scan": "",
    "size": 1812,
    "uploaded_at": "2026-12-02T07:20:13.570050Z",
    "uploaded_by": "",
    "url": "/api/orgs/3795/documents/versions/940/"
   },
   "date": "2026-03-06",
   "deleted_at": "2026-12-02T07:20:25.081470Z",
   "deleted_by": "Vera Vorstand",
   "folder": 488,
   "folder_name": "Protokolle",
   "id": 943,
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
      "created_at": "2026-12-02T07:20:13.581503Z",
      "created_by": "",
      "current": {
       "content_type": "application/pdf",
       "id": 944,
       "inline": true,
       "name": "Aufnahmeantrag.pdf",
       "scan": "",
       "size": 1786,
       "uploaded_at": "2026-12-02T07:20:13.582442Z",
       "uploaded_by": "",
       "url": "/api/orgs/3795/documents/versions/944/"
      },
      "date": "2024-01-15",
      "folder": 490,
      "id": 947,
      "note": "",
      "title": "Aufnahmeantrag",
      "version_count": 1,
      "versions": [
       {
        "content_type": "application/pdf",
        "id": 944,
        "inline": true,
        "name": "Aufnahmeantrag.pdf",
        "scan": "",
        "size": 1786,
        "uploaded_at": "2026-12-02T07:20:13.582442Z",
        "uploaded_by": "",
        "url": "/api/orgs/3795/documents/versions/944/"
       }
      ]
     }
    ],
    "id": 490,
    "name": "Aufnahme",
    "public_url": "http://testserver/api/public/documents/3WNJ6ehoAUfRWFa7rNGPI7mk/",
    "shared_up": false,
    "visibility": "public",
    "visibility_label": "öffentlich per Link"
   },
   {
    "documents": [
     {
      "created_at": "2026-12-02T07:20:13.578272Z",
      "created_by": "",
      "current": {
       "content_type": "application/pdf",
       "id": 943,
       "inline": true,
       "name": "Antreteplan-Parade.pdf",
       "scan": "",
       "size": 1786,
       "uploaded_at": "2026-12-02T07:20:13.579296Z",
       "uploaded_by": "",
       "url": "/api/orgs/3795/documents/versions/943/"
      },
      "date": "2026-07-01",
      "folder": 489,
      "id": 946,
      "note": "",
      "title": "Antreteplan Parade",
      "version_count": 1,
      "versions": [
       {
        "content_type": "application/pdf",
        "id": 943,
        "inline": true,
        "name": "Antreteplan-Parade.pdf",
        "scan": "",
        "size": 1786,
        "uploaded_at": "2026-12-02T07:20:13.579296Z",
        "uploaded_by": "",
        "url": "/api/orgs/3795/documents/versions/943/"
       }
      ]
     },
     {
      "created_at": "2026-12-02T07:20:13.575549Z",
      "created_by": "",
      "current": {
       "content_type": "application/pdf",
       "id": 942,
       "inline": true,
       "name": "Aufstellung-Festzug.pdf",
       "scan": "",
       "size": 1793,
       "uploaded_at": "2026-12-02T07:20:13.576571Z",
       "uploaded_by": "",
       "url": "/api/orgs/3795/documents/versions/942/"
      },
      "date": "2026-07-01",
      "folder": 489,
      "id": 945,
      "note": "",
      "title": "Aufstellung Festzug",
      "version_count": 1,
      "versions": [
       {
        "content_type": "application/pdf",
        "id": 942,
        "inline": true,
        "name": "Aufstellung-Festzug.pdf",
        "scan": "",
        "size": 1793,
        "uploaded_at": "2026-12-02T07:20:13.576571Z",
        "uploaded_by": "",
        "url": "/api/orgs/3795/documents/versions/942/"
       }
      ]
     }
    ],
    "id": 489,
    "name": "Festordnung",
    "public_url": null,
    "shared_up": false,
    "visibility": "members",
    "visibility_label": "alle Mitglieder"
   },
   {
    "documents": [
     {
      "created_at": "2026-12-02T07:20:25.004270Z",
      "created_by": "",
      "current": {
       "content_type": "application/pdf",
       "id": 946,
       "inline": true,
       "name": "Alte Kameraden.pdf",
       "scan": "",
       "size": 22,
       "uploaded_at": "2026-12-02T07:20:25.004847Z",
       "uploaded_by": "",
       "url": "/api/orgs/3795/documents/versions/946/"
      },
      "date": null,
      "folder": 491,
      "id": 949,
      "note": "",
      "title": "Alte Kameraden Tenorhorn",
      "version_count": 1,
      "versions": [
       {
        "content_type": "application/pdf",
        "id": 946,
        "inline": true,
        "name": "Alte Kameraden.pdf",
        "scan": "",
        "size": 22,
        "uploaded_at": "2026-12-02T07:20:25.004847Z",
        "uploaded_by": "",
        "url": "/api/orgs/3795/documents/versions/946/"
       }
      ]
     },
     {
      "created_at": "2026-12-02T07:20:25.011057Z",
      "created_by": "",
      "current": {
       "content_type": "application/pdf",
       "id": 947,
       "inline": true,
       "name": "Florentiner Marsch.pdf",
       "scan": "",
       "size": 22,
       "uploaded_at": "2026-12-02T07:20:25.011636Z",
       "uploaded_by": "",
       "url": "/api/orgs/3795/documents/versions/947/"
      },
      "date": null,
      "folder": 491,
      "id": 950,
      "note": "",
      "title": "Florentiner Marsch Tenorhorn",
      "version_count": 1,
      "versions": [
       {
        "content_type": "application/pdf",
        "id": 947,
        "inline": true,
        "name": "Florentiner Marsch.pdf",
        "scan": "",
        "size": 22,
        "uploaded_at": "2026-12-02T07:20:25.011636Z",
        "uploaded_by": "",
        "url": "/api/orgs/3795/documents/versions/947/"
       }
      ]
     }
    ],
    "id": 491,
    "name": "Noten",
    "public_url": null,
    "shared_up": false,
    "visibility": "members",
    "visibility_label": "alle Mitglieder"
   },
   {
    "documents": [
     {
      "created_at": "2026-12-02T07:20:23.996596Z",
      "created_by": "Vera Vorstand",
      "current": {
       "content_type": "application/pdf",
       "id": 945,
       "inline": true,
       "name": "protokoll-2026-11-12-479.pdf",
       "scan": "",
       "size": 2342,
       "uploaded_at": "2026-12-02T07:20:23.997277Z",
       "uploaded_by": "Vera Vorstand",
       "url": "/api/orgs/3795/documents/versions/945/"
      },
      "date": "2026-11-12",
      "folder": 488,
      "id": 948,
      "note": "",
      "title": "Protokoll Jahreshauptversammlung",
      "version_count": 1,
      "versions": [
       {
        "content_type": "application/pdf",
        "id": 945,
        "inline": true,
        "name": "protokoll-2026-11-12-479.pdf",
        "scan": "",
        "size": 2342,
        "uploaded_at": "2026-12-02T07:20:23.997277Z",
        "uploaded_by": "Vera Vorstand",
        "url": "/api/orgs/3795/documents/versions/945/"
       }
      ]
     },
     {
      "created_at": "2026-12-02T07:20:13.572144Z",
      "created_by": "",
      "current": {
       "content_type": "application/pdf",
       "id": 941,
       "inline": true,
       "name": "Protokoll-Sitzung-der-Korpsführer.pdf",
       "scan": "",
       "size": 1829,
       "uploaded_at": "2026-12-02T07:20:13.573220Z",
       "uploaded_by": "",
       "url": "/api/orgs/3795/documents/versions/941/"
      },
      "date": "2026-05-12",
      "folder": 488,
      "id": 944,
      "note": "",
      "title": "Protokoll Sitzung der Korpsführer",
      "version_count": 1,
      "versions": [
       {
        "content_type": "application/pdf",
        "id": 941,
        "inline": true,
        "name": "Protokoll-Sitzung-der-Korpsführer.pdf",
        "scan": "",
        "size": 1829,
        "uploaded_at": "2026-12-02T07:20:13.573220Z",
        "uploaded_by": "",
        "url": "/api/orgs/3795/documents/versions/941/"
       }
      ]
     }
    ],
    "id": 488,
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
