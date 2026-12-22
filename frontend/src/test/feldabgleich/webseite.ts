// Erzeugt von scripts/feldabgleich.mjs aus backend/config/feldabgleich, nicht von Hand ändern.
// Echte Antworten des Servers (Demoverein, erfundene Daten). Meldet die Typprüfung
// hier einen Fehler, passen Server und Typ nicht zusammen: den Typ in
// src/api/website.ts anpassen (oder den Server).
import type { ChronicleState, ConsentList, DesignPackage, GalleryAlbum, GalleryListing, HeldMessage, NewsList, SocialDraftList, SocialFeedList, SocialPost, WebsiteData, WebsiteDocument, WebsiteImage, WebsiteImageDetail, WebsiteText, WebsiteTextList } from '../../api/website.ts'

export const alben: (GalleryListing)[] = [
 {
  "album_orders": [
   {
    "label": "eigene Reihenfolge",
    "value": "manual"
   },
   {
    "label": "Datum, neueste zuerst",
    "value": "date_desc"
   },
   {
    "label": "Datum, älteste zuerst",
    "value": "date"
   },
   {
    "label": "Titel A–Z",
    "value": "title"
   },
   {
    "label": "Titel Z–A",
    "value": "title_desc"
   }
  ],
  "albums": [
   {
    "children_order": "date_desc",
    "cover": 80,
    "cover_url": "/api/orgs/5893/website/images/80/file/?v=0&size=small",
    "date": "2026-12-22",
    "description": "",
    "id": 22,
    "image_count": 2,
    "image_order": "taken",
    "parent": null,
    "position": 1,
    "published": false,
    "show_captions": true,
    "slug": "schuetzenfest",
    "title": "Schützenfest",
    "updated_at": "2026-12-22T13:08:23.163545Z",
    "version": 2
   },
   {
    "children_order": "date_desc",
    "cover": null,
    "cover_url": null,
    "date": null,
    "description": "",
    "id": 23,
    "image_count": 0,
    "image_order": "taken",
    "parent": 22,
    "position": 1,
    "published": false,
    "show_captions": true,
    "slug": "umzug",
    "title": "Umzug",
    "updated_at": "2026-12-22T13:08:23.206134Z",
    "version": 1
   }
  ],
  "block_on": false,
  "gallery_order": "date_desc",
  "image_orders": [
   {
    "label": "eigene Reihenfolge",
    "value": "manual"
   },
   {
    "label": "Aufnahmedatum, älteste zuerst",
    "value": "taken"
   },
   {
    "label": "Aufnahmedatum, neueste zuerst",
    "value": "taken_desc"
   },
   {
    "label": "Dateiname A–Z",
    "value": "name"
   },
   {
    "label": "Dateiname Z–A",
    "value": "name_desc"
   },
   {
    "label": "Hochladedatum, älteste zuerst",
    "value": "uploaded"
   },
   {
    "label": "Hochladedatum, neueste zuerst",
    "value": "uploaded_desc"
   },
   {
    "label": "Bildunterschrift A–Z",
    "value": "caption"
   },
   {
    "label": "Bildunterschrift Z–A",
    "value": "caption_desc"
   }
  ]
 }
]

export const album: (GalleryAlbum)[] = [
 {
  "children_order": "date_desc",
  "cover": 80,
  "date": "2026-12-22",
  "description": "",
  "id": 22,
  "image_count": 2,
  "image_order": "taken",
  "images": [
   {
    "alt_text": "",
    "caption": "Schützenfest 1",
    "credit": "",
    "crop": {},
    "decorative": false,
    "department": null,
    "department_name": null,
    "file_name": "foto.jpg",
    "height": 800,
    "id": 80,
    "key": "W2Dr7Rr5z0GbOzR-",
    "markdown": "![Schützenfest 1](bild:W2Dr7Rr5z0GbOzR-)",
    "original_url": "/api/orgs/5893/website/images/80/file/?v=0&size=original",
    "small_url": "/api/orgs/5893/website/images/80/file/?v=0&size=small",
    "taken_at": null,
    "updated_at": "2026-12-22T13:08:22.733132Z",
    "uploaded_at": "2026-12-22T13:08:22.733122Z",
    "url": "/api/orgs/5893/website/images/80/file/?v=0",
    "version": 0,
    "width": 600
   },
   {
    "alt_text": "",
    "caption": "Schützenfest 2",
    "credit": "",
    "crop": {},
    "decorative": false,
    "department": null,
    "department_name": null,
    "file_name": "foto.jpg",
    "height": 800,
    "id": 81,
    "key": "1b8TZWYoftNTWY72",
    "markdown": "![Schützenfest 2](bild:1b8TZWYoftNTWY72)",
    "original_url": "/api/orgs/5893/website/images/81/file/?v=0&size=original",
    "small_url": "/api/orgs/5893/website/images/81/file/?v=0&size=small",
    "taken_at": null,
    "updated_at": "2026-12-22T13:08:22.786900Z",
    "uploaded_at": "2026-12-22T13:08:22.786889Z",
    "url": "/api/orgs/5893/website/images/81/file/?v=0",
    "version": 0,
    "width": 600
   }
  ],
  "parent": null,
  "position": 1,
  "published": false,
  "show_captions": true,
  "slug": "schuetzenfest",
  "title": "Schützenfest",
  "updated_at": "2026-12-22T13:08:23.163545Z",
  "version": 2
 },
 {
  "children_order": "date_desc",
  "cover": null,
  "date": null,
  "description": "",
  "id": 23,
  "image_count": 0,
  "image_order": "taken",
  "images": [],
  "parent": 22,
  "position": 1,
  "published": false,
  "show_captions": true,
  "slug": "umzug",
  "title": "Umzug",
  "updated_at": "2026-12-22T13:08:23.206134Z",
  "version": 1
 }
]

export const bild: (WebsiteImageDetail)[] = [
 {
  "alt_text": "",
  "caption": "Schützenfest 2",
  "credit": "",
  "crop": {},
  "decorative": false,
  "department": null,
  "department_name": null,
  "file_name": "foto.jpg",
  "height": 800,
  "id": 81,
  "key": "1b8TZWYoftNTWY72",
  "markdown": "![Schützenfest 2](bild:1b8TZWYoftNTWY72)",
  "original_url": "/api/orgs/5893/website/images/81/file/?v=0&size=original",
  "small_url": "/api/orgs/5893/website/images/81/file/?v=0&size=small",
  "taken_at": null,
  "updated_at": "2026-12-22T13:08:22.786900Z",
  "uploaded_at": "2026-12-22T13:08:22.786889Z",
  "url": "/api/orgs/5893/website/images/81/file/?v=0",
  "usage": [
   {
    "album": 22,
    "label": "Galerie: Schützenfest",
    "places": [
     "Bild im Album"
    ],
    "text": null
   },
   {
    "header": true,
    "label": "Gestaltung",
    "places": [
     "Kopfbild für schmale Bildschirme"
    ],
    "text": null
   }
  ],
  "used": true,
  "version": 0,
  "width": 600
 }
]

export const bilder: (WebsiteImage[])[] = [
 [
  {
   "alt_text": "",
   "caption": "Schützenfest 2",
   "credit": "",
   "crop": {},
   "decorative": false,
   "department": null,
   "department_name": null,
   "file_name": "foto.jpg",
   "height": 800,
   "id": 81,
   "key": "1b8TZWYoftNTWY72",
   "markdown": "![Schützenfest 2](bild:1b8TZWYoftNTWY72)",
   "original_url": "/api/orgs/5893/website/images/81/file/?v=0&size=original",
   "small_url": "/api/orgs/5893/website/images/81/file/?v=0&size=small",
   "taken_at": null,
   "updated_at": "2026-12-22T13:08:22.786900Z",
   "uploaded_at": "2026-12-22T13:08:22.786889Z",
   "url": "/api/orgs/5893/website/images/81/file/?v=0",
   "used": true,
   "version": 0,
   "width": 600
  },
  {
   "alt_text": "",
   "caption": "Schützenfest 1",
   "credit": "",
   "crop": {},
   "decorative": false,
   "department": null,
   "department_name": null,
   "file_name": "foto.jpg",
   "height": 800,
   "id": 80,
   "key": "W2Dr7Rr5z0GbOzR-",
   "markdown": "![Schützenfest 1](bild:W2Dr7Rr5z0GbOzR-)",
   "original_url": "/api/orgs/5893/website/images/80/file/?v=0&size=original",
   "small_url": "/api/orgs/5893/website/images/80/file/?v=0&size=small",
   "taken_at": null,
   "updated_at": "2026-12-22T13:08:22.733132Z",
   "uploaded_at": "2026-12-22T13:08:22.733122Z",
   "url": "/api/orgs/5893/website/images/80/file/?v=0",
   "used": true,
   "version": 0,
   "width": 600
  }
 ]
]

export const chronik: (ChronicleState)[] = [
 {
  "can_edit": true,
  "text": {
   "area_label": null,
   "body": "",
   "department": null,
   "department_name": null,
   "event": null,
   "gallery": [],
   "gallery_interval": 7,
   "gallery_random": false,
   "has_changes": true,
   "has_timeline": true,
   "hide_after_event": false,
   "id": 99,
   "image": null,
   "image_data": null,
   "is_published": false,
   "kind": "page",
   "kind_label": "Textseite",
   "menu_position": 3,
   "published_at": null,
   "published_body": "",
   "published_title": "",
   "revisions": [],
   "sections": [
    {
     "bg": "none",
     "column": "main",
     "key": "body",
     "on": true,
     "width": "content"
    }
   ],
   "show_captions": false,
   "show_in_menu": true,
   "slug": "geschichte",
   "timeline": [],
   "timeline_newest_first": false,
   "title": "Chronik",
   "updated_at": "2026-12-22T13:08:23.972408Z",
   "version": 1
  },
  "website": true
 }
]

export const designpakete: (DesignPackage[])[] = [
 []
]

export const dokumente: (WebsiteDocument[])[] = [
 []
]

export const einwilligungen: (ConsentList)[] = [
 {
  "categories": [
   {
    "active": true,
    "category": "name",
    "history": [
     {
      "ended_at": null,
      "ended_source": "",
      "since": "2026-12-22",
      "source": "Vorstand"
     }
    ],
    "kind": "objection",
    "label": "Name mit Funktion",
    "published": false,
    "since": "2026-12-22",
    "source": "board"
   },
   {
    "active": true,
    "category": "photo",
    "history": [
     {
      "ended_at": null,
      "ended_source": "",
      "since": "2026-12-22",
      "source": "Vorstand"
     },
     {
      "ended_at": "2026-12-22",
      "ended_source": "Vorstand",
      "since": "2026-11-22",
      "source": "Papierformular"
     }
    ],
    "kind": "consent",
    "label": "Foto",
    "published": true,
    "since": "2026-12-22",
    "source": "board"
   },
   {
    "active": false,
    "category": "email",
    "history": [],
    "kind": "consent",
    "label": "E-Mail-Adresse",
    "published": false,
    "since": null,
    "source": ""
   },
   {
    "active": false,
    "category": "phone",
    "history": [],
    "kind": "consent",
    "label": "Telefonnummer",
    "published": false,
    "since": null,
    "source": ""
   },
   {
    "active": false,
    "category": "address",
    "history": [],
    "kind": "consent",
    "label": "Anschrift",
    "published": false,
    "since": null,
    "source": ""
   },
   {
    "active": false,
    "category": "honors",
    "history": [],
    "kind": "objection",
    "label": "Würden und Chronik",
    "published": true,
    "since": null,
    "source": ""
   },
   {
    "active": false,
    "category": "jubilees",
    "history": [],
    "kind": "consent",
    "label": "Jubiläen",
    "published": false,
    "since": null,
    "source": ""
   },
   {
    "active": false,
    "category": "results",
    "history": [],
    "kind": "objection",
    "label": "Wettbewerbsergebnisse",
    "published": true,
    "since": null,
    "source": ""
   },
   {
    "active": false,
    "category": "minor_res",
    "history": [],
    "kind": "consent",
    "label": "Wettbewerbsergebnisse unter 18",
    "published": false,
    "since": null,
    "source": ""
   },
   {
    "active": false,
    "category": "list",
    "history": [],
    "kind": "consent",
    "label": "Mitgliederliste",
    "published": false,
    "since": null,
    "source": ""
   },
   {
    "active": false,
    "category": "memorial",
    "history": [],
    "kind": "consent",
    "label": "In Gedenken",
    "published": false,
    "since": null,
    "source": ""
   }
  ]
 }
]

export const neuigkeiten: (NewsList)[] = [
 {
  "posts": [
   {
    "body": "Ein schöner Tag.",
    "date": "2026-12-22",
    "department": null,
    "department_name": null,
    "has_changes": false,
    "id": 7,
    "images": [
     80
    ],
    "is_published": true,
    "published_at": "2026-12-22T13:08:23.270315Z",
    "slug": "sommerfest",
    "title": "Sommerfest",
    "updated_at": "2026-12-22T13:08:23.270458Z",
    "version": 2,
    "videos": []
   }
  ],
  "units": [
   {
    "id": 5906,
    "name": "Artilleriekorps"
   },
   {
    "id": 5907,
    "name": "Batterie Donnerhall"
   },
   {
    "id": 5908,
    "name": "Batterie Pulverdampf"
   },
   {
    "id": 5894,
    "name": "Grenadierkorps"
   },
   {
    "id": 5895,
    "name": "Grenadierzug Eichenlaub"
   },
   {
    "id": 5897,
    "name": "Grenadierzug Frohsinn"
   },
   {
    "id": 5896,
    "name": "Grenadierzug Treue Kameraden"
   },
   {
    "id": 5916,
    "name": "Jugendgruppe"
   },
   {
    "id": 5898,
    "name": "Jägerkorps"
   },
   {
    "id": 5902,
    "name": "Jägerzug Edelweiß"
   },
   {
    "id": 5899,
    "name": "Jägerzug Grünröcke"
   },
   {
    "id": 5901,
    "name": "Jägerzug Hörnerklang"
   },
   {
    "id": 5900,
    "name": "Jägerzug Waldeslust"
   },
   {
    "id": 5909,
    "name": "Reiterkorps"
   },
   {
    "id": 5911,
    "name": "Reiterzug Hufeisen"
   },
   {
    "id": 5910,
    "name": "Reiterzug Steigbügel"
   },
   {
    "id": 5912,
    "name": "Scheibenschützen"
   },
   {
    "id": 5903,
    "name": "Schützenlust"
   },
   {
    "id": 5915,
    "name": "Tambourkorps Musterstadt"
   },
   {
    "id": 5904,
    "name": "Zug Fröhliche Runde"
   },
   {
    "id": 5905,
    "name": "Zug Gut Schuss"
   },
   {
    "id": 5913,
    "name": "Zug Ins Schwarze"
   },
   {
    "id": 5914,
    "name": "Zug Zehner"
   }
  ]
 }
]

export const social_beitraege: (SocialPost[])[] = [
 [
  {
   "comment_count": null,
   "comments": [],
   "feed": 53,
   "id": 134,
   "images": [
    {
     "alt_text": "Erfundenes Beispielbild",
     "height": 900,
     "id": 134,
     "is_video": false,
     "small_url": "/api/orgs/5893/website/social/images/134/file/?size=small",
     "url": "/api/orgs/5893/website/social/images/134/file/",
     "width": 1200
    },
    {
     "alt_text": "Erfundenes Beispielbild",
     "height": 900,
     "id": 135,
     "is_video": false,
     "small_url": "/api/orgs/5893/website/social/images/135/file/?size=small",
     "url": "/api/orgs/5893/website/social/images/135/file/",
     "width": 1200
    }
   ],
   "like_count": null,
   "media_type": "album",
   "permalink": "",
   "published_at": "2026-12-21T13:08:04.546630Z",
   "state": "visible",
   "state_label": "sichtbar",
   "text": "Was für ein Schützenfest! Danke an alle, die dabei waren."
  },
  {
   "comment_count": null,
   "comments": [],
   "feed": 53,
   "id": 135,
   "images": [
    {
     "alt_text": "Erfundenes Beispielbild",
     "height": 900,
     "id": 136,
     "is_video": false,
     "small_url": "/api/orgs/5893/website/social/images/136/file/?size=small",
     "url": "/api/orgs/5893/website/social/images/136/file/",
     "width": 1200
    }
   ],
   "like_count": null,
   "media_type": "image",
   "permalink": "",
   "published_at": "2026-12-18T13:08:04.546630Z",
   "state": "visible",
   "state_label": "sichtbar",
   "text": "Probe für den großen Umzug am Sonntag."
  },
  {
   "comment_count": null,
   "comments": [],
   "feed": 53,
   "id": 136,
   "images": [
    {
     "alt_text": "Erfundenes Beispielbild",
     "height": 900,
     "id": 137,
     "is_video": false,
     "small_url": "/api/orgs/5893/website/social/images/137/file/?size=small",
     "url": "/api/orgs/5893/website/social/images/137/file/",
     "width": 1200
    }
   ],
   "like_count": null,
   "media_type": "image",
   "permalink": "",
   "published_at": "2026-12-15T13:08:04.546630Z",
   "state": "visible",
   "state_label": "sichtbar",
   "text": "Unser neues Zelt steht."
  },
  {
   "comment_count": null,
   "comments": [],
   "feed": 54,
   "id": 137,
   "images": [],
   "like_count": null,
   "media_type": "text",
   "permalink": "",
   "published_at": "2026-12-12T13:08:04.546630Z",
   "state": "visible",
   "state_label": "sichtbar",
   "text": "Einladung zur Jahreshauptversammlung im Vereinsheim."
  },
  {
   "comment_count": null,
   "comments": [],
   "feed": 54,
   "id": 138,
   "images": [
    {
     "alt_text": "Erfundenes Beispielbild",
     "height": 900,
     "id": 138,
     "is_video": false,
     "small_url": "/api/orgs/5893/website/social/images/138/file/?size=small",
     "url": "/api/orgs/5893/website/social/images/138/file/",
     "width": 1200
    }
   ],
   "like_count": null,
   "media_type": "image",
   "permalink": "",
   "published_at": "2026-12-09T13:08:04.546630Z",
   "state": "visible",
   "state_label": "sichtbar",
   "text": "Frühschoppen mit Musik – schön war's."
  }
 ]
]

export const social_entwuerfe: (SocialDraftList)[] = [
 {
  "can_manage": true,
  "drafts": []
 }
]

