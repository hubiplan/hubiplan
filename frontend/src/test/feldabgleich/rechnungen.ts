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
   "id": 6,
   "max_age": 17,
   "member_type": 662,
   "member_type_name": "Jungschütze",
   "min_age": 6,
   "name": "Schüler"
  },
  {
   "amount": "20.00",
   "discount_percent": null,
   "id": 5,
   "max_age": 120,
   "member_type": 659,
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
    "membership": 41197,
    "missing": "10.00",
    "name": "Annahmer, Anke",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 41283,
    "missing": "10.00",
    "name": "Annahmer, Carsten",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 41152,
    "missing": "10.00",
    "name": "Annahmer, Dennis",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "Jungschütze",
    "membership": 41102,
    "missing": "10.00",
    "name": "Annahmer, Emil",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "passiv",
    "membership": 41187,
    "missing": "10.00",
    "name": "Annahmer, Hannes",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 41106,
    "missing": "10.00",
    "name": "Annahmer, Jakob",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 41206,
    "missing": "10.00",
    "name": "Annahmer, Kurt",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 41161,
    "missing": "10.00",
    "name": "Annahmer, Nils",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 41135,
    "missing": "10.00",
    "name": "Annahmer, Ulrich",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 41136,
    "missing": "10.00",
    "name": "Annahmer, Ulrich",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 41212,
    "missing": "10.00",
    "name": "Annahmer, Viktor",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 41278,
    "missing": "10.00",
    "name": "Annahmer, Viktor",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "Jungschütze",
    "membership": 41155,
    "missing": "10.00",
    "name": "Ausdenk, Bruno",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 41139,
    "missing": "10.00",
    "name": "Ausdenk, Felix",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 41111,
    "missing": "10.00",
    "name": "Ausdenk, Greta",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 41199,
    "missing": "10.00",
    "name": "Ausdenk, Luise",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "passiv",
    "membership": 41112,
    "missing": "10.00",
    "name": "Ausgedachtler, Albert",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 41105,
    "missing": "10.00",
    "name": "Ausgedachtler, Carsten",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 41154,
    "missing": "10.00",
    "name": "Ausgedachtler, Carsten",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 41210,
    "missing": "10.00",
    "name": "Ausgedachtler, Dennis",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 41274,
    "missing": "10.00",
    "name": "Ausgedachtler, Hanna",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 41149,
    "missing": "10.00",
    "name": "Ausgedachtler, Hannes",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 41264,
    "missing": "10.00",
    "name": "Ausgedachtler, Hannes",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 41138,
    "missing": "10.00",
    "name": "Ausgedachtler, Klara",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 41268,
    "missing": "10.00",
    "name": "Ausgedachtler, Kurt",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "passiv",
    "membership": 41296,
    "missing": "10.00",
    "name": "Ausgedachtler, Sven",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "Jungschütze",
    "membership": 41100,
    "missing": "10.00",
    "name": "Ausgedachtler, Walter",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 41291,
    "missing": "10.00",
    "name": "Beispielhoff, Bruno",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 41230,
    "missing": "10.00",
    "name": "Beispielhoff, Dennis",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 41177,
    "missing": "10.00",
    "name": "Beispielhoff, Frieda",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "Jungschütze",
    "membership": 41163,
    "missing": "10.00",
    "name": "Beispielhoff, Hannes",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "passiv",
    "membership": 41253,
    "missing": "10.00",
    "name": "Beispielhoff, Klara",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 41282,
    "missing": "10.00",
    "name": "Beispielhoff, Klara",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 41125,
    "missing": "10.00",
    "name": "Beispielhoff, Ludwig",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 41114,
    "missing": "10.00",
    "name": "Beispielhoff, Nora",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 41195,
    "missing": "10.00",
    "name": "Beispielhoff, Oskar",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "passiv",
    "membership": 41128,
    "missing": "10.00",
    "name": "Beispielhoff, Paul",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "passiv",
    "membership": 41300,
    "missing": "10.00",
    "name": "Beispielhoff, Robert",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "passiv",
    "membership": 41182,
    "missing": "10.00",
    "name": "Beispielhoff, Yannick",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "passiv",
    "membership": 41310,
    "missing": "10.00",
    "name": "Entwurfner, Anke",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "passiv",
    "membership": 41275,
    "missing": "10.00",
    "name": "Entwurfner, Carsten",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "passiv",
    "membership": 41205,
    "missing": "10.00",
    "name": "Entwurfner, Nils",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 41097,
    "missing": "10.00",
    "name": "Entwurfner, Oskar",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 41225,
    "missing": "10.00",
    "name": "Entwurfner, Paul",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 41173,
    "missing": "10.00",
    "name": "Entwurfner, Rita",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "passiv",
    "membership": 41279,
    "missing": "10.00",
    "name": "Entwurfner, Sven",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 41137,
    "missing": "10.00",
    "name": "Entwurfner, Ulrich",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 41122,
    "missing": "10.00",
    "name": "Erdachtberg, Mia",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "passiv",
    "membership": 41179,
    "missing": "10.00",
    "name": "Exemplarius, Felix",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 41158,
    "missing": "10.00",
    "name": "Exemplarius, Hanna",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 41255,
    "missing": "10.00",
    "name": "Exemplarius, Hanna",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "passiv",
    "membership": 41107,
    "missing": "10.00",
    "name": "Exemplarius, Hannes",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "Ehrenmitglied",
    "membership": 41299,
    "missing": "10.00",
    "name": "Exemplarius, Jakob",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "passiv",
    "membership": 41231,
    "missing": "10.00",
    "name": "Exemplarius, Malte",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 41126,
    "missing": "10.00",
    "name": "Exemplarius, Robert",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 41131,
    "missing": "10.00",
    "name": "Exemplarius, Sven",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 41224,
    "missing": "10.00",
    "name": "Exemplarius, Sven",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 41237,
    "missing": "10.00",
    "name": "Fiktiwski, Bruno",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 41147,
    "missing": "10.00",
    "name": "Fiktiwski, Carsten",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 41167,
    "missing": "10.00",
    "name": "Fiktiwski, Dana",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "passiv",
    "membership": 41217,
    "missing": "10.00",
    "name": "Fiktiwski, Felix",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 41266,
    "missing": "10.00",
    "name": "Fiktiwski, Ingo",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 41295,
    "missing": "10.00",
    "name": "Fiktiwski, Jakob",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 41115,
    "missing": "10.00",
    "name": "Fiktiwski, Mia",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 41215,
    "missing": "10.00",
    "name": "Fiktiwski, Robert",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 41157,
    "missing": "10.00",
    "name": "Fiktiwski, Viktor",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 41312,
    "missing": "10.00",
    "name": "Kassenprüfer, Karl",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 41175,
    "missing": "10.00",
    "name": "Modellhaus, Albert",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 41261,
    "missing": "10.00",
    "name": "Modellhaus, Carsten",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 41176,
    "missing": "10.00",
    "name": "Modellhaus, Gregor",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 41281,
    "missing": "10.00",
    "name": "Modellhaus, Gregor",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "Jungschütze",
    "membership": 41233,
    "missing": "10.00",
    "name": "Modellhaus, Hannes",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 41185,
    "missing": "10.00",
    "name": "Modellhaus, Ingo",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 41124,
    "missing": "10.00",
    "name": "Modellhaus, Nils",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 41285,
    "missing": "10.00",
    "name": "Modellhaus, Oskar",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "passiv",
    "membership": 41308,
    "missing": "10.00",
    "name": "Modellhaus, Robert",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 41276,
    "missing": "10.00",
    "name": "Modellhaus, Viktor",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 41118,
    "missing": "10.00",
    "name": "Musterfeld, Britta",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 41189,
    "missing": "10.00",
    "name": "Musterfeld, Britta",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 41190,
    "missing": "10.00",
    "name": "Musterfeld, Carsten",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 41193,
    "missing": "10.00",
    "name": "Musterfeld, Felix",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "passiv",
    "membership": 41181,
    "missing": "10.00",
    "name": "Musterfeld, Greta",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 41249,
    "missing": "10.00",
    "name": "Musterkötter, Britta",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "Jungschütze",
    "membership": 41254,
    "missing": "10.00",
    "name": "Musterkötter, Carsten",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 41236,
    "missing": "10.00",
    "name": "Musterkötter, Eva",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 41156,
    "missing": "10.00",
    "name": "Musterkötter, Julia",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "passiv",
    "membership": 41309,
    "missing": "10.00",
    "name": "Musterkötter, Kurt",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 41143,
    "missing": "10.00",
    "name": "Musterkötter, Malte",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 41198,
    "missing": "10.00",
    "name": "Musterkötter, Malte",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 41113,
    "missing": "10.00",
    "name": "Musterkötter, Nils",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 41226,
    "missing": "10.00",
    "name": "Musterkötter, Nils",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 41162,
    "missing": "10.00",
    "name": "Musterkötter, Nora",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 41218,
    "missing": "10.00",
    "name": "Musterkötter, Rita",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 41133,
    "missing": "10.00",
    "name": "Musterkötter, Sven",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "Ehrenmitglied",
    "membership": 41304,
    "missing": "10.00",
    "name": "Platzhalter-Berg, Anke",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 41219,
    "missing": "10.00",
    "name": "Platzhalter-Berg, Emil",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 41265,
    "missing": "10.00",
    "name": "Platzhalter-Berg, Felix",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "passiv",
    "membership": 41142,
    "missing": "10.00",
    "name": "Platzhalter-Berg, Gregor",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 41207,
    "missing": "10.00",
    "name": "Platzhalter-Berg, Gregor",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 41263,
    "missing": "10.00",
    "name": "Platzhalter-Berg, Klara",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 41164,
    "missing": "10.00",
    "name": "Platzhalter-Berg, Malte",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "passiv",
    "membership": 41269,
    "missing": "10.00",
    "name": "Platzhalter-Berg, Viktor",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 41092,
    "missing": "10.00",
    "name": "Platzhalter-Berg, Walter",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 41108,
    "missing": "10.00",
    "name": "Probandt, Albert",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 41200,
    "missing": "10.00",
    "name": "Probandt, Britta",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "passiv",
    "membership": 41096,
    "missing": "10.00",
    "name": "Probandt, Eva",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "passiv",
    "membership": 41303,
    "missing": "10.00",
    "name": "Probandt, Hannes",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 41186,
    "missing": "10.00",
    "name": "Probandt, Ida",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 41170,
    "missing": "10.00",
    "name": "Probandt, Ingo",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 41150,
    "missing": "10.00",
    "name": "Probandt, Klara",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 41192,
    "missing": "10.00",
    "name": "Probandt, Klara",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 41183,
    "missing": "10.00",
    "name": "Probandt, Nils",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "passiv",
    "membership": 41132,
    "missing": "10.00",
    "name": "Probandt, Timo",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 41229,
    "missing": "10.00",
    "name": "Probandt, Timo",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 41171,
    "missing": "10.00",
    "name": "Probandt, Ulrich",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "Ehrenmitglied",
    "membership": 41302,
    "missing": "10.00",
    "name": "Probst-Erfunden, Dennis",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 41290,
    "missing": "10.00",
    "name": "Probst-Erfunden, Julia",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 41270,
    "missing": "10.00",
    "name": "Probst-Erfunden, Luise",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "passiv",
    "membership": 41244,
    "missing": "10.00",
    "name": "Probst-Erfunden, Malte",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 41123,
    "missing": "10.00",
    "name": "Probst-Erfunden, Nils",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 41214,
    "missing": "10.00",
    "name": "Probst-Erfunden, Nils",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 41101,
    "missing": "10.00",
    "name": "Probst-Erfunden, Viktor",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 41098,
    "missing": "10.00",
    "name": "Pseudonymer, Albert",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "passiv",
    "membership": 41305,
    "missing": "10.00",
    "name": "Pseudonymer, Albert",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 41127,
    "missing": "10.00",
    "name": "Pseudonymer, Dennis",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 41104,
    "missing": "10.00",
    "name": "Pseudonymer, Jakob",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 41240,
    "missing": "10.00",
    "name": "Pseudonymer, Kurt",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "passiv",
    "membership": 41257,
    "missing": "10.00",
    "name": "Pseudonymer, Rita",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 41110,
    "missing": "10.00",
    "name": "Pseudonymer, Viktor",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 41243,
    "missing": "10.00",
    "name": "Pseudonymer, Yannick",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 41227,
    "missing": "10.00",
    "name": "Schablonenkamp, Carsten",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 41242,
    "missing": "10.00",
    "name": "Schablonenkamp, Frieda",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 41247,
    "missing": "10.00",
    "name": "Schablonenkamp, Gregor",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "Jungschütze",
    "membership": 41191,
    "missing": "10.00",
    "name": "Schablonenkamp, Ingo",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 41095,
    "missing": "10.00",
    "name": "Schablonenkamp, Jakob",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "passiv",
    "membership": 41284,
    "missing": "10.00",
    "name": "Schablonenkamp, Jakob",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "passiv",
    "membership": 41178,
    "missing": "10.00",
    "name": "Schablonenkamp, Ludwig",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 41202,
    "missing": "10.00",
    "name": "Schablonenkamp, Ludwig",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 41140,
    "missing": "10.00",
    "name": "Schablonenkamp, Mia",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "passiv",
    "membership": 41301,
    "missing": "10.00",
    "name": "Schablonenkamp, Oskar",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 41146,
    "missing": "10.00",
    "name": "Schablonenkamp, Theresa",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 41313,
    "missing": "10.00",
    "name": "Schreiber, Sonja",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 41286,
    "missing": "10.00",
    "name": "Simulanski, Albert",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 41245,
    "missing": "10.00",
    "name": "Simulanski, Anke",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 41172,
    "missing": "10.00",
    "name": "Simulanski, Bruno",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "passiv",
    "membership": 41211,
    "missing": "10.00",
    "name": "Simulanski, Carsten",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 41165,
    "missing": "10.00",
    "name": "Simulanski, Emil",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "passiv",
    "membership": 41262,
    "missing": "10.00",
    "name": "Simulanski, Emil",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "passiv",
    "membership": 41298,
    "missing": "10.00",
    "name": "Simulanski, Emil",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 41159,
    "missing": "10.00",
    "name": "Simulanski, Felix",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 41093,
    "missing": "10.00",
    "name": "Simulanski, Hanna",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "passiv",
    "membership": 41222,
    "missing": "10.00",
    "name": "Simulanski, Hannes",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 41252,
    "missing": "10.00",
    "name": "Simulanski, Hannes",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 41151,
    "missing": "10.00",
    "name": "Simulanski, Ludwig",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 41235,
    "missing": "10.00",
    "name": "Simulanski, Sven",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 41117,
    "missing": "10.00",
    "name": "Simulanski, Viktor",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 41160,
    "missing": "10.00",
    "name": "Skizzenbach, Bruno",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "Jungschütze",
    "membership": 41119,
    "missing": "10.00",
    "name": "Skizzenbach, Felix",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "passiv",
    "membership": 41134,
    "missing": "10.00",
    "name": "Skizzenbach, Ludwig",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "Ehrenmitglied",
    "membership": 41306,
    "missing": "10.00",
    "name": "Skizzenbach, Timo",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 41259,
    "missing": "10.00",
    "name": "Testermann, Gregor",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 41213,
    "missing": "10.00",
    "name": "Testermann, Hannes",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 41273,
    "missing": "10.00",
    "name": "Testermann, Klara",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 41174,
    "missing": "10.00",
    "name": "Testermann, Nils",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 41272,
    "missing": "10.00",
    "name": "Testermann, Nora",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 41148,
    "missing": "10.00",
    "name": "Testermann, Oskar",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 41228,
    "missing": "10.00",
    "name": "Testermann, Paula",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 41194,
    "missing": "10.00",
    "name": "Testermann, Svenja",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 41256,
    "missing": "10.00",
    "name": "Testermann, Walter",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 41248,
    "missing": "10.00",
    "name": "Vorlagenberg, Dennis",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 41169,
    "missing": "10.00",
    "name": "Vorlagenberg, Klara",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "passiv",
    "membership": 41297,
    "missing": "10.00",
    "name": "Vorlagenberg, Ludwig",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "Jungschütze",
    "membership": 41166,
    "missing": "10.00",
    "name": "Vorlagenberg, Luise",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 41130,
    "missing": "10.00",
    "name": "Vorlagenberg, Oskar",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 41258,
    "missing": "10.00",
    "name": "Vorlagenberg, Sven",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 41246,
    "missing": "10.00",
    "name": "Vorlagenberg, Ulrich",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 41311,
    "missing": "10.00",
    "name": "Vorstand, Vera",
    "required": "10.00"
   }
  ],
  "total": "26550.00",
  "year": 2026
 }
]

