// Webseite der Einheit: Einrichtung, Zustand, Domains, Vorschau, Einwilligungen.
import { api, requestBlob } from './client.ts'
import type { CropArea } from './typen.ts'
import type { Gradient, PaletteColor } from './orgs.ts'

export type WebsiteState = 'off' | 'maintenance' | 'public'

export interface WebsiteSettings {
  state: WebsiteState
  maintenance_text: string
  blocks: Record<string, boolean>
  /** Anordnung des Menüs (Reihenfolge, Unterpunkte) */
  menu?: MenuNode[]
  /** Eigene Namen der Bausteine für Menü und Überschrift; fehlt = Standardname */
  block_names?: Record<string, string>
  /** Adressen der Links nach außen im Menü: ``link:<Nummer>`` → https://… (Name in block_names) */
  menu_links?: Record<string, string>
  /** Hauptpunkt des Menüs, der als Knopf hervorgehoben ist; leer = keiner */
  menu_button?: string
  /** Platz von Hauptpunkten (Webseite #75): footer = nur im Fuß, both = Menü und Fuß; fehlt = Menü */
  menu_places?: Record<string, MenuPlace>
  /** Bausteine der Startseite in ihrer Reihenfolge */
  home_sections: HomeSection[]
  /** Standarddesign der Webseite (classic, festive, sidebar, stage, newspaper, simple, bold, club) */
  design: string
  /** Eigene Farbzuordnung je Design: Rolle → Palettenplatz oder „light“/„dark“ */
  color_roles: ColorRoles
  /** Kopfbild statt Wappen und Vereinsname (Bild der Bilderverwaltung); mehrere seit #480 */
  header_image?: HeaderImageValue
  /** Kopfbild für schmale Bildschirme unter 600 px (Webseite #73), optional */
  header_image_narrow?: HeaderImageValue
  /** Stilregler (Feinabstimmung): nur verstellte; fehlt = wie das Design */
  style?: StyleValues
  /** Darstellung der festen Bereiche (G5): nur abweichende Varianten; fehlt = Standard */
  layouts?: Record<string, string>
  /** Festzeiten (webseite-individueller W8): andere Gestaltung im Zeitraum; gehört zum Entwurf */
  seasons?: Season[]
  /** Gewählter Hausstil (webseite-individueller W5): legt einzelne Regler fest; gehört zum Entwurf */
  house_style?: number | null
  /** Zusatzzeile unter dem Namen im Kopf (webseite-individueller W6 a), höchstens 80 Zeichen */
  tagline?: string
  /** Vereinssuche der Instanz (/vereine): eingetragen, Text, Angebote durch Komma getrennt */
  directory_listed?: boolean
  directory_text?: string
  directory_offers?: string
  name_format: NameFormat
  /** Namensform je Bereich (Issue #709), gehört zum Entwurf; fehlt ein Bereich, gilt name_format */
  name_formats?: Record<string, NameFormat>
  show_vacant: boolean
  /** Hauptinstrument aus dem Musikmodul unter dem Namen (fehlt bei älteren Ständen) */
  show_instrument?: boolean
  /** Titel (Dr., Prof. …) vor dem Namen; Standard aus */
  show_titles?: boolean
  /** Anschrift beim Vorstand, nur mit Einwilligung der Person */
  show_address?: boolean
  /** Mitgliederlisten mit Eintrittsjahr */
  show_member_since?: boolean
  missing_consent: 'omit' | 'nn'
  units_mode: 'all' | 'selected' | 'none'
  unit_ids: number[]
  include_unit_events: boolean
  include_parent_events: boolean
  /** weitergegebene Würden der Einheiten darüber (nur eigene Träger) */
  include_parent_honors: boolean
  allow_indexing: boolean
  /** Sprache der festen Texte auf der Webseite (de, en); Vereinsdaten bleiben, wie sie sind */
  language?: string
  contact_limit_per_hour: number
  /** Geschäftsstelle auf der Kontaktseite: Funktionsadresse, Telefon, Zeiten */
  office_on: boolean
  office_email: string
  office_phone: string
  office_hours: string
  /** Hinweisleiste oben auf allen Seiten (G6); leer = keine */
  notice_text?: string
  /** Ziel der Hinweisleiste wie bei Knöpfen; {} = keins */
  notice_target?: HomeTarget | Record<string, never>
  /** Zeitraum (JJJJ-MM-TT, Grenzen eingeschlossen); null = offen */
  notice_from?: string | null
  notice_until?: string | null
  /** Aussehen der Hinweisleiste (Ralf 16.11.2026) */
  notice_style?: 'accent' | 'alert' | 'festive' | 'quiet'
  notice_place?: 'top' | 'below' | 'float'
  notice_icon?: 'auto' | 'megaphone' | 'calendar' | 'star' | 'info' | 'alert' | 'none'
  /** Beschriftung des Knopfs, nur mit Ziel; leer = „Mehr erfahren“ */
  notice_button?: string
  /** Countdown bis zu diesem Tag (JJJJ-MM-TT); null = Datum des Termins als Ziel oder keiner */
  notice_date?: string | null
  /** Server, von denen ein KI-Assistent Bilder per Adresse holen darf (W3); fehlt = keine */
  image_hosts?: string[]
}

export type ColorRoles = Record<string, Record<string, number | string>>

/** Stilregler: Stufe (Text) oder Schalter (ja/nein) */
export type StyleValues = Record<string, string | boolean>

/** Stufen je Regler ("switch" = Schalter) und vom Design gesperrte Regler oder Stufen */
/** Bereich mit seinen Darstellungen (G5); die erste ist der Standard */
export interface LayoutArea {
  area: string
  variants: { key: string; label: string }[]
}

export interface StyleCatalog {
  /** 'fonts': eigene Schriftfolge als Text mit Komma (#526) */
  options: Record<string, string[] | 'switch' | 'fonts'>
  locks: Record<string, Record<string, string[] | null>>
  /** Stufe, die jedes Standarddesign ohne eigene Wahl zeigt (fehlt bei älteren Ständen) */
  defaults?: Record<string, Record<string, string | boolean>>
  /** Voreinstellungen: mehrere Regler auf einmal (fehlt bei älteren Ständen) */
  presets?: Record<string, Record<string, string | boolean>>
}
/** Farben je Rolle eines Designs */
export type RoleColors = Record<
  string,
  {
    color: string
    on_color: string
    /** Verlauf statt Vollfarbe (Kopf, Fuß, Bänder, Zierlinien) */
    gradient?: { from: string; to: string; direction: string }
  }
>

