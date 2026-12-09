// Erzeugt von scripts/feldabgleich.mjs aus backend/config/feldabgleich, nicht von Hand ändern.
// Echte Antworten des Servers (Demoverein, erfundene Daten). Meldet die Typprüfung
// hier einen Fehler, passen Server und Typ nicht zusammen: den Typ in
// src/api/billing.ts anpassen (oder den Server).
import type { AgeRate, BillingOverview, BillingSettings, DunningLevel, FeeRateRow, FeeRun, Invoice, InvoiceRow, Mandate, Page, WorkHourBalance } from '../../api/billing.ts'

export const altersstufen: (AgeRate[])[] = [
 [
  {
   "amount": null,
   "discount_percent": "50.00",
   "id": 4,
   "max_age": 17,
   "member_type": 268,
   "member_type_name": "Jungschütze",
   "min_age": 6,
   "name": "Schüler"
  },
  {
   "amount": "20.00",
   "discount_percent": null,
   "id": 3,
   "max_age": 120,
   "member_type": 265,
   "member_type_name": "aktiv",
   "min_age": 80,
   "name": "Senioren"
  }
 ]
]

export const arbeitsstunden: (WorkHourBalance)[] = [
 {
  "label": "2026",
  "people": [
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 13935,
    "missing": "10.00",
    "name": "Annahmer, Anke",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 14021,
    "missing": "10.00",
    "name": "Annahmer, Carsten",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 13890,
    "missing": "10.00",
    "name": "Annahmer, Dennis",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "Jungschütze",
    "membership": 13840,
    "missing": "10.00",
    "name": "Annahmer, Emil",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "passiv",
    "membership": 13925,
    "missing": "10.00",
    "name": "Annahmer, Hannes",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 13844,
    "missing": "10.00",
    "name": "Annahmer, Jakob",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 13944,
    "missing": "10.00",
    "name": "Annahmer, Kurt",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 13899,
    "missing": "10.00",
    "name": "Annahmer, Nils",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 13873,
    "missing": "10.00",
    "name": "Annahmer, Ulrich",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 13874,
    "missing": "10.00",
    "name": "Annahmer, Ulrich",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 13950,
    "missing": "10.00",
    "name": "Annahmer, Viktor",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 14016,
    "missing": "10.00",
    "name": "Annahmer, Viktor",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "Jungschütze",
    "membership": 13893,
    "missing": "10.00",
    "name": "Ausdenk, Bruno",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 13877,
    "missing": "10.00",
    "name": "Ausdenk, Felix",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 13849,
    "missing": "10.00",
    "name": "Ausdenk, Greta",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 13937,
    "missing": "10.00",
    "name": "Ausdenk, Luise",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "passiv",
    "membership": 13850,
    "missing": "10.00",
    "name": "Ausgedachtler, Albert",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 13843,
    "missing": "10.00",
    "name": "Ausgedachtler, Carsten",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 13892,
    "missing": "10.00",
    "name": "Ausgedachtler, Carsten",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 13948,
    "missing": "10.00",
    "name": "Ausgedachtler, Dennis",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 14012,
    "missing": "10.00",
    "name": "Ausgedachtler, Hanna",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 13887,
    "missing": "10.00",
    "name": "Ausgedachtler, Hannes",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 14002,
    "missing": "10.00",
    "name": "Ausgedachtler, Hannes",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 13876,
    "missing": "10.00",
    "name": "Ausgedachtler, Klara",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 14006,
    "missing": "10.00",
    "name": "Ausgedachtler, Kurt",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "passiv",
    "membership": 14034,
    "missing": "10.00",
    "name": "Ausgedachtler, Sven",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "Jungschütze",
    "membership": 13838,
    "missing": "10.00",
    "name": "Ausgedachtler, Walter",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 14029,
    "missing": "10.00",
    "name": "Beispielhoff, Bruno",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 13968,
    "missing": "10.00",
    "name": "Beispielhoff, Dennis",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 13915,
    "missing": "10.00",
    "name": "Beispielhoff, Frieda",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "Jungschütze",
    "membership": 13901,
    "missing": "10.00",
    "name": "Beispielhoff, Hannes",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "passiv",
    "membership": 13991,
    "missing": "10.00",
    "name": "Beispielhoff, Klara",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 14020,
    "missing": "10.00",
    "name": "Beispielhoff, Klara",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 13852,
    "missing": "10.00",
    "name": "Beispielhoff, Nora",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 13933,
    "missing": "10.00",
    "name": "Beispielhoff, Oskar",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "passiv",
    "membership": 14038,
    "missing": "10.00",
    "name": "Beispielhoff, Robert",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "passiv",
    "membership": 13920,
    "missing": "10.00",
    "name": "Beispielhoff, Yannick",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "passiv",
    "membership": 14048,
    "missing": "10.00",
    "name": "Entwurfner, Anke",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "passiv",
    "membership": 14013,
    "missing": "10.00",
    "name": "Entwurfner, Carsten",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "passiv",
    "membership": 13943,
    "missing": "10.00",
    "name": "Entwurfner, Nils",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 13835,
    "missing": "10.00",
    "name": "Entwurfner, Oskar",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 13963,
    "missing": "10.00",
    "name": "Entwurfner, Paul",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 13911,
    "missing": "10.00",
    "name": "Entwurfner, Rita",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "passiv",
    "membership": 14017,
    "missing": "10.00",
    "name": "Entwurfner, Sven",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 13875,
    "missing": "10.00",
    "name": "Entwurfner, Ulrich",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 13860,
    "missing": "10.00",
    "name": "Erdachtberg, Mia",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "passiv",
    "membership": 13917,
    "missing": "10.00",
    "name": "Exemplarius, Felix",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 13896,
    "missing": "10.00",
    "name": "Exemplarius, Hanna",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 13993,
    "missing": "10.00",
    "name": "Exemplarius, Hanna",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "passiv",
    "membership": 13845,
    "missing": "10.00",
    "name": "Exemplarius, Hannes",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "Ehrenmitglied",
    "membership": 14037,
    "missing": "10.00",
    "name": "Exemplarius, Jakob",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "passiv",
    "membership": 13969,
    "missing": "10.00",
    "name": "Exemplarius, Malte",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 13962,
    "missing": "10.00",
    "name": "Exemplarius, Sven",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 13975,
    "missing": "10.00",
    "name": "Fiktiwski, Bruno",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 13885,
    "missing": "10.00",
    "name": "Fiktiwski, Carsten",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 13905,
    "missing": "10.00",
    "name": "Fiktiwski, Dana",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "passiv",
    "membership": 13955,
    "missing": "10.00",
    "name": "Fiktiwski, Felix",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 14004,
    "missing": "10.00",
    "name": "Fiktiwski, Ingo",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 14033,
    "missing": "10.00",
    "name": "Fiktiwski, Jakob",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 13853,
    "missing": "10.00",
    "name": "Fiktiwski, Mia",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 13953,
    "missing": "10.00",
    "name": "Fiktiwski, Robert",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 13895,
    "missing": "10.00",
    "name": "Fiktiwski, Viktor",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 14050,
    "missing": "10.00",
    "name": "Kassenprüfer, Karl",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 13913,
    "missing": "10.00",
    "name": "Modellhaus, Albert",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 13999,
    "missing": "10.00",
    "name": "Modellhaus, Carsten",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 13914,
    "missing": "10.00",
    "name": "Modellhaus, Gregor",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 14019,
    "missing": "10.00",
    "name": "Modellhaus, Gregor",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "Jungschütze",
    "membership": 13971,
    "missing": "10.00",
    "name": "Modellhaus, Hannes",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 13923,
    "missing": "10.00",
    "name": "Modellhaus, Ingo",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 14023,
    "missing": "10.00",
    "name": "Modellhaus, Oskar",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "passiv",
    "membership": 14046,
    "missing": "10.00",
    "name": "Modellhaus, Robert",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 14014,
    "missing": "10.00",
    "name": "Modellhaus, Viktor",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 13856,
    "missing": "10.00",
    "name": "Musterfeld, Britta",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 13927,
    "missing": "10.00",
    "name": "Musterfeld, Britta",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 13928,
    "missing": "10.00",
    "name": "Musterfeld, Carsten",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 13931,
    "missing": "10.00",
    "name": "Musterfeld, Felix",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "passiv",
    "membership": 13919,
    "missing": "10.00",
    "name": "Musterfeld, Greta",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 13987,
    "missing": "10.00",
    "name": "Musterkötter, Britta",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "Jungschütze",
    "membership": 13992,
    "missing": "10.00",
    "name": "Musterkötter, Carsten",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 13974,
    "missing": "10.00",
    "name": "Musterkötter, Eva",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 13894,
    "missing": "10.00",
    "name": "Musterkötter, Julia",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "passiv",
    "membership": 14047,
    "missing": "10.00",
    "name": "Musterkötter, Kurt",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 13881,
    "missing": "10.00",
    "name": "Musterkötter, Malte",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 13936,
    "missing": "10.00",
    "name": "Musterkötter, Malte",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 13851,
    "missing": "10.00",
    "name": "Musterkötter, Nils",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 13964,
    "missing": "10.00",
    "name": "Musterkötter, Nils",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 13900,
    "missing": "10.00",
    "name": "Musterkötter, Nora",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 13956,
    "missing": "10.00",
    "name": "Musterkötter, Rita",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "Ehrenmitglied",
    "membership": 14042,
    "missing": "10.00",
    "name": "Platzhalter-Berg, Anke",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 13957,
    "missing": "10.00",
    "name": "Platzhalter-Berg, Emil",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 14003,
    "missing": "10.00",
    "name": "Platzhalter-Berg, Felix",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "passiv",
    "membership": 13880,
    "missing": "10.00",
    "name": "Platzhalter-Berg, Gregor",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 13945,
    "missing": "10.00",
    "name": "Platzhalter-Berg, Gregor",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 14001,
    "missing": "10.00",
    "name": "Platzhalter-Berg, Klara",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 13902,
    "missing": "10.00",
    "name": "Platzhalter-Berg, Malte",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "passiv",
    "membership": 14007,
    "missing": "10.00",
    "name": "Platzhalter-Berg, Viktor",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 13830,
    "missing": "10.00",
    "name": "Platzhalter-Berg, Walter",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 13846,
    "missing": "10.00",
    "name": "Probandt, Albert",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 13938,
    "missing": "10.00",
    "name": "Probandt, Britta",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "passiv",
    "membership": 13834,
    "missing": "10.00",
    "name": "Probandt, Eva",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "passiv",
    "membership": 14041,
    "missing": "10.00",
    "name": "Probandt, Hannes",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 13924,
    "missing": "10.00",
    "name": "Probandt, Ida",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 13908,
    "missing": "10.00",
    "name": "Probandt, Ingo",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 13888,
    "missing": "10.00",
    "name": "Probandt, Klara",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 13930,
    "missing": "10.00",
    "name": "Probandt, Klara",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 13921,
    "missing": "10.00",
    "name": "Probandt, Nils",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 13967,
    "missing": "10.00",
    "name": "Probandt, Timo",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 13909,
    "missing": "10.00",
    "name": "Probandt, Ulrich",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "Ehrenmitglied",
    "membership": 14040,
    "missing": "10.00",
    "name": "Probst-Erfunden, Dennis",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 14028,
    "missing": "10.00",
    "name": "Probst-Erfunden, Julia",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 14008,
    "missing": "10.00",
    "name": "Probst-Erfunden, Luise",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "passiv",
    "membership": 13982,
    "missing": "10.00",
    "name": "Probst-Erfunden, Malte",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 13952,
    "missing": "10.00",
    "name": "Probst-Erfunden, Nils",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 13839,
    "missing": "10.00",
    "name": "Probst-Erfunden, Viktor",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 13836,
    "missing": "10.00",
    "name": "Pseudonymer, Albert",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "passiv",
    "membership": 14043,
    "missing": "10.00",
    "name": "Pseudonymer, Albert",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 13842,
    "missing": "10.00",
    "name": "Pseudonymer, Jakob",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 13978,
    "missing": "10.00",
    "name": "Pseudonymer, Kurt",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "passiv",
    "membership": 13995,
    "missing": "10.00",
    "name": "Pseudonymer, Rita",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 13848,
    "missing": "10.00",
    "name": "Pseudonymer, Viktor",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 13981,
    "missing": "10.00",
    "name": "Pseudonymer, Yannick",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 13965,
    "missing": "10.00",
    "name": "Schablonenkamp, Carsten",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 13980,
    "missing": "10.00",
    "name": "Schablonenkamp, Frieda",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 13985,
    "missing": "10.00",
    "name": "Schablonenkamp, Gregor",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "Jungschütze",
    "membership": 13929,
    "missing": "10.00",
    "name": "Schablonenkamp, Ingo",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 13833,
    "missing": "10.00",
    "name": "Schablonenkamp, Jakob",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "passiv",
    "membership": 14022,
    "missing": "10.00",
    "name": "Schablonenkamp, Jakob",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "passiv",
    "membership": 13916,
    "missing": "10.00",
    "name": "Schablonenkamp, Ludwig",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 13940,
    "missing": "10.00",
    "name": "Schablonenkamp, Ludwig",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 13878,
    "missing": "10.00",
    "name": "Schablonenkamp, Mia",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "passiv",
    "membership": 14039,
    "missing": "10.00",
    "name": "Schablonenkamp, Oskar",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 13884,
    "missing": "10.00",
    "name": "Schablonenkamp, Theresa",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 14051,
    "missing": "10.00",
    "name": "Schreiber, Sonja",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 14024,
    "missing": "10.00",
    "name": "Simulanski, Albert",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 13983,
    "missing": "10.00",
    "name": "Simulanski, Anke",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 13910,
    "missing": "10.00",
    "name": "Simulanski, Bruno",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "passiv",
    "membership": 13949,
    "missing": "10.00",
    "name": "Simulanski, Carsten",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 13903,
    "missing": "10.00",
    "name": "Simulanski, Emil",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "passiv",
    "membership": 14000,
    "missing": "10.00",
    "name": "Simulanski, Emil",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "passiv",
    "membership": 14036,
    "missing": "10.00",
    "name": "Simulanski, Emil",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 13897,
    "missing": "10.00",
    "name": "Simulanski, Felix",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 13831,
    "missing": "10.00",
    "name": "Simulanski, Hanna",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "passiv",
    "membership": 13960,
    "missing": "10.00",
    "name": "Simulanski, Hannes",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 13990,
    "missing": "10.00",
    "name": "Simulanski, Hannes",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 13889,
    "missing": "10.00",
    "name": "Simulanski, Ludwig",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 13973,
    "missing": "10.00",
    "name": "Simulanski, Sven",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 13855,
    "missing": "10.00",
    "name": "Simulanski, Viktor",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 13898,
    "missing": "10.00",
    "name": "Skizzenbach, Bruno",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "Jungschütze",
    "membership": 13857,
    "missing": "10.00",
    "name": "Skizzenbach, Felix",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "Ehrenmitglied",
    "membership": 14044,
    "missing": "10.00",
    "name": "Skizzenbach, Timo",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 13997,
    "missing": "10.00",
    "name": "Testermann, Gregor",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 13951,
    "missing": "10.00",
    "name": "Testermann, Hannes",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 14011,
    "missing": "10.00",
    "name": "Testermann, Klara",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 13912,
    "missing": "10.00",
    "name": "Testermann, Nils",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 14010,
    "missing": "10.00",
    "name": "Testermann, Nora",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 13886,
    "missing": "10.00",
    "name": "Testermann, Oskar",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 13966,
    "missing": "10.00",
    "name": "Testermann, Paula",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 13932,
    "missing": "10.00",
    "name": "Testermann, Svenja",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 13994,
    "missing": "10.00",
    "name": "Testermann, Walter",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 13986,
    "missing": "10.00",
    "name": "Vorlagenberg, Dennis",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 13907,
    "missing": "10.00",
    "name": "Vorlagenberg, Klara",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "passiv",
    "membership": 14035,
    "missing": "10.00",
    "name": "Vorlagenberg, Ludwig",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "Jungschütze",
    "membership": 13904,
    "missing": "10.00",
    "name": "Vorlagenberg, Luise",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 13996,
    "missing": "10.00",
    "name": "Vorlagenberg, Sven",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 13984,
    "missing": "10.00",
    "name": "Vorlagenberg, Ulrich",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 14049,
    "missing": "10.00",
    "name": "Vorstand, Vera",
    "required": "10.00"
   },
   {
    "amount": "90.00",
    "done": "4.00",
    "member_type": "aktiv",
    "membership": 13863,
    "missing": "6.00",
    "name": "Beispielhoff, Ludwig",
    "required": "10.00"
   },
   {
    "amount": "90.00",
    "done": "4.00",
    "member_type": "passiv",
    "membership": 13866,
    "missing": "6.00",
    "name": "Beispielhoff, Paul",
    "required": "10.00"
   },
   {
    "amount": "90.00",
    "done": "4.00",
    "member_type": "aktiv",
    "membership": 13864,
    "missing": "6.00",
    "name": "Exemplarius, Robert",
    "required": "10.00"
   },
   {
    "amount": "90.00",
    "done": "4.00",
    "member_type": "aktiv",
    "membership": 13869,
    "missing": "6.00",
    "name": "Exemplarius, Sven",
    "required": "10.00"
   },
   {
    "amount": "90.00",
    "done": "4.00",
    "member_type": "aktiv",
    "membership": 13862,
    "missing": "6.00",
    "name": "Modellhaus, Nils",
    "required": "10.00"
   },
   {
    "amount": "90.00",
    "done": "4.00",
    "member_type": "aktiv",
    "membership": 13871,
    "missing": "6.00",
    "name": "Musterkötter, Sven",
    "required": "10.00"
   },
   {
    "amount": "90.00",
    "done": "4.00",
    "member_type": "passiv",
    "membership": 13870,
    "missing": "6.00",
    "name": "Probandt, Timo",
    "required": "10.00"
   },
   {
    "amount": "90.00",
    "done": "4.00",
    "member_type": "aktiv",
    "membership": 13861,
    "missing": "6.00",
    "name": "Probst-Erfunden, Nils",
    "required": "10.00"
   },
   {
    "amount": "90.00",
    "done": "4.00",
    "member_type": "aktiv",
    "membership": 13865,
    "missing": "6.00",
    "name": "Pseudonymer, Dennis",
    "required": "10.00"
   },
   {
    "amount": "90.00",
    "done": "4.00",
    "member_type": "passiv",
    "membership": 13872,
    "missing": "6.00",
    "name": "Skizzenbach, Ludwig",
    "required": "10.00"
   },
   {
    "amount": "90.00",
    "done": "4.00",
    "member_type": "aktiv",
    "membership": 13868,
    "missing": "6.00",
    "name": "Vorlagenberg, Oskar",
    "required": "10.00"
   }
  ],
  "total": "25890.00",
  "year": 2026
 }
]

