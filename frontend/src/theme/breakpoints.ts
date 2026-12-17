// Feste Umbruchbreiten für die ganze Oberfläche (UX-Audit 08.11., W-20 c): drei für den Inhalt,
// eine für die Kopfleiste und eine für den mittigen Block auf großen Bildschirmen. CSS kann keine
// Variablen in @media verwenden; die CSS-Dateien nehmen deshalb genau diese Werte, und
// test/UxAudit0811Runde3.test.tsx prüft, dass keine weiteren dazukommen.
/** Telefon: eine Spalte, Kurzformen */
export const BP_NARROW = '40rem'
/** Tablet: Seitenleiste wird zum Menü */
export const BP_MEDIUM = '50rem'
/** Großer Bildschirm: mehrspaltige Übersichten */
export const BP_WIDE = '64rem'

/**
 * Sehr großer Bildschirm: der mittige Block der Oberfläche wird breiter (zweite Stufe von
 * --shell-max in theme.css, Ralf 03.12.2026). Nur für den Rahmen, nicht für Seiten.
 */
export const BP_SHELL = '140rem'

/**
 * Kopfleiste: darunter stehen „Rückgängig“ und „Zu erledigen“ nur als Zeichen, darüber mit
 * Beschriftung (UI-/UX-Audit 17.12.2026, W-12). Nur für die Kopfleiste, nicht für Seiten.
 */
export const BP_HEADER = '80rem'

export const BREAKPOINTS = [BP_NARROW, BP_MEDIUM, BP_WIDE, BP_HEADER, BP_SHELL] as const

/** Ist das Fenster höchstens so breit wie die Umbruchbreite? */
export function atMost(bp: (typeof BREAKPOINTS)[number]): boolean {
  return typeof window.matchMedia === 'function' && window.matchMedia(`(max-width: ${bp})`).matches
}