export const social_kanaele: (SocialFeedList)[] = [
 {
  "can_manage": true,
  "feeds": [
   {
    "account_name": "Verein Demo",
    "app_id": "",
    "comments": "off",
    "comments_need_connect": false,
    "config_id": "",
    "connected_at": null,
    "department": null,
    "department_name": null,
    "has_secret": false,
    "id": 54,
    "is_active": false,
    "kind": "facebook",
    "kind_label": "Facebook-Seite",
    "last_error": "",
    "last_sync_at": null,
    "max_posts": 24,
    "mode": "auto",
    "pages": [],
    "pending_count": 0,
    "post_count": 2,
    "redirect_uri": "http://localhost:5173/api/website/social/callback/",
    "show_counts": false,
    "show_link": true,
    "status": "ok",
    "status_label": "verbunden",
    "strip_hashtags": true,
    "token_expires_at": null,
    "unit_redirect_uri": null,
    "via_facebook": true
   },
   {
    "account_name": "verein_demo",
    "app_id": "",
    "comments": "off",
    "comments_need_connect": false,
    "config_id": "",
    "connected_at": null,
    "department": null,
    "department_name": null,
    "has_secret": false,
    "id": 53,
    "is_active": false,
    "kind": "instagram",
    "kind_label": "Instagram",
    "last_error": "",
    "last_sync_at": null,
    "max_posts": 24,
    "mode": "auto",
    "pages": [],
    "pending_count": 0,
    "post_count": 3,
    "redirect_uri": "http://localhost:5173/api/website/social/callback/",
    "show_counts": false,
    "show_link": true,
    "status": "ok",
    "status_label": "verbunden",
    "strip_hashtags": true,
    "token_expires_at": null,
    "unit_redirect_uri": null,
    "via_facebook": true
   }
  ],
  "redirect_uri": "http://localhost:5173/api/website/social/callback/",
  "units": [
   {
    "id": 5894,
    "name": "Grenadierkorps"
   },
   {
    "id": 5895,
    "name": "Grenadierzug Eichenlaub"
   },
   {
    "id": 5896,
    "name": "Grenadierzug Treue Kameraden"
   },
   {
    "id": 5897,
    "name": "Grenadierzug Frohsinn"
   },
   {
    "id": 5898,
    "name": "Jägerkorps"
   },
   {
    "id": 5899,
    "name": "Jägerzug Grünröcke"
   },
   {
    "id": 5900,
    "name": "Jägerzug Waldeslust"
   },
   {
    "id": 5901,
    "name": "Jägerzug Hörnerklang"
   },
   {
    "id": 5902,
    "name": "Jägerzug Edelweiß"
   },
   {
    "id": 5903,
    "name": "Schützenlust"
   },
   {
    "id": 5904,
    "name": "Zug Fröhliche Runde"
   },
   {
    "id": 5905,
    "name": "Zug Gut Schuss"
   },
   {
    "id": 5906,
    "name": "Artilleriekorps"
   },
   {
    "id": 5907,
    "name": "Batterie Donnerhall"
   },
   {
    "id": 5908,
    "name": "Batterie Pulverdampf"
   },
   {
    "id": 5909,
    "name": "Reiterkorps"
   },
   {
    "id": 5910,
    "name": "Reiterzug Steigbügel"
   },
   {
    "id": 5911,
    "name": "Reiterzug Hufeisen"
   },
   {
    "id": 5912,
    "name": "Scheibenschützen"
   },
   {
    "id": 5913,
    "name": "Zug Ins Schwarze"
   },
   {
    "id": 5914,
    "name": "Zug Zehner"
   },
   {
    "id": 5915,
    "name": "Tambourkorps Musterstadt"
   },
   {
    "id": 5916,
    "name": "Jugendgruppe"
   }
  ]
 }
]

export const text: (WebsiteText)[] = [
 {
  "area_label": null,
  "body": "Herzlich willkommen beim Schützenverein Musterstadt! Sieben Korps mit ihren Zügen tragen unser Schützenfest, vom Grenadierkorps bis zum Tambourkorps.\n\nHier findet ihr Termine, Vorstand, Korps und Züge, unsere Majestäten und die Ergebnisse des Korpspokals. *Alle Angaben auf dieser Testseite sind erfunden.*",
  "department": null,
  "department_name": null,
  "event": null,
  "gallery": [],
  "gallery_interval": 7,
  "gallery_random": false,
  "has_changes": false,
  "has_timeline": false,
  "hide_after_event": false,
  "id": 96,
  "image": null,
  "image_data": null,
  "is_published": true,
  "kind": "greeting",
  "kind_label": "Begrüßung (Startseite)",
  "menu_position": 0,
  "published_at": "2026-12-22T13:08:04.538787Z",
  "published_body": "Herzlich willkommen beim Schützenverein Musterstadt! Sieben Korps mit ihren Zügen tragen unser Schützenfest, vom Grenadierkorps bis zum Tambourkorps.\n\nHier findet ihr Termine, Vorstand, Korps und Züge, unsere Majestäten und die Ergebnisse des Korpspokals. *Alle Angaben auf dieser Testseite sind erfunden.*",
  "published_title": "Willkommen",
  "revisions": [],
  "sections": [
   {
    "bg": "none",
    "column": "main",
    "key": "body",
    "on": true,
    "width": "content"
   }
  ],
  "show_captions": false,
  "show_in_menu": true,
  "slug": "",
  "timeline": [],
  "timeline_newest_first": false,
  "title": "Willkommen",
  "updated_at": "2026-12-22T13:08:04.540232Z",
  "version": 1
 },
 {
  "area_label": null,
  "body": "## Aus der Geschichte\n\nDer Verein wurde 1823 gegründet. Nach und nach entstanden die heutigen Korps.\n\nDiese Chronik ist ein **erfundener Beispieltext** für den Testserver.",
  "department": null,
  "department_name": null,
  "event": null,
  "gallery": [],
  "gallery_interval": 7,
  "gallery_random": false,
  "has_changes": false,
  "has_timeline": false,
  "hide_after_event": false,
  "id": 97,
  "image": null,
  "image_data": null,
  "is_published": true,
  "kind": "page",
  "kind_label": "Textseite",
  "menu_position": 1,
  "published_at": "2026-12-22T13:08:04.538787Z",
  "published_body": "## Aus der Geschichte\n\nDer Verein wurde 1823 gegründet. Nach und nach entstanden die heutigen Korps.\n\nDiese Chronik ist ein **erfundener Beispieltext** für den Testserver.",
  "published_title": "Chronik",
  "revisions": [],
  "sections": [
   {
    "bg": "none",
    "column": "main",
    "key": "body",
    "on": true,
    "width": "content"
   }
  ],
  "show_captions": false,
  "show_in_menu": true,
  "slug": "chronik",
  "timeline": [
   {
    "image_position": "auto",
    "images": [],
    "kind": "chapter",
    "text": "",
    "title": "Die ersten Jahrzehnte",
    "until": 1887,
    "year": 1823
   },
   {
    "image_position": "auto",
    "images": [],
    "kind": "event",
    "text": "Bürger der Stadt gründen den Schützenverein.",
    "title": "Gründung",
    "until": null,
    "year": 1823
   },
   {
    "image_position": "auto",
    "images": [],
    "kind": "event",
    "text": "Zu den Grenadieren kommt das Jägerkorps hinzu.",
    "title": "Jägerkorps",
    "until": null,
    "year": 1850
   },
   {
    "image_position": "auto",
    "images": [],
    "kind": "chapter",
    "text": "",
    "title": "Wachsen und Bewahren",
    "until": 1949,
    "year": 1888
   },
   {
    "image_position": "auto",
    "images": [],
    "kind": "event",
    "text": "Das Tambourkorps spielt zum ersten Mal beim Fest.",
    "title": "Eigene Musik",
    "until": null,
    "year": 1888
   },
   {
    "image_position": "auto",
    "images": [],
    "kind": "event",
    "text": "Ein neues Korps mit eigener Kanone aus Holz.",
    "title": "Artilleriekorps",
    "until": null,
    "year": 1927
   },
   {
    "image_position": "auto",
    "images": [],
    "kind": "chapter",
    "text": "",
    "title": "Bis heute",
    "until": null,
    "year": 1950
   },
   {
    "image_position": "auto",
    "images": [],
    "kind": "event",
    "text": "Zum ersten Mal reiten Schützen in der Parade mit.",
    "title": "Reiterkorps",
    "until": null,
    "year": 1955
   },
   {
    "image_position": "auto",
    "images": [],
    "kind": "event",
    "text": "Die Sportschützen bilden ein eigenes Korps.",
    "title": "Scheibenschützen",
    "until": null,
    "year": 1978
   },
   {
    "image_position": "auto",
    "images": [],
    "kind": "event",
    "text": "Großes Jubiläumsfest mit allen Korps.",
    "title": "200 Jahre",
    "until": null,
    "year": 2023
   }
  ],
  "timeline_newest_first": false,
  "title": "Chronik",
  "updated_at": "2026-12-22T13:08:04.542629Z",
  "version": 1
 },
 {
  "area_label": null,
  "body": "",
  "department": null,
  "department_name": null,
  "event": {
   "ends_at": "2027-05-23T13:00:00Z",
   "id": 725,
   "is_public": true,
   "starts_at": "2027-05-23T10:00:00Z",
   "title": "Biwak"
  },
  "gallery": [],
  "gallery_interval": 7,
  "gallery_random": false,
  "has_changes": true,
  "has_timeline": false,
  "hide_after_event": false,
  "id": 98,
  "image": null,
  "image_data": null,
  "is_published": false,
  "kind": "page",
  "kind_label": "Textseite",
  "menu_position": 2,
  "published_at": null,
  "published_body": "",
  "published_title": "",
  "revisions": [],
  "sections": [
   {
    "bg": "none",
    "column": "main",
    "key": "body",
    "on": true,
    "width": "content"
   }
  ],
  "show_captions": false,
  "show_in_menu": true,
  "slug": "biwak",
  "timeline": [],
  "timeline_newest_first": false,
  "title": "Biwak",
  "updated_at": "2026-12-22T13:08:14.918069Z",
  "version": 1
 }
]

