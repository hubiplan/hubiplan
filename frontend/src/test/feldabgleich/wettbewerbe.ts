// Erzeugt von scripts/feldabgleich.mjs aus backend/config/feldabgleich, nicht von Hand ändern.
// Echte Antworten des Servers (Demoverein, erfundene Daten). Meldet die Typprüfung
// hier einen Fehler, passen Server und Typ nicht zusammen: den Typ in
// src/api/competitions.ts anpassen (oder den Server).
import type { BirdState, Competition, CompetitionCandidates, CompetitionDetail, GuestAdult, MemberChoice, PhotoSamples, ShootOff, StandAccessInfo, Standings, Starter, TargetCatalog, Team } from '../../api/competitions.ts'

export const fotoproben: (PhotoSamples)[] = [
 {
  "can_manage": true,
  "changed_at": null,
  "count": 0,
  "enabled": false
 }
]

export const gaeste: (GuestAdult[])[] = [
 [],
 [
  {
   "adult": false,
   "club": "SV Nachbardorf",
   "id": 19372,
   "kind": "starter",
   "name": "Gerd Gast"
  }
 ]
]

export const liste: (Competition[])[] = [
 [
  {
   "certificate_template": null,
   "date": "2025-05-16",
   "description": "",
   "details": [],
   "discipline": "Luftgewehr",
   "drop_out": true,
   "event": null,
   "fixed_order": false,
   "form": "rangliste",
   "generation": 0,
   "id": 1308,
   "location": "Schießstand am Schützenhaus",
   "lots": null,
   "occasion": "",
   "organizer": "",
   "own": true,
   "series": 335,
   "share_ranking": false,
   "starter_count": 28,
   "status": "endgueltig",
   "status_label": "endgültig",
   "title": "Korpspokalschießen 2025",
   "total_shots": null,
   "web_slug": "korpspokalschiessen-2025",
   "web_slug_auto": true,
   "website": "abschluss",
   "website_depth": "alle"
  },
  {
   "certificate_template": null,
   "date": "2026-05-16",
   "description": "",
   "details": [],
   "discipline": "Luftgewehr",
   "drop_out": true,
   "event": null,
   "fixed_order": false,
   "form": "rangliste",
   "generation": 0,
   "id": 1309,
   "location": "Schießstand am Schützenhaus",
   "lots": null,
   "occasion": "",
   "organizer": "",
   "own": true,
   "series": 335,
   "share_ranking": false,
   "starter_count": 29,
   "status": "endgueltig",
   "status_label": "endgültig",
   "title": "Korpspokalschießen 2026",
   "total_shots": null,
   "web_slug": "korpspokalschiessen-2026",
   "web_slug_auto": true,
   "website": "abschluss",
   "website_depth": "alle"
  },
  {
   "certificate_template": null,
   "date": "2027-04-18",
   "description": "",
   "details": [],
   "discipline": "Luftgewehr",
   "drop_out": true,
   "event": null,
   "fixed_order": false,
   "form": "rangliste",
   "generation": 0,
   "id": 1310,
   "location": "Schießstand am Schützenhaus",
   "lots": null,
   "occasion": "",
   "organizer": "",
   "own": true,
   "series": null,
   "share_ranking": false,
   "starter_count": 0,
   "status": "vorbereitung",
   "status_label": "Vorbereitung",
   "title": "Vereinsmeisterschaft 2027",
   "total_shots": null,
   "web_slug": "vereinsmeisterschaft-2027",
   "web_slug_auto": true,
   "website": "aus",
   "website_depth": "top3"
  },
  {
   "certificate_template": null,
   "date": "2026-12-02",
   "description": "",
   "details": [],
   "discipline": "",
   "drop_out": true,
   "event": null,
   "fixed_order": false,
   "form": "vogel",
   "generation": 0,
   "id": 1311,
   "location": "",
   "lots": null,
   "occasion": "",
   "organizer": "",
   "own": true,
   "series": null,
   "share_ranking": false,
   "starter_count": 1,
   "status": "laeuft",
   "status_label": "läuft",
   "title": "Vogelschießen",
   "total_shots": null,
   "web_slug": "vogelschiessen-2026",
   "web_slug_auto": true,
   "website": "live",
   "website_depth": "alle"
  },
  {
   "certificate_template": null,
   "date": "2027-04-01",
   "description": "",
   "details": [],
   "discipline": "",
   "drop_out": true,
   "event": null,
   "fixed_order": false,
   "form": "rangliste",
   "generation": 0,
   "id": 1312,
   "location": "Beispielhausen",
   "lots": null,
   "occasion": "",
   "organizer": "Bezirksverband Musterland e. V.",
   "own": false,
   "series": null,
   "share_ranking": false,
   "starter_count": 2,
   "status": "vorbereitung",
   "status_label": "Vorbereitung",
   "title": "Bezirksvergleichsschießen",
   "total_shots": null,
   "web_slug": "bezirksvergleichsschiessen-2027",
   "web_slug_auto": true,
   "website": "aus",
   "website_depth": "top3"
  },
  {
   "certificate_template": 5,
   "date": "2026-12-22",
   "description": "",
   "details": [
    {
     "label": "Startgeld",
     "value": "5 €"
    }
   ],
   "discipline": "Luftgewehr",
   "drop_out": true,
   "event": 7725,
   "fixed_order": false,
   "form": "rangliste",
   "generation": 1,
   "id": 1313,
   "location": "",
   "lots": 30,
   "occasion": "",
   "organizer": "",
   "own": true,
   "series": null,
   "share_ranking": false,
   "starter_count": 1,
   "status": "vorbereitung",
   "status_label": "Vorbereitung",
   "title": "Frühjahrsprobe",
   "total_shots": 10,
   "web_slug": "fruehjahrsprobe-2026",
   "web_slug_auto": true,
   "website": "aus",
   "website_depth": "top3"
  }
 ]
]

export const mannschaften: (Team[])[] = [
 [
  {
   "id": 18,
   "members": [
    19370,
    19371
   ],
   "name": "SV Musterstadt I",
   "sort_order": 1
  }
 ]
]