export const beitraege: (FeeRateRow[])[] = [
 [
  {
   "active": true,
   "amount": "60.00",
   "member_type": 265,
   "name": "aktiv"
  },
  {
   "active": false,
   "amount": "30.00",
   "member_type": 266,
   "name": "passiv"
  },
  {
   "active": false,
   "amount": "0.00",
   "member_type": 267,
   "name": "Ehrenmitglied"
  },
  {
   "active": true,
   "amount": "20.00",
   "member_type": 268,
   "name": "Jungschütze"
  }
 ]
]

export const einstellungen: (BillingSettings)[] = [
 {
  "account": 190,
  "accounts": [
   {
    "has_iban": true,
    "id": 190,
    "kind": "bank",
    "name": "Girokonto"
   },
   {
    "has_iban": false,
    "id": 191,
    "kind": "cash",
    "name": "Barkasse"
   },
   {
    "has_iban": true,
    "id": 192,
    "kind": "savings",
    "name": "Sparkonto Rücklage"
   }
  ],
  "can_edit": true,
  "categories": [
   {
    "id": 745,
    "name": "Mitgliedsbeiträge"
   },
   {
    "id": 748,
    "name": "Schützenfest Festzelt"
   },
   {
    "id": 749,
    "name": "Schützenfest Getränke"
   },
   {
    "id": 746,
    "name": "Spenden"
   },
   {
    "id": 747,
    "name": "Zinsen"
   }
  ],
  "category": 745,
  "club_base_amount": null,
  "club_rate_active": null,
  "club_rate_passive": null,
  "clubs": [],
  "creditor_id": "DE98ZZZ09999999999",
  "current_year": 2026,
  "department_label": "Korps",
  "department_label_plural": "Korps",
  "department_terms": {
   "Akk": "Das Korps",
   "Beim": "Beim Korps",
   "Beim_anderen": "Beim anderen Korps",
   "Dat": "Dem Korps",
   "Deinem": "Deinem Korps",
   "Deinen": "Dein Korps",
   "Deines": "Deines des Korps",
   "Den_anderen": "Das andere Korps",
   "Der_andere": "Das andere Korps",
   "Diese": "Dieses Korps",
   "Diesem": "Diesem Korps",
   "Diesen": "Dieses Korps",
   "Dieses": "Dieses des Korps",
   "Ein": "Ein Korps",
   "Ein_anderer": "Ein anderes Korps",
   "Einem": "Einem Korps",
   "Einem_anderen": "Einem anderen Korps",
   "Einen": "Ein Korps",
   "Einen_anderen": "Ein anderes Korps",
   "Eines": "Eines des Korps",
   "Eines_anderen": "Eines anderen des Korps",
   "Gen": "Des des Korps",
   "Ihrem": "Ihrem Korps",
   "Ihren": "Ihr Korps",
   "Ihres": "Ihres des Korps",
   "Im": "Im Korps",
   "Kein": "Kein Korps",
   "Nom": "Das Korps",
   "Pl": "Korps",
   "Pl_dat": "Korps",
   "Sg": "Korps",
   "Sg_gen": "Des Korps",
   "Unser": "Unser Korps",
   "Vom": "Vom Korps",
   "Zum": "Zum Korps",
   "adj": "es",
   "akk": "das Korps",
   "beim": "beim Korps",
   "beim_anderen": "beim anderen Korps",
   "dat": "dem Korps",
   "deinem": "deinem Korps",
   "deinen": "dein Korps",
   "deines": "deines des Korps",
   "den_anderen": "das andere Korps",
   "der_andere": "das andere Korps",
   "diese": "dieses Korps",
   "diesem": "diesem Korps",
   "diesen": "dieses Korps",
   "dieses": "dieses des Korps",
   "dv_Akk": "Den Dachverband",
   "dv_Beim": "Beim Dachverband",
   "dv_Beim_anderen": "Beim anderen Dachverband",
   "dv_Dat": "Dem Dachverband",
   "dv_Deinem": "Deinem Dachverband",
   "dv_Deinen": "Deinen Dachverband",
   "dv_Deines": "Deines Dachverbands",
   "dv_Den_anderen": "Den anderen Dachverband",
   "dv_Der_andere": "Der andere Dachverband",
   "dv_Diese": "Dieser Dachverband",
   "dv_Diesem": "Diesem Dachverband",
   "dv_Diesen": "Diesen Dachverband",
   "dv_Dieses": "Dieses Dachverbands",
   "dv_Ein": "Ein Dachverband",
   "dv_Ein_anderer": "Ein anderer Dachverband",
   "dv_Einem": "Einem Dachverband",
   "dv_Einem_anderen": "Einem anderen Dachverband",
   "dv_Einen": "Einen Dachverband",
   "dv_Einen_anderen": "Einen anderen Dachverband",
   "dv_Eines": "Eines Dachverbands",
   "dv_Eines_anderen": "Eines anderen Dachverbands",
   "dv_Gen": "Des Dachverbands",
   "dv_Ihrem": "Ihrem Dachverband",
   "dv_Ihren": "Ihren Dachverband",
   "dv_Ihres": "Ihres Dachverbands",
   "dv_Im": "Im Dachverband",
   "dv_Kein": "Kein Dachverband",
   "dv_Nom": "Der Dachverband",
   "dv_Sg": "Dachverband",
   "dv_Sg_gen": "Dachverbands",
   "dv_Unser": "Unser Dachverband",
   "dv_Vom": "Vom Dachverband",
   "dv_Zum": "Zum Dachverband",
   "dv_adj": "er",
   "dv_akk": "den Dachverband",
   "dv_beim": "beim Dachverband",
   "dv_beim_anderen": "beim anderen Dachverband",
   "dv_dat": "dem Dachverband",
   "dv_deinem": "deinem Dachverband",
   "dv_deinen": "deinen Dachverband",
   "dv_deines": "deines Dachverbands",
   "dv_den_anderen": "den anderen Dachverband",
   "dv_der_andere": "der andere Dachverband",
   "dv_diese": "dieser Dachverband",
   "dv_diesem": "diesem Dachverband",
   "dv_diesen": "diesen Dachverband",
   "dv_dieses": "dieses Dachverbands",
   "dv_ein": "ein Dachverband",
   "dv_ein_anderer": "ein anderer Dachverband",
   "dv_einem": "einem Dachverband",
   "dv_einem_anderen": "einem anderen Dachverband",
   "dv_einen": "einen Dachverband",
   "dv_einen_anderen": "einen anderen Dachverband",
   "dv_eines": "eines Dachverbands",
   "dv_eines_anderen": "eines anderen Dachverbands",
   "dv_gen": "des Dachverbands",
   "dv_gender": "m",
   "dv_has": "",
   "dv_ihrem": "ihrem Dachverband",
   "dv_ihren": "ihren Dachverband",
   "dv_ihres": "ihres Dachverbands",
   "dv_im": "im Dachverband",
   "dv_kein": "kein Dachverband",
   "dv_nom": "der Dachverband",
   "dv_sg": "Dachverband",
   "dv_sg_gen": "Dachverbands",
   "dv_unser": "unser Dachverband",
   "dv_vom": "vom Dachverband",
   "dv_zum": "zum Dachverband",
   "e_Akk": "Den Verein",
   "e_Beim": "Beim Verein",
   "e_Beim_anderen": "Beim anderen Verein",
   "e_Dat": "Dem Verein",
   "e_Deinem": "Deinem Verein",
   "e_Deinen": "Deinen Verein",
   "e_Deines": "Deines Vereins",
   "e_Den_anderen": "Den anderen Verein",
   "e_Der_andere": "Der andere Verein",
   "e_Diese": "Dieser Verein",
   "e_Diesem": "Diesem Verein",
   "e_Diesen": "Diesen Verein",
   "e_Dieses": "Dieses Vereins",
   "e_Ein": "Ein Verein",
   "e_Ein_anderer": "Ein anderer Verein",
   "e_Einem": "Einem Verein",
   "e_Einem_anderen": "Einem anderen Verein",
   "e_Einen": "Einen Verein",
   "e_Einen_anderen": "Einen anderen Verein",
   "e_Eines": "Eines Vereins",
   "e_Eines_anderen": "Eines anderen Vereins",
   "e_Gen": "Des Vereins",
   "e_Ihrem": "Ihrem Verein",
   "e_Ihren": "Ihren Verein",
   "e_Ihres": "Ihres Vereins",
   "e_Im": "Im Verein",
   "e_Kein": "Kein Verein",
   "e_Nom": "Der Verein",
   "e_Pl": "Vereine",
   "e_Pl_dat": "Vereinen",
   "e_Sg": "Verein",
   "e_Sg_gen": "Vereins",
   "e_Unser": "Unser Verein",
   "e_Vom": "Vom Verein",
   "e_Zum": "Zum Verein",
   "e_adj": "er",
   "e_akk": "den Verein",
   "e_beim": "beim Verein",
   "e_beim_anderen": "beim anderen Verein",
   "e_dat": "dem Verein",
   "e_deinem": "deinem Verein",
   "e_deinen": "deinen Verein",
   "e_deines": "deines Vereins",
   "e_den_anderen": "den anderen Verein",
   "e_der_andere": "der andere Verein",
   "e_diese": "dieser Verein",
   "e_diesem": "diesem Verein",
   "e_diesen": "diesen Verein",
   "e_dieses": "dieses Vereins",
   "e_ein": "ein Verein",
   "e_ein_anderer": "ein anderer Verein",
   "e_einem": "einem Verein",
   "e_einem_anderen": "einem anderen Verein",
   "e_einen": "einen Verein",
   "e_einen_anderen": "einen anderen Verein",
   "e_eines": "eines Vereins",
   "e_eines_anderen": "eines anderen Vereins",
   "e_gen": "des Vereins",
   "e_gender": "m",
   "e_ihrem": "ihrem Verein",
   "e_ihren": "ihren Verein",
   "e_ihres": "ihres Vereins",
   "e_im": "im Verein",
   "e_kein": "kein Verein",
   "e_nom": "der Verein",
   "e_pl": "Vereine",
   "e_pl_dat": "Vereinen",
   "e_sg": "Verein",
   "e_sg_gen": "Vereins",
   "e_unser": "unser Verein",
   "e_vom": "vom Verein",
   "e_zum": "zum Verein",
   "ein": "ein Korps",
   "ein_anderer": "ein anderes Korps",
   "einem": "einem Korps",
   "einem_anderen": "einem anderen Korps",
   "einen": "ein Korps",
   "einen_anderen": "ein anderes Korps",
   "eines": "eines des Korps",
   "eines_anderen": "eines anderen des Korps",
   "gen": "des des Korps",
   "gender": "n",
   "ihrem": "ihrem Korps",
   "ihren": "ihr Korps",
   "ihres": "ihres des Korps",
   "im": "im Korps",
   "kein": "kein Korps",
   "nom": "das Korps",
   "pl": "Korps",
   "pl_dat": "Korps",
   "sg": "Korps",
   "sg_gen": "des Korps",
   "unser": "unser Korps",
   "vom": "vom Korps",
   "zum": "zum Korps"
  },
  "due_days": 14,
  "einvoice_contact": "",
  "einvoice_email": "",
  "einvoice_iban": "DE14123456780000004711",
  "einvoice_identifier": "",
  "einvoice_members": false,
  "einvoice_phone": "",
  "einvoice_seller": {
   "address_extra": "",
   "city": "Musterstadt",
   "contact": "Vera Vorstand",
   "country": "DE",
   "email": "vorstand@sv-musterstadt.test",
   "endpoint_id": "",
   "endpoint_scheme": "EM",
   "identifier": "Amtsgericht Musterstadt (erfunden) VR 0003",
   "name": "Schützenverein Musterstadt 1823 e.V.",
   "phone": "01234 000003",
   "postcode": "12345",
   "street": "Am Schützenplatz 3",
   "tax_number": "123/456/78901",
   "vat_id": ""
  },
  "footer_text": "",
  "intro_text": "wir berechnen Ihnen den Mitgliedsbeitrag wie folgt:",
  "keeps_members": true,
  "org_type": "club",
  "periods": {
   "2025": [
    {
     "end": "2025-12-31",
     "index": 1,
     "label": "2025",
     "start": "2025-01-01"
    }
   ],
   "2026": [
    {
     "end": "2026-12-31",
     "index": 1,
     "label": "2026",
     "start": "2026-01-01"
    }
   ],
   "2027": [
    {
     "end": "2027-12-31",
     "index": 1,
     "label": "2027",
     "start": "2027-01-01"
    }
   ]
  },
  "prenotification_days": 2,
  "pro_rata_step": "off",
  "qr_code": true,
  "rhythm": "yearly",
  "rhythms": [
   {
    "label": "jährlich",
    "value": "yearly"
   },
   {
    "label": "halbjährlich",
    "value": "halfyearly"
   },
   {
    "label": "vierteljährlich",
    "value": "quarterly"
   },
   {
    "label": "monatlich",
    "value": "monthly"
   }
  ],
  "sepa_enabled": true,
  "tax_number": "123/456/78901",
  "units": [
   {
    "id": 1479,
    "name": "Gren"
   },
   {
    "id": 1480,
    "name": "Grenadierkorps › Grenadierzug Eichenlaub"
   },
   {
    "id": 1481,
    "name": "Grenadierkorps › Grenadierzug Treue Kameraden"
   },
   {
    "id": 1482,
    "name": "Grenadierkorps › Grenadierzug Frohsinn"
   },
   {
    "id": 1483,
    "name": "Jäger"
   },
   {
    "id": 1484,
    "name": "Jägerkorps › Jägerzug Grünröcke"
   },
   {
    "id": 1485,
    "name": "Jägerkorps › Jägerzug Waldeslust"
   },
   {
    "id": 1486,
    "name": "Jägerkorps › Jägerzug Hörnerklang"
   },
   {
    "id": 1487,
    "name": "Jägerkorps › Jägerzug Edelweiß"
   },
   {
    "id": 1488,
    "name": "Lust"
   },
   {
    "id": 1489,
    "name": "Schützenlust › Zug Fröhliche Runde"
   },
   {
    "id": 1490,
    "name": "Schützenlust › Zug Gut Schuss"
   },
   {
    "id": 1491,
    "name": "Art"
   },
   {
    "id": 1492,
    "name": "Artilleriekorps › Batterie Donnerhall"
   },
   {
    "id": 1493,
    "name": "Artilleriekorps › Batterie Pulverdampf"
   },
   {
    "id": 1494,
    "name": "Reiter"
   },
   {
    "id": 1495,
    "name": "Reiterkorps › Reiterzug Steigbügel"
   },
   {
    "id": 1496,
    "name": "Reiterkorps › Reiterzug Hufeisen"
   },
   {
    "id": 1497,
    "name": "Scheibe"
   },
   {
    "id": 1498,
    "name": "Scheibenschützen › Zug Ins Schwarze"
   },
   {
    "id": 1499,
    "name": "Scheibenschützen › Zug Zehner"
   },
   {
    "id": 1500,
    "name": "Tambour"
   },
   {
    "id": 1501,
    "name": "Jugendgruppe"
   }
  ],
  "vat_enabled": true,
  "vat_rate": "19.00",
  "years": [
   {
    "label": "2025",
    "year": 2025
   },
   {
    "label": "2026",
    "year": 2026
   },
   {
    "label": "2027",
    "year": 2027
   }
  ]
 }
]

