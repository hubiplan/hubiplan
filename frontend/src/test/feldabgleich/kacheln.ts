// Erzeugt von scripts/feldabgleich.mjs aus backend/config/feldabgleich, nicht von Hand ändern.
// Echte Antworten des Servers (Demoverein, erfundene Daten). Meldet die Typprüfung
// hier einen Fehler, passen Server und Typ nicht zusammen: den Typ in
// src/api/homeTiles.ts anpassen (oder den Server).
import type { HomeTilesData } from '../../api/homeTiles.ts'

export const mitglied: (HomeTilesData)[] = [
 {
  "scope": "p135",
  "tiles": [
   {
    "content": {
     "figures": [
      {
       "label": "Geleistet",
       "tone": null,
       "value": "0 Std."
      },
      {
       "label": "Soll",
       "tone": null,
       "value": "6 Std."
      },
      {
       "label": "Noch offen",
       "tone": "warn",
       "value": "6 Std."
      }
     ],
     "link": "/mein-bereich/helferdienste",
     "link_label": "Zu den Helferdiensten",
     "reason": "Bis 31.12.2026 fehlen dir noch 6 Std..",
     "rows": [],
     "text": "Fehlen am 31.12.2026 noch Stunden, kostet jede 15,00 €, zurzeit zusammen 90,00 €."
    },
    "default_on": false,
    "description": "Geleistet, Soll und was noch offen ist",
    "key": "meine-arbeitsstunden",
    "shown": true,
    "state": "auto",
    "title": "Meine Arbeitsstunden",
    "urgent": true
   },
   {
    "content": {
     "figures": [],
     "link": "/mein-bereich/umfragen",
     "link_label": "Zu den Umfragen",
     "reason": "Eine Umfrage wartet auf deine Antwort.",
     "rows": [
      {
       "detail": "bis Sa. 19.12. 10:48",
       "link": "/mein-bereich/umfragen",
       "title": "Termin für das Grillfest",
       "tone": "warn"
      }
     ],
     "text": ""
    },
    "default_on": false,
    "description": "Umfragen, die noch auf deine Antwort warten",
    "key": "umfragen",
    "shown": true,
    "state": "auto",
    "title": "Offene Umfragen",
    "urgent": true
   },
   {
    "content": {
     "figures": [
      {
       "label": "Neue Beiträge",
       "tone": "warn",
       "value": "5"
      }
     ],
     "link": "/mein-bereich/pinnwand",
     "link_label": "Zur Pinnwand",
     "reason": "5 neue Beiträge auf der Pinnwand.",
     "rows": [
      {
       "detail": "Vera Vorstand · 08.12.2026",
       "link": "/mein-bereich/pinnwand",
       "title": "Arbeitseinsatz am Schützenhaus am Samstag ab 9 Uhr: Dachrinnen, Hecke und Festp…",
       "tone": null
      },
      {
       "detail": "Vera Vorstand · 09.12.2026",
       "link": "/mein-bereich/pinnwand",
       "title": "Fundsache: Schlüsselbund",
       "tone": null
      },
      {
       "detail": "Vera Vorstand · 06.12.2026",
       "link": "/mein-bereich/pinnwand",
       "title": "Die Sammelbestellung für Vereinsjacken und Poloshirts läuft. Größen und Mengen …",
       "tone": null
      }
     ],
     "text": ""
    },
    "default_on": false,
    "description": "Neue Beiträge auf der Pinnwand",
    "key": "pinnwand",
    "shown": true,
    "state": "auto",
    "title": "Pinnwand",
    "urgent": true
   },
   {
    "content": {
     "figures": [],
     "link": "/termine",
     "link_label": "Zum Kalender",
     "reason": "",
     "rows": [],
     "text": "Du bist zurzeit für nichts angemeldet."
    },
    "default_on": false,
    "description": "Veranstaltungen, für die du angemeldet bist",
    "key": "meine-anmeldungen",
    "shown": false,
    "state": "auto",
    "title": "Meine Anmeldungen",
    "urgent": false
   },
   {
    "content": {
     "figures": [],
     "link": "/mein-bereich/bestellungen",
     "link_label": "Zu den Bestellungen",
     "reason": "",
     "rows": [
      {
       "detail": "bis 27.12.2026 · bestellt",
       "link": "/mein-bereich/bestellungen",
       "title": "Vereinsjacke und Poloshirt",
       "tone": null
      }
     ],
     "text": ""
    },
    "default_on": false,
    "description": "Laufende Sammelbestellungen, bei denen du noch bestellen kannst",
    "key": "sammelbestellung",
    "shown": false,
    "state": "auto",
    "title": "Sammelbestellung",
    "urgent": false
   },
   {
    "content": {
     "figures": [
      {
       "label": "Schießtermine (12 Monate)",
       "tone": null,
       "value": "3 / 18"
      }
     ],
     "link": "/mein-bereich/training",
     "link_label": "Zum Schießbuch",
     "reason": "Dein letzter Schießtermin war am 12.11.2026; für den Nachweis zählt jeder Monat.",
     "rows": [
      {
       "detail": "zuletzt 12.11.2026",
       "link": "/mein-bereich/training",
       "title": "Langwaffe",
       "tone": null
      }
     ],
     "text": ""
    },
    "default_on": false,
    "description": "Stand für Erwerb und Besitz nach § 14 WaffG und letzte Schießtermine",
    "key": "schiessnachweis",
    "shown": true,
    "state": "auto",
    "title": "Mein Schießnachweis",
    "urgent": true
   }
  ]
 }
]