export interface DesignInfo {
  key: string
  label: string
  hint: string
  roles: {
    key: string
    label: string
    default: number | string | null
    /** Rolle kann einen Verlauf nehmen */
    gradient?: boolean
    /** Rolle in jedem Design (Text, Flächen, Hintergrund); Vorgabe ist das Design */
    common?: boolean
  }[]
  /** Eingespieltes Designpaket statt Standarddesign (fehlt bei älteren Ständen) */
  package?: boolean
  /** Skizze wie dieses Standarddesign */
  sketch?: string
}

/** Eingespieltes Designpaket: der Installation oder nur dieser Einheit (#481) */
export interface DesignPackage {
  key: string
  label: string
  label_en: string
  hint: string
  /** für diese Webseite freigegeben */
  released: boolean
  /** diese Webseite nutzt es gerade */
  in_use: boolean
  released_count: number
  templates: string[]
  /** „unit“: nur für diese Einheit eingespielt; sonst für die ganze Installation */
  scope?: 'unit' | 'installation'
  /** von Plattformverwaltern gesperrt: keine Webseite zeigt es */
  blocked?: boolean
  /** darf hier freigegeben und gelöscht werden */
  can_change?: boolean
  created_at: string
  updated_at: string
}

/** Paket einer Einheit in der Liste der Plattformverwalter (#481) */
export interface UnitDesignPackage {
  id: number
  key: string
  label: string
  unit: string
  blocked: boolean
  css_bytes: number
  created_at: string
  updated_at: string
}

/** Ergebnis der Prüfung eines Pakets vor dem Einspielen */
export interface DesignPackageCheck {
  key: string
  label: string
  label_en: string
  hint: string
  sketch: string
  roles: string[]
  templates: string[]
  css_bytes: number
  warnings: string[]
  exists: boolean
  source: string
  scope?: 'unit' | 'installation'
}

export interface DesignImportOptions {
  key: string
  label: string
  label_en: string
  check?: boolean
  replace?: boolean
  /** Plattformverwalter: nur für diese Einheit statt für die Installation */
  unit?: boolean
}

/** Punkt im Menübaum (höchstens zwei Ebenen) */
export type MenuPlace = 'footer' | 'both'

export interface MenuNode {
  key: string
  children: MenuNode[]
}

/** Möglicher Menüpunkt: Baustein, eigene Textseite, Würde oder Überschrift */
/** „Vorname Name“, „V. Nachname“ (Issue #709) oder „Vorname N.“ */
export type NameFormat = 'full' | 'short' | 'initial'

export interface MenuItem {
  key: string
  /** Name im Menü (eigener Name oder Standard) */
  label: string
  /** Standardname (fehlt bei älteren Ständen) */
  default_label?: string
  /** Lässt sich unter „Bausteine“ umbenennen */
  renamable?: boolean
  hint: string
  /** Baustein, der den Punkt ein- und ausschaltet */
  toggle: string | null
  /** Überschrift ohne eigene Seite (z. B. „Geschichte“) */
  heading: boolean
  /** Standard-Oberpunkt */
  parent: string | null
  /** Adresse eines Links nach außen */
  url?: string | null
}

/** Eigene Abschnitte der Startseite (G3): mehrfach einsetzbar */
export type HomeKind =
  | 'text'
  | 'text_image'
  | 'banner'
  | 'buttons'
  | 'tiles'
  | 'event'
  | 'album'
  | 'quote'
  | 'contacts'
  | 'faq'
  | 'partners'
  | 'directions'
  | 'event_list'
  | 'document'
  | 'video'
  | 'chronicle'
  | 'facts'
  | 'divider'
  /** laufender Zähler bis zu einem Termin oder Zeitpunkt (Ralf 14.11.2026) */
  | 'countdown'
  | 'join'
  | 'donation'
  | 'hours'
  | 'columns'
  | 'table'
  | 'timeline'
  | 'program'
  | 'callout'
  | 'accordion'
  | 'images'
  | 'downloads'
  | 'unit_honors'
  | 'competition'
  | 'team'
  | 'matches'
  | 'albums'
  | 'posts'
  | 'app'
  | 'live_facts'
  /** nur auf Textseiten (G6): schmales Bild über der Überschrift */
  | 'cover'

/** Ziel eines Knopfs oder einer Kachel: Menüpunkt, Termin oder Link nach außen */
/** Kopfbild: null, eine Bildnummer oder ab zwei Bildern eine Liste (#480) */
export type HeaderImageValue = number | number[] | null

/** Ziel; ``anchor`` (W6 c) springt zu einem Abschnitt der Seite, ohne Seite der Startseite */
export type HomeTarget =
  | { page: string; anchor?: string }
  | { anchor: string }
  | { unit: number }
  | { event: number }
  | { url: string }
  | null

export interface HomeButton {
  label: string
  target: HomeTarget
  /** Symbol (W6 d), leer = keins */
  icon?: string
}

export interface HomeTile {
  title: string
  text: string
  image: number | null
  target: HomeTarget
  /** Webseite #115: Knopf unten in der Kachel (nur mit Ziel); fehlt bei älteren Ständen */
  button?: string
  icon?: string
}

/** Inhalt eines eigenen Abschnitts; welche Felder zählen, hängt von der Art ab */
export interface HomeSectionData {
  title?: string
  text?: string
  image?: number | null
  side?: 'left' | 'right' | 'top' | 'bottom'
  /** Bildplatz ohne Bild (#491): Notiz für die Vorschau */
  image_note?: string
  /** Text mit Bild: small/half; Trenner: small/large */
  size?: 'small' | 'half' | 'large'
  line?: string
  height?: 'low' | 'high'
  buttons?: HomeButton[]
  align?: 'left' | 'center' | 'right'
  tiles?: HomeTile[]
  /** Kacheln 2|3, Bilder 2|3|4 */
  columns?: 2 | 3 | 4
  event?: number | null
  album?: number | null
  count?: number
  /** Wie lange aktuell: Tage nach Wettbewerb, Album oder Beitrag; fehlt/null = immer */
  days?: number | null
  name?: string
  roles?: number[]
  /** Häufige Fragen, Partner, Zahlen: Einträge je nach Art */
  items?: HomeItem[]
  place?: number | null
  category?: number | null
  document?: number | null
  url?: string
  label?: string
  /** Trenner: line/space; Hinweis-Kasten: info/warning/success */
  style?: 'line' | 'space' | 'info' | 'warning' | 'success'
  /** Spendenaufruf */
  holder?: string
  iban?: string
  bic?: string
  purpose?: string
  goal?: number | null
  raised?: number | null
  /** Tabelle: Spaltenköpfe und Zeilen */
  head?: string[]
  rows?: string[][]
  /** Download-Liste: Dokumentnummern */
  documents?: number[]
  /** Würdenträger einer Untereinheit */
  unit?: number | null
  /** Ergebnisse eines Wettbewerbs */
  competition?: number | null
  /** Mannschaft (Spielbetrieb) */
  team?: number | null
  /** Neueste Beiträge */
  channel?: 'all' | 'own' | 'instagram' | 'facebook'
  /** Mitgliederbereich und App */
  qr?: boolean
  store?: boolean
  /** Countdown: Ziel ist ein Termin oder ein frei gewählter Zeitpunkt (Ortszeit) */
  mode?: 'event' | 'date'
  at?: string
  /** Countdown nach Ablauf: ausblenden oder Text zeigen */
  after?: 'hide' | 'text'
  after_text?: string
}