export const laeufe: (FeeRun[])[] = [
 [
  {
   "created_at": "2026-12-09T10:45:40.609494+01:00",
   "due_date": "2026-12-23",
   "end_date": "2026-12-31",
   "id": 63,
   "invoice_date": "2026-12-09",
   "label": "2026",
   "period": 1,
   "post_done_at": "2026-12-09",
   "rhythm": "yearly",
   "rhythm_label": "jährlich",
   "start_date": "2026-01-01",
   "summary": {
    "counts": {
     "cancelled": 0,
     "draft": 0,
     "open": 31,
     "paid": 0,
     "settled": 0
    },
    "departments": 16,
    "households": 1,
    "members": 212,
    "paid": "0.00",
    "totals": {
     "cancelled": "0.00",
     "draft": "0.00",
     "open": "37110.05",
     "paid": "0.00",
     "settled": "0.00"
    },
    "unsent_with_email": 0,
    "without_email": 15
   },
   "year": 2026
  },
  {
   "created_at": "2026-12-09T10:45:22.874820+01:00",
   "due_date": "2025-01-15",
   "end_date": "2025-12-31",
   "id": 62,
   "invoice_date": "2025-01-01",
   "label": "2025",
   "period": 1,
   "post_done_at": null,
   "rhythm": "yearly",
   "rhythm_label": "jährlich",
   "start_date": "2025-01-01",
   "summary": {
    "counts": {
     "cancelled": 0,
     "draft": 27,
     "open": 0,
     "paid": 0,
     "settled": 0
    },
    "departments": 16,
    "households": 0,
    "members": 211,
    "paid": "0.00",
    "totals": {
     "cancelled": "0.00",
     "draft": "24412.50",
     "open": "0.00",
     "paid": "0.00",
     "settled": "0.00"
    },
    "unsent_with_email": 0,
    "without_email": 15
   },
   "year": 2025
  }
 ]
]

