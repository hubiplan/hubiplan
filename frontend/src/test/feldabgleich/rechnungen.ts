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
   "id": 8,
   "max_age": 17,
   "member_type": 76,
   "member_type_name": "Jungschütze",
   "min_age": 6,
   "name": "Schüler"
  },
  {
   "amount": "20.00",
   "discount_percent": null,
   "id": 7,
   "max_age": 120,
   "member_type": 73,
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
    "membership": 4108,
    "missing": "10.00",
    "name": "Annahmer, Anke",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 4194,
    "missing": "10.00",
    "name": "Annahmer, Carsten",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 4063,
    "missing": "10.00",
    "name": "Annahmer, Dennis",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "Jungschütze",
    "membership": 4013,
    "missing": "10.00",
    "name": "Annahmer, Emil",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "passiv",
    "membership": 4098,
    "missing": "10.00",
    "name": "Annahmer, Hannes",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 4017,
    "missing": "10.00",
    "name": "Annahmer, Jakob",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 4117,
    "missing": "10.00",
    "name": "Annahmer, Kurt",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 4072,
    "missing": "10.00",
    "name": "Annahmer, Nils",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 4046,
    "missing": "10.00",
    "name": "Annahmer, Ulrich",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 4047,
    "missing": "10.00",
    "name": "Annahmer, Ulrich",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 4123,
    "missing": "10.00",
    "name": "Annahmer, Viktor",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 4189,
    "missing": "10.00",
    "name": "Annahmer, Viktor",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "Jungschütze",
    "membership": 4066,
    "missing": "10.00",
    "name": "Ausdenk, Bruno",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 4050,
    "missing": "10.00",
    "name": "Ausdenk, Felix",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 4022,
    "missing": "10.00",
    "name": "Ausdenk, Greta",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 4110,
    "missing": "10.00",
    "name": "Ausdenk, Luise",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "passiv",
    "membership": 4023,
    "missing": "10.00",
    "name": "Ausgedachtler, Albert",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 4016,
    "missing": "10.00",
    "name": "Ausgedachtler, Carsten",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 4065,
    "missing": "10.00",
    "name": "Ausgedachtler, Carsten",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 4121,
    "missing": "10.00",
    "name": "Ausgedachtler, Dennis",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 4185,
    "missing": "10.00",
    "name": "Ausgedachtler, Hanna",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 4060,
    "missing": "10.00",
    "name": "Ausgedachtler, Hannes",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 4175,
    "missing": "10.00",
    "name": "Ausgedachtler, Hannes",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 4049,
    "missing": "10.00",
    "name": "Ausgedachtler, Klara",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 4179,
    "missing": "10.00",
    "name": "Ausgedachtler, Kurt",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "passiv",
    "membership": 4207,
    "missing": "10.00",
    "name": "Ausgedachtler, Sven",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "Jungschütze",
    "membership": 4011,
    "missing": "10.00",
    "name": "Ausgedachtler, Walter",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 4202,
    "missing": "10.00",
    "name": "Beispielhoff, Bruno",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 4141,
    "missing": "10.00",
    "name": "Beispielhoff, Dennis",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 4088,
    "missing": "10.00",
    "name": "Beispielhoff, Frieda",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "Jungschütze",
    "membership": 4074,
    "missing": "10.00",
    "name": "Beispielhoff, Hannes",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "passiv",
    "membership": 4164,
    "missing": "10.00",
    "name": "Beispielhoff, Klara",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 4193,
    "missing": "10.00",
    "name": "Beispielhoff, Klara",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 4036,
    "missing": "10.00",
    "name": "Beispielhoff, Ludwig",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 4025,
    "missing": "10.00",
    "name": "Beispielhoff, Nora",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 4106,
    "missing": "10.00",
    "name": "Beispielhoff, Oskar",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "passiv",
    "membership": 4039,
    "missing": "10.00",
    "name": "Beispielhoff, Paul",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "passiv",
    "membership": 4211,
    "missing": "10.00",
    "name": "Beispielhoff, Robert",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "passiv",
    "membership": 4093,
    "missing": "10.00",
    "name": "Beispielhoff, Yannick",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "passiv",
    "membership": 4221,
    "missing": "10.00",
    "name": "Entwurfner, Anke",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "passiv",
    "membership": 4186,
    "missing": "10.00",
    "name": "Entwurfner, Carsten",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "passiv",
    "membership": 4116,
    "missing": "10.00",
    "name": "Entwurfner, Nils",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 4008,
    "missing": "10.00",
    "name": "Entwurfner, Oskar",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 4136,
    "missing": "10.00",
    "name": "Entwurfner, Paul",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 4084,
    "missing": "10.00",
    "name": "Entwurfner, Rita",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "passiv",
    "membership": 4190,
    "missing": "10.00",
    "name": "Entwurfner, Sven",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 4048,
    "missing": "10.00",
    "name": "Entwurfner, Ulrich",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 4033,
    "missing": "10.00",
    "name": "Erdachtberg, Mia",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "passiv",
    "membership": 4090,
    "missing": "10.00",
    "name": "Exemplarius, Felix",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 4069,
    "missing": "10.00",
    "name": "Exemplarius, Hanna",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 4166,
    "missing": "10.00",
    "name": "Exemplarius, Hanna",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "passiv",
    "membership": 4018,
    "missing": "10.00",
    "name": "Exemplarius, Hannes",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "Ehrenmitglied",
    "membership": 4210,
    "missing": "10.00",
    "name": "Exemplarius, Jakob",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "passiv",
    "membership": 4142,
    "missing": "10.00",
    "name": "Exemplarius, Malte",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 4037,
    "missing": "10.00",
    "name": "Exemplarius, Robert",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 4042,
    "missing": "10.00",
    "name": "Exemplarius, Sven",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 4135,
    "missing": "10.00",
    "name": "Exemplarius, Sven",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 4148,
    "missing": "10.00",
    "name": "Fiktiwski, Bruno",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 4058,
    "missing": "10.00",
    "name": "Fiktiwski, Carsten",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 4078,
    "missing": "10.00",
    "name": "Fiktiwski, Dana",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "passiv",
    "membership": 4128,
    "missing": "10.00",
    "name": "Fiktiwski, Felix",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 4177,
    "missing": "10.00",
    "name": "Fiktiwski, Ingo",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 4206,
    "missing": "10.00",
    "name": "Fiktiwski, Jakob",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 4026,
    "missing": "10.00",
    "name": "Fiktiwski, Mia",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 4126,
    "missing": "10.00",
    "name": "Fiktiwski, Robert",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 4068,
    "missing": "10.00",
    "name": "Fiktiwski, Viktor",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 4223,
    "missing": "10.00",
    "name": "Kassenprüfer, Karl",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 4086,
    "missing": "10.00",
    "name": "Modellhaus, Albert",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 4172,
    "missing": "10.00",
    "name": "Modellhaus, Carsten",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 4087,
    "missing": "10.00",
    "name": "Modellhaus, Gregor",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 4192,
    "missing": "10.00",
    "name": "Modellhaus, Gregor",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "Jungschütze",
    "membership": 4144,
    "missing": "10.00",
    "name": "Modellhaus, Hannes",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 4096,
    "missing": "10.00",
    "name": "Modellhaus, Ingo",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 4035,
    "missing": "10.00",
    "name": "Modellhaus, Nils",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 4196,
    "missing": "10.00",
    "name": "Modellhaus, Oskar",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "passiv",
    "membership": 4219,
    "missing": "10.00",
    "name": "Modellhaus, Robert",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 4187,
    "missing": "10.00",
    "name": "Modellhaus, Viktor",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 4029,
    "missing": "10.00",
    "name": "Musterfeld, Britta",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 4100,
    "missing": "10.00",
    "name": "Musterfeld, Britta",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 4101,
    "missing": "10.00",
    "name": "Musterfeld, Carsten",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 4104,
    "missing": "10.00",
    "name": "Musterfeld, Felix",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "passiv",
    "membership": 4092,
    "missing": "10.00",
    "name": "Musterfeld, Greta",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 4160,
    "missing": "10.00",
    "name": "Musterkötter, Britta",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "Jungschütze",
    "membership": 4165,
    "missing": "10.00",
    "name": "Musterkötter, Carsten",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 4147,
    "missing": "10.00",
    "name": "Musterkötter, Eva",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 4067,
    "missing": "10.00",
    "name": "Musterkötter, Julia",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "passiv",
    "membership": 4220,
    "missing": "10.00",
    "name": "Musterkötter, Kurt",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 4054,
    "missing": "10.00",
    "name": "Musterkötter, Malte",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 4109,
    "missing": "10.00",
    "name": "Musterkötter, Malte",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 4024,
    "missing": "10.00",
    "name": "Musterkötter, Nils",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 4137,
    "missing": "10.00",
    "name": "Musterkötter, Nils",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 4073,
    "missing": "10.00",
    "name": "Musterkötter, Nora",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 4129,
    "missing": "10.00",
    "name": "Musterkötter, Rita",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 4044,
    "missing": "10.00",
    "name": "Musterkötter, Sven",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "Ehrenmitglied",
    "membership": 4215,
    "missing": "10.00",
    "name": "Platzhalter-Berg, Anke",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 4130,
    "missing": "10.00",
    "name": "Platzhalter-Berg, Emil",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 4176,
    "missing": "10.00",
    "name": "Platzhalter-Berg, Felix",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "passiv",
    "membership": 4053,
    "missing": "10.00",
    "name": "Platzhalter-Berg, Gregor",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 4118,
    "missing": "10.00",
    "name": "Platzhalter-Berg, Gregor",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 4174,
    "missing": "10.00",
    "name": "Platzhalter-Berg, Klara",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 4075,
    "missing": "10.00",
    "name": "Platzhalter-Berg, Malte",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "passiv",
    "membership": 4180,
    "missing": "10.00",
    "name": "Platzhalter-Berg, Viktor",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 4003,
    "missing": "10.00",
    "name": "Platzhalter-Berg, Walter",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 4019,
    "missing": "10.00",
    "name": "Probandt, Albert",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 4111,
    "missing": "10.00",
    "name": "Probandt, Britta",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "passiv",
    "membership": 4007,
    "missing": "10.00",
    "name": "Probandt, Eva",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "passiv",
    "membership": 4214,
    "missing": "10.00",
    "name": "Probandt, Hannes",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 4097,
    "missing": "10.00",
    "name": "Probandt, Ida",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 4081,
    "missing": "10.00",
    "name": "Probandt, Ingo",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 4061,
    "missing": "10.00",
    "name": "Probandt, Klara",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 4103,
    "missing": "10.00",
    "name": "Probandt, Klara",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 4094,
    "missing": "10.00",
    "name": "Probandt, Nils",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "passiv",
    "membership": 4043,
    "missing": "10.00",
    "name": "Probandt, Timo",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 4140,
    "missing": "10.00",
    "name": "Probandt, Timo",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 4082,
    "missing": "10.00",
    "name": "Probandt, Ulrich",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "Ehrenmitglied",
    "membership": 4213,
    "missing": "10.00",
    "name": "Probst-Erfunden, Dennis",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 4201,
    "missing": "10.00",
    "name": "Probst-Erfunden, Julia",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 4181,
    "missing": "10.00",
    "name": "Probst-Erfunden, Luise",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "passiv",
    "membership": 4155,
    "missing": "10.00",
    "name": "Probst-Erfunden, Malte",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 4034,
    "missing": "10.00",
    "name": "Probst-Erfunden, Nils",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 4125,
    "missing": "10.00",
    "name": "Probst-Erfunden, Nils",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 4012,
    "missing": "10.00",
    "name": "Probst-Erfunden, Viktor",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 4009,
    "missing": "10.00",
    "name": "Pseudonymer, Albert",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "passiv",
    "membership": 4216,
    "missing": "10.00",
    "name": "Pseudonymer, Albert",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 4038,
    "missing": "10.00",
    "name": "Pseudonymer, Dennis",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 4015,
    "missing": "10.00",
    "name": "Pseudonymer, Jakob",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 4151,
    "missing": "10.00",
    "name": "Pseudonymer, Kurt",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "passiv",
    "membership": 4168,
    "missing": "10.00",
    "name": "Pseudonymer, Rita",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 4021,
    "missing": "10.00",
    "name": "Pseudonymer, Viktor",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 4154,
    "missing": "10.00",
    "name": "Pseudonymer, Yannick",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 4138,
    "missing": "10.00",
    "name": "Schablonenkamp, Carsten",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 4153,
    "missing": "10.00",
    "name": "Schablonenkamp, Frieda",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 4158,
    "missing": "10.00",
    "name": "Schablonenkamp, Gregor",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "Jungschütze",
    "membership": 4102,
    "missing": "10.00",
    "name": "Schablonenkamp, Ingo",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 4006,
    "missing": "10.00",
    "name": "Schablonenkamp, Jakob",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "passiv",
    "membership": 4195,
    "missing": "10.00",
    "name": "Schablonenkamp, Jakob",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "passiv",
    "membership": 4089,
    "missing": "10.00",
    "name": "Schablonenkamp, Ludwig",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 4113,
    "missing": "10.00",
    "name": "Schablonenkamp, Ludwig",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 4051,
    "missing": "10.00",
    "name": "Schablonenkamp, Mia",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "passiv",
    "membership": 4212,
    "missing": "10.00",
    "name": "Schablonenkamp, Oskar",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 4057,
    "missing": "10.00",
    "name": "Schablonenkamp, Theresa",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 4224,
    "missing": "10.00",
    "name": "Schreiber, Sonja",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 4197,
    "missing": "10.00",
    "name": "Simulanski, Albert",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 4156,
    "missing": "10.00",
    "name": "Simulanski, Anke",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 4083,
    "missing": "10.00",
    "name": "Simulanski, Bruno",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "passiv",
    "membership": 4122,
    "missing": "10.00",
    "name": "Simulanski, Carsten",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 4076,
    "missing": "10.00",
    "name": "Simulanski, Emil",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "passiv",
    "membership": 4173,
    "missing": "10.00",
    "name": "Simulanski, Emil",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "passiv",
    "membership": 4209,
    "missing": "10.00",
    "name": "Simulanski, Emil",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 4070,
    "missing": "10.00",
    "name": "Simulanski, Felix",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 4004,
    "missing": "10.00",
    "name": "Simulanski, Hanna",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "passiv",
    "membership": 4133,
    "missing": "10.00",
    "name": "Simulanski, Hannes",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 4163,
    "missing": "10.00",
    "name": "Simulanski, Hannes",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 4062,
    "missing": "10.00",
    "name": "Simulanski, Ludwig",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 4146,
    "missing": "10.00",
    "name": "Simulanski, Sven",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 4028,
    "missing": "10.00",
    "name": "Simulanski, Viktor",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 4071,
    "missing": "10.00",
    "name": "Skizzenbach, Bruno",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "Jungschütze",
    "membership": 4030,
    "missing": "10.00",
    "name": "Skizzenbach, Felix",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "passiv",
    "membership": 4045,
    "missing": "10.00",
    "name": "Skizzenbach, Ludwig",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "Ehrenmitglied",
    "membership": 4217,
    "missing": "10.00",
    "name": "Skizzenbach, Timo",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 4170,
    "missing": "10.00",
    "name": "Testermann, Gregor",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 4124,
    "missing": "10.00",
    "name": "Testermann, Hannes",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 4184,
    "missing": "10.00",
    "name": "Testermann, Klara",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 4085,
    "missing": "10.00",
    "name": "Testermann, Nils",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 4183,
    "missing": "10.00",
    "name": "Testermann, Nora",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 4059,
    "missing": "10.00",
    "name": "Testermann, Oskar",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 4139,
    "missing": "10.00",
    "name": "Testermann, Paula",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 4105,
    "missing": "10.00",
    "name": "Testermann, Svenja",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 4167,
    "missing": "10.00",
    "name": "Testermann, Walter",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 4159,
    "missing": "10.00",
    "name": "Vorlagenberg, Dennis",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 4080,
    "missing": "10.00",
    "name": "Vorlagenberg, Klara",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "passiv",
    "membership": 4208,
    "missing": "10.00",
    "name": "Vorlagenberg, Ludwig",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "Jungschütze",
    "membership": 4077,
    "missing": "10.00",
    "name": "Vorlagenberg, Luise",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 4041,
    "missing": "10.00",
    "name": "Vorlagenberg, Oskar",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 4169,
    "missing": "10.00",
    "name": "Vorlagenberg, Sven",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 4157,
    "missing": "10.00",
    "name": "Vorlagenberg, Ulrich",
    "required": "10.00"
   },
   {
    "amount": "150.00",
    "done": "0.00",
    "member_type": "aktiv",
    "membership": 4222,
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
   "member_type": 73,
   "name": "aktiv"
  },
  {
   "active": false,
   "amount": "30.00",
   "member_type": 74,
   "name": "passiv"
  },
  {
   "active": false,
   "amount": "0.00",
   "member_type": 75,
   "name": "Ehrenmitglied"
  },
  {
   "active": true,
   "amount": "20.00",
   "member_type": 76,
   "name": "Jungschütze"
  }
 ]
]