export const mitglieder: (MemberChoice[])[] = [
 [
  {
   "birth_year": 2003,
   "membership": 86410,
   "name": "Anke Annahmer",
   "unit": 9076,
   "unit_name": "Batterie Donnerhall"
  },
  {
   "birth_year": 1996,
   "membership": 86496,
   "name": "Carsten Annahmer",
   "unit": 9084,
   "unit_name": "Tambourkorps Musterstadt"
  },
  {
   "birth_year": 1964,
   "membership": 86365,
   "name": "Dennis Annahmer",
   "unit": 9070,
   "unit_name": "Jägerzug Hörnerklang"
  },
  {
   "birth_year": 2005,
   "membership": 86315,
   "name": "Emil Annahmer",
   "unit": 9064,
   "unit_name": "Grenadierzug Eichenlaub"
  },
  {
   "birth_year": 1997,
   "membership": 86400,
   "name": "Hannes Annahmer",
   "unit": 9074,
   "unit_name": "Zug Gut Schuss"
  },
  {
   "birth_year": 1995,
   "membership": 86319,
   "name": "Jakob Annahmer",
   "unit": 9065,
   "unit_name": "Grenadierzug Treue Kameraden"
  },
  {
   "birth_year": 1992,
   "membership": 86419,
   "name": "Kurt Annahmer",
   "unit": 9076,
   "unit_name": "Batterie Donnerhall"
  },
  {
   "birth_year": 1955,
   "membership": 86374,
   "name": "Nils Annahmer",
   "unit": 9070,
   "unit_name": "Jägerzug Hörnerklang"
  },
  {
   "birth_year": 1949,
   "membership": 86322,
   "name": "Theresa Annahmer",
   "unit": 9065,
   "unit_name": "Grenadierzug Treue Kameraden"
  },
  {
   "birth_year": 1969,
   "membership": 86348,
   "name": "Ulrich Annahmer",
   "unit": 9068,
   "unit_name": "Jägerzug Grünröcke"
  },
  {
   "birth_year": 1975,
   "membership": 86349,
   "name": "Ulrich Annahmer",
   "unit": 9069,
   "unit_name": "Jägerzug Waldeslust"
  },
  {
   "birth_year": 1968,
   "membership": 86425,
   "name": "Viktor Annahmer",
   "unit": 9077,
   "unit_name": "Batterie Pulverdampf"
  },
  {
   "birth_year": 1980,
   "membership": 86491,
   "name": "Viktor Annahmer",
   "unit": 9084,
   "unit_name": "Tambourkorps Musterstadt"
  },
  {
   "birth_year": 1950,
   "membership": 86506,
   "name": "Viktor Annahmer",
   "unit": 9084,
   "unit_name": "Tambourkorps Musterstadt"
  },
  {
   "birth_year": 1954,
   "membership": 86333,
   "name": "Walter Annahmer",
   "unit": 9066,
   "unit_name": "Grenadierzug Frohsinn"
  },
  {
   "birth_year": 2005,
   "membership": 86368,
   "name": "Bruno Ausdenk",
   "unit": 9070,
   "unit_name": "Jägerzug Hörnerklang"
  },
  {
   "birth_year": 1952,
   "membership": 86414,
   "name": "Carsten Ausdenk",
   "unit": 9076,
   "unit_name": "Batterie Donnerhall"
  },
  {
   "birth_year": 1986,
   "membership": 86352,
   "name": "Felix Ausdenk",
   "unit": 9069,
   "unit_name": "Jägerzug Waldeslust"
  },
  {
   "birth_year": 2000,
   "membership": 86324,
   "name": "Greta Ausdenk",
   "unit": 9065,
   "unit_name": "Grenadierzug Treue Kameraden"
  },
  {
   "birth_year": 1967,
   "membership": 86412,
   "name": "Luise Ausdenk",
   "unit": 9076,
   "unit_name": "Batterie Donnerhall"
  },
  {
   "birth_year": 1987,
   "membership": 86325,
   "name": "Albert Ausgedachtler",
   "unit": 9065,
   "unit_name": "Grenadierzug Treue Kameraden"
  },
  {
   "birth_year": 1950,
   "membership": 86454,
   "name": "Bruno Ausgedachtler",
   "unit": 9080,
   "unit_name": "Reiterzug Hufeisen"
  },
  {
   "birth_year": 1964,
   "membership": 86318,
   "name": "Carsten Ausgedachtler",
   "unit": 9065,
   "unit_name": "Grenadierzug Treue Kameraden"
  },
  {
   "birth_year": 1972,
   "membership": 86367,
   "name": "Carsten Ausgedachtler",
   "unit": 9070,
   "unit_name": "Jägerzug Hörnerklang"
  },
  {
   "birth_year": 1981,
   "membership": 86423,
   "name": "Dennis Ausgedachtler",
   "unit": 9077,
   "unit_name": "Batterie Pulverdampf"
  },
  {
   "birth_year": 1986,
   "membership": 86487,
   "name": "Hanna Ausgedachtler",
   "unit": 9084,
   "unit_name": "Tambourkorps Musterstadt"
  },
  {
   "birth_year": 1978,
   "membership": 86362,
   "name": "Hannes Ausgedachtler",
   "unit": 9070,
   "unit_name": "Jägerzug Hörnerklang"
  },
  {
   "birth_year": 1952,
   "membership": 86307,
   "name": "Ida Ausgedachtler",
   "unit": 9064,
   "unit_name": "Grenadierzug Eichenlaub"
  },
  {
   "birth_year": 1998,
   "membership": 86351,
   "name": "Klara Ausgedachtler",
   "unit": 9069,
   "unit_name": "Jägerzug Waldeslust"
  },
  {
   "birth_year": 1979,
   "membership": 86481,
   "name": "Kurt Ausgedachtler",
   "unit": 9084,
   "unit_name": "Tambourkorps Musterstadt"
  },
  {
   "birth_year": 1947,
   "membership": 86393,
   "name": "Paula Ausgedachtler",
   "unit": 9073,
   "unit_name": "Zug Fröhliche Runde"
  },
  {
   "birth_year": 1992,
   "membership": 86509,
   "name": "Sven Ausgedachtler",
   "unit": null,
   "unit_name": ""
  },
  {
   "birth_year": 2009,
   "membership": 86313,
   "name": "Walter Ausgedachtler",
   "unit": 9064,
   "unit_name": "Grenadierzug Eichenlaub"
  },
  {
   "birth_year": 1979,
   "membership": 86504,
   "name": "Bruno Beispielhoff",
   "unit": 9084,
   "unit_name": "Tambourkorps Musterstadt"
  },
  {
   "birth_year": 1956,
   "membership": 86443,
   "name": "Dennis Beispielhoff",
   "unit": 9080,
   "unit_name": "Reiterzug Hufeisen"
  },
  {
   "birth_year": 2002,
   "membership": 86390,
   "name": "Frieda Beispielhoff",
   "unit": 9073,
   "unit_name": "Zug Fröhliche Runde"
  },
  {
   "birth_year": 2008,
   "membership": 86376,
   "name": "Hannes Beispielhoff",
   "unit": 9071,
   "unit_name": "Jägerzug Edelweiß"
  },
  {
   "birth_year": 1992,
   "membership": 86466,
   "name": "Klara Beispielhoff",
   "unit": 9082,
   "unit_name": "Zug Ins Schwarze"
  },
  {
   "birth_year": 1966,
   "membership": 86495,
   "name": "Klara Beispielhoff",
   "unit": 9084,
   "unit_name": "Tambourkorps Musterstadt"
  },
  {
   "birth_year": 1959,
   "membership": 86338,
   "name": "Ludwig Beispielhoff",
   "unit": 9068,
   "unit_name": "Jägerzug Grünröcke"
  },
  {
   "birth_year": 2002,
   "membership": 86327,
   "name": "Nora Beispielhoff",
   "unit": 9065,
   "unit_name": "Grenadierzug Treue Kameraden"
  },
  {
   "birth_year": 1986,
   "membership": 86408,
   "name": "Oskar Beispielhoff",
   "unit": 9074,
   "unit_name": "Zug Gut Schuss"
  },
  {
   "birth_year": 1983,
   "membership": 86341,
   "name": "Paul Beispielhoff",
   "unit": 9068,
   "unit_name": "Jägerzug Grünröcke"
  },
  {
   "birth_year": 1991,
   "membership": 86513,
   "name": "Robert Beispielhoff",
   "unit": null,
   "unit_name": ""
  },
  {
   "birth_year": 1954,
   "membership": 86507,
   "name": "Sven Beispielhoff",
   "unit": 9084,
   "unit_name": "Tambourkorps Musterstadt"
  },
  {
   "birth_year": 1986,
   "membership": 86395,
   "name": "Yannick Beispielhoff",
   "unit": 9073,
   "unit_name": "Zug Fröhliche Runde"
  },
  {
   "birth_year": 1989,
   "membership": 86523,
   "name": "Anke Entwurfner",
   "unit": null,
   "unit_name": ""
  },
  {
   "birth_year": 1989,
   "membership": 86488,
   "name": "Carsten Entwurfner",
   "unit": 9084,
   "unit_name": "Tambourkorps Musterstadt"
  },
  {
   "birth_year": 1953,
   "membership": 86366,
   "name": "Jakob Entwurfner",
   "unit": 9070,
   "unit_name": "Jägerzug Hörnerklang"
  },
  {
   "birth_year": 1970,
   "membership": 86418,
   "name": "Nils Entwurfner",
   "unit": 9076,
   "unit_name": "Batterie Donnerhall"
  },
  {
   "birth_year": 1998,
   "membership": 86310,
   "name": "Oskar Entwurfner",
   "unit": 9064,
   "unit_name": "Grenadierzug Eichenlaub"
  },
  {
   "birth_year": 1988,
   "membership": 86438,
   "name": "Paul Entwurfner",
   "unit": 9079,
   "unit_name": "Reiterzug Steigbügel"
  },
  {
   "birth_year": 1971,
   "membership": 86386,
   "name": "Rita Entwurfner",
   "unit": 9071,
   "unit_name": "Jägerzug Edelweiß"
  },
  {
   "birth_year": 1957,
   "membership": 86350,
   "name": "Ulrich Entwurfner",
   "unit": 9069,
   "unit_name": "Jägerzug Waldeslust"
  },
  {
   "birth_year": 1944,
   "membership": 86451,
   "name": "Gregor Erdachtberg",
   "unit": 9080,
   "unit_name": "Reiterzug Hufeisen"
  },
  {
   "birth_year": 1945,
   "membership": 86417,
   "name": "Hannes Erdachtberg",
   "unit": 9076,
   "unit_name": "Batterie Donnerhall"
  },
  {
   "birth_year": 1948,
   "membership": 86421,
   "name": "Hannes Erdachtberg",
   "unit": 9076,
   "unit_name": "Batterie Donnerhall"
  },
  {
   "birth_year": 1984,
   "membership": 86335,
   "name": "Mia Erdachtberg",
   "unit": 9068,
   "unit_name": "Jägerzug Grünröcke"
  },
  {
   "birth_year": 1962,
   "membership": 86392,
   "name": "Felix Exemplarius",
   "unit": 9073,
   "unit_name": "Zug Fröhliche Runde"
  },
  {
   "birth_year": 1974,
   "membership": 86371,
   "name": "Hanna Exemplarius",
   "unit": 9070,
   "unit_name": "Jägerzug Hörnerklang"
  },
  {
   "birth_year": 1984,
   "membership": 86468,
   "name": "Hanna Exemplarius",
   "unit": 9083,
   "unit_name": "Zug Zehner"
  },
  {
   "birth_year": 1998,
   "membership": 86320,
   "name": "Hannes Exemplarius",
   "unit": 9065,
   "unit_name": "Grenadierzug Treue Kameraden"
  },
  {
   "birth_year": 1995,
   "membership": 86512,
   "name": "Jakob Exemplarius",
   "unit": null,
   "unit_name": ""
  },
  {
   "birth_year": 1968,
   "membership": 86444,
   "name": "Malte Exemplarius",
   "unit": 9080,
   "unit_name": "Reiterzug Hufeisen"
  },
  {
   "birth_year": 1945,
   "membership": 86329,
   "name": "Nils Exemplarius",
   "unit": 9066,
   "unit_name": "Grenadierzug Frohsinn"
  },
  {
   "birth_year": 1997,
   "membership": 86339,
   "name": "Robert Exemplarius",
   "unit": 9068,
   "unit_name": "Jägerzug Grünröcke"
  },
  {
   "birth_year": 1965,
   "membership": 86344,
   "name": "Sven Exemplarius",
   "unit": 9068,
   "unit_name": "Jägerzug Grünröcke"
  },
  {
   "birth_year": 1974,
   "membership": 86437,
   "name": "Sven Exemplarius",
   "unit": 9079,
   "unit_name": "Reiterzug Steigbügel"
  },
  {
   "birth_year": 1968,
   "membership": 86450,
   "name": "Bruno Fiktiwski",
   "unit": 9080,
   "unit_name": "Reiterzug Hufeisen"
  },
  {
   "birth_year": 1999,
   "membership": 86360,
   "name": "Carsten Fiktiwski",
   "unit": 9069,
   "unit_name": "Jägerzug Waldeslust"
  },
  {
   "birth_year": 1999,
   "membership": 86380,
   "name": "Dana Fiktiwski",
   "unit": 9071,
   "unit_name": "Jägerzug Edelweiß"
  },
  {
   "birth_year": 2001,
   "membership": 86430,
   "name": "Felix Fiktiwski",
   "unit": 9077,
   "unit_name": "Batterie Pulverdampf"
  },
  {
   "birth_year": 1977,
   "membership": 86479,
   "name": "Ingo Fiktiwski",
   "unit": 9083,
   "unit_name": "Zug Zehner"
  },
  {
   "birth_year": 1948,
   "membership": 86422,
   "name": "Jakob Fiktiwski",
   "unit": 9077,
   "unit_name": "Batterie Pulverdampf"
  },
  {
   "birth_year": 1977,
   "membership": 86508,
   "name": "Jakob Fiktiwski",
   "unit": 9084,
   "unit_name": "Tambourkorps Musterstadt"
  },
  {
   "birth_year": 1962,
   "membership": 86328,
   "name": "Mia Fiktiwski",
   "unit": 9066,
   "unit_name": "Grenadierzug Frohsinn"
  },
  {
   "birth_year": 1953,
   "membership": 86434,
   "name": "Paul Fiktiwski",
   "unit": 9079,
   "unit_name": "Reiterzug Steigbügel"
  },
  {
   "birth_year": 1951,
   "membership": 86502,
   "name": "Rita Fiktiwski",
   "unit": 9084,
   "unit_name": "Tambourkorps Musterstadt"
  },
  {
   "birth_year": 1977,
   "membership": 86428,
   "name": "Robert Fiktiwski",
   "unit": 9077,
   "unit_name": "Batterie Pulverdampf"
  },
  {
   "birth_year": 1983,
   "membership": 86370,
   "name": "Viktor Fiktiwski",
   "unit": 9070,
   "unit_name": "Jägerzug Hörnerklang"
  },
  {
   "birth_year": 1979,
   "membership": 86525,
   "name": "Karl Kassenprüfer",
   "unit": 9064,
   "unit_name": "Grenadierzug Eichenlaub"
  },
  {
   "birth_year": 1975,
   "membership": 86388,
   "name": "Albert Modellhaus",
   "unit": 9073,
   "unit_name": "Zug Fröhliche Runde"
  },
  {
   "birth_year": 1972,
   "membership": 86474,
   "name": "Carsten Modellhaus",
   "unit": 9083,
   "unit_name": "Zug Zehner"
  },
  {
   "birth_year": 1992,
   "membership": 86389,
   "name": "Gregor Modellhaus",
   "unit": 9073,
   "unit_name": "Zug Fröhliche Runde"
  },
  {
   "birth_year": 1962,
   "membership": 86494,
   "name": "Gregor Modellhaus",
   "unit": 9084,
   "unit_name": "Tambourkorps Musterstadt"
  },
  {
   "birth_year": 1989,
   "membership": 86398,
   "name": "Ingo Modellhaus",
   "unit": 9074,
   "unit_name": "Zug Gut Schuss"
  },
  {
   "birth_year": 1972,
   "membership": 86337,
   "name": "Nils Modellhaus",
   "unit": 9068,
   "unit_name": "Jägerzug Grünröcke"
  },
  {
   "birth_year": 1993,
   "membership": 86498,
   "name": "Oskar Modellhaus",
   "unit": 9084,
   "unit_name": "Tambourkorps Musterstadt"
  },
  {
   "birth_year": 1971,
   "membership": 86521,
   "name": "Robert Modellhaus",
   "unit": null,
   "unit_name": ""
  },
  {
   "birth_year": 1960,
   "membership": 86489,
   "name": "Viktor Modellhaus",
   "unit": 9084,
   "unit_name": "Tambourkorps Musterstadt"
  },
  {
   "birth_year": 1984,
   "membership": 86331,
   "name": "Britta Musterfeld",
   "unit": 9066,
   "unit_name": "Grenadierzug Frohsinn"
  },
  {
   "birth_year": 1986,
   "membership": 86402,
   "name": "Britta Musterfeld",
   "unit": 9074,
   "unit_name": "Zug Gut Schuss"
  },
  {
   "birth_year": 1981,
   "membership": 86403,
   "name": "Carsten Musterfeld",
   "unit": 9074,
   "unit_name": "Zug Gut Schuss"
  },
  {
   "birth_year": 1960,
   "membership": 86406,
   "name": "Felix Musterfeld",
   "unit": 9074,
   "unit_name": "Zug Gut Schuss"
  },
  {
   "birth_year": 1948,
   "membership": 86463,
   "name": "Frieda Musterfeld",
   "unit": 9082,
   "unit_name": "Zug Ins Schwarze"
  },
  {
   "birth_year": 1958,
   "membership": 86394,
   "name": "Greta Musterfeld",
   "unit": 9073,
   "unit_name": "Zug Fröhliche Runde"
  },
  {
   "birth_year": 1947,
   "membership": 86357,
   "name": "Mia Musterfeld",
   "unit": 9069,
   "unit_name": "Jägerzug Waldeslust"
  },
  {
   "birth_year": 1951,
   "membership": 86436,
   "name": "Anke Musterkötter",
   "unit": 9079,
   "unit_name": "Reiterzug Steigbügel"
  },
  {
   "birth_year": 1964,
   "membership": 86462,
   "name": "Britta Musterkötter",
   "unit": 9082,
   "unit_name": "Zug Ins Schwarze"
  },
  {
   "birth_year": 2006,
   "membership": 86467,
   "name": "Carsten Musterkötter",
   "unit": 9083,
   "unit_name": "Zug Zehner"
  },
  {
   "birth_year": 1947,
   "membership": 86473,
   "name": "Dana Musterkötter",
   "unit": 9083,
   "unit_name": "Zug Zehner"
  },
  {
   "birth_year": 1999,
   "membership": 86449,
   "name": "Eva Musterkötter",
   "unit": 9080,
   "unit_name": "Reiterzug Hufeisen"
  },
  {
   "birth_year": 1954,
   "membership": 86409,
   "name": "Ida Musterkötter",
   "unit": 9076,
   "unit_name": "Batterie Donnerhall"
  },
  {
   "birth_year": 1996,
   "membership": 86369,
   "name": "Julia Musterkötter",
   "unit": 9070,
   "unit_name": "Jägerzug Hörnerklang"
  },
  {
   "birth_year": 1998,
   "membership": 86522,
   "name": "Kurt Musterkötter",
   "unit": null,
   "unit_name": ""
  },
  {
   "birth_year": 1994,
   "membership": 86356,
   "name": "Malte Musterkötter",
   "unit": 9069,
   "unit_name": "Jägerzug Waldeslust"
  },
  {
   "birth_year": 1977,
   "membership": 86411,
   "name": "Malte Musterkötter",
   "unit": 9076,
   "unit_name": "Batterie Donnerhall"
  },
  {
   "birth_year": 1966,
   "membership": 86326,
   "name": "Nils Musterkötter",
   "unit": 9065,
   "unit_name": "Grenadierzug Treue Kameraden"
  },
  {
   "birth_year": 1955,
   "membership": 86439,
   "name": "Nils Musterkötter",
   "unit": 9079,
   "unit_name": "Reiterzug Steigbügel"
  },
  {
   "birth_year": 1984,
   "membership": 86375,
   "name": "Nora Musterkötter",
   "unit": 9070,
   "unit_name": "Jägerzug Hörnerklang"
  },
  {
   "birth_year": 1951,
   "membership": 86452,
   "name": "Paul Musterkötter",
   "unit": 9080,
   "unit_name": "Reiterzug Hufeisen"
  },
  {
   "birth_year": 1988,
   "membership": 86431,
   "name": "Rita Musterkötter",
   "unit": 9077,
   "unit_name": "Batterie Pulverdampf"
  },
  {
   "birth_year": 1956,
   "membership": 86346,
   "name": "Sven Musterkötter",
   "unit": 9068,
   "unit_name": "Jägerzug Grünröcke"
  },
  {
   "birth_year": 1954,
   "membership": 86342,
   "name": "Theresa Musterkötter",
   "unit": 9068,
   "unit_name": "Jägerzug Grünröcke"
  },
  {
   "birth_year": 1996,
   "membership": 86517,
   "name": "Anke Platzhalter-Berg",
   "unit": null,
   "unit_name": ""
  },
  {
   "birth_year": 1977,
   "membership": 86432,
   "name": "Emil Platzhalter-Berg",
   "unit": 9077,
   "unit_name": "Batterie Pulverdampf"
  },
  {
   "birth_year": 1972,
   "membership": 86355,
   "name": "Gregor Platzhalter-Berg",
   "unit": 9069,
   "unit_name": "Jägerzug Waldeslust"
  },
  {
   "birth_year": 1956,
   "membership": 86420,
   "name": "Gregor Platzhalter-Berg",
   "unit": 9076,
   "unit_name": "Batterie Donnerhall"
  },
  {
   "birth_year": 1991,
   "membership": 86476,
   "name": "Klara Platzhalter-Berg",
   "unit": 9083,
   "unit_name": "Zug Zehner"
  },
  {
   "birth_year": 1958,
   "membership": 86377,
   "name": "Malte Platzhalter-Berg",
   "unit": 9071,
   "unit_name": "Jägerzug Edelweiß"
  },
  {
   "birth_year": 2003,
   "membership": 86520,
   "name": "Malte Platzhalter-Berg",
   "unit": null,
   "unit_name": ""
  },
  {
   "birth_year": 1963,
   "membership": 86482,
   "name": "Viktor Platzhalter-Berg",
   "unit": 9084,
   "unit_name": "Tambourkorps Musterstadt"
  },
  {
   "birth_year": 1988,
   "membership": 86305,
   "name": "Walter Platzhalter-Berg",
   "unit": 9064,
   "unit_name": "Grenadierzug Eichenlaub"
  },
  {
   "birth_year": 1999,
   "membership": 86321,
   "name": "Albert Probandt",
   "unit": 9065,
   "unit_name": "Grenadierzug Treue Kameraden"
  },
  {
   "birth_year": 1960,
   "membership": 86413,
   "name": "Britta Probandt",
   "unit": 9076,
   "unit_name": "Batterie Donnerhall"
  },
  {
   "birth_year": 1978,
   "membership": 86309,
   "name": "Eva Probandt",
   "unit": 9064,
   "unit_name": "Grenadierzug Eichenlaub"
  },
  {
   "birth_year": 2001,
   "membership": 86516,
   "name": "Hannes Probandt",
   "unit": null,
   "unit_name": ""
  },
  {
   "birth_year": 1988,
   "membership": 86399,
   "name": "Ida Probandt",
   "unit": 9074,
   "unit_name": "Zug Gut Schuss"
  },
  {
   "birth_year": 1965,
   "membership": 86383,
   "name": "Ingo Probandt",
   "unit": 9071,
   "unit_name": "Jägerzug Edelweiß"
  },
  {
   "birth_year": 1949,
   "membership": 86505,
   "name": "Ingo Probandt",
   "unit": 9084,
   "unit_name": "Tambourkorps Musterstadt"
  },
  {
   "birth_year": 2001,
   "membership": 86363,
   "name": "Klara Probandt",
   "unit": 9070,
   "unit_name": "Jägerzug Hörnerklang"
  },
  {
   "birth_year": 1979,
   "membership": 86405,
   "name": "Klara Probandt",
   "unit": 9074,
   "unit_name": "Zug Gut Schuss"
  },
  {
   "birth_year": 1968,
   "membership": 86396,
   "name": "Nils Probandt",
   "unit": 9073,
   "unit_name": "Zug Fröhliche Runde"
  },
  {
   "birth_year": 1992,
   "membership": 86345,
   "name": "Timo Probandt",
   "unit": 9068,
   "unit_name": "Jägerzug Grünröcke"
  },
  {
   "birth_year": 1961,
   "membership": 86384,
   "name": "Ulrich Probandt",
   "unit": 9071,
   "unit_name": "Jägerzug Edelweiß"
  },
  {
   "birth_year": 1957,
   "membership": 86515,
   "name": "Dennis Probst-Erfunden",
   "unit": null,
   "unit_name": ""
  },
  {
   "birth_year": 1971,
   "membership": 86503,
   "name": "Julia Probst-Erfunden",
   "unit": 9084,
   "unit_name": "Tambourkorps Musterstadt"
  },
  {
   "birth_year": 1992,
   "membership": 86457,
   "name": "Malte Probst-Erfunden",
   "unit": 9082,
   "unit_name": "Zug Ins Schwarze"
  },
  {
   "birth_year": 1964,
   "membership": 86336,
   "name": "Nils Probst-Erfunden",
   "unit": 9068,
   "unit_name": "Jägerzug Grünröcke"
  },
  {
   "birth_year": 2001,
   "membership": 86427,
   "name": "Nils Probst-Erfunden",
   "unit": 9077,
   "unit_name": "Batterie Pulverdampf"
  },
  {
   "birth_year": 1948,
   "membership": 86334,
   "name": "Timo Probst-Erfunden",
   "unit": 9066,
   "unit_name": "Grenadierzug Frohsinn"
  },
  {
   "birth_year": 1967,
   "membership": 86314,
   "name": "Viktor Probst-Erfunden",
   "unit": 9064,
   "unit_name": "Grenadierzug Eichenlaub"
  },
  {
   "birth_year": 1971,
   "membership": 86311,
   "name": "Albert Pseudonymer",
   "unit": 9064,
   "unit_name": "Grenadierzug Eichenlaub"
  },
  {
   "birth_year": 2006,
   "membership": 86518,
   "name": "Albert Pseudonymer",
   "unit": null,
   "unit_name": ""
  },
  {
   "birth_year": 1985,
   "membership": 86340,
   "name": "Dennis Pseudonymer",
   "unit": 9068,
   "unit_name": "Jägerzug Grünröcke"
  },
  {
   "birth_year": 1953,
   "membership": 86316,
   "name": "Jakob Pseudonymer",
   "unit": 9065,
   "unit_name": "Grenadierzug Treue Kameraden"
  },
  {
   "birth_year": 1979,
   "membership": 86317,
   "name": "Jakob Pseudonymer",
   "unit": 9065,
   "unit_name": "Grenadierzug Treue Kameraden"
  },
  {
   "birth_year": 1962,
   "membership": 86453,
   "name": "Kurt Pseudonymer",
   "unit": 9080,
   "unit_name": "Reiterzug Hufeisen"
  },
  {
   "birth_year": 1994,
   "membership": 86470,
   "name": "Rita Pseudonymer",
   "unit": 9083,
   "unit_name": "Zug Zehner"
  },
  {
   "birth_year": 1992,
   "membership": 86323,
   "name": "Viktor Pseudonymer",
   "unit": 9065,
   "unit_name": "Grenadierzug Treue Kameraden"
  },
  {
   "birth_year": 1987,
   "membership": 86456,
   "name": "Yannick Pseudonymer",
   "unit": 9082,
   "unit_name": "Zug Ins Schwarze"
  },
  {
   "birth_year": 1954,
   "membership": 86447,
   "name": "Albert Schablonenkamp",
   "unit": 9080,
   "unit_name": "Reiterzug Hufeisen"
  },
  {
   "birth_year": 1991,
   "membership": 86440,
   "name": "Carsten Schablonenkamp",
   "unit": 9079,
   "unit_name": "Reiterzug Steigbügel"
  },
  {
   "birth_year": 1974,
   "membership": 86455,
   "name": "Frieda Schablonenkamp",
   "unit": 9082,
   "unit_name": "Zug Ins Schwarze"
  },
  {
   "birth_year": 1947,
   "membership": 86501,
   "name": "Frieda Schablonenkamp",
   "unit": 9084,
   "unit_name": "Tambourkorps Musterstadt"
  },
  {
   "birth_year": 1963,
   "membership": 86460,
   "name": "Gregor Schablonenkamp",
   "unit": 9082,
   "unit_name": "Zug Ins Schwarze"
  },
  {
   "birth_year": 2007,
   "membership": 86404,
   "name": "Ingo Schablonenkamp",
   "unit": 9074,
   "unit_name": "Zug Gut Schuss"
  },
  {
   "birth_year": 1977,
   "membership": 86308,
   "name": "Jakob Schablonenkamp",
   "unit": 9064,
   "unit_name": "Grenadierzug Eichenlaub"
  },
  {
   "birth_year": 1997,
   "membership": 86497,
   "name": "Jakob Schablonenkamp",
   "unit": 9084,
   "unit_name": "Tambourkorps Musterstadt"
  },
  {
   "birth_year": 1964,
   "membership": 86391,
   "name": "Ludwig Schablonenkamp",
   "unit": 9073,
   "unit_name": "Zug Fröhliche Runde"
  },
  {
   "birth_year": 1985,
   "membership": 86415,
   "name": "Ludwig Schablonenkamp",
   "unit": 9076,
   "unit_name": "Batterie Donnerhall"
  },
  {
   "birth_year": 2010,
   "membership": 86401,
   "name": "Malte Schablonenkamp",
   "unit": 9074,
   "unit_name": "Zug Gut Schuss"
  },
  {
   "birth_year": 1993,
   "membership": 86493,
   "name": "Malte Schablonenkamp",
   "unit": 9084,
   "unit_name": "Tambourkorps Musterstadt"
  },
  {
   "birth_year": 1984,
   "membership": 86353,
   "name": "Mia Schablonenkamp",
   "unit": 9069,
   "unit_name": "Jägerzug Waldeslust"
  },
  {
   "birth_year": 1946,
   "membership": 86429,
   "name": "Nora Schablonenkamp",
   "unit": 9077,
   "unit_name": "Batterie Pulverdampf"
  },
  {
   "birth_year": 1979,
   "membership": 86514,
   "name": "Oskar Schablonenkamp",
   "unit": null,
   "unit_name": ""
  },
  {
   "birth_year": 1958,
   "membership": 86359,
   "name": "Theresa Schablonenkamp",
   "unit": 9069,
   "unit_name": "Jägerzug Waldeslust"
  },
  {
   "birth_year": 1983,
   "membership": 86526,
   "name": "Sonja Schreiber",
   "unit": 9064,
   "unit_name": "Grenadierzug Eichenlaub"
  },
  {
   "birth_year": 1964,
   "membership": 86499,
   "name": "Albert Simulanski",
   "unit": 9084,
   "unit_name": "Tambourkorps Musterstadt"
  },
  {
   "birth_year": 1972,
   "membership": 86458,
   "name": "Anke Simulanski",
   "unit": 9082,
   "unit_name": "Zug Ins Schwarze"
  },
  {
   "birth_year": 1990,
   "membership": 86385,
   "name": "Bruno Simulanski",
   "unit": 9071,
   "unit_name": "Jägerzug Edelweiß"
  },
  {
   "birth_year": 1984,
   "membership": 86424,
   "name": "Carsten Simulanski",
   "unit": 9077,
   "unit_name": "Batterie Pulverdampf"
  },
  {
   "birth_year": 2000,
   "membership": 86378,
   "name": "Emil Simulanski",
   "unit": 9071,
   "unit_name": "Jägerzug Edelweiß"
  },
  {
   "birth_year": 1992,
   "membership": 86475,
   "name": "Emil Simulanski",
   "unit": 9083,
   "unit_name": "Zug Zehner"
  },
  {
   "birth_year": 2001,
   "membership": 86511,
   "name": "Emil Simulanski",
   "unit": null,
   "unit_name": ""
  },
  {
   "birth_year": 1974,
   "membership": 86372,
   "name": "Felix Simulanski",
   "unit": 9070,
   "unit_name": "Jägerzug Hörnerklang"
  },
  {
   "birth_year": 1997,
   "membership": 86306,
   "name": "Hanna Simulanski",
   "unit": 9064,
   "unit_name": "Grenadierzug Eichenlaub"
  },
  {
   "birth_year": 2000,
   "membership": 86435,
   "name": "Hannes Simulanski",
   "unit": 9079,
   "unit_name": "Reiterzug Steigbügel"
  },
  {
   "birth_year": 1998,
   "membership": 86465,
   "name": "Hannes Simulanski",
   "unit": 9082,
   "unit_name": "Zug Ins Schwarze"
  },
  {
   "birth_year": 1946,
   "membership": 86397,
   "name": "Klara Simulanski",
   "unit": 9074,
   "unit_name": "Zug Gut Schuss"
  },
  {
   "birth_year": 1974,
   "membership": 86364,
   "name": "Ludwig Simulanski",
   "unit": 9070,
   "unit_name": "Jägerzug Hörnerklang"
  },
  {
   "birth_year": 1956,
   "membership": 86448,
   "name": "Sven Simulanski",
   "unit": 9080,
   "unit_name": "Reiterzug Hufeisen"
  },
  {
   "birth_year": 1982,
   "membership": 86330,
   "name": "Viktor Simulanski",
   "unit": 9066,
   "unit_name": "Grenadierzug Frohsinn"
  },
  {
   "birth_year": 2003,
   "membership": 86373,
   "name": "Bruno Skizzenbach",
   "unit": 9070,
   "unit_name": "Jägerzug Hörnerklang"
  },
  {
   "birth_year": 2005,
   "membership": 86332,
   "name": "Felix Skizzenbach",
   "unit": 9066,
   "unit_name": "Grenadierzug Frohsinn"
  },
  {
   "birth_year": 1953,
   "membership": 86381,
   "name": "Gregor Skizzenbach",
   "unit": 9071,
   "unit_name": "Jägerzug Edelweiß"
  },
  {
   "birth_year": 1945,
   "membership": 86433,
   "name": "Julia Skizzenbach",
   "unit": 9077,
   "unit_name": "Batterie Pulverdampf"
  },
  {
   "birth_year": 1989,
   "membership": 86347,
   "name": "Ludwig Skizzenbach",
   "unit": 9068,
   "unit_name": "Jägerzug Grünröcke"
  },
  {
   "birth_year": 1972,
   "membership": 86519,
   "name": "Timo Skizzenbach",
   "unit": null,
   "unit_name": ""
  },
  {
   "birth_year": 1972,
   "membership": 86472,
   "name": "Gregor Testermann",
   "unit": 9083,
   "unit_name": "Zug Zehner"
  },
  {
   "birth_year": 1995,
   "membership": 86426,
   "name": "Hannes Testermann",
   "unit": 9077,
   "unit_name": "Batterie Pulverdampf"
  },
  {
   "birth_year": 1986,
   "membership": 86486,
   "name": "Klara Testermann",
   "unit": 9084,
   "unit_name": "Tambourkorps Musterstadt"
  },
  {
   "birth_year": 1981,
   "membership": 86387,
   "name": "Nils Testermann",
   "unit": 9071,
   "unit_name": "Jägerzug Edelweiß"
  },
  {
   "birth_year": 2004,
   "membership": 86485,
   "name": "Nora Testermann",
   "unit": 9084,
   "unit_name": "Tambourkorps Musterstadt"
  },
  {
   "birth_year": 1969,
   "membership": 86361,
   "name": "Oskar Testermann",
   "unit": 9069,
   "unit_name": "Jägerzug Waldeslust"
  },
  {
   "birth_year": 1971,
   "membership": 86441,
   "name": "Paula Testermann",
   "unit": 9080,
   "unit_name": "Reiterzug Hufeisen"
  },
  {
   "birth_year": 1968,
   "membership": 86407,
   "name": "Svenja Testermann",
   "unit": 9074,
   "unit_name": "Zug Gut Schuss"
  },
  {
   "birth_year": 1978,
   "membership": 86469,
   "name": "Walter Testermann",
   "unit": 9083,
   "unit_name": "Zug Zehner"
  },
  {
   "birth_year": 1984,
   "membership": 86461,
   "name": "Dennis Vorlagenberg",
   "unit": 9082,
   "unit_name": "Zug Ins Schwarze"
  },
  {
   "birth_year": 1945,
   "membership": 86445,
   "name": "Ida Vorlagenberg",
   "unit": 9080,
   "unit_name": "Reiterzug Hufeisen"
  },
  {
   "birth_year": 1968,
   "membership": 86382,
   "name": "Klara Vorlagenberg",
   "unit": 9071,
   "unit_name": "Jägerzug Edelweiß"
  },
  {
   "birth_year": 1960,
   "membership": 86510,
   "name": "Ludwig Vorlagenberg",
   "unit": null,
   "unit_name": ""
  },
  {
   "birth_year": 2005,
   "membership": 86379,
   "name": "Luise Vorlagenberg",
   "unit": 9071,
   "unit_name": "Jägerzug Edelweiß"
  },
  {
   "birth_year": 1962,
   "membership": 86343,
   "name": "Oskar Vorlagenberg",
   "unit": 9068,
   "unit_name": "Jägerzug Grünröcke"
  },
  {
   "birth_year": 1953,
   "membership": 86464,
   "name": "Oskar Vorlagenberg",
   "unit": 9082,
   "unit_name": "Zug Ins Schwarze"
  },
  {
   "birth_year": 1985,
   "membership": 86471,
   "name": "Sven Vorlagenberg",
   "unit": 9083,
   "unit_name": "Zug Zehner"
  },
  {
   "birth_year": 2004,
   "membership": 86459,
   "name": "Ulrich Vorlagenberg",
   "unit": 9082,
   "unit_name": "Zug Ins Schwarze"
  },
  {
   "birth_year": 1978,
   "membership": 86524,
   "name": "Vera Vorstand",
   "unit": 9064,
   "unit_name": "Grenadierzug Eichenlaub"
  }
 ]
]