export const lauf: (FeeRun)[] = [
 {
  "created_at": "2026-12-09T10:45:40.609494+01:00",
  "due_date": "2026-12-23",
  "end_date": "2026-12-31",
  "id": 63,
  "invoice_date": "2026-12-09",
  "label": "2026",
  "period": 1,
  "post_done_at": "2026-12-09",
  "rhythm": "yearly",
  "rhythm_label": "jährlich",
  "start_date": "2026-01-01",
  "summary": {
   "counts": {
    "cancelled": 0,
    "draft": 0,
    "open": 31,
    "paid": 0,
    "settled": 0
   },
   "departments": 16,
   "households": 1,
   "members": 212,
   "paid": "0.00",
   "totals": {
    "cancelled": "0.00",
    "draft": "0.00",
    "open": "37110.05",
    "paid": "0.00",
    "settled": "0.00"
   },
   "unsent_with_email": 0,
   "without_email": 15
  },
  "year": 2026
 },
 {
  "created_at": "2026-12-09T10:45:22.874820+01:00",
  "due_date": "2025-01-15",
  "end_date": "2025-12-31",
  "id": 62,
  "invoice_date": "2025-01-01",
  "label": "2025",
  "period": 1,
  "post_done_at": null,
  "rhythm": "yearly",
  "rhythm_label": "jährlich",
  "start_date": "2025-01-01",
  "summary": {
   "counts": {
    "cancelled": 0,
    "draft": 27,
    "open": 0,
    "paid": 0,
    "settled": 0
   },
   "departments": 16,
   "households": 0,
   "members": 211,
   "paid": "0.00",
   "totals": {
    "cancelled": "0.00",
    "draft": "24412.50",
    "open": "0.00",
    "paid": "0.00",
    "settled": "0.00"
   },
   "unsent_with_email": 0,
   "without_email": 15
  },
  "year": 2025
 }
]

