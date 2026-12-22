// Erzeugt von scripts/feldabgleich.mjs aus backend/config/feldabgleich, nicht von Hand ändern.
// Echte Antworten des Servers (Demoverein, erfundene Daten). Meldet die Typprüfung
// hier einen Fehler, passen Server und Typ nicht zusammen: den Typ in
// src/api/modules.ts anpassen (oder den Server).
import type { ModuleGroup, ModuleTemplate, OrgModules } from '../../api/modules.ts'

export const gruppen: (ModuleGroup[])[] = [
 [
  {
   "id": "members",
   "label": "Mitglieder",
   "modules": [
    {
     "default": true,
     "description": "Mitgliederliste, Akten, Ämter, Änderungen und Wechsel, Import",
     "id": "members",
     "label": "Mitglieder",
     "org_types": [
      "federation",
      "club"
     ],
     "requires": [],
     "requires_any": []
    },
    {
     "default": false,
     "description": "Ausweise mit QR-Code, Prüfseite und Wallet",
     "id": "cards",
     "label": "Mitgliedsausweise",
     "org_types": [
      "federation",
      "club"
     ],
     "requires": [
      "members"
     ],
     "requires_any": []
    },
    {
     "default": true,
     "description": "Ehrungen am Mitglied, Jubiläen und Mitgliedsdauer",
     "id": "awards",
     "label": "Ehrungen & Jubiläen",
     "org_types": [
      "federation",
      "club"
     ],
     "requires": [
      "members"
     ],
     "requires_any": []
    },
    {
     "default": true,
     "description": "Nachweise mit Ablaufdatum wie Erste Hilfe, Übungsleiter oder Führungszeugnis, Erinnerung vor dem Ablauf",
     "id": "qualifications",
     "label": "Qualifikationen",
     "org_types": [
      "federation",
      "club"
     ],
     "requires": [
      "members"
     ],
     "requires_any": []
    },
    {
     "default": false,
     "description": "Pflichtstunden je Mitgliedsart, geleistet aus Helferschichten; Ersatzbeitrag mit Beiträgen und Rechnungen",
     "id": "workhours",
     "label": "Arbeitsstunden",
     "org_types": [
      "club"
     ],
     "requires": [
      "members"
     ],
     "requires_any": []
    },
    {
     "default": false,
     "description": "Würden wie König oder Prinz, Regentschaften und Königsliste; den König aus dem Vogelschießen oder einem Wettbewerb übernehmen",
     "id": "honors",
     "label": "Würden",
     "org_types": [
      "federation",
      "club"
     ],
     "requires": [],
     "requires_any": []
    }
   ]
  },
  {
   "id": "planning",
   "label": "Planung",
   "modules": [
    {
     "default": true,
     "description": "Kalender mit Zu- und Absagen, Kalender-Abo und fremden Kalendern",
     "id": "events",
     "label": "Termine",
     "org_types": [
      "federation",
      "club",
      "unit"
     ],
     "requires": [],
     "requires_any": []
    },
    {
     "default": false,
     "description": "Verbindliche Anmeldung zu Terminen mit Platzgrenze und Anmeldebestätigung; Teilnahmegebühr, Tarife und Rechnung mit Beiträgen und Rechnungen",
     "id": "registrations",
     "label": "Anmeldungen",
     "org_types": [
      "federation",
      "club"
     ],
     "requires": [
      "events"
     ],
     "requires_any": []
    },
    {
     "default": false,
     "description": "Tagesordnung, Einladung, Protokoll und Beschlussbuch",
     "id": "meetings",
     "label": "Versammlungen",
     "org_types": [
      "federation",
      "club",
      "unit"
     ],
     "requires": [
      "events"
     ],
     "requires_any": []
    },
    {
     "default": false,
     "description": "Dienstpläne mit Schichten und Einteilung",
     "id": "helpers",
     "label": "Helferdienste",
     "org_types": [
      "federation",
      "club",
      "unit"
     ],
     "requires": [
      "events"
     ],
     "requires_any": []
    },
    {
     "default": false,
     "description": "Mitglieder bieten zu Terminen Mitfahrten an, fahren mit oder suchen eine Mitfahrt; im Mitgliederbereich und in der App",
     "id": "rides",
     "label": "Fahrgemeinschaften",
     "org_types": [
      "club"
     ],
     "requires": [
      "events",
      "portal"
     ],
     "requires_any": []
    },
    {
     "default": true,
     "description": "Eigene und geteilte Aufgaben mit Frist und Erinnerung",
     "id": "todos",
     "label": "Aufgaben",
     "org_types": [
      "federation",
      "club",
      "unit"
     ],
     "requires": [],
     "requires_any": []
    },
    {
     "default": true,
     "description": "Wiederkehrende Pflichten des Vereins mit Erinnerung, zum Beispiel Freistellungsbescheid, Kassenprüfung und Anmeldungen zum Vereinsregister",
     "id": "obligations",
     "label": "Fristenkalender",
     "org_types": [
      "federation",
      "club"
     ],
     "requires": [],
     "requires_any": []
    }
   ]
  },
  {
   "id": "practice",
   "label": "Übungs- und Spielbetrieb",
   "modules": [
    {
     "default": false,
     "description": "Training, Übungsabende und Proben mit Anwesenheit, Einchecken per QR-Code und einer Auswertung für alle Sparten; mit Schießsport auch Schießbuch und Schießnachweis nach § 14 WaffG",
     "id": "training",
     "label": "Übungsbetrieb",
     "org_types": [
      "club"
     ],
     "requires": [
      "members"
     ],
     "requires_any": []
    },
    {
     "default": false,
     "description": "Mannschaften je Saison mit Kader, Trainern und Trainingszeiten; Trainer pflegen ihren Kader im Mitgliederbereich",
     "id": "teams",
     "label": "Mannschaften",
     "org_types": [
      "club"
     ],
     "requires": [
      "members",
      "events"
     ],
     "requires_any": []
    },
    {
     "default": false,
     "description": "Zehner- und Punktekarten für Training und Schießstand: Verkauf per Rechnung oder bar, Stempel von selbst bei der Anwesenheit, Guthaben im Mitgliederbereich",
     "id": "punchcards",
     "label": "Punktekarten",
     "org_types": [
      "club"
     ],
     "requires": [
      "training",
      "billing"
     ],
     "requires_any": []
    }
   ]
  },
  {
   "id": "equipment",
   "label": "Ausstattung",
   "modules": [
    {
     "default": false,
     "description": "Materialbestand, Standorte und Ausleihe",
     "id": "material",
     "label": "Material",
     "org_types": [
      "federation",
      "club"
     ],
     "requires": [],
     "requires_any": []
    },
    {
     "default": false,
     "description": "Vereinsheim, Schießstand, Plätze und ihre Bereiche",
     "id": "infrastructure",
     "label": "Räume und Anlagen",
     "org_types": [
      "federation",
      "club"
     ],
     "requires": [],
     "requires_any": []
    },
    {
     "default": false,
     "description": "Buchungskalender und Anfragen für Material, Räume und Anlagen",
     "id": "bookings",
     "label": "Belegung",
     "org_types": [
      "federation",
      "club"
     ],
     "requires": [],
     "requires_any": [
      "material",
      "infrastructure"
     ]
    }
   ]
  },
  {
   "id": "branches",
   "label": "Sparten",
   "modules": [
    {
     "default": false,
     "description": "Schießbuch und Schießnachweis im Training, Schießscheiben mit Trefferbild und Fotoauswertung, Vogelschießen",
     "id": "shooting",
     "label": "Schießsport",
     "org_types": [
      "federation",
      "club"
     ],
     "requires": [],
     "requires_any": [
      "training",
      "competitions"
     ]
    },
    {
     "default": false,
     "description": "Notenbestand mit Stücken, Arrangements, Stimmen und Notendateien",
     "id": "scores",
     "label": "Notenarchiv",
     "org_types": [
      "federation",
      "club"
     ],
     "requires": [],
     "requires_any": []
    },
    {
     "default": false,
     "description": "Auftritte mit Anfrage, Vertrag, Besetzung, Gage, Abrechnung und Auszahlung an die Mitwirkenden, für Kapellen, Tanzgarden, Spielmannszüge, Chöre und Theatergruppen",
     "id": "performances",
     "label": "Auftritte",
     "org_types": [
      "federation",
      "club"
     ],
     "requires": [
      "events"
     ],
     "requires_any": []
    },
    {
     "default": false,
     "description": "Musiker und Register, Proben, Notenausgabe, Instrumente und Live-Pult",
     "id": "music",
     "label": "Musik",
     "org_types": [
      "federation",
      "club"
     ],
     "requires": [
      "events",
      "scores"
     ],
     "requires_any": []
    }
   ]
  },
  {
   "id": "life",
   "label": "Vereinsleben",
   "modules": [
    {
     "default": false,
     "description": "Wettbewerbe mit Wertungen, Ranglisten, Wanderpokalen und Urkunden",
     "id": "competitions",
     "label": "Wettbewerbe",
     "org_types": [
      "federation",
      "club"
     ],
     "requires": [],
     "requires_any": []
    },
    {
     "default": false,
     "description": "Ausschreibungen an Untereinheiten und Meldungen bestätigen; Meldungen an Veranstalter zusammenstellen und abgeben",
     "id": "entries",
     "label": "Ausschreibungen und Meldungen",
     "org_types": [
      "federation",
      "club"
     ],
     "requires": [],
     "requires_any": []
    },
    {
     "default": false,
     "description": "Zeitleiste der Vereinsgeschichte mit Kapiteln, Bildern und Excel-Import",
     "id": "chronicle",
     "label": "Chronik",
     "org_types": [
      "federation",
      "club"
     ],
     "requires": [],
     "requires_any": []
    },
    {
     "default": true,
     "description": "Sammelbestellungen wie Vereinskleidung oder Festschrift, auch reine Größenabfragen",
     "id": "orders",
     "label": "Bestellungen",
     "org_types": [
      "club"
     ],
     "requires": [],
     "requires_any": []
    },
    {
     "default": false,
     "description": "Strichliste für Getränke und Speisen im Vereinsheim und auf Festen, abgerechnet per Rechnung oder Lastschrift; kein Barverkauf",
     "id": "tabs",
     "label": "Verzehrkonto",
     "org_types": [
      "club"
     ],
     "requires": [
      "members",
      "billing"
     ],
     "requires_any": []
    }
   ]
  },
  {
   "id": "communication",
   "label": "Kommunikation",
   "modules": [
    {
     "default": true,
     "description": "E-Mails, Serienbriefe und Briefe an Mitglieder",
     "id": "circulars",
     "label": "Rundschreiben",
     "org_types": [
      "federation",
      "club"
     ],
     "requires": [],
     "requires_any": []
    },
    {
     "default": true,
     "description": "Kurze Neuigkeiten mit Foto im Mitgliederbereich und in der App, auf Wunsch mit Push",
     "id": "pinboard",
     "label": "Pinnwand",
     "org_types": [
      "club"
     ],
     "requires": [],
     "requires_any": []
    },
    {
     "default": true,
     "description": "Umfragen und Meinungsbilder: Termin finden, Essenswahl, wer fährt mit, auf Wunsch anonym",
     "id": "surveys",
     "label": "Umfragen",
     "org_types": [
      "club"
     ],
     "requires": [],
     "requires_any": []
    },
    {
     "default": true,
     "description": "Dokumentenablage mit Ordnern, Freigaben und Papierkorb",
     "id": "docs",
     "label": "Dokumente",
     "org_types": [
      "federation",
      "club"
     ],
     "requires": [],
     "requires_any": []
    }
   ]
  },
  {
   "id": "website",
   "label": "Webseite",
   "modules": [
    {
     "default": false,
     "description": "Inhalte und Einrichtung der Vereinswebseite",
     "id": "website",
     "label": "Webseite",
     "org_types": [
      "federation",
      "club",
      "unit"
     ],
     "requires": [],
     "requires_any": []
    },
    {
     "default": false,
     "description": "Beiträge aus Instagram und Facebook übernehmen und auf der Webseite zeigen",
     "id": "social",
     "label": "Social Media",
     "org_types": [
      "federation",
      "club",
      "unit"
     ],
     "requires": [
      "website"
     ],
     "requires_any": []
    }
   ]
  },
  {
   "id": "finance",
   "label": "Finanzen",
   "modules": [
    {
     "default": true,
     "description": "Kassenbuch, Konten, Belege, Abschluss",
     "id": "finance",
     "label": "Kasse",
     "org_types": [
      "federation",
      "club",
      "unit"
     ],
     "requires": [],
     "requires_any": []
    },
    {
     "default": false,
     "description": "Steuerliche Bereiche in der Kasse, Auswertung nach Bereichen und Rücklagen",
     "id": "tax",
     "label": "Steuern & Gemeinnützigkeit",
     "org_types": [
      "federation",
      "club",
      "unit"
     ],
     "requires": [
      "finance"
     ],
     "requires_any": []
    },
    {
     "default": false,
     "description": "Zuwendungen erfassen und Bestätigungen nach amtlichem Muster ausstellen",
     "id": "donations",
     "label": "Zuwendungsbestätigungen",
     "org_types": [
      "federation",
      "club",
      "unit"
     ],
     "requires": [
      "finance"
     ],
     "requires_any": []
    },
    {
     "default": false,
     "description": "Anträge, Bescheide und Fristen für Zuschüsse; Auszahlungen und Ausgaben aus dem Kassenbuch ergeben den Verwendungsnachweis",
     "id": "grants",
     "label": "Zuschüsse und Fördermittel",
     "org_types": [
      "club",
      "federation"
     ],
     "requires": [
      "finance"
     ],
     "requires_any": []
    },
    {
     "default": false,
     "description": "Mitglieder melden selbst bezahlte Ausgaben mit Foto des Belegs, die Kasse prüft, gibt frei und zahlt aus",
     "id": "expenses",
     "label": "Auslagen erstatten",
     "org_types": [
      "club"
     ],
     "requires": [
      "finance",
      "portal"
     ],
     "requires_any": []
    },
    {
     "default": true,
     "description": "Beitragsläufe, Rechnungen, Mahnungen, Lastschrift",
     "id": "billing",
     "label": "Beiträge und Rechnungen",
     "org_types": [
      "federation",
      "club",
      "unit"
     ],
     "requires": [],
     "requires_any": []
    }
   ]
  },
  {
   "id": "connections",
   "label": "Zugänge und Anbindungen",
   "modules": [
    {
     "default": true,
     "description": "Mitglieder melden sich an und sehen ihre Daten, Termine und Rechnungen",
     "id": "portal",
     "label": "Mitgliederbereich",
     "org_types": [
      "club"
     ],
     "requires": [
      "members"
     ],
     "requires_any": []
    },
    {
     "default": false,
     "description": "Hauptamtliche, Minijobber, Honorarkräfte und Beauftragte ohne Mitgliedschaft mit eigenem Konto und genau festgelegten Rechten",
     "id": "staff",
     "label": "Mitarbeitende",
     "org_types": [
      "federation",
      "club"
     ],
     "requires": [],
     "requires_any": []
    },
    {
     "default": false,
     "description": "KI-Assistenten mit HUBIplan verbinden, die Webseite als Entwurf bearbeiten (nur mit dem Zusatzrecht und Zwei-Faktor-Anmeldung)",
     "id": "mcp",
     "label": "KI-Assistenten",
     "org_types": [
      "federation",
      "club",
      "unit"
     ],
     "requires": [
      "website"
     ],
     "requires_any": []
    },
    {
     "default": false,
     "description": "Anderen Programmen, etwa einer Verbandssoftware oder einer eigenen Webseite, mit einem Schlüssel ausgewählte Daten zum Lesen geben (nur mit dem Zusatzrecht und Zwei-Faktor-Anmeldung)",
     "id": "api",
     "label": "API für andere Programme",
     "org_types": [
      "federation",
      "club"
     ],
     "requires": [],
     "requires_any": []
    }
   ]
  }
 ]
]

