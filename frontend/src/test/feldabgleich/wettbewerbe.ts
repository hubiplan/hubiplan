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
 []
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
   "id": 525,
   "location": "Schießstand am Schützenhaus",
   "lots": null,
   "occasion": "",
   "organizer": "",
   "own": true,
   "series": 141,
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
   "id": 526,
   "location": "Schießstand am Schützenhaus",
   "lots": null,
   "occasion": "",
   "organizer": "",
   "own": true,
   "series": 141,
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
   "id": 527,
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
   "id": 528,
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
   "id": 529,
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
  }
 ]
]

export const mannschaften: (Team[])[] = [
 [
  {
   "id": 5,
   "members": [
    8107,
    8108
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
   "membership": 43196,
   "name": "Anke Annahmer",
   "unit": 4407,
   "unit_name": "Batterie Donnerhall"
  },
  {
   "birth_year": 1996,
   "membership": 43282,
   "name": "Carsten Annahmer",
   "unit": 4415,
   "unit_name": "Tambourkorps Musterstadt"
  },
  {
   "birth_year": 1964,
   "membership": 43151,
   "name": "Dennis Annahmer",
   "unit": 4401,
   "unit_name": "Jägerzug Hörnerklang"
  },
  {
   "birth_year": 2005,
   "membership": 43101,
   "name": "Emil Annahmer",
   "unit": 4395,
   "unit_name": "Grenadierzug Eichenlaub"
  },
  {
   "birth_year": 1997,
   "membership": 43186,
   "name": "Hannes Annahmer",
   "unit": 4405,
   "unit_name": "Zug Gut Schuss"
  },
  {
   "birth_year": 1995,
   "membership": 43105,
   "name": "Jakob Annahmer",
   "unit": 4396,
   "unit_name": "Grenadierzug Treue Kameraden"
  },
  {
   "birth_year": 1992,
   "membership": 43205,
   "name": "Kurt Annahmer",
   "unit": 4407,
   "unit_name": "Batterie Donnerhall"
  },
  {
   "birth_year": 1955,
   "membership": 43160,
   "name": "Nils Annahmer",
   "unit": 4401,
   "unit_name": "Jägerzug Hörnerklang"
  },
  {
   "birth_year": 1949,
   "membership": 43108,
   "name": "Theresa Annahmer",
   "unit": 4396,
   "unit_name": "Grenadierzug Treue Kameraden"
  },
  {
   "birth_year": 1969,
   "membership": 43134,
   "name": "Ulrich Annahmer",
   "unit": 4399,
   "unit_name": "Jägerzug Grünröcke"
  },
  {
   "birth_year": 1975,
   "membership": 43135,
   "name": "Ulrich Annahmer",
   "unit": 4400,
   "unit_name": "Jägerzug Waldeslust"
  },
  {
   "birth_year": 1968,
   "membership": 43211,
   "name": "Viktor Annahmer",
   "unit": 4408,
   "unit_name": "Batterie Pulverdampf"
  },
  {
   "birth_year": 1980,
   "membership": 43277,
   "name": "Viktor Annahmer",
   "unit": 4415,
   "unit_name": "Tambourkorps Musterstadt"
  },
  {
   "birth_year": 1950,
   "membership": 43292,
   "name": "Viktor Annahmer",
   "unit": 4415,
   "unit_name": "Tambourkorps Musterstadt"
  },
  {
   "birth_year": 1954,
   "membership": 43119,
   "name": "Walter Annahmer",
   "unit": 4397,
   "unit_name": "Grenadierzug Frohsinn"
  },
  {
   "birth_year": 2005,
   "membership": 43154,
   "name": "Bruno Ausdenk",
   "unit": 4401,
   "unit_name": "Jägerzug Hörnerklang"
  },
  {
   "birth_year": 1952,
   "membership": 43200,
   "name": "Carsten Ausdenk",
   "unit": 4407,
   "unit_name": "Batterie Donnerhall"
  },
  {
   "birth_year": 1986,
   "membership": 43138,
   "name": "Felix Ausdenk",
   "unit": 4400,
   "unit_name": "Jägerzug Waldeslust"
  },
  {
   "birth_year": 2000,
   "membership": 43110,
   "name": "Greta Ausdenk",
   "unit": 4396,
   "unit_name": "Grenadierzug Treue Kameraden"
  },
  {
   "birth_year": 1967,
   "membership": 43198,
   "name": "Luise Ausdenk",
   "unit": 4407,
   "unit_name": "Batterie Donnerhall"
  },
  {
   "birth_year": 1987,
   "membership": 43111,
   "name": "Albert Ausgedachtler",
   "unit": 4396,
   "unit_name": "Grenadierzug Treue Kameraden"
  },
  {
   "birth_year": 1950,
   "membership": 43240,
   "name": "Bruno Ausgedachtler",
   "unit": 4411,
   "unit_name": "Reiterzug Hufeisen"
  },
  {
   "birth_year": 1964,
   "membership": 43104,
   "name": "Carsten Ausgedachtler",
   "unit": 4396,
   "unit_name": "Grenadierzug Treue Kameraden"
  },
  {
   "birth_year": 1972,
   "membership": 43153,
   "name": "Carsten Ausgedachtler",
   "unit": 4401,
   "unit_name": "Jägerzug Hörnerklang"
  },
  {
   "birth_year": 1981,
   "membership": 43209,
   "name": "Dennis Ausgedachtler",
   "unit": 4408,
   "unit_name": "Batterie Pulverdampf"
  },
  {
   "birth_year": 1986,
   "membership": 43273,
   "name": "Hanna Ausgedachtler",
   "unit": 4415,
   "unit_name": "Tambourkorps Musterstadt"
  },
  {
   "birth_year": 1978,
   "membership": 43148,
   "name": "Hannes Ausgedachtler",
   "unit": 4401,
   "unit_name": "Jägerzug Hörnerklang"
  },
  {
   "birth_year": 1952,
   "membership": 43093,
   "name": "Ida Ausgedachtler",
   "unit": 4395,
   "unit_name": "Grenadierzug Eichenlaub"
  },
  {
   "birth_year": 1998,
   "membership": 43137,
   "name": "Klara Ausgedachtler",
   "unit": 4400,
   "unit_name": "Jägerzug Waldeslust"
  },
  {
   "birth_year": 1979,
   "membership": 43267,
   "name": "Kurt Ausgedachtler",
   "unit": 4415,
   "unit_name": "Tambourkorps Musterstadt"
  },
  {
   "birth_year": 1947,
   "membership": 43179,
   "name": "Paula Ausgedachtler",
   "unit": 4404,
   "unit_name": "Zug Fröhliche Runde"
  },
  {
   "birth_year": 1992,
   "membership": 43295,
   "name": "Sven Ausgedachtler",
   "unit": null,
   "unit_name": ""
  },
  {
   "birth_year": 2009,
   "membership": 43099,
   "name": "Walter Ausgedachtler",
   "unit": 4395,
   "unit_name": "Grenadierzug Eichenlaub"
  },
  {
   "birth_year": 1979,
   "membership": 43290,
   "name": "Bruno Beispielhoff",
   "unit": 4415,
   "unit_name": "Tambourkorps Musterstadt"
  },
  {
   "birth_year": 1956,
   "membership": 43229,
   "name": "Dennis Beispielhoff",
   "unit": 4411,
   "unit_name": "Reiterzug Hufeisen"
  },
  {
   "birth_year": 2002,
   "membership": 43176,
   "name": "Frieda Beispielhoff",
   "unit": 4404,
   "unit_name": "Zug Fröhliche Runde"
  },
  {
   "birth_year": 2008,
   "membership": 43162,
   "name": "Hannes Beispielhoff",
   "unit": 4402,
   "unit_name": "Jägerzug Edelweiß"
  },
  {
   "birth_year": 1992,
   "membership": 43252,
   "name": "Klara Beispielhoff",
   "unit": 4413,
   "unit_name": "Zug Ins Schwarze"
  },
  {
   "birth_year": 1966,
   "membership": 43281,
   "name": "Klara Beispielhoff",
   "unit": 4415,
   "unit_name": "Tambourkorps Musterstadt"
  },
  {
   "birth_year": 1959,
   "membership": 43124,
   "name": "Ludwig Beispielhoff",
   "unit": 4399,
   "unit_name": "Jägerzug Grünröcke"
  },
  {
   "birth_year": 2002,
   "membership": 43113,
   "name": "Nora Beispielhoff",
   "unit": 4396,
   "unit_name": "Grenadierzug Treue Kameraden"
  },
  {
   "birth_year": 1986,
   "membership": 43194,
   "name": "Oskar Beispielhoff",
   "unit": 4405,
   "unit_name": "Zug Gut Schuss"
  },
  {
   "birth_year": 1983,
   "membership": 43127,
   "name": "Paul Beispielhoff",
   "unit": 4399,
   "unit_name": "Jägerzug Grünröcke"
  },
  {
   "birth_year": 1991,
   "membership": 43299,
   "name": "Robert Beispielhoff",
   "unit": null,
   "unit_name": ""
  },
  {
   "birth_year": 1954,
   "membership": 43293,
   "name": "Sven Beispielhoff",
   "unit": 4415,
   "unit_name": "Tambourkorps Musterstadt"
  },
  {
   "birth_year": 1986,
   "membership": 43181,
   "name": "Yannick Beispielhoff",
   "unit": 4404,
   "unit_name": "Zug Fröhliche Runde"
  },
  {
   "birth_year": 1989,
   "membership": 43309,
   "name": "Anke Entwurfner",
   "unit": null,
   "unit_name": ""
  },
  {
   "birth_year": 1989,
   "membership": 43274,
   "name": "Carsten Entwurfner",
   "unit": 4415,
   "unit_name": "Tambourkorps Musterstadt"
  },
  {
   "birth_year": 1953,
   "membership": 43152,
   "name": "Jakob Entwurfner",
   "unit": 4401,
   "unit_name": "Jägerzug Hörnerklang"
  },
  {
   "birth_year": 1970,
   "membership": 43204,
   "name": "Nils Entwurfner",
   "unit": 4407,
   "unit_name": "Batterie Donnerhall"
  },
  {
   "birth_year": 1998,
   "membership": 43096,
   "name": "Oskar Entwurfner",
   "unit": 4395,
   "unit_name": "Grenadierzug Eichenlaub"
  },
  {
   "birth_year": 1988,
   "membership": 43224,
   "name": "Paul Entwurfner",
   "unit": 4410,
   "unit_name": "Reiterzug Steigbügel"
  },
  {
   "birth_year": 1971,
   "membership": 43172,
   "name": "Rita Entwurfner",
   "unit": 4402,
   "unit_name": "Jägerzug Edelweiß"
  },
  {
   "birth_year": 1957,
   "membership": 43136,
   "name": "Ulrich Entwurfner",
   "unit": 4400,
   "unit_name": "Jägerzug Waldeslust"
  },
  {
   "birth_year": 1944,
   "membership": 43237,
   "name": "Gregor Erdachtberg",
   "unit": 4411,
   "unit_name": "Reiterzug Hufeisen"
  },
  {
   "birth_year": 1945,
   "membership": 43203,
   "name": "Hannes Erdachtberg",
   "unit": 4407,
   "unit_name": "Batterie Donnerhall"
  },
  {
   "birth_year": 1948,
   "membership": 43207,
   "name": "Hannes Erdachtberg",
   "unit": 4407,
   "unit_name": "Batterie Donnerhall"
  },
  {
   "birth_year": 1984,
   "membership": 43121,
   "name": "Mia Erdachtberg",
   "unit": 4399,
   "unit_name": "Jägerzug Grünröcke"
  },
  {
   "birth_year": 1962,
   "membership": 43178,
   "name": "Felix Exemplarius",
   "unit": 4404,
   "unit_name": "Zug Fröhliche Runde"
  },
  {
   "birth_year": 1974,
   "membership": 43157,
   "name": "Hanna Exemplarius",
   "unit": 4401,
   "unit_name": "Jägerzug Hörnerklang"
  },
  {
   "birth_year": 1984,
   "membership": 43254,
   "name": "Hanna Exemplarius",
   "unit": 4414,
   "unit_name": "Zug Zehner"
  },
  {
   "birth_year": 1998,
   "membership": 43106,
   "name": "Hannes Exemplarius",
   "unit": 4396,
   "unit_name": "Grenadierzug Treue Kameraden"
  },
  {
   "birth_year": 1995,
   "membership": 43298,
   "name": "Jakob Exemplarius",
   "unit": null,
   "unit_name": ""
  },
  {
   "birth_year": 1968,
   "membership": 43230,
   "name": "Malte Exemplarius",
   "unit": 4411,
   "unit_name": "Reiterzug Hufeisen"
  },
  {
   "birth_year": 1945,
   "membership": 43115,
   "name": "Nils Exemplarius",
   "unit": 4397,
   "unit_name": "Grenadierzug Frohsinn"
  },
  {
   "birth_year": 1997,
   "membership": 43125,
   "name": "Robert Exemplarius",
   "unit": 4399,
   "unit_name": "Jägerzug Grünröcke"
  },
  {
   "birth_year": 1965,
   "membership": 43130,
   "name": "Sven Exemplarius",
   "unit": 4399,
   "unit_name": "Jägerzug Grünröcke"
  },
  {
   "birth_year": 1974,
   "membership": 43223,
   "name": "Sven Exemplarius",
   "unit": 4410,
   "unit_name": "Reiterzug Steigbügel"
  },
  {
   "birth_year": 1968,
   "membership": 43236,
   "name": "Bruno Fiktiwski",
   "unit": 4411,
   "unit_name": "Reiterzug Hufeisen"
  },
  {
   "birth_year": 1999,
   "membership": 43146,
   "name": "Carsten Fiktiwski",
   "unit": 4400,
   "unit_name": "Jägerzug Waldeslust"
  },
  {
   "birth_year": 1999,
   "membership": 43166,
   "name": "Dana Fiktiwski",
   "unit": 4402,
   "unit_name": "Jägerzug Edelweiß"
  },
  {
   "birth_year": 2001,
   "membership": 43216,
   "name": "Felix Fiktiwski",
   "unit": 4408,
   "unit_name": "Batterie Pulverdampf"
  },
  {
   "birth_year": 1977,
   "membership": 43265,
   "name": "Ingo Fiktiwski",
   "unit": 4414,
   "unit_name": "Zug Zehner"
  },
  {
   "birth_year": 1948,
   "membership": 43208,
   "name": "Jakob Fiktiwski",
   "unit": 4408,
   "unit_name": "Batterie Pulverdampf"
  },
  {
   "birth_year": 1977,
   "membership": 43294,
   "name": "Jakob Fiktiwski",
   "unit": 4415,
   "unit_name": "Tambourkorps Musterstadt"
  },
  {
   "birth_year": 1962,
   "membership": 43114,
   "name": "Mia Fiktiwski",
   "unit": 4397,
   "unit_name": "Grenadierzug Frohsinn"
  },
  {
   "birth_year": 1953,
   "membership": 43220,
   "name": "Paul Fiktiwski",
   "unit": 4410,
   "unit_name": "Reiterzug Steigbügel"
  },
  {
   "birth_year": 1951,
   "membership": 43288,
   "name": "Rita Fiktiwski",
   "unit": 4415,
   "unit_name": "Tambourkorps Musterstadt"
  },
  {
   "birth_year": 1977,
   "membership": 43214,
   "name": "Robert Fiktiwski",
   "unit": 4408,
   "unit_name": "Batterie Pulverdampf"
  },
  {
   "birth_year": 1983,
   "membership": 43156,
   "name": "Viktor Fiktiwski",
   "unit": 4401,
   "unit_name": "Jägerzug Hörnerklang"
  },
  {
   "birth_year": 1979,
   "membership": 43311,
   "name": "Karl Kassenprüfer",
   "unit": 4395,
   "unit_name": "Grenadierzug Eichenlaub"
  },
  {
   "birth_year": 1975,
   "membership": 43174,
   "name": "Albert Modellhaus",
   "unit": 4404,
   "unit_name": "Zug Fröhliche Runde"
  },
  {
   "birth_year": 1972,
   "membership": 43260,
   "name": "Carsten Modellhaus",
   "unit": 4414,
   "unit_name": "Zug Zehner"
  },
  {
   "birth_year": 1992,
   "membership": 43175,
   "name": "Gregor Modellhaus",
   "unit": 4404,
   "unit_name": "Zug Fröhliche Runde"
  },
  {
   "birth_year": 1962,
   "membership": 43280,
   "name": "Gregor Modellhaus",
   "unit": 4415,
   "unit_name": "Tambourkorps Musterstadt"
  },
  {
   "birth_year": 1989,
   "membership": 43184,
   "name": "Ingo Modellhaus",
   "unit": 4405,
   "unit_name": "Zug Gut Schuss"
  },
  {
   "birth_year": 1972,
   "membership": 43123,
   "name": "Nils Modellhaus",
   "unit": 4399,
   "unit_name": "Jägerzug Grünröcke"
  },
  {
   "birth_year": 1993,
   "membership": 43284,
   "name": "Oskar Modellhaus",
   "unit": 4415,
   "unit_name": "Tambourkorps Musterstadt"
  },
  {
   "birth_year": 1971,
   "membership": 43307,
   "name": "Robert Modellhaus",
   "unit": null,
   "unit_name": ""
  },
  {
   "birth_year": 1960,
   "membership": 43275,
   "name": "Viktor Modellhaus",
   "unit": 4415,
   "unit_name": "Tambourkorps Musterstadt"
  },
  {
   "birth_year": 1984,
   "membership": 43117,
   "name": "Britta Musterfeld",
   "unit": 4397,
   "unit_name": "Grenadierzug Frohsinn"
  },
  {
   "birth_year": 1986,
   "membership": 43188,
   "name": "Britta Musterfeld",
   "unit": 4405,
   "unit_name": "Zug Gut Schuss"
  },
  {
   "birth_year": 1981,
   "membership": 43189,
   "name": "Carsten Musterfeld",
   "unit": 4405,
   "unit_name": "Zug Gut Schuss"
  },
  {
   "birth_year": 1960,
   "membership": 43192,
   "name": "Felix Musterfeld",
   "unit": 4405,
   "unit_name": "Zug Gut Schuss"
  },
  {
   "birth_year": 1948,
   "membership": 43249,
   "name": "Frieda Musterfeld",
   "unit": 4413,
   "unit_name": "Zug Ins Schwarze"
  },
  {
   "birth_year": 1958,
   "membership": 43180,
   "name": "Greta Musterfeld",
   "unit": 4404,
   "unit_name": "Zug Fröhliche Runde"
  },
  {
   "birth_year": 1947,
   "membership": 43143,
   "name": "Mia Musterfeld",
   "unit": 4400,
   "unit_name": "Jägerzug Waldeslust"
  },
  {
   "birth_year": 1951,
   "membership": 43222,
   "name": "Anke Musterkötter",
   "unit": 4410,
   "unit_name": "Reiterzug Steigbügel"
  },
  {
   "birth_year": 1964,
   "membership": 43248,
   "name": "Britta Musterkötter",
   "unit": 4413,
   "unit_name": "Zug Ins Schwarze"
  },
  {
   "birth_year": 2006,
   "membership": 43253,
   "name": "Carsten Musterkötter",
   "unit": 4414,
   "unit_name": "Zug Zehner"
  },
  {
   "birth_year": 1947,
   "membership": 43259,
   "name": "Dana Musterkötter",
   "unit": 4414,
   "unit_name": "Zug Zehner"
  },
  {
   "birth_year": 1999,
   "membership": 43235,
   "name": "Eva Musterkötter",
   "unit": 4411,
   "unit_name": "Reiterzug Hufeisen"
  },
  {
   "birth_year": 1954,
   "membership": 43195,
   "name": "Ida Musterkötter",
   "unit": 4407,
   "unit_name": "Batterie Donnerhall"
  },
  {
   "birth_year": 1996,
   "membership": 43155,
   "name": "Julia Musterkötter",
   "unit": 4401,
   "unit_name": "Jägerzug Hörnerklang"
  },
  {
   "birth_year": 1998,
   "membership": 43308,
   "name": "Kurt Musterkötter",
   "unit": null,
   "unit_name": ""
  },
  {
   "birth_year": 1994,
   "membership": 43142,
   "name": "Malte Musterkötter",
   "unit": 4400,
   "unit_name": "Jägerzug Waldeslust"
  },
  {
   "birth_year": 1977,
   "membership": 43197,
   "name": "Malte Musterkötter",
   "unit": 4407,
   "unit_name": "Batterie Donnerhall"
  },
  {
   "birth_year": 1966,
   "membership": 43112,
   "name": "Nils Musterkötter",
   "unit": 4396,
   "unit_name": "Grenadierzug Treue Kameraden"
  },
  {
   "birth_year": 1955,
   "membership": 43225,
   "name": "Nils Musterkötter",
   "unit": 4410,
   "unit_name": "Reiterzug Steigbügel"
  },
  {
   "birth_year": 1984,
   "membership": 43161,
   "name": "Nora Musterkötter",
   "unit": 4401,
   "unit_name": "Jägerzug Hörnerklang"
  },
  {
   "birth_year": 1951,
   "membership": 43238,
   "name": "Paul Musterkötter",
   "unit": 4411,
   "unit_name": "Reiterzug Hufeisen"
  },
  {
   "birth_year": 1988,
   "membership": 43217,
   "name": "Rita Musterkötter",
   "unit": 4408,
   "unit_name": "Batterie Pulverdampf"
  },
  {
   "birth_year": 1956,
   "membership": 43132,
   "name": "Sven Musterkötter",
   "unit": 4399,
   "unit_name": "Jägerzug Grünröcke"
  },
  {
   "birth_year": 1954,
   "membership": 43128,
   "name": "Theresa Musterkötter",
   "unit": 4399,
   "unit_name": "Jägerzug Grünröcke"
  },
  {
   "birth_year": 1996,
   "membership": 43303,
   "name": "Anke Platzhalter-Berg",
   "unit": null,
   "unit_name": ""
  },
  {
   "birth_year": 1977,
   "membership": 43218,
   "name": "Emil Platzhalter-Berg",
   "unit": 4408,
   "unit_name": "Batterie Pulverdampf"
  },
  {
   "birth_year": 1972,
   "membership": 43141,
   "name": "Gregor Platzhalter-Berg",
   "unit": 4400,
   "unit_name": "Jägerzug Waldeslust"
  },
  {
   "birth_year": 1956,
   "membership": 43206,
   "name": "Gregor Platzhalter-Berg",
   "unit": 4407,
   "unit_name": "Batterie Donnerhall"
  },
  {
   "birth_year": 1991,
   "membership": 43262,
   "name": "Klara Platzhalter-Berg",
   "unit": 4414,
   "unit_name": "Zug Zehner"
  },
  {
   "birth_year": 1958,
   "membership": 43163,
   "name": "Malte Platzhalter-Berg",
   "unit": 4402,
   "unit_name": "Jägerzug Edelweiß"
  },
  {
   "birth_year": 2003,
   "membership": 43306,
   "name": "Malte Platzhalter-Berg",
   "unit": null,
   "unit_name": ""
  },
  {
   "birth_year": 1963,
   "membership": 43268,
   "name": "Viktor Platzhalter-Berg",
   "unit": 4415,
   "unit_name": "Tambourkorps Musterstadt"
  },
  {
   "birth_year": 1988,
   "membership": 43091,
   "name": "Walter Platzhalter-Berg",
   "unit": 4395,
   "unit_name": "Grenadierzug Eichenlaub"
  },
  {
   "birth_year": 1999,
   "membership": 43107,
   "name": "Albert Probandt",
   "unit": 4396,
   "unit_name": "Grenadierzug Treue Kameraden"
  },
  {
   "birth_year": 1960,
   "membership": 43199,
   "name": "Britta Probandt",
   "unit": 4407,
   "unit_name": "Batterie Donnerhall"
  },
  {
   "birth_year": 1978,
   "membership": 43095,
   "name": "Eva Probandt",
   "unit": 4395,
   "unit_name": "Grenadierzug Eichenlaub"
  },
  {
   "birth_year": 2001,
   "membership": 43302,
   "name": "Hannes Probandt",
   "unit": null,
   "unit_name": ""
  },
  {
   "birth_year": 1988,
   "membership": 43185,
   "name": "Ida Probandt",
   "unit": 4405,
   "unit_name": "Zug Gut Schuss"
  },
  {
   "birth_year": 1965,
   "membership": 43169,
   "name": "Ingo Probandt",
   "unit": 4402,
   "unit_name": "Jägerzug Edelweiß"
  },
  {
   "birth_year": 1949,
   "membership": 43291,
   "name": "Ingo Probandt",
   "unit": 4415,
   "unit_name": "Tambourkorps Musterstadt"
  },
  {
   "birth_year": 2001,
   "membership": 43149,
   "name": "Klara Probandt",
   "unit": 4401,
   "unit_name": "Jägerzug Hörnerklang"
  },
  {
   "birth_year": 1979,
   "membership": 43191,
   "name": "Klara Probandt",
   "unit": 4405,
   "unit_name": "Zug Gut Schuss"
  },
  {
   "birth_year": 1968,
   "membership": 43182,
   "name": "Nils Probandt",
   "unit": 4404,
   "unit_name": "Zug Fröhliche Runde"
  },
  {
   "birth_year": 1992,
   "membership": 43131,
   "name": "Timo Probandt",
   "unit": 4399,
   "unit_name": "Jägerzug Grünröcke"
  },
  {
   "birth_year": 1961,
   "membership": 43170,
   "name": "Ulrich Probandt",
   "unit": 4402,
   "unit_name": "Jägerzug Edelweiß"
  },
  {
   "birth_year": 1957,
   "membership": 43301,
   "name": "Dennis Probst-Erfunden",
   "unit": null,
   "unit_name": ""
  },
  {
   "birth_year": 1971,
   "membership": 43289,
   "name": "Julia Probst-Erfunden",
   "unit": 4415,
   "unit_name": "Tambourkorps Musterstadt"
  },
  {
   "birth_year": 1992,
   "membership": 43243,
   "name": "Malte Probst-Erfunden",
   "unit": 4413,
   "unit_name": "Zug Ins Schwarze"
  },
  {
   "birth_year": 1964,
   "membership": 43122,
   "name": "Nils Probst-Erfunden",
   "unit": 4399,
   "unit_name": "Jägerzug Grünröcke"
  },
  {
   "birth_year": 2001,
   "membership": 43213,
   "name": "Nils Probst-Erfunden",
   "unit": 4408,
   "unit_name": "Batterie Pulverdampf"
  },
  {
   "birth_year": 1948,
   "membership": 43120,
   "name": "Timo Probst-Erfunden",
   "unit": 4397,
   "unit_name": "Grenadierzug Frohsinn"
  },
  {
   "birth_year": 1967,
   "membership": 43100,
   "name": "Viktor Probst-Erfunden",
   "unit": 4395,
   "unit_name": "Grenadierzug Eichenlaub"
  },
  {
   "birth_year": 1971,
   "membership": 43097,
   "name": "Albert Pseudonymer",
   "unit": 4395,
   "unit_name": "Grenadierzug Eichenlaub"
  },
  {
   "birth_year": 2006,
   "membership": 43304,
   "name": "Albert Pseudonymer",
   "unit": null,
   "unit_name": ""
  },
  {
   "birth_year": 1985,
   "membership": 43126,
   "name": "Dennis Pseudonymer",
   "unit": 4399,
   "unit_name": "Jägerzug Grünröcke"
  },
  {
   "birth_year": 1953,
   "membership": 43102,
   "name": "Jakob Pseudonymer",
   "unit": 4396,
   "unit_name": "Grenadierzug Treue Kameraden"
  },
  {
   "birth_year": 1979,
   "membership": 43103,
   "name": "Jakob Pseudonymer",
   "unit": 4396,
   "unit_name": "Grenadierzug Treue Kameraden"
  },
  {
   "birth_year": 1962,
   "membership": 43239,
   "name": "Kurt Pseudonymer",
   "unit": 4411,
   "unit_name": "Reiterzug Hufeisen"
  },
  {
   "birth_year": 1994,
   "membership": 43256,
   "name": "Rita Pseudonymer",
   "unit": 4414,
   "unit_name": "Zug Zehner"
  },
  {
   "birth_year": 1992,
   "membership": 43109,
   "name": "Viktor Pseudonymer",
   "unit": 4396,
   "unit_name": "Grenadierzug Treue Kameraden"
  },
  {
   "birth_year": 1987,
   "membership": 43242,
   "name": "Yannick Pseudonymer",
   "unit": 4413,
   "unit_name": "Zug Ins Schwarze"
  },
  {
   "birth_year": 1954,
   "membership": 43233,
   "name": "Albert Schablonenkamp",
   "unit": 4411,
   "unit_name": "Reiterzug Hufeisen"
  },
  {
   "birth_year": 1991,
   "membership": 43226,
   "name": "Carsten Schablonenkamp",
   "unit": 4410,
   "unit_name": "Reiterzug Steigbügel"
  },
  {
   "birth_year": 1974,
   "membership": 43241,
   "name": "Frieda Schablonenkamp",
   "unit": 4413,
   "unit_name": "Zug Ins Schwarze"
  },
  {
   "birth_year": 1947,
   "membership": 43287,
   "name": "Frieda Schablonenkamp",
   "unit": 4415,
   "unit_name": "Tambourkorps Musterstadt"
  },
  {
   "birth_year": 1963,
   "membership": 43246,
   "name": "Gregor Schablonenkamp",
   "unit": 4413,
   "unit_name": "Zug Ins Schwarze"
  },
  {
   "birth_year": 2007,
   "membership": 43190,
   "name": "Ingo Schablonenkamp",
   "unit": 4405,
   "unit_name": "Zug Gut Schuss"
  },
  {
   "birth_year": 1977,
   "membership": 43094,
   "name": "Jakob Schablonenkamp",
   "unit": 4395,
   "unit_name": "Grenadierzug Eichenlaub"
  },
  {
   "birth_year": 1997,
   "membership": 43283,
   "name": "Jakob Schablonenkamp",
   "unit": 4415,
   "unit_name": "Tambourkorps Musterstadt"
  },
  {
   "birth_year": 1964,
   "membership": 43177,
   "name": "Ludwig Schablonenkamp",
   "unit": 4404,
   "unit_name": "Zug Fröhliche Runde"
  },
  {
   "birth_year": 1985,
   "membership": 43201,
   "name": "Ludwig Schablonenkamp",
   "unit": 4407,
   "unit_name": "Batterie Donnerhall"
  },
  {
   "birth_year": 2010,
   "membership": 43187,
   "name": "Malte Schablonenkamp",
   "unit": 4405,
   "unit_name": "Zug Gut Schuss"
  },
  {
   "birth_year": 1993,
   "membership": 43279,
   "name": "Malte Schablonenkamp",
   "unit": 4415,
   "unit_name": "Tambourkorps Musterstadt"
  },
  {
   "birth_year": 1984,
   "membership": 43139,
   "name": "Mia Schablonenkamp",
   "unit": 4400,
   "unit_name": "Jägerzug Waldeslust"
  },
  {
   "birth_year": 1946,
   "membership": 43215,
   "name": "Nora Schablonenkamp",
   "unit": 4408,
   "unit_name": "Batterie Pulverdampf"
  },
  {
   "birth_year": 1979,
   "membership": 43300,
   "name": "Oskar Schablonenkamp",
   "unit": null,
   "unit_name": ""
  },
  {
   "birth_year": 1958,
   "membership": 43145,
   "name": "Theresa Schablonenkamp",
   "unit": 4400,
   "unit_name": "Jägerzug Waldeslust"
  },
  {
   "birth_year": 1983,
   "membership": 43312,
   "name": "Sonja Schreiber",
   "unit": 4395,
   "unit_name": "Grenadierzug Eichenlaub"
  },
  {
   "birth_year": 1964,
   "membership": 43285,
   "name": "Albert Simulanski",
   "unit": 4415,
   "unit_name": "Tambourkorps Musterstadt"
  },
  {
   "birth_year": 1972,
   "membership": 43244,
   "name": "Anke Simulanski",
   "unit": 4413,
   "unit_name": "Zug Ins Schwarze"
  },
  {
   "birth_year": 1990,
   "membership": 43171,
   "name": "Bruno Simulanski",
   "unit": 4402,
   "unit_name": "Jägerzug Edelweiß"
  },
  {
   "birth_year": 1984,
   "membership": 43210,
   "name": "Carsten Simulanski",
   "unit": 4408,
   "unit_name": "Batterie Pulverdampf"
  },
  {
   "birth_year": 2000,
   "membership": 43164,
   "name": "Emil Simulanski",
   "unit": 4402,
   "unit_name": "Jägerzug Edelweiß"
  },
  {
   "birth_year": 1992,
   "membership": 43261,
   "name": "Emil Simulanski",
   "unit": 4414,
   "unit_name": "Zug Zehner"
  },
  {
   "birth_year": 2001,
   "membership": 43297,
   "name": "Emil Simulanski",
   "unit": null,
   "unit_name": ""
  },
  {
   "birth_year": 1974,
   "membership": 43158,
   "name": "Felix Simulanski",
   "unit": 4401,
   "unit_name": "Jägerzug Hörnerklang"
  },
  {
   "birth_year": 1997,
   "membership": 43092,
   "name": "Hanna Simulanski",
   "unit": 4395,
   "unit_name": "Grenadierzug Eichenlaub"
  },
  {
   "birth_year": 2000,
   "membership": 43221,
   "name": "Hannes Simulanski",
   "unit": 4410,
   "unit_name": "Reiterzug Steigbügel"
  },
  {
   "birth_year": 1998,
   "membership": 43251,
   "name": "Hannes Simulanski",
   "unit": 4413,
   "unit_name": "Zug Ins Schwarze"
  },
  {
   "birth_year": 1946,
   "membership": 43183,
   "name": "Klara Simulanski",
   "unit": 4405,
   "unit_name": "Zug Gut Schuss"
  },
  {
   "birth_year": 1974,
   "membership": 43150,
   "name": "Ludwig Simulanski",
   "unit": 4401,
   "unit_name": "Jägerzug Hörnerklang"
  },
  {
   "birth_year": 1956,
   "membership": 43234,
   "name": "Sven Simulanski",
   "unit": 4411,
   "unit_name": "Reiterzug Hufeisen"
  },
  {
   "birth_year": 1982,
   "membership": 43116,
   "name": "Viktor Simulanski",
   "unit": 4397,
   "unit_name": "Grenadierzug Frohsinn"
  },
  {
   "birth_year": 2003,
   "membership": 43159,
   "name": "Bruno Skizzenbach",
   "unit": 4401,
   "unit_name": "Jägerzug Hörnerklang"
  },
  {
   "birth_year": 2005,
   "membership": 43118,
   "name": "Felix Skizzenbach",
   "unit": 4397,
   "unit_name": "Grenadierzug Frohsinn"
  },
  {
   "birth_year": 1953,
   "membership": 43167,
   "name": "Gregor Skizzenbach",
   "unit": 4402,
   "unit_name": "Jägerzug Edelweiß"
  },
  {
   "birth_year": 1945,
   "membership": 43219,
   "name": "Julia Skizzenbach",
   "unit": 4408,
   "unit_name": "Batterie Pulverdampf"
  },
  {
   "birth_year": 1989,
   "membership": 43133,
   "name": "Ludwig Skizzenbach",
   "unit": 4399,
   "unit_name": "Jägerzug Grünröcke"
  },
  {
   "birth_year": 1972,
   "membership": 43305,
   "name": "Timo Skizzenbach",
   "unit": null,
   "unit_name": ""
  },
  {
   "birth_year": 1972,
   "membership": 43258,
   "name": "Gregor Testermann",
   "unit": 4414,
   "unit_name": "Zug Zehner"
  },
  {
   "birth_year": 1995,
   "membership": 43212,
   "name": "Hannes Testermann",
   "unit": 4408,
   "unit_name": "Batterie Pulverdampf"
  },
  {
   "birth_year": 1986,
   "membership": 43272,
   "name": "Klara Testermann",
   "unit": 4415,
   "unit_name": "Tambourkorps Musterstadt"
  },
  {
   "birth_year": 1981,
   "membership": 43173,
   "name": "Nils Testermann",
   "unit": 4402,
   "unit_name": "Jägerzug Edelweiß"
  },
  {
   "birth_year": 2004,
   "membership": 43271,
   "name": "Nora Testermann",
   "unit": 4415,
   "unit_name": "Tambourkorps Musterstadt"
  },
  {
   "birth_year": 1969,
   "membership": 43147,
   "name": "Oskar Testermann",
   "unit": 4400,
   "unit_name": "Jägerzug Waldeslust"
  },
  {
   "birth_year": 1971,
   "membership": 43227,
   "name": "Paula Testermann",
   "unit": 4411,
   "unit_name": "Reiterzug Hufeisen"
  },
  {
   "birth_year": 1968,
   "membership": 43193,
   "name": "Svenja Testermann",
   "unit": 4405,
   "unit_name": "Zug Gut Schuss"
  },
  {
   "birth_year": 1978,
   "membership": 43255,
   "name": "Walter Testermann",
   "unit": 4414,
   "unit_name": "Zug Zehner"
  },
  {
   "birth_year": 1984,
   "membership": 43247,
   "name": "Dennis Vorlagenberg",
   "unit": 4413,
   "unit_name": "Zug Ins Schwarze"
  },
  {
   "birth_year": 1945,
   "membership": 43231,
   "name": "Ida Vorlagenberg",
   "unit": 4411,
   "unit_name": "Reiterzug Hufeisen"
  },
  {
   "birth_year": 1968,
   "membership": 43168,
   "name": "Klara Vorlagenberg",
   "unit": 4402,
   "unit_name": "Jägerzug Edelweiß"
  },
  {
   "birth_year": 1960,
   "membership": 43296,
   "name": "Ludwig Vorlagenberg",
   "unit": null,
   "unit_name": ""
  },
  {
   "birth_year": 2005,
   "membership": 43165,
   "name": "Luise Vorlagenberg",
   "unit": 4402,
   "unit_name": "Jägerzug Edelweiß"
  },
  {
   "birth_year": 1962,
   "membership": 43129,
   "name": "Oskar Vorlagenberg",
   "unit": 4399,
   "unit_name": "Jägerzug Grünröcke"
  },
  {
   "birth_year": 1953,
   "membership": 43250,
   "name": "Oskar Vorlagenberg",
   "unit": 4413,
   "unit_name": "Zug Ins Schwarze"
  },
  {
   "birth_year": 1985,
   "membership": 43257,
   "name": "Sven Vorlagenberg",
   "unit": 4414,
   "unit_name": "Zug Zehner"
  },
  {
   "birth_year": 2004,
   "membership": 43245,
   "name": "Ulrich Vorlagenberg",
   "unit": 4413,
   "unit_name": "Zug Ins Schwarze"
  },
  {
   "birth_year": 1978,
   "membership": 43310,
   "name": "Vera Vorstand",
   "unit": 4395,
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
       "s8057",
       "s8066"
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
      "key": "s8065",
      "name": "Paul Entwurfner",
      "out_of_competition": false,
      "place": 1,
      "prize": true,
      "shootoff": {},
      "starter": 8065,
      "tie": false,
      "unit": 4409,
      "unit_name": "Reiterkorps",
      "value": "98.000",
      "value_text": "98"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s8066",
      "name": "Eva Musterkötter",
      "out_of_competition": false,
      "place": 2,
      "prize": true,
      "shootoff": {},
      "starter": 8066,
      "tie": true,
      "unit": 4409,
      "unit_name": "Reiterkorps",
      "value": "95.000",
      "value_text": "95"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s8057",
      "name": "Klara Probandt",
      "out_of_competition": false,
      "place": 2,
      "prize": true,
      "shootoff": {},
      "starter": 8057,
      "tie": true,
      "unit": 4403,
      "unit_name": "Schützenlust",
      "value": "95.000",
      "value_text": "95"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s8075",
      "name": "Rita Fiktiwski",
      "out_of_competition": false,
      "place": 4,
      "prize": false,
      "shootoff": {},
      "starter": 8075,
      "tie": false,
      "unit": 4415,
      "unit_name": "Tambourkorps Musterstadt",
      "value": "91.000",
      "value_text": "91"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s8049",
      "name": "Viktor Probst-Erfunden",
      "out_of_competition": false,
      "place": 5,
      "prize": false,
      "shootoff": {},
      "starter": 8049,
      "tie": false,
      "unit": 4394,
      "unit_name": "Grenadierkorps",
      "value": "89.000",
      "value_text": "89"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s8071",
      "name": "Felix Platzhalter-Berg",
      "out_of_competition": false,
      "place": 6,
      "prize": false,
      "shootoff": {},
      "starter": 8071,
      "tie": false,
      "unit": 4412,
      "unit_name": "Scheibenschützen",
      "value": "88.000",
      "value_text": "88"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s8051",
      "name": "Hanna Simulanski",
      "out_of_competition": false,
      "place": 7,
      "prize": false,
      "shootoff": {},
      "starter": 8051,
      "tie": true,
      "unit": 4394,
      "unit_name": "Grenadierkorps",
      "value": "87.000",
      "value_text": "87"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s8053",
      "name": "Ludwig Simulanski",
      "out_of_competition": false,
      "place": 7,
      "prize": false,
      "shootoff": {},
      "starter": 8053,
      "tie": true,
      "unit": 4398,
      "unit_name": "Jägerkorps",
      "value": "87.000",
      "value_text": "87"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s8060",
      "name": "Paula Ausgedachtler",
      "out_of_competition": false,
      "place": 9,
      "prize": false,
      "shootoff": {},
      "starter": 8060,
      "tie": false,
      "unit": 4403,
      "unit_name": "Schützenlust",
      "value": "85.000",
      "value_text": "85"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s8074",
      "name": "Julia Probst-Erfunden",
      "out_of_competition": false,
      "place": 10,
      "prize": false,
      "shootoff": {},
      "starter": 8074,
      "tie": false,
      "unit": 4415,
      "unit_name": "Tambourkorps Musterstadt",
      "value": "84.000",
      "value_text": "84"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s8063",
      "name": "Luise Ausdenk",
      "out_of_competition": false,
      "place": 11,
      "prize": false,
      "shootoff": {},
      "starter": 8063,
      "tie": false,
      "unit": 4406,
      "unit_name": "Artilleriekorps",
      "value": "83.000",
      "value_text": "83"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s8070",
      "name": "Anke Simulanski",
      "out_of_competition": false,
      "place": 12,
      "prize": false,
      "shootoff": {},
      "starter": 8070,
      "tie": true,
      "unit": 4412,
      "unit_name": "Scheibenschützen",
      "value": "82.000",
      "value_text": "82"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s8069",
      "name": "Britta Musterkötter",
      "out_of_competition": false,
      "place": 12,
      "prize": false,
      "shootoff": {},
      "starter": 8069,
      "tie": true,
      "unit": 4412,
      "unit_name": "Scheibenschützen",
      "value": "82.000",
      "value_text": "82"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s8059",
      "name": "Ida Probandt",
      "out_of_competition": false,
      "place": 12,
      "prize": false,
      "shootoff": {},
      "starter": 8059,
      "tie": true,
      "unit": 4403,
      "unit_name": "Schützenlust",
      "value": "82.000",
      "value_text": "82"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s8073",
      "name": "Klara Beispielhoff",
      "out_of_competition": false,
      "place": 15,
      "prize": false,
      "shootoff": {},
      "starter": 8073,
      "tie": false,
      "unit": 4415,
      "unit_name": "Tambourkorps Musterstadt",
      "value": "81.000",
      "value_text": "81"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s8076",
      "name": "Gregor Modellhaus",
      "out_of_competition": false,
      "place": 16,
      "prize": false,
      "shootoff": {},
      "starter": 8076,
      "tie": false,
      "unit": 4415,
      "unit_name": "Tambourkorps Musterstadt",
      "value": "80.000",
      "value_text": "80"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s8054",
      "name": "Gregor Platzhalter-Berg",
      "out_of_competition": false,
      "place": 17,
      "prize": false,
      "shootoff": {},
      "starter": 8054,
      "tie": false,
      "unit": 4398,
      "unit_name": "Jägerkorps",
      "value": "79.000",
      "value_text": "79"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s8055",
      "name": "Gregor Skizzenbach",
      "out_of_competition": false,
      "place": 18,
      "prize": false,
      "shootoff": {},
      "starter": 8055,
      "tie": false,
      "unit": 4398,
      "unit_name": "Jägerkorps",
      "value": "78.000",
      "value_text": "78"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s8067",
      "name": "Sven Exemplarius",
      "out_of_competition": false,
      "place": 19,
      "prize": false,
      "shootoff": {},
      "starter": 8067,
      "tie": false,
      "unit": 4409,
      "unit_name": "Reiterkorps",
      "value": "76.000",
      "value_text": "76"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s8064",
      "name": "Rita Musterkötter",
      "out_of_competition": false,
      "place": 20,
      "prize": false,
      "shootoff": {},
      "starter": 8064,
      "tie": true,
      "unit": 4406,
      "unit_name": "Artilleriekorps",
      "value": "75.000",
      "value_text": "75"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s8068",
      "name": "Timo Probandt",
      "out_of_competition": false,
      "place": 20,
      "prize": false,
      "shootoff": {},
      "starter": 8068,
      "tie": true,
      "unit": 4409,
      "unit_name": "Reiterkorps",
      "value": "75.000",
      "value_text": "75"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s8058",
      "name": "Ingo Schablonenkamp",
      "out_of_competition": false,
      "place": 22,
      "prize": false,
      "shootoff": {},
      "starter": 8058,
      "tie": true,
      "unit": 4403,
      "unit_name": "Schützenlust",
      "value": "74.000",
      "value_text": "74"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s8072",
      "name": "Ulrich Vorlagenberg",
      "out_of_competition": false,
      "place": 22,
      "prize": false,
      "shootoff": {},
      "starter": 8072,
      "tie": true,
      "unit": 4412,
      "unit_name": "Scheibenschützen",
      "value": "74.000",
      "value_text": "74"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s8050",
      "name": "Sonja Schreiber",
      "out_of_competition": false,
      "place": 24,
      "prize": false,
      "shootoff": {},
      "starter": 8050,
      "tie": false,
      "unit": 4394,
      "unit_name": "Grenadierkorps",
      "value": "71.000",
      "value_text": "71"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s8056",
      "name": "Mia Musterfeld",
      "out_of_competition": false,
      "place": 25,
      "prize": false,
      "shootoff": {},
      "starter": 8056,
      "tie": false,
      "unit": 4398,
      "unit_name": "Jägerkorps",
      "value": "70.000",
      "value_text": "70"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s8052",
      "name": "Mia Fiktiwski",
      "out_of_competition": false,
      "place": 26,
      "prize": false,
      "shootoff": {},
      "starter": 8052,
      "tie": false,
      "unit": 4394,
      "unit_name": "Grenadierkorps",
      "value": "69.000",
      "value_text": "69"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s8062",
      "name": "Britta Probandt",
      "out_of_competition": false,
      "place": 27,
      "prize": false,
      "shootoff": {},
      "starter": 8062,
      "tie": true,
      "unit": 4406,
      "unit_name": "Artilleriekorps",
      "value": "68.000",
      "value_text": "68"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s8061",
      "name": "Ida Musterkötter",
      "out_of_competition": false,
      "place": 27,
      "prize": false,
      "shootoff": {},
      "starter": 8061,
      "tie": true,
      "unit": 4406,
      "unit_name": "Artilleriekorps",
      "value": "68.000",
      "value_text": "68"
     }
    ],
    "scoring": 569,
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
      "best_starter": 8065,
      "count": 4,
      "counted": [
       8065,
       8066,
       8067
      ],
      "key": "u4409",
      "name": "Reiterkorps",
      "place": 1,
      "prize": true,
      "reason": "",
      "shootoff": {},
      "tie": false,
      "unit": 4409,
      "value": "269.000",
      "value_text": "269"
     },
     {
      "best": "Klara Probandt",
      "best_starter": 8057,
      "count": 4,
      "counted": [
       8057,
       8060,
       8059
      ],
      "key": "u4403",
      "name": "Schützenlust",
      "place": 2,
      "prize": true,
      "reason": "",
      "shootoff": {},
      "tie": false,
      "unit": 4403,
      "value": "262.000",
      "value_text": "262"
     },
     {
      "best": "Rita Fiktiwski",
      "best_starter": 8075,
      "count": 4,
      "counted": [
       8075,
       8074,
       8073
      ],
      "key": "u4415",
      "name": "Tambourkorps Musterstadt",
      "place": 3,
      "prize": true,
      "reason": "",
      "shootoff": {},
      "tie": false,
      "unit": 4415,
      "value": "256.000",
      "value_text": "256"
     },
     {
      "best": "Felix Platzhalter-Berg",
      "best_starter": 8071,
      "count": 4,
      "counted": [
       8071,
       8070,
       8069
      ],
      "key": "u4412",
      "name": "Scheibenschützen",
      "place": 4,
      "prize": false,
      "reason": "",
      "shootoff": {},
      "tie": false,
      "unit": 4412,
      "value": "252.000",
      "value_text": "252"
     },
     {
      "best": "Viktor Probst-Erfunden",
      "best_starter": 8049,
      "count": 4,
      "counted": [
       8049,
       8051,
       8050
      ],
      "key": "u4394",
      "name": "Grenadierkorps",
      "place": 5,
      "prize": false,
      "reason": "",
      "shootoff": {},
      "tie": false,
      "unit": 4394,
      "value": "247.000",
      "value_text": "247"
     },
     {
      "best": "Ludwig Simulanski",
      "best_starter": 8053,
      "count": 4,
      "counted": [
       8053,
       8054,
       8055
      ],
      "key": "u4398",
      "name": "Jägerkorps",
      "place": 6,
      "prize": false,
      "reason": "",
      "shootoff": {},
      "tie": false,
      "unit": 4398,
      "value": "244.000",
      "value_text": "244"
     },
     {
      "best": "Luise Ausdenk",
      "best_starter": 8063,
      "count": 4,
      "counted": [
       8063,
       8064,
       8062
      ],
      "key": "u4406",
      "name": "Artilleriekorps",
      "place": 7,
      "prize": false,
      "reason": "",
      "shootoff": {},
      "tie": false,
      "unit": 4406,
      "value": "226.000",
      "value_text": "226"
     }
    ],
    "scoring": 570,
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
     "unit": 4406
    },
    {
     "average": "79,00",
     "best": "89",
     "count": 4,
     "members": 0,
     "name": "Grenadierkorps",
     "participation": null,
     "unit": 4394
    },
    {
     "average": "78,50",
     "best": "87",
     "count": 4,
     "members": 0,
     "name": "Jägerkorps",
     "participation": null,
     "unit": 4398
    },
    {
     "average": "86,00",
     "best": "98",
     "count": 4,
     "members": 0,
     "name": "Reiterkorps",
     "participation": null,
     "unit": 4409
    },
    {
     "average": "81,50",
     "best": "88",
     "count": 4,
     "members": 0,
     "name": "Scheibenschützen",
     "participation": null,
     "unit": 4412
    },
    {
     "average": "84,00",
     "best": "95",
     "count": 4,
     "members": 0,
     "name": "Schützenlust",
     "participation": null,
     "unit": 4403
    },
    {
     "average": "84,00",
     "best": "91",
     "count": 4,
     "members": 23,
     "name": "Tambourkorps Musterstadt",
     "participation": 17,
     "unit": 4415
    }
   ],
   "registered": 28,
   "scoring": 569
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
       "s8093",
       "s8101"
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
      "key": "s8105",
      "name": "Mia Erdachtberg",
      "out_of_competition": false,
      "place": 1,
      "prize": true,
      "shootoff": {},
      "starter": 8105,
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
      "key": "s8087",
      "name": "Oskar Beispielhoff",
      "out_of_competition": false,
      "place": 2,
      "prize": true,
      "shootoff": {},
      "starter": 8087,
      "tie": false,
      "unit": 4403,
      "unit_name": "Schützenlust",
      "value": "99.000",
      "value_text": "99"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s8093",
      "name": "Gregor Erdachtberg",
      "out_of_competition": false,
      "place": 3,
      "prize": true,
      "shootoff": {},
      "starter": 8093,
      "tie": true,
      "unit": 4409,
      "unit_name": "Reiterkorps",
      "value": "97.000",
      "value_text": "97"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s8101",
      "name": "Rita Fiktiwski",
      "out_of_competition": false,
      "place": 3,
      "prize": true,
      "shootoff": {},
      "starter": 8101,
      "tie": true,
      "unit": 4415,
      "unit_name": "Tambourkorps Musterstadt",
      "value": "97.000",
      "value_text": "97"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s8098",
      "name": "Frieda Schablonenkamp",
      "out_of_competition": false,
      "place": 5,
      "prize": false,
      "shootoff": {},
      "starter": 8098,
      "tie": true,
      "unit": 4412,
      "unit_name": "Scheibenschützen",
      "value": "95.000",
      "value_text": "95"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s8097",
      "name": "Klara Platzhalter-Berg",
      "out_of_competition": false,
      "place": 5,
      "prize": false,
      "shootoff": {},
      "starter": 8097,
      "tie": true,
      "unit": 4412,
      "unit_name": "Scheibenschützen",
      "value": "95.000",
      "value_text": "95"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s8094",
      "name": "Kurt Pseudonymer",
      "out_of_competition": false,
      "place": 5,
      "prize": false,
      "shootoff": {},
      "starter": 8094,
      "tie": true,
      "unit": 4409,
      "unit_name": "Reiterkorps",
      "value": "95.000",
      "value_text": "95"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s8078",
      "name": "Jakob Annahmer",
      "out_of_competition": false,
      "place": 8,
      "prize": false,
      "shootoff": {},
      "starter": 8078,
      "tie": false,
      "unit": 4394,
      "unit_name": "Grenadierkorps",
      "value": "94.000",
      "value_text": "94"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s8083",
      "name": "Felix Simulanski",
      "out_of_competition": false,
      "place": 9,
      "prize": false,
      "shootoff": {},
      "starter": 8083,
      "tie": false,
      "unit": 4398,
      "unit_name": "Jägerkorps",
      "value": "93.000",
      "value_text": "93"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s8080",
      "name": "Albert Ausgedachtler",
      "out_of_competition": false,
      "place": 10,
      "prize": false,
      "shootoff": {},
      "starter": 8080,
      "tie": false,
      "unit": 4394,
      "unit_name": "Grenadierkorps",
      "value": "92.000",
      "value_text": "92"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s8077",
      "name": "Mia Fiktiwski",
      "out_of_competition": false,
      "place": 11,
      "prize": false,
      "shootoff": {},
      "starter": 8077,
      "tie": false,
      "unit": 4394,
      "unit_name": "Grenadierkorps",
      "value": "89.000",
      "value_text": "89"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s8102",
      "name": "Jakob Schablonenkamp",
      "out_of_competition": false,
      "place": 12,
      "prize": false,
      "shootoff": {},
      "starter": 8102,
      "tie": false,
      "unit": 4415,
      "unit_name": "Tambourkorps Musterstadt",
      "value": "86.000",
      "value_text": "86"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s8091",
      "name": "Anke Annahmer",
      "out_of_competition": false,
      "place": 13,
      "prize": false,
      "shootoff": {},
      "starter": 8091,
      "tie": true,
      "unit": 4406,
      "unit_name": "Artilleriekorps",
      "value": "85.000",
      "value_text": "85"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s8081",
      "name": "Hannes Beispielhoff",
      "out_of_competition": false,
      "place": 13,
      "prize": false,
      "shootoff": {},
      "starter": 8081,
      "tie": true,
      "unit": 4398,
      "unit_name": "Jägerkorps",
      "value": "85.000",
      "value_text": "85"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s8089",
      "name": "Robert Fiktiwski",
      "out_of_competition": false,
      "place": 13,
      "prize": false,
      "shootoff": {},
      "starter": 8089,
      "tie": true,
      "unit": 4406,
      "unit_name": "Artilleriekorps",
      "value": "85.000",
      "value_text": "85"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s8099",
      "name": "Dennis Vorlagenberg",
      "out_of_competition": false,
      "place": 16,
      "prize": false,
      "shootoff": {},
      "starter": 8099,
      "tie": false,
      "unit": 4412,
      "unit_name": "Scheibenschützen",
      "value": "82.000",
      "value_text": "82"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s8086",
      "name": "Gregor Modellhaus",
      "out_of_competition": false,
      "place": 17,
      "prize": false,
      "shootoff": {},
      "starter": 8086,
      "tie": true,
      "unit": 4403,
      "unit_name": "Schützenlust",
      "value": "81.000",
      "value_text": "81"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s8095",
      "name": "Malte Exemplarius",
      "out_of_competition": false,
      "place": 17,
      "prize": false,
      "shootoff": {},
      "starter": 8095,
      "tie": true,
      "unit": 4409,
      "unit_name": "Reiterkorps",
      "value": "81.000",
      "value_text": "81"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s8096",
      "name": "Dennis Beispielhoff",
      "out_of_competition": false,
      "place": 19,
      "prize": false,
      "shootoff": {},
      "starter": 8096,
      "tie": true,
      "unit": 4409,
      "unit_name": "Reiterkorps",
      "value": "78.000",
      "value_text": "78"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s8088",
      "name": "Svenja Testermann",
      "out_of_competition": false,
      "place": 19,
      "prize": false,
      "shootoff": {},
      "starter": 8088,
      "tie": true,
      "unit": 4403,
      "unit_name": "Schützenlust",
      "value": "78.000",
      "value_text": "78"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s8100",
      "name": "Britta Musterkötter",
      "out_of_competition": false,
      "place": 21,
      "prize": false,
      "shootoff": {},
      "starter": 8100,
      "tie": true,
      "unit": 4412,
      "unit_name": "Scheibenschützen",
      "value": "74.000",
      "value_text": "74"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s8085",
      "name": "Nils Probandt",
      "out_of_competition": false,
      "place": 21,
      "prize": false,
      "shootoff": {},
      "starter": 8085,
      "tie": true,
      "unit": 4403,
      "unit_name": "Schützenlust",
      "value": "74.000",
      "value_text": "74"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s8104",
      "name": "Frieda Schablonenkamp",
      "out_of_competition": false,
      "place": 23,
      "prize": false,
      "shootoff": {},
      "starter": 8104,
      "tie": true,
      "unit": 4415,
      "unit_name": "Tambourkorps Musterstadt",
      "value": "73.000",
      "value_text": "73"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s8103",
      "name": "Luise Probst-Erfunden",
      "out_of_competition": false,
      "place": 23,
      "prize": false,
      "shootoff": {},
      "starter": 8103,
      "tie": true,
      "unit": 4415,
      "unit_name": "Tambourkorps Musterstadt",
      "value": "73.000",
      "value_text": "73"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s8079",
      "name": "Nils Musterkötter",
      "out_of_competition": false,
      "place": 25,
      "prize": false,
      "shootoff": {},
      "starter": 8079,
      "tie": true,
      "unit": 4394,
      "unit_name": "Grenadierkorps",
      "value": "72.000",
      "value_text": "72"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s8092",
      "name": "Nora Schablonenkamp",
      "out_of_competition": false,
      "place": 25,
      "prize": false,
      "shootoff": {},
      "starter": 8092,
      "tie": true,
      "unit": 4406,
      "unit_name": "Artilleriekorps",
      "value": "72.000",
      "value_text": "72"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s8082",
      "name": "Ulrich Entwurfner",
      "out_of_competition": false,
      "place": 25,
      "prize": false,
      "shootoff": {},
      "starter": 8082,
      "tie": true,
      "unit": 4398,
      "unit_name": "Jägerkorps",
      "value": "72.000",
      "value_text": "72"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s8090",
      "name": "Gregor Platzhalter-Berg",
      "out_of_competition": false,
      "place": 28,
      "prize": false,
      "shootoff": {},
      "starter": 8090,
      "tie": false,
      "unit": 4406,
      "unit_name": "Artilleriekorps",
      "value": "70.000",
      "value_text": "70"
     },
     {
      "adult": false,
      "club": "",
      "decided_by": "",
      "guest": false,
      "key": "s8084",
      "name": "Jakob Entwurfner",
      "out_of_competition": false,
      "place": 29,
      "prize": false,
      "shootoff": {},
      "starter": 8084,
      "tie": false,
      "unit": 4398,
      "unit_name": "Jägerkorps",
      "value": "68.000",
      "value_text": "68"
     }
    ],
    "scoring": 571,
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
      "best_starter": 8078,
      "count": 4,
      "counted": [
       8078,
       8080,
       8077
      ],
      "key": "u4394",
      "name": "Grenadierkorps",
      "place": 1,
      "prize": true,
      "reason": "",
      "shootoff": {},
      "tie": false,
      "unit": 4394,
      "value": "275.000",
      "value_text": "275"
     },
     {
      "best": "Gregor Erdachtberg",
      "best_starter": 8093,
      "count": 4,
      "counted": [
       8093,
       8094,
       8095
      ],
      "key": "u4409",
      "name": "Reiterkorps",
      "place": 2,
      "prize": true,
      "reason": "",
      "shootoff": {},
      "tie": false,
      "unit": 4409,
      "value": "273.000",
      "value_text": "273"
     },
     {
      "best": "Frieda Schablonenkamp",
      "best_starter": 8098,
      "count": 4,
      "counted": [
       8098,
       8097,
       8099
      ],
      "key": "u4412",
      "name": "Scheibenschützen",
      "place": 3,
      "prize": true,
      "reason": "",
      "shootoff": {},
      "tie": false,
      "unit": 4412,
      "value": "272.000",
      "value_text": "272"
     },
     {
      "best": "Oskar Beispielhoff",
      "best_starter": 8087,
      "count": 4,
      "counted": [
       8087,
       8086,
       8088
      ],
      "key": "u4403",
      "name": "Schützenlust",
      "place": 4,
      "prize": false,
      "reason": "",
      "shootoff": {},
      "tie": false,
      "unit": 4403,
      "value": "258.000",
      "value_text": "258"
     },
     {
      "best": "Rita Fiktiwski",
      "best_starter": 8101,
      "count": 4,
      "counted": [
       8101,
       8102,
       8104
      ],
      "key": "u4415",
      "name": "Tambourkorps Musterstadt",
      "place": 5,
      "prize": false,
      "reason": "",
      "shootoff": {},
      "tie": false,
      "unit": 4415,
      "value": "256.000",
      "value_text": "256"
     },
     {
      "best": "Felix Simulanski",
      "best_starter": 8083,
      "count": 4,
      "counted": [
       8083,
       8081,
       8082
      ],
      "key": "u4398",
      "name": "Jägerkorps",
      "place": 6,
      "prize": false,
      "reason": "",
      "shootoff": {},
      "tie": false,
      "unit": 4398,
      "value": "250.000",
      "value_text": "250"
     },
     {
      "best": "Anke Annahmer",
      "best_starter": 8091,
      "count": 4,
      "counted": [
       8091,
       8089,
       8092
      ],
      "key": "u4406",
      "name": "Artilleriekorps",
      "place": 7,
      "prize": false,
      "reason": "",
      "shootoff": {},
      "tie": false,
      "unit": 4406,
      "value": "242.000",
      "value_text": "242"
     }
    ],
    "scoring": 572,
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
     "unit": 4406
    },
    {
     "average": "86,75",
     "best": "94",
     "count": 4,
     "members": 0,
     "name": "Grenadierkorps",
     "participation": null,
     "unit": 4394
    },
    {
     "average": "79,50",
     "best": "93",
     "count": 4,
     "members": 0,
     "name": "Jägerkorps",
     "participation": null,
     "unit": 4398
    },
    {
     "average": "87,75",
     "best": "97",
     "count": 4,
     "members": 0,
     "name": "Reiterkorps",
     "participation": null,
     "unit": 4409
    },
    {
     "average": "86,50",
     "best": "95",
     "count": 4,
     "members": 0,
     "name": "Scheibenschützen",
     "participation": null,
     "unit": 4412
    },
    {
     "average": "83,00",
     "best": "99",
     "count": 4,
     "members": 0,
     "name": "Schützenlust",
     "participation": null,
     "unit": 4403
    },
    {
     "average": "82,25",
     "best": "97",
     "count": 4,
     "members": 24,
     "name": "Tambourkorps Musterstadt",
     "participation": 17,
     "unit": 4415
    }
   ],
   "registered": 29,
   "scoring": 571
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
     "fallen_at": "2026-12-02T07:29:35.960600+00:00",
     "id": 201,
     "live": false,
     "name": "Kopf",
     "number": "",
     "shot_number": 12,
     "shots_for": null,
     "sort_order": 0,
     "unit_name": "",
     "winner": 8106,
     "winner_name": "Mia Erdachtberg"
    },
    {
     "award": "",
     "club": "",
     "fallen": false,
     "fallen_at": null,
     "id": 202,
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
      "key": "s8107",
      "name": "Anke Annahmer",
      "note": "",
      "place": null,
      "prize": false,
      "starter": 8107,
      "unit_name": "Batterie Donnerhall",
      "value": null,
      "value_text": ""
     },
     {
      "club": "",
      "key": "s8108",
      "name": "Carsten Annahmer",
      "note": "",
      "place": null,
      "prize": false,
      "starter": 8108,
      "unit_name": "Tambourkorps Musterstadt",
      "value": null,
      "value_text": ""
     }
    ],
    "scoring": 573,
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
      "key": "t5",
      "member_starters": [
       8107,
       8108
      ],
      "members": [
       "Anke Annahmer",
       "Carsten Annahmer"
      ],
      "name": "SV Musterstadt I",
      "note": "",
      "place": null,
      "prize": false,
      "team": 5,
      "value": null,
      "value_text": ""
     }
    ],
    "scoring": 574,
    "unit_label": "Punkte",
    "without_value": []
   }
  ],
  "stats": {},
  "status": "vorbereitung"
 }
]