export const mahnstufen: (DunningLevel[])[] = [
 [
  {
   "days": 7,
   "fee": "2.50",
   "id": 2,
   "level": 1,
   "name": "Zahlungserinnerung",
   "text": "Bitte zahlen."
  }
 ]
]

export const mandate: (Page<Mandate>)[] = [
 {
  "count": 4,
  "next": "http://testserver/api/orgs/1478/billing/mandates/?page=2&page_size=2",
  "previous": null,
  "results": [
   {
    "bic": "",
    "club": null,
    "created_at": "2026-12-09T10:45:48.595059+01:00",
    "expired": false,
    "holder": "Erika Muster",
    "household": null,
    "iban": "DE02120300000000202051",
    "iban_masked": "DE02 **** 2051",
    "id": 50,
    "last_used_on": "2026-12-11",
    "membership": 13860,
    "payer_name": "Erdachtberg, Mia",
    "reference": "MITGL-2031-2",
    "revoked_on": null,
    "scheme": "CORE",
    "scheme_label": "Basislastschrift",
    "signed_on": "2026-11-09",
    "source": "paper",
    "source_label": "schriftlich",
    "status": "active",
    "status_label": "gültig"
   },
   {
    "bic": "",
    "club": null,
    "created_at": "2026-12-09T10:45:48.510779+01:00",
    "expired": false,
    "holder": "Erika Muster",
    "household": null,
    "iban": "DE02120300000000202051",
    "iban_masked": "DE02 **** 2051",
    "id": 49,
    "last_used_on": null,
    "membership": 13935,
    "payer_name": "Annahmer, Anke",
    "reference": "MITGL-2106-1",
    "revoked_on": "2026-12-09",
    "scheme": "CORE",
    "scheme_label": "Basislastschrift",
    "signed_on": "2026-11-09",
    "source": "paper",
    "source_label": "schriftlich",
    "status": "revoked",
    "status_label": "widerrufen"
   },
   {
    "bic": "",
    "club": null,
    "created_at": "2026-12-09T10:45:40.405985+01:00",
    "expired": false,
    "holder": "Familie Beispiel",
    "household": 9,
    "iban": "DE02120300000000202051",
    "iban_masked": "DE02 **** 2051",
    "id": 48,
    "last_used_on": null,
    "membership": null,
    "payer_name": "Familie Beispiel",
    "reference": "HAUSH-9-1",
    "revoked_on": null,
    "scheme": "CORE",
    "scheme_label": "Basislastschrift",
    "signed_on": "2026-11-09",
    "source": "paper",
    "source_label": "schriftlich",
    "status": "active",
    "status_label": "gültig"
   }
  ]
 },
 {
  "count": 4,
  "next": null,
  "previous": "http://testserver/api/orgs/1478/billing/mandates/?page_size=2",
  "results": []
 }
]