/** Eintrag einer Liste: Frage/Antwort, Partner (Name, Logo, Link) oder Zahl mit Text */
export interface HomeItem {
  /** Zeiten, Programm: Tag; Zeitstrahl: Zeitangabe */
  day?: string
  time?: string
  note?: string
  when?: string
  /** Zwei Spalten, Aufklappbar, Zeitstrahl */
  title?: string
  text?: string
  caption?: string
  /** Zahlen aus HUBIplan: members, years, units */
  fact?: string
  question?: string
  answer?: string
  name?: string
  image?: number | null
  url?: string
  value?: string
  label?: string
  icon?: string
}

export interface HomeSection {
  key: string
  on: boolean
  /** Hintergrund: keiner, hell oder Palettenfarbe p0 … p9 (G3; fehlt bei älteren Ständen) */
  bg?: string
  width?: 'content' | 'text' | 'full'
  /** Spalte im Design „Zeitung“ */
  column?: 'main' | 'side'
  /** Nur „Aktuelle Ergebnisse“: Tage nach dem Wettbewerb; null = immer */
  days?: number | null
  /** Wasserzeichen hinter einem Abschnitt mit Hintergrund (Webseite #123): Wappen oder Bildnummer */
  mark?: 'logo' | number | null
  /** Aussehen aus der Galerie (Konzept webseite-individueller W1/W2): fehlt = „flat“, dann
   * gilt der Hintergrund aus ``bg`` */
  look?: 'flat' | 'card' | 'highlight' | 'photo'
  align?: 'left' | 'center'
  space?: 'normal' | 'compact' | 'generous'
  /** Kante zum nächsten Abschnitt, nur bei Farbe, Verlauf oder Bild */
  edge?: 'straight' | 'slant' | 'wave'
  /** Bild dahinter (Bildnummer) und Bildausschnitt, nur bei look „photo“ */
  photo?: number | null
  focus?: 'center' | 'top' | 'bottom'
  /** Fotos in Originalfarben trotz Regler „Fotos“ (webseite-individueller W10) */
  tone?: 'styled' | 'original'
  /** Neben den vorigen Abschnitt stellen (W11, Reihe aus zwei oder drei) */
  beside?: boolean
  /** Sprungmarke (W6 c): Kurzadresse wie „anfahrt“, eindeutig je Seite */
  anchor?: string
  /** Aufbau einer Textseite (W6 f), nur am Abschnitt „body“ */
  page_layout?: 'aside' | 'toc'
  /** Gestaltung je Seite (W12): abweichende Regler für den Inhalt, nur am Abschnitt „body“ */
  page_style?: StyleValues
  /** Aufteilung einer Zweierreihe, am ersten der Reihe */
  split?: 'equal' | 'wide_first' | 'wide_last'
  /** Nur „Bilderkarussell“ (Webseite #122): Titelzeilen (eine je Zeile) und Oberzeile */
  title?: string
  kicker?: string
  /** Nur eigene Abschnitte (Schlüssel c:…) */
  kind?: HomeKind
  data?: HomeSectionData
}

/** Auswahl für eigene Abschnitte: Rollen auf der Webseite, Alben, kommende Termine */
export interface HomeChoices {
  roles: { id: number; name: string }[]
  albums: { id: number; title: string }[]
  events: { id: number; title: string; starts_at: string; external?: boolean }[]
  places?: { id: number; name: string }[]
  categories?: { id: number; name: string }[]
  documents?: { id: number; title: string }[]
  /** Würdenträger einer Untereinheit, Ergebnisse eines Wettbewerbs, Zahlen aus HUBIplan */
  units?: { id: number; name: string }[]
  competitions?: { id: number; title: string; date: string }[]
  /** Mannschaften mit „Auf der Webseite zeigen“ */
  teams?: { id: number; name: string; league: string }[]
  live_facts?: Record<string, string>
}

export interface WebsiteDomain {
  id: number
  hostname: string
  is_primary: boolean
}

export interface PreviewLink {
  id: number
  label: string
  expires_at: string
  revoked_at: string | null
  is_active: boolean
  created_at: string
  created_by: string
  token?: string
  url?: string | null
}

/** Kurzlebiger Schlüssel für „Vorschau öffnen“. Die Oberfläche schickt ihn per Formular
 * (POST an ``action``), damit er in keiner Adresse steht; ``url`` ist der alte Link mit dem
 * Schlüssel (nur noch für die KI-Assistenten). */
export interface OpenPreview {
  token: string
  url: string | null
  /** ``{Webseite}vorschau/``; null ohne Domain */
  action: string | null
  /** Testserver mit einer Adresse für alle Webseiten: welche gemeint ist */
  seite: string | null
}

export interface WebsiteCheck {
  key: string
  label: string
  ok: boolean
  blocking: boolean
  hint: string
}

export interface WebsitePrivacy {
  privacy_mode: 'text' | 'link'
  privacy_text: string
  privacy_url: string
}

export interface Website extends WebsiteSettings, WebsitePrivacy {
  privacy_generated_at: string | null
  privacy_published_text: string
  privacy_published_at: string | null
  checks: WebsiteCheck[]
  public_key: string
  effective_state: WebsiteState
  url: string | null
  /** Mögliche Menüpunkte in Standardreihenfolge (fehlt bei älteren Ständen) */
  menu_items?: MenuItem[]
  /** Farben je Rolle für jedes Design (Skizzen) */
  design_colors?: Record<string, RoleColors>
  /** Hausstile mit festgelegten Reglern (webseite-individueller W5), nach Nummer */
  house_styles?: Record<string, { name: string; fixed: string[] }>
  domains: WebsiteDomain[]
  preview_links: PreviewLink[]
  /** Entwurf der Gestaltung: nur Abweichungen vom veröffentlichten Stand (fehlt bei älteren Ständen) */
  draft?: DesignDraft
  /** Frühere veröffentlichte Gestaltungen, neueste zuerst */
  design_versions?: DesignVersion[]
  /** Zuletzt veröffentlichte Fassungen der Texte und Textseiten, neueste zuerst */
  text_versions?: TextVersion[]
  /** F7: Entwurf ändert nur Inhalte der Abschnitte (dann auch mit „Inhalte bearbeiten“) */
  draft_content_only?: boolean
}