export const beitraege: (FeeRateRow[])[] = [
 [
  {
   "active": true,
   "amount": "60.00",
   "member_type": 659,
   "name": "aktiv"
  },
  {
   "active": false,
   "amount": "30.00",
   "member_type": 660,
   "name": "passiv"
  },
  {
   "active": false,
   "amount": "0.00",
   "member_type": 661,
   "name": "Ehrenmitglied"
  },
  {
   "active": true,
   "amount": "20.00",
   "member_type": 662,
   "name": "Jungschütze"
  }
 ]
]

export const einstellungen: (BillingSettings)[] = [
 {
  "account": 446,
  "accounts": [
   {
    "has_iban": true,
    "id": 446,
    "kind": "bank",
    "name": "Girokonto"
   },
   {
    "has_iban": false,
    "id": 447,
    "kind": "cash",
    "name": "Barkasse"
   },
   {
    "has_iban": true,
    "id": 448,
    "kind": "savings",
    "name": "Sparkonto Rücklage"
   }
  ],
  "can_edit": true,
  "categories": [
   {
    "id": 1757,
    "name": "Mitgliedsbeiträge"
   },
   {
    "id": 1760,
    "name": "Schützenfest Festzelt"
   },
   {
    "id": 1761,
    "name": "Schützenfest Getränke"
   },
   {
    "id": 1758,
    "name": "Spenden"
   },
   {
    "id": 1759,
    "name": "Zinsen"
   }
  ],
  "category": 1757,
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
    "id": 4178,
    "name": "Gren"
   },
   {
    "id": 4179,
    "name": "Grenadierkorps › Grenadierzug Eichenlaub"
   },
   {
    "id": 4180,
    "name": "Grenadierkorps › Grenadierzug Treue Kameraden"
   },
   {
    "id": 4181,
    "name": "Grenadierkorps › Grenadierzug Frohsinn"
   },
   {
    "id": 4182,
    "name": "Jäger"
   },
   {
    "id": 4183,
    "name": "Jägerkorps › Jägerzug Grünröcke"
   },
   {
    "id": 4184,
    "name": "Jägerkorps › Jägerzug Waldeslust"
   },
   {
    "id": 4185,
    "name": "Jägerkorps › Jägerzug Hörnerklang"
   },
   {
    "id": 4186,
    "name": "Jägerkorps › Jägerzug Edelweiß"
   },
   {
    "id": 4187,
    "name": "Lust"
   },
   {
    "id": 4188,
    "name": "Schützenlust › Zug Fröhliche Runde"
   },
   {
    "id": 4189,
    "name": "Schützenlust › Zug Gut Schuss"
   },
   {
    "id": 4190,
    "name": "Art"
   },
   {
    "id": 4191,
    "name": "Artilleriekorps › Batterie Donnerhall"
   },
   {
    "id": 4192,
    "name": "Artilleriekorps › Batterie Pulverdampf"
   },
   {
    "id": 4193,
    "name": "Reiter"
   },
   {
    "id": 4194,
    "name": "Reiterkorps › Reiterzug Steigbügel"
   },
   {
    "id": 4195,
    "name": "Reiterkorps › Reiterzug Hufeisen"
   },
   {
    "id": 4196,
    "name": "Scheibe"
   },
   {
    "id": 4197,
    "name": "Scheibenschützen › Zug Ins Schwarze"
   },
   {
    "id": 4198,
    "name": "Scheibenschützen › Zug Zehner"
   },
   {
    "id": 4199,
    "name": "Tambour"
   },
   {
    "id": 4200,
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
   "created_at": "2026-12-02T08:25:44.134954+01:00",
   "due_date": "2026-12-16",
   "end_date": "2026-12-31",
   "id": 3,
   "invoice_date": "2026-12-02",
   "label": "2026",
   "period": 1,
   "post_done_at": "2026-12-02",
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
  }
 ]
]