export const rechnung: (Invoice)[] = [
 {
  "advance_invoices": [],
  "cancel_reason": "Doppelt gestellt",
  "cancellation_date": "2026-12-09",
  "cancellation_number": "R2026-0034-S",
  "cancellation_sent_at": "2026-12-09T10:45:47.326087+01:00",
  "cancelled_at": "2026-12-09T10:45:47.131465+01:00",
  "club": null,
  "club_name": null,
  "copyable": true,
  "credit": "0.00",
  "date": "2026-12-09",
  "department": null,
  "department_name": null,
  "document_kind": "invoice",
  "due_date": "2026-12-23",
  "dunned_at": null,
  "dunning_level": 0,
  "dunnings": [],
  "electronic_data": {},
  "has_cancellation_hybrid": false,
  "has_cancellation_pdf": true,
  "has_hybrid": false,
  "household": null,
  "household_name": null,
  "id": 1739,
  "issuer_name": "SV Musterstadt",
  "lines": [
   {
    "amount": "25.00",
    "detail": "",
    "electronic_data": {},
    "id": 23549,
    "is_dunning_fee": false,
    "is_fee": false,
    "member_name": "Erdachtberg, Mia",
    "membership": 13860,
    "text": "Startgeld Pokalschießen",
    "vat_rate": null
   }
  ],
  "membership": 13860,
  "note": "",
  "number": "R2026-0034",
  "outstanding": "0.00",
  "overdue": false,
  "paid": "0.00",
  "partner": null,
  "payment_category": null,
  "payments": [],
  "prepaid": "0.00",
  "project": null,
  "project_name": null,
  "recipient_address": "Mühlenweg 50\n12345 Musterstadt",
  "recipient_email": "mia.erdachtberg2031@sv-musterstadt.test",
  "recipient_kind": "member",
  "recipient_name": "Mia Erdachtberg",
  "run": null,
  "run_label": null,
  "sent_at": null,
  "status": "cancelled",
  "status_label": "storniert",
  "subject": "Startgeld Pokalschießen",
  "total": "25.00",
  "vat": [],
  "version": 5
 },
 {
  "advance_invoices": [],
  "cancel_reason": "",
  "cancellation_date": null,
  "cancellation_number": "",
  "cancellation_sent_at": null,
  "cancelled_at": null,
  "club": null,
  "club_name": null,
  "copyable": true,
  "credit": "0.00",
  "date": "2026-12-09",
  "department": 1479,
  "department_name": "Gren",
  "document_kind": "invoice",
  "due_date": "2026-12-23",
  "dunned_at": null,
  "dunning_level": 0,
  "dunnings": [],
  "electronic_data": {},
  "has_cancellation_hybrid": false,
  "has_cancellation_pdf": false,
  "has_hybrid": false,
  "household": null,
  "household_name": null,
  "id": 1738,
  "issuer_name": "SV Musterstadt",
  "lines": [
   {
    "amount": "119.00",
    "detail": "",
    "electronic_data": {},
    "id": 23547,
    "is_dunning_fee": false,
    "is_fee": false,
    "member_name": null,
    "membership": null,
    "text": "Hallenmiete",
    "vat_rate": "19.00"
   },
   {
    "amount": "10.70",
    "detail": "",
    "electronic_data": {},
    "id": 23548,
    "is_dunning_fee": false,
    "is_fee": false,
    "member_name": null,
    "membership": null,
    "text": "Getränke",
    "vat_rate": "7.00"
   }
  ],
  "membership": null,
  "note": "",
  "number": "R2026-0033",
  "outstanding": "79.70",
  "overdue": false,
  "paid": "50.00",
  "partner": null,
  "payment_category": null,
  "payments": [
   {
    "account_name": "Girokonto",
    "amount": "50.00",
    "booking_id": 3866,
    "booking_number": "2026-0062",
    "date": "2026-12-09",
    "id": 10,
    "method": "transfer",
    "method_label": "Überweisung"
   }
  ],
  "prepaid": "0.00",
  "project": 118,
  "project_name": "Biwak",
  "recipient_address": "Am Marktplatz 61\n12345 Musterstadt",
  "recipient_email": "walter.platzhalterberg2001@sv-musterstadt.test",
  "recipient_kind": "department",
  "recipient_name": "Korps Grenadierkorps\nz. Hd. Walter Platzhalter-Berg",
  "run": null,
  "run_label": null,
  "sent_at": null,
  "status": "open",
  "status_label": "offen",
  "subject": "Hallenmiete",
  "total": "129.70",
  "vat": [
   {
    "gross": "10.70",
    "net": "10.00",
    "rate": "7",
    "vat": "0.70"
   },
   {
    "gross": "119.00",
    "net": "100.00",
    "rate": "19",
    "vat": "19.00"
   }
  ],
  "version": 4
 },
 {
  "advance_invoices": [],
  "cancel_reason": "",
  "cancellation_date": null,
  "cancellation_number": "",
  "cancellation_sent_at": null,
  "cancelled_at": null,
  "club": null,
  "club_name": null,
  "copyable": false,
  "credit": "0.00",
  "date": "2026-12-09",
  "department": null,
  "department_name": null,
  "document_kind": "invoice",
  "due_date": "2026-12-23",
  "dunned_at": null,
  "dunning_level": 0,
  "dunnings": [],
  "electronic_data": {},
  "has_cancellation_hybrid": false,
  "has_cancellation_pdf": false,
  "has_hybrid": false,
  "household": null,
  "household_name": null,
  "id": 1719,
  "issuer_name": "SV Musterstadt",
  "lines": [
   {
    "amount": "150.00",
    "detail": "Soll 10 Std., geleistet 0 Std.: 10 Std. × 15,00 €",
    "electronic_data": {},
    "id": 23179,
    "is_dunning_fee": false,
    "is_fee": true,
    "member_name": "Skizzenbach, Timo",
    "membership": 14044,
    "text": "Ersatzbeitrag für fehlende Arbeitsstunden 2025",
    "vat_rate": null
   }
  ],
  "membership": 14044,
  "note": "",
  "number": "R2026-0032",
  "outstanding": "150.00",
  "overdue": false,
  "paid": "0.00",
  "partner": null,
  "payment_category": null,
  "payments": [],
  "prepaid": "0.00",
  "project": null,
  "project_name": null,
  "recipient_address": "Kirchstraße 32\n12345 Musterstadt",
  "recipient_email": "timo.skizzenbach2215@sv-musterstadt.test",
  "recipient_kind": "member",
  "recipient_name": "Timo Skizzenbach",
  "run": 63,
  "run_label": "2026",
  "sent_at": "2026-12-09T10:45:44.116664+01:00",
  "status": "open",
  "status_label": "offen",
  "subject": "Mitgliedsbeitrag 2026",
  "total": "150.00",
  "vat": [],
  "version": 3
 },
 {
  "advance_invoices": [],
  "cancel_reason": "",
  "cancellation_date": null,
  "cancellation_number": "",
  "cancellation_sent_at": null,
  "cancelled_at": null,
  "club": null,
  "club_name": null,
  "copyable": false,
  "credit": "0.00",
  "date": "2026-12-09",
  "department": null,
  "department_name": null,
  "document_kind": "invoice",
  "due_date": "2026-12-23",
  "dunned_at": null,
  "dunning_level": 0,
  "dunnings": [],
  "electronic_data": {},
  "has_cancellation_hybrid": false,
  "has_cancellation_pdf": false,
  "has_hybrid": false,
  "household": 9,
  "household_name": "Familie Beispiel",
  "id": 1737,
  "issuer_name": "SV Musterstadt",
  "lines": [
   {
    "amount": "60.00",
    "detail": "aktiv",
    "electronic_data": {},
    "id": 23543,
    "is_dunning_fee": false,
    "is_fee": true,
    "member_name": "Annahmer, Anke",
    "membership": 13935,
    "text": "Annahmer, Anke",
    "vat_rate": null
   },
   {
    "amount": "150.00",
    "detail": "Soll 10 Std., geleistet 0 Std.: 10 Std. × 15,00 €",
    "electronic_data": {},
    "id": 23544,
    "is_dunning_fee": false,
    "is_fee": true,
    "member_name": "Annahmer, Anke",
    "membership": 13935,
    "text": "Annahmer, Anke: Ersatzbeitrag für fehlende Arbeitsstunden 2025",
    "vat_rate": null
   },
   {
    "amount": "60.00",
    "detail": "aktiv",
    "electronic_data": {},
    "id": 23545,
    "is_dunning_fee": false,
    "is_fee": true,
    "member_name": "Annahmer, Carsten",
    "membership": 14021,
    "text": "Annahmer, Carsten",
    "vat_rate": null
   },
   {
    "amount": "150.00",
    "detail": "Soll 10 Std., geleistet 0 Std.: 10 Std. × 15,00 €",
    "electronic_data": {},
    "id": 23546,
    "is_dunning_fee": false,
    "is_fee": true,
    "member_name": "Annahmer, Carsten",
    "membership": 14021,
    "text": "Annahmer, Carsten: Ersatzbeitrag für fehlende Arbeitsstunden 2025",
    "vat_rate": null
   }
  ],
  "membership": null,
  "note": "",
  "number": "R2026-0018",
  "outstanding": "420.00",
  "overdue": false,
  "paid": "0.00",
  "partner": null,
  "payment_category": null,
  "payments": [],
  "prepaid": "0.00",
  "project": null,
  "project_name": null,
  "recipient_address": "Kirchstraße 70\n12345 Musterstadt",
  "recipient_email": "anke.annahmer2106@sv-musterstadt.test",
  "recipient_kind": "household",
  "recipient_name": "Anke Annahmer",
  "run": 63,
  "run_label": "2026",
  "sent_at": "2026-12-09T10:45:45.634706+01:00",
  "status": "open",
  "status_label": "offen",
  "subject": "Mitgliedsbeiträge 2026 – Familie Beispiel",
  "total": "420.00",
  "vat": [],
  "version": 3
 },
 {
  "advance_invoices": [
   1741
  ],
  "cancel_reason": "",
  "cancellation_date": null,
  "cancellation_number": "",
  "cancellation_sent_at": null,
  "cancelled_at": null,
  "club": null,
  "club_name": null,
  "copyable": false,
  "credit": "0.00",
  "date": "2026-12-04",
  "department": null,
  "department_name": null,
  "document_kind": "final",
  "due_date": "2026-12-18",
  "dunned_at": null,
  "dunning_level": 0,
  "dunnings": [],
  "electronic_data": {
   "buyer": {
    "address_extra": "",
    "city": "Musterstadt",
    "contact": "Alex Beispiel",
    "country": "DE",
    "email": "rechnung@example.org",
    "endpoint_id": "",
    "endpoint_scheme": "EM",
    "identifier": "",
    "name": "Veranstalter Beispiel",
    "phone": "+49 30 123456",
    "postcode": "12345",
    "street": "Musterstraße 1",
    "tax_number": "",
    "vat_id": "DE123456789"
   },
   "buyer_reference": "AUFTRAG-1",
   "currency": "EUR",
   "iban": "DE89370400440532013000",
   "order_reference": "",
   "seller": {
    "address_extra": "",
    "city": "Musterstadt",
    "contact": "Alex Beispiel",
    "country": "DE",
    "email": "rechnung@example.org",
    "endpoint_id": "",
    "endpoint_scheme": "EM",
    "identifier": "",
    "name": "Schützenverein Musterstadt",
    "phone": "+49 30 123456",
    "postcode": "12345",
    "street": "Musterstraße 1",
    "tax_number": "",
    "vat_id": "DE123456789"
   },
   "service_end": "2026-11-18",
   "service_start": "2026-11-18"
  },
  "has_cancellation_hybrid": false,
  "has_cancellation_pdf": false,
  "has_hybrid": false,
  "household": null,
  "household_name": null,
  "id": 1742,
  "issuer_name": "SV Musterstadt",
  "lines": [
   {
    "amount": "238.00",
    "detail": "",
    "electronic_data": {
     "adjustment_reason": "",
     "allowance": "0",
     "charge": "0",
     "gross": "238.00",
     "net": "200.00",
     "quantity": "2.0000",
     "tax": "38.00",
     "tax_category": "S",
     "tax_rate": "19.00",
     "tax_reason": "",
     "text": "Bewirtung",
     "unit": "C62",
     "unit_price": "100.000000"
    },
    "id": 23553,
    "is_dunning_fee": false,
    "is_fee": false,
    "member_name": null,
    "membership": null,
    "text": "Bewirtung",
    "vat_rate": "19.00"
   }
  ],
  "membership": null,
  "note": "",
  "number": "R2026-0037",
  "outstanding": "138.00",
  "overdue": false,
  "paid": "0.00",
  "partner": 327,
  "payment_category": 745,
  "payments": [],
  "prepaid": "100.00",
  "project": 118,
  "project_name": "Biwak",
  "recipient_address": "Musterstraße 1\n12345 Musterstadt\nDE",
  "recipient_email": "rechnung@example.org",
  "recipient_kind": "partner",
  "recipient_name": "Veranstalter Beispiel",
  "run": null,
  "run_label": null,
  "sent_at": null,
  "status": "open",
  "status_label": "offen",
  "subject": "Festzeltbewirtung",
  "total": "238.00",
  "vat": [
   {
    "gross": "238.00",
    "net": "200.00",
    "rate": "19",
    "vat": "38.00"
   }
  ],
  "version": 4
 },
 {
  "advance_invoices": [],
  "cancel_reason": "",
  "cancellation_date": null,
  "cancellation_number": "",
  "cancellation_sent_at": null,
  "cancelled_at": null,
  "club": null,
  "club_name": null,
  "copyable": true,
  "credit": "0.00",
  "date": "2026-10-10",
  "department": null,
  "department_name": null,
  "document_kind": "invoice",
  "due_date": "2026-10-24",
  "dunned_at": "2026-12-09",
  "dunning_level": 1,
  "dunnings": [
   {
    "date": "2026-12-09",
    "due_date": "2026-12-23",
    "fee": "2.50",
    "id": 2,
    "level": 1,
    "name": "Zahlungserinnerung",
    "sent_at": "2026-12-09T10:45:47.756536+01:00"
   }
  ],
  "electronic_data": {},
  "has_cancellation_hybrid": false,
  "has_cancellation_pdf": false,
  "has_hybrid": false,
  "household": null,
  "household_name": null,
  "id": 1740,
  "issuer_name": "SV Musterstadt",
  "lines": [
   {
    "amount": "25.00",
    "detail": "",
    "electronic_data": {},
    "id": 23550,
    "is_dunning_fee": false,
    "is_fee": false,
    "member_name": "Erdachtberg, Mia",
    "membership": 13860,
    "text": "Schießstandmiete",
    "vat_rate": null
   },
   {
    "amount": "2.50",
    "detail": "09.12.2026",
    "electronic_data": {},
    "id": 23551,
    "is_dunning_fee": true,
    "is_fee": false,
    "member_name": null,
    "membership": null,
    "text": "Mahngebühr (Zahlungserinnerung)",
    "vat_rate": null
   }
  ],
  "membership": 13860,
  "note": "",
  "number": "R2026-0035",
  "outstanding": "0.00",
  "overdue": false,
  "paid": "27.50",
  "partner": null,
  "payment_category": null,
  "payments": [
   {
    "account_name": "Girokonto",
    "amount": "27.50",
    "booking_id": 3868,
    "booking_number": "2026-0064",
    "date": "2026-12-11",
    "id": 12,
    "method": "debit",
    "method_label": "Lastschrift"
   }
  ],
  "prepaid": "0.00",
  "project": null,
  "project_name": null,
  "recipient_address": "Mühlenweg 50\n12345 Musterstadt",
  "recipient_email": "mia.erdachtberg2031@sv-musterstadt.test",
  "recipient_kind": "member",
  "recipient_name": "Mia Erdachtberg",
  "run": null,
  "run_label": null,
  "sent_at": null,
  "status": "paid",
  "status_label": "bezahlt",
  "subject": "Schießstandmiete",
  "total": "27.50",
  "vat": [],
  "version": 5
 }
]