/** Festzeit: im Zeitraum (beide Tage eingeschlossen) eine andere Gestaltung (W8) */
export interface Season {
  id: string
  name: string
  /** JJJJ-MM-TT */
  start: string
  end: string
  /** leer = wie die Webseite */
  design: string
  /** nur abweichende Regler, über die normalen gelegt */
  style: StyleValues
  /** Kopfbilder, leer = wie die Webseite */
  header_image: number[]
  /** kurzer Hinweis oben auf der Webseite */
  notice: string
  /** in der Vorschau zeigen, auch außerhalb des Zeitraums */
  preview: boolean
}

/** Was der Entwurf umfasst (Konzept webseite-baukasten G2) */
export const DRAFT_FIELDS = [
  'design',
  'color_roles',
  'style',
  'header_image',
  'header_image_narrow',
  'home_sections',
  'layouts',
  // Namensform je Bereich (Issue #709)
  'name_formats',
  // Menü mit Namen, Links und Knopf (KI-Schnittstelle W2): erst nach „Veröffentlichen“ sichtbar
  'menu',
  'block_names',
  'menu_links',
  'menu_button',
  'menu_places',
  // Festzeiten (webseite-individueller W8)
  'seasons',
  // Hausstil (webseite-individueller W5)
  'house_style',
] as const
export type DraftField = (typeof DRAFT_FIELDS)[number]
export type DesignDraft = Partial<Pick<WebsiteSettings, DraftField>>

export function hasDraft(website: Website): boolean {
  return Object.keys(website.draft ?? {}).length > 0
}

export interface DesignVersion {
  id: number
  published_at: string
  published_by: string
}

/** Veröffentlichte Fassung eines Textes (Begrüßung, Textseite, Untereinheit, Einleitung) */
export interface TextVersion {
  id: number
  text: number
  title: string
  kind: string
  published_at: string
  published_by: string
  /** Diese Fassung ist jetzt öffentlich */
  current: boolean
}

/** Was der Abschnitts-Baukasten braucht (Startseite: WebsiteData, Textseiten: Texte-Liste) */
export type SectionOptions = Pick<
  WebsiteData,
  | 'block_labels'
  | 'home_labels'
  | 'home_hints'
  | 'home_needs_block'
  | 'home_kinds'
  | 'home_kind_hints'
  | 'home_kind_needs_block'
  | 'home_choices'
  | 'palette'
  | 'gradients'
  | 'units'
>
export interface SectionSite {
  menu_items?: MenuItem[]
}
/** Abschnitte der Textseiten (G4): Auswahl und Bereiche der Webseite */
export type PageSectionOptions = SectionOptions & SectionSite & { blocks: Record<string, boolean> }

export interface WebsiteData {
  module_enabled: boolean
  can_manage: boolean
  can_edit_content: boolean
  /** F7: Inhalte der Startseiten-Abschnitte bearbeiten (fehlt bei älteren Ständen) */
  can_edit_home_content?: boolean
  preview_only: boolean
  block_labels: Record<string, string>
  /** Kurze Erklärung je Baustein (fehlt bei älteren Ständen) */
  block_hints?: Record<string, string>
  /** Bausteine der Startseite: Name, Erklärung, nötiger Bereich der Webseite */
  home_labels?: Record<string, string>
  home_hints?: Record<string, string>
  home_needs_block?: Record<string, string>
  /** Eigene Abschnitte (G3): Arten mit Hinweis und nötigem Bereich */
  /** ohne Arten, die es nur auf Textseiten gibt (Titelbild) */
  home_kinds?: Partial<Record<HomeKind, string>>
  /** fehlt für Arten, die es nur auf Textseiten gibt (Titelbild) */
  home_kind_hints?: Partial<Record<HomeKind, string>>
  home_kind_needs_block?: Partial<Record<HomeKind, string>>
  home_choices?: HomeChoices
  /** Untereinheiten in Baumreihenfolge; `parent` leer: oberste Ebene (fehlt bei älteren Ständen) */
  units: { id: number; name: string; parent?: number | null }[]
  /** Reihenfolge der Untereinheiten hier ziehen dürfen (wie unter „Untereinheiten“) */
  can_sort_units?: boolean
  /** Es gibt Einheiten darüber, deren öffentliche Termine die Webseite zeigen kann */
  has_parent_units?: boolean
  /** Standarddesigns zur Auswahl (fehlt bei älteren Ständen) */
  designs?: DesignInfo[]
  /** Farben der Einheit: Haupt-, Zweit- und weitere Farben */
  palette?: PaletteColor[]
  /** Verläufe der Einheit (Einstellungen › Erscheinungsbild) */
  gradients?: Gradient[]
  /** Darf Designpakete einspielen und freigeben (Plattformverwalter) */
  /** Designpakete einspielen (für die eigene Einheit, #481) */
  can_import_designs?: boolean
  /** Plattformverwalter: auch für die Installation einspielen, Pakete der Einheiten sperren */
  designs_platform?: boolean
  /** Stilregler der Feinabstimmung (fehlt bei älteren Ständen) */
  style_catalog?: StyleCatalog
  /** Darstellung der festen Bereiche (G5, fehlt bei älteren Ständen) */
  layout_catalog?: LayoutArea[]
  website: Website | null
}

export interface ConsentCategory {
  category: string
  label: string
  kind: 'consent' | 'objection'
  active: boolean
  published: boolean
  since: string | null
  source: string
  history: { since: string; source: string; ended_at: string | null; ended_source: string }[]
}

/** Vorlage: ein Abschnitt, die Startseite oder die Abschnitte einer Textseite (W9) */
export type TemplateKind = 'section' | 'home' | 'page'
export interface SectionTemplate {
  id: number
  name: string
  kind: TemplateKind
  sections: HomeSection[]
  /** ohne Einheit: für alle Einheiten freigegeben (Plattformverwaltung) */
  for_all: boolean
  can_delete: boolean
  created_at: string
}
/** Startvorlage je Vereinsart */
export interface StarterTemplate {
  key: string
  label: string
  hint: string
  sections: HomeSection[]
}
/** Eigenes Design oder Hausstil (webseite-individueller W5): nur Werte, kein CSS */
export interface OwnDesignValues {
  design: string
  color_roles: ColorRoles
  style: StyleValues
  layouts: Record<string, string>
}
export interface OwnDesign {
  id: number
  name: string
  hint: string
  values: OwnDesignValues
  /** Regler, die ein Hausstil festlegt */
  fixed: string[]
  house_style: boolean
  /** Von einer Einheit darüber */
  inherited: boolean
  can_delete: boolean
}
export interface OwnDesigns {
  designs: OwnDesign[]
  can_share: boolean
}