export const scheiben: (TargetCatalog)[] = [
 {
  "custom": "eigen",
  "facilities": [
   {
    "discipline": "Luftgewehr",
    "distance": 10,
    "key": "lg10"
   },
   {
    "discipline": "Luftpistole",
    "distance": 10,
    "key": "lp10"
   },
   {
    "discipline": "Kleinkaliber",
    "distance": 50,
    "key": "kk50"
   },
   {
    "discipline": "Kleinkaliber",
    "distance": 100,
    "key": "kk100"
   },
   {
    "discipline": "Pistole",
    "distance": 25,
    "key": "p25"
   },
   {
    "discipline": "Pistole",
    "distance": 50,
    "key": "p50"
   },
   {
    "discipline": "Vogelschießen",
    "distance": null,
    "key": "vogel"
   }
  ],
  "infrastructure_configured": false,
  "methods": [
   {
    "label": "Wert frei eingeben",
    "value": "frei"
   },
   {
    "label": "Ringe",
    "value": "ringe"
   },
   {
    "label": "Zehntel",
    "value": "zehntel"
   },
   {
    "label": "Teiler",
    "value": "teiler"
   }
  ],
  "presets": {
   "bhds": [
    "ringzahlen",
    "schlechtester"
   ],
   "dsb": [
    "serien",
    "ringzahlen",
    "innenzehner",
    "zehntel"
   ]
  },
  "recommended_targets": [
   "lg10_dsb",
   "lg10_kyf",
   "lg10_kyf5",
   "lg10_ufolep",
   "ls10",
   "lp10",
   "kk50",
   "kk100",
   "p25"
  ],
  "targets": [
   {
    "black_diameter": 30.5,
    "caliber": 4.5,
    "distances": [
     10
    ],
    "facility_keys": [
     "lg10"
    ],
    "group": "Luftgewehr",
    "inner_diameter": 0.5,
    "inner_mode": "wegschiessen",
    "key": "lg10_dsb",
    "lowest": 1,
    "max_decimal": "10.9",
    "name": "Luftgewehr 10 m (DSB/ISSF)",
    "note": "Zehn ist der weiße Punkt; Innenzehner, wenn er ganz weggeschossen ist.",
    "photo": true,
    "ring_width": 2.5,
    "rings": [
     {
      "diameter": 45.5,
      "ring": 1
     },
     {
      "diameter": 40.5,
      "ring": 2
     },
     {
      "diameter": 35.5,
      "ring": 3
     },
     {
      "diameter": 30.5,
      "ring": 4
     },
     {
      "diameter": 25.5,
      "ring": 5
     },
     {
      "diameter": 20.5,
      "ring": 6
     },
     {
      "diameter": 15.5,
      "ring": 7
     },
     {
      "diameter": 10.5,
      "ring": 8
     },
     {
      "diameter": 5.5,
      "ring": 9
     },
     {
      "diameter": 0.5,
      "ring": 10
     }
    ],
    "spots": 1,
    "teiler_factor": 1,
    "top": 10,
    "top_diameter": 0.5
   },
   {
    "black_diameter": 29,
    "caliber": 4.5,
    "distances": [
     10
    ],
    "facility_keys": [
     "lg10"
    ],
    "group": "Luftgewehr",
    "inner_diameter": null,
    "inner_mode": "beruehren",
    "key": "lg10_kyf",
    "lowest": 1,
    "max_decimal": "10.7",
    "name": "Luftgewehr 10 m Kyffhäuser",
    "note": "Alte Kyffhäuser-Scheibe: Zehn 2 mm, Ringe 4,5 mm breit.",
    "photo": true,
    "ring_width": 4.5,
    "rings": [
     {
      "diameter": 83,
      "ring": 1
     },
     {
      "diameter": 74,
      "ring": 2
     },
     {
      "diameter": 65,
      "ring": 3
     },
     {
      "diameter": 56,
      "ring": 4
     },
     {
      "diameter": 47,
      "ring": 5
     },
     {
      "diameter": 38,
      "ring": 6
     },
     {
      "diameter": 29,
      "ring": 7
     },
     {
      "diameter": 20,
      "ring": 8
     },
     {
      "diameter": 11,
      "ring": 9
     },
     {
      "diameter": 2,
      "ring": 10
     }
    ],
    "spots": 1,
    "teiler_factor": 1,
    "top": 10,
    "top_diameter": 2
   },
   {
    "black_diameter": 29,
    "caliber": 4.5,
    "distances": [
     10
    ],
    "facility_keys": [
     "lg10"
    ],
    "group": "Luftgewehr",
    "inner_diameter": null,
    "inner_mode": "beruehren",
    "key": "lg10_kyf5",
    "lowest": 6,
    "max_decimal": "10.7",
    "name": "Luftgewehr 10 m Kyffhäuser, 5 Spiegel",
    "note": "Fünf Scheibenbilder je Karte, nur Ringe 6 bis 10.",
    "photo": true,
    "ring_width": 4.5,
    "rings": [
     {
      "diameter": 38,
      "ring": 6
     },
     {
      "diameter": 29,
      "ring": 7
     },
     {
      "diameter": 20,
      "ring": 8
     },
     {
      "diameter": 11,
      "ring": 9
     },
     {
      "diameter": 2,
      "ring": 10
     }
    ],
    "spots": 5,
    "teiler_factor": 1,
    "top": 10,
    "top_diameter": 2
   },
   {
    "black_diameter": null,
    "caliber": 4.5,
    "distances": [
     10
    ],
    "facility_keys": [
     "lg10"
    ],
    "group": "Luftgewehr",
    "inner_diameter": null,
    "inner_mode": "beruehren",
    "key": "lg10_ufolep",
    "lowest": 4,
    "max_decimal": "10.7",
    "name": "Luftgewehr 10 m UFOLEP (7 Ringe)",
    "note": "Maße wie Kyffhäuser, Ringe 4 bis 10 (prüfen).",
    "photo": false,
    "ring_width": 4.5,
    "rings": [
     {
      "diameter": 56,
      "ring": 4
     },
     {
      "diameter": 47,
      "ring": 5
     },
     {
      "diameter": 38,
      "ring": 6
     },
     {
      "diameter": 29,
      "ring": 7
     },
     {
      "diameter": 20,
      "ring": 8
     },
     {
      "diameter": 11,
      "ring": 9
     },
     {
      "diameter": 2,
      "ring": 10
     }
    ],
    "spots": 1,
    "teiler_factor": 1,
    "top": 10,
    "top_diameter": 2
   },
   {
    "black_diameter": 30.5,
    "caliber": 4.5,
    "distances": [
     10
    ],
    "facility_keys": [
     "lg10"
    ],
    "group": "Luftgewehr",
    "inner_diameter": 0.5,
    "inner_mode": "wegschiessen",
    "key": "ls10",
    "lowest": 1,
    "max_decimal": "10.9",
    "name": "Laufende Scheibe 10 m",
    "note": "Innenzehner (Punkt 0,5 mm) prüfen.",
    "photo": true,
    "ring_width": 2.5,
    "rings": [
     {
      "diameter": 50.5,
      "ring": 1
     },
     {
      "diameter": 45.5,
      "ring": 2
     },
     {
      "diameter": 40.5,
      "ring": 3
     },
     {
      "diameter": 35.5,
      "ring": 4
     },
     {
      "diameter": 30.5,
      "ring": 5
     },
     {
      "diameter": 25.5,
      "ring": 6
     },
     {
      "diameter": 20.5,
      "ring": 7
     },
     {
      "diameter": 15.5,
      "ring": 8
     },
     {
      "diameter": 10.5,
      "ring": 9
     },
     {
      "diameter": 5.5,
      "ring": 10
     }
    ],
    "spots": 1,
    "teiler_factor": 1,
    "top": 10,
    "top_diameter": 5.5
   },
   {
    "black_diameter": 59.5,
    "caliber": 4.5,
    "distances": [
     10
    ],
    "facility_keys": [
     "lp10"
    ],
    "group": "Luftpistole",
    "inner_diameter": 5,
    "inner_mode": "beruehren",
    "key": "lp10",
    "lowest": 1,
    "max_decimal": "10.9",
    "name": "Luftpistole 10 m (DSB/ISSF)",
    "note": "Auch Kyffhäuser LP 10 m.",
    "photo": true,
    "ring_width": 8,
    "rings": [
     {
      "diameter": 155.5,
      "ring": 1
     },
     {
      "diameter": 139.5,
      "ring": 2
     },
     {
      "diameter": 123.5,
      "ring": 3
     },
     {
      "diameter": 107.5,
      "ring": 4
     },
     {
      "diameter": 91.5,
      "ring": 5
     },
     {
      "diameter": 75.5,
      "ring": 6
     },
     {
      "diameter": 59.5,
      "ring": 7
     },
     {
      "diameter": 43.5,
      "ring": 8
     },
     {
      "diameter": 27.5,
      "ring": 9
     },
     {
      "diameter": 11.5,
      "ring": 10
     }
    ],
    "spots": 1,
    "teiler_factor": 1,
    "top": 10,
    "top_diameter": 11.5
   },
   {
    "black_diameter": 112.4,
    "caliber": 5.6,
    "distances": [
     50
    ],
    "facility_keys": [
     "kk50"
    ],
    "group": "Kleinkaliber",
    "inner_diameter": 5,
    "inner_mode": "beruehren",
    "key": "kk50",
    "lowest": 1,
    "max_decimal": "10.9",
    "name": "Kleinkaliber 50 m (DSB/ISSF)",
    "note": "Auch Kyffhäuser KK 50 m.",
    "photo": true,
    "ring_width": 8,
    "rings": [
     {
      "diameter": 154.4,
      "ring": 1
     },
     {
      "diameter": 138.4,
      "ring": 2
     },
     {
      "diameter": 122.4,
      "ring": 3
     },
     {
      "diameter": 106.4,
      "ring": 4
     },
     {
      "diameter": 90.4,
      "ring": 5
     },
     {
      "diameter": 74.4,
      "ring": 6
     },
     {
      "diameter": 58.4,
      "ring": 7
     },
     {
      "diameter": 42.4,
      "ring": 8
     },
     {
      "diameter": 26.4,
      "ring": 9
     },
     {
      "diameter": 10.4,
      "ring": 10
     }
    ],
    "spots": 1,
    "teiler_factor": 1,
    "top": 10,
    "top_diameter": 10.4
   },
   {
    "black_diameter": null,
    "caliber": 5.6,
    "distances": [
     100
    ],
    "facility_keys": [
     "kk100"
    ],
    "group": "Kleinkaliber",
    "inner_diameter": null,
    "inner_mode": "beruehren",
    "key": "kk100",
    "lowest": 1,
    "max_decimal": "10.9",
    "name": "Kleinkaliber 100 m",
    "note": "",
    "photo": false,
    "ring_width": 25,
    "rings": [
     {
      "diameter": 500,
      "ring": 1
     },
     {
      "diameter": 450,
      "ring": 2
     },
     {
      "diameter": 400,
      "ring": 3
     },
     {
      "diameter": 350,
      "ring": 4
     },
     {
      "diameter": 300,
      "ring": 5
     },
     {
      "diameter": 250,
      "ring": 6
     },
     {
      "diameter": 200,
      "ring": 7
     },
     {
      "diameter": 150,
      "ring": 8
     },
     {
      "diameter": 100,
      "ring": 9
     },
     {
      "diameter": 50,
      "ring": 10
     }
    ],
    "spots": 1,
    "teiler_factor": 1,
    "top": 10,
    "top_diameter": 50
   },
   {
    "black_diameter": 200,
    "caliber": 5.6,
    "distances": [
     25,
     50
    ],
    "facility_keys": [
     "p25",
     "p50"
    ],
    "group": "Pistole",
    "inner_diameter": 25,
    "inner_mode": "beruehren",
    "key": "p25",
    "lowest": 1,
    "max_decimal": "10.9",
    "name": "Pistole 25 m Präzision / 50 m",
    "note": "Kaliber je nach Waffe; 5,6 mm voreingestellt (prüfen).",
    "photo": true,
    "ring_width": 25,
    "rings": [
     {
      "diameter": 500,
      "ring": 1
     },
     {
      "diameter": 450,
      "ring": 2
     },
     {
      "diameter": 400,
      "ring": 3
     },
     {
      "diameter": 350,
      "ring": 4
     },
     {
      "diameter": 300,
      "ring": 5
     },
     {
      "diameter": 250,
      "ring": 6
     },
     {
      "diameter": 200,
      "ring": 7
     },
     {
      "diameter": 150,
      "ring": 8
     },
     {
      "diameter": 100,
      "ring": 9
     },
     {
      "diameter": 50,
      "ring": 10
     }
    ],
    "spots": 1,
    "teiler_factor": 1,
    "top": 10,
    "top_diameter": 50
   }
  ],
  "tie_breaks": [
   {
    "label": "Serien von hinten verglichen",
    "value": "serien"
   },
   {
    "label": "mehr Zehner, dann Neuner usw.",
    "value": "ringzahlen"
   },
   {
    "label": "mehr Innenzehner",
    "value": "innenzehner"
   },
   {
    "label": "höhere Summe in Zehnteln",
    "value": "zehntel"
   },
   {
    "label": "besserer Teiler",
    "value": "teiler"
   },
   {
    "label": "schlechtester Schuss näher an der Mitte",
    "value": "schlechtester"
   }
  ]
 }
]