export const lauf: (FeeRun)[] = [
 {
  "created_at": "2026-12-02T08:25:44.134954+01:00",
  "due_date": "2026-12-16",
  "end_date": "2026-12-31",
  "id": 3,
  "invoice_date": "2026-12-02",
  "label": "2026",
  "period": 1,
  "post_done_at": "2026-12-02",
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
 }
]

export const mahnstufen: (DunningLevel[])[] = [
 [
  {
   "days": 7,
   "fee": "2.50",
   "id": 3,
   "level": 1,
   "name": "Zahlungserinnerung",
   "text": "Bitte zahlen."
  }
 ]
]

export const mandate: (Page<Mandate>)[] = [
 {
  "count": 4,
  "next": "http://testserver/api/orgs/4177/billing/mandates/?page=2&page_size=2",
  "previous": null,
  "results": [
   {
    "bic": "",
    "club": null,
    "created_at": "2026-12-02T08:25:49.971971+01:00",
    "expired": false,
    "holder": "Erika Muster",
    "household": null,
    "iban": "DE02120300000000202051",
    "iban_masked": "DE02 **** 2051",
    "id": 133,
    "last_used_on": "2026-12-04",
    "membership": 41122,
    "payer_name": "Erdachtberg, Mia",
    "reference": "MITGL-2031-2",
    "revoked_on": null,
    "scheme": "CORE",
    "scheme_label": "Basislastschrift",
    "signed_on": "2026-11-02",
    "source": "paper",
    "source_label": "schriftlich",
    "status": "active",
    "status_label": "gültig"
   },
   {
    "bic": "",
    "club": null,
    "created_at": "2026-12-02T08:25:49.919657+01:00",
    "expired": false,
    "holder": "Erika Muster",
    "household": null,
    "iban": "DE02120300000000202051",
    "iban_masked": "DE02 **** 2051",
    "id": 132,
    "last_used_on": null,
    "membership": 41197,
    "payer_name": "Annahmer, Anke",
    "reference": "MITGL-2106-1",
    "revoked_on": "2026-12-02",
    "scheme": "CORE",
    "scheme_label": "Basislastschrift",
    "signed_on": "2026-11-02",
    "source": "paper",
    "source_label": "schriftlich",
    "status": "revoked",
    "status_label": "widerrufen"
   },
   {
    "bic": "",
    "club": null,
    "created_at": "2026-12-02T08:25:43.901186+01:00",
    "expired": false,
    "holder": "Familie Beispiel",
    "household": 10,
    "iban": "DE02120300000000202051",
    "iban_masked": "DE02 **** 2051",
    "id": 131,
    "last_used_on": null,
    "membership": null,
    "payer_name": "Familie Beispiel",
    "reference": "HAUSH-10-1",
    "revoked_on": null,
    "scheme": "CORE",
    "scheme_label": "Basislastschrift",
    "signed_on": "2026-11-02",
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
  "previous": "http://testserver/api/orgs/4177/billing/mandates/?page_size=2",
  "results": []
 }
]

export const rechnung: (Invoice)[] = [
 {
  "advance_invoices": [],
  "cancel_reason": "Doppelt gestellt",
  "cancellation_date": "2026-12-02",
  "cancellation_number": "R2026-0034-S",
  "cancellation_sent_at": "2026-12-02T08:25:49.257739+01:00",
  "cancelled_at": "2026-12-02T08:25:49.169973+01:00",
  "club": null,
  "club_name": null,
  "copyable": true,
  "credit": "0.00",
  "date": "2026-12-02",
  "department": null,
  "department_name": null,
  "document_kind": "invoice",
  "due_date": "2026-12-16",
  "dunned_at": null,
  "dunning_level": 0,
  "dunnings": [],
  "electronic_data": {},
  "has_cancellation_hybrid": false,
  "has_cancellation_pdf": true,
  "has_hybrid": false,
  "household": null,
  "household_name": null,
  "id": 243,
  "issuer_name": "SV Musterstadt",
  "lines": [
   {
    "amount": "25.00",
    "detail": "",
    "electronic_data": {},
    "id": 1328,
    "is_dunning_fee": false,
    "is_fee": false,
    "member_name": "Erdachtberg, Mia",
    "membership": 41122,
    "text": "Startgeld Pokalschießen",
    "vat_rate": null
   }
  ],
  "membership": 41122,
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
  "date": "2026-12-02",
  "department": 4178,
  "department_name": "Gren",
  "document_kind": "invoice",
  "due_date": "2026-12-16",
  "dunned_at": null,
  "dunning_level": 0,
  "dunnings": [],
  "electronic_data": {},
  "has_cancellation_hybrid": false,
  "has_cancellation_pdf": false,
  "has_hybrid": false,
  "household": null,
  "household_name": null,
  "id": 242,
  "issuer_name": "SV Musterstadt",
  "lines": [
   {
    "amount": "119.00",
    "detail": "",
    "electronic_data": {},
    "id": 1326,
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
    "id": 1327,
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
    "booking_id": 8642,
    "booking_number": "2026-0061",
    "date": "2026-12-02",
    "id": 10,
    "method": "transfer",
    "method_label": "Überweisung"
   }
  ],
  "prepaid": "0.00",
  "project": 275,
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
  "date": "2026-12-02",
  "department": null,
  "department_name": null,
  "document_kind": "invoice",
  "due_date": "2026-12-16",
  "dunned_at": null,
  "dunning_level": 0,
  "dunnings": [],
  "electronic_data": {},
  "has_cancellation_hybrid": false,
  "has_cancellation_pdf": false,
  "has_hybrid": false,
  "household": null,
  "household_name": null,
  "id": 223,
  "issuer_name": "SV Musterstadt",
  "lines": [
   {
    "amount": "150.00",
    "detail": "Soll 10 Std., geleistet 0 Std.: 10 Std. × 15,00 €",
    "electronic_data": {},
    "id": 958,
    "is_dunning_fee": false,
    "is_fee": true,
    "member_name": "Skizzenbach, Timo",
    "membership": 41306,
    "text": "Ersatzbeitrag für fehlende Arbeitsstunden 2025",
    "vat_rate": null
   }
  ],
  "membership": 41306,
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
  "run": 3,
  "run_label": "2026",
  "sent_at": "2026-12-02T08:25:47.081625+01:00",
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
  "date": "2026-12-02",
  "department": null,
  "department_name": null,
  "document_kind": "invoice",
  "due_date": "2026-12-16",
  "dunned_at": null,
  "dunning_level": 0,
  "dunnings": [],
  "electronic_data": {},
  "has_cancellation_hybrid": false,
  "has_cancellation_pdf": false,
  "has_hybrid": false,
  "household": 10,
  "household_name": "Familie Beispiel",
  "id": 241,
  "issuer_name": "SV Musterstadt",
  "lines": [
   {
    "amount": "60.00",
    "detail": "aktiv",
    "electronic_data": {},
    "id": 1322,
    "is_dunning_fee": false,
    "is_fee": true,
    "member_name": "Annahmer, Anke",
    "membership": 41197,
    "text": "Annahmer, Anke",
    "vat_rate": null
   },
   {
    "amount": "150.00",
    "detail": "Soll 10 Std., geleistet 0 Std.: 10 Std. × 15,00 €",
    "electronic_data": {},
    "id": 1323,
    "is_dunning_fee": false,
    "is_fee": true,
    "member_name": "Annahmer, Anke",
    "membership": 41197,
    "text": "Annahmer, Anke: Ersatzbeitrag für fehlende Arbeitsstunden 2025",
    "vat_rate": null
   },
   {
    "amount": "60.00",
    "detail": "aktiv",
    "electronic_data": {},
    "id": 1324,
    "is_dunning_fee": false,
    "is_fee": true,
    "member_name": "Annahmer, Carsten",
    "membership": 41283,
    "text": "Annahmer, Carsten",
    "vat_rate": null
   },
   {
    "amount": "150.00",
    "detail": "Soll 10 Std., geleistet 0 Std.: 10 Std. × 15,00 €",
    "electronic_data": {},
    "id": 1325,
    "is_dunning_fee": false,
    "is_fee": true,
    "member_name": "Annahmer, Carsten",
    "membership": 41283,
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
  "run": 3,
  "run_label": "2026",
  "sent_at": "2026-12-02T08:25:48.395526+01:00",
  "status": "open",
  "status_label": "offen",
  "subject": "Mitgliedsbeiträge 2026 – Familie Beispiel",
  "total": "420.00",
  "vat": [],
  "version": 3
 },
 {
  "advance_invoices": [
   245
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
  "date": "2026-11-27",
  "department": null,
  "department_name": null,
  "document_kind": "final",
  "due_date": "2026-12-11",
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
   "service_end": "2026-11-11",
   "service_start": "2026-11-11"
  },
  "has_cancellation_hybrid": false,
  "has_cancellation_pdf": false,
  "has_hybrid": false,
  "household": null,
  "household_name": null,
  "id": 246,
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
    "id": 1332,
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
  "partner": 16,
  "payment_category": 1757,
  "payments": [],
  "prepaid": "100.00",
  "project": 275,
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
  "date": "2026-10-03",
  "department": null,
  "department_name": null,
  "document_kind": "invoice",
  "due_date": "2026-10-17",
  "dunned_at": "2026-12-02",
  "dunning_level": 1,
  "dunnings": [
   {
    "date": "2026-12-02",
    "due_date": "2026-12-16",
    "fee": "2.50",
    "id": 3,
    "level": 1,
    "name": "Zahlungserinnerung",
    "sent_at": "2026-12-02T08:25:49.460706+01:00"
   }
  ],
  "electronic_data": {},
  "has_cancellation_hybrid": false,
  "has_cancellation_pdf": false,
  "has_hybrid": false,
  "household": null,
  "household_name": null,
  "id": 244,
  "issuer_name": "SV Musterstadt",
  "lines": [
   {
    "amount": "25.00",
    "detail": "",
    "electronic_data": {},
    "id": 1329,
    "is_dunning_fee": false,
    "is_fee": false,
    "member_name": "Erdachtberg, Mia",
    "membership": 41122,
    "text": "Schießstandmiete",
    "vat_rate": null
   },
   {
    "amount": "2.50",
    "detail": "02.12.2026",
    "electronic_data": {},
    "id": 1330,
    "is_dunning_fee": true,
    "is_fee": false,
    "member_name": null,
    "membership": null,
    "text": "Mahngebühr (Zahlungserinnerung)",
    "vat_rate": null
   }
  ],
  "membership": 41122,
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
    "booking_id": 8644,
    "booking_number": "2026-0063",
    "date": "2026-12-04",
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
  "count": 37,
  "next": "http://testserver/api/orgs/4177/billing/invoices/?page=2&page_size=5",
  "previous": null,
  "results": [
   {
    "club": null,
    "club_name": null,
    "date": "2026-12-02",
    "department": null,
    "department_name": null,
    "document_kind": "invoice",
    "due_date": "2026-12-16",
    "dunned_at": null,
    "dunning_level": 0,
    "has_cancellation_pdf": true,
    "household": null,
    "household_name": null,
    "id": 243,
    "issuer_name": "SV Musterstadt",
    "membership": 41122,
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
    "date": "2026-12-02",
    "department": 4178,
    "department_name": "Gren",
    "document_kind": "invoice",
    "due_date": "2026-12-16",
    "dunned_at": null,
    "dunning_level": 0,
    "has_cancellation_pdf": false,
    "household": null,
    "household_name": null,
    "id": 242,
    "issuer_name": "SV Musterstadt",
    "membership": null,
    "number": "R2026-0033",
    "outstanding": "79.70",
    "overdue": false,
    "paid": "50.00",
    "partner": null,
    "payment_category": null,
    "prepaid": "0.00",
    "project": 275,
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
    "date": "2026-12-02",
    "department": null,
    "department_name": null,
    "document_kind": "invoice",
    "due_date": "2026-12-16",
    "dunned_at": null,
    "dunning_level": 0,
    "has_cancellation_pdf": false,
    "household": null,
    "household_name": null,
    "id": 223,
    "issuer_name": "SV Musterstadt",
    "membership": 41306,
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
    "run": 3,
    "run_label": "2026",
    "sent_at": "2026-12-02T08:25:47.081625+01:00",
    "status": "open",
    "status_label": "offen",
    "subject": "Mitgliedsbeitrag 2026",
    "total": "150.00",
    "version": 3
   },
   {
    "club": null,
    "club_name": null,
    "date": "2026-12-02",
    "department": null,
    "department_name": null,
    "document_kind": "invoice",
    "due_date": "2026-12-16",
    "dunned_at": null,
    "dunning_level": 0,
    "has_cancellation_pdf": false,
    "household": 10,
    "household_name": "Familie Beispiel",
    "id": 241,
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
    "run": 3,
    "run_label": "2026",
    "sent_at": "2026-12-02T08:25:48.395526+01:00",
    "status": "open",
    "status_label": "offen",
    "subject": "Mitgliedsbeiträge 2026 – Familie Beispiel",
    "total": "420.00",
    "version": 3
   },
   {
    "club": null,
    "club_name": null,
    "date": "2026-11-27",
    "department": null,
    "department_name": null,
    "document_kind": "final",
    "due_date": "2026-12-11",
    "dunned_at": null,
    "dunning_level": 0,
    "has_cancellation_pdf": false,
    "household": null,
    "household_name": null,
    "id": 246,
    "issuer_name": "SV Musterstadt",
    "membership": null,
    "number": "R2026-0037",
    "outstanding": "138.00",
    "overdue": false,
    "paid": "0.00",
    "partner": 16,
    "payment_category": 1757,
    "prepaid": "100.00",
    "project": 275,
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
    "date": "2026-10-03",
    "department": null,
    "department_name": null,
    "document_kind": "invoice",
    "due_date": "2026-10-17",
    "dunned_at": "2026-12-02",
    "dunning_level": 1,
    "has_cancellation_pdf": false,
    "household": null,
    "household_name": null,
    "id": 244,
    "issuer_name": "SV Musterstadt",
    "membership": 41122,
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
  "count": 37,
  "next": "http://testserver/api/orgs/4177/billing/invoices/?page=3&page_size=5",
  "previous": "http://testserver/api/orgs/4177/billing/invoices/?page_size=5",
  "results": []
 }
]

export const ueberblick: (BillingOverview)[] = [
 {
  "can_edit": true,
  "debits_pending": [
   {
    "collection_date": "2026-12-04",
    "id": 6,
    "total": "25.00"
   }
  ],
  "debits_ready": 0,
  "drafts": {
   "amount": "0.00",
   "count": 0
  },
  "dunnings_due": 0,
  "last_run": {
   "created_at": "2026-12-02T07:25:44.134954Z",
   "id": 3,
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