export const einstellungen: (BillingSettings)[] = [
 {
  "account": 55,
  "accounts": [
   {
    "has_iban": true,
    "id": 55,
    "kind": "bank",
    "name": "Girokonto"
   },
   {
    "has_iban": false,
    "id": 56,
    "kind": "cash",
    "name": "Barkasse"
   },
   {
    "has_iban": true,
    "id": 57,
    "kind": "savings",
    "name": "Sparkonto Rücklage"
   }
  ],
  "can_edit": true,
  "categories": [
   {
    "id": 218,
    "name": "Mitgliedsbeiträge"
   },
   {
    "id": 221,
    "name": "Schützenfest Festzelt"
   },
   {
    "id": 222,
    "name": "Schützenfest Getränke"
   },
   {
    "id": 219,
    "name": "Spenden"
   },
   {
    "id": 220,
    "name": "Zinsen"
   }
  ],
  "category": 218,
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
  "pro_rata": false,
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
    "id": 433,
    "name": "Gren"
   },
   {
    "id": 434,
    "name": "Grenadierkorps › Grenadierzug Eichenlaub"
   },
   {
    "id": 435,
    "name": "Grenadierkorps › Grenadierzug Treue Kameraden"
   },
   {
    "id": 436,
    "name": "Grenadierkorps › Grenadierzug Frohsinn"
   },
   {
    "id": 437,
    "name": "Jäger"
   },
   {
    "id": 438,
    "name": "Jägerkorps › Jägerzug Grünröcke"
   },
   {
    "id": 439,
    "name": "Jägerkorps › Jägerzug Waldeslust"
   },
   {
    "id": 440,
    "name": "Jägerkorps › Jägerzug Hörnerklang"
   },
   {
    "id": 441,
    "name": "Jägerkorps › Jägerzug Edelweiß"
   },
   {
    "id": 442,
    "name": "Lust"
   },
   {
    "id": 443,
    "name": "Schützenlust › Zug Fröhliche Runde"
   },
   {
    "id": 444,
    "name": "Schützenlust › Zug Gut Schuss"
   },
   {
    "id": 445,
    "name": "Art"
   },
   {
    "id": 446,
    "name": "Artilleriekorps › Batterie Donnerhall"
   },
   {
    "id": 447,
    "name": "Artilleriekorps › Batterie Pulverdampf"
   },
   {
    "id": 448,
    "name": "Reiter"
   },
   {
    "id": 449,
    "name": "Reiterkorps › Reiterzug Steigbügel"
   },
   {
    "id": 450,
    "name": "Reiterkorps › Reiterzug Hufeisen"
   },
   {
    "id": 451,
    "name": "Scheibe"
   },
   {
    "id": 452,
    "name": "Scheibenschützen › Zug Ins Schwarze"
   },
   {
    "id": 453,
    "name": "Scheibenschützen › Zug Zehner"
   },
   {
    "id": 454,
    "name": "Tambour"
   },
   {
    "id": 455,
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
   "created_at": "2026-11-30T09:09:57.311171+01:00",
   "due_date": "2026-12-14",
   "end_date": "2026-12-31",
   "id": 5,
   "invoice_date": "2026-11-30",
   "label": "2026",
   "period": 1,
   "post_done_at": "2026-11-30",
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
  "created_at": "2026-11-30T09:09:57.311171+01:00",
  "due_date": "2026-12-14",
  "end_date": "2026-12-31",
  "id": 5,
  "invoice_date": "2026-11-30",
  "label": "2026",
  "period": 1,
  "post_done_at": "2026-11-30",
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
   "id": 5,
   "level": 1,
   "name": "Zahlungserinnerung",
   "text": "Bitte zahlen."
  }
 ]
]