export const stand: (Standings)[] = [
 {
  "open_shootoffs": 1,
  "scorings": [
   {
    "kind": "einzel",
    "name": "Einzelwertung",
    "open": [
     {
      "keys": [
       "s19320",
       "s19329"
      ],
      "names": [
       "Eva Musterkötter",
       "Klara Probandt"
      ],
      "place": 2,
      "shootoff": null
     }
    ],
    "rows": [
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s19328",
      "name": "Paul Entwurfner",
      "out_of_competition": false,
      "place": 1,
      "prize": true,
      "shootoff": {},
      "starter": 19328,
      "tie": false,
      "unit": 9078,
      "unit_name": "Reiterkorps",
      "value": "98.000",
      "value_text": "98"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s19329",
      "name": "Eva Musterkötter",
      "out_of_competition": false,
      "place": 2,
      "prize": true,
      "shootoff": {},
      "starter": 19329,
      "tie": true,
      "unit": 9078,
      "unit_name": "Reiterkorps",
      "value": "95.000",
      "value_text": "95"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s19320",
      "name": "Klara Probandt",
      "out_of_competition": false,
      "place": 2,
      "prize": true,
      "shootoff": {},
      "starter": 19320,
      "tie": true,
      "unit": 9072,
      "unit_name": "Schützenlust",
      "value": "95.000",
      "value_text": "95"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s19338",
      "name": "Rita Fiktiwski",
      "out_of_competition": false,
      "place": 4,
      "prize": false,
      "shootoff": {},
      "starter": 19338,
      "tie": false,
      "unit": 9084,
      "unit_name": "Tambourkorps Musterstadt",
      "value": "91.000",
      "value_text": "91"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s19312",
      "name": "Viktor Probst-Erfunden",
      "out_of_competition": false,
      "place": 5,
      "prize": false,
      "shootoff": {},
      "starter": 19312,
      "tie": false,
      "unit": 9063,
      "unit_name": "Grenadierkorps",
      "value": "89.000",
      "value_text": "89"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s19334",
      "name": "Felix Platzhalter-Berg",
      "out_of_competition": false,
      "place": 6,
      "prize": false,
      "shootoff": {},
      "starter": 19334,
      "tie": false,
      "unit": 9081,
      "unit_name": "Scheibenschützen",
      "value": "88.000",
      "value_text": "88"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s19314",
      "name": "Hanna Simulanski",
      "out_of_competition": false,
      "place": 7,
      "prize": false,
      "shootoff": {},
      "starter": 19314,
      "tie": true,
      "unit": 9063,
      "unit_name": "Grenadierkorps",
      "value": "87.000",
      "value_text": "87"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s19316",
      "name": "Ludwig Simulanski",
      "out_of_competition": false,
      "place": 7,
      "prize": false,
      "shootoff": {},
      "starter": 19316,
      "tie": true,
      "unit": 9067,
      "unit_name": "Jägerkorps",
      "value": "87.000",
      "value_text": "87"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s19323",
      "name": "Paula Ausgedachtler",
      "out_of_competition": false,
      "place": 9,
      "prize": false,
      "shootoff": {},
      "starter": 19323,
      "tie": false,
      "unit": 9072,
      "unit_name": "Schützenlust",
      "value": "85.000",
      "value_text": "85"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s19337",
      "name": "Julia Probst-Erfunden",
      "out_of_competition": false,
      "place": 10,
      "prize": false,
      "shootoff": {},
      "starter": 19337,
      "tie": false,
      "unit": 9084,
      "unit_name": "Tambourkorps Musterstadt",
      "value": "84.000",
      "value_text": "84"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s19326",
      "name": "Luise Ausdenk",
      "out_of_competition": false,
      "place": 11,
      "prize": false,
      "shootoff": {},
      "starter": 19326,
      "tie": false,
      "unit": 9075,
      "unit_name": "Artilleriekorps",
      "value": "83.000",
      "value_text": "83"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s19333",
      "name": "Anke Simulanski",
      "out_of_competition": false,
      "place": 12,
      "prize": false,
      "shootoff": {},
      "starter": 19333,
      "tie": true,
      "unit": 9081,
      "unit_name": "Scheibenschützen",
      "value": "82.000",
      "value_text": "82"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s19332",
      "name": "Britta Musterkötter",
      "out_of_competition": false,
      "place": 12,
      "prize": false,
      "shootoff": {},
      "starter": 19332,
      "tie": true,
      "unit": 9081,
      "unit_name": "Scheibenschützen",
      "value": "82.000",
      "value_text": "82"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s19322",
      "name": "Ida Probandt",
      "out_of_competition": false,
      "place": 12,
      "prize": false,
      "shootoff": {},
      "starter": 19322,
      "tie": true,
      "unit": 9072,
      "unit_name": "Schützenlust",
      "value": "82.000",
      "value_text": "82"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s19336",
      "name": "Klara Beispielhoff",
      "out_of_competition": false,
      "place": 15,
      "prize": false,
      "shootoff": {},
      "starter": 19336,
      "tie": false,
      "unit": 9084,
      "unit_name": "Tambourkorps Musterstadt",
      "value": "81.000",
      "value_text": "81"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s19339",
      "name": "Gregor Modellhaus",
      "out_of_competition": false,
      "place": 16,
      "prize": false,
      "shootoff": {},
      "starter": 19339,
      "tie": false,
      "unit": 9084,
      "unit_name": "Tambourkorps Musterstadt",
      "value": "80.000",
      "value_text": "80"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s19317",
      "name": "Gregor Platzhalter-Berg",
      "out_of_competition": false,
      "place": 17,
      "prize": false,
      "shootoff": {},
      "starter": 19317,
      "tie": false,
      "unit": 9067,
      "unit_name": "Jägerkorps",
      "value": "79.000",
      "value_text": "79"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s19318",
      "name": "Gregor Skizzenbach",
      "out_of_competition": false,
      "place": 18,
      "prize": false,
      "shootoff": {},
      "starter": 19318,
      "tie": false,
      "unit": 9067,
      "unit_name": "Jägerkorps",
      "value": "78.000",
      "value_text": "78"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s19330",
      "name": "Sven Exemplarius",
      "out_of_competition": false,
      "place": 19,
      "prize": false,
      "shootoff": {},
      "starter": 19330,
      "tie": false,
      "unit": 9078,
      "unit_name": "Reiterkorps",
      "value": "76.000",
      "value_text": "76"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s19327",
      "name": "Rita Musterkötter",
      "out_of_competition": false,
      "place": 20,
      "prize": false,
      "shootoff": {},
      "starter": 19327,
      "tie": true,
      "unit": 9075,
      "unit_name": "Artilleriekorps",
      "value": "75.000",
      "value_text": "75"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s19331",
      "name": "Timo Probandt",
      "out_of_competition": false,
      "place": 20,
      "prize": false,
      "shootoff": {},
      "starter": 19331,
      "tie": true,
      "unit": 9078,
      "unit_name": "Reiterkorps",
      "value": "75.000",
      "value_text": "75"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s19321",
      "name": "Ingo Schablonenkamp",
      "out_of_competition": false,
      "place": 22,
      "prize": false,
      "shootoff": {},
      "starter": 19321,
      "tie": true,
      "unit": 9072,
      "unit_name": "Schützenlust",
      "value": "74.000",
      "value_text": "74"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s19335",
      "name": "Ulrich Vorlagenberg",
      "out_of_competition": false,
      "place": 22,
      "prize": false,
      "shootoff": {},
      "starter": 19335,
      "tie": true,
      "unit": 9081,
      "unit_name": "Scheibenschützen",
      "value": "74.000",
      "value_text": "74"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s19313",
      "name": "Sonja Schreiber",
      "out_of_competition": false,
      "place": 24,
      "prize": false,
      "shootoff": {},
      "starter": 19313,
      "tie": false,
      "unit": 9063,
      "unit_name": "Grenadierkorps",
      "value": "71.000",
      "value_text": "71"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s19319",
      "name": "Mia Musterfeld",
      "out_of_competition": false,
      "place": 25,
      "prize": false,
      "shootoff": {},
      "starter": 19319,
      "tie": false,
      "unit": 9067,
      "unit_name": "Jägerkorps",
      "value": "70.000",
      "value_text": "70"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s19315",
      "name": "Mia Fiktiwski",
      "out_of_competition": false,
      "place": 26,
      "prize": false,
      "shootoff": {},
      "starter": 19315,
      "tie": false,
      "unit": 9063,
      "unit_name": "Grenadierkorps",
      "value": "69.000",
      "value_text": "69"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s19325",
      "name": "Britta Probandt",
      "out_of_competition": false,
      "place": 27,
      "prize": false,
      "shootoff": {},
      "starter": 19325,
      "tie": true,
      "unit": 9075,
      "unit_name": "Artilleriekorps",
      "value": "68.000",
      "value_text": "68"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s19324",
      "name": "Ida Musterkötter",
      "out_of_competition": false,
      "place": 27,
      "prize": false,
      "shootoff": {},
      "starter": 19324,
      "tie": true,
      "unit": 9075,
      "unit_name": "Artilleriekorps",
      "value": "68.000",
      "value_text": "68"
     }
    ],
    "scoring": 1371,
    "unit_label": "Ringe",
    "without_value": []
   },
   {
    "kind": "einheit",
    "name": "Korpswertung",
    "open": [],
    "rows": [
     {
      "best": "Paul Entwurfner",
      "best_starter": 19328,
      "count": 4,
      "counted": [
       19328,
       19329,
       19330
      ],
      "key": "u9078",
      "name": "Reiterkorps",
      "place": 1,
      "prize": true,
      "reason": "",
      "shootoff": {},
      "tie": false,
      "unit": 9078,
      "value": "269.000",
      "value_text": "269"
     },
     {
      "best": "Klara Probandt",
      "best_starter": 19320,
      "count": 4,
      "counted": [
       19320,
       19323,
       19322
      ],
      "key": "u9072",
      "name": "Schützenlust",
      "place": 2,
      "prize": true,
      "reason": "",
      "shootoff": {},
      "tie": false,
      "unit": 9072,
      "value": "262.000",
      "value_text": "262"
     },
     {
      "best": "Rita Fiktiwski",
      "best_starter": 19338,
      "count": 4,
      "counted": [
       19338,
       19337,
       19336
      ],
      "key": "u9084",
      "name": "Tambourkorps Musterstadt",
      "place": 3,
      "prize": true,
      "reason": "",
      "shootoff": {},
      "tie": false,
      "unit": 9084,
      "value": "256.000",
      "value_text": "256"
     },
     {
      "best": "Felix Platzhalter-Berg",
      "best_starter": 19334,
      "count": 4,
      "counted": [
       19334,
       19333,
       19332
      ],
      "key": "u9081",
      "name": "Scheibenschützen",
      "place": 4,
      "prize": false,
      "reason": "",
      "shootoff": {},
      "tie": false,
      "unit": 9081,
      "value": "252.000",
      "value_text": "252"
     },
     {
      "best": "Viktor Probst-Erfunden",
      "best_starter": 19312,
      "count": 4,
      "counted": [
       19312,
       19314,
       19313
      ],
      "key": "u9063",
      "name": "Grenadierkorps",
      "place": 5,
      "prize": false,
      "reason": "",
      "shootoff": {},
      "tie": false,
      "unit": 9063,
      "value": "247.000",
      "value_text": "247"
     },
     {
      "best": "Ludwig Simulanski",
      "best_starter": 19316,
      "count": 4,
      "counted": [
       19316,
       19317,
       19318
      ],
      "key": "u9067",
      "name": "Jägerkorps",
      "place": 6,
      "prize": false,
      "reason": "",
      "shootoff": {},
      "tie": false,
      "unit": 9067,
      "value": "244.000",
      "value_text": "244"
     },
     {
      "best": "Luise Ausdenk",
      "best_starter": 19326,
      "count": 4,
      "counted": [
       19326,
       19327,
       19325
      ],
      "key": "u9075",
      "name": "Artilleriekorps",
      "place": 7,
      "prize": false,
      "reason": "",
      "shootoff": {},
      "tie": false,
      "unit": 9075,
      "value": "226.000",
      "value_text": "226"
     }
    ],
    "scoring": 1372,
    "unit_label": "Punkte",
    "without_value": []
   }
  ],
  "stats": {
   "average": "80,93",
   "count": 28,
   "full": 0,
   "guests": 0,
   "max": "98",
   "members": 28,
   "min": "68",
   "per_unit": [
    {
     "average": "73,50",
     "best": "83",
     "count": 4,
     "members": 0,
     "name": "Artilleriekorps",
     "participation": null,
     "unit": 9075
    },
    {
     "average": "79,00",
     "best": "89",
     "count": 4,
     "members": 0,
     "name": "Grenadierkorps",
     "participation": null,
     "unit": 9063
    },
    {
     "average": "78,50",
     "best": "87",
     "count": 4,
     "members": 0,
     "name": "Jägerkorps",
     "participation": null,
     "unit": 9067
    },
    {
     "average": "86,00",
     "best": "98",
     "count": 4,
     "members": 0,
     "name": "Reiterkorps",
     "participation": null,
     "unit": 9078
    },
    {
     "average": "81,50",
     "best": "88",
     "count": 4,
     "members": 0,
     "name": "Scheibenschützen",
     "participation": null,
     "unit": 9081
    },
    {
     "average": "84,00",
     "best": "95",
     "count": 4,
     "members": 0,
     "name": "Schützenlust",
     "participation": null,
     "unit": 9072
    },
    {
     "average": "84,00",
     "best": "91",
     "count": 4,
     "members": 23,
     "name": "Tambourkorps Musterstadt",
     "participation": 17,
     "unit": 9084
    }
   ],
   "registered": 28,
   "scoring": 1371
  },
  "status": "endgueltig"
 },
 {
  "open_shootoffs": 1,
  "scorings": [
   {
    "kind": "einzel",
    "name": "Einzelwertung",
    "open": [
     {
      "keys": [
       "s19356",
       "s19364"
      ],
      "names": [
       "Gregor Erdachtberg",
       "Rita Fiktiwski"
      ],
      "place": 3,
      "shootoff": null
     }
    ],
    "rows": [
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s19368",
      "name": "Mia Erdachtberg",
      "out_of_competition": false,
      "place": 1,
      "prize": true,
      "shootoff": {},
      "starter": 19368,
      "tie": false,
      "unit": null,
      "unit_name": "",
      "value": "100.000",
      "value_text": "100"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s19350",
      "name": "Oskar Beispielhoff",
      "out_of_competition": false,
      "place": 2,
      "prize": true,
      "shootoff": {},
      "starter": 19350,
      "tie": false,
      "unit": 9072,
      "unit_name": "Schützenlust",
      "value": "99.000",
      "value_text": "99"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s19356",
      "name": "Gregor Erdachtberg",
      "out_of_competition": false,
      "place": 3,
      "prize": true,
      "shootoff": {},
      "starter": 19356,
      "tie": true,
      "unit": 9078,
      "unit_name": "Reiterkorps",
      "value": "97.000",
      "value_text": "97"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s19364",
      "name": "Rita Fiktiwski",
      "out_of_competition": false,
      "place": 3,
      "prize": true,
      "shootoff": {},
      "starter": 19364,
      "tie": true,
      "unit": 9084,
      "unit_name": "Tambourkorps Musterstadt",
      "value": "97.000",
      "value_text": "97"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s19361",
      "name": "Frieda Schablonenkamp",
      "out_of_competition": false,
      "place": 5,
      "prize": false,
      "shootoff": {},
      "starter": 19361,
      "tie": true,
      "unit": 9081,
      "unit_name": "Scheibenschützen",
      "value": "95.000",
      "value_text": "95"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s19360",
      "name": "Klara Platzhalter-Berg",
      "out_of_competition": false,
      "place": 5,
      "prize": false,
      "shootoff": {},
      "starter": 19360,
      "tie": true,
      "unit": 9081,
      "unit_name": "Scheibenschützen",
      "value": "95.000",
      "value_text": "95"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s19357",
      "name": "Kurt Pseudonymer",
      "out_of_competition": false,
      "place": 5,
      "prize": false,
      "shootoff": {},
      "starter": 19357,
      "tie": true,
      "unit": 9078,
      "unit_name": "Reiterkorps",
      "value": "95.000",
      "value_text": "95"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s19341",
      "name": "Jakob Annahmer",
      "out_of_competition": false,
      "place": 8,
      "prize": false,
      "shootoff": {},
      "starter": 19341,
      "tie": false,
      "unit": 9063,
      "unit_name": "Grenadierkorps",
      "value": "94.000",
      "value_text": "94"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s19346",
      "name": "Felix Simulanski",
      "out_of_competition": false,
      "place": 9,
      "prize": false,
      "shootoff": {},
      "starter": 19346,
      "tie": false,
      "unit": 9067,
      "unit_name": "Jägerkorps",
      "value": "93.000",
      "value_text": "93"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s19343",
      "name": "Albert Ausgedachtler",
      "out_of_competition": false,
      "place": 10,
      "prize": false,
      "shootoff": {},
      "starter": 19343,
      "tie": false,
      "unit": 9063,
      "unit_name": "Grenadierkorps",
      "value": "92.000",
      "value_text": "92"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s19340",
      "name": "Mia Fiktiwski",
      "out_of_competition": false,
      "place": 11,
      "prize": false,
      "shootoff": {},
      "starter": 19340,
      "tie": false,
      "unit": 9063,
      "unit_name": "Grenadierkorps",
      "value": "89.000",
      "value_text": "89"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s19365",
      "name": "Jakob Schablonenkamp",
      "out_of_competition": false,
      "place": 12,
      "prize": false,
      "shootoff": {},
      "starter": 19365,
      "tie": false,
      "unit": 9084,
      "unit_name": "Tambourkorps Musterstadt",
      "value": "86.000",
      "value_text": "86"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s19354",
      "name": "Anke Annahmer",
      "out_of_competition": false,
      "place": 13,
      "prize": false,
      "shootoff": {},
      "starter": 19354,
      "tie": true,
      "unit": 9075,
      "unit_name": "Artilleriekorps",
      "value": "85.000",
      "value_text": "85"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s19344",
      "name": "Hannes Beispielhoff",
      "out_of_competition": false,
      "place": 13,
      "prize": false,
      "shootoff": {},
      "starter": 19344,
      "tie": true,
      "unit": 9067,
      "unit_name": "Jägerkorps",
      "value": "85.000",
      "value_text": "85"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s19352",
      "name": "Robert Fiktiwski",
      "out_of_competition": false,
      "place": 13,
      "prize": false,
      "shootoff": {},
      "starter": 19352,
      "tie": true,
      "unit": 9075,
      "unit_name": "Artilleriekorps",
      "value": "85.000",
      "value_text": "85"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s19362",
      "name": "Dennis Vorlagenberg",
      "out_of_competition": false,
      "place": 16,
      "prize": false,
      "shootoff": {},
      "starter": 19362,
      "tie": false,
      "unit": 9081,
      "unit_name": "Scheibenschützen",
      "value": "82.000",
      "value_text": "82"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s19349",
      "name": "Gregor Modellhaus",
      "out_of_competition": false,
      "place": 17,
      "prize": false,
      "shootoff": {},
      "starter": 19349,
      "tie": true,
      "unit": 9072,
      "unit_name": "Schützenlust",
      "value": "81.000",
      "value_text": "81"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s19358",
      "name": "Malte Exemplarius",
      "out_of_competition": false,
      "place": 17,
      "prize": false,
      "shootoff": {},
      "starter": 19358,
      "tie": true,
      "unit": 9078,
      "unit_name": "Reiterkorps",
      "value": "81.000",
      "value_text": "81"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s19359",
      "name": "Dennis Beispielhoff",
      "out_of_competition": false,
      "place": 19,
      "prize": false,
      "shootoff": {},
      "starter": 19359,
      "tie": true,
      "unit": 9078,
      "unit_name": "Reiterkorps",
      "value": "78.000",
      "value_text": "78"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s19351",
      "name": "Svenja Testermann",
      "out_of_competition": false,
      "place": 19,
      "prize": false,
      "shootoff": {},
      "starter": 19351,
      "tie": true,
      "unit": 9072,
      "unit_name": "Schützenlust",
      "value": "78.000",
      "value_text": "78"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s19363",
      "name": "Britta Musterkötter",
      "out_of_competition": false,
      "place": 21,
      "prize": false,
      "shootoff": {},
      "starter": 19363,
      "tie": true,
      "unit": 9081,
      "unit_name": "Scheibenschützen",
      "value": "74.000",
      "value_text": "74"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s19348",
      "name": "Nils Probandt",
      "out_of_competition": false,
      "place": 21,
      "prize": false,
      "shootoff": {},
      "starter": 19348,
      "tie": true,
      "unit": 9072,
      "unit_name": "Schützenlust",
      "value": "74.000",
      "value_text": "74"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s19367",
      "name": "Frieda Schablonenkamp",
      "out_of_competition": false,
      "place": 23,
      "prize": false,
      "shootoff": {},
      "starter": 19367,
      "tie": true,
      "unit": 9084,
      "unit_name": "Tambourkorps Musterstadt",
      "value": "73.000",
      "value_text": "73"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s19366",
      "name": "Luise Probst-Erfunden",
      "out_of_competition": false,
      "place": 23,
      "prize": false,
      "shootoff": {},
      "starter": 19366,
      "tie": true,
      "unit": 9084,
      "unit_name": "Tambourkorps Musterstadt",
      "value": "73.000",
      "value_text": "73"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s19342",
      "name": "Nils Musterkötter",
      "out_of_competition": false,
      "place": 25,
      "prize": false,
      "shootoff": {},
      "starter": 19342,
      "tie": true,
      "unit": 9063,
      "unit_name": "Grenadierkorps",
      "value": "72.000",
      "value_text": "72"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s19355",
      "name": "Nora Schablonenkamp",
      "out_of_competition": false,
      "place": 25,
      "prize": false,
      "shootoff": {},
      "starter": 19355,
      "tie": true,
      "unit": 9075,
      "unit_name": "Artilleriekorps",
      "value": "72.000",
      "value_text": "72"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s19345",
      "name": "Ulrich Entwurfner",
      "out_of_competition": false,
      "place": 25,
      "prize": false,
      "shootoff": {},
      "starter": 19345,
      "tie": true,
      "unit": 9067,
      "unit_name": "Jägerkorps",
      "value": "72.000",
      "value_text": "72"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s19353",
      "name": "Gregor Platzhalter-Berg",
      "out_of_competition": false,
      "place": 28,
      "prize": false,
      "shootoff": {},
      "starter": 19353,
      "tie": false,
      "unit": 9075,
      "unit_name": "Artilleriekorps",
      "value": "70.000",
      "value_text": "70"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s19347",
      "name": "Jakob Entwurfner",
      "out_of_competition": false,
      "place": 29,
      "prize": false,
      "shootoff": {},
      "starter": 19347,
      "tie": false,
      "unit": 9067,
      "unit_name": "Jägerkorps",
      "value": "68.000",
      "value_text": "68"
     }
    ],
    "scoring": 1373,
    "unit_label": "Ringe",
    "without_value": []
   },
   {
    "kind": "einheit",
    "name": "Korpswertung",
    "open": [],
    "rows": [
     {
      "best": "Jakob Annahmer",
      "best_starter": 19341,
      "count": 4,
      "counted": [
       19341,
       19343,
       19340
      ],
      "key": "u9063",
      "name": "Grenadierkorps",
      "place": 1,
      "prize": true,
      "reason": "",
      "shootoff": {},
      "tie": false,
      "unit": 9063,
      "value": "275.000",
      "value_text": "275"
     },
     {
      "best": "Gregor Erdachtberg",
      "best_starter": 19356,
      "count": 4,
      "counted": [
       19356,
       19357,
       19358
      ],
      "key": "u9078",
      "name": "Reiterkorps",
      "place": 2,
      "prize": true,
      "reason": "",
      "shootoff": {},
      "tie": false,
      "unit": 9078,
      "value": "273.000",
      "value_text": "273"
     },
     {
      "best": "Frieda Schablonenkamp",
      "best_starter": 19361,
      "count": 4,
      "counted": [
       19361,
       19360,
       19362
      ],
      "key": "u9081",
      "name": "Scheibenschützen",
      "place": 3,
      "prize": true,
      "reason": "",
      "shootoff": {},
      "tie": false,
      "unit": 9081,
      "value": "272.000",
      "value_text": "272"
     },
     {
      "best": "Oskar Beispielhoff",
      "best_starter": 19350,
      "count": 4,
      "counted": [
       19350,
       19349,
       19351
      ],
      "key": "u9072",
      "name": "Schützenlust",
      "place": 4,
      "prize": false,
      "reason": "",
      "shootoff": {},
      "tie": false,
      "unit": 9072,
      "value": "258.000",
      "value_text": "258"
     },
     {
      "best": "Rita Fiktiwski",
      "best_starter": 19364,
      "count": 4,
      "counted": [
       19364,
       19365,
       19367
      ],
      "key": "u9084",
      "name": "Tambourkorps Musterstadt",
      "place": 5,
      "prize": false,
      "reason": "",
      "shootoff": {},
      "tie": false,
      "unit": 9084,
      "value": "256.000",
      "value_text": "256"
     },
     {
      "best": "Felix Simulanski",
      "best_starter": 19346,
      "count": 4,
      "counted": [
       19346,
       19344,
       19345
      ],
      "key": "u9067",
      "name": "Jägerkorps",
      "place": 6,
      "prize": false,
      "reason": "",
      "shootoff": {},
      "tie": false,
      "unit": 9067,
      "value": "250.000",
      "value_text": "250"
     },
     {
      "best": "Anke Annahmer",
      "best_starter": 19354,
      "count": 4,
      "counted": [
       19354,
       19352,
       19355
      ],
      "key": "u9075",
      "name": "Artilleriekorps",
      "place": 7,
      "prize": false,
      "reason": "",
      "shootoff": {},
      "tie": false,
      "unit": 9075,
      "value": "242.000",
      "value_text": "242"
     }
    ],
    "scoring": 1374,
    "unit_label": "Punkte",
    "without_value": []
   }
  ],
  "stats": {
   "average": "83,97",
   "count": 29,
   "full": 0,
   "guests": 0,
   "max": "100",
   "members": 29,
   "min": "68",
   "per_unit": [
    {
     "average": "78,00",
     "best": "85",
     "count": 4,
     "members": 0,
     "name": "Artilleriekorps",
     "participation": null,
     "unit": 9075
    },
    {
     "average": "86,75",
     "best": "94",
     "count": 4,
     "members": 0,
     "name": "Grenadierkorps",
     "participation": null,
     "unit": 9063
    },
    {
     "average": "79,50",
     "best": "93",
     "count": 4,
     "members": 0,
     "name": "Jägerkorps",
     "participation": null,
     "unit": 9067
    },
    {
     "average": "87,75",
     "best": "97",
     "count": 4,
     "members": 0,
     "name": "Reiterkorps",
     "participation": null,
     "unit": 9078
    },
    {
     "average": "86,50",
     "best": "95",
     "count": 4,
     "members": 0,
     "name": "Scheibenschützen",
     "participation": null,
     "unit": 9081
    },
    {
     "average": "83,00",
     "best": "99",
     "count": 4,
     "members": 0,
     "name": "Schützenlust",
     "participation": null,
     "unit": 9072
    },
    {
     "average": "82,25",
     "best": "97",
     "count": 4,
     "members": 24,
     "name": "Tambourkorps Musterstadt",
     "participation": 17,
     "unit": 9084
    }
   ],
   "registered": 29,
   "scoring": 1373
  },
  "status": "endgueltig"
 },
 {
  "open_shootoffs": 0,
  "scorings": [],
  "stats": {},
  "status": "vorbereitung"
 },
 {
  "bird": {
   "draw": {
    "duplicates": [],
    "gaps": [],
    "missing": [
     "Mia Erdachtberg"
    ]
   },
   "last": null,
   "live_shots": 0,
   "order": [],
   "prizes": [
    {
     "award": "Orden",
     "club": "",
     "fallen": true,
     "fallen_at": "2026-12-02T08:53:02.932856+00:00",
     "id": 577,
     "live": false,
     "name": "Kopf",
     "number": "",
     "shot_number": 12,
     "shots_for": null,
     "sort_order": 0,
     "unit_name": "",
     "winner": 19369,
     "winner_name": "Mia Erdachtberg"
    },
    {
     "award": "",
     "club": "",
     "fallen": false,
     "fallen_at": null,
     "id": 578,
     "live": false,
     "name": "Rumpf",
     "number": "",
     "shot_number": null,
     "shots_for": null,
     "sort_order": 0,
     "unit_name": "",
     "winner": null,
     "winner_name": ""
    }
   ],
   "recent": [],
   "round": 0,
   "shots": 0,
   "since_last": 0,
   "stats": {
    "duration_minutes": null,
    "guests": 0,
    "members": 1,
    "per_unit": [
     {
      "count": 1,
      "name": "Gäste"
     }
    ],
    "rounds": null,
    "shots": 0,
    "started": null,
    "starters": 1
   },
   "upcoming": []
  },
  "open_shootoffs": 0,
  "scorings": [],
  "stats": {},
  "status": "laeuft"
 },
 {
  "open_shootoffs": 0,
  "scorings": [
   {
    "field_size": null,
    "kind": "einzel",
    "name": "Einzelwertung",
    "open": [],
    "rows": [
     {
      "club": "",
      "key": "s19370",
      "name": "Anke Annahmer",
      "note": "",
      "place": null,
      "prize": false,
      "starter": 19370,
      "unit_name": "Batterie Donnerhall",
      "value": null,
      "value_text": ""
     },
     {
      "club": "",
      "key": "s19371",
      "name": "Carsten Annahmer",
      "note": "",
      "place": null,
      "prize": false,
      "starter": 19371,
      "unit_name": "Tambourkorps Musterstadt",
      "value": null,
      "value_text": ""
     }
    ],
    "scoring": 1375,
    "unit_label": "Punkte",
    "without_value": []
   },
   {
    "field_size": null,
    "kind": "mannschaft",
    "name": "Mannschaftswertung",
    "open": [],
    "rows": [
     {
      "key": "t18",
      "member_starters": [
       19370,
       19371
      ],
      "members": [
       "Anke Annahmer",
       "Carsten Annahmer"
      ],
      "name": "SV Musterstadt I",
      "note": "",
      "place": null,
      "prize": false,
      "team": 18,
      "value": null,
      "value_text": ""
     }
    ],
    "scoring": 1376,
    "unit_label": "Punkte",
    "without_value": []
   }
  ],
  "stats": {},
  "status": "vorbereitung"
 },
 {
  "open_shootoffs": 0,
  "scorings": [
   {
    "kind": "einzel",
    "name": "Einzelwertung",
    "open": [],
    "rows": [],
    "scoring": 1377,
    "unit_label": "Ringe",
    "without_value": [
     {
      "key": "s19372",
      "name": "Gerd Gast"
     }
    ]
   },
   {
    "kind": "einheit",
    "name": "Korpswertung",
    "open": [],
    "rows": [],
    "scoring": 1378,
    "unit_label": "Punkte",
    "without_value": []
   }
  ],
  "stats": {
   "average": "",
   "count": 0,
   "full": 0,
   "guests": 0,
   "max": "",
   "members": 0,
   "min": "",
   "per_unit": [],
   "registered": 1,
   "scoring": 1377
  },
  "status": "vorbereitung"
 }
]