export interface SectionTemplates {
  templates: SectionTemplate[]
  starters: StarterTemplate[]
  suggested: string
  can_share: boolean
}

const base = (org: number) => `/api/orgs/${org}/website/`

export const websiteApi = {
  get: (org: number) => api.get<WebsiteData>(base(org)),
  setup: (org: number) => api.post<WebsiteData>(base(org)),
  save: (
    org: number,
    data: Partial<WebsiteSettings & WebsitePrivacy> & {
      draft?: DesignDraft
      /** Geladener Stand der Startseite: der Server gleicht je Abschnitt ab */
      draft_base?: { home_sections: HomeSection[] }
    },
  ) => api.put<WebsiteData>(base(org), data),
  publishDesign: (org: number) => api.post<WebsiteData>(`${base(org)}design/publish/`),
  /** F7: nur Inhalte vorhandener Abschnitte der Startseite, auch mit „Inhalte bearbeiten“ */
  saveHomeContent: (org: number, home_sections: HomeSection[], loaded?: HomeSection[]) =>
    api.put<WebsiteData>(`${base(org)}home-content/`, {
      home_sections,
      ...(loaded ? { home_sections_base: loaded } : {}),
    }),
  publishHomeContent: (org: number) => api.post<WebsiteData>(`${base(org)}home-content/publish/`),
  discardDesign: (org: number) => api.post<WebsiteData>(`${base(org)}design/discard/`),
  restoreDesign: (org: number, id: number) =>
    api.post<WebsiteData>(`${base(org)}design/versions/${id}/restore/`),
  generatePrivacy: (org: number) => api.post<WebsiteData>(`${base(org)}privacy/generate/`),
  publishPrivacy: (org: number) => api.post<WebsiteData>(`${base(org)}privacy/publish/`),
  remove: (org: number) => api.del(base(org)),
  addDomain: (org: number, hostname: string, isPrimary = false) =>
    api.post<WebsiteDomain>(`${base(org)}domains/`, { hostname, is_primary: isPrimary }),
  makePrimary: (org: number, id: number) =>
    api.put<WebsiteDomain>(`${base(org)}domains/${id}/`, {}),
  removeDomain: (org: number, id: number) => api.del(`${base(org)}domains/${id}/`),
  addPreviewLink: (org: number, label: string, days: number) =>
    api.post<PreviewLink>(`${base(org)}preview-links/`, { label, days }),
  revokePreviewLink: (org: number, id: number) => api.del(`${base(org)}preview-links/${id}/`),
  designPackages: (org: number) => api.get<DesignPackage[]>(`${base(org)}design-packages/`),
  // Abschnitts- und Seitenvorlagen (webseite-individueller W9)
  templates: (org: number) => api.get<SectionTemplates>(`${base(org)}templates/`),
  addTemplate: (
    org: number,
    template: { name: string; kind: TemplateKind; sections: HomeSection[]; for_all?: boolean },
  ) => api.post<SectionTemplate>(`${base(org)}templates/`, template),
  removeTemplate: (org: number, id: number) => api.del(`${base(org)}templates/${id}/`),
  // Eigene Designs und Hausstil (webseite-individueller W5)
  ownDesigns: (org: number) => api.get<OwnDesigns>(`${base(org)}own-designs/`),
  addOwnDesign: (
    org: number,
    item: {
      name: string
      hint: string
      values: OwnDesignValues
      house_style?: boolean
      fixed?: string[]
    },
  ) => api.post<OwnDesign>(`${base(org)}own-designs/`, item),
  removeOwnDesign: (org: number, id: number) => api.del(`${base(org)}own-designs/${id}/`),
  importDesign: (org: number, file: File, options: DesignImportOptions) => {
    const form = new FormData()
    form.append('file', file)
    if (options.key) form.append('key', options.key)
    if (options.label) form.append('label', options.label)
    if (options.label_en) form.append('label_en', options.label_en)
    if (options.check) form.append('check', '1')
    if (options.replace) form.append('replace', '1')
    if (options.unit) form.append('unit', '1')
    return api.post<{ ok: boolean; package: DesignPackageCheck | DesignPackage }>(
      `${base(org)}design-packages/`,
      form,
    )
  },
  releaseDesign: (org: number, key: string, released: boolean) =>
    api.patch<DesignPackage>(`${base(org)}design-packages/${key}/`, { released }),
  removeDesign: (org: number, key: string) => api.del(`${base(org)}design-packages/${key}/`),
  unitDesignPackages: (org: number) =>
    api.get<UnitDesignPackage[]>(`${base(org)}design-package-units/`),
  blockUnitDesign: (org: number, id: number, blocked: boolean) =>
    api.patch<UnitDesignPackage>(`${base(org)}design-package-units/`, { id, blocked }),
  exportDesign: (org: number, key: string) =>
    requestBlob('GET', `${base(org)}design-packages/${key}/export/`),
  openPreview: (org: number) => api.post<OpenPreview>(`${base(org)}preview/`),
  consents: (org: number, membership: number) =>
    api.get<ConsentList>(`/api/orgs/${org}/members/${membership}/publication/`),
  setConsent: (
    org: number,
    membership: number,
    data: { category: string; active: boolean; source?: 'board' | 'paper'; on?: string },
  ) =>
    api.put<{ categories: ConsentCategory[] }>(
      `/api/orgs/${org}/members/${membership}/publication/`,
      data,
    ),
}

/** intro = Einleitung eines festen Bereichs (G5), Adresse = Bereich */
export type TextKind = 'greeting' | 'page' | 'unit' | 'intro'

/** Seite der eigenen Webseite, verlinkt als seite:<ziel> */
export interface LinkTarget {
  href: string
  label: string
}

export interface WebsiteImage {
  id: number
  key: string
  caption: string
  alt_text: string
  /** Urheber/in; die Webseite zeigt „Foto: …“ */
  credit?: string
  /** bewusst ohne Beschreibung (reiner Schmuck) */
  decorative?: boolean
  width: number
  height: number
  url: string
  small_url: string
  markdown: string
  uploaded_at: string
  /** ganzes Original (zum neuen Zuschneiden) */
  original_url?: string
  /** gehört zu einer Untereinheit (leer: Verein allgemein) */
  department?: number | null
  department_name?: string | null
  /** zuletzt gewählter Ausschnitt (leer: ganzes Bild) */
  crop?: Partial<CropArea>
  version?: number
  updated_at?: string
  /** steht in einem Text (Entwurf oder veröffentlicht) */
  used?: boolean
  /** Aufnahmezeit aus der Kamera (zum Sortieren der Galerie) */
  taken_at?: string | null
  file_name?: string
}

