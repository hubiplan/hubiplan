// Erzeugt von scripts/feldabgleich.mjs aus backend/config/feldabgleich, nicht von Hand ändern.
// Echte Antworten des Servers (Demoverein, erfundene Daten). Meldet die Typprüfung
// hier einen Fehler, passen Server und Typ nicht zusammen: den Typ in
// src/api/language.ts anpassen (oder den Server).
import type { LanguageState } from '../../api/language.ts'

export const eigene: (LanguageState)[] = [
 {
  "default": "de",
  "language": "de",
  "languages": [
   {
    "code": "de",
    "name": "Deutsch"
   }
  ]
 }
]

export const oeffentlich: (LanguageState)[] = [
 {
  "default": "de",
  "languages": [
   {
    "code": "de",
    "name": "Deutsch"
   }
  ]
 }
]
