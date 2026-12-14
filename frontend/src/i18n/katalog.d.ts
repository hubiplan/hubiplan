// Englischer Katalog, beim Bauen geteilt (katalog/plugin.ts)
declare module 'virtual:hubiplan-en' {
  type Part = () => Promise<{ default: Record<string, unknown> }>
  /** Texte für Startpaket und gemeinsame Bausteine (in Entwicklung und Tests: alle) */
  export const kern: Part
  /** Texte je Seite (Name wie in lazyPage); in Entwicklung und Tests leer */
  export const teile: Record<string, Part | undefined>
}