export const verein: (OrgModules)[] = [
 {
  "groups": [
   {
    "id": "members",
    "label": "Mitglieder",
    "modules": [
     {
      "description": "Mitgliederliste, Akten, Ämter, Änderungen und Wechsel, Import",
      "enabled": true,
      "extras": [
       {
        "id": "lsb_report",
        "label": "Bestandsmeldung an den Landessportbund",
        "on": false
       },
       {
        "id": "admission",
        "label": "Online-Aufnahmeantrag",
        "on": true
       },
       {
        "id": "photo_approval",
        "label": "Hochgeladene Mitgliederfotos erst nach Freigabe anzeigen",
        "on": false
       }
      ],
      "id": "members",
      "label": "Mitglieder",
      "needed_by": [
       "awards",
       "cards",
       "portal",
       "qualifications",
       "tabs",
       "teams",
       "training",
       "workhours"
      ],
      "released": true,
      "requires": [],
      "requires_any": []
     },
     {
      "description": "Ausweise mit QR-Code, Prüfseite und Wallet",
      "enabled": true,
      "extras": [],
      "id": "cards",
      "label": "Mitgliedsausweise",
      "needed_by": [],
      "released": true,
      "requires": [
       "members"
      ],
      "requires_any": []
     },
     {
      "description": "Ehrungen am Mitglied, Jubiläen und Mitgliedsdauer",
      "enabled": true,
      "extras": [],
      "id": "awards",
      "label": "Ehrungen & Jubiläen",
      "needed_by": [],
      "released": true,
      "requires": [
       "members"
      ],
      "requires_any": []
     },
     {
      "description": "Nachweise mit Ablaufdatum wie Erste Hilfe, Übungsleiter oder Führungszeugnis, Erinnerung vor dem Ablauf",
      "enabled": true,
      "extras": [],
      "id": "qualifications",
      "label": "Qualifikationen",
      "needed_by": [],
      "released": true,
      "requires": [
       "members"
      ],
      "requires_any": []
     },
     {
      "description": "Pflichtstunden je Mitgliedsart, geleistet aus Helferschichten; Ersatzbeitrag mit Beiträgen und Rechnungen",
      "enabled": true,
      "extras": [],
      "id": "workhours",
      "label": "Arbeitsstunden",
      "needed_by": [],
      "released": true,
      "requires": [
       "members"
      ],
      "requires_any": []
     },
     {
      "description": "Würden wie König oder Prinz, Regentschaften und Königsliste; den König aus dem Vogelschießen oder einem Wettbewerb übernehmen",
      "enabled": true,
      "extras": [],
      "id": "honors",
      "label": "Würden",
      "needed_by": [],
      "released": true,
      "requires": [],
      "requires_any": []
     }
    ]
   },
   {
    "id": "planning",
    "label": "Planung",
    "modules": [
     {
      "description": "Kalender mit Zu- und Absagen, Kalender-Abo und fremden Kalendern",
      "enabled": true,
      "extras": [],
      "id": "events",
      "label": "Termine",
      "needed_by": [
       "helpers",
       "meetings",
       "music",
       "performances",
       "registrations",
       "rides",
       "teams"
      ],
      "released": true,
      "requires": [],
      "requires_any": []
     },
     {
      "description": "Verbindliche Anmeldung zu Terminen mit Platzgrenze und Anmeldebestätigung; Teilnahmegebühr, Tarife und Rechnung mit Beiträgen und Rechnungen",
      "enabled": true,
      "extras": [],
      "id": "registrations",
      "label": "Anmeldungen",
      "needed_by": [],
      "released": true,
      "requires": [
       "events"
      ],
      "requires_any": []
     },
     {
      "description": "Tagesordnung, Einladung, Protokoll und Beschlussbuch",
      "enabled": true,
      "extras": [],
      "id": "meetings",
      "label": "Versammlungen",
      "needed_by": [],
      "released": true,
      "requires": [
       "events"
      ],
      "requires_any": []
     },
     {
      "description": "Dienstpläne mit Schichten und Einteilung",
      "enabled": true,
      "extras": [],
      "id": "helpers",
      "label": "Helferdienste",
      "needed_by": [],
      "released": true,
      "requires": [
       "events"
      ],
      "requires_any": []
     },
     {
      "description": "Mitglieder bieten zu Terminen Mitfahrten an, fahren mit oder suchen eine Mitfahrt; im Mitgliederbereich und in der App",
      "enabled": true,
      "extras": [],
      "id": "rides",
      "label": "Fahrgemeinschaften",
      "needed_by": [],
      "released": true,
      "requires": [
       "events",
       "portal"
      ],
      "requires_any": []
     },
     {
      "description": "Eigene und geteilte Aufgaben mit Frist und Erinnerung",
      "enabled": true,
      "extras": [],
      "id": "todos",
      "label": "Aufgaben",
      "needed_by": [],
      "released": true,
      "requires": [],
      "requires_any": []
     },
     {
      "description": "Wiederkehrende Pflichten des Vereins mit Erinnerung, zum Beispiel Freistellungsbescheid, Kassenprüfung und Anmeldungen zum Vereinsregister",
      "enabled": true,
      "extras": [],
      "id": "obligations",
      "label": "Fristenkalender",
      "needed_by": [],
      "released": true,
      "requires": [],
      "requires_any": []
     }
    ]
   },
   {
    "id": "practice",
    "label": "Übungs- und Spielbetrieb",
    "modules": [
     {
      "description": "Training, Übungsabende und Proben mit Anwesenheit, Einchecken per QR-Code und einer Auswertung für alle Sparten; mit Schießsport auch Schießbuch und Schießnachweis nach § 14 WaffG",
      "enabled": true,
      "extras": [],
      "id": "training",
      "label": "Übungsbetrieb",
      "needed_by": [
       "punchcards",
       "shooting"
      ],
      "released": true,
      "requires": [
       "members"
      ],
      "requires_any": []
     },
     {
      "description": "Mannschaften je Saison mit Kader, Trainern und Trainingszeiten; Trainer pflegen ihren Kader im Mitgliederbereich",
      "enabled": true,
      "extras": [],
      "id": "teams",
      "label": "Mannschaften",
      "needed_by": [],
      "released": true,
      "requires": [
       "members",
       "events"
      ],
      "requires_any": []
     },
     {
      "description": "Zehner- und Punktekarten für Training und Schießstand: Verkauf per Rechnung oder bar, Stempel von selbst bei der Anwesenheit, Guthaben im Mitgliederbereich",
      "enabled": true,
      "extras": [],
      "id": "punchcards",
      "label": "Punktekarten",
      "needed_by": [],
      "released": true,
      "requires": [
       "training",
       "billing"
      ],
      "requires_any": []
     }
    ]
   },
   {
    "id": "equipment",
    "label": "Ausstattung",
    "modules": [
     {
      "description": "Materialbestand, Standorte und Ausleihe",
      "enabled": true,
      "extras": [],
      "id": "material",
      "label": "Material",
      "needed_by": [
       "bookings"
      ],
      "released": true,
      "requires": [],
      "requires_any": []
     },
     {
      "description": "Vereinsheim, Schießstand, Plätze und ihre Bereiche",
      "enabled": true,
      "extras": [],
      "id": "infrastructure",
      "label": "Räume und Anlagen",
      "needed_by": [
       "bookings"
      ],
      "released": true,
      "requires": [],
      "requires_any": []
     },
     {
      "description": "Buchungskalender und Anfragen für Material, Räume und Anlagen",
      "enabled": true,
      "extras": [],
      "id": "bookings",
      "label": "Belegung",
      "needed_by": [],
      "released": true,
      "requires": [],
      "requires_any": [
       "material",
       "infrastructure"
      ]
     }
    ]
   },
   {
    "id": "branches",
    "label": "Sparten",
    "modules": [
     {
      "description": "Schießbuch und Schießnachweis im Training, Schießscheiben mit Trefferbild und Fotoauswertung, Vogelschießen",
      "enabled": true,
      "extras": [],
      "id": "shooting",
      "label": "Schießsport",
      "needed_by": [],
      "released": true,
      "requires": [],
      "requires_any": [
       "training",
       "competitions"
      ]
     },
     {
      "description": "Notenbestand mit Stücken, Arrangements, Stimmen und Notendateien",
      "enabled": true,
      "extras": [],
      "id": "scores",
      "label": "Notenarchiv",
      "needed_by": [
       "music"
      ],
      "released": true,
      "requires": [],
      "requires_any": []
     },
     {
      "description": "Auftritte mit Anfrage, Vertrag, Besetzung, Gage, Abrechnung und Auszahlung an die Mitwirkenden, für Kapellen, Tanzgarden, Spielmannszüge, Chöre und Theatergruppen",
      "enabled": true,
      "extras": [],
      "id": "performances",
      "label": "Auftritte",
      "needed_by": [],
      "released": true,
      "requires": [
       "events"
      ],
      "requires_any": []
     },
     {
      "description": "Musiker und Register, Proben, Notenausgabe, Instrumente und Live-Pult",
      "enabled": true,
      "extras": [],
      "id": "music",
      "label": "Musik",
      "needed_by": [],
      "released": true,
      "requires": [
       "events",
       "scores"
      ],
      "requires_any": []
     }
    ]
   },
   {
    "id": "life",
    "label": "Vereinsleben",
    "modules": [
     {
      "description": "Wettbewerbe mit Wertungen, Ranglisten, Wanderpokalen und Urkunden",
      "enabled": true,
      "extras": [],
      "id": "competitions",
      "label": "Wettbewerbe",
      "needed_by": [
       "shooting"
      ],
      "released": true,
      "requires": [],
      "requires_any": []
     },
     {
      "description": "Ausschreibungen an Untereinheiten und Meldungen bestätigen; Meldungen an Veranstalter zusammenstellen und abgeben",
      "enabled": true,
      "extras": [],
      "id": "entries",
      "label": "Ausschreibungen und Meldungen",
      "needed_by": [],
      "released": true,
      "requires": [],
      "requires_any": []
     },
     {
      "description": "Zeitleiste der Vereinsgeschichte mit Kapiteln, Bildern und Excel-Import",
      "enabled": true,
      "extras": [],
      "id": "chronicle",
      "label": "Chronik",
      "needed_by": [],
      "released": true,
      "requires": [],
      "requires_any": []
     },
     {
      "description": "Sammelbestellungen wie Vereinskleidung oder Festschrift, auch reine Größenabfragen",
      "enabled": true,
      "extras": [],
      "id": "orders",
      "label": "Bestellungen",
      "needed_by": [],
      "released": true,
      "requires": [],
      "requires_any": []
     },
     {
      "description": "Strichliste für Getränke und Speisen im Vereinsheim und auf Festen, abgerechnet per Rechnung oder Lastschrift; kein Barverkauf",
      "enabled": true,
      "extras": [],
      "id": "tabs",
      "label": "Verzehrkonto",
      "needed_by": [],
      "released": true,
      "requires": [
       "members",
       "billing"
      ],
      "requires_any": []
     }
    ]
   },
   {
    "id": "communication",
    "label": "Kommunikation",
    "modules": [
     {
      "description": "E-Mails, Serienbriefe und Briefe an Mitglieder",
      "enabled": true,
      "extras": [],
      "id": "circulars",
      "label": "Rundschreiben",
      "needed_by": [],
      "released": true,
      "requires": [],
      "requires_any": []
     },
     {
      "description": "Kurze Neuigkeiten mit Foto im Mitgliederbereich und in der App, auf Wunsch mit Push",
      "enabled": true,
      "extras": [],
      "id": "pinboard",
      "label": "Pinnwand",
      "needed_by": [],
      "released": true,
      "requires": [],
      "requires_any": []
     },
     {
      "description": "Umfragen und Meinungsbilder: Termin finden, Essenswahl, wer fährt mit, auf Wunsch anonym",
      "enabled": true,
      "extras": [],
      "id": "surveys",
      "label": "Umfragen",
      "needed_by": [],
      "released": true,
      "requires": [],
      "requires_any": []
     },
     {
      "description": "Dokumentenablage mit Ordnern, Freigaben und Papierkorb",
      "enabled": true,
      "extras": [],
      "id": "docs",
      "label": "Dokumente",
      "needed_by": [],
      "released": true,
      "requires": [],
      "requires_any": []
     }
    ]
   },
   {
    "id": "website",
    "label": "Webseite",
    "modules": [
     {
      "description": "Inhalte und Einrichtung der Vereinswebseite",
      "enabled": true,
      "extras": [],
      "id": "website",
      "label": "Webseite",
      "needed_by": [
       "mcp",
       "social"
      ],
      "released": true,
      "requires": [],
      "requires_any": []
     },
     {
      "description": "Beiträge aus Instagram und Facebook übernehmen und auf der Webseite zeigen",
      "enabled": true,
      "extras": [],
      "id": "social",
      "label": "Social Media",
      "needed_by": [],
      "released": true,
      "requires": [
       "website"
      ],
      "requires_any": []
     }
    ]
   },
   {
    "id": "finance",
    "label": "Finanzen",
    "modules": [
     {
      "description": "Kassenbuch, Konten, Belege, Abschluss",
      "enabled": true,
      "extras": [
       {
        "id": "cash_counts",
        "label": "Zählprotokoll und Kassenbericht für Feste",
        "on": true
       },
       {
        "id": "datev",
        "label": "DATEV-Export",
        "on": true
       }
      ],
      "id": "finance",
      "label": "Kasse",
      "needed_by": [
       "donations",
       "expenses",
       "grants",
       "tax"
      ],
      "released": true,
      "requires": [],
      "requires_any": []
     },
     {
      "description": "Steuerliche Bereiche in der Kasse, Auswertung nach Bereichen und Rücklagen",
      "enabled": true,
      "extras": [
       {
        "id": "tax_areas",
        "label": "Steuerliche Bereiche in der Kasse",
        "on": true
       },
       {
        "id": "reserves",
        "label": "Rücklagen führen",
        "on": true
       }
      ],
      "id": "tax",
      "label": "Steuern & Gemeinnützigkeit",
      "needed_by": [],
      "released": true,
      "requires": [
       "finance"
      ],
      "requires_any": []
     },
     {
      "description": "Zuwendungen erfassen und Bestätigungen nach amtlichem Muster ausstellen",
      "enabled": true,
      "extras": [],
      "id": "donations",
      "label": "Zuwendungsbestätigungen",
      "needed_by": [],
      "released": true,
      "requires": [
       "finance"
      ],
      "requires_any": []
     },
     {
      "description": "Anträge, Bescheide und Fristen für Zuschüsse; Auszahlungen und Ausgaben aus dem Kassenbuch ergeben den Verwendungsnachweis",
      "enabled": true,
      "extras": [],
      "id": "grants",
      "label": "Zuschüsse und Fördermittel",
      "needed_by": [],
      "released": true,
      "requires": [
       "finance"
      ],
      "requires_any": []
     },
     {
      "description": "Mitglieder melden selbst bezahlte Ausgaben mit Foto des Belegs, die Kasse prüft, gibt frei und zahlt aus",
      "enabled": true,
      "extras": [
       {
        "id": "mileage",
        "label": "Fahrtkosten erstatten",
        "on": true
       },
       {
        "id": "advances",
        "label": "Vorschüsse",
        "on": false
       },
       {
        "id": "expense_links",
        "label": "Einreichen über einen persönlichen Link (ohne Zugang)",
        "on": false
       }
      ],
      "id": "expenses",
      "label": "Auslagen erstatten",
      "needed_by": [],
      "released": true,
      "requires": [
       "finance",
       "portal"
      ],
      "requires_any": []
     },
     {
      "description": "Beitragsläufe, Rechnungen, Mahnungen, Lastschrift",
      "enabled": true,
      "extras": [
       {
        "id": "sepa",
        "label": "SEPA-Lastschrift",
        "on": true
       },
       {
        "id": "fee_proofs",
        "label": "Beitragsnachweise: Ermäßigung nur mit Nachweis",
        "on": true
       },
       {
        "id": "vat",
        "label": "Umsatzsteuer auf Rechnungen ausweisen",
        "on": false
       }
      ],
      "id": "billing",
      "label": "Beiträge und Rechnungen",
      "needed_by": [
       "punchcards",
       "tabs"
      ],
      "released": true,
      "requires": [],
      "requires_any": []
     }
    ]
   },
   {
    "id": "connections",
    "label": "Zugänge und Anbindungen",
    "modules": [
     {
      "description": "Mitglieder melden sich an und sehen ihre Daten, Termine und Rechnungen",
      "enabled": true,
      "extras": [
       {
        "id": "contact_approval",
        "label": "Geänderte Kontaktdaten erst nach Bestätigung übernehmen",
        "on": false
       },
       {
        "id": "member_cancellation",
        "label": "Kündigung durch das Mitglied im Mitgliederbereich",
        "on": true
       }
      ],
      "id": "portal",
      "label": "Mitgliederbereich",
      "needed_by": [
       "expenses",
       "rides"
      ],
      "released": true,
      "requires": [
       "members"
      ],
      "requires_any": []
     },
     {
      "description": "Hauptamtliche, Minijobber, Honorarkräfte und Beauftragte ohne Mitgliedschaft mit eigenem Konto und genau festgelegten Rechten",
      "enabled": true,
      "extras": [],
      "id": "staff",
      "label": "Mitarbeitende",
      "needed_by": [],
      "released": true,
      "requires": [],
      "requires_any": []
     },
     {
      "description": "KI-Assistenten mit HUBIplan verbinden, die Webseite als Entwurf bearbeiten (nur mit dem Zusatzrecht und Zwei-Faktor-Anmeldung)",
      "enabled": true,
      "extras": [],
      "id": "mcp",
      "label": "KI-Assistenten",
      "needed_by": [],
      "released": true,
      "requires": [
       "website"
      ],
      "requires_any": []
     },
     {
      "description": "Anderen Programmen, etwa einer Verbandssoftware oder einer eigenen Webseite, mit einem Schlüssel ausgewählte Daten zum Lesen geben (nur mit dem Zusatzrecht und Zwei-Faktor-Anmeldung)",
      "enabled": true,
      "extras": [],
      "id": "api",
      "label": "API für andere Programme",
      "needed_by": [],
      "released": true,
      "requires": [],
      "requires_any": []
     }
    ]
   }
  ]
 }
]