export const standzugang: (StandAccessInfo[])[] = [
 []
]

export const starter: (Starter[])[] = [
 [
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 8070,
   "key": null,
   "membership": 43244,
   "name": "Anke Simulanski",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-02T07:29:25.401526+00:00",
   "unit": 4412,
   "unit_name": "Scheibenschützen",
   "values": {
    "569": "82.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 8069,
   "key": null,
   "membership": 43248,
   "name": "Britta Musterkötter",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-02T07:29:25.399922+00:00",
   "unit": 4412,
   "unit_name": "Scheibenschützen",
   "values": {
    "569": "82.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 8062,
   "key": null,
   "membership": 43199,
   "name": "Britta Probandt",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-02T07:29:25.341444+00:00",
   "unit": 4406,
   "unit_name": "Artilleriekorps",
   "values": {
    "569": "68.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 8066,
   "key": null,
   "membership": 43235,
   "name": "Eva Musterkötter",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-02T07:29:25.369672+00:00",
   "unit": 4409,
   "unit_name": "Reiterkorps",
   "values": {
    "569": "95.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 8071,
   "key": null,
   "membership": 43264,
   "name": "Felix Platzhalter-Berg",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-02T07:29:25.403045+00:00",
   "unit": 4412,
   "unit_name": "Scheibenschützen",
   "values": {
    "569": "88.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 8076,
   "key": null,
   "membership": 43280,
   "name": "Gregor Modellhaus",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-02T07:29:25.438972+00:00",
   "unit": 4415,
   "unit_name": "Tambourkorps Musterstadt",
   "values": {
    "569": "80.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 8054,
   "key": null,
   "membership": 43141,
   "name": "Gregor Platzhalter-Berg",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-02T07:29:25.283491+00:00",
   "unit": 4398,
   "unit_name": "Jägerkorps",
   "values": {
    "569": "79.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 8055,
   "key": null,
   "membership": 43167,
   "name": "Gregor Skizzenbach",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-02T07:29:25.285062+00:00",
   "unit": 4398,
   "unit_name": "Jägerkorps",
   "values": {
    "569": "78.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 8051,
   "key": null,
   "membership": 43092,
   "name": "Hanna Simulanski",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-02T07:29:25.230691+00:00",
   "unit": 4394,
   "unit_name": "Grenadierkorps",
   "values": {
    "569": "87.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 8061,
   "key": null,
   "membership": 43195,
   "name": "Ida Musterkötter",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-02T07:29:25.339448+00:00",
   "unit": 4406,
   "unit_name": "Artilleriekorps",
   "values": {
    "569": "68.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 8059,
   "key": null,
   "membership": 43185,
   "name": "Ida Probandt",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-02T07:29:25.312583+00:00",
   "unit": 4403,
   "unit_name": "Schützenlust",
   "values": {
    "569": "82.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 8058,
   "key": null,
   "membership": 43190,
   "name": "Ingo Schablonenkamp",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-02T07:29:25.310841+00:00",
   "unit": 4403,
   "unit_name": "Schützenlust",
   "values": {
    "569": "74.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 8074,
   "key": null,
   "membership": 43289,
   "name": "Julia Probst-Erfunden",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-02T07:29:25.434081+00:00",
   "unit": 4415,
   "unit_name": "Tambourkorps Musterstadt",
   "values": {
    "569": "84.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 8073,
   "key": null,
   "membership": 43281,
   "name": "Klara Beispielhoff",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-02T07:29:25.432228+00:00",
   "unit": 4415,
   "unit_name": "Tambourkorps Musterstadt",
   "values": {
    "569": "81.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 8057,
   "key": null,
   "membership": 43191,
   "name": "Klara Probandt",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-02T07:29:25.308809+00:00",
   "unit": 4403,
   "unit_name": "Schützenlust",
   "values": {
    "569": "95.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 8053,
   "key": null,
   "membership": 43150,
   "name": "Ludwig Simulanski",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-02T07:29:25.281665+00:00",
   "unit": 4398,
   "unit_name": "Jägerkorps",
   "values": {
    "569": "87.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 8063,
   "key": null,
   "membership": 43198,
   "name": "Luise Ausdenk",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-02T07:29:25.343553+00:00",
   "unit": 4406,
   "unit_name": "Artilleriekorps",
   "values": {
    "569": "83.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 8052,
   "key": null,
   "membership": 43114,
   "name": "Mia Fiktiwski",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-02T07:29:25.232249+00:00",
   "unit": 4394,
   "unit_name": "Grenadierkorps",
   "values": {
    "569": "69.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 8056,
   "key": null,
   "membership": 43143,
   "name": "Mia Musterfeld",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-02T07:29:25.286431+00:00",
   "unit": 4398,
   "unit_name": "Jägerkorps",
   "values": {
    "569": "70.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 8065,
   "key": null,
   "membership": 43224,
   "name": "Paul Entwurfner",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-02T07:29:25.368189+00:00",
   "unit": 4409,
   "unit_name": "Reiterkorps",
   "values": {
    "569": "98.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 8060,
   "key": null,
   "membership": 43179,
   "name": "Paula Ausgedachtler",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-02T07:29:25.314003+00:00",
   "unit": 4403,
   "unit_name": "Schützenlust",
   "values": {
    "569": "85.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 8075,
   "key": null,
   "membership": 43288,
   "name": "Rita Fiktiwski",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-02T07:29:25.436242+00:00",
   "unit": 4415,
   "unit_name": "Tambourkorps Musterstadt",
   "values": {
    "569": "91.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 8064,
   "key": null,
   "membership": 43217,
   "name": "Rita Musterkötter",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-02T07:29:25.345271+00:00",
   "unit": 4406,
   "unit_name": "Artilleriekorps",
   "values": {
    "569": "75.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 8050,
   "key": null,
   "membership": 43312,
   "name": "Sonja Schreiber",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-02T07:29:25.228999+00:00",
   "unit": 4394,
   "unit_name": "Grenadierkorps",
   "values": {
    "569": "71.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 8067,
   "key": null,
   "membership": 43223,
   "name": "Sven Exemplarius",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-02T07:29:25.371045+00:00",
   "unit": 4409,
   "unit_name": "Reiterkorps",
   "values": {
    "569": "76.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 8068,
   "key": null,
   "membership": 43228,
   "name": "Timo Probandt",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-02T07:29:25.372522+00:00",
   "unit": 4409,
   "unit_name": "Reiterkorps",
   "values": {
    "569": "75.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 8072,
   "key": null,
   "membership": 43245,
   "name": "Ulrich Vorlagenberg",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-02T07:29:25.404544+00:00",
   "unit": 4412,
   "unit_name": "Scheibenschützen",
   "values": {
    "569": "74.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 8049,
   "key": null,
   "membership": 43100,
   "name": "Viktor Probst-Erfunden",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-02T07:29:25.226782+00:00",
   "unit": 4394,
   "unit_name": "Grenadierkorps",
   "values": {
    "569": "89.000"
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
   "id": 8080,
   "key": null,
   "membership": 43111,
   "name": "Albert Ausgedachtler",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-02T07:29:25.494410+00:00",
   "unit": 4394,
   "unit_name": "Grenadierkorps",
   "values": {
    "571": "92.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 8091,
   "key": null,
   "membership": 43196,
   "name": "Anke Annahmer",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-02T07:29:25.629570+00:00",
   "unit": 4406,
   "unit_name": "Artilleriekorps",
   "values": {
    "571": "85.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 8100,
   "key": null,
   "membership": 43248,
   "name": "Britta Musterkötter",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-02T07:29:25.696654+00:00",
   "unit": 4412,
   "unit_name": "Scheibenschützen",
   "values": {
    "571": "74.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 8096,
   "key": null,
   "membership": 43229,
   "name": "Dennis Beispielhoff",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-02T07:29:25.665847+00:00",
   "unit": 4409,
   "unit_name": "Reiterkorps",
   "values": {
    "571": "78.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 8099,
   "key": null,
   "membership": 43247,
   "name": "Dennis Vorlagenberg",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-02T07:29:25.695056+00:00",
   "unit": 4412,
   "unit_name": "Scheibenschützen",
   "values": {
    "571": "82.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 8083,
   "key": null,
   "membership": 43158,
   "name": "Felix Simulanski",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-02T07:29:25.554277+00:00",
   "unit": 4398,
   "unit_name": "Jägerkorps",
   "values": {
    "571": "93.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 8098,
   "key": null,
   "membership": 43241,
   "name": "Frieda Schablonenkamp",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-02T07:29:25.693209+00:00",
   "unit": 4412,
   "unit_name": "Scheibenschützen",
   "values": {
    "571": "95.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 8104,
   "key": null,
   "membership": 43287,
   "name": "Frieda Schablonenkamp",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-02T07:29:25.747017+00:00",
   "unit": 4415,
   "unit_name": "Tambourkorps Musterstadt",
   "values": {
    "571": "73.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 8093,
   "key": null,
   "membership": 43237,
   "name": "Gregor Erdachtberg",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-02T07:29:25.660331+00:00",
   "unit": 4409,
   "unit_name": "Reiterkorps",
   "values": {
    "571": "97.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 8086,
   "key": null,
   "membership": 43175,
   "name": "Gregor Modellhaus",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-02T07:29:25.587371+00:00",
   "unit": 4403,
   "unit_name": "Schützenlust",
   "values": {
    "571": "81.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 8090,
   "key": null,
   "membership": 43206,
   "name": "Gregor Platzhalter-Berg",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-02T07:29:25.626940+00:00",
   "unit": 4406,
   "unit_name": "Artilleriekorps",
   "values": {
    "571": "70.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 8081,
   "key": null,
   "membership": 43162,
   "name": "Hannes Beispielhoff",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-02T07:29:25.550203+00:00",
   "unit": 4398,
   "unit_name": "Jägerkorps",
   "values": {
    "571": "85.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 8078,
   "key": null,
   "membership": 43105,
   "name": "Jakob Annahmer",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-02T07:29:25.490407+00:00",
   "unit": 4394,
   "unit_name": "Grenadierkorps",
   "values": {
    "571": "94.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 8084,
   "key": null,
   "membership": 43152,
   "name": "Jakob Entwurfner",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-02T07:29:25.556436+00:00",
   "unit": 4398,
   "unit_name": "Jägerkorps",
   "values": {
    "571": "68.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 8102,
   "key": null,
   "membership": 43283,
   "name": "Jakob Schablonenkamp",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-02T07:29:25.741958+00:00",
   "unit": 4415,
   "unit_name": "Tambourkorps Musterstadt",
   "values": {
    "571": "86.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 8097,
   "key": null,
   "membership": 43262,
   "name": "Klara Platzhalter-Berg",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-02T07:29:25.691639+00:00",
   "unit": 4412,
   "unit_name": "Scheibenschützen",
   "values": {
    "571": "95.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 8094,
   "key": null,
   "membership": 43239,
   "name": "Kurt Pseudonymer",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-02T07:29:25.662320+00:00",
   "unit": 4409,
   "unit_name": "Reiterkorps",
   "values": {
    "571": "95.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 8103,
   "key": null,
   "membership": 43269,
   "name": "Luise Probst-Erfunden",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-02T07:29:25.744446+00:00",
   "unit": 4415,
   "unit_name": "Tambourkorps Musterstadt",
   "values": {
    "571": "73.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 8095,
   "key": null,
   "membership": 43230,
   "name": "Malte Exemplarius",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-02T07:29:25.664021+00:00",
   "unit": 4409,
   "unit_name": "Reiterkorps",
   "values": {
    "571": "81.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 8105,
   "key": null,
   "membership": 43121,
   "name": "Mia Erdachtberg",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-02T07:29:35.952501+00:00",
   "unit": null,
   "unit_name": "",
   "values": {
    "571": "100.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 8077,
   "key": null,
   "membership": 43114,
   "name": "Mia Fiktiwski",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-02T07:29:25.488341+00:00",
   "unit": 4394,
   "unit_name": "Grenadierkorps",
   "values": {
    "571": "89.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 8079,
   "key": null,
   "membership": 43112,
   "name": "Nils Musterkötter",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-02T07:29:25.492444+00:00",
   "unit": 4394,
   "unit_name": "Grenadierkorps",
   "values": {
    "571": "72.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 8085,
   "key": null,
   "membership": 43182,
   "name": "Nils Probandt",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-02T07:29:25.585043+00:00",
   "unit": 4403,
   "unit_name": "Schützenlust",
   "values": {
    "571": "74.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 8092,
   "key": null,
   "membership": 43215,
   "name": "Nora Schablonenkamp",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-02T07:29:25.631962+00:00",
   "unit": 4406,
   "unit_name": "Artilleriekorps",
   "values": {
    "571": "72.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 8087,
   "key": null,
   "membership": 43194,
   "name": "Oskar Beispielhoff",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-02T07:29:25.589163+00:00",
   "unit": 4403,
   "unit_name": "Schützenlust",
   "values": {
    "571": "99.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 8101,
   "key": null,
   "membership": 43288,
   "name": "Rita Fiktiwski",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-02T07:29:25.739238+00:00",
   "unit": 4415,
   "unit_name": "Tambourkorps Musterstadt",
   "values": {
    "571": "97.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 8089,
   "key": null,
   "membership": 43214,
   "name": "Robert Fiktiwski",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-02T07:29:25.624385+00:00",
   "unit": 4406,
   "unit_name": "Artilleriekorps",
   "values": {
    "571": "85.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 8088,
   "key": null,
   "membership": 43193,
   "name": "Svenja Testermann",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-02T07:29:25.591317+00:00",
   "unit": 4403,
   "unit_name": "Schützenlust",
   "values": {
    "571": "78.000"
   }
  },
  {
   "adult": false,
   "club": "",
   "drawn_how": "",
   "guest": false,
   "hits": {},
   "id": 8082,
   "key": null,
   "membership": 43136,
   "name": "Ulrich Entwurfner",
   "number": "",
   "out_of_competition": false,
   "presence": "",
   "scored_at": "2026-12-02T07:29:25.552475+00:00",
   "unit": 4398,
   "unit_name": "Jägerkorps",
   "values": {
    "571": "72.000"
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
   "id": 8106,
   "key": null,
   "membership": 43121,
   "name": "Mia Erdachtberg",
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
    "id": 3426,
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
    "id": 3430,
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
    "date": "2026-12-23",
    "id": 3431,
    "is_cancelled": false,
    "location": "Marktplatz Musterstadt",
    "registered_count": null,
    "rsvp_enabled": false,
    "time": "08:29",
    "title": "Platzkonzert",
    "unit_name": "",
    "yes_count": 0
   },
   {
    "competition": null,
    "date": "2027-01-01",
    "id": 3429,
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
    "id": 3411,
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
    "id": 3432,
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
    "id": 3414,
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
    "id": 3412,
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
    "id": 3425,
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
    "id": 3410,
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
    "fallen_at": "2026-12-02T07:29:35.960600+00:00",
    "id": 201,
    "live": false,
    "name": "Kopf",
    "number": "",
    "shot_number": 12,
    "shots_for": null,
    "sort_order": 0,
    "unit_name": "",
    "winner": 8106,
    "winner_name": "Mia Erdachtberg"
   },
   {
    "award": "",
    "club": "",
    "fallen": false,
    "fallen_at": null,
    "id": 202,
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
  "id": 525,
  "location": "Schießstand am Schützenhaus",
  "lots": null,
  "occasion": "",
  "organizer": "",
  "own": true,
  "prizes": [],
  "programs": [
   {
    "competition": 525,
    "custom_target": {},
    "distance": null,
    "has_results": true,
    "id": 281,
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
    "competition": 525,
    "counted_shots": null,
    "custom_target": {},
    "decimals": 0,
    "field_size": null,
    "has_results": true,
    "higher_better": true,
    "id": 569,
    "kind": "einzel",
    "max_per_shot": null,
    "method": "frei",
    "name": "Einzelwertung",
    "prize_places": 3,
    "program": 281,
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
    "competition": 525,
    "counted_shots": null,
    "custom_target": {},
    "decimals": 0,
    "field_size": null,
    "has_results": true,
    "higher_better": true,
    "id": 570,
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
    "source": 569,
    "target": "",
    "target_info": null,
    "team_mode": "beste",
    "team_size": 3,
    "tie_breaks": [],
    "unit_label": "Punkte",
    "version": 1
   }
  ],
  "series": 141,
  "series_name": "Korpspokal",
  "share_ranking": false,
  "starter_count": 28,
  "status": "endgueltig",
  "status_label": "endgültig",
  "title": "Korpspokalschießen 2025",
  "total_shots": null,
  "units": [
   {
    "id": 4407,
    "name": "Batterie Donnerhall"
   },
   {
    "id": 4394,
    "name": "Grenadierkorps"
   },
   {
    "id": 4395,
    "name": "Grenadierzug Eichenlaub"
   },
   {
    "id": 4399,
    "name": "Jägerzug Grünröcke"
   },
   {
    "id": 4410,
    "name": "Reiterzug Steigbügel"
   },
   {
    "id": 4404,
    "name": "Zug Fröhliche Runde"
   },
   {
    "id": 4413,
    "name": "Zug Ins Schwarze"
   },
   {
    "id": 4408,
    "name": "Batterie Pulverdampf"
   },
   {
    "id": 4396,
    "name": "Grenadierzug Treue Kameraden"
   },
   {
    "id": 4398,
    "name": "Jägerkorps"
   },
   {
    "id": 4400,
    "name": "Jägerzug Waldeslust"
   },
   {
    "id": 4411,
    "name": "Reiterzug Hufeisen"
   },
   {
    "id": 4405,
    "name": "Zug Gut Schuss"
   },
   {
    "id": 4414,
    "name": "Zug Zehner"
   },
   {
    "id": 4397,
    "name": "Grenadierzug Frohsinn"
   },
   {
    "id": 4401,
    "name": "Jägerzug Hörnerklang"
   },
   {
    "id": 4403,
    "name": "Schützenlust"
   },
   {
    "id": 4406,
    "name": "Artilleriekorps"
   },
   {
    "id": 4402,
    "name": "Jägerzug Edelweiß"
   },
   {
    "id": 4409,
    "name": "Reiterkorps"
   },
   {
    "id": 4412,
    "name": "Scheibenschützen"
   },
   {
    "id": 4415,
    "name": "Tambourkorps Musterstadt"
   },
   {
    "id": 4416,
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
    "competition": 526,
    "competition_title": "Korpspokalschießen 2026",
    "dignity": null,
    "dignity_name": "",
    "dignity_state": "",
    "full_title": "Korpspokalsieger 2026",
    "id": 101,
    "item": "",
    "manual": false,
    "membership": 43121,
    "name": "Mia Erdachtberg",
    "note": "",
    "place": null,
    "reign": null,
    "scoring_name": "",
    "series": 141,
    "title": "Korpspokalsieger",
    "trophy": 101,
    "trophy_name": "Korpspokal",
    "unit": null,
    "value_text": "",
    "year": 2026
   }
  ],
  "id": 526,
  "location": "Schießstand am Schützenhaus",
  "lots": null,
  "occasion": "",
  "organizer": "",
  "own": true,
  "prizes": [],
  "programs": [
   {
    "competition": 526,
    "custom_target": {},
    "distance": null,
    "has_results": true,
    "id": 282,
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
    "competition": 526,
    "counted_shots": null,
    "custom_target": {},
    "decimals": 0,
    "field_size": null,
    "has_results": true,
    "higher_better": true,
    "id": 571,
    "kind": "einzel",
    "max_per_shot": null,
    "method": "frei",
    "name": "Einzelwertung",
    "prize_places": 3,
    "program": 282,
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
    "competition": 526,
    "counted_shots": null,
    "custom_target": {},
    "decimals": 0,
    "field_size": null,
    "has_results": true,
    "higher_better": true,
    "id": 572,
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
    "source": 571,
    "target": "",
    "target_info": null,
    "team_mode": "beste",
    "team_size": 3,
    "tie_breaks": [],
    "unit_label": "Punkte",
    "version": 1
   }
  ],
  "series": 141,
  "series_name": "Korpspokal",
  "share_ranking": false,
  "starter_count": 29,
  "status": "endgueltig",
  "status_label": "endgültig",
  "title": "Korpspokalschießen 2026",
  "total_shots": null,
  "units": [
   {
    "id": 4407,
    "name": "Batterie Donnerhall"
   },
   {
    "id": 4394,
    "name": "Grenadierkorps"
   },
   {
    "id": 4395,
    "name": "Grenadierzug Eichenlaub"
   },
   {
    "id": 4399,
    "name": "Jägerzug Grünröcke"
   },
   {
    "id": 4410,
    "name": "Reiterzug Steigbügel"
   },
   {
    "id": 4404,
    "name": "Zug Fröhliche Runde"
   },
   {
    "id": 4413,
    "name": "Zug Ins Schwarze"
   },
   {
    "id": 4408,
    "name": "Batterie Pulverdampf"
   },
   {
    "id": 4396,
    "name": "Grenadierzug Treue Kameraden"
   },
   {
    "id": 4398,
    "name": "Jägerkorps"
   },
   {
    "id": 4400,
    "name": "Jägerzug Waldeslust"
   },
   {
    "id": 4411,
    "name": "Reiterzug Hufeisen"
   },
   {
    "id": 4405,
    "name": "Zug Gut Schuss"
   },
   {
    "id": 4414,
    "name": "Zug Zehner"
   },
   {
    "id": 4397,
    "name": "Grenadierzug Frohsinn"
   },
   {
    "id": 4401,
    "name": "Jägerzug Hörnerklang"
   },
   {
    "id": 4403,
    "name": "Schützenlust"
   },
   {
    "id": 4406,
    "name": "Artilleriekorps"
   },
   {
    "id": 4402,
    "name": "Jägerzug Edelweiß"
   },
   {
    "id": 4409,
    "name": "Reiterkorps"
   },
   {
    "id": 4412,
    "name": "Scheibenschützen"
   },
   {
    "id": 4415,
    "name": "Tambourkorps Musterstadt"
   },
   {
    "id": 4416,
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
  "id": 527,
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
    "id": 4407,
    "name": "Batterie Donnerhall"
   },
   {
    "id": 4394,
    "name": "Grenadierkorps"
   },
   {
    "id": 4395,
    "name": "Grenadierzug Eichenlaub"
   },
   {
    "id": 4399,
    "name": "Jägerzug Grünröcke"
   },
   {
    "id": 4410,
    "name": "Reiterzug Steigbügel"
   },
   {
    "id": 4404,
    "name": "Zug Fröhliche Runde"
   },
   {
    "id": 4413,
    "name": "Zug Ins Schwarze"
   },
   {
    "id": 4408,
    "name": "Batterie Pulverdampf"
   },
   {
    "id": 4396,
    "name": "Grenadierzug Treue Kameraden"
   },
   {
    "id": 4398,
    "name": "Jägerkorps"
   },
   {
    "id": 4400,
    "name": "Jägerzug Waldeslust"
   },
   {
    "id": 4411,
    "name": "Reiterzug Hufeisen"
   },
   {
    "id": 4405,
    "name": "Zug Gut Schuss"
   },
   {
    "id": 4414,
    "name": "Zug Zehner"
   },
   {
    "id": 4397,
    "name": "Grenadierzug Frohsinn"
   },
   {
    "id": 4401,
    "name": "Jägerzug Hörnerklang"
   },
   {
    "id": 4403,
    "name": "Schützenlust"
   },
   {
    "id": 4406,
    "name": "Artilleriekorps"
   },
   {
    "id": 4402,
    "name": "Jägerzug Edelweiß"
   },
   {
    "id": 4409,
    "name": "Reiterkorps"
   },
   {
    "id": 4412,
    "name": "Scheibenschützen"
   },
   {
    "id": 4415,
    "name": "Tambourkorps Musterstadt"
   },
   {
    "id": 4416,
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
  "id": 528,
  "location": "",
  "lots": null,
  "occasion": "",
  "organizer": "",
  "own": true,
  "prizes": [
   {
    "award": "Orden",
    "id": 201,
    "name": "Kopf",
    "sort_order": 0
   },
   {
    "award": "",
    "id": 202,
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
    "id": 4407,
    "name": "Batterie Donnerhall"
   },
   {
    "id": 4394,
    "name": "Grenadierkorps"
   },
   {
    "id": 4395,
    "name": "Grenadierzug Eichenlaub"
   },
   {
    "id": 4399,
    "name": "Jägerzug Grünröcke"
   },
   {
    "id": 4410,
    "name": "Reiterzug Steigbügel"
   },
   {
    "id": 4404,
    "name": "Zug Fröhliche Runde"
   },
   {
    "id": 4413,
    "name": "Zug Ins Schwarze"
   },
   {
    "id": 4408,
    "name": "Batterie Pulverdampf"
   },
   {
    "id": 4396,
    "name": "Grenadierzug Treue Kameraden"
   },
   {
    "id": 4398,
    "name": "Jägerkorps"
   },
   {
    "id": 4400,
    "name": "Jägerzug Waldeslust"
   },
   {
    "id": 4411,
    "name": "Reiterzug Hufeisen"
   },
   {
    "id": 4405,
    "name": "Zug Gut Schuss"
   },
   {
    "id": 4414,
    "name": "Zug Zehner"
   },
   {
    "id": 4397,
    "name": "Grenadierzug Frohsinn"
   },
   {
    "id": 4401,
    "name": "Jägerzug Hörnerklang"
   },
   {
    "id": 4403,
    "name": "Schützenlust"
   },
   {
    "id": 4406,
    "name": "Artilleriekorps"
   },
   {
    "id": 4402,
    "name": "Jägerzug Edelweiß"
   },
   {
    "id": 4409,
    "name": "Reiterkorps"
   },
   {
    "id": 4412,
    "name": "Scheibenschützen"
   },
   {
    "id": 4415,
    "name": "Tambourkorps Musterstadt"
   },
   {
    "id": 4416,
    "name": "Jugendgruppe"
   }
  ],
  "web_slug": "vogelschiessen-2026",
  "web_slug_auto": true,
  "website": "live",
  "website_depth": "alle"
 }
]
