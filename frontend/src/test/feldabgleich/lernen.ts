// Erzeugt von scripts/feldabgleich.mjs aus backend/config/feldabgleich, nicht von Hand ändern.
// Echte Antworten des Servers (Demoverein, erfundene Daten). Meldet die Typprüfung
// hier einen Fehler, passen Server und Typ nicht zusammen: den Typ in
// src/api/learning.ts anpassen (oder den Server).
import type { LearningData } from '../../api/learning.ts'

export const lernen: (LearningData)[] = [
 {
  "learning_aids": true,
  "learning_hidden": []
 }
]