/** Bild mit den Stellen, an denen es verwendet wird */
export interface WebsiteImageDetail extends WebsiteImage {
  /** ``text`` bei Texten, ``album`` bei Alben der Galerie */
  usage: {
    text: number | null
    album?: number
    header?: boolean
    label: string
    places: string[]
  }[]
}

/** Neues Bild: ``file`` ist der Ausschnitt, ``original`` die ganze Datei */
export interface ImageUpload {
  file: File
  original?: File | null
  crop?: CropArea | null
  caption?: string
  alt_text?: string
  credit?: string
  decorative?: boolean
  department?: number | null
}

function imageForm(data: ImageUpload): FormData {
  const form = new FormData()
  form.append('file', data.file)
  if (data.original && data.crop) {
    form.append('original', data.original)
    form.append('crop', JSON.stringify(data.crop))
  }
  if (data.caption) form.append('caption', data.caption)
  if (data.alt_text) form.append('alt_text', data.alt_text)
  if (data.credit) form.append('credit', data.credit)
  if (data.decorative) form.append('decorative', 'true')
  if (data.department) form.append('department', String(data.department))
  return form
}

export interface WebsiteTextSummary {
  /** Fassung gegen gleichzeitiges Bearbeiten */
  version?: number
  id: number
  kind: TextKind
  kind_label: string
  department: number | null
  department_name: string | null
  slug: string
  /** Einleitung (G5): Name des Bereichs */
  area_label?: string | null
  menu_position: number
  show_in_menu: boolean
  title: string
  is_published: boolean
  has_changes: boolean
  published_at: string | null
  updated_at: string
  /** Veranstaltungsseite (Anmeldung A4): zugehöriger Termin; fehlt bei älteren Ständen */
  event?: {
    id: number
    title: string
    starts_at: string
    ends_at: string | null
    is_public: boolean
  } | null
  /** Veranstaltungsseite nach dem Ende von der Webseite nehmen */
  hide_after_event?: boolean
}

export interface WebsiteText extends WebsiteTextSummary {
  body: string
  image: number | null
  image_data: WebsiteImage | null
  /** Bilderkarussell der Begrüßung (IDs in Reihenfolge) */
  gallery: number[]
  /** Sekunden bis zum nächsten Bild im Karussell */
  gallery_interval: number
  /** Karussell beginnt mit einem zufälligen Bild statt mit dem ersten */
  gallery_random: boolean
  /** Bildunterschriften unter Bild und Karussell auf der Webseite zeigen */
  show_captions?: boolean
  /** Zeitleiste der Chronik (nur Textseite „geschichte“) */
  timeline: TimelineEntry[]
  has_timeline: boolean
  timeline_newest_first?: boolean
  /** Abschnitte der Textseite (G4); „body“ ist Bild und Text oben (fehlt bei älteren Ständen) */
  sections?: HomeSection[]
  published_title: string
  published_body: string
  revisions: { id: number; title: string; published_at: string; published_by: string }[]
}

export interface TextDraft {
  kind?: TextKind
  department?: number | null
  slug?: string
  menu_position?: number
  show_in_menu?: boolean
  title?: string
  body?: string
  image?: number | null
  gallery?: number[]
  gallery_interval?: number
  gallery_random?: boolean
  show_captions?: boolean
  timeline?: TimelineEntry[]
  timeline_newest_first?: boolean
  sections?: HomeSection[]
  hide_after_event?: boolean
}

/** Eintrag der Zeitleiste: ein Jahr oder ein Zeitraum (`until`), kurz gehalten.
 * Ein Kapitel ist eine Zwischenüberschrift; die Ereignisse ab seinem Jahr stehen darunter. */
export interface TimelineEntry {
  kind: 'event' | 'chapter'
  year: number | null
  until: number | null
  title: string
  text: string
  /** bis zu sechs Bilder (Ralf 02.11.) */
  images: number[]
  /** auto = abwechselnd links/rechts, below = groß unter dem Text (Ralf 02.11.) */
  image_position: ImagePosition
}

export type ImagePosition = 'auto' | 'left' | 'right' | 'below'

/** Chronik (Modul „Chronik“): Textseite „geschichte“ mit Zeitleiste, auch ohne Webseite */
export interface ChronicleState {
  text: WebsiteText | null
  can_edit: boolean
  website: boolean
}

export const chronicleApi = {
  get: (org: number) => api.get<ChronicleState>(`/api/orgs/${org}/chronicle/`),
}

export const contentApi = {
  texts: (org: number) => api.get<WebsiteTextList>(`${base(org)}texts/`),
  text: (org: number, id: number) => api.get<WebsiteText>(`${base(org)}texts/${id}/`),
  create: (org: number, data: TextDraft) => api.post<WebsiteText>(`${base(org)}texts/`, data),
  /** Veranstaltungsseite zu einem öffentlichen Termin anlegen oder die vorhandene holen */
  eventPage: (org: number, event: number) =>
    api.post<WebsiteText>(`${base(org)}texts/event-page/`, { event }),
  save: (org: number, id: number, data: TextDraft) =>
    api.put<WebsiteText>(`${base(org)}texts/${id}/`, data),
  remove: (org: number, id: number) => api.del(`${base(org)}texts/${id}/`),
  publish: (org: number, id: number) => api.post<WebsiteText>(`${base(org)}texts/${id}/publish/`),
  unpublish: (org: number, id: number) =>
    api.delWith<WebsiteText>(`${base(org)}texts/${id}/publish/`, {}),
  restore: (org: number, id: number, rev: number) =>
    api.post<WebsiteText>(`${base(org)}texts/${id}/revisions/${rev}/restore/`),
  /** Excel/CSV lesen; gespeichert wird nichts, die Einträge kommen in den Entwurf */
  importTimeline: (org: number, id: number, file: File) => {
    const form = new FormData()
    form.append('file', file)
    return api.post<{ entries: TimelineEntry[]; errors: { line: number; message: string }[] }>(
      `${base(org)}texts/${id}/timeline-import/`,
      form,
    )
  },
  images: (org: number) => api.get<WebsiteImage[]>(`${base(org)}images/`),
  upload: (org: number, data: ImageUpload) =>
    api.post<WebsiteImage>(`${base(org)}images/`, imageForm(data)),
  image: (org: number, id: number) => api.get<WebsiteImageDetail>(`${base(org)}images/${id}/`),
  saveImage: (
    org: number,
    id: number,
    data: {
      caption?: string
      alt_text?: string
      credit?: string
      decorative?: boolean
      department?: number | null
    },
  ) => api.put<WebsiteImage>(`${base(org)}images/${id}/`, data),
  /** Neuer Ausschnitt aus dem Original */
  cropImage: (org: number, id: number, file: File, crop: CropArea) => {
    const form = new FormData()
    form.append('file', file)
    form.append('crop', JSON.stringify(crop))
    return api.post<WebsiteImage>(`${base(org)}images/${id}/crop/`, form)
  },
  /** Neue Datei für dasselbe Bild; Stellen und Angaben bleiben */
  replaceImage: (org: number, id: number, data: ImageUpload) =>
    api.post<WebsiteImage>(`${base(org)}images/${id}/replace/`, imageForm(data)),
  /** Zweites Bild aus demselben Original */
  copyImage: (org: number, id: number, file: File, crop: CropArea) => {
    const form = new FormData()
    form.append('file', file)
    form.append('crop', JSON.stringify(crop))
    return api.post<WebsiteImage>(`${base(org)}images/${id}/copy/`, form)
  },
  /** Ohne `confirmed` lehnt der Server ein verwendetes Bild mit 409 und den Stellen ab. */
  removeImage: (org: number, id: number, confirmed = false) =>
    api.del(`${base(org)}images/${id}/${confirmed ? '?trotzdem=1' : ''}`),
}

