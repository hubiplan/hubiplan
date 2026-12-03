// Formen, die der Server liefert oder annimmt und die auch Oberflächenteile brauchen. Sie stehen
// hier, damit api/ nichts aus Komponenten, Seiten oder Lernhilfen einbinden muss
// (docs/architektur.md, Schichten; geprüft in test/Schichten.test.ts). Die Oberflächenteile
// geben sie unter ihrem gewohnten Namen weiter.

/** Genauigkeit eines Datums: Tag, nur Monat oder nur Jahr */
export type DatePrecision = 'day' | 'month' | 'year'

/** Bezeichnung der Untereinheiten mit Artikel und Fällen, fertig vom Server */
export type DeptTerms = Record<string, string>

export interface MenuLayoutArea {
  id: string
  label?: string
  label_en?: string
  /** Kennung eines Bereichs oder Menüpunkts, dessen Zeichen der Bereich trägt */
  icon?: string
}

/** Eigene Anordnung des Menüs */
export interface MenuLayout {
  v: 1
  areas: MenuLayoutArea[]
  /** Nur Abweichungen: Menüpunkt → Bereich */
  items: Record<string, string>
}

/** Kennzahlen für die Prüfliste vor dem Jahresabschluss */
export interface ClosingInput {
  bookings: number
  without_receipt: number
  tax_areas_enabled: boolean
  categories_without_area: number
  open_invoices?: number
  unbooked_debit_runs?: number
}

export type ColorSchemeChoice = 'auto' | 'light' | 'dark'

/** Bildausschnitt; Bildmaße in Pixeln des Originals */
export interface CropArea {
  x: number
  y: number
  width: number
  height: number
  /** Drehung in Grad (0, 90, 180, 270) */
  rotation: number
  /** Schlüssel des Formats, z. B. '1' oder '16:9' */
  aspect?: string
}