export const mandate: (Page<Mandate>)[] = [
 {
  "count": 4,
  "next": "http://testserver/api/orgs/432/billing/mandates/?page=2&page_size=2",
  "previous": null,
  "results": [
   {
    "bic": "",
    "club": null,
    "created_at": "2026-11-30T09:10:01.785705+01:00",
    "expired": false,
    "holder": "Erika Muster",
    "household": null,
    "iban": "DE02120300000000202051",
    "iban_masked": "DE02 **** 2051",
    "id": 29,
    "last_used_on": "2026-12-02",
    "membership": 4033,
    "payer_name": "Erdachtberg, Mia",
    "reference": "MITGL-2031-2",
    "revoked_on": null,
    "scheme": "CORE",
    "scheme_label": "Basislastschrift",
    "signed_on": "2026-10-31",
    "source": "paper",
    "source_label": "schriftlich",
    "status": "active",
    "status_label": "gültig"
   },
   {
    "bic": "",
    "club": null,
    "created_at": "2026-11-30T09:10:01.743946+01:00",
    "expired": false,
    "holder": "Erika Muster",
    "household": null,
    "iban": "DE02120300000000202051",
    "iban_masked": "DE02 **** 2051",
    "id": 28,
    "last_used_on": null,
    "membership": 4108,
    "payer_name": "Annahmer, Anke",
    "reference": "MITGL-2106-1",
    "revoked_on": "2026-11-30",
    "scheme": "CORE",
    "scheme_label": "Basislastschrift",
    "signed_on": "2026-10-31",
    "source": "paper",
    "source_label": "schriftlich",
    "status": "revoked",
    "status_label": "widerrufen"
   },
   {
    "bic": "",
    "club": null,
    "created_at": "2026-11-30T09:09:57.178965+01:00",
    "expired": false,
    "holder": "Familie Beispiel",
    "household": 6,
    "iban": "DE02120300000000202051",
    "iban_masked": "DE02 **** 2051",
    "id": 27,
    "last_used_on": null,
    "membership": null,
    "payer_name": "Familie Beispiel",
    "reference": "HAUSH-6-1",
    "revoked_on": null,
    "scheme": "CORE",
    "scheme_label": "Basislastschrift",
    "signed_on": "2026-10-31",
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
  "previous": "http://testserver/api/orgs/432/billing/mandates/?page_size=2",
  "results": []
 }
]

export const rechnung: (Invoice)[] = [
 {
  "advance_invoices": [],
  "cancel_reason": "Doppelt gestellt",
  "cancellation_date": "2026-11-30",
  "cancellation_number": "R2026-0034-S",
  "cancellation_sent_at": "2026-11-30T09:10:01.188128+01:00",
  "cancelled_at": "2026-11-30T09:10:01.112990+01:00",
  "club": null,
  "club_name": null,
  "copyable": true,
  "credit": "0.00",
  "date": "2026-11-30",
  "department": null,
  "department_name": null,
  "document_kind": "invoice",
  "due_date": "2026-12-14",
  "dunned_at": null,
  "dunning_level": 0,
  "dunnings": [],
  "electronic_data": {},
  "has_cancellation_hybrid": false,
  "has_cancellation_pdf": true,
  "has_hybrid": false,
  "household": null,
  "household_name": null,
  "id": 193,
  "issuer_name": "SV Musterstadt",
  "lines": [
   {
    "amount": "25.00",
    "detail": "",
    "electronic_data": {},
    "id": 1992,
    "is_dunning_fee": false,
    "is_fee": false,
    "member_name": "Erdachtberg, Mia",
    "membership": 4033,
    "text": "Startgeld Pokalschießen",
    "vat_rate": null
   }
  ],
  "membership": 4033,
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
  "date": "2026-11-30",
  "department": 433,
  "department_name": "Gren",
  "document_kind": "invoice",
  "due_date": "2026-12-14",
  "dunned_at": null,
  "dunning_level": 0,
  "dunnings": [],
  "electronic_data": {},
  "has_cancellation_hybrid": false,
  "has_cancellation_pdf": false,
  "has_hybrid": false,
  "household": null,
  "household_name": null,
  "id": 192,
  "issuer_name": "SV Musterstadt",
  "lines": [
   {
    "amount": "119.00",
    "detail": "",
    "electronic_data": {},
    "id": 1990,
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
    "id": 1991,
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
    "booking_id": 1167,
    "booking_number": "2026-0061",
    "date": "2026-11-30",
    "id": 13,
    "method": "transfer",
    "method_label": "Überweisung"
   }
  ],
  "prepaid": "0.00",
  "project": 37,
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
  "date": "2026-11-30",
  "department": null,
  "department_name": null,
  "document_kind": "invoice",
  "due_date": "2026-12-14",
  "dunned_at": null,
  "dunning_level": 0,
  "dunnings": [],
  "electronic_data": {},
  "has_cancellation_hybrid": false,
  "has_cancellation_pdf": false,
  "has_hybrid": false,
  "household": null,
  "household_name": null,
  "id": 173,
  "issuer_name": "SV Musterstadt",
  "lines": [
   {
    "amount": "150.00",
    "detail": "Soll 10 Std., geleistet 0 Std.: 10 Std. × 15,00 €",
    "electronic_data": {},
    "id": 1622,
    "is_dunning_fee": false,
    "is_fee": true,
    "member_name": "Skizzenbach, Timo",
    "membership": 4217,
    "text": "Ersatzbeitrag für fehlende Arbeitsstunden 2025",
    "vat_rate": null
   }
  ],
  "membership": 4217,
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
  "run": 5,
  "run_label": "2026",
  "sent_at": "2026-11-30T09:09:59.587370+01:00",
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
  "date": "2026-11-30",
  "department": null,
  "department_name": null,
  "document_kind": "invoice",
  "due_date": "2026-12-14",
  "dunned_at": null,
  "dunning_level": 0,
  "dunnings": [],
  "electronic_data": {},
  "has_cancellation_hybrid": false,
  "has_cancellation_pdf": false,
  "has_hybrid": false,
  "household": 6,
  "household_name": "Familie Beispiel",
  "id": 191,
  "issuer_name": "SV Musterstadt",
  "lines": [
   {
    "amount": "60.00",
    "detail": "aktiv",
    "electronic_data": {},
    "id": 1986,
    "is_dunning_fee": false,
    "is_fee": true,
    "member_name": "Annahmer, Anke",
    "membership": 4108,
    "text": "Annahmer, Anke",
    "vat_rate": null
   },
   {
    "amount": "150.00",
    "detail": "Soll 10 Std., geleistet 0 Std.: 10 Std. × 15,00 €",
    "electronic_data": {},
    "id": 1987,
    "is_dunning_fee": false,
    "is_fee": true,
    "member_name": "Annahmer, Anke",
    "membership": 4108,
    "text": "Annahmer, Anke: Ersatzbeitrag für fehlende Arbeitsstunden 2025",
    "vat_rate": null
   },
   {
    "amount": "60.00",
    "detail": "aktiv",
    "electronic_data": {},
    "id": 1988,
    "is_dunning_fee": false,
    "is_fee": true,
    "member_name": "Annahmer, Carsten",
    "membership": 4194,
    "text": "Annahmer, Carsten",
    "vat_rate": null
   },
   {
    "amount": "150.00",
    "detail": "Soll 10 Std., geleistet 0 Std.: 10 Std. × 15,00 €",
    "electronic_data": {},
    "id": 1989,
    "is_dunning_fee": false,
    "is_fee": true,
    "member_name": "Annahmer, Carsten",
    "membership": 4194,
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
  "run": 5,
  "run_label": "2026",
  "sent_at": "2026-11-30T09:10:00.525113+01:00",
  "status": "open",
  "status_label": "offen",
  "subject": "Mitgliedsbeiträge 2026 – Familie Beispiel",
  "total": "420.00",
  "vat": [],
  "version": 3
 },
 {
  "advance_invoices": [
   195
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
  "date": "2026-11-25",
  "department": null,
  "department_name": null,
  "document_kind": "final",
  "due_date": "2026-12-09",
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
   "service_end": "2026-11-09",
   "service_start": "2026-11-09"
  },
  "has_cancellation_hybrid": false,
  "has_cancellation_pdf": false,
  "has_hybrid": false,
  "household": null,
  "household_name": null,
  "id": 196,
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
    "id": 1996,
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
  "partner": 6,
  "payment_category": 218,
  "payments": [],
  "prepaid": "100.00",
  "project": 37,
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
  "date": "2026-10-01",
  "department": null,
  "department_name": null,
  "document_kind": "invoice",
  "due_date": "2026-10-15",
  "dunned_at": "2026-11-30",
  "dunning_level": 1,
  "dunnings": [
   {
    "date": "2026-11-30",
    "due_date": "2026-12-14",
    "fee": "2.50",
    "id": 5,
    "level": 1,
    "name": "Zahlungserinnerung",
    "sent_at": "2026-11-30T09:10:01.373287+01:00"
   }
  ],
  "electronic_data": {},
  "has_cancellation_hybrid": false,
  "has_cancellation_pdf": false,
  "has_hybrid": false,
  "household": null,
  "household_name": null,
  "id": 194,
  "issuer_name": "SV Musterstadt",
  "lines": [
   {
    "amount": "25.00",
    "detail": "",
    "electronic_data": {},
    "id": 1993,
    "is_dunning_fee": false,
    "is_fee": false,
    "member_name": "Erdachtberg, Mia",
    "membership": 4033,
    "text": "Schießstandmiete",
    "vat_rate": null
   },
   {
    "amount": "2.50",
    "detail": "30.11.2026",
    "electronic_data": {},
    "id": 1994,
    "is_dunning_fee": true,
    "is_fee": false,
    "member_name": null,
    "membership": null,
    "text": "Mahngebühr (Zahlungserinnerung)",
    "vat_rate": null
   }
  ],
  "membership": 4033,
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
    "booking_id": 1169,
    "booking_number": "2026-0063",
    "date": "2026-12-02",
    "id": 15,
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
  "next": "http://testserver/api/orgs/432/billing/invoices/?page=2&page_size=5",
  "previous": null,
  "results": [
   {
    "club": null,
    "club_name": null,
    "date": "2026-11-30",
    "department": null,
    "department_name": null,
    "document_kind": "invoice",
    "due_date": "2026-12-14",
    "dunned_at": null,
    "dunning_level": 0,
    "has_cancellation_pdf": true,
    "household": null,
    "household_name": null,
    "id": 193,
    "issuer_name": "SV Musterstadt",
    "membership": 4033,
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
    "date": "2026-11-30",
    "department": 433,
    "department_name": "Gren",
    "document_kind": "invoice",
    "due_date": "2026-12-14",
    "dunned_at": null,
    "dunning_level": 0,
    "has_cancellation_pdf": false,
    "household": null,
    "household_name": null,
    "id": 192,
    "issuer_name": "SV Musterstadt",
    "membership": null,
    "number": "R2026-0033",
    "outstanding": "79.70",
    "overdue": false,
    "paid": "50.00",
    "partner": null,
    "payment_category": null,
    "prepaid": "0.00",
    "project": 37,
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
    "date": "2026-11-30",
    "department": null,
    "department_name": null,
    "document_kind": "invoice",
    "due_date": "2026-12-14",
    "dunned_at": null,
    "dunning_level": 0,
    "has_cancellation_pdf": false,
    "household": null,
    "household_name": null,
    "id": 173,
    "issuer_name": "SV Musterstadt",
    "membership": 4217,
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
    "run": 5,
    "run_label": "2026",
    "sent_at": "2026-11-30T09:09:59.587370+01:00",
    "status": "open",
    "status_label": "offen",
    "subject": "Mitgliedsbeitrag 2026",
    "total": "150.00",
    "version": 3
   },
   {
    "club": null,
    "club_name": null,
    "date": "2026-11-30",
    "department": null,
    "department_name": null,
    "document_kind": "invoice",
    "due_date": "2026-12-14",
    "dunned_at": null,
    "dunning_level": 0,
    "has_cancellation_pdf": false,
    "household": 6,
    "household_name": "Familie Beispiel",
    "id": 191,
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
    "run": 5,
    "run_label": "2026",
    "sent_at": "2026-11-30T09:10:00.525113+01:00",
    "status": "open",
    "status_label": "offen",
    "subject": "Mitgliedsbeiträge 2026 – Familie Beispiel",
    "total": "420.00",
    "version": 3
   },
   {
    "club": null,
    "club_name": null,
    "date": "2026-11-25",
    "department": null,
    "department_name": null,
    "document_kind": "final",
    "due_date": "2026-12-09",
    "dunned_at": null,
    "dunning_level": 0,
    "has_cancellation_pdf": false,
    "household": null,
    "household_name": null,
    "id": 196,
    "issuer_name": "SV Musterstadt",
    "membership": null,
    "number": "R2026-0037",
    "outstanding": "138.00",
    "overdue": false,
    "paid": "0.00",
    "partner": 6,
    "payment_category": 218,
    "prepaid": "100.00",
    "project": 37,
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
    "date": "2026-10-01",
    "department": null,
    "department_name": null,
    "document_kind": "invoice",
    "due_date": "2026-10-15",
    "dunned_at": "2026-11-30",
    "dunning_level": 1,
    "has_cancellation_pdf": false,
    "household": null,
    "household_name": null,
    "id": 194,
    "issuer_name": "SV Musterstadt",
    "membership": 4033,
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
  "next": "http://testserver/api/orgs/432/billing/invoices/?page=3&page_size=5",
  "previous": "http://testserver/api/orgs/432/billing/invoices/?page_size=5",
  "results": []
 }
]

export const ueberblick: (BillingOverview)[] = [
 {
  "can_edit": true,
  "debits_pending": [
   {
    "collection_date": "2026-12-02",
    "id": 10,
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
   "created_at": "2026-11-30T08:09:57.311171Z",
   "id": 5,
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
