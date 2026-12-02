// Erzeugt von scripts/feldabgleich.mjs aus backend/config/feldabgleich, nicht von Hand ändern.
// Echte Antworten des Servers (Demoverein, erfundene Daten). Meldet die Typprüfung
// hier einen Fehler, passen Server und Typ nicht zusammen: den Typ in
// src/api/competitionStatistics.ts anpassen (oder den Server).
import type { CompetitionStatisticsData } from '../../api/competitionStatistics.ts'

export const eigene: (CompetitionStatisticsData)[] = [
 {
  "awards": [
   {
    "competition": 643,
    "competition_title": "Korpspokalschießen 2026",
    "id": 130,
    "name": "Mia Erdachtberg",
    "title": "Korpspokalsieger 2026",
    "year": 2026
   }
  ],
  "buckets": [
   {
    "average": 100,
    "count": 1,
    "guests": 0,
    "members": 1,
    "starts": 1,
    "year": 2026
   }
  ],
  "group_summary": [
   {
    "average": 100,
    "best": 100,
    "best_names": [
     "Mia Erdachtberg"
    ],
    "count": 1,
    "counted_shots": 10,
    "higher_better": true,
    "id": "e66dc464d99e5d8fe7f5dea3",
    "is_rings": true,
    "label": "Luftgewehr · Einzelwertung · 10 Schuss · Ringe",
    "maximum": null,
    "member_average": 100,
    "method": "frei",
    "per_shot": 10,
    "unit_label": "Ringe"
   }
  ],
  "groups": [
   {
    "counted_shots": 10,
    "higher_better": true,
    "id": "e66dc464d99e5d8fe7f5dea3",
    "is_rings": true,
    "label": "Luftgewehr · Einzelwertung · 10 Schuss · Ringe",
    "maximum": null,
    "method": "frei",
    "unit_label": "Ringe"
   }
  ],
  "members": [],
  "performance": {
   "average": 100,
   "best": 100,
   "best_names": [
    "Mia Erdachtberg"
   ],
   "change": null,
   "count": 1,
   "member_average": 100,
   "per_shot": 10,
   "previous_average": null,
   "previous_year": 2025
  },
  "results": [
   {
    "competition": 643,
    "date": "2026-05-16",
    "field": 29,
    "form": "rangliste",
    "group": "e66dc464d99e5d8fe7f5dea3",
    "name": "Mia Erdachtberg",
    "own": true,
    "place": 1,
    "prize_place": true,
    "scoring": "Einzelwertung",
    "scoring_id": 689,
    "title": "Korpspokalschießen 2026",
    "unit_label": "Ringe",
    "unit_name": "",
    "value": 100
   }
  ],
  "selected_group": {
   "counted_shots": 10,
   "higher_better": true,
   "id": "e66dc464d99e5d8fe7f5dea3",
   "is_rings": true,
   "label": "Luftgewehr · Einzelwertung · 10 Schuss · Ringe",
   "maximum": null,
   "method": "frei",
   "unit_label": "Ringe"
  },
  "summary": {
   "awards": 1,
   "competitions": 1,
   "guests": 0,
   "members": 1,
   "not_counted": {
    "absent": 0,
    "out_of_competition": 0
   },
   "podiums": 1,
   "prizes": 0,
   "starts": 1,
   "wins": 1
  },
  "years": [
   2026
  ]
 }
]

export const mitglied: (CompetitionStatisticsData)[] = [
 {
  "awards": [
   {
    "competition": 643,
    "competition_title": "Korpspokalschießen 2026",
    "id": 130,
    "name": "Mia Erdachtberg",
    "title": "Korpspokalsieger 2026",
    "year": 2026
   }
  ],
  "buckets": [
   {
    "average": 100,
    "count": 1,
    "guests": 0,
    "members": 1,
    "starts": 1,
    "year": 2026
   }
  ],
  "can_open": true,
  "group_summary": [
   {
    "average": 100,
    "best": 100,
    "best_names": [
     "Mia Erdachtberg"
    ],
    "count": 1,
    "counted_shots": 10,
    "higher_better": true,
    "id": "e66dc464d99e5d8fe7f5dea3",
    "is_rings": true,
    "label": "Luftgewehr · Einzelwertung · 10 Schuss · Ringe",
    "maximum": null,
    "member_average": 100,
    "method": "frei",
    "per_shot": 10,
    "unit_label": "Ringe"
   }
  ],
  "groups": [
   {
    "counted_shots": 10,
    "higher_better": true,
    "id": "e66dc464d99e5d8fe7f5dea3",
    "is_rings": true,
    "label": "Luftgewehr · Einzelwertung · 10 Schuss · Ringe",
    "maximum": null,
    "method": "frei",
    "unit_label": "Ringe"
   }
  ],
  "members": [
   {
    "average": 100,
    "best": 100,
    "count": 1,
    "membership": 49559,
    "name": "Mia Erdachtberg",
    "podiums": 1,
    "prizes": 0,
    "starts": 1,
    "wins": 1
   }
  ],
  "performance": {
   "average": 100,
   "best": 100,
   "best_names": [
    "Mia Erdachtberg"
   ],
   "change": null,
   "count": 1,
   "member_average": 100,
   "per_shot": 10,
   "previous_average": null,
   "previous_year": 2025
  },
  "results": [
   {
    "competition": 643,
    "date": "2026-05-16",
    "field": 29,
    "form": "rangliste",
    "group": "e66dc464d99e5d8fe7f5dea3",
    "membership": 49559,
    "name": "Mia Erdachtberg",
    "own": true,
    "place": 1,
    "prize_place": true,
    "scoring": "Einzelwertung",
    "scoring_id": 689,
    "title": "Korpspokalschießen 2026",
    "unit_label": "Ringe",
    "unit_name": "",
    "value": 100
   }
  ],
  "selected_group": {
   "counted_shots": 10,
   "higher_better": true,
   "id": "e66dc464d99e5d8fe7f5dea3",
   "is_rings": true,
   "label": "Luftgewehr · Einzelwertung · 10 Schuss · Ringe",
   "maximum": null,
   "method": "frei",
   "unit_label": "Ringe"
  },
  "summary": {
   "awards": 1,
   "competitions": 1,
   "guests": 0,
   "members": 1,
   "not_counted": {
    "absent": 0,
    "out_of_competition": 0
   },
   "podiums": 1,
   "prizes": 0,
   "starts": 1,
   "wins": 1
  },
  "years": [
   2026
  ]
 }
]