export const rechnungen: (Page<InvoiceRow>)[] = [
 {
  "count": 64,
  "next": "http://testserver/api/orgs/1478/billing/invoices/?page=2&page_size=5",
  "previous": null,
  "results": [
   {
    "club": null,
    "club_name": null,
    "date": "2026-12-09",
    "department": null,
    "department_name": null,
    "document_kind": "invoice",
    "due_date": "2026-12-23",
    "dunned_at": null,
    "dunning_level": 0,
    "has_cancellation_pdf": true,
    "household": null,
    "household_name": null,
    "id": 1739,
    "issuer_name": "SV Musterstadt",
    "membership": 13860,
    "number": "R2026-0034",
    "outstanding": "0.00",
    "overdue": false,
    "paid": "0.00",
    "partner": null,
    "payment_category": null,
    "prepaid": "0.00",
    "project": null,
    "project_name": null,
    "recipient_email": "mia.erdachtberg2031@sv-musterstadt.test",
    "recipient_kind": "member",
    "recipient_name": "Mia Erdachtberg",
    "run": null,
    "run_label": null,
    "sent_at": null,
    "status": "cancelled",
    "status_label": "storniert",
    "subject": "Startgeld Pokalschießen",
    "total": "25.00",
    "version": 5
   },
   {
    "club": null,
    "club_name": null,
    "date": "2026-12-09",
    "department": 1479,
    "department_name": "Gren",
    "document_kind": "invoice",
    "due_date": "2026-12-23",
    "dunned_at": null,
    "dunning_level": 0,
    "has_cancellation_pdf": false,
    "household": null,
    "household_name": null,
    "id": 1738,
    "issuer_name": "SV Musterstadt",
    "membership": null,
    "number": "R2026-0033",
    "outstanding": "79.70",
    "overdue": false,
    "paid": "50.00",
    "partner": null,
    "payment_category": null,
    "prepaid": "0.00",
    "project": 118,
    "project_name": "Biwak",
    "recipient_email": "walter.platzhalterberg2001@sv-musterstadt.test",
    "recipient_kind": "department",
    "recipient_name": "Korps Grenadierkorps\nz. Hd. Walter Platzhalter-Berg",
    "run": null,
    "run_label": null,
    "sent_at": null,
    "status": "open",
    "status_label": "offen",
    "subject": "Hallenmiete",
    "total": "129.70",
    "version": 4
   },
   {
    "club": null,
    "club_name": null,
    "date": "2026-12-09",
    "department": null,
    "department_name": null,
    "document_kind": "invoice",
    "due_date": "2026-12-23",
    "dunned_at": null,
    "dunning_level": 0,
    "has_cancellation_pdf": false,
    "household": null,
    "household_name": null,
    "id": 1719,
    "issuer_name": "SV Musterstadt",
    "membership": 14044,
    "number": "R2026-0032",
    "outstanding": "150.00",
    "overdue": false,
    "paid": "0.00",
    "partner": null,
    "payment_category": null,
    "prepaid": "0.00",
    "project": null,
    "project_name": null,
    "recipient_email": "timo.skizzenbach2215@sv-musterstadt.test",
    "recipient_kind": "member",
    "recipient_name": "Timo Skizzenbach",
    "run": 63,
    "run_label": "2026",
    "sent_at": "2026-12-09T10:45:44.116664+01:00",
    "status": "open",
    "status_label": "offen",
    "subject": "Mitgliedsbeitrag 2026",
    "total": "150.00",
    "version": 3
   },
   {
    "club": null,
    "club_name": null,
    "date": "2026-12-09",
    "department": null,
    "department_name": null,
    "document_kind": "invoice",
    "due_date": "2026-12-23",
    "dunned_at": null,
    "dunning_level": 0,
    "has_cancellation_pdf": false,
    "household": 9,
    "household_name": "Familie Beispiel",
    "id": 1737,
    "issuer_name": "SV Musterstadt",
    "membership": null,
    "number": "R2026-0018",
    "outstanding": "420.00",
    "overdue": false,
    "paid": "0.00",
    "partner": null,
    "payment_category": null,
    "prepaid": "0.00",
    "project": null,
    "project_name": null,
    "recipient_email": "anke.annahmer2106@sv-musterstadt.test",
    "recipient_kind": "household",
    "recipient_name": "Anke Annahmer",
    "run": 63,
    "run_label": "2026",
    "sent_at": "2026-12-09T10:45:45.634706+01:00",
    "status": "open",
    "status_label": "offen",
    "subject": "Mitgliedsbeiträge 2026 – Familie Beispiel",
    "total": "420.00",
    "version": 3
   },
   {
    "club": null,
    "club_name": null,
    "date": "2026-12-04",
    "department": null,
    "department_name": null,
    "document_kind": "final",
    "due_date": "2026-12-18",
    "dunned_at": null,
    "dunning_level": 0,
    "has_cancellation_pdf": false,
    "household": null,
    "household_name": null,
    "id": 1742,
    "issuer_name": "SV Musterstadt",
    "membership": null,
    "number": "R2026-0037",
    "outstanding": "138.00",
    "overdue": false,
    "paid": "0.00",
    "partner": 327,
    "payment_category": 745,
    "prepaid": "100.00",
    "project": 118,
    "project_name": "Biwak",
    "recipient_email": "rechnung@example.org",
    "recipient_kind": "partner",
    "recipient_name": "Veranstalter Beispiel",
    "run": null,
    "run_label": null,
    "sent_at": null,
    "status": "open",
    "status_label": "offen",
    "subject": "Festzeltbewirtung",
    "total": "238.00",
    "version": 4
   },
   {
    "club": null,
    "club_name": null,
    "date": "2026-10-10",
    "department": null,
    "department_name": null,
    "document_kind": "invoice",
    "due_date": "2026-10-24",
    "dunned_at": "2026-12-09",
    "dunning_level": 1,
    "has_cancellation_pdf": false,
    "household": null,
    "household_name": null,
    "id": 1740,
    "issuer_name": "SV Musterstadt",
    "membership": 13860,
    "number": "R2026-0035",
    "outstanding": "0.00",
    "overdue": false,
    "paid": "27.50",
    "partner": null,
    "payment_category": null,
    "prepaid": "0.00",
    "project": null,
    "project_name": null,
    "recipient_email": "mia.erdachtberg2031@sv-musterstadt.test",
    "recipient_kind": "member",
    "recipient_name": "Mia Erdachtberg",
    "run": null,
    "run_label": null,
    "sent_at": null,
    "status": "paid",
    "status_label": "bezahlt",
    "subject": "Schießstandmiete",
    "total": "27.50",
    "version": 5
   }
  ]
 },
 {
  "count": 64,
  "next": "http://testserver/api/orgs/1478/billing/invoices/?page=3&page_size=5",
  "previous": "http://testserver/api/orgs/1478/billing/invoices/?page_size=5",
  "results": []
 }
]

export const ueberblick: (BillingOverview)[] = [
 {
  "can_edit": true,
  "debits_pending": [
   {
    "collection_date": "2026-12-11",
    "id": 4,
    "total": "25.00"
   }
  ],
  "debits_ready": 0,
  "drafts": {
   "amount": "24412.50",
   "count": 27
  },
  "dunnings_due": 0,
  "last_run": {
   "created_at": "2026-12-09T09:45:40.609494Z",
   "id": 63,
   "label": "2026"
  },
  "open": {
   "amount": "37352.75",
   "count": 34
  },
  "overdue": {
   "amount": "0.00",
   "count": 0
  },
  "sepa_enabled": true
 }
]