export const standzugang: (StandAccessInfo[])[] = [
 [],
 [
  {
   "active": true,
   "created_at": "2026-12-02T08:53:04.157468+00:00",
   "expires_at": "2026-12-22T22:59:59+00:00",
   "id": 1,
   "label": "Tablet am Stand"
  }
 ]
]

export const starter: (Starter[])[] = [
 [
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 19333,
   "key": null,
   "membership": 86458,
   "name": "Anke Simulanski",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-02T08:52:52.424895+00:00",
   "unit": 9081,
   "unit_name": "Scheibenschützen",
   "values": {
    "1371": "82.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 19332,
   "key": null,
   "membership": 86462,
   "name": "Britta Musterkötter",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-02T08:52:52.423053+00:00",
   "unit": 9081,
   "unit_name": "Scheibenschützen",
   "values": {
    "1371": "82.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 19325,
   "key": null,
   "membership": 86413,
   "name": "Britta Probandt",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-02T08:52:52.358664+00:00",
   "unit": 9075,
   "unit_name": "Artilleriekorps",
   "values": {
    "1371": "68.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 19329,
   "key": null,
   "membership": 86449,
   "name": "Eva Musterkötter",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-02T08:52:52.389539+00:00",
   "unit": 9078,
   "unit_name": "Reiterkorps",
   "values": {
    "1371": "95.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 19334,
   "key": null,
   "membership": 86478,
   "name": "Felix Platzhalter-Berg",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-02T08:52:52.426421+00:00",
   "unit": 9081,
   "unit_name": "Scheibenschützen",
   "values": {
    "1371": "88.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 19339,
   "key": null,
   "membership": 86494,
   "name": "Gregor Modellhaus",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-02T08:52:52.462057+00:00",
   "unit": 9084,
   "unit_name": "Tambourkorps Musterstadt",
   "values": {
    "1371": "80.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 19317,
   "key": null,
   "membership": 86355,
   "name": "Gregor Platzhalter-Berg",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-02T08:52:52.290542+00:00",
   "unit": 9067,
   "unit_name": "Jägerkorps",
   "values": {
    "1371": "79.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 19318,
   "key": null,
   "membership": 86381,
   "name": "Gregor Skizzenbach",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-02T08:52:52.292531+00:00",
   "unit": 9067,
   "unit_name": "Jägerkorps",
   "values": {
    "1371": "78.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 19314,
   "key": null,
   "membership": 86306,
   "name": "Hanna Simulanski",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-02T08:52:52.233514+00:00",
   "unit": 9063,
   "unit_name": "Grenadierkorps",
   "values": {
    "1371": "87.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 19324,
   "key": null,
   "membership": 86409,
   "name": "Ida Musterkötter",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-02T08:52:52.357019+00:00",
   "unit": 9075,
   "unit_name": "Artilleriekorps",
   "values": {
    "1371": "68.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 19322,
   "key": null,
   "membership": 86399,
   "name": "Ida Probandt",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-02T08:52:52.323491+00:00",
   "unit": 9072,
   "unit_name": "Schützenlust",
   "values": {
    "1371": "82.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 19321,
   "key": null,
   "membership": 86404,
   "name": "Ingo Schablonenkamp",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-02T08:52:52.322035+00:00",
   "unit": 9072,
   "unit_name": "Schützenlust",
   "values": {
    "1371": "74.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 19337,
   "key": null,
   "membership": 86503,
   "name": "Julia Probst-Erfunden",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-02T08:52:52.459096+00:00",
   "unit": 9084,
   "unit_name": "Tambourkorps Musterstadt",
   "values": {
    "1371": "84.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 19336,
   "key": null,
   "membership": 86495,
   "name": "Klara Beispielhoff",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-02T08:52:52.457650+00:00",
   "unit": 9084,
   "unit_name": "Tambourkorps Musterstadt",
   "values": {
    "1371": "81.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 19320,
   "key": null,
   "membership": 86405,
   "name": "Klara Probandt",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-02T08:52:52.320319+00:00",
   "unit": 9072,
   "unit_name": "Schützenlust",
   "values": {
    "1371": "95.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 19316,
   "key": null,
   "membership": 86364,
   "name": "Ludwig Simulanski",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-02T08:52:52.288724+00:00",
   "unit": 9067,
   "unit_name": "Jägerkorps",
   "values": {
    "1371": "87.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 19326,
   "key": null,
   "membership": 86412,
   "name": "Luise Ausdenk",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-02T08:52:52.360158+00:00",
   "unit": 9075,
   "unit_name": "Artilleriekorps",
   "values": {
    "1371": "83.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 19315,
   "key": null,
   "membership": 86328,
   "name": "Mia Fiktiwski",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-02T08:52:52.235732+00:00",
   "unit": 9063,
   "unit_name": "Grenadierkorps",
   "values": {
    "1371": "69.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 19319,
   "key": null,
   "membership": 86357,
   "name": "Mia Musterfeld",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-02T08:52:52.294396+00:00",
   "unit": 9067,
   "unit_name": "Jägerkorps",
   "values": {
    "1371": "70.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 19328,
   "key": null,
   "membership": 86438,
   "name": "Paul Entwurfner",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-02T08:52:52.387915+00:00",
   "unit": 9078,
   "unit_name": "Reiterkorps",
   "values": {
    "1371": "98.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 19323,
   "key": null,
   "membership": 86393,
   "name": "Paula Ausgedachtler",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-02T08:52:52.325399+00:00",
   "unit": 9072,
   "unit_name": "Schützenlust",
   "values": {
    "1371": "85.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 19338,
   "key": null,
   "membership": 86502,
   "name": "Rita Fiktiwski",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-02T08:52:52.460602+00:00",
   "unit": 9084,
   "unit_name": "Tambourkorps Musterstadt",
   "values": {
    "1371": "91.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 19327,
   "key": null,
   "membership": 86431,
   "name": "Rita Musterkötter",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-02T08:52:52.361656+00:00",
   "unit": 9075,
   "unit_name": "Artilleriekorps",
   "values": {
    "1371": "75.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 19313,
   "key": null,
   "membership": 86526,
   "name": "Sonja Schreiber",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-02T08:52:52.231633+00:00",
   "unit": 9063,
   "unit_name": "Grenadierkorps",
   "values": {
    "1371": "71.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 19330,
   "key": null,
   "membership": 86437,
   "name": "Sven Exemplarius",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-02T08:52:52.390905+00:00",
   "unit": 9078,
   "unit_name": "Reiterkorps",
   "values": {
    "1371": "76.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 19331,
   "key": null,
   "membership": 86442,
   "name": "Timo Probandt",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-02T08:52:52.392401+00:00",
   "unit": 9078,
   "unit_name": "Reiterkorps",
   "values": {
    "1371": "75.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 19335,
   "key": null,
   "membership": 86459,
   "name": "Ulrich Vorlagenberg",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-02T08:52:52.428328+00:00",
   "unit": 9081,
   "unit_name": "Scheibenschützen",
   "values": {
    "1371": "74.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 19312,
   "key": null,
   "membership": 86314,
   "name": "Viktor Probst-Erfunden",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-02T08:52:52.229528+00:00",
   "unit": 9063,
   "unit_name": "Grenadierkorps",
   "values": {
    "1371": "89.000"
   }
  }
 ],
 [
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 19343,
   "key": null,
   "membership": 86325,
   "name": "Albert Ausgedachtler",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-02T08:52:52.501842+00:00",
   "unit": 9063,
   "unit_name": "Grenadierkorps",
   "values": {
    "1373": "92.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 19354,
   "key": null,
   "membership": 86410,
   "name": "Anke Annahmer",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-02T08:52:52.612450+00:00",
   "unit": 9075,
   "unit_name": "Artilleriekorps",
   "values": {
    "1373": "85.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 19363,
   "key": null,
   "membership": 86462,
   "name": "Britta Musterkötter",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-02T08:52:52.669235+00:00",
   "unit": 9081,
   "unit_name": "Scheibenschützen",
   "values": {
    "1373": "74.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 19359,
   "key": null,
   "membership": 86443,
   "name": "Dennis Beispielhoff",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-02T08:52:52.638690+00:00",
   "unit": 9078,
   "unit_name": "Reiterkorps",
   "values": {
    "1373": "78.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 19362,
   "key": null,
   "membership": 86461,
   "name": "Dennis Vorlagenberg",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-02T08:52:52.667467+00:00",
   "unit": 9081,
   "unit_name": "Scheibenschützen",
   "values": {
    "1373": "82.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 19346,
   "key": null,
   "membership": 86372,
   "name": "Felix Simulanski",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-02T08:52:52.555126+00:00",
   "unit": 9067,
   "unit_name": "Jägerkorps",
   "values": {
    "1373": "93.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 19361,
   "key": null,
   "membership": 86455,
   "name": "Frieda Schablonenkamp",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-02T08:52:52.665393+00:00",
   "unit": 9081,
   "unit_name": "Scheibenschützen",
   "values": {
    "1373": "95.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 19367,
   "key": null,
   "membership": 86501,
   "name": "Frieda Schablonenkamp",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-02T08:52:52.701685+00:00",
   "unit": 9084,
   "unit_name": "Tambourkorps Musterstadt",
   "values": {
    "1373": "73.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 19356,
   "key": null,
   "membership": 86451,
   "name": "Gregor Erdachtberg",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-02T08:52:52.634378+00:00",
   "unit": 9078,
   "unit_name": "Reiterkorps",
   "values": {
    "1373": "97.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 19349,
   "key": null,
   "membership": 86389,
   "name": "Gregor Modellhaus",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-02T08:52:52.580926+00:00",
   "unit": 9072,
   "unit_name": "Schützenlust",
   "values": {
    "1373": "81.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 19353,
   "key": null,
   "membership": 86420,
   "name": "Gregor Platzhalter-Berg",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-02T08:52:52.610872+00:00",
   "unit": 9075,
   "unit_name": "Artilleriekorps",
   "values": {
    "1373": "70.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 19344,
   "key": null,
   "membership": 86376,
   "name": "Hannes Beispielhoff",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-02T08:52:52.552146+00:00",
   "unit": 9067,
   "unit_name": "Jägerkorps",
   "values": {
    "1373": "85.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 19341,
   "key": null,
   "membership": 86319,
   "name": "Jakob Annahmer",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-02T08:52:52.498678+00:00",
   "unit": 9063,
   "unit_name": "Grenadierkorps",
   "values": {
    "1373": "94.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 19347,
   "key": null,
   "membership": 86366,
   "name": "Jakob Entwurfner",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-02T08:52:52.556537+00:00",
   "unit": 9067,
   "unit_name": "Jägerkorps",
   "values": {
    "1373": "68.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 19365,
   "key": null,
   "membership": 86497,
   "name": "Jakob Schablonenkamp",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-02T08:52:52.698905+00:00",
   "unit": 9084,
   "unit_name": "Tambourkorps Musterstadt",
   "values": {
    "1373": "86.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 19360,
   "key": null,
   "membership": 86476,
   "name": "Klara Platzhalter-Berg",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-02T08:52:52.663792+00:00",
   "unit": 9081,
   "unit_name": "Scheibenschützen",
   "values": {
    "1373": "95.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 19357,
   "key": null,
   "membership": 86453,
   "name": "Kurt Pseudonymer",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-02T08:52:52.635853+00:00",
   "unit": 9078,
   "unit_name": "Reiterkorps",
   "values": {
    "1373": "95.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 19366,
   "key": null,
   "membership": 86483,
   "name": "Luise Probst-Erfunden",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-02T08:52:52.700311+00:00",
   "unit": 9084,
   "unit_name": "Tambourkorps Musterstadt",
   "values": {
    "1373": "73.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 19358,
   "key": null,
   "membership": 86444,
   "name": "Malte Exemplarius",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-02T08:52:52.637252+00:00",
   "unit": 9078,
   "unit_name": "Reiterkorps",
   "values": {
    "1373": "81.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 19368,
   "key": null,
   "membership": 86335,
   "name": "Mia Erdachtberg",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-02T08:53:02.927922+00:00",
   "unit": null,
   "unit_name": "",
   "values": {
    "1373": "100.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 19340,
   "key": null,
   "membership": 86328,
   "name": "Mia Fiktiwski",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-02T08:52:52.497215+00:00",
   "unit": 9063,
   "unit_name": "Grenadierkorps",
   "values": {
    "1373": "89.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 19342,
   "key": null,
   "membership": 86326,
   "name": "Nils Musterkötter",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-02T08:52:52.500191+00:00",
   "unit": 9063,
   "unit_name": "Grenadierkorps",
   "values": {
    "1373": "72.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 19348,
   "key": null,
   "membership": 86396,
   "name": "Nils Probandt",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-02T08:52:52.579381+00:00",
   "unit": 9072,
   "unit_name": "Schützenlust",
   "values": {
    "1373": "74.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 19355,
   "key": null,
   "membership": 86429,
   "name": "Nora Schablonenkamp",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-02T08:52:52.613849+00:00",
   "unit": 9075,
   "unit_name": "Artilleriekorps",
   "values": {
    "1373": "72.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 19350,
   "key": null,
   "membership": 86408,
   "name": "Oskar Beispielhoff",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-02T08:52:52.582433+00:00",
   "unit": 9072,
   "unit_name": "Schützenlust",
   "values": {
    "1373": "99.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 19364,
   "key": null,
   "membership": 86502,
   "name": "Rita Fiktiwski",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-02T08:52:52.697477+00:00",
   "unit": 9084,
   "unit_name": "Tambourkorps Musterstadt",
   "values": {
    "1373": "97.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 19352,
   "key": null,
   "membership": 86428,
   "name": "Robert Fiktiwski",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-02T08:52:52.609304+00:00",
   "unit": 9075,
   "unit_name": "Artilleriekorps",
   "values": {
    "1373": "85.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 19351,
   "key": null,
   "membership": 86407,
   "name": "Svenja Testermann",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-02T08:52:52.583942+00:00",
   "unit": 9072,
   "unit_name": "Schützenlust",
   "values": {
    "1373": "78.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 19345,
   "key": null,
   "membership": 86350,
   "name": "Ulrich Entwurfner",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-02T08:52:52.553655+00:00",
   "unit": 9067,
   "unit_name": "Jägerkorps",
   "values": {
    "1373": "72.000"
   }
  }
 ],
 [
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 19369,
   "key": null,
   "membership": 86335,
   "name": "Mia Erdachtberg",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": null,
   "unit": null,
   "unit_name": "",
   "values": {}
  }
 ],
 [
  {
   "adult": false,
   "club": "SV Nachbardorf",
   "drawn_how": "",
   "guest": true,
   "hits": {},
   "id": 19372,
   "key": null,
   "membership": null,
   "name": "Gerd Gast",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": null,
   "unit": null,
   "unit_name": "",
   "values": {}
  }
 ]
]

export const stechen: (ShootOff[])[] = [
 []
]

export const termine: (CompetitionCandidates)[] = [
 {
  "can_create": true,
  "events": [
   {
    "competition": null,
    "date": "2026-11-08",
    "id": 7718,
    "is_cancelled": false,
    "location": "Schützenhaus",
    "registered_count": null,
    "rsvp_enabled": false,
    "time": "19:30",
    "title": "Vorstandssitzung",
    "unit_name": "",
    "yes_count": 0
   },
   {
    "competition": null,
    "date": "2026-11-12",
    "id": 7722,
    "is_cancelled": false,
    "location": "",
    "registered_count": null,
    "rsvp_enabled": false,
    "time": "19:00",
    "title": "Jahreshauptversammlung",
    "unit_name": "",
    "yes_count": 0
   },
   {
    "competition": "Frühjahrsprobe",
    "date": "2026-12-22",
    "id": 7725,
    "is_cancelled": false,
    "location": "",
    "registered_count": null,
    "rsvp_enabled": false,
    "time": null,
    "title": "Frühjahrsprobe",
    "unit_name": "",
    "yes_count": 0
   },
   {
    "competition": null,
    "date": "2026-12-23",
    "id": 7723,
    "is_cancelled": false,
    "location": "Marktplatz Musterstadt",
    "registered_count": null,
    "rsvp_enabled": false,
    "time": "09:53",
    "title": "Platzkonzert",
    "unit_name": "",
    "yes_count": 0
   },
   {
    "competition": null,
    "date": "2027-01-01",
    "id": 7721,
    "is_cancelled": false,
    "location": "Schützenhaus",
    "registered_count": null,
    "rsvp_enabled": false,
    "time": "19:00",
    "title": "Jahreshauptversammlung",
    "unit_name": "",
    "yes_count": 0
   },
   {
    "competition": null,
    "date": "2027-03-06",
    "id": 7703,
    "is_cancelled": false,
    "location": "Schützenhaus",
    "registered_count": null,
    "rsvp_enabled": true,
    "time": "19:00",
    "title": "Generalversammlung",
    "unit_name": "",
    "yes_count": 1
   },
   {
    "competition": null,
    "date": "2027-04-01",
    "id": 7724,
    "is_cancelled": false,
    "location": "Beispielhausen",
    "registered_count": null,
    "rsvp_enabled": true,
    "time": "09:00",
    "title": "Bezirksvergleichsschießen",
    "unit_name": "",
    "yes_count": 2
   },
   {
    "competition": null,
    "date": "2027-05-23",
    "id": 7706,
    "is_cancelled": false,
    "location": "Festwiese",
    "registered_count": null,
    "rsvp_enabled": true,
    "time": "12:00",
    "title": "Biwak",
    "unit_name": "",
    "yes_count": 1
   },
   {
    "competition": null,
    "date": "2027-06-20",
    "id": 7704,
    "is_cancelled": false,
    "location": "Schießstand am Schützenhaus",
    "registered_count": null,
    "rsvp_enabled": true,
    "time": "14:00",
    "title": "Königsschießen",
    "unit_name": "",
    "yes_count": 0
   },
   {
    "competition": null,
    "date": "2027-07-10",
    "id": 7717,
    "is_cancelled": false,
    "location": "Vor dem Haus des Königspaars",
    "registered_count": null,
    "rsvp_enabled": false,
    "time": "18:00",
    "title": "Ständchen für das Königspaar",
    "unit_name": "Tambourkorps Musterstadt",
    "yes_count": 0
   },
   {
    "competition": null,
    "date": "2027-07-11",
    "id": 7702,
    "is_cancelled": false,
    "location": "Festplatz Musterstadt",
    "registered_count": null,
    "rsvp_enabled": false,
    "time": null,
    "title": "Schützenfest",
    "unit_name": "",
    "yes_count": 0
   }
  ],
  "on": true
 }
]

export const vogel: (BirdState)[] = [
 {
  "draw": {
   "duplicates": [],
   "gaps": [],
   "missing": [
    "Mia Erdachtberg"
   ]
  },
  "last": null,
  "live_shots": 0,
  "order": [],
  "prizes": [
   {
    "award": "Orden",
    "club": "",
    "fallen": true,
    "fallen_at": "2026-12-02T08:53:02.932856+00:00",
    "id": 577,
    "live": false,
    "name": "Kopf",
    "number": "",
    "shot_number": 12,
    "shots_for": null,
    "sort_order": 0,
    "unit_name": "",
    "winner": 19369,
    "winner_name": "Mia Erdachtberg"
   },
   {
    "award": "",
    "club": "",
    "fallen": false,
    "fallen_at": null,
    "id": 578,
    "live": false,
    "name": "Rumpf",
    "number": "",
    "shot_number": null,
    "shots_for": null,
    "sort_order": 0,
    "unit_name": "",
    "winner": null,
    "winner_name": ""
   }
  ],
  "recent": [],
  "round": 0,
  "shots": 0,
  "since_last": 0,
  "stats": {
   "duration_minutes": null,
   "guests": 0,
   "members": 1,
   "per_unit": [
    {
     "count": 1,
     "name": "Gäste"
    }
   ],
   "rounds": null,
   "shots": 0,
   "started": null,
   "starters": 1
  },
  "upcoming": []
 }
]

export const wettbewerb: (CompetitionDetail)[] = [
 {
  "awards": [],
  "calendar": {
   "can_create": true,
   "on": true
  },
  "can_manage": true,
  "can_stand_access": true,
  "certificate_template": null,
  "date": "2025-05-16",
  "description": "",
  "details": [],
  "discipline": "Luftgewehr",
  "drop_out": true,
  "event": null,
  "event_info": null,
  "fixed_order": false,
  "form": "rangliste",
  "from_call": true,
  "generation": 0,
  "grants": [],
  "id": 1308,
  "location": "Schießstand am Schützenhaus",
  "lots": null,
  "occasion": "",
  "organizer": "",
  "own": true,
  "prizes": [],
  "programs": [
   {
    "competition": 1308,
    "custom_target": {},
    "distance": null,
    "has_results": true,
    "id": 669,
    "name": "Einzelwertung",
    "position": "",
    "shots": 10,
    "sort_order": 0,
    "target": "",
    "target_info": null,
    "version": 1
   }
  ],
  "scorings": [
   {
    "competition": 1308,
    "counted_shots": null,
    "custom_target": {},
    "decimals": 0,
    "field_size": null,
    "has_results": true,
    "higher_better": true,
    "id": 1371,
    "kind": "einzel",
    "max_per_shot": null,
    "method": "frei",
    "name": "Einzelwertung",
    "prize_places": 3,
    "program": 669,
    "series_size": 10,
    "shootoff_counted": null,
    "shootoff_shots": null,
    "shots": 10,
    "sort_order": 0,
    "source": null,
    "target": "",
    "target_info": null,
    "team_mode": "beste",
    "team_size": null,
    "tie_breaks": [],
    "unit_label": "Ringe",
    "version": 1
   },
   {
    "competition": 1308,
    "counted_shots": null,
    "custom_target": {},
    "decimals": 0,
    "field_size": null,
    "has_results": true,
    "higher_better": true,
    "id": 1372,
    "kind": "einheit",
    "max_per_shot": null,
    "method": "frei",
    "name": "Korpswertung",
    "prize_places": 3,
    "program": null,
    "series_size": 10,
    "shootoff_counted": null,
    "shootoff_shots": null,
    "shots": null,
    "sort_order": 1,
    "source": 1371,
    "target": "",
    "target_info": null,
    "team_mode": "beste",
    "team_size": 3,
    "tie_breaks": [],
    "unit_label": "Punkte",
    "version": 1
   }
  ],
  "series": 335,
  "series_name": "Korpspokal",
  "share_ranking": false,
  "starter_count": 28,
  "status": "endgueltig",
  "status_label": "endgültig",
  "title": "Korpspokalschießen 2025",
  "total_shots": null,
  "units": [
   {
    "id": 9076,
    "name": "Batterie Donnerhall"
   },
   {
    "id": 9063,
    "name": "Grenadierkorps"
   },
   {
    "id": 9064,
    "name": "Grenadierzug Eichenlaub"
   },
   {
    "id": 9068,
    "name": "Jägerzug Grünröcke"
   },
   {
    "id": 9079,
    "name": "Reiterzug Steigbügel"
   },
   {
    "id": 9073,
    "name": "Zug Fröhliche Runde"
   },
   {
    "id": 9082,
    "name": "Zug Ins Schwarze"
   },
   {
    "id": 9077,
    "name": "Batterie Pulverdampf"
   },
   {
    "id": 9065,
    "name": "Grenadierzug Treue Kameraden"
   },
   {
    "id": 9067,
    "name": "Jägerkorps"
   },
   {
    "id": 9069,
    "name": "Jägerzug Waldeslust"
   },
   {
    "id": 9080,
    "name": "Reiterzug Hufeisen"
   },
   {
    "id": 9074,
    "name": "Zug Gut Schuss"
   },
   {
    "id": 9083,
    "name": "Zug Zehner"
   },
   {
    "id": 9066,
    "name": "Grenadierzug Frohsinn"
   },
   {
    "id": 9070,
    "name": "Jägerzug Hörnerklang"
   },
   {
    "id": 9072,
    "name": "Schützenlust"
   },
   {
    "id": 9075,
    "name": "Artilleriekorps"
   },
   {
    "id": 9071,
    "name": "Jägerzug Edelweiß"
   },
   {
    "id": 9078,
    "name": "Reiterkorps"
   },
   {
    "id": 9081,
    "name": "Scheibenschützen"
   },
   {
    "id": 9084,
    "name": "Tambourkorps Musterstadt"
   },
   {
    "id": 9085,
    "name": "Jugendgruppe"
   }
  ],
  "web_slug": "korpspokalschiessen-2025",
  "web_slug_auto": true,
  "website": "abschluss",
  "website_depth": "alle"
 },
 {
  "awards": [],
  "calendar": {
   "can_create": true,
   "on": true
  },
  "can_manage": true,
  "can_stand_access": true,
  "certificate_template": null,
  "date": "2026-05-16",
  "description": "",
  "details": [],
  "discipline": "Luftgewehr",
  "drop_out": true,
  "event": null,
  "event_info": null,
  "fixed_order": false,
  "form": "rangliste",
  "from_call": false,
  "generation": 0,
  "grants": [
   {
    "competition": 1309,
    "competition_title": "Korpspokalschießen 2026",
    "dignity": null,
    "dignity_name": "",
    "dignity_state": "",
    "full_title": "Korpspokalsieger 2026",
    "id": 289,
    "item": "",
    "manual": false,
    "membership": 86335,
    "name": "Mia Erdachtberg",
    "note": "",
    "place": null,
    "reign": null,
    "scoring_name": "",
    "series": 335,
    "title": "Korpspokalsieger",
    "trophy": 289,
    "trophy_name": "Korpspokal",
    "unit": null,
    "value_text": "",
    "year": 2026
   }
  ],
  "id": 1309,
  "location": "Schießstand am Schützenhaus",
  "lots": null,
  "occasion": "",
  "organizer": "",
  "own": true,
  "prizes": [],
  "programs": [
   {
    "competition": 1309,
    "custom_target": {},
    "distance": null,
    "has_results": true,
    "id": 670,
    "name": "Einzelwertung",
    "position": "",
    "shots": 10,
    "sort_order": 0,
    "target": "",
    "target_info": null,
    "version": 1
   }
  ],
  "scorings": [
   {
    "competition": 1309,
    "counted_shots": null,
    "custom_target": {},
    "decimals": 0,
    "field_size": null,
    "has_results": true,
    "higher_better": true,
    "id": 1373,
    "kind": "einzel",
    "max_per_shot": null,
    "method": "frei",
    "name": "Einzelwertung",
    "prize_places": 3,
    "program": 670,
    "series_size": 10,
    "shootoff_counted": null,
    "shootoff_shots": null,
    "shots": 10,
    "sort_order": 0,
    "source": null,
    "target": "",
    "target_info": null,
    "team_mode": "beste",
    "team_size": null,
    "tie_breaks": [],
    "unit_label": "Ringe",
    "version": 1
   },
   {
    "competition": 1309,
    "counted_shots": null,
    "custom_target": {},
    "decimals": 0,
    "field_size": null,
    "has_results": true,
    "higher_better": true,
    "id": 1374,
    "kind": "einheit",
    "max_per_shot": null,
    "method": "frei",
    "name": "Korpswertung",
    "prize_places": 3,
    "program": null,
    "series_size": 10,
    "shootoff_counted": null,
    "shootoff_shots": null,
    "shots": null,
    "sort_order": 1,
    "source": 1373,
    "target": "",
    "target_info": null,
    "team_mode": "beste",
    "team_size": 3,
    "tie_breaks": [],
    "unit_label": "Punkte",
    "version": 1
   }
  ],
  "series": 335,
  "series_name": "Korpspokal",
  "share_ranking": false,
  "starter_count": 29,
  "status": "endgueltig",
  "status_label": "endgültig",
  "title": "Korpspokalschießen 2026",
  "total_shots": null,
  "units": [
   {
    "id": 9076,
    "name": "Batterie Donnerhall"
   },
   {
    "id": 9063,
    "name": "Grenadierkorps"
   },
   {
    "id": 9064,
    "name": "Grenadierzug Eichenlaub"
   },
   {
    "id": 9068,
    "name": "Jägerzug Grünröcke"
   },
   {
    "id": 9079,
    "name": "Reiterzug Steigbügel"
   },
   {
    "id": 9073,
    "name": "Zug Fröhliche Runde"
   },
   {
    "id": 9082,
    "name": "Zug Ins Schwarze"
   },
   {
    "id": 9077,
    "name": "Batterie Pulverdampf"
   },
   {
    "id": 9065,
    "name": "Grenadierzug Treue Kameraden"
   },
   {
    "id": 9067,
    "name": "Jägerkorps"
   },
   {
    "id": 9069,
    "name": "Jägerzug Waldeslust"
   },
   {
    "id": 9080,
    "name": "Reiterzug Hufeisen"
   },
   {
    "id": 9074,
    "name": "Zug Gut Schuss"
   },
   {
    "id": 9083,
    "name": "Zug Zehner"
   },
   {
    "id": 9066,
    "name": "Grenadierzug Frohsinn"
   },
   {
    "id": 9070,
    "name": "Jägerzug Hörnerklang"
   },
   {
    "id": 9072,
    "name": "Schützenlust"
   },
   {
    "id": 9075,
    "name": "Artilleriekorps"
   },
   {
    "id": 9071,
    "name": "Jägerzug Edelweiß"
   },
   {
    "id": 9078,
    "name": "Reiterkorps"
   },
   {
    "id": 9081,
    "name": "Scheibenschützen"
   },
   {
    "id": 9084,
    "name": "Tambourkorps Musterstadt"
   },
   {
    "id": 9085,
    "name": "Jugendgruppe"
   }
  ],
  "web_slug": "korpspokalschiessen-2026",
  "web_slug_auto": true,
  "website": "abschluss",
  "website_depth": "alle"
 },
 {
  "awards": [],
  "calendar": {
   "can_create": true,
   "on": true
  },
  "can_manage": true,
  "can_stand_access": true,
  "certificate_template": null,
  "date": "2027-04-18",
  "description": "",
  "details": [],
  "discipline": "Luftgewehr",
  "drop_out": true,
  "event": null,
  "event_info": null,
  "fixed_order": false,
  "form": "rangliste",
  "from_call": false,
  "generation": 0,
  "grants": [],
  "id": 1310,
  "location": "Schießstand am Schützenhaus",
  "lots": null,
  "occasion": "",
  "organizer": "",
  "own": true,
  "prizes": [],
  "programs": [],
  "scorings": [],
  "series": null,
  "series_name": "",
  "share_ranking": false,
  "starter_count": 0,
  "status": "vorbereitung",
  "status_label": "Vorbereitung",
  "title": "Vereinsmeisterschaft 2027",
  "total_shots": null,
  "units": [
   {
    "id": 9076,
    "name": "Batterie Donnerhall"
   },
   {
    "id": 9063,
    "name": "Grenadierkorps"
   },
   {
    "id": 9064,
    "name": "Grenadierzug Eichenlaub"
   },
   {
    "id": 9068,
    "name": "Jägerzug Grünröcke"
   },
   {
    "id": 9079,
    "name": "Reiterzug Steigbügel"
   },
   {
    "id": 9073,
    "name": "Zug Fröhliche Runde"
   },
   {
    "id": 9082,
    "name": "Zug Ins Schwarze"
   },
   {
    "id": 9077,
    "name": "Batterie Pulverdampf"
   },
   {
    "id": 9065,
    "name": "Grenadierzug Treue Kameraden"
   },
   {
    "id": 9067,
    "name": "Jägerkorps"
   },
   {
    "id": 9069,
    "name": "Jägerzug Waldeslust"
   },
   {
    "id": 9080,
    "name": "Reiterzug Hufeisen"
   },
   {
    "id": 9074,
    "name": "Zug Gut Schuss"
   },
   {
    "id": 9083,
    "name": "Zug Zehner"
   },
   {
    "id": 9066,
    "name": "Grenadierzug Frohsinn"
   },
   {
    "id": 9070,
    "name": "Jägerzug Hörnerklang"
   },
   {
    "id": 9072,
    "name": "Schützenlust"
   },
   {
    "id": 9075,
    "name": "Artilleriekorps"
   },
   {
    "id": 9071,
    "name": "Jägerzug Edelweiß"
   },
   {
    "id": 9078,
    "name": "Reiterkorps"
   },
   {
    "id": 9081,
    "name": "Scheibenschützen"
   },
   {
    "id": 9084,
    "name": "Tambourkorps Musterstadt"
   },
   {
    "id": 9085,
    "name": "Jugendgruppe"
   }
  ],
  "web_slug": "vereinsmeisterschaft-2027",
  "web_slug_auto": true,
  "website": "aus",
  "website_depth": "top3"
 },
 {
  "awards": [],
  "calendar": {
   "can_create": true,
   "on": true
  },
  "can_manage": true,
  "can_stand_access": true,
  "certificate_template": null,
  "date": "2026-12-02",
  "description": "",
  "details": [],
  "discipline": "",
  "drop_out": true,
  "event": null,
  "event_info": null,
  "fixed_order": false,
  "form": "vogel",
  "from_call": false,
  "generation": 0,
  "grants": [],
  "id": 1311,
  "location": "",
  "lots": null,
  "occasion": "",
  "organizer": "",
  "own": true,
  "prizes": [
   {
    "award": "Orden",
    "id": 577,
    "name": "Kopf",
    "sort_order": 0
   },
   {
    "award": "",
    "id": 578,
    "name": "Rumpf",
    "sort_order": 0
   }
  ],
  "programs": [],
  "scorings": [],
  "series": null,
  "series_name": "",
  "share_ranking": false,
  "starter_count": 1,
  "status": "laeuft",
  "status_label": "läuft",
  "title": "Vogelschießen",
  "total_shots": null,
  "units": [
   {
    "id": 9076,
    "name": "Batterie Donnerhall"
   },
   {
    "id": 9063,
    "name": "Grenadierkorps"
   },
   {
    "id": 9064,
    "name": "Grenadierzug Eichenlaub"
   },
   {
    "id": 9068,
    "name": "Jägerzug Grünröcke"
   },
   {
    "id": 9079,
    "name": "Reiterzug Steigbügel"
   },
   {
    "id": 9073,
    "name": "Zug Fröhliche Runde"
   },
   {
    "id": 9082,
    "name": "Zug Ins Schwarze"
   },
   {
    "id": 9077,
    "name": "Batterie Pulverdampf"
   },
   {
    "id": 9065,
    "name": "Grenadierzug Treue Kameraden"
   },
   {
    "id": 9067,
    "name": "Jägerkorps"
   },
   {
    "id": 9069,
    "name": "Jägerzug Waldeslust"
   },
   {
    "id": 9080,
    "name": "Reiterzug Hufeisen"
   },
   {
    "id": 9074,
    "name": "Zug Gut Schuss"
   },
   {
    "id": 9083,
    "name": "Zug Zehner"
   },
   {
    "id": 9066,
    "name": "Grenadierzug Frohsinn"
   },
   {
    "id": 9070,
    "name": "Jägerzug Hörnerklang"
   },
   {
    "id": 9072,
    "name": "Schützenlust"
   },
   {
    "id": 9075,
    "name": "Artilleriekorps"
   },
   {
    "id": 9071,
    "name": "Jägerzug Edelweiß"
   },
   {
    "id": 9078,
    "name": "Reiterkorps"
   },
   {
    "id": 9081,
    "name": "Scheibenschützen"
   },
   {
    "id": 9084,
    "name": "Tambourkorps Musterstadt"
   },
   {
    "id": 9085,
    "name": "Jugendgruppe"
   }
  ],
  "web_slug": "vogelschiessen-2026",
  "web_slug_auto": true,
  "website": "live",
  "website_depth": "alle"
 },
 {
  "awards": [
   {
    "dignity": null,
    "dignity_name": "",
    "id": 1,
    "item": "Medaille",
    "place_from": 1,
    "place_to": 3,
    "prize": null,
    "scoring": 1377,
    "sort_order": 0,
    "title": "",
    "trophy": null,
    "trophy_name": ""
   }
  ],
  "calendar": {
   "can_create": true,
   "on": true
  },
  "can_manage": true,
  "can_stand_access": true,
  "certificate_template": 5,
  "date": "2026-12-22",
  "description": "",
  "details": [
   {
    "label": "Startgeld",
    "value": "5 €"
   }
  ],
  "discipline": "Luftgewehr",
  "drop_out": true,
  "event": 7725,
  "event_info": {
   "date": "2026-12-22",
   "id": 7725,
   "is_cancelled": false,
   "location": "",
   "registered_count": null,
   "rsvp_enabled": false,
   "time": null,
   "title": "Frühjahrsprobe",
   "unit_name": "",
   "yes_count": 0
  },
  "fixed_order": false,
  "form": "rangliste",
  "from_call": false,
  "generation": 1,
  "grants": [],
  "id": 1313,
  "location": "",
  "lots": 30,
  "occasion": "",
  "organizer": "",
  "own": true,
  "prizes": [],
  "programs": [
   {
    "competition": 1313,
    "custom_target": {},
    "distance": 10,
    "has_results": false,
    "id": 671,
    "name": "Einzelwertung",
    "position": "",
    "shots": 5,
    "sort_order": 1,
    "target": "lg10_kyf",
    "target_info": {
     "black_diameter": 29,
     "caliber": 4.5,
     "distances": [
      10
     ],
     "facility_keys": [
      "lg10"
     ],
     "group": "Luftgewehr",
     "inner_diameter": null,
     "inner_mode": "beruehren",
     "key": "lg10_kyf",
     "lowest": 1,
     "max_decimal": "10.7",
     "name": "Luftgewehr 10 m Kyffhäuser",
     "note": "Alte Kyffhäuser-Scheibe: Zehn 2 mm, Ringe 4,5 mm breit.",
     "photo": true,
     "ring_width": 4.5,
     "rings": [
      {
       "diameter": 83,
       "ring": 1
      },
      {
       "diameter": 74,
       "ring": 2
      },
      {
       "diameter": 65,
       "ring": 3
      },
      {
       "diameter": 56,
       "ring": 4
      },
      {
       "diameter": 47,
       "ring": 5
      },
      {
       "diameter": 38,
       "ring": 6
      },
      {
       "diameter": 29,
       "ring": 7
      },
      {
       "diameter": 20,
       "ring": 8
      },
      {
       "diameter": 11,
       "ring": 9
      },
      {
       "diameter": 2,
       "ring": 10
      }
     ],
     "spots": 1,
     "teiler_factor": 1,
     "top": 10,
     "top_diameter": 2
    },
    "version": 2
   }
  ],
  "scorings": [
   {
    "competition": 1313,
    "counted_shots": 3,
    "custom_target": {},
    "decimals": 0,
    "field_size": 20,
    "has_results": false,
    "higher_better": true,
    "id": 1377,
    "kind": "einzel",
    "max_per_shot": "10.000",
    "method": "ringe",
    "name": "Einzelwertung",
    "prize_places": 10,
    "program": 671,
    "series_size": 10,
    "shootoff_counted": 3,
    "shootoff_shots": 3,
    "shots": 5,
    "sort_order": 1,
    "source": null,
    "target": "lg10_kyf",
    "target_info": {
     "black_diameter": 29,
     "caliber": 4.5,
     "distances": [
      10
     ],
     "facility_keys": [
      "lg10"
     ],
     "group": "Luftgewehr",
     "inner_diameter": null,
     "inner_mode": "beruehren",
     "key": "lg10_kyf",
     "lowest": 1,
     "max_decimal": "10.7",
     "name": "Luftgewehr 10 m Kyffhäuser",
     "note": "Alte Kyffhäuser-Scheibe: Zehn 2 mm, Ringe 4,5 mm breit.",
     "photo": true,
     "ring_width": 4.5,
     "rings": [
      {
       "diameter": 83,
       "ring": 1
      },
      {
       "diameter": 74,
       "ring": 2
      },
      {
       "diameter": 65,
       "ring": 3
      },
      {
       "diameter": 56,
       "ring": 4
      },
      {
       "diameter": 47,
       "ring": 5
      },
      {
       "diameter": 38,
       "ring": 6
      },
      {
       "diameter": 29,
       "ring": 7
      },
      {
       "diameter": 20,
       "ring": 8
      },
      {
       "diameter": 11,
       "ring": 9
      },
      {
       "diameter": 2,
       "ring": 10
      }
     ],
     "spots": 1,
     "teiler_factor": 1,
     "top": 10,
     "top_diameter": 2
    },
    "team_mode": "beste",
    "team_size": null,
    "tie_breaks": [
     "ringzahlen",
     "innenzehner"
    ],
    "unit_label": "Ringe",
    "version": 3
   },
   {
    "competition": 1313,
    "counted_shots": null,
    "custom_target": {},
    "decimals": 0,
    "field_size": null,
    "has_results": false,
    "higher_better": true,
    "id": 1378,
    "kind": "einheit",
    "max_per_shot": null,
    "method": "frei",
    "name": "Korpswertung",
    "prize_places": 3,
    "program": null,
    "series_size": 10,
    "shootoff_counted": null,
    "shootoff_shots": 1,
    "shots": null,
    "sort_order": 2,
    "source": 1377,
    "target": "",
    "target_info": null,
    "team_mode": "beste",
    "team_size": 5,
    "tie_breaks": [],
    "unit_label": "Punkte",
    "version": 1
   }
  ],
  "series": null,
  "series_name": "",
  "share_ranking": false,
  "starter_count": 1,
  "status": "vorbereitung",
  "status_label": "Vorbereitung",
  "title": "Frühjahrsprobe",
  "total_shots": 10,
  "units": [
   {
    "id": 9076,
    "name": "Batterie Donnerhall"
   },
   {
    "id": 9063,
    "name": "Grenadierkorps"
   },
   {
    "id": 9064,
    "name": "Grenadierzug Eichenlaub"
   },
   {
    "id": 9068,
    "name": "Jägerzug Grünröcke"
   },
   {
    "id": 9079,
    "name": "Reiterzug Steigbügel"
   },
   {
    "id": 9073,
    "name": "Zug Fröhliche Runde"
   },
   {
    "id": 9082,
    "name": "Zug Ins Schwarze"
   },
   {
    "id": 9077,
    "name": "Batterie Pulverdampf"
   },
   {
    "id": 9065,
    "name": "Grenadierzug Treue Kameraden"
   },
   {
    "id": 9067,
    "name": "Jägerkorps"
   },
   {
    "id": 9069,
    "name": "Jägerzug Waldeslust"
   },
   {
    "id": 9080,
    "name": "Reiterzug Hufeisen"
   },
   {
    "id": 9074,
    "name": "Zug Gut Schuss"
   },
   {
    "id": 9083,
    "name": "Zug Zehner"
   },
   {
    "id": 9066,
    "name": "Grenadierzug Frohsinn"
   },
   {
    "id": 9070,
    "name": "Jägerzug Hörnerklang"
   },
   {
    "id": 9072,
    "name": "Schützenlust"
   },
   {
    "id": 9075,
    "name": "Artilleriekorps"
   },
   {
    "id": 9071,
    "name": "Jägerzug Edelweiß"
   },
   {
    "id": 9078,
    "name": "Reiterkorps"
   },
   {
    "id": 9081,
    "name": "Scheibenschützen"
   },
   {
    "id": 9084,
    "name": "Tambourkorps Musterstadt"
   },
   {
    "id": 9085,
    "name": "Jugendgruppe"
   }
  ],
  "web_slug": "fruehjahrsprobe-2026",
  "web_slug_auto": true,
  "website": "aus",
  "website_depth": "top3"
 }
]