export const texte: (WebsiteTextList)[] = [
 {
  "intro_areas": [
   {
    "area": "board",
    "label": "Vorstand"
   },
   {
    "area": "events",
    "label": "Termine"
   },
   {
    "area": "units",
    "label": "Korps"
   },
   {
    "area": "gallery",
    "label": "Galerie"
   },
   {
    "area": "contact",
    "label": "Kontakt"
   }
  ],
  "link_targets": [
   {
    "href": "seite:start",
    "label": "Startseite"
   },
   {
    "href": "seite:aktuelles",
    "label": "Aktuelles"
   },
   {
    "href": "seite:termine",
    "label": "Termine"
   },
   {
    "href": "seite:vorstand",
    "label": "Vorstand"
   },
   {
    "href": "seite:einheiten",
    "label": "Korps"
   },
   {
    "href": "seite:majestaeten",
    "label": "Majestäten"
   },
   {
    "href": "seite:chronik",
    "label": "Chronik"
   },
   {
    "href": "seite:aemter",
    "label": "Ämter"
   },
   {
    "href": "seite:dokumente",
    "label": "Dokumente"
   },
   {
    "href": "seite:kontakt",
    "label": "Kontakt"
   },
   {
    "href": "seite:mitglied-werden",
    "label": "Mitglied werden"
   },
   {
    "href": "seite:einheit/gren",
    "label": "Gren"
   },
   {
    "href": "seite:einheit/grenadierzug-eichenlaub",
    "label": "Grenadierzug Eichenlaub"
   },
   {
    "href": "seite:einheit/grenadierzug-treue-kameraden",
    "label": "Grenadierzug Treue Kameraden"
   },
   {
    "href": "seite:einheit/grenadierzug-frohsinn",
    "label": "Grenadierzug Frohsinn"
   },
   {
    "href": "seite:einheit/jaeger",
    "label": "Jäger"
   },
   {
    "href": "seite:einheit/jaegerzug-gruenroecke",
    "label": "Jägerzug Grünröcke"
   },
   {
    "href": "seite:einheit/jaegerzug-waldeslust",
    "label": "Jägerzug Waldeslust"
   },
   {
    "href": "seite:einheit/jaegerzug-hoernerklang",
    "label": "Jägerzug Hörnerklang"
   },
   {
    "href": "seite:einheit/jaegerzug-edelweiss",
    "label": "Jägerzug Edelweiß"
   },
   {
    "href": "seite:einheit/lust",
    "label": "Lust"
   },
   {
    "href": "seite:einheit/zug-froehliche-runde",
    "label": "Zug Fröhliche Runde"
   },
   {
    "href": "seite:einheit/zug-gut-schuss",
    "label": "Zug Gut Schuss"
   },
   {
    "href": "seite:einheit/art",
    "label": "Art"
   },
   {
    "href": "seite:einheit/batterie-donnerhall",
    "label": "Batterie Donnerhall"
   },
   {
    "href": "seite:einheit/batterie-pulverdampf",
    "label": "Batterie Pulverdampf"
   },
   {
    "href": "seite:einheit/reiter",
    "label": "Reiter"
   },
   {
    "href": "seite:einheit/reiterzug-steigbuegel",
    "label": "Reiterzug Steigbügel"
   },
   {
    "href": "seite:einheit/reiterzug-hufeisen",
    "label": "Reiterzug Hufeisen"
   },
   {
    "href": "seite:einheit/scheibe",
    "label": "Scheibe"
   },
   {
    "href": "seite:einheit/zug-ins-schwarze",
    "label": "Zug Ins Schwarze"
   },
   {
    "href": "seite:einheit/zug-zehner",
    "label": "Zug Zehner"
   },
   {
    "href": "seite:einheit/tambour",
    "label": "Tambour"
   },
   {
    "href": "seite:einheit/jugendgruppe",
    "label": "Jugendgruppe"
   },
   {
    "href": "seite:seite/chronik",
    "label": "Chronik"
   },
   {
    "href": "seite:seite/biwak",
    "label": "Biwak (noch nicht veröffentlicht)"
   },
   {
    "href": "seite:impressum",
    "label": "Impressum"
   },
   {
    "href": "seite:datenschutz",
    "label": "Datenschutz"
   }
  ],
  "section_options": {
   "block_labels": {
    "board": "Vorstand",
    "bookings": "Belegung",
    "contact": "Kontakt",
    "events": "Termine",
    "gallery": "Galerie",
    "history": "Chronik",
    "honors": "Würdenträger",
    "join": "Mitglied werden",
    "members": "Mitglieder",
    "memorial": "In Gedenken",
    "offices": "Ämter",
    "posts": "Aktuelles",
    "press": "Presse",
    "repertoire": "Repertoire",
    "results": "Ergebnisse",
    "search": "Suche",
    "social": "Social-Media-Symbole",
    "statutes": "Dokumente",
    "units": "Korps"
   },
   "blocks": {
    "board": true,
    "bookings": false,
    "contact": true,
    "events": true,
    "gallery": false,
    "history": true,
    "honors": true,
    "join": true,
    "members": false,
    "memorial": false,
    "offices": true,
    "posts": true,
    "press": false,
    "repertoire": false,
    "results": true,
    "search": false,
    "social": true,
    "statutes": true,
    "units": true
   },
   "gradients": [],
   "home_choices": {
    "albums": [
     {
      "id": 22,
      "title": "Schützenfest"
     },
     {
      "id": 23,
      "title": "Umzug"
     }
    ],
    "categories": [
     {
      "id": 213,
      "name": "Fest"
     },
     {
      "id": 216,
      "name": "Geselliges"
     },
     {
      "id": 215,
      "name": "Schießen"
     },
     {
      "id": 214,
      "name": "Umzug"
     },
     {
      "id": 212,
      "name": "Versammlung"
     }
    ],
    "competitions": [
     {
      "date": "2026-12-22",
      "id": 48,
      "title": "Vogelschießen"
     },
     {
      "date": "2026-05-16",
      "id": 46,
      "title": "Korpspokalschießen 2026"
     },
     {
      "date": "2025-05-16",
      "id": 45,
      "title": "Korpspokalschießen 2025"
     }
    ],
    "documents": [],
    "events": [
     {
      "external": false,
      "id": 725,
      "starts_at": "2027-05-23T10:00:00Z",
      "title": "Biwak"
     },
     {
      "external": false,
      "id": 723,
      "starts_at": "2027-06-20T12:00:00Z",
      "title": "Königsschießen"
     },
     {
      "external": false,
      "id": 721,
      "starts_at": "2027-07-10T22:00:00Z",
      "title": "Schützenfest"
     }
    ],
    "live_facts": {
     "members": "Mitglieder",
     "units": "Untereinheiten",
     "years": "Jahre Vereinsgeschichte"
    },
    "places": [
     {
      "id": 56,
      "name": "Schützenhaus"
     },
     {
      "id": 58,
      "name": "Schützenhaus, Luftgewehrstand"
     },
     {
      "id": 57,
      "name": "Schützenhaus, Saal"
     }
    ],
    "roles": [
     {
      "id": 4090,
      "name": "Präsident"
     },
     {
      "id": 4091,
      "name": "Vizepräsident"
     },
     {
      "id": 4092,
      "name": "Oberst"
     },
     {
      "id": 4093,
      "name": "Geschäftsführer"
     },
     {
      "id": 4094,
      "name": "Schatzmeister"
     }
    ],
    "teams": [
     {
      "id": 26,
      "league": "Kreisoberliga",
      "name": "Luftgewehr 1"
     }
    ],
    "units": [
     {
      "id": 5894,
      "name": "Grenadierkorps"
     },
     {
      "id": 5895,
      "name": "Grenadierzug Eichenlaub"
     },
     {
      "id": 5896,
      "name": "Grenadierzug Treue Kameraden"
     },
     {
      "id": 5897,
      "name": "Grenadierzug Frohsinn"
     },
     {
      "id": 5898,
      "name": "Jägerkorps"
     },
     {
      "id": 5899,
      "name": "Jägerzug Grünröcke"
     },
     {
      "id": 5900,
      "name": "Jägerzug Waldeslust"
     },
     {
      "id": 5901,
      "name": "Jägerzug Hörnerklang"
     },
     {
      "id": 5902,
      "name": "Jägerzug Edelweiß"
     },
     {
      "id": 5903,
      "name": "Schützenlust"
     },
     {
      "id": 5904,
      "name": "Zug Fröhliche Runde"
     },
     {
      "id": 5905,
      "name": "Zug Gut Schuss"
     },
     {
      "id": 5906,
      "name": "Artilleriekorps"
     },
     {
      "id": 5907,
      "name": "Batterie Donnerhall"
     },
     {
      "id": 5908,
      "name": "Batterie Pulverdampf"
     },
     {
      "id": 5909,
      "name": "Reiterkorps"
     },
     {
      "id": 5910,
      "name": "Reiterzug Steigbügel"
     },
     {
      "id": 5911,
      "name": "Reiterzug Hufeisen"
     },
     {
      "id": 5912,
      "name": "Scheibenschützen"
     },
     {
      "id": 5913,
      "name": "Zug Ins Schwarze"
     },
     {
      "id": 5914,
      "name": "Zug Zehner"
     },
     {
      "id": 5915,
      "name": "Tambourkorps Musterstadt"
     },
     {
      "id": 5916,
      "name": "Jugendgruppe"
     }
    ]
   },
   "home_hints": {
    "body": "Bild und Text aus dem Feld oben"
   },
   "home_kind_hints": {
    "accordion": "Überschriften mit Text zum Aufklappen",
    "album": "vier bis acht Bilder aus einem Album der Galerie",
    "albums": "die ersten Alben der Galerie als Kacheln",
    "app": "Knopf zum Mitgliederbereich, QR-Code und Hinweis auf die App",
    "banner": "ein breites Bild, auf Wunsch mit einer Zeile darauf",
    "buttons": "ein bis drei Knöpfe zu Seiten, zum Kontakt oder nach außen",
    "callout": "farbiger Kasten für Info, Achtung oder Erfolg",
    "chronicle": "die neuesten Einträge der Zeitleiste",
    "columns": "zwei Textblöcke nebeneinander",
    "competition": "Sieger und Stand eines bestimmten Wettbewerbs",
    "contacts": "ein bis vier Rollen mit Foto, Name und „Nachricht schreiben“",
    "countdown": "Tage, Stunden, Minuten und Sekunden bis zu einem Termin oder Zeitpunkt",
    "cover": "ein schmales Bild über der Überschrift der Seite",
    "directions": "Anschrift eines Orts mit „Route planen“",
    "divider": "Linie oder Abstand zwischen Abschnitten",
    "document": "eine Datei aus Webseite › Dokumente als Knopf",
    "donation": "Spendenzweck, Bankverbindung und auf Wunsch ein Fortschrittsbalken",
    "downloads": "mehrere Dateien aus Webseite › Dokumente als Liste",
    "event": "ein Termin groß mit „noch N Tage“, bei öffentlicher Anmeldung mit Preisen und Anmeldeknopf; verschwindet danach",
    "event_list": "die nächsten Termine einer Kategorie",
    "facts": "zwei bis sechs Zahlen mit kurzem Text",
    "faq": "Fragen mit Antworten zum Aufklappen",
    "hours": "Wochentage mit Uhrzeiten, z. B. für Training oder Probe",
    "images": "ein bis acht eigene Bilder mit Bildunterschrift",
    "join": "kurzer Werbetext mit Knopf zum Online-Mitgliedsantrag",
    "live_facts": "Mitgliederzahl, Jahre seit der Gründung und Untereinheiten, immer aktuell",
    "matches": "alle Spiele der Mannschaften von Freitag bis Sonntag, mit Ergebnis",
    "partners": "Logos mit Link, z. B. Unterstützer und Sponsoren",
    "posts": "die neuesten eigenen Beiträge und die aus Instagram und Facebook",
    "program": "Ablauf einer Veranstaltung mit Tagen und Uhrzeiten",
    "quote": "ein kurzer Text mit Namen",
    "table": "eine einfache Tabelle mit Kopfzeile",
    "team": "Liga, Trainingszeiten, nächste Spiele und letzte Ergebnisse einer Mannschaft",
    "text": "Überschrift und Text",
    "text_image": "Überschrift, Text und ein Bild daneben, darüber oder darunter",
    "tiles": "zwei bis sechs Kacheln mit Bild, Titel, Ziel und auf Wunsch einem Knopf",
    "timeline": "eigene Stationen mit Zeitangabe und Text",
    "unit_honors": "die aktuellen Würdenträger einer Untereinheit",
    "video": "Vorschaubild mit Link zum Video, ohne Einbettung"
   },
   "home_kind_needs_block": {
    "album": "gallery",
    "albums": "gallery",
    "chronicle": "history",
    "event": "events",
    "event_list": "events",
    "join": "join",
    "posts": "posts",
    "unit_honors": "honors"
   },
   "home_kinds": {
    "accordion": "Aufklappbare Abschnitte",
    "album": "Album-Auszug",
    "albums": "Galerie-Übersicht",
    "app": "Mitgliederbereich und App",
    "banner": "Banner",
    "buttons": "Knopfleiste",
    "callout": "Hinweis-Kasten",
    "chronicle": "Auszug aus der Chronik",
    "columns": "Zwei Spalten",
    "competition": "Ergebnisse eines Wettbewerbs",
    "contacts": "Ansprechpartner",
    "countdown": "Countdown",
    "cover": "Titelbild",
    "directions": "Anfahrt",
    "divider": "Trenner",
    "document": "Dokument zum Herunterladen",
    "donation": "Spendenaufruf",
    "downloads": "Download-Liste",
    "event": "Hervorgehobener Termin",
    "event_list": "Termine einer Art",
    "facts": "Zahlen auf einen Blick",
    "faq": "Häufige Fragen",
    "hours": "Öffnungs- und Trainingszeiten",
    "images": "Bilder",
    "join": "Mitglied werden",
    "live_facts": "Zahlen aus HUBIplan",
    "matches": "Spiele am Wochenende",
    "partners": "Partner und Sponsoren",
    "posts": "Neueste Beiträge",
    "program": "Programm",
    "quote": "Zitat",
    "table": "Tabelle",
    "team": "Mannschaft",
    "text": "Text",
    "text_image": "Text mit Bild",
    "tiles": "Kacheln",
    "timeline": "Zeitstrahl",
    "unit_honors": "Würdenträger einer Untereinheit",
    "video": "Video als Link"
   },
   "home_labels": {
    "body": "Text der Seite"
   },
   "home_needs_block": {},
   "menu_items": [
    {
     "default_label": "Aktuelles",
     "heading": false,
     "hint": "eigene Beiträge und Beiträge aus Instagram und Facebook (lokal gespeichert)",
     "key": "posts",
     "label": "Aktuelles",
     "parent": null,
     "renamable": true,
     "toggle": "posts",
     "url": null
    },
    {
     "default_label": "Termine",
     "heading": false,
     "hint": "mit Kalender-Abo",
     "key": "events",
     "label": "Termine",
     "parent": null,
     "renamable": true,
     "toggle": "events",
     "url": null
    },
    {
     "default_label": "Verein",
     "heading": true,
     "hint": "Überschrift ohne eigene Seite",
     "key": "group:club",
     "label": "Verein",
     "parent": null,
     "renamable": true,
     "toggle": null,
     "url": null
    },
    {
     "default_label": "Vorstand",
     "heading": false,
     "hint": "Vorstand und Ansprechpartner",
     "key": "board",
     "label": "Vorstand",
     "parent": "group:club",
     "renamable": true,
     "toggle": "board",
     "url": null
    },
    {
     "default_label": "Mitglieder",
     "heading": true,
     "hint": "Überschrift mit den Mitgliederlisten je Mitgliedsart",
     "key": "members",
     "label": "Mitglieder",
     "parent": null,
     "renamable": true,
     "toggle": "members",
     "url": null
    },
    {
     "default_label": "aktiv",
     "heading": false,
     "hint": "Mitgliederliste dieser Mitgliedsart",
     "key": "membertype:1320",
     "label": "aktiv",
     "parent": "members",
     "renamable": true,
     "toggle": "membertype:1320",
     "url": null
    },
    {
     "default_label": "passiv",
     "heading": false,
     "hint": "Mitgliederliste dieser Mitgliedsart",
     "key": "membertype:1321",
     "label": "passiv",
     "parent": "members",
     "renamable": true,
     "toggle": "membertype:1321",
     "url": null
    },
    {
     "default_label": "Ehrenmitglied",
     "heading": false,
     "hint": "Mitgliederliste dieser Mitgliedsart",
     "key": "membertype:1322",
     "label": "Ehrenmitglied",
     "parent": "members",
     "renamable": true,
     "toggle": "membertype:1322",
     "url": null
    },
    {
     "default_label": "Jungschütze",
     "heading": false,
     "hint": "Mitgliederliste dieser Mitgliedsart",
     "key": "membertype:1323",
     "label": "Jungschütze",
     "parent": "members",
     "renamable": true,
     "toggle": "membertype:1323",
     "url": null
    },
    {
     "default_label": "In Gedenken",
     "heading": false,
     "hint": "verstorbene Mitglieder mit Todesjahr; Einleitung unter Webseite › Texte",
     "key": "memorial",
     "label": "In Gedenken",
     "parent": "members",
     "renamable": true,
     "toggle": "memorial",
     "url": null
    },
    {
     "default_label": "Korps",
     "heading": false,
     "hint": "Seiten der Untereinheiten",
     "key": "units",
     "label": "Korps",
     "parent": "group:club",
     "renamable": true,
     "toggle": "units",
     "url": null
    },
    {
     "default_label": "Würdenträger",
     "heading": true,
     "hint": "Überschrift mit den Würden und Ehrungen",
     "key": "honors",
     "label": "Würdenträger",
     "parent": null,
     "renamable": true,
     "toggle": "honors",
     "url": null
    },
    {
     "default_label": "Schützenkönige",
     "heading": false,
     "hint": "Würde",
     "key": "dignity:180",
     "label": "Schützenkönige",
     "parent": "honors",
     "renamable": false,
     "toggle": "dignity:180",
     "url": null
    },
    {
     "default_label": "Jungschützenkönige",
     "heading": false,
     "hint": "Würde",
     "key": "dignity:181",
     "label": "Jungschützenkönige",
     "parent": "honors",
     "renamable": false,
     "toggle": "dignity:181",
     "url": null
    },
    {
     "default_label": "Schülerprinz",
     "heading": false,
     "hint": "Würde",
     "key": "dignity:182",
     "label": "Schülerprinz",
     "parent": "honors",
     "renamable": false,
     "toggle": "dignity:182",
     "url": null
    },
    {
     "default_label": "Ehrungen",
     "heading": false,
     "hint": "Ehrungen und ihre Träger",
     "key": "honorary",
     "label": "Ehrungen",
     "parent": "honors",
     "renamable": true,
     "toggle": "honorary",
     "url": null
    },
    {
     "default_label": "Ergebnisse",
     "heading": false,
     "hint": "Wettbewerbe mit „auf der Webseite“, Reihen und Wanderpokale",
     "key": "results",
     "label": "Ergebnisse",
     "parent": null,
     "renamable": true,
     "toggle": "results",
     "url": null
    },
    {
     "default_label": "Galerie",
     "heading": false,
     "hint": "Fotoalben unter Webseite › Galerie",
     "key": "gallery",
     "label": "Galerie",
     "parent": null,
     "renamable": true,
     "toggle": "gallery",
     "url": null
    },
    {
     "default_label": "Geschichte",
     "heading": true,
     "hint": "Überschrift ohne eigene Seite",
     "key": "group:history",
     "label": "Geschichte",
     "parent": null,
     "renamable": true,
     "toggle": null,
     "url": null
    },
    {
     "default_label": "Chronik",
     "heading": false,
     "hint": "Textseite zur Geschichte des Vereins (Webseite › Texte)",
     "key": "history",
     "label": "Chronik",
     "parent": "group:history",
     "renamable": true,
     "toggle": "history",
     "url": null
    },
    {
     "default_label": "Ämter",
     "heading": false,
     "hint": "heutige und frühere Inhaber der Rollen mit „unter Ämter zeigen“",
     "key": "offices",
     "label": "Ämter",
     "parent": "group:history",
     "renamable": true,
     "toggle": "offices",
     "url": null
    },
    {
     "default_label": "Repertoire",
     "heading": false,
     "hint": "Stücke aus dem Notenarchiv mit „im Repertoire auf der Webseite“",
     "key": "repertoire",
     "label": "Repertoire",
     "parent": null,
     "renamable": true,
     "toggle": "repertoire",
     "url": null
    },
    {
     "default_label": "Presse",
     "heading": false,
     "hint": "Pressespiegel: Zeitungsartikel als PDF oder Bild (Webseite › Dokumente)",
     "key": "press",
     "label": "Presse",
     "parent": null,
     "renamable": true,
     "toggle": "press",
     "url": null
    },
    {
     "default_label": "Belegung",
     "heading": false,
     "hint": "Infrastruktur und Material, deren Buchungskalender „auf der Webseite“ zeigt",
     "key": "bookings",
     "label": "Belegung",
     "parent": null,
     "renamable": true,
     "toggle": "bookings",
     "url": null
    },
    {
     "default_label": "Chronik",
     "heading": false,
     "hint": "eigene Textseite",
     "key": "page:97",
     "label": "Chronik",
     "parent": null,
     "renamable": false,
     "toggle": null,
     "url": null
    },
    {
     "default_label": "Biwak",
     "heading": false,
     "hint": "Veranstaltungsseite · noch nicht veröffentlicht",
     "key": "page:98",
     "label": "Biwak",
     "parent": null,
     "renamable": false,
     "toggle": null,
     "url": null
    },
    {
     "default_label": "Dokumente",
     "heading": false,
     "hint": "Satzung, Beitragsordnung, Gründungsurkunde und eigene Dokumente",
     "key": "statutes",
     "label": "Dokumente",
     "parent": "group:club",
     "renamable": true,
     "toggle": "statutes",
     "url": null
    },
    {
     "default_label": "Kontakt",
     "heading": false,
     "hint": "Kontaktformular",
     "key": "contact",
     "label": "Kontakt",
     "parent": null,
     "renamable": true,
     "toggle": "contact",
     "url": null
    },
    {
     "default_label": "Mitglied werden",
     "heading": false,
     "hint": "Online-Mitgliedsantrag (Mitglieder › Online-Antrag einschalten)",
     "key": "join",
     "label": "Mitglied werden",
     "parent": null,
     "renamable": true,
     "toggle": "join",
     "url": null
    }
   ],
   "palette": [
    {
     "color": "#14365d",
     "name": "",
     "on_color": "#ffffff",
     "use": ""
    },
    {
     "color": "#c8a13a",
     "name": "",
     "on_color": "#1d2421",
     "use": ""
    }
   ],
   "units": [
    {
     "id": 5894,
     "name": "Grenadierkorps"
    },
    {
     "id": 5895,
     "name": "Grenadierzug Eichenlaub"
    },
    {
     "id": 5896,
     "name": "Grenadierzug Treue Kameraden"
    },
    {
     "id": 5897,
     "name": "Grenadierzug Frohsinn"
    },
    {
     "id": 5898,
     "name": "Jägerkorps"
    },
    {
     "id": 5899,
     "name": "Jägerzug Grünröcke"
    },
    {
     "id": 5900,
     "name": "Jägerzug Waldeslust"
    },
    {
     "id": 5901,
     "name": "Jägerzug Hörnerklang"
    },
    {
     "id": 5902,
     "name": "Jägerzug Edelweiß"
    },
    {
     "id": 5903,
     "name": "Schützenlust"
    },
    {
     "id": 5904,
     "name": "Zug Fröhliche Runde"
    },
    {
     "id": 5905,
     "name": "Zug Gut Schuss"
    },
    {
     "id": 5906,
     "name": "Artilleriekorps"
    },
    {
     "id": 5907,
     "name": "Batterie Donnerhall"
    },
    {
     "id": 5908,
     "name": "Batterie Pulverdampf"
    },
    {
     "id": 5909,
     "name": "Reiterkorps"
    },
    {
     "id": 5910,
     "name": "Reiterzug Steigbügel"
    },
    {
     "id": 5911,
     "name": "Reiterzug Hufeisen"
    },
    {
     "id": 5912,
     "name": "Scheibenschützen"
    },
    {
     "id": 5913,
     "name": "Zug Ins Schwarze"
    },
    {
     "id": 5914,
     "name": "Zug Zehner"
    },
    {
     "id": 5915,
     "name": "Tambourkorps Musterstadt"
    },
    {
     "id": 5916,
     "name": "Jugendgruppe"
    }
   ]
  },
  "texts": [
   {
    "area_label": null,
    "department": null,
    "department_name": null,
    "event": null,
    "has_changes": false,
    "hide_after_event": false,
    "id": 96,
    "is_published": true,
    "kind": "greeting",
    "kind_label": "Begrüßung (Startseite)",
    "menu_position": 0,
    "published_at": "2026-12-22T13:08:04.538787Z",
    "show_in_menu": true,
    "slug": "",
    "title": "Willkommen",
    "updated_at": "2026-12-22T13:08:04.540232Z",
    "version": 1
   },
   {
    "area_label": null,
    "department": null,
    "department_name": null,
    "event": null,
    "has_changes": false,
    "hide_after_event": false,
    "id": 97,
    "is_published": true,
    "kind": "page",
    "kind_label": "Textseite",
    "menu_position": 1,
    "published_at": "2026-12-22T13:08:04.538787Z",
    "show_in_menu": true,
    "slug": "chronik",
    "title": "Chronik",
    "updated_at": "2026-12-22T13:08:04.542629Z",
    "version": 1
   },
   {
    "area_label": null,
    "department": null,
    "department_name": null,
    "event": {
     "ends_at": "2027-05-23T13:00:00Z",
     "id": 725,
     "is_public": true,
     "starts_at": "2027-05-23T10:00:00Z",
     "title": "Biwak"
    },
    "has_changes": true,
    "hide_after_event": false,
    "id": 98,
    "is_published": false,
    "kind": "page",
    "kind_label": "Textseite",
    "menu_position": 2,
    "published_at": null,
    "show_in_menu": true,
    "slug": "biwak",
    "title": "Biwak",
    "updated_at": "2026-12-22T13:08:14.918069Z",
    "version": 1
   }
  ],
  "unit_section_options": {
   "block_labels": {
    "board": "Vorstand",
    "bookings": "Belegung",
    "contact": "Kontakt",
    "events": "Termine",
    "gallery": "Galerie",
    "history": "Chronik",
    "honors": "Würdenträger",
    "join": "Mitglied werden",
    "members": "Mitglieder",
    "memorial": "In Gedenken",
    "offices": "Ämter",
    "posts": "Aktuelles",
    "press": "Presse",
    "repertoire": "Repertoire",
    "results": "Ergebnisse",
    "search": "Suche",
    "social": "Social-Media-Symbole",
    "statutes": "Dokumente",
    "units": "Korps"
   },
   "blocks": {
    "board": true,
    "bookings": false,
    "contact": true,
    "events": true,
    "gallery": false,
    "history": true,
    "honors": true,
    "join": true,
    "members": false,
    "memorial": false,
    "offices": true,
    "posts": true,
    "press": false,
    "repertoire": false,
    "results": true,
    "search": false,
    "social": true,
    "statutes": true,
    "units": true
   },
   "gradients": [],
   "home_choices": {
    "albums": [
     {
      "id": 22,
      "title": "Schützenfest"
     },
     {
      "id": 23,
      "title": "Umzug"
     }
    ],
    "categories": [
     {
      "id": 213,
      "name": "Fest"
     },
     {
      "id": 216,
      "name": "Geselliges"
     },
     {
      "id": 215,
      "name": "Schießen"
     },
     {
      "id": 214,
      "name": "Umzug"
     },
     {
      "id": 212,
      "name": "Versammlung"
     }
    ],
    "competitions": [
     {
      "date": "2026-12-22",
      "id": 48,
      "title": "Vogelschießen"
     },
     {
      "date": "2026-05-16",
      "id": 46,
      "title": "Korpspokalschießen 2026"
     },
     {
      "date": "2025-05-16",
      "id": 45,
      "title": "Korpspokalschießen 2025"
     }
    ],
    "documents": [],
    "events": [
     {
      "external": false,
      "id": 725,
      "starts_at": "2027-05-23T10:00:00Z",
      "title": "Biwak"
     },
     {
      "external": false,
      "id": 723,
      "starts_at": "2027-06-20T12:00:00Z",
      "title": "Königsschießen"
     },
     {
      "external": false,
      "id": 721,
      "starts_at": "2027-07-10T22:00:00Z",
      "title": "Schützenfest"
     }
    ],
    "live_facts": {
     "members": "Mitglieder",
     "units": "Untereinheiten",
     "years": "Jahre Vereinsgeschichte"
    },
    "places": [
     {
      "id": 56,
      "name": "Schützenhaus"
     },
     {
      "id": 58,
      "name": "Schützenhaus, Luftgewehrstand"
     },
     {
      "id": 57,
      "name": "Schützenhaus, Saal"
     }
    ],
    "roles": [
     {
      "id": 4090,
      "name": "Präsident"
     },
     {
      "id": 4091,
      "name": "Vizepräsident"
     },
     {
      "id": 4092,
      "name": "Oberst"
     },
     {
      "id": 4093,
      "name": "Geschäftsführer"
     },
     {
      "id": 4094,
      "name": "Schatzmeister"
     }
    ],
    "teams": [
     {
      "id": 26,
      "league": "Kreisoberliga",
      "name": "Luftgewehr 1"
     }
    ],
    "units": [
     {
      "id": 5894,
      "name": "Grenadierkorps"
     },
     {
      "id": 5895,
      "name": "Grenadierzug Eichenlaub"
     },
     {
      "id": 5896,
      "name": "Grenadierzug Treue Kameraden"
     },
     {
      "id": 5897,
      "name": "Grenadierzug Frohsinn"
     },
     {
      "id": 5898,
      "name": "Jägerkorps"
     },
     {
      "id": 5899,
      "name": "Jägerzug Grünröcke"
     },
     {
      "id": 5900,
      "name": "Jägerzug Waldeslust"
     },
     {
      "id": 5901,
      "name": "Jägerzug Hörnerklang"
     },
     {
      "id": 5902,
      "name": "Jägerzug Edelweiß"
     },
     {
      "id": 5903,
      "name": "Schützenlust"
     },
     {
      "id": 5904,
      "name": "Zug Fröhliche Runde"
     },
     {
      "id": 5905,
      "name": "Zug Gut Schuss"
     },
     {
      "id": 5906,
      "name": "Artilleriekorps"
     },
     {
      "id": 5907,
      "name": "Batterie Donnerhall"
     },
     {
      "id": 5908,
      "name": "Batterie Pulverdampf"
     },
     {
      "id": 5909,
      "name": "Reiterkorps"
     },
     {
      "id": 5910,
      "name": "Reiterzug Steigbügel"
     },
     {
      "id": 5911,
      "name": "Reiterzug Hufeisen"
     },
     {
      "id": 5912,
      "name": "Scheibenschützen"
     },
     {
      "id": 5913,
      "name": "Zug Ins Schwarze"
     },
     {
      "id": 5914,
      "name": "Zug Zehner"
     },
     {
      "id": 5915,
      "name": "Tambourkorps Musterstadt"
     },
     {
      "id": 5916,
      "name": "Jugendgruppe"
     }
    ]
   },
   "home_hints": {
    "body": "Bild, Text und Bilderkarussell aus den Feldern oben",
    "contact": "Ansprechpartner der Untereinheit",
    "events": "die nächsten Termine der Untereinheit",
    "follow": "Links zu den sozialen Medien der Untereinheit",
    "homepage": "Link zur eigenen Homepage, wenn freigegeben",
    "honors": "aktuelle Majestäten der Untereinheit",
    "news": "neueste eigene Beiträge und die aus Instagram und Facebook"
   },
   "home_kind_hints": {
    "accordion": "Überschriften mit Text zum Aufklappen",
    "album": "vier bis acht Bilder aus einem Album der Galerie",
    "albums": "die ersten Alben der Galerie als Kacheln",
    "app": "Knopf zum Mitgliederbereich, QR-Code und Hinweis auf die App",
    "banner": "ein breites Bild, auf Wunsch mit einer Zeile darauf",
    "buttons": "ein bis drei Knöpfe zu Seiten, zum Kontakt oder nach außen",
    "callout": "farbiger Kasten für Info, Achtung oder Erfolg",
    "chronicle": "die neuesten Einträge der Zeitleiste",
    "columns": "zwei Textblöcke nebeneinander",
    "competition": "Sieger und Stand eines bestimmten Wettbewerbs",
    "contacts": "ein bis vier Rollen mit Foto, Name und „Nachricht schreiben“",
    "countdown": "Tage, Stunden, Minuten und Sekunden bis zu einem Termin oder Zeitpunkt",
    "directions": "Anschrift eines Orts mit „Route planen“",
    "divider": "Linie oder Abstand zwischen Abschnitten",
    "document": "eine Datei aus Webseite › Dokumente als Knopf",
    "donation": "Spendenzweck, Bankverbindung und auf Wunsch ein Fortschrittsbalken",
    "downloads": "mehrere Dateien aus Webseite › Dokumente als Liste",
    "event": "ein Termin groß mit „noch N Tage“, bei öffentlicher Anmeldung mit Preisen und Anmeldeknopf; verschwindet danach",
    "event_list": "die nächsten Termine einer Kategorie",
    "facts": "zwei bis sechs Zahlen mit kurzem Text",
    "faq": "Fragen mit Antworten zum Aufklappen",
    "hours": "Wochentage mit Uhrzeiten, z. B. für Training oder Probe",
    "images": "ein bis acht eigene Bilder mit Bildunterschrift",
    "join": "kurzer Werbetext mit Knopf zum Online-Mitgliedsantrag",
    "live_facts": "Mitgliederzahl, Jahre seit der Gründung und Untereinheiten, immer aktuell",
    "matches": "alle Spiele der Mannschaften von Freitag bis Sonntag, mit Ergebnis",
    "partners": "Logos mit Link, z. B. Unterstützer und Sponsoren",
    "posts": "die neuesten eigenen Beiträge und die aus Instagram und Facebook",
    "program": "Ablauf einer Veranstaltung mit Tagen und Uhrzeiten",
    "quote": "ein kurzer Text mit Namen",
    "table": "eine einfache Tabelle mit Kopfzeile",
    "team": "Liga, Trainingszeiten, nächste Spiele und letzte Ergebnisse einer Mannschaft",
    "text": "Überschrift und Text",
    "text_image": "Überschrift, Text und ein Bild daneben, darüber oder darunter",
    "tiles": "zwei bis sechs Kacheln mit Bild, Titel, Ziel und auf Wunsch einem Knopf",
    "timeline": "eigene Stationen mit Zeitangabe und Text",
    "unit_honors": "die aktuellen Würdenträger einer Untereinheit",
    "video": "Vorschaubild mit Link zum Video, ohne Einbettung"
   },
   "home_kind_needs_block": {
    "album": "gallery",
    "albums": "gallery",
    "chronicle": "history",
    "event": "events",
    "event_list": "events",
    "join": "join",
    "posts": "posts",
    "unit_honors": "honors"
   },
   "home_kinds": {
    "accordion": "Aufklappbare Abschnitte",
    "album": "Album-Auszug",
    "albums": "Galerie-Übersicht",
    "app": "Mitgliederbereich und App",
    "banner": "Banner",
    "buttons": "Knopfleiste",
    "callout": "Hinweis-Kasten",
    "chronicle": "Auszug aus der Chronik",
    "columns": "Zwei Spalten",
    "competition": "Ergebnisse eines Wettbewerbs",
    "contacts": "Ansprechpartner",
    "countdown": "Countdown",
    "directions": "Anfahrt",
    "divider": "Trenner",
    "document": "Dokument zum Herunterladen",
    "donation": "Spendenaufruf",
    "downloads": "Download-Liste",
    "event": "Hervorgehobener Termin",
    "event_list": "Termine einer Art",
    "facts": "Zahlen auf einen Blick",
    "faq": "Häufige Fragen",
    "hours": "Öffnungs- und Trainingszeiten",
    "images": "Bilder",
    "join": "Mitglied werden",
    "live_facts": "Zahlen aus HUBIplan",
    "matches": "Spiele am Wochenende",
    "partners": "Partner und Sponsoren",
    "posts": "Neueste Beiträge",
    "program": "Programm",
    "quote": "Zitat",
    "table": "Tabelle",
    "team": "Mannschaft",
    "text": "Text",
    "text_image": "Text mit Bild",
    "tiles": "Kacheln",
    "timeline": "Zeitstrahl",
    "unit_honors": "Würdenträger einer Untereinheit",
    "video": "Video als Link"
   },
   "home_labels": {
    "body": "Text der Seite",
    "contact": "Kontakt",
    "events": "Nächste Termine",
    "follow": "Folgt uns",
    "homepage": "Eigene Homepage",
    "honors": "Würdenträger",
    "news": "Aktuelles (Beiträge)"
   },
   "home_needs_block": {
    "contact": "board",
    "events": "events",
    "follow": "social",
    "honors": "honors",
    "news": "posts"
   },
   "menu_items": [
    {
     "default_label": "Aktuelles",
     "heading": false,
     "hint": "eigene Beiträge und Beiträge aus Instagram und Facebook (lokal gespeichert)",
     "key": "posts",
     "label": "Aktuelles",
     "parent": null,
     "renamable": true,
     "toggle": "posts",
     "url": null
    },
    {
     "default_label": "Termine",
     "heading": false,
     "hint": "mit Kalender-Abo",
     "key": "events",
     "label": "Termine",
     "parent": null,
     "renamable": true,
     "toggle": "events",
     "url": null
    },
    {
     "default_label": "Verein",
     "heading": true,
     "hint": "Überschrift ohne eigene Seite",
     "key": "group:club",
     "label": "Verein",
     "parent": null,
     "renamable": true,
     "toggle": null,
     "url": null
    },
    {
     "default_label": "Vorstand",
     "heading": false,
     "hint": "Vorstand und Ansprechpartner",
     "key": "board",
     "label": "Vorstand",
     "parent": "group:club",
     "renamable": true,
     "toggle": "board",
     "url": null
    },
    {
     "default_label": "Mitglieder",
     "heading": true,
     "hint": "Überschrift mit den Mitgliederlisten je Mitgliedsart",
     "key": "members",
     "label": "Mitglieder",
     "parent": null,
     "renamable": true,
     "toggle": "members",
     "url": null
    },
    {
     "default_label": "aktiv",
     "heading": false,
     "hint": "Mitgliederliste dieser Mitgliedsart",
     "key": "membertype:1320",
     "label": "aktiv",
     "parent": "members",
     "renamable": true,
     "toggle": "membertype:1320",
     "url": null
    },
    {
     "default_label": "passiv",
     "heading": false,
     "hint": "Mitgliederliste dieser Mitgliedsart",
     "key": "membertype:1321",
     "label": "passiv",
     "parent": "members",
     "renamable": true,
     "toggle": "membertype:1321",
     "url": null
    },
    {
     "default_label": "Ehrenmitglied",
     "heading": false,
     "hint": "Mitgliederliste dieser Mitgliedsart",
     "key": "membertype:1322",
     "label": "Ehrenmitglied",
     "parent": "members",
     "renamable": true,
     "toggle": "membertype:1322",
     "url": null
    },
    {
     "default_label": "Jungschütze",
     "heading": false,
     "hint": "Mitgliederliste dieser Mitgliedsart",
     "key": "membertype:1323",
     "label": "Jungschütze",
     "parent": "members",
     "renamable": true,
     "toggle": "membertype:1323",
     "url": null
    },
    {
     "default_label": "In Gedenken",
     "heading": false,
     "hint": "verstorbene Mitglieder mit Todesjahr; Einleitung unter Webseite › Texte",
     "key": "memorial",
     "label": "In Gedenken",
     "parent": "members",
     "renamable": true,
     "toggle": "memorial",
     "url": null
    },
    {
     "default_label": "Korps",
     "heading": false,
     "hint": "Seiten der Untereinheiten",
     "key": "units",
     "label": "Korps",
     "parent": "group:club",
     "renamable": true,
     "toggle": "units",
     "url": null
    },
    {
     "default_label": "Würdenträger",
     "heading": true,
     "hint": "Überschrift mit den Würden und Ehrungen",
     "key": "honors",
     "label": "Würdenträger",
     "parent": null,
     "renamable": true,
     "toggle": "honors",
     "url": null
    },
    {
     "default_label": "Schützenkönige",
     "heading": false,
     "hint": "Würde",
     "key": "dignity:180",
     "label": "Schützenkönige",
     "parent": "honors",
     "renamable": false,
     "toggle": "dignity:180",
     "url": null
    },
    {
     "default_label": "Jungschützenkönige",
     "heading": false,
     "hint": "Würde",
     "key": "dignity:181",
     "label": "Jungschützenkönige",
     "parent": "honors",
     "renamable": false,
     "toggle": "dignity:181",
     "url": null
    },
    {
     "default_label": "Schülerprinz",
     "heading": false,
     "hint": "Würde",
     "key": "dignity:182",
     "label": "Schülerprinz",
     "parent": "honors",
     "renamable": false,
     "toggle": "dignity:182",
     "url": null
    },
    {
     "default_label": "Ehrungen",
     "heading": false,
     "hint": "Ehrungen und ihre Träger",
     "key": "honorary",
     "label": "Ehrungen",
     "parent": "honors",
     "renamable": true,
     "toggle": "honorary",
     "url": null
    },
    {
     "default_label": "Ergebnisse",
     "heading": false,
     "hint": "Wettbewerbe mit „auf der Webseite“, Reihen und Wanderpokale",
     "key": "results",
     "label": "Ergebnisse",
     "parent": null,
     "renamable": true,
     "toggle": "results",
     "url": null
    },
    {
     "default_label": "Galerie",
     "heading": false,
     "hint": "Fotoalben unter Webseite › Galerie",
     "key": "gallery",
     "label": "Galerie",
     "parent": null,
     "renamable": true,
     "toggle": "gallery",
     "url": null
    },
    {
     "default_label": "Geschichte",
     "heading": true,
     "hint": "Überschrift ohne eigene Seite",
     "key": "group:history",
     "label": "Geschichte",
     "parent": null,
     "renamable": true,
     "toggle": null,
     "url": null
    },
    {
     "default_label": "Chronik",
     "heading": false,
     "hint": "Textseite zur Geschichte des Vereins (Webseite › Texte)",
     "key": "history",
     "label": "Chronik",
     "parent": "group:history",
     "renamable": true,
     "toggle": "history",
     "url": null
    },
    {
     "default_label": "Ämter",
     "heading": false,
     "hint": "heutige und frühere Inhaber der Rollen mit „unter Ämter zeigen“",
     "key": "offices",
     "label": "Ämter",
     "parent": "group:history",
     "renamable": true,
     "toggle": "offices",
     "url": null
    },
    {
     "default_label": "Repertoire",
     "heading": false,
     "hint": "Stücke aus dem Notenarchiv mit „im Repertoire auf der Webseite“",
     "key": "repertoire",
     "label": "Repertoire",
     "parent": null,
     "renamable": true,
     "toggle": "repertoire",
     "url": null
    },
    {
     "default_label": "Presse",
     "heading": false,
     "hint": "Pressespiegel: Zeitungsartikel als PDF oder Bild (Webseite › Dokumente)",
     "key": "press",
     "label": "Presse",
     "parent": null,
     "renamable": true,
     "toggle": "press",
     "url": null
    },
    {
     "default_label": "Belegung",
     "heading": false,
     "hint": "Infrastruktur und Material, deren Buchungskalender „auf der Webseite“ zeigt",
     "key": "bookings",
     "label": "Belegung",
     "parent": null,
     "renamable": true,
     "toggle": "bookings",
     "url": null
    },
    {
     "default_label": "Chronik",
     "heading": false,
     "hint": "eigene Textseite",
     "key": "page:97",
     "label": "Chronik",
     "parent": null,
     "renamable": false,
     "toggle": null,
     "url": null
    },
    {
     "default_label": "Biwak",
     "heading": false,
     "hint": "Veranstaltungsseite · noch nicht veröffentlicht",
     "key": "page:98",
     "label": "Biwak",
     "parent": null,
     "renamable": false,
     "toggle": null,
     "url": null
    },
    {
     "default_label": "Dokumente",
     "heading": false,
     "hint": "Satzung, Beitragsordnung, Gründungsurkunde und eigene Dokumente",
     "key": "statutes",
     "label": "Dokumente",
     "parent": "group:club",
     "renamable": true,
     "toggle": "statutes",
     "url": null
    },
    {
     "default_label": "Kontakt",
     "heading": false,
     "hint": "Kontaktformular",
     "key": "contact",
     "label": "Kontakt",
     "parent": null,
     "renamable": true,
     "toggle": "contact",
     "url": null
    },
    {
     "default_label": "Mitglied werden",
     "heading": false,
     "hint": "Online-Mitgliedsantrag (Mitglieder › Online-Antrag einschalten)",
     "key": "join",
     "label": "Mitglied werden",
     "parent": null,
     "renamable": true,
     "toggle": "join",
     "url": null
    }
   ],
   "palette": [
    {
     "color": "#14365d",
     "name": "",
     "on_color": "#ffffff",
     "use": ""
    },
    {
     "color": "#c8a13a",
     "name": "",
     "on_color": "#1d2421",
     "use": ""
    }
   ],
   "units": [
    {
     "id": 5894,
     "name": "Grenadierkorps"
    },
    {
     "id": 5895,
     "name": "Grenadierzug Eichenlaub"
    },
    {
     "id": 5896,
     "name": "Grenadierzug Treue Kameraden"
    },
    {
     "id": 5897,
     "name": "Grenadierzug Frohsinn"
    },
    {
     "id": 5898,
     "name": "Jägerkorps"
    },
    {
     "id": 5899,
     "name": "Jägerzug Grünröcke"
    },
    {
     "id": 5900,
     "name": "Jägerzug Waldeslust"
    },
    {
     "id": 5901,
     "name": "Jägerzug Hörnerklang"
    },
    {
     "id": 5902,
     "name": "Jägerzug Edelweiß"
    },
    {
     "id": 5903,
     "name": "Schützenlust"
    },
    {
     "id": 5904,
     "name": "Zug Fröhliche Runde"
    },
    {
     "id": 5905,
     "name": "Zug Gut Schuss"
    },
    {
     "id": 5906,
     "name": "Artilleriekorps"
    },
    {
     "id": 5907,
     "name": "Batterie Donnerhall"
    },
    {
     "id": 5908,
     "name": "Batterie Pulverdampf"
    },
    {
     "id": 5909,
     "name": "Reiterkorps"
    },
    {
     "id": 5910,
     "name": "Reiterzug Steigbügel"
    },
    {
     "id": 5911,
     "name": "Reiterzug Hufeisen"
    },
    {
     "id": 5912,
     "name": "Scheibenschützen"
    },
    {
     "id": 5913,
     "name": "Zug Ins Schwarze"
    },
    {
     "id": 5914,
     "name": "Zug Zehner"
    },
    {
     "id": 5915,
     "name": "Tambourkorps Musterstadt"
    },
    {
     "id": 5916,
     "name": "Jugendgruppe"
    }
   ]
  },
  "units": [
   {
    "id": 5894,
    "name": "Grenadierkorps"
   },
   {
    "id": 5895,
    "name": "Grenadierzug Eichenlaub"
   },
   {
    "id": 5896,
    "name": "Grenadierzug Treue Kameraden"
   },
   {
    "id": 5897,
    "name": "Grenadierzug Frohsinn"
   },
   {
    "id": 5898,
    "name": "Jägerkorps"
   },
   {
    "id": 5899,
    "name": "Jägerzug Grünröcke"
   },
   {
    "id": 5900,
    "name": "Jägerzug Waldeslust"
   },
   {
    "id": 5901,
    "name": "Jägerzug Hörnerklang"
   },
   {
    "id": 5902,
    "name": "Jägerzug Edelweiß"
   },
   {
    "id": 5903,
    "name": "Schützenlust"
   },
   {
    "id": 5904,
    "name": "Zug Fröhliche Runde"
   },
   {
    "id": 5905,
    "name": "Zug Gut Schuss"
   },
   {
    "id": 5906,
    "name": "Artilleriekorps"
   },
   {
    "id": 5907,
    "name": "Batterie Donnerhall"
   },
   {
    "id": 5908,
    "name": "Batterie Pulverdampf"
   },
   {
    "id": 5909,
    "name": "Reiterkorps"
   },
   {
    "id": 5910,
    "name": "Reiterzug Steigbügel"
   },
   {
    "id": 5911,
    "name": "Reiterzug Hufeisen"
   },
   {
    "id": 5912,
    "name": "Scheibenschützen"
   },
   {
    "id": 5913,
    "name": "Zug Ins Schwarze"
   },
   {
    "id": 5914,
    "name": "Zug Zehner"
   },
   {
    "id": 5915,
    "name": "Tambourkorps Musterstadt"
   },
   {
    "id": 5916,
    "name": "Jugendgruppe"
   }
  ]
 }
]

