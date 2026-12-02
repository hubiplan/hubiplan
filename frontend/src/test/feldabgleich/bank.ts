// Erzeugt von scripts/feldabgleich.mjs aus backend/config/feldabgleich, nicht von Hand ändern.
// Echte Antworten des Servers (Demoverein, erfundene Daten). Meldet die Typprüfung
// hier einen Fehler, passen Server und Typ nicht zusammen: den Typ in
// src/api/bank.ts anpassen (oder den Server).
import type { BankAccessList, BankLine, BankStatement, Page } from '../../api/bank.ts'

export const auszuege: (Page<BankStatement>)[] = [
 {
  "count": 0,
  "next": null,
  "previous": null,
  "results": []
 }
]

export const zeilen: (Page<BankLine>)[] = [
 {
  "count": 0,
  "next": null,
  "previous": null,
  "results": []
 }
]

export const zugaenge: (BankAccessList)[] = [
 {
  "accesses": [],
  "available": false,
  "enabled": false
 }
]
