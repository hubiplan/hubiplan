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
   "id": 3877,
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
   "id": 263,
   "location": "Schießstand am Schützenhaus",
   "lots": null,
   "occasion": "",
   "organizer": "",
   "own": true,
   "series": 67,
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
   "id": 264,
   "location": "Schießstand am Schützenhaus",
   "lots": null,
   "occasion": "",
   "organizer": "",
   "own": true,
   "series": 67,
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
   "id": 265,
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
   "date": "2026-12-09",
   "description": "",
   "details": [],
   "discipline": "",
   "drop_out": true,
   "event": null,
   "fixed_order": false,
   "form": "vogel",
   "generation": 0,
   "id": 266,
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
   "date": "2027-04-08",
   "description": "",
   "details": [],
   "discipline": "",
   "drop_out": true,
   "event": null,
   "fixed_order": false,
   "form": "rangliste",
   "generation": 0,
   "id": 267,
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
   "certificate_template": 6,
   "date": "2026-12-29",
   "description": "",
   "details": [
    {
     "label": "Startgeld",
     "value": "5 €"
    }
   ],
   "discipline": "Luftgewehr",
   "drop_out": true,
   "event": 2093,
   "fixed_order": false,
   "form": "rangliste",
   "generation": 1,
   "id": 268,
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
   "id": 9,
   "members": [
    3875,
    3876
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
   "membership": 15049,
   "name": "Anke Annahmer",
   "unit": 1612,
   "unit_name": "Batterie Donnerhall"
  },
  {
   "birth_year": 1996,
   "membership": 15135,
   "name": "Carsten Annahmer",
   "unit": 1620,
   "unit_name": "Tambourkorps Musterstadt"
  },
  {
   "birth_year": 1964,
   "membership": 15004,
   "name": "Dennis Annahmer",
   "unit": 1606,
   "unit_name": "Jägerzug Hörnerklang"
  },
  {
   "birth_year": 2005,
   "membership": 14954,
   "name": "Emil Annahmer",
   "unit": 1600,
   "unit_name": "Grenadierzug Eichenlaub"
  },
  {
   "birth_year": 1997,
   "membership": 15039,
   "name": "Hannes Annahmer",
   "unit": 1610,
   "unit_name": "Zug Gut Schuss"
  },
  {
   "birth_year": 1995,
   "membership": 14958,
   "name": "Jakob Annahmer",
   "unit": 1601,
   "unit_name": "Grenadierzug Treue Kameraden"
  },
  {
   "birth_year": 1992,
   "membership": 15058,
   "name": "Kurt Annahmer",
   "unit": 1612,
   "unit_name": "Batterie Donnerhall"
  },
  {
   "birth_year": 1955,
   "membership": 15013,
   "name": "Nils Annahmer",
   "unit": 1606,
   "unit_name": "Jägerzug Hörnerklang"
  },
  {
   "birth_year": 1949,
   "membership": 14961,
   "name": "Theresa Annahmer",
   "unit": 1601,
   "unit_name": "Grenadierzug Treue Kameraden"
  },
  {
   "birth_year": 1969,
   "membership": 14987,
   "name": "Ulrich Annahmer",
   "unit": 1604,
   "unit_name": "Jägerzug Grünröcke"
  },
  {
   "birth_year": 1975,
   "membership": 14988,
   "name": "Ulrich Annahmer",
   "unit": 1605,
   "unit_name": "Jägerzug Waldeslust"
  },
  {
   "birth_year": 1968,
   "membership": 15064,
   "name": "Viktor Annahmer",
   "unit": 1613,
   "unit_name": "Batterie Pulverdampf"
  },
  {
   "birth_year": 1980,
   "membership": 15130,
   "name": "Viktor Annahmer",
   "unit": 1620,
   "unit_name": "Tambourkorps Musterstadt"
  },
  {
   "birth_year": 1950,
   "membership": 15145,
   "name": "Viktor Annahmer",
   "unit": 1620,
   "unit_name": "Tambourkorps Musterstadt"
  },
  {
   "birth_year": 1954,
   "membership": 14972,
   "name": "Walter Annahmer",
   "unit": 1602,
   "unit_name": "Grenadierzug Frohsinn"
  },
  {
   "birth_year": 2005,
   "membership": 15007,
   "name": "Bruno Ausdenk",
   "unit": 1606,
   "unit_name": "Jägerzug Hörnerklang"
  },
  {
   "birth_year": 1952,
   "membership": 15053,
   "name": "Carsten Ausdenk",
   "unit": 1612,
   "unit_name": "Batterie Donnerhall"
  },
  {
   "birth_year": 1986,
   "membership": 14991,
   "name": "Felix Ausdenk",
   "unit": 1605,
   "unit_name": "Jägerzug Waldeslust"
  },
  {
   "birth_year": 2000,
   "membership": 14963,
   "name": "Greta Ausdenk",
   "unit": 1601,
   "unit_name": "Grenadierzug Treue Kameraden"
  },
  {
   "birth_year": 1967,
   "membership": 15051,
   "name": "Luise Ausdenk",
   "unit": 1612,
   "unit_name": "Batterie Donnerhall"
  },
  {
   "birth_year": 1987,
   "membership": 14964,
   "name": "Albert Ausgedachtler",
   "unit": 1601,
   "unit_name": "Grenadierzug Treue Kameraden"
  },
  {
   "birth_year": 1950,
   "membership": 15093,
   "name": "Bruno Ausgedachtler",
   "unit": 1616,
   "unit_name": "Reiterzug Hufeisen"
  },
  {
   "birth_year": 1964,
   "membership": 14957,
   "name": "Carsten Ausgedachtler",
   "unit": 1601,
   "unit_name": "Grenadierzug Treue Kameraden"
  },
  {
   "birth_year": 1972,
   "membership": 15006,
   "name": "Carsten Ausgedachtler",
   "unit": 1606,
   "unit_name": "Jägerzug Hörnerklang"
  },
  {
   "birth_year": 1981,
   "membership": 15062,
   "name": "Dennis Ausgedachtler",
   "unit": 1613,
   "unit_name": "Batterie Pulverdampf"
  },
  {
   "birth_year": 1986,
   "membership": 15126,
   "name": "Hanna Ausgedachtler",
   "unit": 1620,
   "unit_name": "Tambourkorps Musterstadt"
  },
  {
   "birth_year": 1978,
   "membership": 15001,
   "name": "Hannes Ausgedachtler",
   "unit": 1606,
   "unit_name": "Jägerzug Hörnerklang"
  },
  {
   "birth_year": 1952,
   "membership": 14946,
   "name": "Ida Ausgedachtler",
   "unit": 1600,
   "unit_name": "Grenadierzug Eichenlaub"
  },
  {
   "birth_year": 1998,
   "membership": 14990,
   "name": "Klara Ausgedachtler",
   "unit": 1605,
   "unit_name": "Jägerzug Waldeslust"
  },
  {
   "birth_year": 1979,
   "membership": 15120,
   "name": "Kurt Ausgedachtler",
   "unit": 1620,
   "unit_name": "Tambourkorps Musterstadt"
  },
  {
   "birth_year": 1947,
   "membership": 15032,
   "name": "Paula Ausgedachtler",
   "unit": 1609,
   "unit_name": "Zug Fröhliche Runde"
  },
  {
   "birth_year": 1992,
   "membership": 15148,
   "name": "Sven Ausgedachtler",
   "unit": null,
   "unit_name": ""
  },
  {
   "birth_year": 2009,
   "membership": 14952,
   "name": "Walter Ausgedachtler",
   "unit": 1600,
   "unit_name": "Grenadierzug Eichenlaub"
  },
  {
   "birth_year": 1979,
   "membership": 15143,
   "name": "Bruno Beispielhoff",
   "unit": 1620,
   "unit_name": "Tambourkorps Musterstadt"
  },
  {
   "birth_year": 1956,
   "membership": 15082,
   "name": "Dennis Beispielhoff",
   "unit": 1616,
   "unit_name": "Reiterzug Hufeisen"
  },
  {
   "birth_year": 2002,
   "membership": 15029,
   "name": "Frieda Beispielhoff",
   "unit": 1609,
   "unit_name": "Zug Fröhliche Runde"
  },
  {
   "birth_year": 2008,
   "membership": 15015,
   "name": "Hannes Beispielhoff",
   "unit": 1607,
   "unit_name": "Jägerzug Edelweiß"
  },
  {
   "birth_year": 1992,
   "membership": 15105,
   "name": "Klara Beispielhoff",
   "unit": 1618,
   "unit_name": "Zug Ins Schwarze"
  },
  {
   "birth_year": 1966,
   "membership": 15134,
   "name": "Klara Beispielhoff",
   "unit": 1620,
   "unit_name": "Tambourkorps Musterstadt"
  },
  {
   "birth_year": 1959,
   "membership": 14977,
   "name": "Ludwig Beispielhoff",
   "unit": 1604,
   "unit_name": "Jägerzug Grünröcke"
  },
  {
   "birth_year": 2002,
   "membership": 14966,
   "name": "Nora Beispielhoff",
   "unit": 1601,
   "unit_name": "Grenadierzug Treue Kameraden"
  },
  {
   "birth_year": 1986,
   "membership": 15047,
   "name": "Oskar Beispielhoff",
   "unit": 1610,
   "unit_name": "Zug Gut Schuss"
  },
  {
   "birth_year": 1983,
   "membership": 14980,
   "name": "Paul Beispielhoff",
   "unit": 1604,
   "unit_name": "Jägerzug Grünröcke"
  },
  {
   "birth_year": 1991,
   "membership": 15152,
   "name": "Robert Beispielhoff",
   "unit": null,
   "unit_name": ""
  },
  {
   "birth_year": 1954,
   "membership": 15146,
   "name": "Sven Beispielhoff",
   "unit": 1620,
   "unit_name": "Tambourkorps Musterstadt"
  },
  {
   "birth_year": 1986,
   "membership": 15034,
   "name": "Yannick Beispielhoff",
   "unit": 1609,
   "unit_name": "Zug Fröhliche Runde"
  },
  {
   "birth_year": 1989,
   "membership": 15162,
   "name": "Anke Entwurfner",
   "unit": null,
   "unit_name": ""
  },
  {
   "birth_year": 1989,
   "membership": 15127,
   "name": "Carsten Entwurfner",
   "unit": 1620,
   "unit_name": "Tambourkorps Musterstadt"
  },
  {
   "birth_year": 1953,
   "membership": 15005,
   "name": "Jakob Entwurfner",
   "unit": 1606,
   "unit_name": "Jägerzug Hörnerklang"
  },
  {
   "birth_year": 1970,
   "membership": 15057,
   "name": "Nils Entwurfner",
   "unit": 1612,
   "unit_name": "Batterie Donnerhall"
  },
  {
   "birth_year": 1998,
   "membership": 14949,
   "name": "Oskar Entwurfner",
   "unit": 1600,
   "unit_name": "Grenadierzug Eichenlaub"
  },
  {
   "birth_year": 1988,
   "membership": 15077,
   "name": "Paul Entwurfner",
   "unit": 1615,
   "unit_name": "Reiterzug Steigbügel"
  },
  {
   "birth_year": 1971,
   "membership": 15025,
   "name": "Rita Entwurfner",
   "unit": 1607,
   "unit_name": "Jägerzug Edelweiß"
  },
  {
   "birth_year": 1957,
   "membership": 14989,
   "name": "Ulrich Entwurfner",
   "unit": 1605,
   "unit_name": "Jägerzug Waldeslust"
  },
  {
   "birth_year": 1944,
   "membership": 15090,
   "name": "Gregor Erdachtberg",
   "unit": 1616,
   "unit_name": "Reiterzug Hufeisen"
  },
  {
   "birth_year": 1945,
   "membership": 15056,
   "name": "Hannes Erdachtberg",
   "unit": 1612,
   "unit_name": "Batterie Donnerhall"
  },
  {
   "birth_year": 1948,
   "membership": 15060,
   "name": "Hannes Erdachtberg",
   "unit": 1612,
   "unit_name": "Batterie Donnerhall"
  },
  {
   "birth_year": 1984,
   "membership": 14974,
   "name": "Mia Erdachtberg",
   "unit": 1604,
   "unit_name": "Jägerzug Grünröcke"
  },
  {
   "birth_year": 1962,
   "membership": 15031,
   "name": "Felix Exemplarius",
   "unit": 1609,
   "unit_name": "Zug Fröhliche Runde"
  },
  {
   "birth_year": 1974,
   "membership": 15010,
   "name": "Hanna Exemplarius",
   "unit": 1606,
   "unit_name": "Jägerzug Hörnerklang"
  },
  {
   "birth_year": 1984,
   "membership": 15107,
   "name": "Hanna Exemplarius",
   "unit": 1619,
   "unit_name": "Zug Zehner"
  },
  {
   "birth_year": 1998,
   "membership": 14959,
   "name": "Hannes Exemplarius",
   "unit": 1601,
   "unit_name": "Grenadierzug Treue Kameraden"
  },
  {
   "birth_year": 1995,
   "membership": 15151,
   "name": "Jakob Exemplarius",
   "unit": null,
   "unit_name": ""
  },
  {
   "birth_year": 1968,
   "membership": 15083,
   "name": "Malte Exemplarius",
   "unit": 1616,
   "unit_name": "Reiterzug Hufeisen"
  },
  {
   "birth_year": 1945,
   "membership": 14968,
   "name": "Nils Exemplarius",
   "unit": 1602,
   "unit_name": "Grenadierzug Frohsinn"
  },
  {
   "birth_year": 1997,
   "membership": 14978,
   "name": "Robert Exemplarius",
   "unit": 1604,
   "unit_name": "Jägerzug Grünröcke"
  },
  {
   "birth_year": 1965,
   "membership": 14983,
   "name": "Sven Exemplarius",
   "unit": 1604,
   "unit_name": "Jägerzug Grünröcke"
  },
  {
   "birth_year": 1974,
   "membership": 15076,
   "name": "Sven Exemplarius",
   "unit": 1615,
   "unit_name": "Reiterzug Steigbügel"
  },
  {
   "birth_year": 1968,
   "membership": 15089,
   "name": "Bruno Fiktiwski",
   "unit": 1616,
   "unit_name": "Reiterzug Hufeisen"
  },
  {
   "birth_year": 1999,
   "membership": 14999,
   "name": "Carsten Fiktiwski",
   "unit": 1605,
   "unit_name": "Jägerzug Waldeslust"
  },
  {
   "birth_year": 1999,
   "membership": 15019,
   "name": "Dana Fiktiwski",
   "unit": 1607,
   "unit_name": "Jägerzug Edelweiß"
  },
  {
   "birth_year": 2001,
   "membership": 15069,
   "name": "Felix Fiktiwski",
   "unit": 1613,
   "unit_name": "Batterie Pulverdampf"
  },
  {
   "birth_year": 1977,
   "membership": 15118,
   "name": "Ingo Fiktiwski",
   "unit": 1619,
   "unit_name": "Zug Zehner"
  },
  {
   "birth_year": 1948,
   "membership": 15061,
   "name": "Jakob Fiktiwski",
   "unit": 1613,
   "unit_name": "Batterie Pulverdampf"
  },
  {
   "birth_year": 1977,
   "membership": 15147,
   "name": "Jakob Fiktiwski",
   "unit": 1620,
   "unit_name": "Tambourkorps Musterstadt"
  },
  {
   "birth_year": 1962,
   "membership": 14967,
   "name": "Mia Fiktiwski",
   "unit": 1602,
   "unit_name": "Grenadierzug Frohsinn"
  },
  {
   "birth_year": 1953,
   "membership": 15073,
   "name": "Paul Fiktiwski",
   "unit": 1615,
   "unit_name": "Reiterzug Steigbügel"
  },
  {
   "birth_year": 1951,
   "membership": 15141,
   "name": "Rita Fiktiwski",
   "unit": 1620,
   "unit_name": "Tambourkorps Musterstadt"
  },
  {
   "birth_year": 1977,
   "membership": 15067,
   "name": "Robert Fiktiwski",
   "unit": 1613,
   "unit_name": "Batterie Pulverdampf"
  },
  {
   "birth_year": 1983,
   "membership": 15009,
   "name": "Viktor Fiktiwski",
   "unit": 1606,
   "unit_name": "Jägerzug Hörnerklang"
  },
  {
   "birth_year": 1979,
   "membership": 15164,
   "name": "Karl Kassenprüfer",
   "unit": 1600,
   "unit_name": "Grenadierzug Eichenlaub"
  },
  {
   "birth_year": 1975,
   "membership": 15027,
   "name": "Albert Modellhaus",
   "unit": 1609,
   "unit_name": "Zug Fröhliche Runde"
  },
  {
   "birth_year": 1972,
   "membership": 15113,
   "name": "Carsten Modellhaus",
   "unit": 1619,
   "unit_name": "Zug Zehner"
  },
  {
   "birth_year": 1992,
   "membership": 15028,
   "name": "Gregor Modellhaus",
   "unit": 1609,
   "unit_name": "Zug Fröhliche Runde"
  },
  {
   "birth_year": 1962,
   "membership": 15133,
   "name": "Gregor Modellhaus",
   "unit": 1620,
   "unit_name": "Tambourkorps Musterstadt"
  },
  {
   "birth_year": 1989,
   "membership": 15037,
   "name": "Ingo Modellhaus",
   "unit": 1610,
   "unit_name": "Zug Gut Schuss"
  },
  {
   "birth_year": 1972,
   "membership": 14976,
   "name": "Nils Modellhaus",
   "unit": 1604,
   "unit_name": "Jägerzug Grünröcke"
  },
  {
   "birth_year": 1993,
   "membership": 15137,
   "name": "Oskar Modellhaus",
   "unit": 1620,
   "unit_name": "Tambourkorps Musterstadt"
  },
  {
   "birth_year": 1971,
   "membership": 15160,
   "name": "Robert Modellhaus",
   "unit": null,
   "unit_name": ""
  },
  {
   "birth_year": 1960,
   "membership": 15128,
   "name": "Viktor Modellhaus",
   "unit": 1620,
   "unit_name": "Tambourkorps Musterstadt"
  },
  {
   "birth_year": 1984,
   "membership": 14970,
   "name": "Britta Musterfeld",
   "unit": 1602,
   "unit_name": "Grenadierzug Frohsinn"
  },
  {
   "birth_year": 1986,
   "membership": 15041,
   "name": "Britta Musterfeld",
   "unit": 1610,
   "unit_name": "Zug Gut Schuss"
  },
  {
   "birth_year": 1981,
   "membership": 15042,
   "name": "Carsten Musterfeld",
   "unit": 1610,
   "unit_name": "Zug Gut Schuss"
  },
  {
   "birth_year": 1960,
   "membership": 15045,
   "name": "Felix Musterfeld",
   "unit": 1610,
   "unit_name": "Zug Gut Schuss"
  },
  {
   "birth_year": 1948,
   "membership": 15102,
   "name": "Frieda Musterfeld",
   "unit": 1618,
   "unit_name": "Zug Ins Schwarze"
  },
  {
   "birth_year": 1958,
   "membership": 15033,
   "name": "Greta Musterfeld",
   "unit": 1609,
   "unit_name": "Zug Fröhliche Runde"
  },
  {
   "birth_year": 1947,
   "membership": 14996,
   "name": "Mia Musterfeld",
   "unit": 1605,
   "unit_name": "Jägerzug Waldeslust"
  },
  {
   "birth_year": 1951,
   "membership": 15075,
   "name": "Anke Musterkötter",
   "unit": 1615,
   "unit_name": "Reiterzug Steigbügel"
  },
  {
   "birth_year": 1964,
   "membership": 15101,
   "name": "Britta Musterkötter",
   "unit": 1618,
   "unit_name": "Zug Ins Schwarze"
  },
  {
   "birth_year": 2006,
   "membership": 15106,
   "name": "Carsten Musterkötter",
   "unit": 1619,
   "unit_name": "Zug Zehner"
  },
  {
   "birth_year": 1947,
   "membership": 15112,
   "name": "Dana Musterkötter",
   "unit": 1619,
   "unit_name": "Zug Zehner"
  },
  {
   "birth_year": 1999,
   "membership": 15088,
   "name": "Eva Musterkötter",
   "unit": 1616,
   "unit_name": "Reiterzug Hufeisen"
  },
  {
   "birth_year": 1954,
   "membership": 15048,
   "name": "Ida Musterkötter",
   "unit": 1612,
   "unit_name": "Batterie Donnerhall"
  },
  {
   "birth_year": 1996,
   "membership": 15008,
   "name": "Julia Musterkötter",
   "unit": 1606,
   "unit_name": "Jägerzug Hörnerklang"
  },
  {
   "birth_year": 1998,
   "membership": 15161,
   "name": "Kurt Musterkötter",
   "unit": null,
   "unit_name": ""
  },
  {
   "birth_year": 1994,
   "membership": 14995,
   "name": "Malte Musterkötter",
   "unit": 1605,
   "unit_name": "Jägerzug Waldeslust"
  },
  {
   "birth_year": 1977,
   "membership": 15050,
   "name": "Malte Musterkötter",
   "unit": 1612,
   "unit_name": "Batterie Donnerhall"
  },
  {
   "birth_year": 1966,
   "membership": 14965,
   "name": "Nils Musterkötter",
   "unit": 1601,
   "unit_name": "Grenadierzug Treue Kameraden"
  },
  {
   "birth_year": 1955,
   "membership": 15078,
   "name": "Nils Musterkötter",
   "unit": 1615,
   "unit_name": "Reiterzug Steigbügel"
  },
  {
   "birth_year": 1984,
   "membership": 15014,
   "name": "Nora Musterkötter",
   "unit": 1606,
   "unit_name": "Jägerzug Hörnerklang"
  },
  {
   "birth_year": 1951,
   "membership": 15091,
   "name": "Paul Musterkötter",
   "unit": 1616,
   "unit_name": "Reiterzug Hufeisen"
  },
  {
   "birth_year": 1988,
   "membership": 15070,
   "name": "Rita Musterkötter",
   "unit": 1613,
   "unit_name": "Batterie Pulverdampf"
  },
  {
   "birth_year": 1956,
   "membership": 14985,
   "name": "Sven Musterkötter",
   "unit": 1604,
   "unit_name": "Jägerzug Grünröcke"
  },
  {
   "birth_year": 1954,
   "membership": 14981,
   "name": "Theresa Musterkötter",
   "unit": 1604,
   "unit_name": "Jägerzug Grünröcke"
  },
  {
   "birth_year": 1996,
   "membership": 15156,
   "name": "Anke Platzhalter-Berg",
   "unit": null,
   "unit_name": ""
  },
  {
   "birth_year": 1977,
   "membership": 15071,
   "name": "Emil Platzhalter-Berg",
   "unit": 1613,
   "unit_name": "Batterie Pulverdampf"
  },
  {
   "birth_year": 1972,
   "membership": 14994,
   "name": "Gregor Platzhalter-Berg",
   "unit": 1605,
   "unit_name": "Jägerzug Waldeslust"
  },
  {
   "birth_year": 1956,
   "membership": 15059,
   "name": "Gregor Platzhalter-Berg",
   "unit": 1612,
   "unit_name": "Batterie Donnerhall"
  },
  {
   "birth_year": 1991,
   "membership": 15115,
   "name": "Klara Platzhalter-Berg",
   "unit": 1619,
   "unit_name": "Zug Zehner"
  },
  {
   "birth_year": 1958,
   "membership": 15016,
   "name": "Malte Platzhalter-Berg",
   "unit": 1607,
   "unit_name": "Jägerzug Edelweiß"
  },
  {
   "birth_year": 2003,
   "membership": 15159,
   "name": "Malte Platzhalter-Berg",
   "unit": null,
   "unit_name": ""
  },
  {
   "birth_year": 1963,
   "membership": 15121,
   "name": "Viktor Platzhalter-Berg",
   "unit": 1620,
   "unit_name": "Tambourkorps Musterstadt"
  },
  {
   "birth_year": 1988,
   "membership": 14944,
   "name": "Walter Platzhalter-Berg",
   "unit": 1600,
   "unit_name": "Grenadierzug Eichenlaub"
  },
  {
   "birth_year": 1999,
   "membership": 14960,
   "name": "Albert Probandt",
   "unit": 1601,
   "unit_name": "Grenadierzug Treue Kameraden"
  },
  {
   "birth_year": 1960,
   "membership": 15052,
   "name": "Britta Probandt",
   "unit": 1612,
   "unit_name": "Batterie Donnerhall"
  },
  {
   "birth_year": 1978,
   "membership": 14948,
   "name": "Eva Probandt",
   "unit": 1600,
   "unit_name": "Grenadierzug Eichenlaub"
  },
  {
   "birth_year": 2001,
   "membership": 15155,
   "name": "Hannes Probandt",
   "unit": null,
   "unit_name": ""
  },
  {
   "birth_year": 1988,
   "membership": 15038,
   "name": "Ida Probandt",
   "unit": 1610,
   "unit_name": "Zug Gut Schuss"
  },
  {
   "birth_year": 1965,
   "membership": 15022,
   "name": "Ingo Probandt",
   "unit": 1607,
   "unit_name": "Jägerzug Edelweiß"
  },
  {
   "birth_year": 1949,
   "membership": 15144,
   "name": "Ingo Probandt",
   "unit": 1620,
   "unit_name": "Tambourkorps Musterstadt"
  },
  {
   "birth_year": 2001,
   "membership": 15002,
   "name": "Klara Probandt",
   "unit": 1606,
   "unit_name": "Jägerzug Hörnerklang"
  },
  {
   "birth_year": 1979,
   "membership": 15044,
   "name": "Klara Probandt",
   "unit": 1610,
   "unit_name": "Zug Gut Schuss"
  },
  {
   "birth_year": 1968,
   "membership": 15035,
   "name": "Nils Probandt",
   "unit": 1609,
   "unit_name": "Zug Fröhliche Runde"
  },
  {
   "birth_year": 1992,
   "membership": 14984,
   "name": "Timo Probandt",
   "unit": 1604,
   "unit_name": "Jägerzug Grünröcke"
  },
  {
   "birth_year": 1961,
   "membership": 15023,
   "name": "Ulrich Probandt",
   "unit": 1607,
   "unit_name": "Jägerzug Edelweiß"
  },
  {
   "birth_year": 1957,
   "membership": 15154,
   "name": "Dennis Probst-Erfunden",
   "unit": null,
   "unit_name": ""
  },
  {
   "birth_year": 1971,
   "membership": 15142,
   "name": "Julia Probst-Erfunden",
   "unit": 1620,
   "unit_name": "Tambourkorps Musterstadt"
  },
  {
   "birth_year": 1992,
   "membership": 15096,
   "name": "Malte Probst-Erfunden",
   "unit": 1618,
   "unit_name": "Zug Ins Schwarze"
  },
  {
   "birth_year": 1964,
   "membership": 14975,
   "name": "Nils Probst-Erfunden",
   "unit": 1604,
   "unit_name": "Jägerzug Grünröcke"
  },
  {
   "birth_year": 2001,
   "membership": 15066,
   "name": "Nils Probst-Erfunden",
   "unit": 1613,
   "unit_name": "Batterie Pulverdampf"
  },
  {
   "birth_year": 1948,
   "membership": 14973,
   "name": "Timo Probst-Erfunden",
   "unit": 1602,
   "unit_name": "Grenadierzug Frohsinn"
  },
  {
   "birth_year": 1967,
   "membership": 14953,
   "name": "Viktor Probst-Erfunden",
   "unit": 1600,
   "unit_name": "Grenadierzug Eichenlaub"
  },
  {
   "birth_year": 1971,
   "membership": 14950,
   "name": "Albert Pseudonymer",
   "unit": 1600,
   "unit_name": "Grenadierzug Eichenlaub"
  },
  {
   "birth_year": 2006,
   "membership": 15157,
   "name": "Albert Pseudonymer",
   "unit": null,
   "unit_name": ""
  },
  {
   "birth_year": 1985,
   "membership": 14979,
   "name": "Dennis Pseudonymer",
   "unit": 1604,
   "unit_name": "Jägerzug Grünröcke"
  },
  {
   "birth_year": 1953,
   "membership": 14955,
   "name": "Jakob Pseudonymer",
   "unit": 1601,
   "unit_name": "Grenadierzug Treue Kameraden"
  },
  {
   "birth_year": 1979,
   "membership": 14956,
   "name": "Jakob Pseudonymer",
   "unit": 1601,
   "unit_name": "Grenadierzug Treue Kameraden"
  },
  {
   "birth_year": 1962,
   "membership": 15092,
   "name": "Kurt Pseudonymer",
   "unit": 1616,
   "unit_name": "Reiterzug Hufeisen"
  },
  {
   "birth_year": 1994,
   "membership": 15109,
   "name": "Rita Pseudonymer",
   "unit": 1619,
   "unit_name": "Zug Zehner"
  },
  {
   "birth_year": 1992,
   "membership": 14962,
   "name": "Viktor Pseudonymer",
   "unit": 1601,
   "unit_name": "Grenadierzug Treue Kameraden"
  },
  {
   "birth_year": 1987,
   "membership": 15095,
   "name": "Yannick Pseudonymer",
   "unit": 1618,
   "unit_name": "Zug Ins Schwarze"
  },
  {
   "birth_year": 1954,
   "membership": 15086,
   "name": "Albert Schablonenkamp",
   "unit": 1616,
   "unit_name": "Reiterzug Hufeisen"
  },
  {
   "birth_year": 1991,
   "membership": 15079,
   "name": "Carsten Schablonenkamp",
   "unit": 1615,
   "unit_name": "Reiterzug Steigbügel"
  },
  {
   "birth_year": 1974,
   "membership": 15094,
   "name": "Frieda Schablonenkamp",
   "unit": 1618,
   "unit_name": "Zug Ins Schwarze"
  },
  {
   "birth_year": 1947,
   "membership": 15140,
   "name": "Frieda Schablonenkamp",
   "unit": 1620,
   "unit_name": "Tambourkorps Musterstadt"
  },
  {
   "birth_year": 1963,
   "membership": 15099,
   "name": "Gregor Schablonenkamp",
   "unit": 1618,
   "unit_name": "Zug Ins Schwarze"
  },
  {
   "birth_year": 2007,
   "membership": 15043,
   "name": "Ingo Schablonenkamp",
   "unit": 1610,
   "unit_name": "Zug Gut Schuss"
  },
  {
   "birth_year": 1977,
   "membership": 14947,
   "name": "Jakob Schablonenkamp",
   "unit": 1600,
   "unit_name": "Grenadierzug Eichenlaub"
  },
  {
   "birth_year": 1997,
   "membership": 15136,
   "name": "Jakob Schablonenkamp",
   "unit": 1620,
   "unit_name": "Tambourkorps Musterstadt"
  },
  {
   "birth_year": 1964,
   "membership": 15030,
   "name": "Ludwig Schablonenkamp",
   "unit": 1609,
   "unit_name": "Zug Fröhliche Runde"
  },
  {
   "birth_year": 1985,
   "membership": 15054,
   "name": "Ludwig Schablonenkamp",
   "unit": 1612,
   "unit_name": "Batterie Donnerhall"
  },
  {
   "birth_year": 2010,
   "membership": 15040,
   "name": "Malte Schablonenkamp",
   "unit": 1610,
   "unit_name": "Zug Gut Schuss"
  },
  {
   "birth_year": 1993,
   "membership": 15132,
   "name": "Malte Schablonenkamp",
   "unit": 1620,
   "unit_name": "Tambourkorps Musterstadt"
  },
  {
   "birth_year": 1984,
   "membership": 14992,
   "name": "Mia Schablonenkamp",
   "unit": 1605,
   "unit_name": "Jägerzug Waldeslust"
  },
  {
   "birth_year": 1946,
   "membership": 15068,
   "name": "Nora Schablonenkamp",
   "unit": 1613,
   "unit_name": "Batterie Pulverdampf"
  },
  {
   "birth_year": 1979,
   "membership": 15153,
   "name": "Oskar Schablonenkamp",
   "unit": null,
   "unit_name": ""
  },
  {
   "birth_year": 1958,
   "membership": 14998,
   "name": "Theresa Schablonenkamp",
   "unit": 1605,
   "unit_name": "Jägerzug Waldeslust"
  },
  {
   "birth_year": 1983,
   "membership": 15165,
   "name": "Sonja Schreiber",
   "unit": 1600,
   "unit_name": "Grenadierzug Eichenlaub"
  },
  {
   "birth_year": 1964,
   "membership": 15138,
   "name": "Albert Simulanski",
   "unit": 1620,
   "unit_name": "Tambourkorps Musterstadt"
  },
  {
   "birth_year": 1972,
   "membership": 15097,
   "name": "Anke Simulanski",
   "unit": 1618,
   "unit_name": "Zug Ins Schwarze"
  },
  {
   "birth_year": 1990,
   "membership": 15024,
   "name": "Bruno Simulanski",
   "unit": 1607,
   "unit_name": "Jägerzug Edelweiß"
  },
  {
   "birth_year": 1984,
   "membership": 15063,
   "name": "Carsten Simulanski",
   "unit": 1613,
   "unit_name": "Batterie Pulverdampf"
  },
  {
   "birth_year": 2000,
   "membership": 15017,
   "name": "Emil Simulanski",
   "unit": 1607,
   "unit_name": "Jägerzug Edelweiß"
  },
  {
   "birth_year": 1992,
   "membership": 15114,
   "name": "Emil Simulanski",
   "unit": 1619,
   "unit_name": "Zug Zehner"
  },
  {
   "birth_year": 2001,
   "membership": 15150,
   "name": "Emil Simulanski",
   "unit": null,
   "unit_name": ""
  },
  {
   "birth_year": 1974,
   "membership": 15011,
   "name": "Felix Simulanski",
   "unit": 1606,
   "unit_name": "Jägerzug Hörnerklang"
  },
  {
   "birth_year": 1997,
   "membership": 14945,
   "name": "Hanna Simulanski",
   "unit": 1600,
   "unit_name": "Grenadierzug Eichenlaub"
  },
  {
   "birth_year": 2000,
   "membership": 15074,
   "name": "Hannes Simulanski",
   "unit": 1615,
   "unit_name": "Reiterzug Steigbügel"
  },
  {
   "birth_year": 1998,
   "membership": 15104,
   "name": "Hannes Simulanski",
   "unit": 1618,
   "unit_name": "Zug Ins Schwarze"
  },
  {
   "birth_year": 1946,
   "membership": 15036,
   "name": "Klara Simulanski",
   "unit": 1610,
   "unit_name": "Zug Gut Schuss"
  },
  {
   "birth_year": 1974,
   "membership": 15003,
   "name": "Ludwig Simulanski",
   "unit": 1606,
   "unit_name": "Jägerzug Hörnerklang"
  },
  {
   "birth_year": 1956,
   "membership": 15087,
   "name": "Sven Simulanski",
   "unit": 1616,
   "unit_name": "Reiterzug Hufeisen"
  },
  {
   "birth_year": 1982,
   "membership": 14969,
   "name": "Viktor Simulanski",
   "unit": 1602,
   "unit_name": "Grenadierzug Frohsinn"
  },
  {
   "birth_year": 2003,
   "membership": 15012,
   "name": "Bruno Skizzenbach",
   "unit": 1606,
   "unit_name": "Jägerzug Hörnerklang"
  },
  {
   "birth_year": 2005,
   "membership": 14971,
   "name": "Felix Skizzenbach",
   "unit": 1602,
   "unit_name": "Grenadierzug Frohsinn"
  },
  {
   "birth_year": 1953,
   "membership": 15020,
   "name": "Gregor Skizzenbach",
   "unit": 1607,
   "unit_name": "Jägerzug Edelweiß"
  },
  {
   "birth_year": 1945,
   "membership": 15072,
   "name": "Julia Skizzenbach",
   "unit": 1613,
   "unit_name": "Batterie Pulverdampf"
  },
  {
   "birth_year": 1989,
   "membership": 14986,
   "name": "Ludwig Skizzenbach",
   "unit": 1604,
   "unit_name": "Jägerzug Grünröcke"
  },
  {
   "birth_year": 1972,
   "membership": 15158,
   "name": "Timo Skizzenbach",
   "unit": null,
   "unit_name": ""
  },
  {
   "birth_year": 1972,
   "membership": 15111,
   "name": "Gregor Testermann",
   "unit": 1619,
   "unit_name": "Zug Zehner"
  },
  {
   "birth_year": 1995,
   "membership": 15065,
   "name": "Hannes Testermann",
   "unit": 1613,
   "unit_name": "Batterie Pulverdampf"
  },
  {
   "birth_year": 1986,
   "membership": 15125,
   "name": "Klara Testermann",
   "unit": 1620,
   "unit_name": "Tambourkorps Musterstadt"
  },
  {
   "birth_year": 1981,
   "membership": 15026,
   "name": "Nils Testermann",
   "unit": 1607,
   "unit_name": "Jägerzug Edelweiß"
  },
  {
   "birth_year": 2004,
   "membership": 15124,
   "name": "Nora Testermann",
   "unit": 1620,
   "unit_name": "Tambourkorps Musterstadt"
  },
  {
   "birth_year": 1969,
   "membership": 15000,
   "name": "Oskar Testermann",
   "unit": 1605,
   "unit_name": "Jägerzug Waldeslust"
  },
  {
   "birth_year": 1971,
   "membership": 15080,
   "name": "Paula Testermann",
   "unit": 1616,
   "unit_name": "Reiterzug Hufeisen"
  },
  {
   "birth_year": 1968,
   "membership": 15046,
   "name": "Svenja Testermann",
   "unit": 1610,
   "unit_name": "Zug Gut Schuss"
  },
  {
   "birth_year": 1978,
   "membership": 15108,
   "name": "Walter Testermann",
   "unit": 1619,
   "unit_name": "Zug Zehner"
  },
  {
   "birth_year": 1984,
   "membership": 15100,
   "name": "Dennis Vorlagenberg",
   "unit": 1618,
   "unit_name": "Zug Ins Schwarze"
  },
  {
   "birth_year": 1945,
   "membership": 15084,
   "name": "Ida Vorlagenberg",
   "unit": 1616,
   "unit_name": "Reiterzug Hufeisen"
  },
  {
   "birth_year": 1968,
   "membership": 15021,
   "name": "Klara Vorlagenberg",
   "unit": 1607,
   "unit_name": "Jägerzug Edelweiß"
  },
  {
   "birth_year": 1960,
   "membership": 15149,
   "name": "Ludwig Vorlagenberg",
   "unit": null,
   "unit_name": ""
  },
  {
   "birth_year": 2005,
   "membership": 15018,
   "name": "Luise Vorlagenberg",
   "unit": 1607,
   "unit_name": "Jägerzug Edelweiß"
  },
  {
   "birth_year": 1962,
   "membership": 14982,
   "name": "Oskar Vorlagenberg",
   "unit": 1604,
   "unit_name": "Jägerzug Grünröcke"
  },
  {
   "birth_year": 1953,
   "membership": 15103,
   "name": "Oskar Vorlagenberg",
   "unit": 1618,
   "unit_name": "Zug Ins Schwarze"
  },
  {
   "birth_year": 1985,
   "membership": 15110,
   "name": "Sven Vorlagenberg",
   "unit": 1619,
   "unit_name": "Zug Zehner"
  },
  {
   "birth_year": 2004,
   "membership": 15098,
   "name": "Ulrich Vorlagenberg",
   "unit": 1618,
   "unit_name": "Zug Ins Schwarze"
  },
  {
   "birth_year": 1978,
   "membership": 15163,
   "name": "Vera Vorstand",
   "unit": 1600,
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
       "s3825",
       "s3834"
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
      "key": "s3833",
      "name": "Paul Entwurfner",
      "out_of_competition": false,
      "place": 1,
      "prize": true,
      "shootoff": {},
      "starter": 3833,
      "tie": false,
      "unit": 1614,
      "unit_name": "Reiterkorps",
      "value": "98.000",
      "value_text": "98"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s3834",
      "name": "Eva Musterkötter",
      "out_of_competition": false,
      "place": 2,
      "prize": true,
      "shootoff": {},
      "starter": 3834,
      "tie": true,
      "unit": 1614,
      "unit_name": "Reiterkorps",
      "value": "95.000",
      "value_text": "95"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s3825",
      "name": "Klara Probandt",
      "out_of_competition": false,
      "place": 2,
      "prize": true,
      "shootoff": {},
      "starter": 3825,
      "tie": true,
      "unit": 1608,
      "unit_name": "Schützenlust",
      "value": "95.000",
      "value_text": "95"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s3843",
      "name": "Rita Fiktiwski",
      "out_of_competition": false,
      "place": 4,
      "prize": false,
      "shootoff": {},
      "starter": 3843,
      "tie": false,
      "unit": 1620,
      "unit_name": "Tambourkorps Musterstadt",
      "value": "91.000",
      "value_text": "91"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s3817",
      "name": "Viktor Probst-Erfunden",
      "out_of_competition": false,
      "place": 5,
      "prize": false,
      "shootoff": {},
      "starter": 3817,
      "tie": false,
      "unit": 1599,
      "unit_name": "Grenadierkorps",
      "value": "89.000",
      "value_text": "89"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s3839",
      "name": "Felix Platzhalter-Berg",
      "out_of_competition": false,
      "place": 6,
      "prize": false,
      "shootoff": {},
      "starter": 3839,
      "tie": false,
      "unit": 1617,
      "unit_name": "Scheibenschützen",
      "value": "88.000",
      "value_text": "88"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s3819",
      "name": "Hanna Simulanski",
      "out_of_competition": false,
      "place": 7,
      "prize": false,
      "shootoff": {},
      "starter": 3819,
      "tie": true,
      "unit": 1599,
      "unit_name": "Grenadierkorps",
      "value": "87.000",
      "value_text": "87"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s3821",
      "name": "Ludwig Simulanski",
      "out_of_competition": false,
      "place": 7,
      "prize": false,
      "shootoff": {},
      "starter": 3821,
      "tie": true,
      "unit": 1603,
      "unit_name": "Jägerkorps",
      "value": "87.000",
      "value_text": "87"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s3828",
      "name": "Paula Ausgedachtler",
      "out_of_competition": false,
      "place": 9,
      "prize": false,
      "shootoff": {},
      "starter": 3828,
      "tie": false,
      "unit": 1608,
      "unit_name": "Schützenlust",
      "value": "85.000",
      "value_text": "85"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s3842",
      "name": "Julia Probst-Erfunden",
      "out_of_competition": false,
      "place": 10,
      "prize": false,
      "shootoff": {},
      "starter": 3842,
      "tie": false,
      "unit": 1620,
      "unit_name": "Tambourkorps Musterstadt",
      "value": "84.000",
      "value_text": "84"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s3831",
      "name": "Luise Ausdenk",
      "out_of_competition": false,
      "place": 11,
      "prize": false,
      "shootoff": {},
      "starter": 3831,
      "tie": false,
      "unit": 1611,
      "unit_name": "Artilleriekorps",
      "value": "83.000",
      "value_text": "83"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s3838",
      "name": "Anke Simulanski",
      "out_of_competition": false,
      "place": 12,
      "prize": false,
      "shootoff": {},
      "starter": 3838,
      "tie": true,
      "unit": 1617,
      "unit_name": "Scheibenschützen",
      "value": "82.000",
      "value_text": "82"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s3837",
      "name": "Britta Musterkötter",
      "out_of_competition": false,
      "place": 12,
      "prize": false,
      "shootoff": {},
      "starter": 3837,
      "tie": true,
      "unit": 1617,
      "unit_name": "Scheibenschützen",
      "value": "82.000",
      "value_text": "82"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s3827",
      "name": "Ida Probandt",
      "out_of_competition": false,
      "place": 12,
      "prize": false,
      "shootoff": {},
      "starter": 3827,
      "tie": true,
      "unit": 1608,
      "unit_name": "Schützenlust",
      "value": "82.000",
      "value_text": "82"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s3841",
      "name": "Klara Beispielhoff",
      "out_of_competition": false,
      "place": 15,
      "prize": false,
      "shootoff": {},
      "starter": 3841,
      "tie": false,
      "unit": 1620,
      "unit_name": "Tambourkorps Musterstadt",
      "value": "81.000",
      "value_text": "81"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s3844",
      "name": "Gregor Modellhaus",
      "out_of_competition": false,
      "place": 16,
      "prize": false,
      "shootoff": {},
      "starter": 3844,
      "tie": false,
      "unit": 1620,
      "unit_name": "Tambourkorps Musterstadt",
      "value": "80.000",
      "value_text": "80"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s3822",
      "name": "Gregor Platzhalter-Berg",
      "out_of_competition": false,
      "place": 17,
      "prize": false,
      "shootoff": {},
      "starter": 3822,
      "tie": false,
      "unit": 1603,
      "unit_name": "Jägerkorps",
      "value": "79.000",
      "value_text": "79"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s3823",
      "name": "Gregor Skizzenbach",
      "out_of_competition": false,
      "place": 18,
      "prize": false,
      "shootoff": {},
      "starter": 3823,
      "tie": false,
      "unit": 1603,
      "unit_name": "Jägerkorps",
      "value": "78.000",
      "value_text": "78"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s3835",
      "name": "Sven Exemplarius",
      "out_of_competition": false,
      "place": 19,
      "prize": false,
      "shootoff": {},
      "starter": 3835,
      "tie": false,
      "unit": 1614,
      "unit_name": "Reiterkorps",
      "value": "76.000",
      "value_text": "76"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s3832",
      "name": "Rita Musterkötter",
      "out_of_competition": false,
      "place": 20,
      "prize": false,
      "shootoff": {},
      "starter": 3832,
      "tie": true,
      "unit": 1611,
      "unit_name": "Artilleriekorps",
      "value": "75.000",
      "value_text": "75"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s3836",
      "name": "Timo Probandt",
      "out_of_competition": false,
      "place": 20,
      "prize": false,
      "shootoff": {},
      "starter": 3836,
      "tie": true,
      "unit": 1614,
      "unit_name": "Reiterkorps",
      "value": "75.000",
      "value_text": "75"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s3826",
      "name": "Ingo Schablonenkamp",
      "out_of_competition": false,
      "place": 22,
      "prize": false,
      "shootoff": {},
      "starter": 3826,
      "tie": true,
      "unit": 1608,
      "unit_name": "Schützenlust",
      "value": "74.000",
      "value_text": "74"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s3840",
      "name": "Ulrich Vorlagenberg",
      "out_of_competition": false,
      "place": 22,
      "prize": false,
      "shootoff": {},
      "starter": 3840,
      "tie": true,
      "unit": 1617,
      "unit_name": "Scheibenschützen",
      "value": "74.000",
      "value_text": "74"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s3818",
      "name": "Sonja Schreiber",
      "out_of_competition": false,
      "place": 24,
      "prize": false,
      "shootoff": {},
      "starter": 3818,
      "tie": false,
      "unit": 1599,
      "unit_name": "Grenadierkorps",
      "value": "71.000",
      "value_text": "71"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s3824",
      "name": "Mia Musterfeld",
      "out_of_competition": false,
      "place": 25,
      "prize": false,
      "shootoff": {},
      "starter": 3824,
      "tie": false,
      "unit": 1603,
      "unit_name": "Jägerkorps",
      "value": "70.000",
      "value_text": "70"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s3820",
      "name": "Mia Fiktiwski",
      "out_of_competition": false,
      "place": 26,
      "prize": false,
      "shootoff": {},
      "starter": 3820,
      "tie": false,
      "unit": 1599,
      "unit_name": "Grenadierkorps",
      "value": "69.000",
      "value_text": "69"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s3830",
      "name": "Britta Probandt",
      "out_of_competition": false,
      "place": 27,
      "prize": false,
      "shootoff": {},
      "starter": 3830,
      "tie": true,
      "unit": 1611,
      "unit_name": "Artilleriekorps",
      "value": "68.000",
      "value_text": "68"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s3829",
      "name": "Ida Musterkötter",
      "out_of_competition": false,
      "place": 27,
      "prize": false,
      "shootoff": {},
      "starter": 3829,
      "tie": true,
      "unit": 1611,
      "unit_name": "Artilleriekorps",
      "value": "68.000",
      "value_text": "68"
     }
    ],
    "scoring": 285,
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
      "best_starter": 3833,
      "count": 4,
      "counted": [
       3833,
       3834,
       3835
      ],
      "key": "u1614",
      "name": "Reiterkorps",
      "place": 1,
      "prize": true,
      "reason": "",
      "shootoff": {},
      "tie": false,
      "unit": 1614,
      "value": "269.000",
      "value_text": "269"
     },
     {
      "best": "Klara Probandt",
      "best_starter": 3825,
      "count": 4,
      "counted": [
       3825,
       3828,
       3827
      ],
      "key": "u1608",
      "name": "Schützenlust",
      "place": 2,
      "prize": true,
      "reason": "",
      "shootoff": {},
      "tie": false,
      "unit": 1608,
      "value": "262.000",
      "value_text": "262"
     },
     {
      "best": "Rita Fiktiwski",
      "best_starter": 3843,
      "count": 4,
      "counted": [
       3843,
       3842,
       3841
      ],
      "key": "u1620",
      "name": "Tambourkorps Musterstadt",
      "place": 3,
      "prize": true,
      "reason": "",
      "shootoff": {},
      "tie": false,
      "unit": 1620,
      "value": "256.000",
      "value_text": "256"
     },
     {
      "best": "Felix Platzhalter-Berg",
      "best_starter": 3839,
      "count": 4,
      "counted": [
       3839,
       3838,
       3837
      ],
      "key": "u1617",
      "name": "Scheibenschützen",
      "place": 4,
      "prize": false,
      "reason": "",
      "shootoff": {},
      "tie": false,
      "unit": 1617,
      "value": "252.000",
      "value_text": "252"
     },
     {
      "best": "Viktor Probst-Erfunden",
      "best_starter": 3817,
      "count": 4,
      "counted": [
       3817,
       3819,
       3818
      ],
      "key": "u1599",
      "name": "Grenadierkorps",
      "place": 5,
      "prize": false,
      "reason": "",
      "shootoff": {},
      "tie": false,
      "unit": 1599,
      "value": "247.000",
      "value_text": "247"
     },
     {
      "best": "Ludwig Simulanski",
      "best_starter": 3821,
      "count": 4,
      "counted": [
       3821,
       3822,
       3823
      ],
      "key": "u1603",
      "name": "Jägerkorps",
      "place": 6,
      "prize": false,
      "reason": "",
      "shootoff": {},
      "tie": false,
      "unit": 1603,
      "value": "244.000",
      "value_text": "244"
     },
     {
      "best": "Luise Ausdenk",
      "best_starter": 3831,
      "count": 4,
      "counted": [
       3831,
       3832,
       3830
      ],
      "key": "u1611",
      "name": "Artilleriekorps",
      "place": 7,
      "prize": false,
      "reason": "",
      "shootoff": {},
      "tie": false,
      "unit": 1611,
      "value": "226.000",
      "value_text": "226"
     }
    ],
    "scoring": 286,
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
     "unit": 1611
    },
    {
     "average": "79,00",
     "best": "89",
     "count": 4,
     "members": 0,
     "name": "Grenadierkorps",
     "participation": null,
     "unit": 1599
    },
    {
     "average": "78,50",
     "best": "87",
     "count": 4,
     "members": 0,
     "name": "Jägerkorps",
     "participation": null,
     "unit": 1603
    },
    {
     "average": "86,00",
     "best": "98",
     "count": 4,
     "members": 0,
     "name": "Reiterkorps",
     "participation": null,
     "unit": 1614
    },
    {
     "average": "81,50",
     "best": "88",
     "count": 4,
     "members": 0,
     "name": "Scheibenschützen",
     "participation": null,
     "unit": 1617
    },
    {
     "average": "84,00",
     "best": "95",
     "count": 4,
     "members": 0,
     "name": "Schützenlust",
     "participation": null,
     "unit": 1608
    },
    {
     "average": "84,00",
     "best": "91",
     "count": 4,
     "members": 23,
     "name": "Tambourkorps Musterstadt",
     "participation": 17,
     "unit": 1620
    }
   ],
   "registered": 28,
   "scoring": 285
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
       "s3861",
       "s3869"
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
      "key": "s3873",
      "name": "Mia Erdachtberg",
      "out_of_competition": false,
      "place": 1,
      "prize": true,
      "shootoff": {},
      "starter": 3873,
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
      "key": "s3855",
      "name": "Oskar Beispielhoff",
      "out_of_competition": false,
      "place": 2,
      "prize": true,
      "shootoff": {},
      "starter": 3855,
      "tie": false,
      "unit": 1608,
      "unit_name": "Schützenlust",
      "value": "99.000",
      "value_text": "99"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s3861",
      "name": "Gregor Erdachtberg",
      "out_of_competition": false,
      "place": 3,
      "prize": true,
      "shootoff": {},
      "starter": 3861,
      "tie": true,
      "unit": 1614,
      "unit_name": "Reiterkorps",
      "value": "97.000",
      "value_text": "97"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s3869",
      "name": "Rita Fiktiwski",
      "out_of_competition": false,
      "place": 3,
      "prize": true,
      "shootoff": {},
      "starter": 3869,
      "tie": true,
      "unit": 1620,
      "unit_name": "Tambourkorps Musterstadt",
      "value": "97.000",
      "value_text": "97"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s3866",
      "name": "Frieda Schablonenkamp",
      "out_of_competition": false,
      "place": 5,
      "prize": false,
      "shootoff": {},
      "starter": 3866,
      "tie": true,
      "unit": 1617,
      "unit_name": "Scheibenschützen",
      "value": "95.000",
      "value_text": "95"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s3865",
      "name": "Klara Platzhalter-Berg",
      "out_of_competition": false,
      "place": 5,
      "prize": false,
      "shootoff": {},
      "starter": 3865,
      "tie": true,
      "unit": 1617,
      "unit_name": "Scheibenschützen",
      "value": "95.000",
      "value_text": "95"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s3862",
      "name": "Kurt Pseudonymer",
      "out_of_competition": false,
      "place": 5,
      "prize": false,
      "shootoff": {},
      "starter": 3862,
      "tie": true,
      "unit": 1614,
      "unit_name": "Reiterkorps",
      "value": "95.000",
      "value_text": "95"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s3846",
      "name": "Jakob Annahmer",
      "out_of_competition": false,
      "place": 8,
      "prize": false,
      "shootoff": {},
      "starter": 3846,
      "tie": false,
      "unit": 1599,
      "unit_name": "Grenadierkorps",
      "value": "94.000",
      "value_text": "94"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s3851",
      "name": "Felix Simulanski",
      "out_of_competition": false,
      "place": 9,
      "prize": false,
      "shootoff": {},
      "starter": 3851,
      "tie": false,
      "unit": 1603,
      "unit_name": "Jägerkorps",
      "value": "93.000",
      "value_text": "93"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s3848",
      "name": "Albert Ausgedachtler",
      "out_of_competition": false,
      "place": 10,
      "prize": false,
      "shootoff": {},
      "starter": 3848,
      "tie": false,
      "unit": 1599,
      "unit_name": "Grenadierkorps",
      "value": "92.000",
      "value_text": "92"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s3845",
      "name": "Mia Fiktiwski",
      "out_of_competition": false,
      "place": 11,
      "prize": false,
      "shootoff": {},
      "starter": 3845,
      "tie": false,
      "unit": 1599,
      "unit_name": "Grenadierkorps",
      "value": "89.000",
      "value_text": "89"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s3870",
      "name": "Jakob Schablonenkamp",
      "out_of_competition": false,
      "place": 12,
      "prize": false,
      "shootoff": {},
      "starter": 3870,
      "tie": false,
      "unit": 1620,
      "unit_name": "Tambourkorps Musterstadt",
      "value": "86.000",
      "value_text": "86"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s3859",
      "name": "Anke Annahmer",
      "out_of_competition": false,
      "place": 13,
      "prize": false,
      "shootoff": {},
      "starter": 3859,
      "tie": true,
      "unit": 1611,
      "unit_name": "Artilleriekorps",
      "value": "85.000",
      "value_text": "85"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s3849",
      "name": "Hannes Beispielhoff",
      "out_of_competition": false,
      "place": 13,
      "prize": false,
      "shootoff": {},
      "starter": 3849,
      "tie": true,
      "unit": 1603,
      "unit_name": "Jägerkorps",
      "value": "85.000",
      "value_text": "85"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s3857",
      "name": "Robert Fiktiwski",
      "out_of_competition": false,
      "place": 13,
      "prize": false,
      "shootoff": {},
      "starter": 3857,
      "tie": true,
      "unit": 1611,
      "unit_name": "Artilleriekorps",
      "value": "85.000",
      "value_text": "85"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s3867",
      "name": "Dennis Vorlagenberg",
      "out_of_competition": false,
      "place": 16,
      "prize": false,
      "shootoff": {},
      "starter": 3867,
      "tie": false,
      "unit": 1617,
      "unit_name": "Scheibenschützen",
      "value": "82.000",
      "value_text": "82"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s3854",
      "name": "Gregor Modellhaus",
      "out_of_competition": false,
      "place": 17,
      "prize": false,
      "shootoff": {},
      "starter": 3854,
      "tie": true,
      "unit": 1608,
      "unit_name": "Schützenlust",
      "value": "81.000",
      "value_text": "81"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s3863",
      "name": "Malte Exemplarius",
      "out_of_competition": false,
      "place": 17,
      "prize": false,
      "shootoff": {},
      "starter": 3863,
      "tie": true,
      "unit": 1614,
      "unit_name": "Reiterkorps",
      "value": "81.000",
      "value_text": "81"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s3864",
      "name": "Dennis Beispielhoff",
      "out_of_competition": false,
      "place": 19,
      "prize": false,
      "shootoff": {},
      "starter": 3864,
      "tie": true,
      "unit": 1614,
      "unit_name": "Reiterkorps",
      "value": "78.000",
      "value_text": "78"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s3856",
      "name": "Svenja Testermann",
      "out_of_competition": false,
      "place": 19,
      "prize": false,
      "shootoff": {},
      "starter": 3856,
      "tie": true,
      "unit": 1608,
      "unit_name": "Schützenlust",
      "value": "78.000",
      "value_text": "78"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s3868",
      "name": "Britta Musterkötter",
      "out_of_competition": false,
      "place": 21,
      "prize": false,
      "shootoff": {},
      "starter": 3868,
      "tie": true,
      "unit": 1617,
      "unit_name": "Scheibenschützen",
      "value": "74.000",
      "value_text": "74"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s3853",
      "name": "Nils Probandt",
      "out_of_competition": false,
      "place": 21,
      "prize": false,
      "shootoff": {},
      "starter": 3853,
      "tie": true,
      "unit": 1608,
      "unit_name": "Schützenlust",
      "value": "74.000",
      "value_text": "74"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s3872",
      "name": "Frieda Schablonenkamp",
      "out_of_competition": false,
      "place": 23,
      "prize": false,
      "shootoff": {},
      "starter": 3872,
      "tie": true,
      "unit": 1620,
      "unit_name": "Tambourkorps Musterstadt",
      "value": "73.000",
      "value_text": "73"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s3871",
      "name": "Luise Probst-Erfunden",
      "out_of_competition": false,
      "place": 23,
      "prize": false,
      "shootoff": {},
      "starter": 3871,
      "tie": true,
      "unit": 1620,
      "unit_name": "Tambourkorps Musterstadt",
      "value": "73.000",
      "value_text": "73"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s3847",
      "name": "Nils Musterkötter",
      "out_of_competition": false,
      "place": 25,
      "prize": false,
      "shootoff": {},
      "starter": 3847,
      "tie": true,
      "unit": 1599,
      "unit_name": "Grenadierkorps",
      "value": "72.000",
      "value_text": "72"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s3860",
      "name": "Nora Schablonenkamp",
      "out_of_competition": false,
      "place": 25,
      "prize": false,
      "shootoff": {},
      "starter": 3860,
      "tie": true,
      "unit": 1611,
      "unit_name": "Artilleriekorps",
      "value": "72.000",
      "value_text": "72"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s3850",
      "name": "Ulrich Entwurfner",
      "out_of_competition": false,
      "place": 25,
      "prize": false,
      "shootoff": {},
      "starter": 3850,
      "tie": true,
      "unit": 1603,
      "unit_name": "Jägerkorps",
      "value": "72.000",
      "value_text": "72"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s3858",
      "name": "Gregor Platzhalter-Berg",
      "out_of_competition": false,
      "place": 28,
      "prize": false,
      "shootoff": {},
      "starter": 3858,
      "tie": false,
      "unit": 1611,
      "unit_name": "Artilleriekorps",
      "value": "70.000",
      "value_text": "70"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s3852",
      "name": "Jakob Entwurfner",
      "out_of_competition": false,
      "place": 29,
      "prize": false,
      "shootoff": {},
      "starter": 3852,
      "tie": false,
      "unit": 1603,
      "unit_name": "Jägerkorps",
      "value": "68.000",
      "value_text": "68"
     }
    ],
    "scoring": 287,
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
      "best_starter": 3846,
      "count": 4,
      "counted": [
       3846,
       3848,
       3845
      ],
      "key": "u1599",
      "name": "Grenadierkorps",
      "place": 1,
      "prize": true,
      "reason": "",
      "shootoff": {},
      "tie": false,
      "unit": 1599,
      "value": "275.000",
      "value_text": "275"
     },
     {
      "best": "Gregor Erdachtberg",
      "best_starter": 3861,
      "count": 4,
      "counted": [
       3861,
       3862,
       3863
      ],
      "key": "u1614",
      "name": "Reiterkorps",
      "place": 2,
      "prize": true,
      "reason": "",
      "shootoff": {},
      "tie": false,
      "unit": 1614,
      "value": "273.000",
      "value_text": "273"
     },
     {
      "best": "Frieda Schablonenkamp",
      "best_starter": 3866,
      "count": 4,
      "counted": [
       3866,
       3865,
       3867
      ],
      "key": "u1617",
      "name": "Scheibenschützen",
      "place": 3,
      "prize": true,
      "reason": "",
      "shootoff": {},
      "tie": false,
      "unit": 1617,
      "value": "272.000",
      "value_text": "272"
     },
     {
      "best": "Oskar Beispielhoff",
      "best_starter": 3855,
      "count": 4,
      "counted": [
       3855,
       3854,
       3856
      ],
      "key": "u1608",
      "name": "Schützenlust",
      "place": 4,
      "prize": false,
      "reason": "",
      "shootoff": {},
      "tie": false,
      "unit": 1608,
      "value": "258.000",
      "value_text": "258"
     },
     {
      "best": "Rita Fiktiwski",
      "best_starter": 3869,
      "count": 4,
      "counted": [
       3869,
       3870,
       3872
      ],
      "key": "u1620",
      "name": "Tambourkorps Musterstadt",
      "place": 5,
      "prize": false,
      "reason": "",
      "shootoff": {},
      "tie": false,
      "unit": 1620,
      "value": "256.000",
      "value_text": "256"
     },
     {
      "best": "Felix Simulanski",
      "best_starter": 3851,
      "count": 4,
      "counted": [
       3851,
       3849,
       3850
      ],
      "key": "u1603",
      "name": "Jägerkorps",
      "place": 6,
      "prize": false,
      "reason": "",
      "shootoff": {},
      "tie": false,
      "unit": 1603,
      "value": "250.000",
      "value_text": "250"
     },
     {
      "best": "Anke Annahmer",
      "best_starter": 3859,
      "count": 4,
      "counted": [
       3859,
       3857,
       3860
      ],
      "key": "u1611",
      "name": "Artilleriekorps",
      "place": 7,
      "prize": false,
      "reason": "",
      "shootoff": {},
      "tie": false,
      "unit": 1611,
      "value": "242.000",
      "value_text": "242"
     }
    ],
    "scoring": 288,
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
     "unit": 1611
    },
    {
     "average": "86,75",
     "best": "94",
     "count": 4,
     "members": 0,
     "name": "Grenadierkorps",
     "participation": null,
     "unit": 1599
    },
    {
     "average": "79,50",
     "best": "93",
     "count": 4,
     "members": 0,
     "name": "Jägerkorps",
     "participation": null,
     "unit": 1603
    },
    {
     "average": "87,75",
     "best": "97",
     "count": 4,
     "members": 0,
     "name": "Reiterkorps",
     "participation": null,
     "unit": 1614
    },
    {
     "average": "86,50",
     "best": "95",
     "count": 4,
     "members": 0,
     "name": "Scheibenschützen",
     "participation": null,
     "unit": 1617
    },
    {
     "average": "83,00",
     "best": "99",
     "count": 4,
     "members": 0,
     "name": "Schützenlust",
     "participation": null,
     "unit": 1608
    },
    {
     "average": "82,25",
     "best": "97",
     "count": 4,
     "members": 24,
     "name": "Tambourkorps Musterstadt",
     "participation": 17,
     "unit": 1620
    }
   ],
   "registered": 29,
   "scoring": 287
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
     "fallen_at": "2026-12-09T09:48:37.704213+00:00",
     "id": 109,
     "live": false,
     "name": "Kopf",
     "number": "",
     "shot_number": 12,
     "shots_for": null,
     "sort_order": 0,
     "unit_name": "",
     "winner": 3874,
     "winner_name": "Mia Erdachtberg"
    },
    {
     "award": "",
     "club": "",
     "fallen": false,
     "fallen_at": null,
     "id": 110,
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
      "key": "s3875",
      "name": "Anke Annahmer",
      "note": "",
      "place": null,
      "prize": false,
      "starter": 3875,
      "unit_name": "Batterie Donnerhall",
      "value": null,
      "value_text": ""
     },
     {
      "club": "",
      "key": "s3876",
      "name": "Carsten Annahmer",
      "note": "",
      "place": null,
      "prize": false,
      "starter": 3876,
      "unit_name": "Tambourkorps Musterstadt",
      "value": null,
      "value_text": ""
     }
    ],
    "scoring": 289,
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
      "key": "t9",
      "member_starters": [
       3875,
       3876
      ],
      "members": [
       "Anke Annahmer",
       "Carsten Annahmer"
      ],
      "name": "SV Musterstadt I",
      "note": "",
      "place": null,
      "prize": false,
      "team": 9,
      "value": null,
      "value_text": ""
     }
    ],
    "scoring": 290,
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
    "scoring": 291,
    "unit_label": "Ringe",
    "without_value": [
     {
      "key": "s3877",
      "name": "Gerd Gast"
     }
    ]
   },
   {
    "kind": "einheit",
    "name": "Korpswertung",
    "open": [],
    "rows": [],
    "scoring": 292,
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
   "scoring": 291
  },
  "status": "vorbereitung"
 }
]