export const webseite: (WebsiteData)[] = [
 {
  "block_hints": {
   "board": "Vorstand und Ansprechpartner",
   "bookings": "Infrastruktur und Material, deren Buchungskalender „auf der Webseite“ zeigt",
   "contact": "Kontaktformular",
   "events": "mit Kalender-Abo",
   "gallery": "Fotoalben unter Webseite › Galerie",
   "history": "Textseite zur Geschichte des Vereins (Webseite › Texte)",
   "honors": "aktuelle und frühere Würdenträger",
   "join": "Online-Mitgliedsantrag (Mitglieder › Online-Antrag einschalten)",
   "members": "Überschrift mit den Mitgliederlisten je Mitgliedsart",
   "memorial": "verstorbene Mitglieder mit Todesjahr; Einleitung unter Webseite › Texte",
   "offices": "heutige und frühere Inhaber der Rollen mit „unter Ämter zeigen“",
   "posts": "eigene Beiträge und Beiträge aus Instagram und Facebook (lokal gespeichert)",
   "press": "Pressespiegel: Zeitungsartikel als PDF oder Bild (Webseite › Dokumente)",
   "repertoire": "Stücke aus dem Notenarchiv mit „im Repertoire auf der Webseite“",
   "results": "Wettbewerbe mit „auf der Webseite“, Reihen und Wanderpokale",
   "search": "Lupe im Menü: sucht in allen öffentlichen Texten, Alben und Terminen",
   "social": "oben im Kopf, auf dem Handy im Menü",
   "statutes": "Satzung, Beitragsordnung, Gründungsurkunde und eigene Dokumente",
   "units": "Seiten der Untereinheiten"
  },
  "block_labels": {
   "board": "Vorstand",
   "bookings": "Belegung",
   "contact": "Kontakt",
   "events": "Termine",
   "gallery": "Galerie",
   "history": "Chronik",
   "honors": "Würdenträger",
   "join": "Mitglied werden",
   "members": "Mitglieder",
   "memorial": "In Gedenken",
   "offices": "Ämter",
   "posts": "Aktuelles",
   "press": "Presse",
   "repertoire": "Repertoire",
   "results": "Ergebnisse",
   "search": "Suche",
   "social": "Social-Media-Symbole",
   "statutes": "Dokumente",
   "units": "Korps"
  },
  "can_edit_content": true,
  "can_edit_home_content": true,
  "can_import_designs": true,
  "can_manage": true,
  "can_sort_units": true,
  "designs": [
   {
    "hint": "Heller Kopf mit farbiger Linie, Menü als Knöpfe in der Vereinsfarbe, Karten mit Schatten.",
    "key": "classic",
    "label": "Klassisch",
    "package": false,
    "roles": [
     {
      "default": 0,
      "gradient": true,
      "key": "header",
      "label": "Kopf"
     },
     {
      "default": 1,
      "gradient": false,
      "key": "nav",
      "label": "Menü (Leiste oder Markierung)"
     },
     {
      "default": 1,
      "gradient": true,
      "key": "line",
      "label": "Zierlinien"
     },
     {
      "default": 0,
      "gradient": true,
      "key": "footer",
      "label": "Fuß"
     },
     {
      "default": 0,
      "gradient": false,
      "key": "date",
      "label": "Datumsfeld bei Terminen"
     },
     {
      "common": true,
      "default": null,
      "gradient": false,
      "key": "text",
      "label": "Fließtext"
     },
     {
      "common": true,
      "default": null,
      "gradient": false,
      "key": "muted",
      "label": "Sekundärtext"
     },
     {
      "common": true,
      "default": null,
      "gradient": false,
      "key": "surface",
      "label": "Flächen (Karten, Tabellenzeilen)"
     },
     {
      "common": true,
      "default": null,
      "gradient": false,
      "key": "background",
      "label": "Seitenhintergrund"
     },
     {
      "common": true,
      "default": null,
      "gradient": false,
      "key": "headings",
      "label": "Überschriften"
     },
     {
      "common": true,
      "default": null,
      "gradient": false,
      "key": "buttons",
      "label": "Knöpfe"
     }
    ],
    "sketch": "classic"
   },
   {
    "hint": "Wappen groß und mittig, Menüleiste mit Zierlinien, Überschriften mit Serifen.",
    "key": "festive",
    "label": "Festlich",
    "package": false,
    "roles": [
     {
      "default": 0,
      "gradient": true,
      "key": "header",
      "label": "Kopf"
     },
     {
      "default": 1,
      "gradient": false,
      "key": "nav",
      "label": "Menü (Leiste oder Markierung)"
     },
     {
      "default": 1,
      "gradient": true,
      "key": "line",
      "label": "Zierlinien"
     },
     {
      "default": 0,
      "gradient": true,
      "key": "footer",
      "label": "Fuß"
     },
     {
      "default": 2,
      "gradient": false,
      "key": "date",
      "label": "Datumsfeld bei Terminen"
     },
     {
      "common": true,
      "default": null,
      "gradient": false,
      "key": "text",
      "label": "Fließtext"
     },
     {
      "common": true,
      "default": null,
      "gradient": false,
      "key": "muted",
      "label": "Sekundärtext"
     },
     {
      "common": true,
      "default": null,
      "gradient": false,
      "key": "surface",
      "label": "Flächen (Karten, Tabellenzeilen)"
     },
     {
      "common": true,
      "default": null,
      "gradient": false,
      "key": "background",
      "label": "Seitenhintergrund"
     },
     {
      "common": true,
      "default": null,
      "gradient": false,
      "key": "headings",
      "label": "Überschriften"
     },
     {
      "common": true,
      "default": null,
      "gradient": false,
      "key": "buttons",
      "label": "Knöpfe"
     }
    ],
    "sketch": "festive"
   },
   {
    "hint": "Menü senkrecht in einer Leiste links, auf dem Handy schmaler Kopf.",
    "key": "sidebar",
    "label": "Seitenleiste",
    "package": false,
    "roles": [
     {
      "default": 0,
      "gradient": true,
      "key": "header",
      "label": "Kopf"
     },
     {
      "default": 1,
      "gradient": false,
      "key": "nav",
      "label": "Menü (Leiste oder Markierung)"
     },
     {
      "default": 1,
      "gradient": true,
      "key": "line",
      "label": "Zierlinien"
     },
     {
      "default": "light",
      "gradient": true,
      "key": "footer",
      "label": "Fuß"
     },
     {
      "default": 0,
      "gradient": false,
      "key": "date",
      "label": "Datumsfeld bei Terminen"
     },
     {
      "common": true,
      "default": null,
      "gradient": false,
      "key": "text",
      "label": "Fließtext"
     },
     {
      "common": true,
      "default": null,
      "gradient": false,
      "key": "muted",
      "label": "Sekundärtext"
     },
     {
      "common": true,
      "default": null,
      "gradient": false,
      "key": "surface",
      "label": "Flächen (Karten, Tabellenzeilen)"
     },
     {
      "common": true,
      "default": null,
      "gradient": false,
      "key": "background",
      "label": "Seitenhintergrund"
     },
     {
      "common": true,
      "default": null,
      "gradient": false,
      "key": "headings",
      "label": "Überschriften"
     },
     {
      "common": true,
      "default": null,
      "gradient": false,
      "key": "buttons",
      "label": "Knöpfe"
     }
    ],
    "sketch": "sidebar"
   },
   {
    "hint": "Heller Kopf, großes Titelbild mit dem Namen, Startseite in farbigen Bändern.",
    "key": "stage",
    "label": "Bühne",
    "package": false,
    "roles": [
     {
      "default": "light",
      "gradient": true,
      "key": "header",
      "label": "Kopf"
     },
     {
      "default": 0,
      "gradient": false,
      "key": "nav",
      "label": "Menü (Leiste oder Markierung)"
     },
     {
      "default": 1,
      "gradient": true,
      "key": "line",
      "label": "Zierlinien"
     },
     {
      "default": 0,
      "gradient": true,
      "key": "footer",
      "label": "Fuß"
     },
     {
      "default": 0,
      "gradient": true,
      "key": "band",
      "label": "Farbband"
     },
     {
      "default": 2,
      "gradient": true,
      "key": "band2",
      "label": "zweites Farbband"
     },
     {
      "default": 1,
      "gradient": false,
      "key": "date",
      "label": "Datumsfeld bei Terminen"
     },
     {
      "common": true,
      "default": null,
      "gradient": false,
      "key": "text",
      "label": "Fließtext"
     },
     {
      "common": true,
      "default": null,
      "gradient": false,
      "key": "muted",
      "label": "Sekundärtext"
     },
     {
      "common": true,
      "default": null,
      "gradient": false,
      "key": "surface",
      "label": "Flächen (Karten, Tabellenzeilen)"
     },
     {
      "common": true,
      "default": null,
      "gradient": false,
      "key": "background",
      "label": "Seitenhintergrund"
     },
     {
      "common": true,
      "default": null,
      "gradient": false,
      "key": "headings",
      "label": "Überschriften"
     },
     {
      "common": true,
      "default": null,
      "gradient": false,
      "key": "buttons",
      "label": "Knöpfe"
     }
    ],
    "sketch": "stage"
   },
   {
    "hint": "Kontaktleiste oben, Menü als Reiter, Startseite in zwei Spalten.",
    "key": "newspaper",
    "label": "Zeitung",
    "package": false,
    "roles": [
     {
      "default": 0,
      "gradient": true,
      "key": "header",
      "label": "Kopf"
     },
     {
      "default": 1,
      "gradient": false,
      "key": "nav",
      "label": "Menü (Leiste oder Markierung)"
     },
     {
      "default": 2,
      "gradient": true,
      "key": "line",
      "label": "Zierlinien"
     },
     {
      "default": "dark",
      "gradient": true,
      "key": "footer",
      "label": "Fuß"
     },
     {
      "default": 0,
      "gradient": false,
      "key": "date",
      "label": "Datumsfeld bei Terminen"
     },
     {
      "common": true,
      "default": null,
      "gradient": false,
      "key": "text",
      "label": "Fließtext"
     },
     {
      "common": true,
      "default": null,
      "gradient": false,
      "key": "muted",
      "label": "Sekundärtext"
     },
     {
      "common": true,
      "default": null,
      "gradient": false,
      "key": "surface",
      "label": "Flächen (Karten, Tabellenzeilen)"
     },
     {
      "common": true,
      "default": null,
      "gradient": false,
      "key": "background",
      "label": "Seitenhintergrund"
     },
     {
      "common": true,
      "default": null,
      "gradient": false,
      "key": "headings",
      "label": "Überschriften"
     },
     {
      "common": true,
      "default": null,
      "gradient": false,
      "key": "buttons",
      "label": "Knöpfe"
     }
    ],
    "sketch": "newspaper"
   },
   {
    "hint": "Weißer Kopf, Menü als Text, viel Weißraum, flache Karten, große Fotos.",
    "key": "simple",
    "label": "Schlicht modern",
    "package": false,
    "roles": [
     {
      "default": 0,
      "gradient": true,
      "key": "header",
      "label": "Kopf"
     },
     {
      "default": 0,
      "gradient": false,
      "key": "nav",
      "label": "Menü (Leiste oder Markierung)"
     },
     {
      "default": 1,
      "gradient": true,
      "key": "line",
      "label": "Zierlinien"
     },
     {
      "default": "light",
      "gradient": true,
      "key": "footer",
      "label": "Fuß"
     },
     {
      "default": 0,
      "gradient": false,
      "key": "date",
      "label": "Datumsfeld bei Terminen"
     },
     {
      "common": true,
      "default": null,
      "gradient": false,
      "key": "text",
      "label": "Fließtext"
     },
     {
      "common": true,
      "default": null,
      "gradient": false,
      "key": "muted",
      "label": "Sekundärtext"
     },
     {
      "common": true,
      "default": null,
      "gradient": false,
      "key": "surface",
      "label": "Flächen (Karten, Tabellenzeilen)"
     },
     {
      "common": true,
      "default": null,
      "gradient": false,
      "key": "background",
      "label": "Seitenhintergrund"
     },
     {
      "common": true,
      "default": null,
      "gradient": false,
      "key": "headings",
      "label": "Überschriften"
     },
     {
      "common": true,
      "default": null,
      "gradient": false,
      "key": "buttons",
      "label": "Knöpfe"
     }
    ],
    "sketch": "simple"
   },
   {
    "hint": "Dunkler Kopf und Fuß, Startseite in Bändern der Vereinsfarbe, kräftige Überschriften.",
    "key": "bold",
    "label": "Kräftig dunkel",
    "package": false,
    "roles": [
     {
      "default": "dark",
      "gradient": true,
      "key": "header",
      "label": "Kopf"
     },
     {
      "default": 1,
      "gradient": false,
      "key": "nav",
      "label": "Menü (Leiste oder Markierung)"
     },
     {
      "default": 1,
      "gradient": true,
      "key": "line",
      "label": "Zierlinien"
     },
     {
      "default": "dark",
      "gradient": true,
      "key": "footer",
      "label": "Fuß"
     },
     {
      "default": 0,
      "gradient": true,
      "key": "band",
      "label": "Farbband"
     },
     {
      "default": 1,
      "gradient": true,
      "key": "band2",
      "label": "zweites Farbband"
     },
     {
      "default": 0,
      "gradient": false,
      "key": "date",
      "label": "Datumsfeld bei Terminen"
     },
     {
      "common": true,
      "default": null,
      "gradient": false,
      "key": "text",
      "label": "Fließtext"
     },
     {
      "common": true,
      "default": null,
      "gradient": false,
      "key": "muted",
      "label": "Sekundärtext"
     },
     {
      "common": true,
      "default": null,
      "gradient": false,
      "key": "surface",
      "label": "Flächen (Karten, Tabellenzeilen)"
     },
     {
      "common": true,
      "default": null,
      "gradient": false,
      "key": "background",
      "label": "Seitenhintergrund"
     },
     {
      "common": true,
      "default": null,
      "gradient": false,
      "key": "headings",
      "label": "Überschriften"
     },
     {
      "common": true,
      "default": null,
      "gradient": false,
      "key": "buttons",
      "label": "Knöpfe"
     }
    ],
    "sketch": "bold"
   },
   {
    "hint": "Wappen links mit Name und Zusatzzeile, Menüleiste in Vereinsfarbe, Fuß mit Wappen.",
    "key": "club",
    "label": "Verein klassisch",
    "package": false,
    "roles": [
     {
      "default": 0,
      "gradient": true,
      "key": "header",
      "label": "Kopf"
     },
     {
      "default": 0,
      "gradient": false,
      "key": "nav",
      "label": "Menü (Leiste oder Markierung)"
     },
     {
      "default": 1,
      "gradient": true,
      "key": "line",
      "label": "Zierlinien"
     },
     {
      "default": 0,
      "gradient": true,
      "key": "footer",
      "label": "Fuß"
     },
     {
      "default": 0,
      "gradient": false,
      "key": "date",
      "label": "Datumsfeld bei Terminen"
     },
     {
      "common": true,
      "default": null,
      "gradient": false,
      "key": "text",
      "label": "Fließtext"
     },
     {
      "common": true,
      "default": null,
      "gradient": false,
      "key": "muted",
      "label": "Sekundärtext"
     },
     {
      "common": true,
      "default": null,
      "gradient": false,
      "key": "surface",
      "label": "Flächen (Karten, Tabellenzeilen)"
     },
     {
      "common": true,
      "default": null,
      "gradient": false,
      "key": "background",
      "label": "Seitenhintergrund"
     },
     {
      "common": true,
      "default": null,
      "gradient": false,
      "key": "headings",
      "label": "Überschriften"
     },
     {
      "common": true,
      "default": null,
      "gradient": false,
      "key": "buttons",
      "label": "Knöpfe"
     }
    ],
    "sketch": "club"
   }
  ],
  "designs_platform": false,
  "gradients": [],
  "has_parent_units": false,
  "home_choices": {
   "albums": [
    {
     "id": 22,
     "title": "Schützenfest"
    },
    {
     "id": 23,
     "title": "Umzug"
    }
   ],
   "categories": [
    {
     "id": 213,
     "name": "Fest"
    },
    {
     "id": 216,
     "name": "Geselliges"
    },
    {
     "id": 215,
     "name": "Schießen"
    },
    {
     "id": 214,
     "name": "Umzug"
    },
    {
     "id": 212,
     "name": "Versammlung"
    }
   ],
   "competitions": [
    {
     "date": "2026-12-22",
     "id": 48,
     "title": "Vogelschießen"
    },
    {
     "date": "2026-05-16",
     "id": 46,
     "title": "Korpspokalschießen 2026"
    },
    {
     "date": "2025-05-16",
     "id": 45,
     "title": "Korpspokalschießen 2025"
    }
   ],
   "documents": [],
   "events": [
    {
     "external": false,
     "id": 725,
     "starts_at": "2027-05-23T10:00:00Z",
     "title": "Biwak"
    },
    {
     "external": false,
     "id": 723,
     "starts_at": "2027-06-20T12:00:00Z",
     "title": "Königsschießen"
    },
    {
     "external": false,
     "id": 721,
     "starts_at": "2027-07-10T22:00:00Z",
     "title": "Schützenfest"
    }
   ],
   "live_facts": {
    "members": "Mitglieder",
    "units": "Untereinheiten",
    "years": "Jahre Vereinsgeschichte"
   },
   "places": [
    {
     "id": 56,
     "name": "Schützenhaus"
    },
    {
     "id": 58,
     "name": "Schützenhaus, Luftgewehrstand"
    },
    {
     "id": 57,
     "name": "Schützenhaus, Saal"
    }
   ],
   "roles": [
    {
     "id": 4090,
     "name": "Präsident"
    },
    {
     "id": 4091,
     "name": "Vizepräsident"
    },
    {
     "id": 4092,
     "name": "Oberst"
    },
    {
     "id": 4093,
     "name": "Geschäftsführer"
    },
    {
     "id": 4094,
     "name": "Schatzmeister"
    }
   ],
   "teams": [
    {
     "id": 26,
     "league": "Kreisoberliga",
     "name": "Luftgewehr 1"
    }
   ],
   "units": [
    {
     "id": 5894,
     "name": "Grenadierkorps"
    },
    {
     "id": 5895,
     "name": "Grenadierzug Eichenlaub"
    },
    {
     "id": 5896,
     "name": "Grenadierzug Treue Kameraden"
    },
    {
     "id": 5897,
     "name": "Grenadierzug Frohsinn"
    },
    {
     "id": 5898,
     "name": "Jägerkorps"
    },
    {
     "id": 5899,
     "name": "Jägerzug Grünröcke"
    },
    {
     "id": 5900,
     "name": "Jägerzug Waldeslust"
    },
    {
     "id": 5901,
     "name": "Jägerzug Hörnerklang"
    },
    {
     "id": 5902,
     "name": "Jägerzug Edelweiß"
    },
    {
     "id": 5903,
     "name": "Schützenlust"
    },
    {
     "id": 5904,
     "name": "Zug Fröhliche Runde"
    },
    {
     "id": 5905,
     "name": "Zug Gut Schuss"
    },
    {
     "id": 5906,
     "name": "Artilleriekorps"
    },
    {
     "id": 5907,
     "name": "Batterie Donnerhall"
    },
    {
     "id": 5908,
     "name": "Batterie Pulverdampf"
    },
    {
     "id": 5909,
     "name": "Reiterkorps"
    },
    {
     "id": 5910,
     "name": "Reiterzug Steigbügel"
    },
    {
     "id": 5911,
     "name": "Reiterzug Hufeisen"
    },
    {
     "id": 5912,
     "name": "Scheibenschützen"
    },
    {
     "id": 5913,
     "name": "Zug Ins Schwarze"
    },
    {
     "id": 5914,
     "name": "Zug Zehner"
    },
    {
     "id": 5915,
     "name": "Tambourkorps Musterstadt"
    },
    {
     "id": 5916,
     "name": "Jugendgruppe"
    }
   ]
  },
  "home_hints": {
   "carousel": "Fotos zum Willkommenstext; bei einem Foto das Titelbild",
   "events": "die nächsten drei öffentlichen Termine",
   "facebook": "neueste Beiträge, sobald ein Kanal verbunden ist",
   "greeting": "Überschrift und Text unter Webseite › Texte",
   "honors": "die aktuellen Würdenträger",
   "instagram": "neueste Beiträge, sobald ein Kanal verbunden ist",
   "results": "die neuesten Wettbewerbe mit den Siegern, live mit Zwischenstand",
   "units": "Kacheln mit Links zu den Seiten der Untereinheiten"
  },
  "home_kind_hints": {
   "accordion": "Überschriften mit Text zum Aufklappen",
   "album": "vier bis acht Bilder aus einem Album der Galerie",
   "albums": "die ersten Alben der Galerie als Kacheln",
   "app": "Knopf zum Mitgliederbereich, QR-Code und Hinweis auf die App",
   "banner": "ein breites Bild, auf Wunsch mit einer Zeile darauf",
   "buttons": "ein bis drei Knöpfe zu Seiten, zum Kontakt oder nach außen",
   "callout": "farbiger Kasten für Info, Achtung oder Erfolg",
   "chronicle": "die neuesten Einträge der Zeitleiste",
   "columns": "zwei Textblöcke nebeneinander",
   "competition": "Sieger und Stand eines bestimmten Wettbewerbs",
   "contacts": "ein bis vier Rollen mit Foto, Name und „Nachricht schreiben“",
   "countdown": "Tage, Stunden, Minuten und Sekunden bis zu einem Termin oder Zeitpunkt",
   "directions": "Anschrift eines Orts mit „Route planen“",
   "divider": "Linie oder Abstand zwischen Abschnitten",
   "document": "eine Datei aus Webseite › Dokumente als Knopf",
   "donation": "Spendenzweck, Bankverbindung und auf Wunsch ein Fortschrittsbalken",
   "downloads": "mehrere Dateien aus Webseite › Dokumente als Liste",
   "event": "ein Termin groß mit „noch N Tage“, bei öffentlicher Anmeldung mit Preisen und Anmeldeknopf; verschwindet danach",
   "event_list": "die nächsten Termine einer Kategorie",
   "facts": "zwei bis sechs Zahlen mit kurzem Text",
   "faq": "Fragen mit Antworten zum Aufklappen",
   "hours": "Wochentage mit Uhrzeiten, z. B. für Training oder Probe",
   "images": "ein bis acht eigene Bilder mit Bildunterschrift",
   "join": "kurzer Werbetext mit Knopf zum Online-Mitgliedsantrag",
   "live_facts": "Mitgliederzahl, Jahre seit der Gründung und Untereinheiten, immer aktuell",
   "matches": "alle Spiele der Mannschaften von Freitag bis Sonntag, mit Ergebnis",
   "partners": "Logos mit Link, z. B. Unterstützer und Sponsoren",
   "posts": "die neuesten eigenen Beiträge und die aus Instagram und Facebook",
   "program": "Ablauf einer Veranstaltung mit Tagen und Uhrzeiten",
   "quote": "ein kurzer Text mit Namen",
   "table": "eine einfache Tabelle mit Kopfzeile",
   "team": "Liga, Trainingszeiten, nächste Spiele und letzte Ergebnisse einer Mannschaft",
   "text": "Überschrift und Text",
   "text_image": "Überschrift, Text und ein Bild daneben, darüber oder darunter",
   "tiles": "zwei bis sechs Kacheln mit Bild, Titel, Ziel und auf Wunsch einem Knopf",
   "timeline": "eigene Stationen mit Zeitangabe und Text",
   "unit_honors": "die aktuellen Würdenträger einer Untereinheit",
   "video": "Vorschaubild mit Link zum Video, ohne Einbettung"
  },
  "home_kind_needs_block": {
   "album": "gallery",
   "albums": "gallery",
   "chronicle": "history",
   "event": "events",
   "event_list": "events",
   "join": "join",
   "posts": "posts",
   "unit_honors": "honors"
  },
  "home_kinds": {
   "accordion": "Aufklappbare Abschnitte",
   "album": "Album-Auszug",
   "albums": "Galerie-Übersicht",
   "app": "Mitgliederbereich und App",
   "banner": "Banner",
   "buttons": "Knopfleiste",
   "callout": "Hinweis-Kasten",
   "chronicle": "Auszug aus der Chronik",
   "columns": "Zwei Spalten",
   "competition": "Ergebnisse eines Wettbewerbs",
   "contacts": "Ansprechpartner",
   "countdown": "Countdown",
   "directions": "Anfahrt",
   "divider": "Trenner",
   "document": "Dokument zum Herunterladen",
   "donation": "Spendenaufruf",
   "downloads": "Download-Liste",
   "event": "Hervorgehobener Termin",
   "event_list": "Termine einer Art",
   "facts": "Zahlen auf einen Blick",
   "faq": "Häufige Fragen",
   "hours": "Öffnungs- und Trainingszeiten",
   "images": "Bilder",
   "join": "Mitglied werden",
   "live_facts": "Zahlen aus HUBIplan",
   "matches": "Spiele am Wochenende",
   "partners": "Partner und Sponsoren",
   "posts": "Neueste Beiträge",
   "program": "Programm",
   "quote": "Zitat",
   "table": "Tabelle",
   "team": "Mannschaft",
   "text": "Text",
   "text_image": "Text mit Bild",
   "tiles": "Kacheln",
   "timeline": "Zeitstrahl",
   "unit_honors": "Würdenträger einer Untereinheit",
   "video": "Video als Link"
  },
  "home_labels": {
   "carousel": "Bilderkarussell",
   "events": "Nächste Termine",
   "facebook": "Facebook-Beiträge",
   "greeting": "Willkommenstext",
   "honors": "Würdenträger",
   "instagram": "Instagram-Beiträge",
   "results": "Aktuelle Ergebnisse",
   "units": "Korps"
  },
  "home_needs_block": {
   "events": "events",
   "honors": "honors",
   "results": "results",
   "units": "units"
  },
  "layout_catalog": [
   {
    "area": "board",
    "variants": [
     {
      "key": "cards",
      "label": "Karten mit Foto"
     },
     {
      "key": "list",
      "label": "Kompakte Liste"
     }
    ]
   },
   {
    "area": "events",
    "variants": [
     {
      "key": "list",
      "label": "Liste nach Monaten"
     },
     {
      "key": "calendar",
      "label": "Monatskalender"
     }
    ]
   },
   {
    "area": "units",
    "variants": [
     {
      "key": "large",
      "label": "Große Kacheln mit Wappen"
     },
     {
      "key": "small",
      "label": "Kleine Kacheln"
     },
     {
      "key": "list",
      "label": "Liste"
     }
    ]
   },
   {
    "area": "gallery",
    "variants": [
     {
      "key": "tiles",
      "label": "Kacheln"
     },
     {
      "key": "masonry",
      "label": "Mauerwerk"
     }
    ]
   }
  ],
  "module_enabled": true,
  "palette": [
   {
    "color": "#14365d",
    "name": "",
    "on_color": "#ffffff",
    "use": ""
   },
   {
    "color": "#c8a13a",
    "name": "",
    "on_color": "#1d2421",
    "use": ""
   }
  ],
  "preview_only": false,
  "style_catalog": {
   "defaults": {
    "bold": {
     "address": "formal",
     "background": "light",
     "buttons": "filled",
     "cards": "shadow",
     "carousel": "normal",
     "contact_details": true,
     "contrast": false,
     "corners": "square",
     "dark": "off",
     "date": "tile",
     "date_text": "weekday",
     "font": "system",
     "footer_founded": true,
     "footer_layout": "simple",
     "footer_name": true,
     "header_bg": "color",
     "header_height": "normal",
     "heading_align": "left",
     "heading_font": "strong",
     "heading_size": "normal",
     "headings": "plain",
     "hero": "normal",
     "hero_focus": "center",
     "hero_name": false,
     "hero_shade": "light",
     "hero_side": "page",
     "hero_stage_width": "content",
     "hero_text": "band",
     "hero_tint": "dark",
     "hero_width": "content",
     "honorary_layout": "list",
     "honors_layout": "list",
     "image_frame": false,
     "images": "cards",
     "leading": "normal",
     "line": "none",
     "logo": true,
     "logo_pos": "left",
     "long_tables": "rows",
     "motion": "off",
     "name": true,
     "nav": "text",
     "nav_active": "underline",
     "nav_case": "upper",
     "nav_group": false,
     "nav_mobile": "toggle",
     "nav_size": "normal",
     "nav_start": true,
     "page_title": "band",
     "pattern": "none",
     "pattern_strength": "faint",
     "person_cards": "normal",
     "photos": "original",
     "portrait_placeholder": "initial",
     "ranking": "table",
     "script_greeting": false,
     "search": "nav",
     "section_bg": "tinted",
     "sections": "alternate",
     "size": "normal",
     "spacing": "normal",
     "sticky": false,
     "stripes": false,
     "tile_ratio": "wide",
     "timeline_chapter": "plain",
     "title_size": "normal",
     "to_top": false,
     "unit_title": "primary",
     "width": "normal"
    },
    "classic": {
     "address": "formal",
     "background": "light",
     "buttons": "filled",
     "cards": "shadow",
     "carousel": "normal",
     "contact_details": true,
     "contrast": false,
     "dark": "off",
     "date": "tile",
     "date_text": "weekday",
     "font": "system",
     "footer": "color",
     "footer_founded": true,
     "footer_layout": "simple",
     "footer_name": true,
     "header_bg": "white",
     "header_height": "normal",
     "heading_align": "left",
     "heading_font": "text",
     "heading_size": "normal",
     "headings": "color",
     "hero": "normal",
     "hero_focus": "center",
     "hero_name": false,
     "hero_shade": "none",
     "hero_side": "page",
     "hero_stage_width": "content",
     "hero_text": "top",
     "hero_tint": "dark",
     "hero_width": "content",
     "honorary_layout": "list",
     "honors_layout": "list",
     "image_frame": false,
     "images": "cards",
     "leading": "normal",
     "logo": true,
     "logo_pos": "left",
     "long_tables": "rows",
     "motion": "off",
     "name": true,
     "nav": "buttons",
     "nav_active": "filled",
     "nav_case": "normal",
     "nav_group": false,
     "nav_mobile": "toggle",
     "nav_size": "normal",
     "nav_start": true,
     "page_title": "plain",
     "pattern": "none",
     "pattern_strength": "faint",
     "person_cards": "normal",
     "photos": "original",
     "portrait_placeholder": "initial",
     "ranking": "table",
     "script_greeting": false,
     "search": "nav",
     "section_bg": "tinted",
     "sections": "none",
     "size": "normal",
     "spacing": "normal",
     "sticky": false,
     "stripes": false,
     "tile_ratio": "wide",
     "timeline_chapter": "plain",
     "title_size": "normal",
     "to_top": false,
     "unit_title": "primary",
     "width": "normal"
    },
    "club": {
     "address": "formal",
     "background": "light",
     "buttons": "filled",
     "cards": "border",
     "carousel": "normal",
     "contact_details": true,
     "contrast": false,
     "dark": "off",
     "date": "tile",
     "date_text": "weekday",
     "font": "system",
     "footer_founded": true,
     "footer_layout": "full",
     "footer_name": true,
     "header_bg": "white",
     "header_height": "normal",
     "heading_align": "left",
     "heading_font": "elegant",
     "heading_size": "normal",
     "headings": "line",
     "hero": "normal",
     "hero_focus": "center",
     "hero_name": false,
     "hero_shade": "none",
     "hero_side": "page",
     "hero_stage_width": "content",
     "hero_text": "top",
     "hero_tint": "dark",
     "hero_width": "content",
     "honorary_layout": "list",
     "honors_layout": "list",
     "image_frame": false,
     "images": "cards",
     "leading": "normal",
     "line": "thin",
     "logo": true,
     "logo_pos": "left",
     "long_tables": "rows",
     "motion": "off",
     "name": true,
     "nav": "bar",
     "nav_active": "filled",
     "nav_case": "normal",
     "nav_group": false,
     "nav_mobile": "toggle",
     "nav_size": "normal",
     "nav_start": true,
     "page_title": "plain",
     "pattern": "none",
     "pattern_strength": "faint",
     "person_cards": "normal",
     "photos": "original",
     "portrait_placeholder": "initial",
     "ranking": "table",
     "script_greeting": false,
     "search": "nav",
     "section_bg": "tinted",
     "sections": "none",
     "size": "normal",
     "spacing": "normal",
     "sticky": false,
     "stripes": false,
     "tile_ratio": "wide",
     "timeline_chapter": "plain",
     "title_size": "normal",
     "to_top": false,
     "unit_title": "primary",
     "width": "normal"
    },
    "festive": {
     "address": "formal",
     "background": "light",
     "buttons": "filled",
     "cards": "border",
     "carousel": "normal",
     "contact_details": true,
     "contrast": false,
     "corners": "slight",
     "dark": "off",
     "date": "tile",
     "date_text": "weekday",
     "font": "system",
     "footer": "dark",
     "footer_align": "center",
     "footer_founded": true,
     "footer_layout": "simple",
     "footer_name": true,
     "header_bg": "color",
     "header_height": "high",
     "heading_align": "center",
     "heading_font": "festive",
     "heading_size": "normal",
     "hero": "normal",
     "hero_focus": "center",
     "hero_name": false,
     "hero_shade": "none",
     "hero_side": "page",
     "hero_stage_width": "content",
     "hero_text": "top",
     "hero_tint": "dark",
     "hero_width": "content",
     "honorary_layout": "list",
     "honors_layout": "list",
     "image_frame": false,
     "images": "cards",
     "leading": "normal",
     "logo": true,
     "logo_pos": "center",
     "long_tables": "rows",
     "motion": "off",
     "name": true,
     "nav": "text",
     "nav_active": "underline",
     "nav_case": "normal",
     "nav_group": false,
     "nav_mobile": "toggle",
     "nav_size": "normal",
     "nav_start": true,
     "page_title": "plain",
     "pattern": "none",
     "pattern_strength": "faint",
     "person_cards": "normal",
     "photos": "original",
     "portrait_placeholder": "initial",
     "ranking": "table",
     "script_greeting": false,
     "search": "nav",
     "section_bg": "tinted",
     "sections": "none",
     "size": "normal",
     "spacing": "normal",
     "sticky": false,
     "stripes": false,
     "tile_ratio": "wide",
     "timeline_chapter": "plain",
     "title_size": "normal",
     "to_top": false,
     "unit_title": "primary",
     "width": "normal"
    },
    "newspaper": {
     "address": "formal",
     "background": "light",
     "buttons": "filled",
     "cards": "border",
     "carousel": "normal",
     "contact_details": true,
     "contrast": false,
     "dark": "off",
     "date": "tile",
     "date_text": "weekday",
     "font": "system",
     "footer": "dark",
     "footer_founded": true,
     "footer_layout": "simple",
     "footer_name": true,
     "header_bg": "white",
     "header_height": "normal",
     "heading_align": "left",
     "heading_font": "festive",
     "heading_size": "normal",
     "headings": "line",
     "hero": "normal",
     "hero_focus": "center",
     "hero_name": false,
     "hero_shade": "none",
     "hero_text": "top",
     "hero_tint": "dark",
     "honorary_layout": "list",
     "honors_layout": "list",
     "image_frame": false,
     "images": "cards",
     "leading": "normal",
     "logo": true,
     "logo_pos": "left",
     "long_tables": "rows",
     "motion": "off",
     "name": true,
     "nav": "bar",
     "nav_active": "filled",
     "nav_case": "normal",
     "nav_group": false,
     "nav_mobile": "toggle",
     "nav_size": "normal",
     "nav_start": true,
     "page_title": "plain",
     "pattern": "none",
     "pattern_strength": "faint",
     "person_cards": "normal",
     "photos": "original",
     "portrait_placeholder": "initial",
     "ranking": "table",
     "script_greeting": false,
     "search": "nav",
     "section_bg": "tinted",
     "sections": "none",
     "size": "normal",
     "spacing": "normal",
     "sticky": false,
     "stripes": false,
     "tile_ratio": "wide",
     "timeline_chapter": "plain",
     "title_size": "normal",
     "to_top": false,
     "unit_title": "primary",
     "width": "normal"
    },
    "sidebar": {
     "address": "formal",
     "background": "light",
     "buttons": "filled",
     "cards": "border",
     "carousel": "normal",
     "contact_details": true,
     "contrast": false,
     "dark": "off",
     "date": "tile",
     "date_text": "weekday",
     "font": "system",
     "footer": "dark",
     "footer_founded": true,
     "footer_layout": "simple",
     "footer_name": true,
     "header_bg": "color",
     "heading_align": "left",
     "heading_font": "text",
     "heading_size": "normal",
     "headings": "plain",
     "hero": "normal",
     "hero_focus": "center",
     "hero_name": false,
     "hero_shade": "none",
     "hero_side": "page",
     "hero_stage_width": "content",
     "hero_text": "top",
     "hero_tint": "dark",
     "hero_width": "content",
     "honorary_layout": "list",
     "honors_layout": "list",
     "image_frame": false,
     "images": "cards",
     "leading": "normal",
     "line": "none",
     "logo": true,
     "logo_pos": "center",
     "long_tables": "rows",
     "motion": "off",
     "name": true,
     "nav_active": "underline",
     "nav_case": "normal",
     "nav_group": false,
     "nav_mobile": "toggle",
     "nav_size": "normal",
     "nav_start": true,
     "page_title": "plain",
     "pattern": "none",
     "pattern_strength": "faint",
     "person_cards": "normal",
     "photos": "original",
     "portrait_placeholder": "initial",
     "ranking": "table",
     "script_greeting": false,
     "search": "nav",
     "section_bg": "tinted",
     "sections": "none",
     "size": "normal",
     "spacing": "normal",
     "sticky": false,
     "stripes": false,
     "tile_ratio": "wide",
     "timeline_chapter": "plain",
     "title_size": "normal",
     "to_top": false,
     "unit_title": "primary",
     "width": "normal"
    },
    "simple": {
     "address": "formal",
     "background": "light",
     "buttons": "filled",
     "cards": "flat",
     "carousel": "normal",
     "contact_details": true,
     "contrast": false,
     "corners": "slight",
     "dark": "off",
     "date": "tile",
     "date_text": "weekday",
     "font": "modern",
     "footer": "light",
     "footer_founded": true,
     "footer_layout": "simple",
     "footer_name": true,
     "header_bg": "white",
     "header_height": "normal",
     "heading_align": "left",
     "heading_font": "modern",
     "heading_size": "large",
     "headings": "plain",
     "hero": "high",
     "hero_focus": "center",
     "hero_name": false,
     "hero_shade": "none",
     "hero_side": "page",
     "hero_stage_width": "content",
     "hero_text": "top",
     "hero_tint": "dark",
     "hero_width": "content",
     "honorary_layout": "list",
     "honors_layout": "list",
     "image_frame": false,
     "images": "cards",
     "leading": "normal",
     "line": "none",
     "logo": true,
     "logo_pos": "left",
     "long_tables": "rows",
     "motion": "off",
     "name": true,
     "nav": "text",
     "nav_active": "underline",
     "nav_case": "normal",
     "nav_group": false,
     "nav_mobile": "toggle",
     "nav_size": "normal",
     "nav_start": true,
     "page_title": "plain",
     "pattern": "none",
     "pattern_strength": "faint",
     "person_cards": "normal",
     "photos": "original",
     "portrait_placeholder": "initial",
     "ranking": "table",
     "script_greeting": false,
     "search": "nav",
     "section_bg": "tinted",
     "sections": "none",
     "size": "normal",
     "spacing": "generous",
     "sticky": false,
     "stripes": false,
     "tile_ratio": "wide",
     "timeline_chapter": "plain",
     "title_size": "normal",
     "to_top": false,
     "unit_title": "primary",
     "width": "normal"
    },
    "stage": {
     "address": "formal",
     "background": "light",
     "buttons": "filled",
     "cards": "border",
     "carousel": "normal",
     "contact_details": true,
     "contrast": false,
     "dark": "off",
     "date": "tile",
     "date_text": "weekday",
     "font": "system",
     "footer": "dark",
     "footer_founded": true,
     "footer_layout": "simple",
     "footer_name": true,
     "header_bg": "color",
     "header_height": "normal",
     "heading_align": "left",
     "heading_font": "text",
     "heading_size": "normal",
     "headings": "plain",
     "hero_focus": "center",
     "hero_name": true,
     "hero_shade": "none",
     "hero_text": "band",
     "hero_tint": "dark",
     "honorary_layout": "list",
     "honors_layout": "list",
     "image_frame": false,
     "images": "cards",
     "leading": "normal",
     "logo": true,
     "logo_pos": "left",
     "long_tables": "rows",
     "motion": "off",
     "name": true,
     "nav": "text",
     "nav_active": "underline",
     "nav_case": "normal",
     "nav_group": false,
     "nav_mobile": "toggle",
     "nav_size": "normal",
     "nav_start": true,
     "page_title": "plain",
     "pattern": "none",
     "pattern_strength": "faint",
     "person_cards": "normal",
     "photos": "original",
     "portrait_placeholder": "initial",
     "ranking": "table",
     "script_greeting": false,
     "search": "nav",
     "section_bg": "tinted",
     "sections": "alternate",
     "size": "normal",
     "spacing": "normal",
     "sticky": true,
     "stripes": false,
     "tile_ratio": "wide",
     "timeline_chapter": "plain",
     "title_size": "normal",
     "to_top": false,
     "unit_title": "primary",
     "width": "normal"
    }
   },
   "locks": {
    "newspaper": {
     "hero_side": null,
     "hero_stage_width": null,
     "hero_width": null,
     "nav": null
    },
    "sidebar": {
     "header_height": null,
     "line": null,
     "logo_pos": null,
     "nav": null,
     "nav_mobile": null,
     "sticky": null,
     "width": [
      "narrow"
     ]
    },
    "stage": {
     "hero_name": null,
     "hero_side": null,
     "hero_stage_width": null,
     "hero_width": null,
     "width": [
      "narrow"
     ]
    }
   },
   "options": {
    "address": [
     "formal",
     "informal"
    ],
    "background": [
     "light",
     "tinted",
     "grey"
    ],
    "buttons": [
     "filled",
     "outline",
     "label"
    ],
    "cards": [
     "border",
     "shadow",
     "flat",
     "accent"
    ],
    "carousel": [
     "off",
     "slow",
     "normal",
     "random"
    ],
    "carousel_controls": [
     "always",
     "hover"
    ],
    "contact_details": "switch",
    "contrast": "switch",
    "corners": [
     "square",
     "slight",
     "round"
    ],
    "dark": [
     "off",
     "auto"
    ],
    "date": [
     "tile",
     "strip",
     "card"
    ],
    "date_text": [
     "weekday",
     "short",
     "long"
    ],
    "font": [
     "system",
     "modern",
     "festive",
     "clear",
     "elegant",
     "readable"
    ],
    "font_family": "fonts",
    "footer": [
     "dark",
     "light",
     "color"
    ],
    "footer_align": [
     "left",
     "center",
     "right"
    ],
    "footer_founded": "switch",
    "footer_layout": [
     "simple",
     "full"
    ],
    "footer_line": [
     "none",
     "ornament",
     "accent",
     "primary"
    ],
    "footer_name": "switch",
    "header_bg": [
     "white",
     "color",
     "image"
    ],
    "header_height": [
     "low",
     "medium",
     "normal",
     "high"
    ],
    "heading_align": [
     "left",
     "center"
    ],
    "heading_font": [
     "text",
     "modern",
     "festive",
     "clear",
     "elegant",
     "fraktur",
     "strong"
    ],
    "heading_font_family": "fonts",
    "heading_size": [
     "normal",
     "large"
    ],
    "headings": [
     "plain",
     "line",
     "color",
     "short"
    ],
    "hero": [
     "low",
     "medium",
     "normal",
     "high"
    ],
    "hero_focus": [
     "top",
     "center",
     "bottom"
    ],
    "hero_name": "switch",
    "hero_shade": [
     "none",
     "light",
     "strong"
    ],
    "hero_side": [
     "page",
     "color"
    ],
    "hero_stage_width": [
     "content",
     "wider",
     "wide"
    ],
    "hero_text": [
     "top",
     "center",
     "band"
    ],
    "hero_tint": [
     "dark",
     "primary",
     "accent"
    ],
    "hero_width": [
     "content",
     "stage",
     "full"
    ],
    "honorary_layout": [
     "list",
     "cards"
    ],
    "honors_layout": [
     "list",
     "band"
    ],
    "image_frame": "switch",
    "images": [
     "cards",
     "square"
    ],
    "leading": [
     "tight",
     "normal",
     "airy"
    ],
    "line": [
     "none",
     "thin",
     "strong"
    ],
    "logo": "switch",
    "logo_pos": [
     "left",
     "center",
     "right"
    ],
    "long_tables": [
     "rows",
     "columns"
    ],
    "motion": [
     "off",
     "subtle"
    ],
    "name": "switch",
    "nav": [
     "bar",
     "buttons",
     "text"
    ],
    "nav_active": [
     "underline",
     "filled"
    ],
    "nav_case": [
     "normal",
     "upper"
    ],
    "nav_group": "switch",
    "nav_mobile": [
     "toggle",
     "scroll"
    ],
    "nav_size": [
     "normal",
     "large"
    ],
    "nav_start": "switch",
    "page_title": [
     "plain",
     "band",
     "image"
    ],
    "pattern": [
     "none",
     "crest",
     "crest_large",
     "diamond",
     "lines",
     "dots"
    ],
    "pattern_strength": [
     "faint",
     "subtle"
    ],
    "person_cards": [
     "normal",
     "label"
    ],
    "photos": [
     "original",
     "bw",
     "warm",
     "duo"
    ],
    "portrait_placeholder": [
     "initial",
     "none"
    ],
    "ranking": [
     "table",
     "podium"
    ],
    "script_greeting": "switch",
    "search": [
     "nav",
     "header",
     "footer"
    ],
    "section_bg": [
     "tinted",
     "warm",
     "grey"
    ],
    "sections": [
     "none",
     "line",
     "alternate"
    ],
    "size": [
     "normal",
     "large",
     "xlarge"
    ],
    "spacing": [
     "compact",
     "normal",
     "generous"
    ],
    "sticky": "switch",
    "stripes": "switch",
    "tile_ratio": [
     "wide",
     "classic",
     "square"
    ],
    "timeline_chapter": [
     "plain",
     "band",
     "slim"
    ],
    "title_size": [
     "small",
     "medium",
     "normal",
     "large"
    ],
    "to_top": "switch",
    "unit_title": [
     "primary",
     "box",
     "light",
     "plain"
    ],
    "width": [
     "narrow",
     "normal",
     "wide"
    ]
   },
   "presets": {
    "calm": {
     "cards": "border",
     "corners": "slight",
     "font": "system",
     "headings": "plain",
     "hero_shade": "none",
     "line": "none",
     "motion": "off",
     "nav": "text",
     "page_title": "plain",
     "sections": "line",
     "spacing": "generous"
    },
    "festive": {
     "font": "festive",
     "heading_align": "center",
     "heading_font": "festive",
     "headings": "color",
     "hero_shade": "light",
     "hero_text": "center",
     "hero_tint": "primary",
     "line": "strong",
     "nav_case": "upper",
     "page_title": "image",
     "script_greeting": true,
     "sections": "alternate"
    },
    "modern": {
     "buttons": "filled",
     "cards": "shadow",
     "corners": "round",
     "font": "modern",
     "heading_font": "modern",
     "hero_shade": "light",
     "hero_text": "band",
     "hero_tint": "dark",
     "motion": "subtle",
     "nav": "buttons",
     "nav_active": "filled",
     "page_title": "band"
    },
    "readable": {
     "buttons": "filled",
     "cards": "border",
     "contrast": true,
     "date_text": "long",
     "font": "readable",
     "leading": "airy",
     "motion": "off",
     "nav_size": "large",
     "size": "large",
     "stripes": true,
     "to_top": true
    }
   }
  },
  "units": [
   {
    "id": 5894,
    "name": "Grenadierkorps",
    "parent": null
   },
   {
    "id": 5895,
    "name": "Grenadierzug Eichenlaub",
    "parent": 5894
   },
   {
    "id": 5896,
    "name": "Grenadierzug Treue Kameraden",
    "parent": 5894
   },
   {
    "id": 5897,
    "name": "Grenadierzug Frohsinn",
    "parent": 5894
   },
   {
    "id": 5898,
    "name": "Jägerkorps",
    "parent": null
   },
   {
    "id": 5899,
    "name": "Jägerzug Grünröcke",
    "parent": 5898
   },
   {
    "id": 5900,
    "name": "Jägerzug Waldeslust",
    "parent": 5898
   },
   {
    "id": 5901,
    "name": "Jägerzug Hörnerklang",
    "parent": 5898
   },
   {
    "id": 5902,
    "name": "Jägerzug Edelweiß",
    "parent": 5898
   },
   {
    "id": 5903,
    "name": "Schützenlust",
    "parent": null
   },
   {
    "id": 5904,
    "name": "Zug Fröhliche Runde",
    "parent": 5903
   },
   {
    "id": 5905,
    "name": "Zug Gut Schuss",
    "parent": 5903
   },
   {
    "id": 5906,
    "name": "Artilleriekorps",
    "parent": null
   },
   {
    "id": 5907,
    "name": "Batterie Donnerhall",
    "parent": 5906
   },
   {
    "id": 5908,
    "name": "Batterie Pulverdampf",
    "parent": 5906
   },
   {
    "id": 5909,
    "name": "Reiterkorps",
    "parent": null
   },
   {
    "id": 5910,
    "name": "Reiterzug Steigbügel",
    "parent": 5909
   },
   {
    "id": 5911,
    "name": "Reiterzug Hufeisen",
    "parent": 5909
   },
   {
    "id": 5912,
    "name": "Scheibenschützen",
    "parent": null
   },
   {
    "id": 5913,
    "name": "Zug Ins Schwarze",
    "parent": 5912
   },
   {
    "id": 5914,
    "name": "Zug Zehner",
    "parent": 5912
   },
   {
    "id": 5915,
    "name": "Tambourkorps Musterstadt",
    "parent": null
   },
   {
    "id": 5916,
    "name": "Jugendgruppe",
    "parent": null
   }
  ],
  "website": {
   "allow_indexing": true,
   "block_names": {},
   "blocks": {
    "board": true,
    "bookings": false,
    "contact": true,
    "events": true,
    "gallery": false,
    "history": true,
    "honors": true,
    "join": true,
    "members": false,
    "memorial": false,
    "offices": true,
    "posts": true,
    "press": false,
    "repertoire": false,
    "results": true,
    "search": false,
    "social": true,
    "statutes": true,
    "units": true
   },
   "checks": [
    {
     "blocking": true,
     "hint": "",
     "key": "imprint",
     "label": "Impressum vollständig",
     "ok": true
    },
    {
     "blocking": false,
     "hint": "Die Webseite hat eigene Texte. Bitte im Impressum eine verantwortliche Person mit Anschrift angeben, z. B. die Schriftführerin.",
     "key": "responsible",
     "label": "Verantwortlich für den Inhalt (§ 18 Abs. 2 MStV)",
     "ok": false
    },
    {
     "blocking": true,
     "hint": "",
     "key": "privacy",
     "label": "Datenschutzhinweise der Webseite",
     "ok": true
    },
    {
     "blocking": false,
     "hint": "Die Bausteine haben sich seit der Erzeugung geändert. Bitte neu erzeugen und prüfen.",
     "key": "privacy_outdated",
     "label": "Datenschutzhinweise passen zu den Einstellungen",
     "ok": false
    },
    {
     "blocking": true,
     "hint": "",
     "key": "domain",
     "label": "Domain eingetragen",
     "ok": true
    }
   ],
   "color_roles": {},
   "contact_limit_per_hour": 20,
   "design": "classic",
   "design_colors": {
    "bold": {
     "band": {
      "color": "#14365d",
      "on_color": "#ffffff"
     },
     "band2": {
      "color": "#c8a13a",
      "on_color": "#1d2421"
     },
     "date": {
      "color": "#14365d",
      "on_color": "#ffffff"
     },
     "footer": {
      "color": "#1d2421",
      "on_color": "#ffffff"
     },
     "header": {
      "color": "#1d2421",
      "on_color": "#ffffff"
     },
     "line": {
      "color": "#c8a13a",
      "on_color": "#1d2421"
     },
     "nav": {
      "color": "#c8a13a",
      "on_color": "#1d2421"
     }
    },
    "classic": {
     "date": {
      "color": "#14365d",
      "on_color": "#ffffff"
     },
     "footer": {
      "color": "#14365d",
      "on_color": "#ffffff"
     },
     "header": {
      "color": "#14365d",
      "on_color": "#ffffff"
     },
     "line": {
      "color": "#c8a13a",
      "on_color": "#1d2421"
     },
     "nav": {
      "color": "#c8a13a",
      "on_color": "#1d2421"
     }
    },
    "club": {
     "date": {
      "color": "#14365d",
      "on_color": "#ffffff"
     },
     "footer": {
      "color": "#14365d",
      "on_color": "#ffffff"
     },
     "header": {
      "color": "#14365d",
      "on_color": "#ffffff"
     },
     "line": {
      "color": "#c8a13a",
      "on_color": "#1d2421"
     },
     "nav": {
      "color": "#14365d",
      "on_color": "#ffffff"
     }
    },
    "festive": {
     "date": {
      "color": "#14365d",
      "on_color": "#ffffff"
     },
     "footer": {
      "color": "#14365d",
      "on_color": "#ffffff"
     },
     "header": {
      "color": "#14365d",
      "on_color": "#ffffff"
     },
     "line": {
      "color": "#c8a13a",
      "on_color": "#1d2421"
     },
     "nav": {
      "color": "#c8a13a",
      "on_color": "#1d2421"
     }
    },
    "newspaper": {
     "date": {
      "color": "#14365d",
      "on_color": "#ffffff"
     },
     "footer": {
      "color": "#1d2421",
      "on_color": "#ffffff"
     },
     "header": {
      "color": "#14365d",
      "on_color": "#ffffff"
     },
     "line": {
      "color": "#14365d",
      "on_color": "#ffffff"
     },
     "nav": {
      "color": "#c8a13a",
      "on_color": "#1d2421"
     }
    },
    "sidebar": {
     "date": {
      "color": "#14365d",
      "on_color": "#ffffff"
     },
     "footer": {
      "color": "#ffffff",
      "on_color": "#1d2421"
     },
     "header": {
      "color": "#14365d",
      "on_color": "#ffffff"
     },
     "line": {
      "color": "#c8a13a",
      "on_color": "#1d2421"
     },
     "nav": {
      "color": "#c8a13a",
      "on_color": "#1d2421"
     }
    },
    "simple": {
     "date": {
      "color": "#14365d",
      "on_color": "#ffffff"
     },
     "footer": {
      "color": "#ffffff",
      "on_color": "#1d2421"
     },
     "header": {
      "color": "#14365d",
      "on_color": "#ffffff"
     },
     "line": {
      "color": "#c8a13a",
      "on_color": "#1d2421"
     },
     "nav": {
      "color": "#14365d",
      "on_color": "#ffffff"
     }
    },
    "stage": {
     "band": {
      "color": "#14365d",
      "on_color": "#ffffff"
     },
     "band2": {
      "color": "#14365d",
      "on_color": "#ffffff"
     },
     "date": {
      "color": "#c8a13a",
      "on_color": "#1d2421"
     },
     "footer": {
      "color": "#14365d",
      "on_color": "#ffffff"
     },
     "header": {
      "color": "#ffffff",
      "on_color": "#1d2421"
     },
     "line": {
      "color": "#c8a13a",
      "on_color": "#1d2421"
     },
     "nav": {
      "color": "#14365d",
      "on_color": "#ffffff"
     }
    }
   },
   "design_versions": [],
   "directory_listed": true,
   "directory_offers": "Luftgewehr, Bogen, Jugend",
   "directory_text": "Schießsport für alle ab zwölf Jahren",
   "domains": [
    {
     "hostname": "www.sv-musterstadt.test",
     "id": 74,
     "is_primary": true
    }
   ],
   "draft": {},
   "draft_content_only": false,
   "effective_state": "maintenance",
   "header_image": 80,
   "header_image_narrow": 81,
   "home_sections": [
    {
     "bg": "none",
     "column": "main",
     "key": "carousel",
     "on": true,
     "width": "content"
    },
    {
     "bg": "none",
     "column": "main",
     "key": "greeting",
     "on": true,
     "width": "content"
    },
    {
     "bg": "none",
     "column": "side",
     "key": "events",
     "on": true,
     "width": "content"
    },
    {
     "bg": "none",
     "column": "side",
     "key": "honors",
     "on": true,
     "width": "content"
    },
    {
     "bg": "none",
     "column": "side",
     "key": "units",
     "on": true,
     "width": "content"
    },
    {
     "bg": "none",
     "column": "main",
     "days": null,
     "key": "results",
     "on": false,
     "width": "content"
    },
    {
     "bg": "none",
     "column": "main",
     "key": "instagram",
     "on": false,
     "width": "content"
    },
    {
     "bg": "none",
     "column": "main",
     "key": "facebook",
     "on": false,
     "width": "content"
    }
   ],
   "house_style": 1,
   "house_styles": {
    "1": {
     "fixed": [
      "font"
     ],
     "name": "Hausstil Musterbund"
    }
   },
   "image_hosts": [
    "bilder.example.org"
   ],
   "include_parent_events": false,
   "include_parent_honors": false,
   "include_unit_events": true,
   "language": "de",
   "layouts": {},
   "maintenance_text": "Hier entsteht unsere neue Webseite.",
   "menu": [
    {
     "children": [],
     "key": "posts"
    },
    {
     "children": [],
     "key": "events"
    },
    {
     "children": [
      {
       "children": [],
       "key": "board"
      },
      {
       "children": [],
       "key": "units"
      },
      {
       "children": [],
       "key": "statutes"
      }
     ],
     "key": "group:club"
    },
    {
     "children": [
      {
       "children": [],
       "key": "membertype:1320"
      },
      {
       "children": [],
       "key": "membertype:1321"
      },
      {
       "children": [],
       "key": "membertype:1322"
      },
      {
       "children": [],
       "key": "membertype:1323"
      },
      {
       "children": [],
       "key": "memorial"
      }
     ],
     "key": "members"
    },
    {
     "children": [
      {
       "children": [],
       "key": "dignity:180"
      },
      {
       "children": [],
       "key": "dignity:181"
      },
      {
       "children": [],
       "key": "dignity:182"
      },
      {
       "children": [],
       "key": "honorary"
      }
     ],
     "key": "honors"
    },
    {
     "children": [],
     "key": "results"
    },
    {
     "children": [],
     "key": "gallery"
    },
    {
     "children": [
      {
       "children": [],
       "key": "history"
      },
      {
       "children": [],
       "key": "offices"
      }
     ],
     "key": "group:history"
    },
    {
     "children": [],
     "key": "repertoire"
    },
    {
     "children": [],
     "key": "press"
    },
    {
     "children": [],
     "key": "bookings"
    },
    {
     "children": [],
     "key": "page:97"
    },
    {
     "children": [],
     "key": "page:98"
    },
    {
     "children": [],
     "key": "contact"
    },
    {
     "children": [],
     "key": "join"
    }
   ],
   "menu_button": "join",
   "menu_items": [
    {
     "default_label": "Aktuelles",
     "heading": false,
     "hint": "eigene Beiträge und Beiträge aus Instagram und Facebook (lokal gespeichert)",
     "key": "posts",
     "label": "Aktuelles",
     "parent": null,
     "renamable": true,
     "toggle": "posts",
     "url": null
    },
    {
     "default_label": "Termine",
     "heading": false,
     "hint": "mit Kalender-Abo",
     "key": "events",
     "label": "Termine",
     "parent": null,
     "renamable": true,
     "toggle": "events",
     "url": null
    },
    {
     "default_label": "Verein",
     "heading": true,
     "hint": "Überschrift ohne eigene Seite",
     "key": "group:club",
     "label": "Verein",
     "parent": null,
     "renamable": true,
     "toggle": null,
     "url": null
    },
    {
     "default_label": "Vorstand",
     "heading": false,
     "hint": "Vorstand und Ansprechpartner",
     "key": "board",
     "label": "Vorstand",
     "parent": "group:club",
     "renamable": true,
     "toggle": "board",
     "url": null
    },
    {
     "default_label": "Mitglieder",
     "heading": true,
     "hint": "Überschrift mit den Mitgliederlisten je Mitgliedsart",
     "key": "members",
     "label": "Mitglieder",
     "parent": null,
     "renamable": true,
     "toggle": "members",
     "url": null
    },
    {
     "default_label": "aktiv",
     "heading": false,
     "hint": "Mitgliederliste dieser Mitgliedsart",
     "key": "membertype:1320",
     "label": "aktiv",
     "parent": "members",
     "renamable": true,
     "toggle": "membertype:1320",
     "url": null
    },
    {
     "default_label": "passiv",
     "heading": false,
     "hint": "Mitgliederliste dieser Mitgliedsart",
     "key": "membertype:1321",
     "label": "passiv",
     "parent": "members",
     "renamable": true,
     "toggle": "membertype:1321",
     "url": null
    },
    {
     "default_label": "Ehrenmitglied",
     "heading": false,
     "hint": "Mitgliederliste dieser Mitgliedsart",
     "key": "membertype:1322",
     "label": "Ehrenmitglied",
     "parent": "members",
     "renamable": true,
     "toggle": "membertype:1322",
     "url": null
    },
    {
     "default_label": "Jungschütze",
     "heading": false,
     "hint": "Mitgliederliste dieser Mitgliedsart",
     "key": "membertype:1323",
     "label": "Jungschütze",
     "parent": "members",
     "renamable": true,
     "toggle": "membertype:1323",
     "url": null
    },
    {
     "default_label": "In Gedenken",
     "heading": false,
     "hint": "verstorbene Mitglieder mit Todesjahr; Einleitung unter Webseite › Texte",
     "key": "memorial",
     "label": "In Gedenken",
     "parent": "members",
     "renamable": true,
     "toggle": "memorial",
     "url": null
    },
    {
     "default_label": "Korps",
     "heading": false,
     "hint": "Seiten der Untereinheiten",
     "key": "units",
     "label": "Korps",
     "parent": "group:club",
     "renamable": true,
     "toggle": "units",
     "url": null
    },
    {
     "default_label": "Würdenträger",
     "heading": true,
     "hint": "Überschrift mit den Würden und Ehrungen",
     "key": "honors",
     "label": "Würdenträger",
     "parent": null,
     "renamable": true,
     "toggle": "honors",
     "url": null
    },
    {
     "default_label": "Schützenkönige",
     "heading": false,
     "hint": "Würde",
     "key": "dignity:180",
     "label": "Schützenkönige",
     "parent": "honors",
     "renamable": false,
     "toggle": "dignity:180",
     "url": null
    },
    {
     "default_label": "Jungschützenkönige",
     "heading": false,
     "hint": "Würde",
     "key": "dignity:181",
     "label": "Jungschützenkönige",
     "parent": "honors",
     "renamable": false,
     "toggle": "dignity:181",
     "url": null
    },
    {
     "default_label": "Schülerprinz",
     "heading": false,
     "hint": "Würde",
     "key": "dignity:182",
     "label": "Schülerprinz",
     "parent": "honors",
     "renamable": false,
     "toggle": "dignity:182",
     "url": null
    },
    {
     "default_label": "Ehrungen",
     "heading": false,
     "hint": "Ehrungen und ihre Träger",
     "key": "honorary",
     "label": "Ehrungen",
     "parent": "honors",
     "renamable": true,
     "toggle": "honorary",
     "url": null
    },
    {
     "default_label": "Ergebnisse",
     "heading": false,
     "hint": "Wettbewerbe mit „auf der Webseite“, Reihen und Wanderpokale",
     "key": "results",
     "label": "Ergebnisse",
     "parent": null,
     "renamable": true,
     "toggle": "results",
     "url": null
    },
    {
     "default_label": "Galerie",
     "heading": false,
     "hint": "Fotoalben unter Webseite › Galerie",
     "key": "gallery",
     "label": "Galerie",
     "parent": null,
     "renamable": true,
     "toggle": "gallery",
     "url": null
    },
    {
     "default_label": "Geschichte",
     "heading": true,
     "hint": "Überschrift ohne eigene Seite",
     "key": "group:history",
     "label": "Geschichte",
     "parent": null,
     "renamable": true,
     "toggle": null,
     "url": null
    },
    {
     "default_label": "Chronik",
     "heading": false,
     "hint": "Textseite zur Geschichte des Vereins (Webseite › Texte)",
     "key": "history",
     "label": "Chronik",
     "parent": "group:history",
     "renamable": true,
     "toggle": "history",
     "url": null
    },
    {
     "default_label": "Ämter",
     "heading": false,
     "hint": "heutige und frühere Inhaber der Rollen mit „unter Ämter zeigen“",
     "key": "offices",
     "label": "Ämter",
     "parent": "group:history",
     "renamable": true,
     "toggle": "offices",
     "url": null
    },
    {
     "default_label": "Repertoire",
     "heading": false,
     "hint": "Stücke aus dem Notenarchiv mit „im Repertoire auf der Webseite“",
     "key": "repertoire",
     "label": "Repertoire",
     "parent": null,
     "renamable": true,
     "toggle": "repertoire",
     "url": null
    },
    {
     "default_label": "Presse",
     "heading": false,
     "hint": "Pressespiegel: Zeitungsartikel als PDF oder Bild (Webseite › Dokumente)",
     "key": "press",
     "label": "Presse",
     "parent": null,
     "renamable": true,
     "toggle": "press",
     "url": null
    },
    {
     "default_label": "Belegung",
     "heading": false,
     "hint": "Infrastruktur und Material, deren Buchungskalender „auf der Webseite“ zeigt",
     "key": "bookings",
     "label": "Belegung",
     "parent": null,
     "renamable": true,
     "toggle": "bookings",
     "url": null
    },
    {
     "default_label": "Chronik",
     "heading": false,
     "hint": "eigene Textseite",
     "key": "page:97",
     "label": "Chronik",
     "parent": null,
     "renamable": false,
     "toggle": null,
     "url": null
    },
    {
     "default_label": "Biwak",
     "heading": false,
     "hint": "Veranstaltungsseite · noch nicht veröffentlicht",
     "key": "page:98",
     "label": "Biwak",
     "parent": null,
     "renamable": false,
     "toggle": null,
     "url": null
    },
    {
     "default_label": "Dokumente",
     "heading": false,
     "hint": "Satzung, Beitragsordnung, Gründungsurkunde und eigene Dokumente",
     "key": "statutes",
     "label": "Dokumente",
     "parent": "group:club",
     "renamable": true,
     "toggle": "statutes",
     "url": null
    },
    {
     "default_label": "Kontakt",
     "heading": false,
     "hint": "Kontaktformular",
     "key": "contact",
     "label": "Kontakt",
     "parent": null,
     "renamable": true,
     "toggle": "contact",
     "url": null
    },
    {
     "default_label": "Mitglied werden",
     "heading": false,
     "hint": "Online-Mitgliedsantrag (Mitglieder › Online-Antrag einschalten)",
     "key": "join",
     "label": "Mitglied werden",
     "parent": null,
     "renamable": true,
     "toggle": "join",
     "url": null
    }
   ],
   "menu_links": {},
   "menu_places": {},
   "missing_consent": "omit",
   "name_format": "full",
   "name_formats": {},
   "notice_button": "",
   "notice_date": "2026-12-27",
   "notice_from": "2026-12-22",
   "notice_icon": "auto",
   "notice_place": "below",
   "notice_style": "accent",
   "notice_target": {},
   "notice_text": "Schützenfest am Wochenende",
   "notice_until": "2026-12-29",
   "office_email": "",
   "office_hours": "",
   "office_on": false,
   "office_phone": "",
   "preview_links": [],
   "privacy_generated_at": "2026-12-22T13:08:05.063778Z",
   "privacy_mode": "text",
   "privacy_published_at": "2026-12-22T13:08:04.538787Z",
   "privacy_published_text": "Datenschutzhinweise für die Webseite von Schützenverein Musterstadt 1823 e.V.\n\nDieser Text wurde von HUBIplan aus den Einstellungen der Webseite erzeugt. Bitte prüfen und ergänzen; er ersetzt keine rechtliche Beratung.\n\n## 1. Verantwortlich\n\nSchützenverein Musterstadt 1823 e.V., Am Schützenplatz 3, 12345 Musterstadt\\\nVertreten durch: Vera Vorstand (Vorstand)\\\nE-Mail: vorstand@sv-musterstadt.test, Telefon: 01234 000003\n\n## 2. Hosting\n\nDie Webseite und die Vereinsverwaltung HUBIplan, aus der sie ihre Inhalte bezieht, laufen bei deren Betreiber ([Name und Anschrift des Betreibers]) auf einem Server bei [Hosting-Anbieter, Standort des Rechenzentrums]. Mit dem Betreiber besteht ein Vertrag zur Auftragsverarbeitung (Art. 28 DSGVO).\n\n## 3. Aufruf der Webseite\n\nBeim Aufruf verarbeitet der Server technisch notwendige Daten (IP-Adresse, Zeitpunkt, aufgerufene Seite, Browserkennung), um die Seite auszuliefern und vor Missbrauch zu schützen (Art. 6 Abs. 1 lit. f DSGVO). Zugriffsprotokolle werden nach [Anzahl] Tagen gelöscht. IP-Adressen werden außerdem kurzzeitig im Arbeitsspeicher gehalten, um zu viele Anfragen zu begrenzen.\n\n## 4. Cookies\n\nDie Webseite setzt keine Cookies für Besucher, keine Analyse- oder Werbe-Cookies und lädt keine Inhalte von Dritten (keine eingebetteten Videos, Karten oder Schriften fremder Anbieter). Ein Cookie gibt es nur für Personen, die eine nicht öffentliche Vorschau der Webseite ansehen (technisch notwendig, § 25 Abs. 2 TDDDG); es läuft nach wenigen Stunden ab.\n\n## 5. Kontakt\n\nÜber das Kontaktformular schicken Sie uns Name, E-Mail-Adresse, Betreff und Nachricht. Wir leiten sie per E-Mail an die gewählte Funktion weiter (die aktuelle Inhaberin bzw. den aktuellen Inhaber oder die Funktionsadresse) und beantworten Ihre Anfrage (Art. 6 Abs. 1 lit. b bzw. f DSGVO).\n\nZum Schutz vor Spam prüfen wir das Formular ohne Drittanbieter: mit einer kleinen Rechenaufgabe, die Ihr Browser löst, einer Zeitprüfung und einer Begrenzung je IP-Adresse. Auffällige Nachrichten werden höchstens 7 Tage zurückgehalten, bis sie geprüft sind. Die versandte Mail bleibt höchstens 7 Tage im Postausgang; danach liegt sie nur noch im Postfach der Empfänger.\n\n## 6. Termine und Kalender-Abo\n\nUnsere öffentlichen Termine können Sie als Kalender abonnieren. Ihr Kalender ruft die Kalenderdatei dann regelmäßig bei uns ab; dabei fallen nur die oben genannten Zugriffsdaten an. Eine Anmeldung ist nicht nötig. Entfernte oder geänderte Termine und Bilder verschwinden bei uns spätestens nach 15 Minuten; Kopien, die Ihr Kalender oder Dritte schon abgerufen haben, können wir nicht löschen.\n\n## 7. Personen auf dieser Webseite\n\n- Vorstand und Ansprechpartner (auch der Untereinheiten): Name und Funktion (berechtigtes Interesse, Art. 6 Abs. 1 lit. f DSGVO); Foto, persönliche E-Mail-Adresse und Telefonnummer nur mit Einwilligung (Art. 6 Abs. 1 lit. a DSGVO)\n- Würdenträger und Chronik (z. B. Könige, frühere Vorsitzende, Ehrenmitglieder): Name, Jahr bzw. Zeitraum und Würde, wie im Schützenwesen üblich (berechtigtes Interesse, Art. 6 Abs. 1 lit. f DSGVO); Fotos nur mit Einwilligung\n- Ergebnisse von Wettbewerben (z. B. Preis- und Vogelschießen): Name, Platz, Wert und Untereinheit, wie bei öffentlichen Wettbewerben üblich (berechtigtes Interesse, Art. 6 Abs. 1 lit. f DSGVO); bei Teilnehmern unter 18 Jahren nur mit Einwilligung (Art. 6 Abs. 1 lit. a DSGVO), sonst erscheint der Platz ohne Namen\n\nSie können der Veröffentlichung Ihres Namens jederzeit widersprechen (Art. 21 DSGVO) und Einwilligungen für die Zukunft widerrufen, z. B. über das Kontaktformular, per E-Mail an vorstand@sv-musterstadt.test oder als Mitglied im Mitgliederbereich. Wir entfernen die Angaben dann von der Webseite.\n\n## 8. Links zu sozialen Netzwerken\n\nWir verlinken unsere Auftritte bei Facebook, Instagram, TikTok. Es sind einfache Links: Erst wenn Sie einen anklicken, verlassen Sie unsere Webseite, und der jeweilige Anbieter verarbeitet Ihre Daten nach seinen eigenen Bestimmungen.\n\n## 9. Ihre Rechte\n\nSie haben das Recht auf Auskunft (Art. 15 DSGVO), Berichtigung (Art. 16), Löschung (Art. 17), Einschränkung der Verarbeitung (Art. 18), Datenübertragbarkeit (Art. 20) und Widerspruch (Art. 21).\n\nSie können sich bei einer Datenschutz-Aufsichtsbehörde beschweren, z. B. bei: [zuständige Aufsichtsbehörde des Bundeslands].\n\nStand: 22.12.2026\n",
   "privacy_text": "Datenschutzhinweise für die Webseite von Schützenverein Musterstadt 1823 e.V.\n\nDieser Text wurde von HUBIplan aus den Einstellungen der Webseite erzeugt. Bitte prüfen und ergänzen; er ersetzt keine rechtliche Beratung.\n\n## 1. Verantwortlich\n\nSchützenverein Musterstadt 1823 e.V., Am Schützenplatz 3, 12345 Musterstadt\\\nVertreten durch: Vera Vorstand (Vorstand)\\\nE-Mail: vorstand@sv-musterstadt.test, Telefon: 01234 000003\n\n## 2. Hosting\n\nDie Webseite und die Vereinsverwaltung HUBIplan, aus der sie ihre Inhalte bezieht, laufen bei deren Betreiber ([Name und Anschrift des Betreibers]) auf einem Server bei [Hosting-Anbieter, Standort des Rechenzentrums]. Mit dem Betreiber besteht ein Vertrag zur Auftragsverarbeitung (Art. 28 DSGVO).\n\n## 3. Aufruf der Webseite\n\nBeim Aufruf verarbeitet der Server technisch notwendige Daten (IP-Adresse, Zeitpunkt, aufgerufene Seite, Browserkennung), um die Seite auszuliefern und vor Missbrauch zu schützen (Art. 6 Abs. 1 lit. f DSGVO). Zugriffsprotokolle werden nach [Anzahl] Tagen gelöscht. IP-Adressen werden außerdem kurzzeitig im Arbeitsspeicher gehalten, um zu viele Anfragen zu begrenzen.\n\n## 4. Cookies\n\nDie Webseite setzt keine Cookies für Besucher, keine Analyse- oder Werbe-Cookies und lädt keine Inhalte von Dritten (keine eingebetteten Videos, Karten oder Schriften fremder Anbieter). Ein Cookie gibt es nur für Personen, die eine nicht öffentliche Vorschau der Webseite ansehen (technisch notwendig, § 25 Abs. 2 TDDDG); es läuft nach wenigen Stunden ab.\n\n## 5. Kontakt\n\nÜber das Kontaktformular schicken Sie uns Name, E-Mail-Adresse, Betreff und Nachricht. Wir leiten sie per E-Mail an die gewählte Funktion weiter (die aktuelle Inhaberin bzw. den aktuellen Inhaber oder die Funktionsadresse) und beantworten Ihre Anfrage (Art. 6 Abs. 1 lit. b bzw. f DSGVO).\n\nZum Schutz vor Spam prüfen wir das Formular ohne Drittanbieter: mit einer kleinen Rechenaufgabe, die Ihr Browser löst, einer Zeitprüfung und einer Begrenzung je IP-Adresse. Auffällige Nachrichten werden höchstens 7 Tage zurückgehalten, bis sie geprüft sind. Die versandte Mail bleibt höchstens 7 Tage im Postausgang; danach liegt sie nur noch im Postfach der Empfänger.\n\n## 6. Termine und Kalender-Abo\n\nUnsere öffentlichen Termine können Sie als Kalender abonnieren. Ihr Kalender ruft die Kalenderdatei dann regelmäßig bei uns ab; dabei fallen nur die oben genannten Zugriffsdaten an. Eine Anmeldung ist nicht nötig. Entfernte oder geänderte Termine und Bilder verschwinden bei uns spätestens nach 15 Minuten; Kopien, die Ihr Kalender oder Dritte schon abgerufen haben, können wir nicht löschen.\n\n## 7. Personen auf dieser Webseite\n\n- Vorstand und Ansprechpartner (auch der Untereinheiten): Name und Funktion (berechtigtes Interesse, Art. 6 Abs. 1 lit. f DSGVO); Foto, persönliche E-Mail-Adresse und Telefonnummer nur mit Einwilligung (Art. 6 Abs. 1 lit. a DSGVO)\n- Würdenträger und Chronik (z. B. Könige, frühere Vorsitzende, Ehrenmitglieder): Name, Jahr bzw. Zeitraum und Würde, wie im Schützenwesen üblich (berechtigtes Interesse, Art. 6 Abs. 1 lit. f DSGVO); Fotos nur mit Einwilligung\n- Ergebnisse von Wettbewerben (z. B. Preis- und Vogelschießen): Name, Platz, Wert und Untereinheit, wie bei öffentlichen Wettbewerben üblich (berechtigtes Interesse, Art. 6 Abs. 1 lit. f DSGVO); bei Teilnehmern unter 18 Jahren nur mit Einwilligung (Art. 6 Abs. 1 lit. a DSGVO), sonst erscheint der Platz ohne Namen\n\nSie können der Veröffentlichung Ihres Namens jederzeit widersprechen (Art. 21 DSGVO) und Einwilligungen für die Zukunft widerrufen, z. B. über das Kontaktformular, per E-Mail an vorstand@sv-musterstadt.test oder als Mitglied im Mitgliederbereich. Wir entfernen die Angaben dann von der Webseite.\n\n## 8. Links zu sozialen Netzwerken\n\nWir verlinken unsere Auftritte bei Facebook, Instagram, TikTok. Es sind einfache Links: Erst wenn Sie einen anklicken, verlassen Sie unsere Webseite, und der jeweilige Anbieter verarbeitet Ihre Daten nach seinen eigenen Bestimmungen.\n\n## 9. Ihre Rechte\n\nSie haben das Recht auf Auskunft (Art. 15 DSGVO), Berichtigung (Art. 16), Löschung (Art. 17), Einschränkung der Verarbeitung (Art. 18), Datenübertragbarkeit (Art. 20) und Widerspruch (Art. 21).\n\nSie können sich bei einer Datenschutz-Aufsichtsbehörde beschweren, z. B. bei: [zuständige Aufsichtsbehörde des Bundeslands].\n\nStand: 22.12.2026\n",
   "privacy_url": "",
   "public_key": "dIMbjpbainysXV1nIqS4bikq",
   "seasons": [
    {
     "design": "festive",
     "end": "2027-01-24",
     "header_image": [
      80
     ],
     "id": "f1",
     "name": "Schützenfest",
     "notice": "Wir feiern Schützenfest!",
     "preview": true,
     "start": "2027-01-21",
     "style": {
      "font": "festive"
     }
    }
   ],
   "show_address": false,
   "show_instrument": false,
   "show_member_since": true,
   "show_titles": false,
   "show_vacant": false,
   "state": "maintenance",
   "style": {},
   "tagline": "Seit 1920 in Musterstadt",
   "text_versions": [],
   "unit_ids": [],
   "units_mode": "all",
   "url": "https://www.sv-musterstadt.test/"
  }
 }
]

export const zurueckgehalten: (HeldMessage[])[] = [
 []
]
