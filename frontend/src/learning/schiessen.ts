// Schießsport an der gezeigten Einheit; setzt LearningContext (ohne Kontext: an). Eigene
// kleine Datei, damit LearningContext die großen Lerntexte (content.ts) nicht ins Startpaket
// zieht (Leistung 14.12.2026).
let schiessen = true

export function setLearningShooting(on: boolean): void {
  schiessen = on
}

export function shootingOn(): boolean {
  return schiessen
}