export const verein: (CompetitionStatisticsData)[] = [
 {
  "awards": [
   {
    "competition": 643,
    "competition_title": "Korpspokalschießen 2026",
    "id": 130,
    "name": "Mia Erdachtberg",
    "title": "Korpspokalsieger 2026",
    "year": 2026
   }
  ],
  "buckets": [
   {
    "average": 80.92857142857143,
    "count": 28,
    "guests": 0,
    "members": 28,
    "starts": 28,
    "year": 2025
   },
   {
    "average": 83.96551724137932,
    "count": 29,
    "guests": 0,
    "members": 29,
    "starts": 29,
    "year": 2026
   }
  ],
  "can_open": true,
  "group_summary": [
   {
    "average": 82.47368421052632,
    "best": 100,
    "best_names": [
     "Mia Erdachtberg"
    ],
    "count": 57,
    "counted_shots": 10,
    "higher_better": true,
    "id": "e66dc464d99e5d8fe7f5dea3",
    "is_rings": true,
    "label": "Luftgewehr · Einzelwertung · 10 Schuss · Ringe",
    "maximum": null,
    "member_average": 82.4074074074074,
    "method": "frei",
    "per_shot": 8.24736842105263,
    "unit_label": "Ringe"
   }
  ],
  "groups": [
   {
    "counted_shots": 10,
    "higher_better": true,
    "id": "e66dc464d99e5d8fe7f5dea3",
    "is_rings": true,
    "label": "Luftgewehr · Einzelwertung · 10 Schuss · Ringe",
    "maximum": null,
    "method": "frei",
    "unit_label": "Ringe"
   }
  ],
  "member_options": [
   {
    "membership": 49549,
    "name": "Albert Ausgedachtler"
   },
   {
    "membership": 49634,
    "name": "Anke Annahmer"
   },
   {
    "membership": 49682,
    "name": "Anke Simulanski"
   },
   {
    "membership": 49686,
    "name": "Britta Musterkötter"
   },
   {
    "membership": 49637,
    "name": "Britta Probandt"
   },
   {
    "membership": 49667,
    "name": "Dennis Beispielhoff"
   },
   {
    "membership": 49685,
    "name": "Dennis Vorlagenberg"
   },
   {
    "membership": 49673,
    "name": "Eva Musterkötter"
   },
   {
    "membership": 49702,
    "name": "Felix Platzhalter-Berg"
   },
   {
    "membership": 49596,
    "name": "Felix Simulanski"
   },
   {
    "membership": 49679,
    "name": "Frieda Schablonenkamp"
   },
   {
    "membership": 49725,
    "name": "Frieda Schablonenkamp"
   },
   {
    "membership": 49675,
    "name": "Gregor Erdachtberg"
   },
   {
    "membership": 49718,
    "name": "Gregor Modellhaus"
   },
   {
    "membership": 49613,
    "name": "Gregor Modellhaus"
   },
   {
    "membership": 49579,
    "name": "Gregor Platzhalter-Berg"
   },
   {
    "membership": 49644,
    "name": "Gregor Platzhalter-Berg"
   },
   {
    "membership": 49605,
    "name": "Gregor Skizzenbach"
   },
   {
    "membership": 49530,
    "name": "Hanna Simulanski"
   },
   {
    "membership": 49600,
    "name": "Hannes Beispielhoff"
   },
   {
    "membership": 49633,
    "name": "Ida Musterkötter"
   },
   {
    "membership": 49623,
    "name": "Ida Probandt"
   },
   {
    "membership": 49628,
    "name": "Ingo Schablonenkamp"
   },
   {
    "membership": 49543,
    "name": "Jakob Annahmer"
   },
   {
    "membership": 49590,
    "name": "Jakob Entwurfner"
   },
   {
    "membership": 49721,
    "name": "Jakob Schablonenkamp"
   },
   {
    "membership": 49727,
    "name": "Julia Probst-Erfunden"
   },
   {
    "membership": 49719,
    "name": "Klara Beispielhoff"
   },
   {
    "membership": 49700,
    "name": "Klara Platzhalter-Berg"
   },
   {
    "membership": 49629,
    "name": "Klara Probandt"
   },
   {
    "membership": 49677,
    "name": "Kurt Pseudonymer"
   },
   {
    "membership": 49588,
    "name": "Ludwig Simulanski"
   },
   {
    "membership": 49636,
    "name": "Luise Ausdenk"
   },
   {
    "membership": 49707,
    "name": "Luise Probst-Erfunden"
   },
   {
    "membership": 49668,
    "name": "Malte Exemplarius"
   },
   {
    "membership": 49559,
    "name": "Mia Erdachtberg"
   },
   {
    "membership": 49552,
    "name": "Mia Fiktiwski"
   },
   {
    "membership": 49581,
    "name": "Mia Musterfeld"
   },
   {
    "membership": 49550,
    "name": "Nils Musterkötter"
   },
   {
    "membership": 49620,
    "name": "Nils Probandt"
   },
   {
    "membership": 49653,
    "name": "Nora Schablonenkamp"
   },
   {
    "membership": 49632,
    "name": "Oskar Beispielhoff"
   },
   {
    "membership": 49662,
    "name": "Paul Entwurfner"
   },
   {
    "membership": 49617,
    "name": "Paula Ausgedachtler"
   },
   {
    "membership": 49726,
    "name": "Rita Fiktiwski"
   },
   {
    "membership": 49655,
    "name": "Rita Musterkötter"
   },
   {
    "membership": 49652,
    "name": "Robert Fiktiwski"
   },
   {
    "membership": 49750,
    "name": "Sonja Schreiber"
   },
   {
    "membership": 49661,
    "name": "Sven Exemplarius"
   },
   {
    "membership": 49631,
    "name": "Svenja Testermann"
   },
   {
    "membership": 49666,
    "name": "Timo Probandt"
   },
   {
    "membership": 49574,
    "name": "Ulrich Entwurfner"
   },
   {
    "membership": 49683,
    "name": "Ulrich Vorlagenberg"
   },
   {
    "membership": 49538,
    "name": "Viktor Probst-Erfunden"
   }
  ],
  "members": [
   {
    "average": 92,
    "best": 92,
    "count": 1,
    "membership": 49549,
    "name": "Albert Ausgedachtler",
    "podiums": 0,
    "prizes": 0,
    "starts": 1,
    "wins": 0
   },
   {
    "average": 85,
    "best": 85,
    "count": 1,
    "membership": 49634,
    "name": "Anke Annahmer",
    "podiums": 0,
    "prizes": 0,
    "starts": 1,
    "wins": 0
   },
   {
    "average": 82,
    "best": 82,
    "count": 1,
    "membership": 49682,
    "name": "Anke Simulanski",
    "podiums": 0,
    "prizes": 0,
    "starts": 1,
    "wins": 0
   },
   {
    "average": 78,
    "best": 82,
    "count": 2,
    "membership": 49686,
    "name": "Britta Musterkötter",
    "podiums": 0,
    "prizes": 0,
    "starts": 2,
    "wins": 0
   },
   {
    "average": 68,
    "best": 68,
    "count": 1,
    "membership": 49637,
    "name": "Britta Probandt",
    "podiums": 0,
    "prizes": 0,
    "starts": 1,
    "wins": 0
   },
   {
    "average": 78,
    "best": 78,
    "count": 1,
    "membership": 49667,
    "name": "Dennis Beispielhoff",
    "podiums": 0,
    "prizes": 0,
    "starts": 1,
    "wins": 0
   },
   {
    "average": 82,
    "best": 82,
    "count": 1,
    "membership": 49685,
    "name": "Dennis Vorlagenberg",
    "podiums": 0,
    "prizes": 0,
    "starts": 1,
    "wins": 0
   },
   {
    "average": 95,
    "best": 95,
    "count": 1,
    "membership": 49673,
    "name": "Eva Musterkötter",
    "podiums": 1,
    "prizes": 0,
    "starts": 1,
    "wins": 0
   },
   {
    "average": 88,
    "best": 88,
    "count": 1,
    "membership": 49702,
    "name": "Felix Platzhalter-Berg",
    "podiums": 0,
    "prizes": 0,
    "starts": 1,
    "wins": 0
   },
   {
    "average": 93,
    "best": 93,
    "count": 1,
    "membership": 49596,
    "name": "Felix Simulanski",
    "podiums": 0,
    "prizes": 0,
    "starts": 1,
    "wins": 0
   },
   {
    "average": 95,
    "best": 95,
    "count": 1,
    "membership": 49679,
    "name": "Frieda Schablonenkamp",
    "podiums": 0,
    "prizes": 0,
    "starts": 1,
    "wins": 0
   },
   {
    "average": 73,
    "best": 73,
    "count": 1,
    "membership": 49725,
    "name": "Frieda Schablonenkamp",
    "podiums": 0,
    "prizes": 0,
    "starts": 1,
    "wins": 0
   },
   {
    "average": 97,
    "best": 97,
    "count": 1,
    "membership": 49675,
    "name": "Gregor Erdachtberg",
    "podiums": 1,
    "prizes": 0,
    "starts": 1,
    "wins": 0
   },
   {
    "average": 80,
    "best": 80,
    "count": 1,
    "membership": 49718,
    "name": "Gregor Modellhaus",
    "podiums": 0,
    "prizes": 0,
    "starts": 1,
    "wins": 0
   },
   {
    "average": 81,
    "best": 81,
    "count": 1,
    "membership": 49613,
    "name": "Gregor Modellhaus",
    "podiums": 0,
    "prizes": 0,
    "starts": 1,
    "wins": 0
   },
   {
    "average": 79,
    "best": 79,
    "count": 1,
    "membership": 49579,
    "name": "Gregor Platzhalter-Berg",
    "podiums": 0,
    "prizes": 0,
    "starts": 1,
    "wins": 0
   },
   {
    "average": 70,
    "best": 70,
    "count": 1,
    "membership": 49644,
    "name": "Gregor Platzhalter-Berg",
    "podiums": 0,
    "prizes": 0,
    "starts": 1,
    "wins": 0
   },
   {
    "average": 78,
    "best": 78,
    "count": 1,
    "membership": 49605,
    "name": "Gregor Skizzenbach",
    "podiums": 0,
    "prizes": 0,
    "starts": 1,
    "wins": 0
   },
   {
    "average": 87,
    "best": 87,
    "count": 1,
    "membership": 49530,
    "name": "Hanna Simulanski",
    "podiums": 0,
    "prizes": 0,
    "starts": 1,
    "wins": 0
   },
   {
    "average": 85,
    "best": 85,
    "count": 1,
    "membership": 49600,
    "name": "Hannes Beispielhoff",
    "podiums": 0,
    "prizes": 0,
    "starts": 1,
    "wins": 0
   },
   {
    "average": 68,
    "best": 68,
    "count": 1,
    "membership": 49633,
    "name": "Ida Musterkötter",
    "podiums": 0,
    "prizes": 0,
    "starts": 1,
    "wins": 0
   },
   {
    "average": 82,
    "best": 82,
    "count": 1,
    "membership": 49623,
    "name": "Ida Probandt",
    "podiums": 0,
    "prizes": 0,
    "starts": 1,
    "wins": 0
   },
   {
    "average": 74,
    "best": 74,
    "count": 1,
    "membership": 49628,
    "name": "Ingo Schablonenkamp",
    "podiums": 0,
    "prizes": 0,
    "starts": 1,
    "wins": 0
   },
   {
    "average": 94,
    "best": 94,
    "count": 1,
    "membership": 49543,
    "name": "Jakob Annahmer",
    "podiums": 0,
    "prizes": 0,
    "starts": 1,
    "wins": 0
   },
   {
    "average": 68,
    "best": 68,
    "count": 1,
    "membership": 49590,
    "name": "Jakob Entwurfner",
    "podiums": 0,
    "prizes": 0,
    "starts": 1,
    "wins": 0
   },
   {
    "average": 86,
    "best": 86,
    "count": 1,
    "membership": 49721,
    "name": "Jakob Schablonenkamp",
    "podiums": 0,
    "prizes": 0,
    "starts": 1,
    "wins": 0
   },
   {
    "average": 84,
    "best": 84,
    "count": 1,
    "membership": 49727,
    "name": "Julia Probst-Erfunden",
    "podiums": 0,
    "prizes": 0,
    "starts": 1,
    "wins": 0
   },
   {
    "average": 81,
    "best": 81,
    "count": 1,
    "membership": 49719,
    "name": "Klara Beispielhoff",
    "podiums": 0,
    "prizes": 0,
    "starts": 1,
    "wins": 0
   },
   {
    "average": 95,
    "best": 95,
    "count": 1,
    "membership": 49700,
    "name": "Klara Platzhalter-Berg",
    "podiums": 0,
    "prizes": 0,
    "starts": 1,
    "wins": 0
   },
   {
    "average": 95,
    "best": 95,
    "count": 1,
    "membership": 49629,
    "name": "Klara Probandt",
    "podiums": 1,
    "prizes": 0,
    "starts": 1,
    "wins": 0
   },
   {
    "average": 95,
    "best": 95,
    "count": 1,
    "membership": 49677,
    "name": "Kurt Pseudonymer",
    "podiums": 0,
    "prizes": 0,
    "starts": 1,
    "wins": 0
   },
   {
    "average": 87,
    "best": 87,
    "count": 1,
    "membership": 49588,
    "name": "Ludwig Simulanski",
    "podiums": 0,
    "prizes": 0,
    "starts": 1,
    "wins": 0
   },
   {
    "average": 83,
    "best": 83,
    "count": 1,
    "membership": 49636,
    "name": "Luise Ausdenk",
    "podiums": 0,
    "prizes": 0,
    "starts": 1,
    "wins": 0
   },
   {
    "average": 73,
    "best": 73,
    "count": 1,
    "membership": 49707,
    "name": "Luise Probst-Erfunden",
    "podiums": 0,
    "prizes": 0,
    "starts": 1,
    "wins": 0
   },
   {
    "average": 81,
    "best": 81,
    "count": 1,
    "membership": 49668,
    "name": "Malte Exemplarius",
    "podiums": 0,
    "prizes": 0,
    "starts": 1,
    "wins": 0
   },
   {
    "average": 100,
    "best": 100,
    "count": 1,
    "membership": 49559,
    "name": "Mia Erdachtberg",
    "podiums": 1,
    "prizes": 0,
    "starts": 1,
    "wins": 1
   },
   {
    "average": 79,
    "best": 89,
    "count": 2,
    "membership": 49552,
    "name": "Mia Fiktiwski",
    "podiums": 0,
    "prizes": 0,
    "starts": 2,
    "wins": 0
   },
   {
    "average": 70,
    "best": 70,
    "count": 1,
    "membership": 49581,
    "name": "Mia Musterfeld",
    "podiums": 0,
    "prizes": 0,
    "starts": 1,
    "wins": 0
   },
   {
    "average": 72,
    "best": 72,
    "count": 1,
    "membership": 49550,
    "name": "Nils Musterkötter",
    "podiums": 0,
    "prizes": 0,
    "starts": 1,
    "wins": 0
   },
   {
    "average": 74,
    "best": 74,
    "count": 1,
    "membership": 49620,
    "name": "Nils Probandt",
    "podiums": 0,
    "prizes": 0,
    "starts": 1,
    "wins": 0
   },
   {
    "average": 72,
    "best": 72,
    "count": 1,
    "membership": 49653,
    "name": "Nora Schablonenkamp",
    "podiums": 0,
    "prizes": 0,
    "starts": 1,
    "wins": 0
   },
   {
    "average": 99,
    "best": 99,
    "count": 1,
    "membership": 49632,
    "name": "Oskar Beispielhoff",
    "podiums": 1,
    "prizes": 0,
    "starts": 1,
    "wins": 0
   },
   {
    "average": 98,
    "best": 98,
    "count": 1,
    "membership": 49662,
    "name": "Paul Entwurfner",
    "podiums": 1,
    "prizes": 0,
    "starts": 1,
    "wins": 1
   },
   {
    "average": 85,
    "best": 85,
    "count": 1,
    "membership": 49617,
    "name": "Paula Ausgedachtler",
    "podiums": 0,
    "prizes": 0,
    "starts": 1,
    "wins": 0
   },
   {
    "average": 94,
    "best": 97,
    "count": 2,
    "membership": 49726,
    "name": "Rita Fiktiwski",
    "podiums": 1,
    "prizes": 0,
    "starts": 2,
    "wins": 0
   },
   {
    "average": 75,
    "best": 75,
    "count": 1,
    "membership": 49655,
    "name": "Rita Musterkötter",
    "podiums": 0,
    "prizes": 0,
    "starts": 1,
    "wins": 0
   },
   {
    "average": 85,
    "best": 85,
    "count": 1,
    "membership": 49652,
    "name": "Robert Fiktiwski",
    "podiums": 0,
    "prizes": 0,
    "starts": 1,
    "wins": 0
   },
   {
    "average": 71,
    "best": 71,
    "count": 1,
    "membership": 49750,
    "name": "Sonja Schreiber",
    "podiums": 0,
    "prizes": 0,
    "starts": 1,
    "wins": 0
   },
   {
    "average": 76,
    "best": 76,
    "count": 1,
    "membership": 49661,
    "name": "Sven Exemplarius",
    "podiums": 0,
    "prizes": 0,
    "starts": 1,
    "wins": 0
   },
   {
    "average": 78,
    "best": 78,
    "count": 1,
    "membership": 49631,
    "name": "Svenja Testermann",
    "podiums": 0,
    "prizes": 0,
    "starts": 1,
    "wins": 0
   },
   {
    "average": 75,
    "best": 75,
    "count": 1,
    "membership": 49666,
    "name": "Timo Probandt",
    "podiums": 0,
    "prizes": 0,
    "starts": 1,
    "wins": 0
   },
   {
    "average": 72,
    "best": 72,
    "count": 1,
    "membership": 49574,
    "name": "Ulrich Entwurfner",
    "podiums": 0,
    "prizes": 0,
    "starts": 1,
    "wins": 0
   },
   {
    "average": 74,
    "best": 74,
    "count": 1,
    "membership": 49683,
    "name": "Ulrich Vorlagenberg",
    "podiums": 0,
    "prizes": 0,
    "starts": 1,
    "wins": 0
   },
   {
    "average": 89,
    "best": 89,
    "count": 1,
    "membership": 49538,
    "name": "Viktor Probst-Erfunden",
    "podiums": 0,
    "prizes": 0,
    "starts": 1,
    "wins": 0
   }
  ],
  "performance": {
   "average": 82.47368421052632,
   "best": 100,
   "best_names": [
    "Mia Erdachtberg"
   ],
   "change": 3.0369458128078817,
   "count": 57,
   "member_average": 82.4074074074074,
   "per_shot": 8.24736842105263,
   "previous_average": 80.92857142857143,
   "previous_year": 2025
  },
  "results": [
   {
    "competition": 643,
    "date": "2026-05-16",
    "field": 29,
    "form": "rangliste",
    "group": "e66dc464d99e5d8fe7f5dea3",
    "membership": 49552,
    "name": "Mia Fiktiwski",
    "own": true,
    "place": 11,
    "prize_place": false,
    "scoring": "Einzelwertung",
    "scoring_id": 689,
    "title": "Korpspokalschießen 2026",
    "unit_label": "Ringe",
    "unit_name": "Grenadierkorps",
    "value": 89
   },
   {
    "competition": 643,
    "date": "2026-05-16",
    "field": 29,
    "form": "rangliste",
    "group": "e66dc464d99e5d8fe7f5dea3",
    "membership": 49543,
    "name": "Jakob Annahmer",
    "own": true,
    "place": 8,
    "prize_place": false,
    "scoring": "Einzelwertung",
    "scoring_id": 689,
    "title": "Korpspokalschießen 2026",
    "unit_label": "Ringe",
    "unit_name": "Grenadierkorps",
    "value": 94
   },
   {
    "competition": 643,
    "date": "2026-05-16",
    "field": 29,
    "form": "rangliste",
    "group": "e66dc464d99e5d8fe7f5dea3",
    "membership": 49550,
    "name": "Nils Musterkötter",
    "own": true,
    "place": 25,
    "prize_place": false,
    "scoring": "Einzelwertung",
    "scoring_id": 689,
    "title": "Korpspokalschießen 2026",
    "unit_label": "Ringe",
    "unit_name": "Grenadierkorps",
    "value": 72
   },
   {
    "competition": 643,
    "date": "2026-05-16",
    "field": 29,
    "form": "rangliste",
    "group": "e66dc464d99e5d8fe7f5dea3",
    "membership": 49549,
    "name": "Albert Ausgedachtler",
    "own": true,
    "place": 10,
    "prize_place": false,
    "scoring": "Einzelwertung",
    "scoring_id": 689,
    "title": "Korpspokalschießen 2026",
    "unit_label": "Ringe",
    "unit_name": "Grenadierkorps",
    "value": 92
   },
   {
    "competition": 643,
    "date": "2026-05-16",
    "field": 29,
    "form": "rangliste",
    "group": "e66dc464d99e5d8fe7f5dea3",
    "membership": 49600,
    "name": "Hannes Beispielhoff",
    "own": true,
    "place": 13,
    "prize_place": false,
    "scoring": "Einzelwertung",
    "scoring_id": 689,
    "title": "Korpspokalschießen 2026",
    "unit_label": "Ringe",
    "unit_name": "Jägerkorps",
    "value": 85
   },
   {
    "competition": 643,
    "date": "2026-05-16",
    "field": 29,
    "form": "rangliste",
    "group": "e66dc464d99e5d8fe7f5dea3",
    "membership": 49574,
    "name": "Ulrich Entwurfner",
    "own": true,
    "place": 25,
    "prize_place": false,
    "scoring": "Einzelwertung",
    "scoring_id": 689,
    "title": "Korpspokalschießen 2026",
    "unit_label": "Ringe",
    "unit_name": "Jägerkorps",
    "value": 72
   },
   {
    "competition": 643,
    "date": "2026-05-16",
    "field": 29,
    "form": "rangliste",
    "group": "e66dc464d99e5d8fe7f5dea3",
    "membership": 49596,
    "name": "Felix Simulanski",
    "own": true,
    "place": 9,
    "prize_place": false,
    "scoring": "Einzelwertung",
    "scoring_id": 689,
    "title": "Korpspokalschießen 2026",
    "unit_label": "Ringe",
    "unit_name": "Jägerkorps",
    "value": 93
   },
   {
    "competition": 643,
    "date": "2026-05-16",
    "field": 29,
    "form": "rangliste",
    "group": "e66dc464d99e5d8fe7f5dea3",
    "membership": 49590,
    "name": "Jakob Entwurfner",
    "own": true,
    "place": 29,
    "prize_place": false,
    "scoring": "Einzelwertung",
    "scoring_id": 689,
    "title": "Korpspokalschießen 2026",
    "unit_label": "Ringe",
    "unit_name": "Jägerkorps",
    "value": 68
   },
   {
    "competition": 643,
    "date": "2026-05-16",
    "field": 29,
    "form": "rangliste",
    "group": "e66dc464d99e5d8fe7f5dea3",
    "membership": 49620,
    "name": "Nils Probandt",
    "own": true,
    "place": 21,
    "prize_place": false,
    "scoring": "Einzelwertung",
    "scoring_id": 689,
    "title": "Korpspokalschießen 2026",
    "unit_label": "Ringe",
    "unit_name": "Schützenlust",
    "value": 74
   },
   {
    "competition": 643,
    "date": "2026-05-16",
    "field": 29,
    "form": "rangliste",
    "group": "e66dc464d99e5d8fe7f5dea3",
    "membership": 49613,
    "name": "Gregor Modellhaus",
    "own": true,
    "place": 17,
    "prize_place": false,
    "scoring": "Einzelwertung",
    "scoring_id": 689,
    "title": "Korpspokalschießen 2026",
    "unit_label": "Ringe",
    "unit_name": "Schützenlust",
    "value": 81
   },
   {
    "competition": 643,
    "date": "2026-05-16",
    "field": 29,
    "form": "rangliste",
    "group": "e66dc464d99e5d8fe7f5dea3",
    "membership": 49632,
    "name": "Oskar Beispielhoff",
    "own": true,
    "place": 2,
    "prize_place": true,
    "scoring": "Einzelwertung",
    "scoring_id": 689,
    "title": "Korpspokalschießen 2026",
    "unit_label": "Ringe",
    "unit_name": "Schützenlust",
    "value": 99
   },
   {
    "competition": 643,
    "date": "2026-05-16",
    "field": 29,
    "form": "rangliste",
    "group": "e66dc464d99e5d8fe7f5dea3",
    "membership": 49631,
    "name": "Svenja Testermann",
    "own": true,
    "place": 19,
    "prize_place": false,
    "scoring": "Einzelwertung",
    "scoring_id": 689,
    "title": "Korpspokalschießen 2026",
    "unit_label": "Ringe",
    "unit_name": "Schützenlust",
    "value": 78
   },
   {
    "competition": 643,
    "date": "2026-05-16",
    "field": 29,
    "form": "rangliste",
    "group": "e66dc464d99e5d8fe7f5dea3",
    "membership": 49652,
    "name": "Robert Fiktiwski",
    "own": true,
    "place": 13,
    "prize_place": false,
    "scoring": "Einzelwertung",
    "scoring_id": 689,
    "title": "Korpspokalschießen 2026",
    "unit_label": "Ringe",
    "unit_name": "Artilleriekorps",
    "value": 85
   },
   {
    "competition": 643,
    "date": "2026-05-16",
    "field": 29,
    "form": "rangliste",
    "group": "e66dc464d99e5d8fe7f5dea3",
    "membership": 49644,
    "name": "Gregor Platzhalter-Berg",
    "own": true,
    "place": 28,
    "prize_place": false,
    "scoring": "Einzelwertung",
    "scoring_id": 689,
    "title": "Korpspokalschießen 2026",
    "unit_label": "Ringe",
    "unit_name": "Artilleriekorps",
    "value": 70
   },
   {
    "competition": 643,
    "date": "2026-05-16",
    "field": 29,
    "form": "rangliste",
    "group": "e66dc464d99e5d8fe7f5dea3",
    "membership": 49634,
    "name": "Anke Annahmer",
    "own": true,
    "place": 13,
    "prize_place": false,
    "scoring": "Einzelwertung",
    "scoring_id": 689,
    "title": "Korpspokalschießen 2026",
    "unit_label": "Ringe",
    "unit_name": "Artilleriekorps",
    "value": 85
   },
   {
    "competition": 643,
    "date": "2026-05-16",
    "field": 29,
    "form": "rangliste",
    "group": "e66dc464d99e5d8fe7f5dea3",
    "membership": 49653,
    "name": "Nora Schablonenkamp",
    "own": true,
    "place": 25,
    "prize_place": false,
    "scoring": "Einzelwertung",
    "scoring_id": 689,
    "title": "Korpspokalschießen 2026",
    "unit_label": "Ringe",
    "unit_name": "Artilleriekorps",
    "value": 72
   },
   {
    "competition": 643,
    "date": "2026-05-16",
    "field": 29,
    "form": "rangliste",
    "group": "e66dc464d99e5d8fe7f5dea3",
    "membership": 49675,
    "name": "Gregor Erdachtberg",
    "own": true,
    "place": 3,
    "prize_place": true,
    "scoring": "Einzelwertung",
    "scoring_id": 689,
    "title": "Korpspokalschießen 2026",
    "unit_label": "Ringe",
    "unit_name": "Reiterkorps",
    "value": 97
   },
   {
    "competition": 643,
    "date": "2026-05-16",
    "field": 29,
    "form": "rangliste",
    "group": "e66dc464d99e5d8fe7f5dea3",
    "membership": 49677,
    "name": "Kurt Pseudonymer",
    "own": true,
    "place": 5,
    "prize_place": false,
    "scoring": "Einzelwertung",
    "scoring_id": 689,
    "title": "Korpspokalschießen 2026",
    "unit_label": "Ringe",
    "unit_name": "Reiterkorps",
    "value": 95
   },
   {
    "competition": 643,
    "date": "2026-05-16",
    "field": 29,
    "form": "rangliste",
    "group": "e66dc464d99e5d8fe7f5dea3",
    "membership": 49668,
    "name": "Malte Exemplarius",
    "own": true,
    "place": 17,
    "prize_place": false,
    "scoring": "Einzelwertung",
    "scoring_id": 689,
    "title": "Korpspokalschießen 2026",
    "unit_label": "Ringe",
    "unit_name": "Reiterkorps",
    "value": 81
   },
   {
    "competition": 643,
    "date": "2026-05-16",
    "field": 29,
    "form": "rangliste",
    "group": "e66dc464d99e5d8fe7f5dea3",
    "membership": 49667,
    "name": "Dennis Beispielhoff",
    "own": true,
    "place": 19,
    "prize_place": false,
    "scoring": "Einzelwertung",
    "scoring_id": 689,
    "title": "Korpspokalschießen 2026",
    "unit_label": "Ringe",
    "unit_name": "Reiterkorps",
    "value": 78
   },
   {
    "competition": 643,
    "date": "2026-05-16",
    "field": 29,
    "form": "rangliste",
    "group": "e66dc464d99e5d8fe7f5dea3",
    "membership": 49700,
    "name": "Klara Platzhalter-Berg",
    "own": true,
    "place": 5,
    "prize_place": false,
    "scoring": "Einzelwertung",
    "scoring_id": 689,
    "title": "Korpspokalschießen 2026",
    "unit_label": "Ringe",
    "unit_name": "Scheibenschützen",
    "value": 95
   },
   {
    "competition": 643,
    "date": "2026-05-16",
    "field": 29,
    "form": "rangliste",
    "group": "e66dc464d99e5d8fe7f5dea3",
    "membership": 49679,
    "name": "Frieda Schablonenkamp",
    "own": true,
    "place": 5,
    "prize_place": false,
    "scoring": "Einzelwertung",
    "scoring_id": 689,
    "title": "Korpspokalschießen 2026",
    "unit_label": "Ringe",
    "unit_name": "Scheibenschützen",
    "value": 95
   },
   {
    "competition": 643,
    "date": "2026-05-16",
    "field": 29,
    "form": "rangliste",
    "group": "e66dc464d99e5d8fe7f5dea3",
    "membership": 49685,
    "name": "Dennis Vorlagenberg",
    "own": true,
    "place": 16,
    "prize_place": false,
    "scoring": "Einzelwertung",
    "scoring_id": 689,
    "title": "Korpspokalschießen 2026",
    "unit_label": "Ringe",
    "unit_name": "Scheibenschützen",
    "value": 82
   },
   {
    "competition": 643,
    "date": "2026-05-16",
    "field": 29,
    "form": "rangliste",
    "group": "e66dc464d99e5d8fe7f5dea3",
    "membership": 49686,
    "name": "Britta Musterkötter",
    "own": true,
    "place": 21,
    "prize_place": false,
    "scoring": "Einzelwertung",
    "scoring_id": 689,
    "title": "Korpspokalschießen 2026",
    "unit_label": "Ringe",
    "unit_name": "Scheibenschützen",
    "value": 74
   },
   {
    "competition": 643,
    "date": "2026-05-16",
    "field": 29,
    "form": "rangliste",
    "group": "e66dc464d99e5d8fe7f5dea3",
    "membership": 49726,
    "name": "Rita Fiktiwski",
    "own": true,
    "place": 3,
    "prize_place": true,
    "scoring": "Einzelwertung",
    "scoring_id": 689,
    "title": "Korpspokalschießen 2026",
    "unit_label": "Ringe",
    "unit_name": "Tambourkorps Musterstadt",
    "value": 97
   },
   {
    "competition": 643,
    "date": "2026-05-16",
    "field": 29,
    "form": "rangliste",
    "group": "e66dc464d99e5d8fe7f5dea3",
    "membership": 49721,
    "name": "Jakob Schablonenkamp",
    "own": true,
    "place": 12,
    "prize_place": false,
    "scoring": "Einzelwertung",
    "scoring_id": 689,
    "title": "Korpspokalschießen 2026",
    "unit_label": "Ringe",
    "unit_name": "Tambourkorps Musterstadt",
    "value": 86
   },
   {
    "competition": 643,
    "date": "2026-05-16",
    "field": 29,
    "form": "rangliste",
    "group": "e66dc464d99e5d8fe7f5dea3",
    "membership": 49707,
    "name": "Luise Probst-Erfunden",
    "own": true,
    "place": 23,
    "prize_place": false,
    "scoring": "Einzelwertung",
    "scoring_id": 689,
    "title": "Korpspokalschießen 2026",
    "unit_label": "Ringe",
    "unit_name": "Tambourkorps Musterstadt",
    "value": 73
   },
   {
    "competition": 643,
    "date": "2026-05-16",
    "field": 29,
    "form": "rangliste",
    "group": "e66dc464d99e5d8fe7f5dea3",
    "membership": 49725,
    "name": "Frieda Schablonenkamp",
    "own": true,
    "place": 23,
    "prize_place": false,
    "scoring": "Einzelwertung",
    "scoring_id": 689,
    "title": "Korpspokalschießen 2026",
    "unit_label": "Ringe",
    "unit_name": "Tambourkorps Musterstadt",
    "value": 73
   },
   {
    "competition": 643,
    "date": "2026-05-16",
    "field": 29,
    "form": "rangliste",
    "group": "e66dc464d99e5d8fe7f5dea3",
    "membership": 49559,
    "name": "Mia Erdachtberg",
    "own": true,
    "place": 1,
    "prize_place": true,
    "scoring": "Einzelwertung",
    "scoring_id": 689,
    "title": "Korpspokalschießen 2026",
    "unit_label": "Ringe",
    "unit_name": "",
    "value": 100
   },
   {
    "competition": 642,
    "date": "2025-05-16",
    "field": 28,
    "form": "rangliste",
    "group": "e66dc464d99e5d8fe7f5dea3",
    "membership": 49538,
    "name": "Viktor Probst-Erfunden",
    "own": true,
    "place": 5,
    "prize_place": false,
    "scoring": "Einzelwertung",
    "scoring_id": 687,
    "title": "Korpspokalschießen 2025",
    "unit_label": "Ringe",
    "unit_name": "Grenadierkorps",
    "value": 89
   },
   {
    "competition": 642,
    "date": "2025-05-16",
    "field": 28,
    "form": "rangliste",
    "group": "e66dc464d99e5d8fe7f5dea3",
    "membership": 49750,
    "name": "Sonja Schreiber",
    "own": true,
    "place": 24,
    "prize_place": false,
    "scoring": "Einzelwertung",
    "scoring_id": 687,
    "title": "Korpspokalschießen 2025",
    "unit_label": "Ringe",
    "unit_name": "Grenadierkorps",
    "value": 71
   },
   {
    "competition": 642,
    "date": "2025-05-16",
    "field": 28,
    "form": "rangliste",
    "group": "e66dc464d99e5d8fe7f5dea3",
    "membership": 49530,
    "name": "Hanna Simulanski",
    "own": true,
    "place": 7,
    "prize_place": false,
    "scoring": "Einzelwertung",
    "scoring_id": 687,
    "title": "Korpspokalschießen 2025",
    "unit_label": "Ringe",
    "unit_name": "Grenadierkorps",
    "value": 87
   },
   {
    "competition": 642,
    "date": "2025-05-16",
    "field": 28,
    "form": "rangliste",
    "group": "e66dc464d99e5d8fe7f5dea3",
    "membership": 49552,
    "name": "Mia Fiktiwski",
    "own": true,
    "place": 26,
    "prize_place": false,
    "scoring": "Einzelwertung",
    "scoring_id": 687,
    "title": "Korpspokalschießen 2025",
    "unit_label": "Ringe",
    "unit_name": "Grenadierkorps",
    "value": 69
   },
   {
    "competition": 642,
    "date": "2025-05-16",
    "field": 28,
    "form": "rangliste",
    "group": "e66dc464d99e5d8fe7f5dea3",
    "membership": 49588,
    "name": "Ludwig Simulanski",
    "own": true,
    "place": 7,
    "prize_place": false,
    "scoring": "Einzelwertung",
    "scoring_id": 687,
    "title": "Korpspokalschießen 2025",
    "unit_label": "Ringe",
    "unit_name": "Jägerkorps",
    "value": 87
   },
   {
    "competition": 642,
    "date": "2025-05-16",
    "field": 28,
    "form": "rangliste",
    "group": "e66dc464d99e5d8fe7f5dea3",
    "membership": 49579,
    "name": "Gregor Platzhalter-Berg",
    "own": true,
    "place": 17,
    "prize_place": false,
    "scoring": "Einzelwertung",
    "scoring_id": 687,
    "title": "Korpspokalschießen 2025",
    "unit_label": "Ringe",
    "unit_name": "Jägerkorps",
    "value": 79
   },
   {
    "competition": 642,
    "date": "2025-05-16",
    "field": 28,
    "form": "rangliste",
    "group": "e66dc464d99e5d8fe7f5dea3",
    "membership": 49605,
    "name": "Gregor Skizzenbach",
    "own": true,
    "place": 18,
    "prize_place": false,
    "scoring": "Einzelwertung",
    "scoring_id": 687,
    "title": "Korpspokalschießen 2025",
    "unit_label": "Ringe",
    "unit_name": "Jägerkorps",
    "value": 78
   },
   {
    "competition": 642,
    "date": "2025-05-16",
    "field": 28,
    "form": "rangliste",
    "group": "e66dc464d99e5d8fe7f5dea3",
    "membership": 49581,
    "name": "Mia Musterfeld",
    "own": true,
    "place": 25,
    "prize_place": false,
    "scoring": "Einzelwertung",
    "scoring_id": 687,
    "title": "Korpspokalschießen 2025",
    "unit_label": "Ringe",
    "unit_name": "Jägerkorps",
    "value": 70
   },
   {
    "competition": 642,
    "date": "2025-05-16",
    "field": 28,
    "form": "rangliste",
    "group": "e66dc464d99e5d8fe7f5dea3",
    "membership": 49629,
    "name": "Klara Probandt",
    "own": true,
    "place": 2,
    "prize_place": true,
    "scoring": "Einzelwertung",
    "scoring_id": 687,
    "title": "Korpspokalschießen 2025",
    "unit_label": "Ringe",
    "unit_name": "Schützenlust",
    "value": 95
   },
   {
    "competition": 642,
    "date": "2025-05-16",
    "field": 28,
    "form": "rangliste",
    "group": "e66dc464d99e5d8fe7f5dea3",
    "membership": 49628,
    "name": "Ingo Schablonenkamp",
    "own": true,
    "place": 22,
    "prize_place": false,
    "scoring": "Einzelwertung",
    "scoring_id": 687,
    "title": "Korpspokalschießen 2025",
    "unit_label": "Ringe",
    "unit_name": "Schützenlust",
    "value": 74
   },
   {
    "competition": 642,
    "date": "2025-05-16",
    "field": 28,
    "form": "rangliste",
    "group": "e66dc464d99e5d8fe7f5dea3",
    "membership": 49623,
    "name": "Ida Probandt",
    "own": true,
    "place": 12,
    "prize_place": false,
    "scoring": "Einzelwertung",
    "scoring_id": 687,
    "title": "Korpspokalschießen 2025",
    "unit_label": "Ringe",
    "unit_name": "Schützenlust",
    "value": 82
   },
   {
    "competition": 642,
    "date": "2025-05-16",
    "field": 28,
    "form": "rangliste",
    "group": "e66dc464d99e5d8fe7f5dea3",
    "membership": 49617,
    "name": "Paula Ausgedachtler",
    "own": true,
    "place": 9,
    "prize_place": false,
    "scoring": "Einzelwertung",
    "scoring_id": 687,
    "title": "Korpspokalschießen 2025",
    "unit_label": "Ringe",
    "unit_name": "Schützenlust",
    "value": 85
   },
   {
    "competition": 642,
    "date": "2025-05-16",
    "field": 28,
    "form": "rangliste",
    "group": "e66dc464d99e5d8fe7f5dea3",
    "membership": 49633,
    "name": "Ida Musterkötter",
    "own": true,
    "place": 27,
    "prize_place": false,
    "scoring": "Einzelwertung",
    "scoring_id": 687,
    "title": "Korpspokalschießen 2025",
    "unit_label": "Ringe",
    "unit_name": "Artilleriekorps",
    "value": 68
   },
   {
    "competition": 642,
    "date": "2025-05-16",
    "field": 28,
    "form": "rangliste",
    "group": "e66dc464d99e5d8fe7f5dea3",
    "membership": 49637,
    "name": "Britta Probandt",
    "own": true,
    "place": 27,
    "prize_place": false,
    "scoring": "Einzelwertung",
    "scoring_id": 687,
    "title": "Korpspokalschießen 2025",
    "unit_label": "Ringe",
    "unit_name": "Artilleriekorps",
    "value": 68
   },
   {
    "competition": 642,
    "date": "2025-05-16",
    "field": 28,
    "form": "rangliste",
    "group": "e66dc464d99e5d8fe7f5dea3",
    "membership": 49636,
    "name": "Luise Ausdenk",
    "own": true,
    "place": 11,
    "prize_place": false,
    "scoring": "Einzelwertung",
    "scoring_id": 687,
    "title": "Korpspokalschießen 2025",
    "unit_label": "Ringe",
    "unit_name": "Artilleriekorps",
    "value": 83
   },
   {
    "competition": 642,
    "date": "2025-05-16",
    "field": 28,
    "form": "rangliste",
    "group": "e66dc464d99e5d8fe7f5dea3",
    "membership": 49655,
    "name": "Rita Musterkötter",
    "own": true,
    "place": 20,
    "prize_place": false,
    "scoring": "Einzelwertung",
    "scoring_id": 687,
    "title": "Korpspokalschießen 2025",
    "unit_label": "Ringe",
    "unit_name": "Artilleriekorps",
    "value": 75
   },
   {
    "competition": 642,
    "date": "2025-05-16",
    "field": 28,
    "form": "rangliste",
    "group": "e66dc464d99e5d8fe7f5dea3",
    "membership": 49662,
    "name": "Paul Entwurfner",
    "own": true,
    "place": 1,
    "prize_place": true,
    "scoring": "Einzelwertung",
    "scoring_id": 687,
    "title": "Korpspokalschießen 2025",
    "unit_label": "Ringe",
    "unit_name": "Reiterkorps",
    "value": 98
   },
   {
    "competition": 642,
    "date": "2025-05-16",
    "field": 28,
    "form": "rangliste",
    "group": "e66dc464d99e5d8fe7f5dea3",
    "membership": 49673,
    "name": "Eva Musterkötter",
    "own": true,
    "place": 2,
    "prize_place": true,
    "scoring": "Einzelwertung",
    "scoring_id": 687,
    "title": "Korpspokalschießen 2025",
    "unit_label": "Ringe",
    "unit_name": "Reiterkorps",
    "value": 95
   },
   {
    "competition": 642,
    "date": "2025-05-16",
    "field": 28,
    "form": "rangliste",
    "group": "e66dc464d99e5d8fe7f5dea3",
    "membership": 49661,
    "name": "Sven Exemplarius",
    "own": true,
    "place": 19,
    "prize_place": false,
    "scoring": "Einzelwertung",
    "scoring_id": 687,
    "title": "Korpspokalschießen 2025",
    "unit_label": "Ringe",
    "unit_name": "Reiterkorps",
    "value": 76
   },
   {
    "competition": 642,
    "date": "2025-05-16",
    "field": 28,
    "form": "rangliste",
    "group": "e66dc464d99e5d8fe7f5dea3",
    "membership": 49666,
    "name": "Timo Probandt",
    "own": true,
    "place": 20,
    "prize_place": false,
    "scoring": "Einzelwertung",
    "scoring_id": 687,
    "title": "Korpspokalschießen 2025",
    "unit_label": "Ringe",
    "unit_name": "Reiterkorps",
    "value": 75
   },
   {
    "competition": 642,
    "date": "2025-05-16",
    "field": 28,
    "form": "rangliste",
    "group": "e66dc464d99e5d8fe7f5dea3",
    "membership": 49686,
    "name": "Britta Musterkötter",
    "own": true,
    "place": 12,
    "prize_place": false,
    "scoring": "Einzelwertung",
    "scoring_id": 687,
    "title": "Korpspokalschießen 2025",
    "unit_label": "Ringe",
    "unit_name": "Scheibenschützen",
    "value": 82
   },
   {
    "competition": 642,
    "date": "2025-05-16",
    "field": 28,
    "form": "rangliste",
    "group": "e66dc464d99e5d8fe7f5dea3",
    "membership": 49682,
    "name": "Anke Simulanski",
    "own": true,
    "place": 12,
    "prize_place": false,
    "scoring": "Einzelwertung",
    "scoring_id": 687,
    "title": "Korpspokalschießen 2025",
    "unit_label": "Ringe",
    "unit_name": "Scheibenschützen",
    "value": 82
   },
   {
    "competition": 642,
    "date": "2025-05-16",
    "field": 28,
    "form": "rangliste",
    "group": "e66dc464d99e5d8fe7f5dea3",
    "membership": 49702,
    "name": "Felix Platzhalter-Berg",
    "own": true,
    "place": 6,
    "prize_place": false,
    "scoring": "Einzelwertung",
    "scoring_id": 687,
    "title": "Korpspokalschießen 2025",
    "unit_label": "Ringe",
    "unit_name": "Scheibenschützen",
    "value": 88
   },
   {
    "competition": 642,
    "date": "2025-05-16",
    "field": 28,
    "form": "rangliste",
    "group": "e66dc464d99e5d8fe7f5dea3",
    "membership": 49683,
    "name": "Ulrich Vorlagenberg",
    "own": true,
    "place": 22,
    "prize_place": false,
    "scoring": "Einzelwertung",
    "scoring_id": 687,
    "title": "Korpspokalschießen 2025",
    "unit_label": "Ringe",
    "unit_name": "Scheibenschützen",
    "value": 74
   },
   {
    "competition": 642,
    "date": "2025-05-16",
    "field": 28,
    "form": "rangliste",
    "group": "e66dc464d99e5d8fe7f5dea3",
    "membership": 49719,
    "name": "Klara Beispielhoff",
    "own": true,
    "place": 15,
    "prize_place": false,
    "scoring": "Einzelwertung",
    "scoring_id": 687,
    "title": "Korpspokalschießen 2025",
    "unit_label": "Ringe",
    "unit_name": "Tambourkorps Musterstadt",
    "value": 81
   },
   {
    "competition": 642,
    "date": "2025-05-16",
    "field": 28,
    "form": "rangliste",
    "group": "e66dc464d99e5d8fe7f5dea3",
    "membership": 49727,
    "name": "Julia Probst-Erfunden",
    "own": true,
    "place": 10,
    "prize_place": false,
    "scoring": "Einzelwertung",
    "scoring_id": 687,
    "title": "Korpspokalschießen 2025",
    "unit_label": "Ringe",
    "unit_name": "Tambourkorps Musterstadt",
    "value": 84
   },
   {
    "competition": 642,
    "date": "2025-05-16",
    "field": 28,
    "form": "rangliste",
    "group": "e66dc464d99e5d8fe7f5dea3",
    "membership": 49726,
    "name": "Rita Fiktiwski",
    "own": true,
    "place": 4,
    "prize_place": false,
    "scoring": "Einzelwertung",
    "scoring_id": 687,
    "title": "Korpspokalschießen 2025",
    "unit_label": "Ringe",
    "unit_name": "Tambourkorps Musterstadt",
    "value": 91
   },
   {
    "competition": 642,
    "date": "2025-05-16",
    "field": 28,
    "form": "rangliste",
    "group": "e66dc464d99e5d8fe7f5dea3",
    "membership": 49718,
    "name": "Gregor Modellhaus",
    "own": true,
    "place": 16,
    "prize_place": false,
    "scoring": "Einzelwertung",
    "scoring_id": 687,
    "title": "Korpspokalschießen 2025",
    "unit_label": "Ringe",
    "unit_name": "Tambourkorps Musterstadt",
    "value": 80
   }
  ],
  "selected_group": {
   "counted_shots": 10,
   "higher_better": true,
   "id": "e66dc464d99e5d8fe7f5dea3",
   "is_rings": true,
   "label": "Luftgewehr · Einzelwertung · 10 Schuss · Ringe",
   "maximum": null,
   "method": "frei",
   "unit_label": "Ringe"
  },
  "summary": {
   "awards": 1,
   "competitions": 2,
   "guests": 0,
   "members": 54,
   "not_counted": {
    "absent": 0,
    "out_of_competition": 0
   },
   "podiums": 7,
   "prizes": 0,
   "starts": 57,
   "wins": 2
  },
  "years": [
   2026,
   2025
  ]
 }
]