// --- Galerie (Ralf 05.11.2026) ---

export type ImageSort =
  | 'manual'
  | 'taken'
  | 'taken_desc'
  | 'name'
  | 'name_desc'
  | 'uploaded'
  | 'uploaded_desc'
  | 'caption'
  | 'caption_desc'
export type AlbumSort = 'manual' | 'date_desc' | 'date' | 'title' | 'title_desc'

export interface GalleryAlbum {
  /** Fassung gegen gleichzeitiges Bearbeiten */
  version?: number
  id: number
  parent: number | null
  title: string
  slug: string
  description: string
  date: string | null
  cover: number | null
  published: boolean
  show_captions: boolean
  image_order: ImageSort
  children_order: AlbumSort
  position: number
  image_count: number
  updated_at: string
  /** nur in der Liste: kleines Titelbild */
  cover_url?: string | null
  /** nur einzeln: Bilder in Anzeigereihenfolge */
  images?: WebsiteImage[]
}

export interface GalleryListing {
  albums: GalleryAlbum[]
  block_on: boolean
  gallery_order: AlbumSort
  image_orders: { value: ImageSort; label: string }[]
  album_orders: { value: AlbumSort; label: string }[]
}

export type AlbumDraft = Partial<
  Pick<
    GalleryAlbum,
    | 'parent'
    | 'title'
    | 'slug'
    | 'description'
    | 'date'
    | 'cover'
    | 'published'
    | 'show_captions'
    | 'image_order'
    | 'children_order'
  >
> & { images?: number[] }

export const galleryApi = {
  list: (org: number) => api.get<GalleryListing>(`${base(org)}albums/`),
  setOrder: (org: number, order: AlbumSort) =>
    api.put<GalleryListing>(`${base(org)}albums/`, { gallery_order: order }),
  create: (org: number, data: AlbumDraft) => api.post<GalleryAlbum>(`${base(org)}albums/`, data),
  get: (org: number, id: number) => api.get<GalleryAlbum>(`${base(org)}albums/${id}/`),
  save: (org: number, id: number, data: AlbumDraft) =>
    api.put<GalleryAlbum>(`${base(org)}albums/${id}/`, data),
  remove: (org: number, id: number) => api.del(`${base(org)}albums/${id}/`),
  addImages: (org: number, id: number, images: number[]) =>
    api.post<GalleryAlbum>(`${base(org)}albums/${id}/images/`, { images }),
  reorder: (org: number, ids: number[], parent: number | null) =>
    api.post(`${base(org)}albums/reorder/`, { ids, parent }),
}

export interface HeldMessage {
  id: number
  recipient_name: string
  sender_name: string
  sender_email: string
  subject: string
  body: string
  reason: string
  created_at: string
}

export const heldApi = {
  list: (org: number) => api.get<HeldMessage[]>(`${base(org)}held/`),
  release: (org: number, id: number) => api.post(`${base(org)}held/${id}/`),
  discard: (org: number, id: number) => api.del(`${base(org)}held/${id}/`),
}

// --- Social-Media-Beiträge (Instagram/Facebook, eigene Meta-App der Einheit) ---

export type SocialKind = 'instagram' | 'facebook'

export type SocialCommentsMode = 'off' | 'approval' | 'auto'

export interface SocialFeed {
  id: number
  kind: SocialKind
  kind_label: string
  department: number | null
  department_name: string | null
  mode: 'auto' | 'approval'
  max_posts: number
  show_link: boolean
  strip_hashtags: boolean
  is_active: boolean
  show_counts: boolean
  comments: SocialCommentsMode
  comments_need_connect: boolean
  app_id: string
  config_id: string
  via_facebook: boolean
  has_secret: boolean
  status: 'new' | 'choose' | 'ok' | 'error' | 'expired'
  status_label: string
  account_name: string
  token_expires_at: string | null
  last_sync_at: string | null
  last_error: string
  connected_at: string | null
  /** Weiterleitungs-URI für die Meta-App (Vereinsadresse der Einheit, #723) */
  redirect_uri: string
  /** Nur bei Kanälen mit gespeicherter früherer Adresse: Adresse der Einheit */
  unit_redirect_uri: string | null
  pages: { id: string; name: string }[]
  post_count: number
  pending_count: number
}

export interface SocialFeedDraft {
  kind?: SocialKind
  department?: number | null
  mode?: 'auto' | 'approval'
  max_posts?: number
  show_link?: boolean
  strip_hashtags?: boolean
  is_active?: boolean
  show_counts?: boolean
  comments?: SocialCommentsMode
  app_id?: string
  config_id?: string
  via_facebook?: boolean
  app_secret?: string
  use_unit_address?: boolean
}

export interface SocialPost {
  id: number
  feed: number
  media_type: 'image' | 'album' | 'video' | 'text'
  text: string
  permalink: string
  published_at: string
  state: 'visible' | 'pending' | 'hidden'
  state_label: string
  like_count: number | null
  comment_count: number | null
  comments: {
    id: number
    author: string
    text: string
    published_at: string
    state: 'visible' | 'pending' | 'hidden'
  }[]
  images: {
    id: number
    url: string
    small_url: string
    alt_text: string
    is_video: boolean
    width: number
    height: number
  }[]
}