export const standzugang: (StandAccessInfo[])[] = [
 [],
 [
  {
   "active": true,
   "created_at": "2026-12-09T09:48:56.440494+00:00",
   "expires_at": "2026-12-29T22:59:59+00:00",
   "id": 3,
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
   "id": 3838,
   "key": null,
   "membership": 15097,
   "name": "Anke Simulanski",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-09T09:48:17.998749+00:00",
   "unit": 1617,
   "unit_name": "Scheibenschützen",
   "values": {
    "285": "82.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 3837,
   "key": null,
   "membership": 15101,
   "name": "Britta Musterkötter",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-09T09:48:17.994842+00:00",
   "unit": 1617,
   "unit_name": "Scheibenschützen",
   "values": {
    "285": "82.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 3830,
   "key": null,
   "membership": 15052,
   "name": "Britta Probandt",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-09T09:48:17.879163+00:00",
   "unit": 1611,
   "unit_name": "Artilleriekorps",
   "values": {
    "285": "68.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 3834,
   "key": null,
   "membership": 15088,
   "name": "Eva Musterkötter",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-09T09:48:17.929281+00:00",
   "unit": 1614,
   "unit_name": "Reiterkorps",
   "values": {
    "285": "95.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 3839,
   "key": null,
   "membership": 15117,
   "name": "Felix Platzhalter-Berg",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-09T09:48:18.001545+00:00",
   "unit": 1617,
   "unit_name": "Scheibenschützen",
   "values": {
    "285": "88.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 3844,
   "key": null,
   "membership": 15133,
   "name": "Gregor Modellhaus",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-09T09:48:18.063634+00:00",
   "unit": 1620,
   "unit_name": "Tambourkorps Musterstadt",
   "values": {
    "285": "80.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 3822,
   "key": null,
   "membership": 14994,
   "name": "Gregor Platzhalter-Berg",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-09T09:48:17.763640+00:00",
   "unit": 1603,
   "unit_name": "Jägerkorps",
   "values": {
    "285": "79.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 3823,
   "key": null,
   "membership": 15020,
   "name": "Gregor Skizzenbach",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-09T09:48:17.767711+00:00",
   "unit": 1603,
   "unit_name": "Jägerkorps",
   "values": {
    "285": "78.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 3819,
   "key": null,
   "membership": 14945,
   "name": "Hanna Simulanski",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-09T09:48:17.665945+00:00",
   "unit": 1599,
   "unit_name": "Grenadierkorps",
   "values": {
    "285": "87.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 3829,
   "key": null,
   "membership": 15048,
   "name": "Ida Musterkötter",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-09T09:48:17.876597+00:00",
   "unit": 1611,
   "unit_name": "Artilleriekorps",
   "values": {
    "285": "68.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 3827,
   "key": null,
   "membership": 15038,
   "name": "Ida Probandt",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-09T09:48:17.825919+00:00",
   "unit": 1608,
   "unit_name": "Schützenlust",
   "values": {
    "285": "82.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 3826,
   "key": null,
   "membership": 15043,
   "name": "Ingo Schablonenkamp",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-09T09:48:17.823141+00:00",
   "unit": 1608,
   "unit_name": "Schützenlust",
   "values": {
    "285": "74.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 3842,
   "key": null,
   "membership": 15142,
   "name": "Julia Probst-Erfunden",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-09T09:48:18.058102+00:00",
   "unit": 1620,
   "unit_name": "Tambourkorps Musterstadt",
   "values": {
    "285": "84.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 3841,
   "key": null,
   "membership": 15134,
   "name": "Klara Beispielhoff",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-09T09:48:18.055435+00:00",
   "unit": 1620,
   "unit_name": "Tambourkorps Musterstadt",
   "values": {
    "285": "81.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 3825,
   "key": null,
   "membership": 15044,
   "name": "Klara Probandt",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-09T09:48:17.820623+00:00",
   "unit": 1608,
   "unit_name": "Schützenlust",
   "values": {
    "285": "95.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 3821,
   "key": null,
   "membership": 15003,
   "name": "Ludwig Simulanski",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-09T09:48:17.760252+00:00",
   "unit": 1603,
   "unit_name": "Jägerkorps",
   "values": {
    "285": "87.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 3831,
   "key": null,
   "membership": 15051,
   "name": "Luise Ausdenk",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-09T09:48:17.881808+00:00",
   "unit": 1611,
   "unit_name": "Artilleriekorps",
   "values": {
    "285": "83.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 3820,
   "key": null,
   "membership": 14967,
   "name": "Mia Fiktiwski",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-09T09:48:17.668674+00:00",
   "unit": 1599,
   "unit_name": "Grenadierkorps",
   "values": {
    "285": "69.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 3824,
   "key": null,
   "membership": 14996,
   "name": "Mia Musterfeld",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-09T09:48:17.771285+00:00",
   "unit": 1603,
   "unit_name": "Jägerkorps",
   "values": {
    "285": "70.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 3833,
   "key": null,
   "membership": 15077,
   "name": "Paul Entwurfner",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-09T09:48:17.926552+00:00",
   "unit": 1614,
   "unit_name": "Reiterkorps",
   "values": {
    "285": "98.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 3828,
   "key": null,
   "membership": 15032,
   "name": "Paula Ausgedachtler",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-09T09:48:17.828614+00:00",
   "unit": 1608,
   "unit_name": "Schützenlust",
   "values": {
    "285": "85.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 3843,
   "key": null,
   "membership": 15141,
   "name": "Rita Fiktiwski",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-09T09:48:18.061123+00:00",
   "unit": 1620,
   "unit_name": "Tambourkorps Musterstadt",
   "values": {
    "285": "91.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 3832,
   "key": null,
   "membership": 15070,
   "name": "Rita Musterkötter",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-09T09:48:17.884453+00:00",
   "unit": 1611,
   "unit_name": "Artilleriekorps",
   "values": {
    "285": "75.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 3818,
   "key": null,
   "membership": 15165,
   "name": "Sonja Schreiber",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-09T09:48:17.662883+00:00",
   "unit": 1599,
   "unit_name": "Grenadierkorps",
   "values": {
    "285": "71.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 3835,
   "key": null,
   "membership": 15076,
   "name": "Sven Exemplarius",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-09T09:48:17.931869+00:00",
   "unit": 1614,
   "unit_name": "Reiterkorps",
   "values": {
    "285": "76.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 3836,
   "key": null,
   "membership": 15081,
   "name": "Timo Probandt",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-09T09:48:17.936641+00:00",
   "unit": 1614,
   "unit_name": "Reiterkorps",
   "values": {
    "285": "75.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 3840,
   "key": null,
   "membership": 15098,
   "name": "Ulrich Vorlagenberg",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-09T09:48:18.004249+00:00",
   "unit": 1617,
   "unit_name": "Scheibenschützen",
   "values": {
    "285": "74.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 3817,
   "key": null,
   "membership": 14953,
   "name": "Viktor Probst-Erfunden",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-09T09:48:17.658392+00:00",
   "unit": 1599,
   "unit_name": "Grenadierkorps",
   "values": {
    "285": "89.000"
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
   "id": 3848,
   "key": null,
   "membership": 14964,
   "name": "Albert Ausgedachtler",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-09T09:48:18.127044+00:00",
   "unit": 1599,
   "unit_name": "Grenadierkorps",
   "values": {
    "287": "92.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 3859,
   "key": null,
   "membership": 15049,
   "name": "Anke Annahmer",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-09T09:48:18.307910+00:00",
   "unit": 1611,
   "unit_name": "Artilleriekorps",
   "values": {
    "287": "85.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 3868,
   "key": null,
   "membership": 15101,
   "name": "Britta Musterkötter",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-09T09:48:18.399063+00:00",
   "unit": 1617,
   "unit_name": "Scheibenschützen",
   "values": {
    "287": "74.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 3864,
   "key": null,
   "membership": 15082,
   "name": "Dennis Beispielhoff",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-09T09:48:18.352925+00:00",
   "unit": 1614,
   "unit_name": "Reiterkorps",
   "values": {
    "287": "78.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 3867,
   "key": null,
   "membership": 15100,
   "name": "Dennis Vorlagenberg",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-09T09:48:18.397216+00:00",
   "unit": 1617,
   "unit_name": "Scheibenschützen",
   "values": {
    "287": "82.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 3851,
   "key": null,
   "membership": 15011,
   "name": "Felix Simulanski",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-09T09:48:18.216817+00:00",
   "unit": 1603,
   "unit_name": "Jägerkorps",
   "values": {
    "287": "93.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 3866,
   "key": null,
   "membership": 15094,
   "name": "Frieda Schablonenkamp",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-09T09:48:18.395218+00:00",
   "unit": 1617,
   "unit_name": "Scheibenschützen",
   "values": {
    "287": "95.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 3872,
   "key": null,
   "membership": 15140,
   "name": "Frieda Schablonenkamp",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-09T09:48:18.445424+00:00",
   "unit": 1620,
   "unit_name": "Tambourkorps Musterstadt",
   "values": {
    "287": "73.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 3861,
   "key": null,
   "membership": 15090,
   "name": "Gregor Erdachtberg",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-09T09:48:18.347476+00:00",
   "unit": 1614,
   "unit_name": "Reiterkorps",
   "values": {
    "287": "97.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 3854,
   "key": null,
   "membership": 15028,
   "name": "Gregor Modellhaus",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-09T09:48:18.258670+00:00",
   "unit": 1608,
   "unit_name": "Schützenlust",
   "values": {
    "287": "81.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 3858,
   "key": null,
   "membership": 15059,
   "name": "Gregor Platzhalter-Berg",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-09T09:48:18.305898+00:00",
   "unit": 1611,
   "unit_name": "Artilleriekorps",
   "values": {
    "287": "70.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 3849,
   "key": null,
   "membership": 15015,
   "name": "Hannes Beispielhoff",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-09T09:48:18.211480+00:00",
   "unit": 1603,
   "unit_name": "Jägerkorps",
   "values": {
    "287": "85.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 3846,
   "key": null,
   "membership": 14958,
   "name": "Jakob Annahmer",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-09T09:48:18.122204+00:00",
   "unit": 1599,
   "unit_name": "Grenadierkorps",
   "values": {
    "287": "94.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 3852,
   "key": null,
   "membership": 15005,
   "name": "Jakob Entwurfner",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-09T09:48:18.219150+00:00",
   "unit": 1603,
   "unit_name": "Jägerkorps",
   "values": {
    "287": "68.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 3870,
   "key": null,
   "membership": 15136,
   "name": "Jakob Schablonenkamp",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-09T09:48:18.440806+00:00",
   "unit": 1620,
   "unit_name": "Tambourkorps Musterstadt",
   "values": {
    "287": "86.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 3865,
   "key": null,
   "membership": 15115,
   "name": "Klara Platzhalter-Berg",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-09T09:48:18.392862+00:00",
   "unit": 1617,
   "unit_name": "Scheibenschützen",
   "values": {
    "287": "95.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 3862,
   "key": null,
   "membership": 15092,
   "name": "Kurt Pseudonymer",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-09T09:48:18.349103+00:00",
   "unit": 1614,
   "unit_name": "Reiterkorps",
   "values": {
    "287": "95.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 3871,
   "key": null,
   "membership": 15122,
   "name": "Luise Probst-Erfunden",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-09T09:48:18.443020+00:00",
   "unit": 1620,
   "unit_name": "Tambourkorps Musterstadt",
   "values": {
    "287": "73.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 3863,
   "key": null,
   "membership": 15083,
   "name": "Malte Exemplarius",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-09T09:48:18.350899+00:00",
   "unit": 1614,
   "unit_name": "Reiterkorps",
   "values": {
    "287": "81.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 3873,
   "key": null,
   "membership": 14974,
   "name": "Mia Erdachtberg",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-09T09:48:37.694257+00:00",
   "unit": null,
   "unit_name": "",
   "values": {
    "287": "100.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 3845,
   "key": null,
   "membership": 14967,
   "name": "Mia Fiktiwski",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-09T09:48:18.120072+00:00",
   "unit": 1599,
   "unit_name": "Grenadierkorps",
   "values": {
    "287": "89.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 3847,
   "key": null,
   "membership": 14965,
   "name": "Nils Musterkötter",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-09T09:48:18.124192+00:00",
   "unit": 1599,
   "unit_name": "Grenadierkorps",
   "values": {
    "287": "72.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 3853,
   "key": null,
   "membership": 15035,
   "name": "Nils Probandt",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-09T09:48:18.256227+00:00",
   "unit": 1608,
   "unit_name": "Schützenlust",
   "values": {
    "287": "74.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 3860,
   "key": null,
   "membership": 15068,
   "name": "Nora Schablonenkamp",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-09T09:48:18.310261+00:00",
   "unit": 1611,
   "unit_name": "Artilleriekorps",
   "values": {
    "287": "72.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 3855,
   "key": null,
   "membership": 15047,
   "name": "Oskar Beispielhoff",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-09T09:48:18.260821+00:00",
   "unit": 1608,
   "unit_name": "Schützenlust",
   "values": {
    "287": "99.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 3869,
   "key": null,
   "membership": 15141,
   "name": "Rita Fiktiwski",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-09T09:48:18.438139+00:00",
   "unit": 1620,
   "unit_name": "Tambourkorps Musterstadt",
   "values": {
    "287": "97.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 3857,
   "key": null,
   "membership": 15067,
   "name": "Robert Fiktiwski",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-09T09:48:18.303180+00:00",
   "unit": 1611,
   "unit_name": "Artilleriekorps",
   "values": {
    "287": "85.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 3856,
   "key": null,
   "membership": 15046,
   "name": "Svenja Testermann",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-09T09:48:18.262682+00:00",
   "unit": 1608,
   "unit_name": "Schützenlust",
   "values": {
    "287": "78.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 3850,
   "key": null,
   "membership": 14989,
   "name": "Ulrich Entwurfner",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-09T09:48:18.214404+00:00",
   "unit": 1603,
   "unit_name": "Jägerkorps",
   "values": {
    "287": "72.000"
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
   "id": 3874,
   "key": null,
   "membership": 14974,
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
   "id": 3877,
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
    "date": "2026-10-30",
    "id": 2078,
    "is_cancelled": false,
    "location": "Schützenhaus",
    "registered_count": null,
    "rsvp_enabled": false,
    "time": "09:00",
    "title": "Arbeitseinsatz Schützenhaus",
    "unit_name": "",
    "yes_count": 0
   },
   {
    "competition": null,
    "date": "2026-11-15",
    "id": 2077,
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
    "date": "2026-11-18",
    "id": 2081,
    "is_cancelled": false,
    "location": "Schützenhaus, Luftgewehrstand",
    "registered_count": null,
    "rsvp_enabled": false,
    "time": "19:30",
    "title": "LG 1 – SSV Beispielheim",
    "unit_name": "",
    "yes_count": 0
   },
   {
    "competition": null,
    "date": "2026-11-19",
    "id": 2089,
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
    "competition": null,
    "date": "2026-12-02",
    "id": 2082,
    "is_cancelled": false,
    "location": "Schießstand Schützengilde Probstein",
    "registered_count": null,
    "rsvp_enabled": false,
    "time": "19:30",
    "title": "Schützengilde Probstein – LG 1",
    "unit_name": "",
    "yes_count": 0
   },
   {
    "competition": null,
    "date": "2026-12-12",
    "id": 2091,
    "is_cancelled": false,
    "location": "Schützenhaus Beispielhausen",
    "registered_count": null,
    "rsvp_enabled": false,
    "time": "18:00",
    "title": "SV Beispielhausen – LG J",
    "unit_name": "",
    "yes_count": 0
   },
   {
    "competition": null,
    "date": "2026-12-16",
    "id": 2083,
    "is_cancelled": false,
    "location": "Schützenhaus, Luftgewehrstand",
    "registered_count": null,
    "rsvp_enabled": false,
    "time": "19:30",
    "title": "LG 1 – SV Erfundenhausen",
    "unit_name": "",
    "yes_count": 0
   },
   {
    "competition": "Frühjahrsprobe",
    "date": "2026-12-29",
    "id": 2093,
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
    "date": "2026-12-30",
    "id": 2090,
    "is_cancelled": false,
    "location": "Marktplatz Musterstadt",
    "registered_count": null,
    "rsvp_enabled": false,
    "time": "10:48",
    "title": "Platzkonzert",
    "unit_name": "",
    "yes_count": 0
   },
   {
    "competition": null,
    "date": "2026-12-30",
    "id": 2084,
    "is_cancelled": false,
    "location": "Schießstand BSV Musterbach",
    "registered_count": null,
    "rsvp_enabled": false,
    "time": "19:30",
    "title": "BSV Musterbach – LG 1",
    "unit_name": "",
    "yes_count": 0
   },
   {
    "competition": null,
    "date": "2027-01-08",
    "id": 2080,
    "is_cancelled": false,
    "location": "Festplatz Beispielheim",
    "registered_count": null,
    "rsvp_enabled": false,
    "time": "10:00",
    "title": "Bezirksschützenfest in Beispielheim",
    "unit_name": "",
    "yes_count": 0
   },
   {
    "competition": null,
    "date": "2027-01-08",
    "id": 2088,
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
    "date": "2027-01-13",
    "id": 2085,
    "is_cancelled": false,
    "location": "Schützenhaus, Luftgewehrstand",
    "registered_count": null,
    "rsvp_enabled": false,
    "time": "19:30",
    "title": "LG 1 – Schützenbruderschaft Testdorf",
    "unit_name": "",
    "yes_count": 0
   },
   {
    "competition": null,
    "date": "2027-01-23",
    "id": 2079,
    "is_cancelled": false,
    "location": "Festplatz am Schützenhaus",
    "registered_count": 16,
    "rsvp_enabled": false,
    "time": "11:00",
    "title": "Familienfest mit Kinderschützenfest",
    "unit_name": "",
    "yes_count": 0
   },
   {
    "competition": null,
    "date": "2027-03-06",
    "id": 2062,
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
    "date": "2027-04-08",
    "id": 2092,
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
    "id": 2065,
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
    "id": 2063,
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
    "id": 2076,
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
    "id": 2061,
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
    "fallen_at": "2026-12-09T09:48:37.704213+00:00",
    "id": 109,
    "live": false,
    "name": "Kopf",
    "number": "",
    "shot_number": 12,
    "shots_for": null,
    "sort_order": 0,
    "unit_name": "",
    "winner": 3874,
    "winner_name": "Mia Erdachtberg"
   },
   {
    "award": "",
    "club": "",
    "fallen": false,
    "fallen_at": null,
    "id": 110,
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
  "id": 263,
  "location": "Schießstand am Schützenhaus",
  "lots": null,
  "occasion": "",
  "organizer": "",
  "own": true,
  "prizes": [],
  "programs": [
   {
    "competition": 263,
    "custom_target": {},
    "distance": null,
    "has_results": true,
    "id": 135,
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
    "competition": 263,
    "counted_shots": null,
    "custom_target": {},
    "decimals": 0,
    "field_size": null,
    "has_results": true,
    "higher_better": true,
    "id": 285,
    "kind": "einzel",
    "max_per_shot": null,
    "method": "frei",
    "name": "Einzelwertung",
    "prize_places": 3,
    "program": 135,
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
    "competition": 263,
    "counted_shots": null,
    "custom_target": {},
    "decimals": 0,
    "field_size": null,
    "has_results": true,
    "higher_better": true,
    "id": 286,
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
    "source": 285,
    "target": "",
    "target_info": null,
    "team_mode": "beste",
    "team_size": 3,
    "tie_breaks": [],
    "unit_label": "Punkte",
    "version": 1
   }
  ],
  "series": 67,
  "series_name": "Korpspokal",
  "share_ranking": false,
  "starter_count": 28,
  "status": "endgueltig",
  "status_label": "endgültig",
  "title": "Korpspokalschießen 2025",
  "total_shots": null,
  "units": [
   {
    "id": 1612,
    "name": "Batterie Donnerhall"
   },
   {
    "id": 1599,
    "name": "Grenadierkorps"
   },
   {
    "id": 1600,
    "name": "Grenadierzug Eichenlaub"
   },
   {
    "id": 1604,
    "name": "Jägerzug Grünröcke"
   },
   {
    "id": 1615,
    "name": "Reiterzug Steigbügel"
   },
   {
    "id": 1609,
    "name": "Zug Fröhliche Runde"
   },
   {
    "id": 1618,
    "name": "Zug Ins Schwarze"
   },
   {
    "id": 1613,
    "name": "Batterie Pulverdampf"
   },
   {
    "id": 1601,
    "name": "Grenadierzug Treue Kameraden"
   },
   {
    "id": 1603,
    "name": "Jägerkorps"
   },
   {
    "id": 1605,
    "name": "Jägerzug Waldeslust"
   },
   {
    "id": 1616,
    "name": "Reiterzug Hufeisen"
   },
   {
    "id": 1610,
    "name": "Zug Gut Schuss"
   },
   {
    "id": 1619,
    "name": "Zug Zehner"
   },
   {
    "id": 1602,
    "name": "Grenadierzug Frohsinn"
   },
   {
    "id": 1606,
    "name": "Jägerzug Hörnerklang"
   },
   {
    "id": 1608,
    "name": "Schützenlust"
   },
   {
    "id": 1611,
    "name": "Artilleriekorps"
   },
   {
    "id": 1607,
    "name": "Jägerzug Edelweiß"
   },
   {
    "id": 1614,
    "name": "Reiterkorps"
   },
   {
    "id": 1617,
    "name": "Scheibenschützen"
   },
   {
    "id": 1620,
    "name": "Tambourkorps Musterstadt"
   },
   {
    "id": 1621,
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
    "competition": 264,
    "competition_title": "Korpspokalschießen 2026",
    "dignity": null,
    "dignity_name": "",
    "dignity_state": "",
    "full_title": "Korpspokalsieger 2026",
    "id": 57,
    "item": "",
    "manual": false,
    "membership": 14974,
    "name": "Mia Erdachtberg",
    "note": "",
    "place": null,
    "reign": null,
    "scoring_name": "",
    "series": 67,
    "title": "Korpspokalsieger",
    "trophy": 55,
    "trophy_name": "Korpspokal",
    "unit": null,
    "value_text": "",
    "year": 2026
   }
  ],
  "id": 264,
  "location": "Schießstand am Schützenhaus",
  "lots": null,
  "occasion": "",
  "organizer": "",
  "own": true,
  "prizes": [],
  "programs": [
   {
    "competition": 264,
    "custom_target": {},
    "distance": null,
    "has_results": true,
    "id": 136,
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
    "competition": 264,
    "counted_shots": null,
    "custom_target": {},
    "decimals": 0,
    "field_size": null,
    "has_results": true,
    "higher_better": true,
    "id": 287,
    "kind": "einzel",
    "max_per_shot": null,
    "method": "frei",
    "name": "Einzelwertung",
    "prize_places": 3,
    "program": 136,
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
    "competition": 264,
    "counted_shots": null,
    "custom_target": {},
    "decimals": 0,
    "field_size": null,
    "has_results": true,
    "higher_better": true,
    "id": 288,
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
    "source": 287,
    "target": "",
    "target_info": null,
    "team_mode": "beste",
    "team_size": 3,
    "tie_breaks": [],
    "unit_label": "Punkte",
    "version": 1
   }
  ],
  "series": 67,
  "series_name": "Korpspokal",
  "share_ranking": false,
  "starter_count": 29,
  "status": "endgueltig",
  "status_label": "endgültig",
  "title": "Korpspokalschießen 2026",
  "total_shots": null,
  "units": [
   {
    "id": 1612,
    "name": "Batterie Donnerhall"
   },
   {
    "id": 1599,
    "name": "Grenadierkorps"
   },
   {
    "id": 1600,
    "name": "Grenadierzug Eichenlaub"
   },
   {
    "id": 1604,
    "name": "Jägerzug Grünröcke"
   },
   {
    "id": 1615,
    "name": "Reiterzug Steigbügel"
   },
   {
    "id": 1609,
    "name": "Zug Fröhliche Runde"
   },
   {
    "id": 1618,
    "name": "Zug Ins Schwarze"
   },
   {
    "id": 1613,
    "name": "Batterie Pulverdampf"
   },
   {
    "id": 1601,
    "name": "Grenadierzug Treue Kameraden"
   },
   {
    "id": 1603,
    "name": "Jägerkorps"
   },
   {
    "id": 1605,
    "name": "Jägerzug Waldeslust"
   },
   {
    "id": 1616,
    "name": "Reiterzug Hufeisen"
   },
   {
    "id": 1610,
    "name": "Zug Gut Schuss"
   },
   {
    "id": 1619,
    "name": "Zug Zehner"
   },
   {
    "id": 1602,
    "name": "Grenadierzug Frohsinn"
   },
   {
    "id": 1606,
    "name": "Jägerzug Hörnerklang"
   },
   {
    "id": 1608,
    "name": "Schützenlust"
   },
   {
    "id": 1611,
    "name": "Artilleriekorps"
   },
   {
    "id": 1607,
    "name": "Jägerzug Edelweiß"
   },
   {
    "id": 1614,
    "name": "Reiterkorps"
   },
   {
    "id": 1617,
    "name": "Scheibenschützen"
   },
   {
    "id": 1620,
    "name": "Tambourkorps Musterstadt"
   },
   {
    "id": 1621,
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
  "id": 265,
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
    "id": 1612,
    "name": "Batterie Donnerhall"
   },
   {
    "id": 1599,
    "name": "Grenadierkorps"
   },
   {
    "id": 1600,
    "name": "Grenadierzug Eichenlaub"
   },
   {
    "id": 1604,
    "name": "Jägerzug Grünröcke"
   },
   {
    "id": 1615,
    "name": "Reiterzug Steigbügel"
   },
   {
    "id": 1609,
    "name": "Zug Fröhliche Runde"
   },
   {
    "id": 1618,
    "name": "Zug Ins Schwarze"
   },
   {
    "id": 1613,
    "name": "Batterie Pulverdampf"
   },
   {
    "id": 1601,
    "name": "Grenadierzug Treue Kameraden"
   },
   {
    "id": 1603,
    "name": "Jägerkorps"
   },
   {
    "id": 1605,
    "name": "Jägerzug Waldeslust"
   },
   {
    "id": 1616,
    "name": "Reiterzug Hufeisen"
   },
   {
    "id": 1610,
    "name": "Zug Gut Schuss"
   },
   {
    "id": 1619,
    "name": "Zug Zehner"
   },
   {
    "id": 1602,
    "name": "Grenadierzug Frohsinn"
   },
   {
    "id": 1606,
    "name": "Jägerzug Hörnerklang"
   },
   {
    "id": 1608,
    "name": "Schützenlust"
   },
   {
    "id": 1611,
    "name": "Artilleriekorps"
   },
   {
    "id": 1607,
    "name": "Jägerzug Edelweiß"
   },
   {
    "id": 1614,
    "name": "Reiterkorps"
   },
   {
    "id": 1617,
    "name": "Scheibenschützen"
   },
   {
    "id": 1620,
    "name": "Tambourkorps Musterstadt"
   },
   {
    "id": 1621,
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
  "date": "2026-12-09",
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
  "id": 266,
  "location": "",
  "lots": null,
  "occasion": "",
  "organizer": "",
  "own": true,
  "prizes": [
   {
    "award": "Orden",
    "id": 109,
    "name": "Kopf",
    "sort_order": 0
   },
   {
    "award": "",
    "id": 110,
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
    "id": 1612,
    "name": "Batterie Donnerhall"
   },
   {
    "id": 1599,
    "name": "Grenadierkorps"
   },
   {
    "id": 1600,
    "name": "Grenadierzug Eichenlaub"
   },
   {
    "id": 1604,
    "name": "Jägerzug Grünröcke"
   },
   {
    "id": 1615,
    "name": "Reiterzug Steigbügel"
   },
   {
    "id": 1609,
    "name": "Zug Fröhliche Runde"
   },
   {
    "id": 1618,
    "name": "Zug Ins Schwarze"
   },
   {
    "id": 1613,
    "name": "Batterie Pulverdampf"
   },
   {
    "id": 1601,
    "name": "Grenadierzug Treue Kameraden"
   },
   {
    "id": 1603,
    "name": "Jägerkorps"
   },
   {
    "id": 1605,
    "name": "Jägerzug Waldeslust"
   },
   {
    "id": 1616,
    "name": "Reiterzug Hufeisen"
   },
   {
    "id": 1610,
    "name": "Zug Gut Schuss"
   },
   {
    "id": 1619,
    "name": "Zug Zehner"
   },
   {
    "id": 1602,
    "name": "Grenadierzug Frohsinn"
   },
   {
    "id": 1606,
    "name": "Jägerzug Hörnerklang"
   },
   {
    "id": 1608,
    "name": "Schützenlust"
   },
   {
    "id": 1611,
    "name": "Artilleriekorps"
   },
   {
    "id": 1607,
    "name": "Jägerzug Edelweiß"
   },
   {
    "id": 1614,
    "name": "Reiterkorps"
   },
   {
    "id": 1617,
    "name": "Scheibenschützen"
   },
   {
    "id": 1620,
    "name": "Tambourkorps Musterstadt"
   },
   {
    "id": 1621,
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
    "id": 3,
    "item": "Medaille",
    "place_from": 1,
    "place_to": 3,
    "prize": null,
    "scoring": 291,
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
  "certificate_template": 6,
  "date": "2026-12-29",
  "description": "",
  "details": [
   {
    "label": "Startgeld",
    "value": "5 €"
   }
  ],
  "discipline": "Luftgewehr",
  "drop_out": true,
  "event": 2093,
  "event_info": {
   "date": "2026-12-29",
   "id": 2093,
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
  "id": 268,
  "location": "",
  "lots": 30,
  "occasion": "",
  "organizer": "",
  "own": true,
  "prizes": [],
  "programs": [
   {
    "competition": 268,
    "custom_target": {},
    "distance": 10,
    "has_results": false,
    "id": 137,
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
    "competition": 268,
    "counted_shots": 3,
    "custom_target": {},
    "decimals": 0,
    "field_size": 20,
    "has_results": false,
    "higher_better": true,
    "id": 291,
    "kind": "einzel",
    "max_per_shot": "10.000",
    "method": "ringe",
    "name": "Einzelwertung",
    "prize_places": 10,
    "program": 137,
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
    "competition": 268,
    "counted_shots": null,
    "custom_target": {},
    "decimals": 0,
    "field_size": null,
    "has_results": false,
    "higher_better": true,
    "id": 292,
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
    "source": 291,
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
    "id": 1612,
    "name": "Batterie Donnerhall"
   },
   {
    "id": 1599,
    "name": "Grenadierkorps"
   },
   {
    "id": 1600,
    "name": "Grenadierzug Eichenlaub"
   },
   {
    "id": 1604,
    "name": "Jägerzug Grünröcke"
   },
   {
    "id": 1615,
    "name": "Reiterzug Steigbügel"
   },
   {
    "id": 1609,
    "name": "Zug Fröhliche Runde"
   },
   {
    "id": 1618,
    "name": "Zug Ins Schwarze"
   },
   {
    "id": 1613,
    "name": "Batterie Pulverdampf"
   },
   {
    "id": 1601,
    "name": "Grenadierzug Treue Kameraden"
   },
   {
    "id": 1603,
    "name": "Jägerkorps"
   },
   {
    "id": 1605,
    "name": "Jägerzug Waldeslust"
   },
   {
    "id": 1616,
    "name": "Reiterzug Hufeisen"
   },
   {
    "id": 1610,
    "name": "Zug Gut Schuss"
   },
   {
    "id": 1619,
    "name": "Zug Zehner"
   },
   {
    "id": 1602,
    "name": "Grenadierzug Frohsinn"
   },
   {
    "id": 1606,
    "name": "Jägerzug Hörnerklang"
   },
   {
    "id": 1608,
    "name": "Schützenlust"
   },
   {
    "id": 1611,
    "name": "Artilleriekorps"
   },
   {
    "id": 1607,
    "name": "Jägerzug Edelweiß"
   },
   {
    "id": 1614,
    "name": "Reiterkorps"
   },
   {
    "id": 1617,
    "name": "Scheibenschützen"
   },
   {
    "id": 1620,
    "name": "Tambourkorps Musterstadt"
   },
   {
    "id": 1621,
    "name": "Jugendgruppe"
   }
  ],
  "web_slug": "fruehjahrsprobe-2026",
  "web_slug_auto": true,
  "website": "aus",
  "website_depth": "top3"
 }
]