export const verein: (HomeTilesData)[] = [
 {
  "scope": "o1598",
  "tiles": [
   {
    "content": {
     "figures": [
      {
       "label": "Girokonto",
       "tone": null,
       "value": "10.869,17 €"
      },
      {
       "label": "Barkasse",
       "tone": null,
       "value": "2.229,25 €"
      },
      {
       "label": "Sparkonto Rücklage",
       "tone": null,
       "value": "20.037,50 €"
      },
      {
       "label": "Offene Forderung",
       "tone": null,
       "value": "25,00 €"
      }
     ],
     "link": "/finanzen",
     "link_label": "Zu den Finanzen",
     "reason": "Eine Lastschrift ist fällig.",
     "rows": [
      {
       "detail": "Lastschriftlauf anlegen",
       "link": "/finanzen/lastschrift",
       "title": "1 Rechnung kann per Lastschrift eingezogen werden",
       "tone": "warn"
      }
     ],
     "text": ""
    },
    "default_on": false,
    "description": "Kontostände, offene Forderungen, fällige Lastschrift",
    "key": "kasse",
    "shown": true,
    "state": "auto",
    "title": "Kasse auf einen Blick",
    "urgent": true
   },
   {
    "content": {
     "figures": [],
     "link": "/termine",
     "link_label": "Zum Kalender",
     "reason": "",
     "rows": [
      {
       "detail": "16 angemeldet · 104 Plätze frei",
       "link": "/termine?termin=2079&datum=2027-01-23",
       "title": "Familienfest mit Kinderschützenfest · Sa. 23.01. 11:00",
       "tone": null
      }
     ],
     "text": ""
    },
    "default_on": false,
    "description": "Angemeldet, freie Plätze und unbezahlt je Veranstaltung",
    "key": "anmeldungen",
    "shown": false,
    "state": "auto",
    "title": "Laufende Anmeldungen",
    "urgent": false
   },
   {
    "content": {
     "figures": [
      {
       "label": "Mitglieder",
       "tone": null,
       "value": "212"
      },
      {
       "label": "Eintritte 2026",
       "tone": null,
       "value": "0"
      },
      {
       "label": "Austritte 2026",
       "tone": null,
       "value": "0"
      }
     ],
     "link": "/mitglieder/entwicklung/stichtag",
     "link_label": "Zur Stichtagsstatistik",
     "reason": "",
     "rows": [],
     "text": ""
    },
    "default_on": false,
    "description": "Mitglieder, Eintritte und Austritte im Geschäftsjahr",
    "key": "verein-zahlen",
    "shown": false,
    "state": "auto",
    "title": "Verein in Zahlen",
    "urgent": false
   },
   {
    "content": {
     "figures": [],
     "link": "/belegung",
     "link_label": "Zur Belegung",
     "reason": "",
     "rows": [
      {
       "detail": "Fr. 11.12. 10:00–14:00",
       "link": "/belegung?ab=2026-12-11",
       "title": "Gemeinschaftsraum",
       "tone": null
      }
     ],
     "text": ""
    },
    "default_on": false,
    "description": "Wer Vereinsheim, Räume oder Material in den nächsten sieben Tagen nutzt",
    "key": "belegung",
    "shown": false,
    "state": "auto",
    "title": "Belegung diese Woche",
    "urgent": false
   },
   {
    "content": {
     "figures": [
      {
       "label": "Soll erfüllt",
       "tone": null,
       "value": "0 / 164"
      },
      {
       "label": "Noch offen",
       "tone": "warn",
       "value": "164"
      },
      {
       "label": "Ersatzbeitrag bisher",
       "tone": null,
       "value": "13.520,00 €"
      }
     ],
     "link": "/finanzen/beitraege",
     "link_label": "Zu den Beitragsregeln",
     "reason": "Das Geschäftsjahr endet am 31.12.2026.",
     "rows": [],
     "text": "Stand im Geschäftsjahr 2026, das am 31.12.2026 endet."
    },
    "default_on": false,
    "description": "Wer das Soll erfüllt hat und wie viel Ersatzbeitrag sich ergibt",
    "key": "arbeitsstunden",
    "shown": true,
    "state": "auto",
    "title": "Arbeitsstunden-Stand",
    "urgent": true
   },
   {
    "content": {
     "figures": [
      {
       "label": "Einnahmen",
       "tone": null,
       "value": "27.333,00 € von 26.050,00 €"
      },
      {
       "label": "Ausgaben",
       "tone": null,
       "value": "17.967,45 € von 19.150,00 €"
      }
     ],
     "link": "/finanzen/haushaltsplan",
     "link_label": "Zum Haushaltsplan",
     "reason": "Eine Position liegt über dem Plan.",
     "rows": [
      {
       "detail": "1.800,00 € von 1.600,00 €",
       "link": "/finanzen/haushaltsplan",
       "title": "Saalmiete",
       "tone": "bad"
      },
      {
       "detail": "1.285,00 € von 1.150,00 €",
       "link": "/finanzen/haushaltsplan",
       "title": "Musik und Tambourkorps (Tambour)",
       "tone": "bad"
      },
      {
       "detail": "633,50 € von 550,00 €",
       "link": "/finanzen/haushaltsplan",
       "title": "Ehrungen und Orden",
       "tone": "bad"
      }
     ],
     "text": "94 % des Geschäftsjahres sind vorbei."
    },
    "default_on": false,
    "description": "Einnahmen und Ausgaben gegen den Plan, Positionen über Plan",
    "key": "haushalt",
    "shown": true,
    "state": "auto",
    "title": "Haushaltsplan: Plan und Ist",
    "urgent": true
   },
   {
    "content": {
     "figures": [
      {
       "label": "Neu auf der Pinnwand (14 Tage)",
       "tone": null,
       "value": "6"
      }
     ],
     "link": "/umfragen",
     "link_label": "Zu den Umfragen",
     "reason": "Eine Umfrage läuft.",
     "rows": [
      {
       "detail": "1 Antwort · endet Mi. 16.12. 10:48",
       "link": "/umfragen?umfrage=184",
       "title": "Ausflug im Sommer",
       "tone": null
      },
      {
       "detail": "14 Antworten · endet Sa. 19.12. 10:48",
       "link": "/umfragen?umfrage=182",
       "title": "Termin für das Grillfest",
       "tone": null
      }
     ],
     "text": ""
    },
    "default_on": false,
    "description": "Laufende Umfragen mit Rücklauf, neue Beiträge",
    "key": "umfragen-pinnwand",
    "shown": true,
    "state": "auto",
    "title": "Umfragen und Pinnwand",
    "urgent": true
   },
   {
    "content": {
     "figures": [
      {
       "label": "Anträge",
       "tone": null,
       "value": "1"
      },
      {
       "label": "Noch Tage",
       "tone": null,
       "value": "30"
      }
     ],
     "link": "/versammlungen?versammlung=245",
     "link_label": "Zu den Versammlungen",
     "reason": "Die nächste Versammlung ist am 08.01.2027.",
     "rows": [
      {
       "detail": "Fr. 08.01. 19:00 · eingeladen",
       "link": "/versammlungen?versammlung=245",
       "title": "Jahreshauptversammlung",
       "tone": null
      }
     ],
     "text": ""
    },
    "default_on": false,
    "description": "Datum, Einladungsfrist und Anträge",
    "key": "versammlung",
    "shown": true,
    "state": "auto",
    "title": "Nächste Versammlung",
    "urgent": true
   },
   {
    "content": {
     "figures": [],
     "link": "/bestellungen",
     "link_label": "Zu den Bestellungen",
     "reason": "",
     "rows": [
      {
       "detail": "bis 27.12.2026 · 17 Bestellungen",
       "link": "/bestellungen",
       "title": "Vereinsjacke und Poloshirt",
       "tone": null
      }
     ],
     "text": ""
    },
    "default_on": false,
    "description": "Laufende Sammelbestellungen mit Bestellschluss und Zahl der Bestellungen",
    "key": "sammelbestellungen",
    "shown": false,
    "state": "auto",
    "title": "Sammelbestellungen",
    "urgent": false
   },
   {
    "content": {
     "figures": [],
     "link": "/training",
     "link_label": "Zum Training",
     "reason": "",
     "rows": [
      {
       "detail": "10.12.2026 · 19:00",
       "link": "/training",
       "title": "Kleinkaliber 50 m",
       "tone": null
      },
      {
       "detail": "10.12.2026 · 19:00 · Tambourkorps Musterstadt",
       "link": "/training",
       "title": "Probe Tambourkorps",
       "tone": null
      }
     ],
     "text": ""
    },
    "default_on": false,
    "description": "Übungsabende und Trainings der nächsten sieben Tage mit Anwesenheit",
    "key": "training",
    "shown": false,
    "state": "auto",
    "title": "Training diese Woche",
    "urgent": false
   }
  ]
 }
]