export const vorlagen: (ModuleTemplate[])[] = [
 [
  {
   "id": "general",
   "label": "Allgemeiner Verein",
   "modules": [
    "awards",
    "billing",
    "circulars",
    "docs",
    "events",
    "finance",
    "members",
    "obligations",
    "orders",
    "pinboard",
    "portal",
    "qualifications",
    "surveys",
    "todos"
   ],
   "org_type": "club",
   "units": {
    "gender": "f",
    "label": "Abteilung",
    "label_en": "Abteilung",
    "plural": "Abteilungen",
    "plural_en": "Abteilungen"
   },
   "units_in_menu": true
  },
  {
   "id": "shooting",
   "label": "Schützenverein",
   "modules": [
    "awards",
    "billing",
    "bookings",
    "cards",
    "chronicle",
    "circulars",
    "competitions",
    "docs",
    "events",
    "finance",
    "honors",
    "infrastructure",
    "material",
    "members",
    "obligations",
    "orders",
    "pinboard",
    "portal",
    "qualifications",
    "shooting",
    "surveys",
    "tax",
    "todos"
   ],
   "org_type": "club",
   "units": {
    "gender": "m",
    "label": "Zug",
    "label_en": "Zug",
    "plural": "Züge",
    "plural_en": "Züge"
   },
   "units_in_menu": true
  },
  {
   "id": "music",
   "label": "Musikverein / Kapelle",
   "modules": [
    "awards",
    "billing",
    "chronicle",
    "circulars",
    "docs",
    "events",
    "finance",
    "material",
    "members",
    "music",
    "obligations",
    "orders",
    "performances",
    "pinboard",
    "portal",
    "qualifications",
    "scores",
    "surveys",
    "tax",
    "todos"
   ],
   "org_type": "club",
   "units": {
    "gender": "n",
    "label": "Register",
    "label_en": "Register",
    "plural": "Register",
    "plural_en": "Register"
   },
   "units_in_menu": true
  },
  {
   "id": "choir",
   "label": "Chor",
   "modules": [
    "awards",
    "billing",
    "chronicle",
    "circulars",
    "docs",
    "events",
    "finance",
    "members",
    "obligations",
    "orders",
    "pinboard",
    "portal",
    "qualifications",
    "scores",
    "surveys",
    "todos"
   ],
   "org_type": "club",
   "units": {
    "gender": "f",
    "label": "Stimme",
    "label_en": "Stimme",
    "plural": "Stimmen",
    "plural_en": "Stimmen"
   },
   "units_in_menu": true
  },
  {
   "id": "sports",
   "label": "Sportverein",
   "modules": [
    "awards",
    "billing",
    "bookings",
    "cards",
    "circulars",
    "competitions",
    "docs",
    "events",
    "finance",
    "helpers",
    "infrastructure",
    "members",
    "obligations",
    "orders",
    "pinboard",
    "portal",
    "qualifications",
    "surveys",
    "tax",
    "todos"
   ],
   "org_type": "club",
   "units": {
    "gender": "f",
    "label": "Abteilung",
    "label_en": "Abteilung",
    "plural": "Abteilungen",
    "plural_en": "Abteilungen"
   },
   "units_in_menu": true
  },
  {
   "id": "support",
   "label": "Förderverein",
   "modules": [
    "billing",
    "circulars",
    "docs",
    "donations",
    "finance",
    "members",
    "obligations",
    "orders",
    "pinboard",
    "portal",
    "qualifications",
    "surveys",
    "todos"
   ],
   "org_type": "club",
   "units": null,
   "units_in_menu": true
  },
  {
   "id": "cashbook",
   "label": "Kassenbuch (nur Kasse)",
   "modules": [
    "finance"
   ],
   "org_type": "club",
   "units": null,
   "units_in_menu": false
  },
  {
   "id": "cashbook_nonprofit",
   "label": "Kassenbuch für gemeinnützige Vereine",
   "modules": [
    "donations",
    "finance",
    "tax"
   ],
   "org_type": "club",
   "units": null,
   "units_in_menu": false
  },
  {
   "id": "federation",
   "label": "Dachverband",
   "modules": [
    "awards",
    "billing",
    "circulars",
    "docs",
    "entries",
    "events",
    "finance",
    "members",
    "obligations",
    "qualifications",
    "todos"
   ],
   "org_type": "federation",
   "units": null,
   "units_in_menu": true
  }
 ]
]