/** Entwurf für einen Beitrag auf Instagram oder Facebook (KI-Schnittstelle W3) */
export interface SocialDraft {
  id: number
  channel: '' | 'instagram' | 'facebook'
  channel_label: string
  text: string
  images: { id: number; url: string; small_url: string; alt_text: string }[]
  created_at: string
  created_by: string
  via: string
  done_at: string | null
}

export const socialApi = {
  drafts: (org: number) => api.get<SocialDraftList>(`${base(org)}social/drafts/`),
  setDraft: (org: number, id: number, data: { done: boolean }) =>
    api.put<SocialDraft>(`${base(org)}social/drafts/${id}/`, data),
  removeDraft: (org: number, id: number) => api.del(`${base(org)}social/drafts/${id}/`),

  list: (org: number) => api.get<SocialFeedList>(`${base(org)}social/`),
  create: (org: number, data: SocialFeedDraft) => api.post<SocialFeed>(`${base(org)}social/`, data),
  save: (org: number, id: number, data: SocialFeedDraft) =>
    api.put<SocialFeed>(`${base(org)}social/${id}/`, data),
  remove: (org: number, id: number) => api.del(`${base(org)}social/${id}/`),
  connect: (org: number, id: number) =>
    api.post<{ url: string }>(`${base(org)}social/${id}/connect/`),
  disconnect: (org: number, id: number) =>
    api.delWith<SocialFeed>(`${base(org)}social/${id}/connect/`, {}),
  choosePage: (org: number, id: number, page: string) =>
    api.post<SocialFeed>(`${base(org)}social/${id}/page/`, { page }),
  sync: (org: number, id: number) =>
    api.post<SocialFeed & { created: number; queued: boolean }>(`${base(org)}social/${id}/sync/`),
  /** alle wartenden Beiträge des Kanals freigeben */
  publishPending: (org: number, id: number) =>
    api.post<SocialFeed & { published: number }>(`${base(org)}social/${id}/publish-pending/`),
  posts: (org: number, feed?: number) =>
    api.get<SocialPost[]>(`${base(org)}social/posts/${feed ? `?kanal=${feed}` : ''}`),
  setPost: (
    org: number,
    id: number,
    data: { state?: SocialPost['state']; alt_texts?: Record<string, string> },
  ) => api.put<SocialPost>(`${base(org)}social/posts/${id}/`, data),
  setComment: (org: number, id: number, state: SocialPost['comments'][number]['state']) =>
    api.put<SocialPost>(`${base(org)}social/comments/${id}/`, { state }),
}

// --- Dokumente: Pressespiegel und eigene Dokumente (Ralf 05.11.2026) ---

export type DocumentSection = 'press' | 'documents'

export interface WebsiteDocument {
  id: number
  section: DocumentSection
  title: string
  source: string
  date: string | null
  published: boolean
  kind: 'pdf' | 'image'
  size: number
  file_name: string
  url: string
  preview_url: string | null
  uploaded_at: string
}

export interface DocumentDraft {
  section?: DocumentSection
  title?: string
  source?: string
  date?: string | null
  published?: boolean
}

export const documentApi = {
  list: (org: number) => api.get<WebsiteDocument[]>(`${base(org)}documents/`),
  upload: (org: number, file: File, data: DocumentDraft) => {
    const form = new FormData()
    form.append('file', file)
    for (const [k, v] of Object.entries(data)) {
      if (v !== undefined && v !== null) form.append(k, String(v))
    }
    return api.post<WebsiteDocument>(`${base(org)}documents/`, form)
  },
  save: (org: number, id: number, data: DocumentDraft) =>
    api.patch<WebsiteDocument>(`${base(org)}documents/${id}/`, data),
  remove: (org: number, id: number) => api.del(`${base(org)}documents/${id}/`),
}

// --- Eigene Beiträge unter „Aktuelles“ (#707) ---

export interface NewsVideo {
  url: string
  title: string
  /** Vorschaubild (Nummer aus der Bilderverwaltung) */
  image: number | null
}

export interface NewsPost {
  /** Fassung gegen gleichzeitiges Bearbeiten */
  version?: number
  id: number
  slug: string
  title: string
  /** JJJJ-MM-TT, auch rückwirkend */
  date: string
  body: string
  images: number[]
  videos: NewsVideo[]
  department: number | null
  department_name: string | null
  is_published: boolean
  has_changes: boolean
  published_at: string | null
  updated_at: string
}

export type NewsDraft = Partial<
  Pick<NewsPost, 'slug' | 'title' | 'date' | 'body' | 'images' | 'videos' | 'department'>
>

export const newsApi = {
  list: (org: number) => api.get<NewsList>(`${base(org)}news/`),
  create: (org: number, data: NewsDraft) => api.post<NewsPost>(`${base(org)}news/`, data),
  save: (org: number, id: number, data: NewsDraft) =>
    api.put<NewsPost>(`${base(org)}news/${id}/`, data),
  remove: (org: number, id: number) => api.del(`${base(org)}news/${id}/`),
  publish: (org: number, id: number) => api.post<NewsPost>(`${base(org)}news/${id}/publish/`),
  unpublish: (org: number, id: number) =>
    api.delWith<NewsPost>(`${base(org)}news/${id}/publish/`, {}),
}

/** Bilddatei unter ihrer Adresse laden (z. B. das Original zum erneuten Zuschneiden);
 * null, wenn der Server sie nicht liefert. */
export async function loadImageBlob(url: string): Promise<Blob | null> {
  const res = await fetch(url, { credentials: 'same-origin' })
  return res.ok ? res.blob() : null
}

export interface ConsentList {
  categories: ConsentCategory[]
}

export interface WebsiteTextList {
  texts: WebsiteTextSummary[]
  units: { id: number; name: string }[]
  /** Seiten der eigenen Webseite für den Link-Dialog */
  link_targets?: LinkTarget[]
  /** Auswahl für die Abschnitte der Textseiten (fehlt bei älteren Ständen) */
  section_options?: PageSectionOptions
  /** Auswahl für die Abschnitte der Seiten der Untereinheiten (#491) */
  unit_section_options?: PageSectionOptions
  /** Bereiche, über denen eine Einleitung stehen kann (G5) */
  intro_areas?: { area: string; label: string }[]
}

export interface SocialFeedList {
  feeds: SocialFeed[]
  redirect_uri: string
  units: { id: number; name: string }[]
  can_manage: boolean
}

export interface SocialDraftList {
  drafts: SocialDraft[]
  can_manage: boolean
}

export interface NewsList {
  posts: NewsPost[]
  units: { id: number; name: string }[]
}
