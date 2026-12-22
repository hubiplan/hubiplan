import type { DatePrecision, DeptTerms, MenuLayout } from './typen.ts'
import { t } from '../i18n/index.ts'
// Organisationen, Abteilungen, Rollen, Erscheinungsbild, Protokoll, Plattform.
import { api, currentAuthGeneration, listParams, mutationListeners } from './client.ts'
import type { ListQuery, Paged } from './client.ts'

export type OrgType = 'platform' | 'federation' | 'club' | 'unit'

export interface EffectiveTheme {
  primary: string
  on_primary: string
  accent: string
  on_accent: string
  logo_url: string | null
  /** Logo für den Dunkelmodus; ohne eigenes dasselbe wie logo_url (ältere Server: fehlt) */
  logo_dark_url?: string | null
  /** Haupt-, Zweit- und weitere Farben (bis sechs) */
  palette?: PaletteColor[]
  /** benannte Verläufe aus der Palette (ältere Server: fehlt) */
  gradients?: Gradient[]
  /** Farbrollen: Palettenplatz je Rolle (ältere Server: fehlt) */
  palette_roles?: PaletteRoles
  /** Farbrollen auch in der HUBIplan-Oberfläche (heller Modus) */
  palette_roles_in_app?: boolean
  inherited_from: { colors: string | null; logo: string | null }
}

export interface PaletteColor {
  color: string
  on_color: string
  name: string
  /** wofür die Farbe da ist, z. B. „Fließtext“ */
  use?: string
}

/** Wofür eine Palettenfarbe da ist (Ralf 13.11.2026); jede Rolle hat höchstens eine Farbe */
export const PALETTE_ROLES = ['text', 'muted', 'surface', 'background'] as const
export type PaletteRole = (typeof PALETTE_ROLES)[number]
/** Palettenplatz je Rolle: 0 = Hauptfarbe, 1 = Zweitfarbe, 2 … = weitere Farben */
export type PaletteRoles = Partial<Record<PaletteRole, number>>

export interface ExtraColor {
  color: string
  name: string
  use?: string
}

/** Gespeicherter Verlauf: zwei Palettenplätze (0 = Hauptfarbe) und Richtung */
export interface GradientSetting {
  name: string
  from: number
  to: number
  direction: 'right' | 'down'
}

/** Verlauf mit Farben, wie er gilt */
export interface Gradient extends GradientSetting {
  colors: [string, string]
  on_color: string
  /** kleinster Kontrast der Schrift zu beiden Enden */
  contrast: number
}

/** CSS für einen Verlauf (links → rechts oder oben → unten) */
export function gradientCss(from: string, to: string, direction: string): string {
  return `linear-gradient(${direction === 'down' ? 'to bottom' : 'to right'}, ${from}, ${to})`
}

/** Kurzname, falls vorhanden, sonst der vollständige Name (für Navigation, Listen, Auswahl). */
export function displayName(x: { name: string; display_name?: string | null }): string {
  return x.display_name || x.name
}

/**
 * Name einer Untereinheit in Auswahlfeldern; tiefere Ebenen mit Pfad („Jägerzug › Gruppe 1“).
 * Oberste Ebene mit vollem Namen, der Kurzname in Klammern: „Gren“ allein erklärt sich in einer
 * Auswahl nicht (UX-Audit 16.11. VW-55).
 */
export function unitName(d: {
  name: string
  display_name?: string | null
  depth?: number
  path?: string
}): string {
  if (d.depth && d.path) return d.path
  return d.display_name && d.display_name !== d.name ? `${d.name} (${d.display_name})` : d.name
}

export interface OrgSummary {
  id: number
  name: string
  short_name?: string
  display_name?: string
  type: OrgType
  type_label: string
  label?: string
  label_plural?: string
  parent_name: string | null
  parent_display_name?: string | null
  /** Verein gehört zu einem Dachverband (dann gibt es Rundschreiben › Empfangen) */
  has_federation?: boolean
  /** Wechselanfragen möglich: Dachverband (auch gekoppelt) oder frühere Anfragen */
  transfers_enabled?: boolean
  permissions: string[]
  /**
   * Rechte, die in der Frist für die Zwei-Faktor-Anmeldung ruhen (Rundschreiben verfassen,
   * Exporte, Buchen). Die Oberfläche zeigt die Seiten weiter und nennt den Grund.
   */
  paused_permissions?: string[]
  modules: string[]
  department_label: string
  department_label_plural: string
  department_terms?: DeptTerms
  /** Menüpunkt Untereinheiten zeigen (Verein kann ihn ausschalten) */
  units_in_menu?: boolean
  /** Anordnung des Menüs (null = Standard), siehe menuLayout.ts */
  menu_layout?: MenuLayout | null
  date_precision: DatePrecision
  federation_member_access: 'none' | 'read' | 'write' | null
  theme: EffectiveTheme
  /** SEPA-Lastschrift eingeschaltet (Finanzen › Einstellungen) */
  sepa_enabled?: boolean
  /** Zählprotokoll und Kassenbericht für Feste eingeschaltet (Finanzen › Konten) */
  cash_counts_enabled?: boolean
  /** Mitglieder: Bestandsmeldung an den Landessportbund (Schalter unter Module) */
  lsb_report_enabled?: boolean
  /** Bankanbindung eingeschaltet und auf dem Server eingerichtet (Einstellungen › Module) */
  bank_access_enabled?: boolean
  /** Dachverband darf seinen Vereinen Module freigeben */
  modules_pass_down?: boolean
  /** Rücklagen nach § 62 AO eingeschaltet (Finanzen › Konten) */
  reserves_enabled?: boolean
  /** Oberste Einheit führt auch selbst Mitglieder */
  direct_members?: boolean
  /** Schlüssel der öffentlichen Seiten /impressum/<key> und /datenschutz/<key> */
  imprint_key?: string
  /** Eingetragener Verein (Schalter im Impressum): Registerangaben */
  registered?: boolean
  /** Schalter „steuerbegünstigt mit eigenem Bescheid“: Zuwendungsbestätigungen */
  donations_enabled?: boolean
  /** Ermäßigung mit Nachweis eingerichtet: Menüpunkt Mitglieder › Beitragsnachweise */
  fee_proofs_enabled?: boolean
  /** Ansicht als Rolle: wählbar (eigenes Recht) und gerade gewählte Rolle */
  role_preview?: { available: boolean; active: RolePreviewRole | null }
  /** Schwerpunkte aus den eigenen Rollen (Startseite): finance = Kassenamt, minutes = Schriftführung */
  home_focus?: string[]
}

export interface RolePreviewRole {
  id: number
  name: string
}

/** Ansicht als Rolle: Rollen zur Wahl und gerade gewählte Rolle */
export interface RolePreviewState {
  available: boolean
  roles: RolePreviewRole[]
  active: RolePreviewRole | null
}

/** Ansicht als Rolle (nur lesen, nie mehr als die eigenen Rechte) */
export const rolePreviewApi = {
  get: (orgId: number) => api.get<RolePreviewState>(`/api/orgs/${orgId}/ansicht/`),
  start: (orgId: number, role: number) =>
    api.post<RolePreviewState>(`/api/orgs/${orgId}/ansicht/`, { role }),
  stop: (orgId: number) => api.delWith<RolePreviewState>(`/api/orgs/${orgId}/ansicht/`, {}),
}

export interface OrgDetail {
  /** Schlüssel für den Link zum Impressum */
  imprint_key?: string
  /** null: noch nicht festgelegt; []: keine eigene Schießinfrastruktur */
  // 'infrastructure': aus den Schießständen der Infrastruktur übernehmen
  shooting_facilities?: string[] | 'infrastructure' | null
  id: number
  type: OrgType
  type_label: string
  parent_name: string | null
  name: string
  short_name?: string
  display_name?: string
  /** Dachverband: Artikel und Genitiv seines Namens in Texten der Vereine */
  name_gender?: 'f' | 'm' | 'n'
  name_genitive?: string
  /** Bezeichnung der Einheit selbst (z. B. „Verein“) */
  label?: string
  label_plural?: string
  label_gender?: 'f' | 'm' | 'n'
  label_genitive?: string
  label_en?: string
  label_plural_en?: string
  founding_year: number | null
  address_extra?: string
  street: string
  postal_code: string
  city: string
  country: string
  contact_source: 'own' | 'role'
  contact_role: number | null
  contact_email: string
  contact_phone: string
  website: string
  contact_effective: {
    source: 'own' | 'role'
    role: string | null
    holder: string | null
    email: string
    phone: string
    website: string
  }
  department_label: string
  department_label_plural: string
  department_label_gender: 'f' | 'm' | 'n'
  department_label_genitive: string
  department_label_en?: string
  department_label_plural_en?: string
  department_terms?: DeptTerms
  allow_multiple_departments: boolean
  units_in_menu?: boolean
  /** Protokolle von Versammlungen bestätigen zwei verschiedene Konten */
  minutes_four_eyes?: boolean
  /** Oberste Einheit führt auch selbst Mitglieder */
  direct_members?: boolean
  /** führt eigene Mitglieder (Mitgliederliste, Mitgliedsarten, Ein-/Austritt) */
  keeps_members?: boolean
  /** Schalter „führt eigene Mitglieder“ lässt sich ändern (nur oberste Einheiten) */
  can_switch_members?: boolean
  photo_approval_required: boolean
  jubilee_years: number[]
  /** Jubiläumsstufen für Einheiten (aus dem Gründungsjahr) */
  unit_jubilee_years?: number[]
  federation_duration_rule: 'all_reported' | 'active_reported'
  date_precision: DatePrecision
  member_portal_enabled: boolean
  department_access_enabled: boolean
  contact_changes_need_approval: boolean
  /** Mitglieder können im Mitgliederbereich kündigen */
  member_cancellation_enabled: boolean
  /** Kündigungsfrist in Monaten (0–24) */
  cancellation_notice_months: number
  /** Kündigung wirkt zu jedem Tag oder zum Ende von Monat, Quartal, Halbjahr, Geschäftsjahr */
  cancellation_period_end: CancellationEnd
  fiscal_start_month: number
  fiscal_start_day: number
  fiscal_label: string
  logo_url: string | null
  /** Logo für den Dunkelmodus; ohne eigenes dasselbe wie logo_url */
  logo_dark_url?: string | null
}

export type CancellationEnd = 'any' | 'month' | 'quarter' | 'half_year' | 'year'

export type MemberSettings = Pick<
  OrgDetail,
  | 'id'
  | 'type'
  | 'jubilee_years'
  | 'unit_jubilee_years'
  | 'date_precision'
  | 'federation_duration_rule'
  | 'member_portal_enabled'
  | 'contact_changes_need_approval'
  | 'member_cancellation_enabled'
  | 'cancellation_notice_months'
  | 'cancellation_period_end'
  | 'photo_approval_required'
> & {
  /** Ausweis in Apple und Google Wallet anbieten */
  card_wallet_enabled: boolean
  /** Betreiber hat Apple oder Google Wallet eingerichtet (nur lesen) */
  wallet_available: boolean
}

export interface ThemeSettings {
  primary_color: string
  accent_color: string
  primary_color_name: string
  accent_color_name: string
  extra_colors: ExtraColor[]
  primary_color_use?: string
  accent_color_use?: string
  gradients?: GradientSetting[]
  palette_roles?: PaletteRoles
  palette_roles_in_app?: boolean
  logo_url: string | null
  /** eigenes Logo für den Dunkelmodus (ohne Rückfall) */
  logo_dark_url?: string | null
  effective: EffectiveTheme
  /** eigene Adressen der Einheit (White Label W7) */
  addresses?: string[]
  /** eigenes Symbol für Browser-Tab und Handy (W7) */
  has_icon?: boolean
}

/** Adresse der Instanz → Einheit (White Label W7) */
export interface InstanceAddress {
  id: number
  hostname: string
  organization: number
  organization_name: string
  created_at: string
}

export interface DepartmentRoleHolderInfo {
  /** Zuordnung (zum Beenden) */
  id: number
  membership: number
  name: string
  valid_from: string
}

export interface DepartmentRole {
  id: number
  /** Fassung gegen gleichzeitiges Bearbeiten */
  version?: number
  department: number
  name: string
  position: number
  permissions: string[]
  /** Inhaber stehen in der Fußzeile der Briefvorlage */
  on_letterhead?: boolean
  /** Funktionsadresse (z. B. zugfuehrer@…), wählbar in der Briefvorlage */
  contact_email?: string
  /** Inhaber erscheinen auf der Webseite (Unterseite der Untereinheit) */
  on_website?: boolean
  /** Aktuelle Inhaber; leer ohne Recht auf die Mitgliederliste */
  holders: DepartmentRoleHolderInfo[]
}

/** Eigene Farben einer Untereinheit; leer: wie der Verein */
export interface Department extends Partial<
  Pick<
    ThemeSettings,
    | 'primary_color_name'
    | 'accent_color_name'
    | 'extra_colors'
    | 'primary_color_use'
    | 'accent_color_use'
    | 'gradients'
    | 'palette_roles'
    | 'palette_roles_in_app'
  >
> {
  id: number
  /** übergeordnete Untereinheit; leer: direkt unter der Einheit */
  parent_unit?: number | null
  /** 0: direkt unter der Einheit */
  depth?: number
  /** z. B. „Jägerzug › Gruppe 1“ */
  path?: string
  name: string
  short_name?: string
  display_name?: string
  /** freiwillig */
  founding_year: number | null
  /** eigene Homepage (optional) */
  website?: string
  /** Homepage auf der Seite der Einheit auf der Vereinswebseite verlinken */
  website_on_site?: boolean
  /** Vorschaubild der Homepage (von dort geholt oder selbst hochgeladen) */
  website_image_url?: string | null
  /** Vorschaubild selbst hochgeladen */
  website_image_custom?: boolean
  sort_order: number
  is_active: boolean
  /** leer: wie der Verein */
  date_precision: DatePrecision | ''
  fiscal_start_month: number
  fiscal_start_day: number
  primary_color: string
  accent_color: string
  logo_url: string | null
  /** eigenes Logo für den Dunkelmodus (ohne Rückfall) */
  logo_dark_url?: string | null
  roles: DepartmentRole[]
  effective_theme: EffectiveTheme
  /** heute zugeordnete Mitglieder */
  member_count?: number
  /** eigene Bezeichnung (folgt der Vorgabe der übergeordneten Einheit) */
  label?: string
  label_plural?: string
  label_gender?: 'f' | 'm' | 'n'
  label_en?: string
  label_plural_en?: string
  /** Bezeichnung der eigenen Untereinheiten */
  department_label?: string
  department_label_plural?: string
  department_label_gender?: 'f' | 'm' | 'n'
  department_label_genitive?: string
  department_label_en?: string
  department_label_plural_en?: string
  /** Grundformen der Bezeichnung der eigenen Untereinheiten (sg, pl, sg_gen, pl_dat, gender) */
  child_terms?: Record<string, string>
  /** eigener Arbeitsbereich mit eigener Kasse und eigenen Rollen */
  own_workspace?: boolean
  /** Rolleninhaber bekommen Zugänge mit Rechten; aus: von oben verwaltet, Rollen = Ämter */
  self_managed?: boolean
  /** eigene Webseite (nur mit eigenem Arbeitsbereich) */
  own_website?: boolean
  /** Module des Vereins, die für diese Untereinheit ausgeblendet sind (leer: alle) */
  unit_hidden_modules?: string[]
  /** Mitglieder (auch der Einheiten darunter) zahlen keinen Vereinsbeitrag */
  fee_exempt?: boolean
  /** steuerlich selbständig: zählt nicht in der steuerlichen Auswertung der Einheit darüber */
  tax_independent?: boolean
  /** liegt auf einer anderen Instanz (Verbund, nur Anzeige) */
  is_remote?: boolean
}

export type DepartmentChoice = Pick<
  Department,
  | 'id'
  | 'name'
  | 'short_name'
  | 'display_name'
  | 'is_active'
  | 'parent_unit'
  | 'depth'
  | 'path'
  | 'roles'
  | 'label'
  | 'label_plural'
  | 'label_gender'
  | 'label_en'
  | 'label_plural_en'
  | 'own_workspace'
  | 'self_managed'
  | 'is_remote'
>

export interface Role {
  version?: number
  id: number
  name: string
  description: string
  /** Amt oder Tätigkeit (Mitarbeitende) */
  kind?: 'office' | 'activity'
  permissions: string[]
  is_board: boolean
  /** Inhaber erscheinen im Impressum als Vertretungsberechtigte */
  represents?: boolean
  /** Inhaber stehen zusätzlich in der Fußzeile der Briefvorlage */
  on_letterhead?: boolean
  /** Funktionsadresse (z. B. kassierer@…), wählbar in der Briefvorlage */
  contact_email?: string
  /** Inhaber erscheinen auf der Webseite (Vorstand und Ansprechpartner) */
  on_website?: boolean
  /** Stelle in der Liste (per Ziehen, gilt auch für die Webseite) */
  position?: number
  /** Heutige und frühere Inhaber erscheinen auf der Webseite unter Geschichte › Ämter */
  in_chronicle?: boolean
  assignment_count: number
}

export type SocialKind =
  | 'facebook'
  | 'instagram'
  | 'youtube'
  | 'tiktok'
  | 'x'
  | 'mastodon'
  | 'bluesky'
  | 'threads'
  | 'whatsapp'
  | 'linkedin'
  | 'other'

export const SOCIAL_KINDS: { value: SocialKind; label: string }[] = [
  { value: 'facebook', label: 'Facebook' },
  { value: 'instagram', label: 'Instagram' },
  { value: 'youtube', label: 'YouTube' },
  { value: 'tiktok', label: 'TikTok' },
  { value: 'x', label: 'X' },
  { value: 'mastodon', label: 'Mastodon' },
  { value: 'bluesky', label: 'Bluesky' },
  { value: 'threads', label: 'Threads' },
  {
    value: 'whatsapp',
    get label() {
      return t('WhatsApp-Kanal')
    },
  },
  { value: 'linkedin', label: 'LinkedIn' },
  {
    value: 'other',
    get label() {
      return t('Sonstiges')
    },
  },
]

/** Social-Media-Kanal einer Einheit */
export interface SocialLink {
  id: number
  kind: SocialKind
  kind_label: string
  url: string
  /** Anzeigename, z. B. @hubertus1920 */
  label: string
  display: string
  position: number
}

export interface Assignment {
  id: number
  user_email: string
  user_name: string
  person_name: string | null
  /** Mitgliedsakte der Person in dieser Einheit (Mitgliedschaft), falls zugeordnet */
  member_record?: { id: number; first_name: string; last_name: string } | null
  role: number
  role_name: string
  valid_from: string
  valid_until: string | null
  is_active: boolean
  invited?: boolean
  new_account?: boolean
  has_mfa?: boolean
  /** Konto hat noch kein Passwort festgelegt (Einladung offen oder abgelaufen) */
  awaiting_password?: boolean
  /** beim Besetzen beendete Amtszeiten der Vorgänger (Namen) */
  ended?: string[]
}

export type AuditChange = [unknown, unknown]

/** Vorher und nachher einer Änderung, auch aus älteren Einträgen in Objektform */
export function auditChanges(changes: AuditEntry['changes']): [string, AuditChange][] {
  return Object.entries(changes).map(([field, value]) => [
    field,
    Array.isArray(value) ? value : [value?.before, value?.after],
  ])
}

export interface AuditEntry {
  id: number
  timestamp: string
  user_email: string
  /** Herkunft, z. B. „App (Pixel 8)“; leer = Browser oder System */
  via?: string
  action: 'create' | 'update' | 'delete'
  action_label: string
  object_type: string
  object_repr: string
  /** Feld → [vorher, nachher]; ältere Einträge (Menü, Aufgaben) als { before, after } */
  changes: Record<string, AuditChange | { before: unknown; after: unknown }>
  /** Rückgängig aus dem Protokoll (fehlt bei älteren Einträgen und nach 30 Tagen). */
  undo?: {
    change_set: string
    state: 'possible' | 'done' | 'blocked'
    reason: string
    is_undo: boolean
  } | null
}

/** Eintrag des Rechtekatalogs: ein Bereich mit Stufen (lesen, bearbeiten) oder die
 *  Zusatzrechte zum Ankreuzen (konzepte/berechtigungen.md) */
export interface CatalogModule {
  id: string
  label: string
  /** fehlt bei älteren Ständen: dann einfache Häkchen */
  kind?: 'area' | 'extras'
  module?: string
  levels?: { code: string; level: 'view' | 'edit'; label: string }[]
  /** Bereich: die Stufen; Zusatzrechte: die Häkchen (needs: nötiges Leserecht) */
  /** Bereich: Stufe des Rechts (Lesen oder Bearbeiten) */
  permissions: { code: string; label: string; needs?: string; level?: 'view' | 'edit' }[]
}

export interface PlatformOrg {
  id: number
  /** technische Art; folgt aus Lage und „führt eigene Mitglieder“ */
  type: 'federation' | 'club'
  type_label: string
  /** führt eigene Mitglieder (Mitgliederliste, Mitgliedsarten, Ein-/Austritt) */
  keeps_members?: boolean
  /** Schalter lässt sich ändern (nur oberste Einheiten) */
  can_switch_members?: boolean
  federation: number | null
  federation_name: string | null
  name: string
  short_name?: string
  display_name?: string
  /** Bezeichnung der Einheit selbst (z. B. „Verein“) */
  label?: string
  label_plural?: string
  label_gender?: 'f' | 'm' | 'n'
  label_genitive?: string
  label_en?: string
  label_plural_en?: string
  founding_year: number | null
  address_extra?: string
  street: string
  postal_code: string
  city: string
  country: string
  contact_email: string
  contact_phone: string
  website: string
  federation_member_access: 'none' | 'read' | 'write'
  federation_show_former_memberships: boolean
  /** eingeschaltet (entscheidet die Einheit innerhalb der Freigabe) */
  enabled_modules: string[]
  /** von der Plattform freigegeben */
  released_modules?: string[]
  /** Dachverband darf seinen Vereinen Module freigeben */
  modules_pass_down?: boolean
  /** Bezeichnung der Untereinheiten (beim Anlegen aus der Vorlage) */
  department_label?: string
  department_label_plural?: string
  department_label_gender?: string
  department_label_en?: string
  department_label_plural_en?: string
  tax_areas_enabled: boolean
  is_active: boolean
  /** Stillgelegt und zum Löschen vorgemerkt (zweistufiges Löschen) */
  erase_requested_at?: string | null
  club_count: number
  logo_url: string | null
}

/** Verein aus Sicht seines Dachverbands */
export interface FederationClub {
  id: number
  name: string
  short_name: string
  display_name: string
  /** Bezeichnung ihrer Untereinheiten (pflegt sie selbst) */
  department_label_plural?: string
  /** Baum darunter, nur zum Ansehen */
  units?: { id: number; name: string; depth: number }[]
  founding_year: number | null
  address_extra?: string
  street: string
  postal_code: string
  city: string
  country: string
  contact_email: string
  contact_phone: string
  website: string
  is_active: boolean
  logo_url: string | null
  /** Freigabe an den Verein (ändern nur mit Weitergabe) */
  released_modules?: string[]
}

export interface PlatformSettings {
  person_data_mode: 'shared' | 'per_club'
  deletion_period_months: number
  /** Verkürzte Löschfrist gilt erst ab diesem Zeitpunkt (sonst null) */
  deletion_shorter_from?: string | null
  /** Frist, nach der gerade gelöscht wird */
  deletion_period_effective?: number
  peering_enabled: boolean
  peering_allowed_hosts: string
  peering_login: boolean
  /** Speicher für Webseitenbilder je Einheit in MB (0 = ohne Grenze) */
  website_image_quota_mb?: number
  /** Vereinssuche der Instanz (/vereine) anbieten */
  directory_enabled?: boolean
}

const org = (id: number) => `/api/orgs/${id}`

// „Zu erledigen“ steht im Kopf jeder Seite und als Kachel auf Startseite und Übersichten: Beide
// fragten beim Start gleichzeitig an (je ca. 100 Abfragen im Server). Gleichzeitige Aufrufe
// teilen sich darum eine Anfrage, und das Ergebnis gilt einige Sekunden; jede ändernde Anfrage
// verwirft es, damit nach „Erledigt“ oder „Freigeben“ sofort der neue Stand kommt
// (Leistung 14.12.2026).
export const OPEN_TASKS_FRESH_MS = 10_000
const openTasksCache = new Map<
  number,
  { at: number; auth: number; result: Promise<OpenTaskList> }
>()
mutationListeners.add(() => openTasksCache.clear())

function sharedOpenTasks(id: number): Promise<OpenTaskList> {
  const hit = openTasksCache.get(id)
  // Nie über Abmelden oder Kontowechsel hinweg (Anmeldegeneration)
  const auth = currentAuthGeneration()
  if (hit && hit.auth === auth && Date.now() - hit.at < OPEN_TASKS_FRESH_MS) return hit.result
  const result = api.get<OpenTaskList>(`${org(id)}/open-tasks/`)
  const entry = { at: Date.now(), auth, result }
  openTasksCache.set(id, entry)
  // Fehler nicht aufheben: der nächste Versuch fragt wieder an
  result.catch(() => {
    if (openTasksCache.get(id) === entry) openTasksCache.delete(id)
  })
  return result
}

/** Nur für Tests: gemerkte Ergebnisse von „Zu erledigen“ verwerfen. */
export function forgetOpenTasks() {
  openTasksCache.clear()
}

export const orgApi = {
  mine: () => api.get<OrgSummary[]>('/api/me/organizations/'),
  catalog: (type: OrgType | 'department', orgId?: number) =>
    api.get<CatalogModule[]>(`/api/permissions/?org_type=${type}${orgId ? `&org=${orgId}` : ''}`),

  detail: (id: number) => api.get<OrgDetail>(`${org(id)}/`),
  memberSettings: (id: number) => api.get<MemberSettings>(`${org(id)}/member-settings/`),
  updateMemberSettings: (id: number, data: Partial<MemberSettings>) =>
    api.patch<MemberSettings>(`${org(id)}/member-settings/`, data),
  update: (id: number, data: Partial<OrgDetail>) => api.patch<OrgDetail>(`${org(id)}/`, data),

  theme: (id: number) => api.get<ThemeSettings>(`${org(id)}/theme/`),
  updateTheme: (id: number, data: Partial<ThemeSettings>) =>
    api.patch<ThemeSettings>(`${org(id)}/theme/`, data),
  uploadLogo: (url: string, file: File, removeBackground = false) => {
    const form = new FormData()
    form.append('logo', file)
    if (removeBackground) form.append('remove_background', 'true')
    return api.post<{ logo_url: string }>(url, form)
  },
  logoUrl: (id: number) => `${org(id)}/logo/`,
  logoDarkUrl: (id: number) => `${org(id)}/logo-dark/`,
  iconUrl: (id: number) => `${org(id)}/icon/`,
  departmentLogoUrl: (id: number, dep: number) => `${org(id)}/departments/${dep}/logo/`,
  departmentLogoDarkUrl: (id: number, dep: number) => `${org(id)}/departments/${dep}/logo-dark/`,
  departmentHomepageImageUrl: (id: number, dep: number) =>
    `${org(id)}/departments/${dep}/homepage-image/`,
  uploadHomepageImage: (url: string, file: File) => {
    const form = new FormData()
    form.append('image', file)
    return api.post<{ website_image_url: string }>(url, form)
  },

  departments: (id: number) => api.get<Department[]>(`${org(id)}/departments/`),
  departmentChoices: (id: number) => api.get<DepartmentChoice[]>(`${org(id)}/department-choices/`),
  createDepartment: (id: number, data: Partial<Department>) =>
    api.post<Department>(`${org(id)}/departments/`, data),
  updateDepartment: (id: number, dep: number, data: Partial<Department>) =>
    api.patch<Department>(`${org(id)}/departments/${dep}/`, data),
  deleteDepartment: (id: number, dep: number) => api.del(`${org(id)}/departments/${dep}/`),
  /** Reihenfolge der Untereinheiten unter `parent` (null: oberste Ebene) */
  reorderDepartments: (id: number, parent: number | null, ids: number[]) =>
    api.post(`${org(id)}/departments/reorder/`, { parent, ids }),
  reorderDepartmentRoles: (id: number, department: number, ids: number[]) =>
    api.post(`${org(id)}/department-roles/reorder/`, { department, ids }),
  setupUnitManager: (id: number, department: number, member: number) =>
    api.post<UnitManagerResult>(`${org(id)}/departments/${department}/manager/`, { member }),
  createDepartmentRole: (id: number, department: number, data: Partial<DepartmentRole>) =>
    api.post<DepartmentRole>(`${org(id)}/department-roles/`, { ...data, department }),
  updateDepartmentRole: (id: number, role: number, data: Partial<DepartmentRole>) =>
    api.patch<DepartmentRole>(`${org(id)}/department-roles/${role}/`, data),
  deleteDepartmentRole: (id: number, role: number) =>
    api.del(`${org(id)}/department-roles/${role}/`),

  /** Dachverband: seine Vereine */
  clubs: (id: number) => api.get<FederationClub[]>(`${org(id)}/clubs/`),
  updateClub: (id: number, club: number, data: Partial<FederationClub>) =>
    api.patch<FederationClub>(`${org(id)}/clubs/${club}/`, data),

  socialLinks: (id: number) => api.get<SocialLink[]>(`${org(id)}/social-links/`),
  createSocialLink: (id: number, data: Partial<SocialLink>) =>
    api.post<SocialLink>(`${org(id)}/social-links/`, data),
  updateSocialLink: (id: number, link: number, data: Partial<SocialLink>) =>
    api.patch<SocialLink>(`${org(id)}/social-links/${link}/`, data),
  deleteSocialLink: (id: number, link: number) => api.del(`${org(id)}/social-links/${link}/`),

  roles: (id: number) => api.get<Role[]>(`${org(id)}/roles/`),
  createRole: (id: number, data: Partial<Role>) => api.post<Role>(`${org(id)}/roles/`, data),
  updateRole: (id: number, role: number, data: Partial<Role>) =>
    api.patch<Role>(`${org(id)}/roles/${role}/`, data),
  deleteRole: (id: number, role: number) => api.del(`${org(id)}/roles/${role}/`),
  reorderRoles: (id: number, ids: number[]) => api.post(`${org(id)}/roles/reorder/`, { ids }),

  assignments: (id: number) => api.get<Assignment[]>(`${org(id)}/assignments/`),
  createAssignment: (
    id: number,
    data: {
      email: string
      role: number
      valid_from?: string
      valid_until?: string | null
      member?: number | null
      /** Name für ein neues Konto ohne Mitgliedsakte */
      first_name?: string
      last_name?: string
      /** laufende Amtszeiten anderer Personen in dieser Rolle zum Vortag beenden */
      end_previous?: boolean
    },
  ) => api.post<Assignment>(`${org(id)}/assignments/`, data),
  resendInvitation: (id: number, a: number) =>
    api.post<{ invited: boolean; email: string }>(
      `/api/orgs/${id}/assignments/${a}/resend-invitation/`,
      {},
    ),
  resetMfa: (id: number, a: number) =>
    api.post<{ reset: boolean }>(`/api/orgs/${id}/assignments/${a}/reset-mfa/`, {}),
  updateAssignment: (
    id: number,
    a: number,
    data: Partial<Pick<Assignment, 'valid_from' | 'valid_until'>> & { member?: number | null },
  ) => api.patch<Assignment>(`${org(id)}/assignments/${a}/`, data),
  deleteAssignment: (id: number, a: number) => api.del(`${org(id)}/assignments/${a}/`),

  openTasks: (id: number) => sharedOpenTasks(id),
  // Anordnung des Menüs (konzepte/menue-frei-anordnen.md)
  menuLayout: (id: number) => api.get<MenuLayoutState>(`${org(id)}/menu-layout/`),
  saveMenuLayout: (id: number, layout: MenuLayout | null) =>
    api.put<MenuLayoutState>(`${org(id)}/menu-layout/`, { layout }),
  undoMenuLayout: (id: number) => api.post<MenuLayoutState>(`${org(id)}/menu-layout/undo/`, {}),
  setupStatus: (id: number) => api.get<SetupStatusList>(`${org(id)}/setup-status/`),
  audit: (id: number, query: ListQuery = {}) =>
    api.get<AuditPage>(`${org(id)}/audit/${listParams(query)}`),
  auditChain: (id: number) => api.get<AuditChain>(`${org(id)}/audit/kette/`),
  checkAuditChain: (id: number) =>
    api.post<{ check: AuditChainCheck }>(`${org(id)}/audit/kette/`, {}),
}

/** Prüfung der verketteten Protokolleinträge (Prüfsummen). */
export interface AuditChainCheck {
  checked_at: string
  ok: boolean
  entries: number
  cleared: number
  head_seq: number | null
  head_hash: string
  problems: string[]
}

/** Zweistufiges Löschen einer Einheit (Gesamtaudit 10.11., F02). */
export interface EraseState {
  requested_at: string | null
  requested_by: string
  wait_days: number
  /** Nie Mitglieder, keine Finanzdaten: ohne Wartezeit löschbar */
  empty: boolean
  wait_until: string | null
  retention_until: string | null
  holds: { unit: string; year: string }[]
  has_finance: boolean
  possible_from: string | null
  blockers: string[]
  can_erase: boolean
}

export const platformApi = {
  eraseState: (id: number) => api.get<EraseState>(`/api/platform/orgs/${id}/erase-state/`),
  eraseRequest: (id: number, confirmation: string) =>
    api.post<void>(`/api/platform/orgs/${id}/erase-request/`, { confirmation }),
  eraseWithdraw: (id: number) => api.post<void>(`/api/platform/orgs/${id}/erase-withdraw/`, {}),
  erase: (id: number, data: { confirmation: string; confirmed_by: string }) =>
    api.post<void>(`/api/platform/orgs/${id}/erase/`, data),
  orgs: () => api.get<PlatformOrg[]>('/api/platform/orgs/'),
  create: (data: Partial<PlatformOrg>) => api.post<PlatformOrg>('/api/platform/orgs/', data),
  update: (id: number, data: Partial<PlatformOrg>) =>
    api.patch<PlatformOrg>(`/api/platform/orgs/${id}/`, data),
  addBoard: (id: number, email: string, name?: { first_name: string; last_name: string }) =>
    api.post<{ email: string; role: string; invited: boolean; new_account: boolean }>(
      `/api/platform/orgs/${id}/board/`,
      { email, ...name },
    ),
  settings: () => api.get<PlatformSettings>('/api/platform/settings/'),
  addresses: () => api.get<InstanceAddress[]>('/api/platform/addresses/'),
  addAddress: (hostname: string, organization: number) =>
    api.post<InstanceAddress>('/api/platform/addresses/', { hostname, organization }),
  removeAddress: (id: number) => api.del(`/api/platform/addresses/${id}/`),
  updateSettings: (data: Partial<PlatformSettings>) =>
    api.patch<PlatformSettings>('/api/platform/settings/', data),
  /** Neueres Release laut täglicher Prüfung (abschaltbar mit HUBIPLAN_UPDATE_CHECK=0) */
  newRelease: () => api.get<PlatformUpdate>('/api/platform/update/'),
  /** Selbstupdate anstoßen: legt nur einen Auftrag für den Aktualisierer auf dem Server ab. */
  startUpdate: (
    version: string,
    password: string,
    options: { backup: boolean; manual_done: boolean } = { backup: true, manual_done: false },
  ) => api.post<SelfUpdate>('/api/platform/update/', { version, password, ...options }),
  /** Zurück zur Fassung vor dem letzten Selbstupdate (nur solange der Server es anbietet). */
  rollbackUpdate: (password: string) =>
    api.post<SelfUpdate>('/api/platform/update/', { action: 'rollback', password }),
}

/** Ein Release mit Changelog-Text und den Marken aus scripts/release.py */
export interface ReleaseNotes {
  version: string
  url: string
  notes: string
  no_way_back: boolean
  manual: string[]
}

/** Warum vor dem Update gesichert werden muss (konzepte/update-ueber-weboberflaeche.md, §6) */
export type BackupReason = 'no_way_back' | 'skip' | 'backup_old'

export interface UpdatePlan {
  /** Releases zwischen laufendem und angebotenem, älteste zuerst */
  releases: ReleaseNotes[]
  /** false: Liste fehlt oder unvollständig, Sprung unbekannt */
  complete: boolean
  no_way_back: boolean
  manual: string[]
  backup: { state: string; last_ok: string | null; fresh: boolean } | null
  backup_required: BackupReason[]
}

export interface PlatformUpdate {
  enabled: boolean
  update: { version: string; url: string; running: string } | null
  plan?: UpdatePlan | null
  selfupdate?: SelfUpdate
  virus_scan?: {
    enabled: boolean
    required: boolean
    quarantine?: { pending: number; infected: number }
  }
}

/** Stand des Selbstupdates (konzepte/selbstupdate.md); result kommt vom Aktualisierer. */
export interface SelfUpdate {
  enabled: boolean
  pending: boolean
  result: { status?: string; version?: string; zeit?: string; text?: string } | null
  /** Rückweg zur vorigen Fassung, solange die Frist läuft */
  rollback?: { version: string; until: string } | null
}

/** Vorgang, der eine Entscheidung braucht (Startseite „Offene Aufgaben“) */
/** Stand eines Einrichtungspunkts (S-02, E2), nach Pfad der Seite */
export interface SetupStatus {
  /** zählt für den Fortschritt */
  required: boolean
  done: boolean
  /** angelegte Einträge, wo es etwas zu zählen gibt */
  count?: number
  /** fehlende Angaben */
  missing?: string[]
}

export interface SetupStatusList {
  items: Record<string, SetupStatus>
}

export interface OpenTaskList {
  items: OpenTask[]
}

export type AuditPage = Paged<AuditEntry>

export interface AuditChain {
  check: AuditChainCheck | null
}

export interface MenuLayoutState {
  layout: MenuLayout | null
  can_undo: boolean
  /** false: Untereinheit, die das Menü ihres Vereins übernimmt */
  owned: boolean
  max_areas: number
  /** Grundaufbau ohne eigene Änderungen */
  standard?: Omit<MenuLayout, 'v'>
}

export interface OpenTask {
  /** Art des Eintrags, z. B. change_request, todo, invoices_overdue, meeting_minutes */
  kind: string
  /** Datenänderung: betroffenes Mitglied */
  membership?: number
  /** Einrichtung: Seiten mit fehlenden Punkten */
  paths?: string[]
  /** Bereich der Quelle (members, finance, meetings …); die Finanzen-Übersicht zeigt „finance“ */
  area?: string
  ref?: number
  version?: number
  can_edit?: boolean
  overdue?: boolean
  highlight?: boolean
  due_label?: string
  kind_label: string
  title: string
  detail: string
  created_at: string | null
  link: string
}

export const PERM = {
  musicView: 'music.view',
  musicEdit: 'music.edit',
  todosView: 'todos.view',
  todosEdit: 'todos.edit',
  membersView: 'members.view',
  registrationsEdit: 'registrations.edit',
  membersEdit: 'members.edit',
  photosEdit: 'photos.edit',
  settingsEdit: 'settings.edit',
  auditView: 'audit.view',
  rolesEdit: 'roles.edit',
  rolesPreview: 'roles.preview',
  themeEdit: 'theme.edit',
  exportLists: 'export.lists',
  platformEdit: 'platform.edit',
  financeView: 'finance.view',
  materialView: 'material.view',
  materialEdit: 'material.edit',
  infrastructureView: 'infrastructure.view',
  infrastructureEdit: 'infrastructure.edit',
  bookingsView: 'bookings.view',
  bookingsEdit: 'bookings.edit',
  meetingsView: 'meetings.view',
  meetingsEdit: 'meetings.edit',
  helpersView: 'helpers.view',
  helpersEdit: 'helpers.edit',
  surveysView: 'surveys.view',
  surveysEdit: 'surveys.edit',
  pinboardView: 'pinboard.view',
  pinboardEdit: 'pinboard.edit',
  trainingView: 'training.view',
  trainingEdit: 'training.edit',
  ordersView: 'orders.view',
  ordersEdit: 'orders.edit',
  tabsView: 'tabs.view',
  tabsEdit: 'tabs.edit',
  teamsView: 'teams.view',
  teamsEdit: 'teams.edit',
  expensesView: 'expenses.view',
  expensesEdit: 'expenses.edit',
  obligationsView: 'obligations.view',
  obligationsEdit: 'obligations.edit',
  privacyView: 'privacy.view',
  privacyEdit: 'privacy.edit',
  financeEdit: 'finance.edit',
  billingView: 'billing.view',
  billingEdit: 'billing.edit',
  partnersView: 'partners.view',
  partnersEdit: 'partners.edit',
  cardsEdit: 'cards.edit',
  cardsView: 'cards.view',
  exportFull: 'export.full',
  unitsEdit: 'units.edit',
  eventsEdit: 'events.edit',
  docsView: 'docs.view',
  docsEdit: 'docs.edit',
  circularsEdit: 'circulars.edit',
  websiteEdit: 'website.edit',
  webcontentEdit: 'webcontent.edit',
  peeringEdit: 'peering.edit',
  apiManage: 'api.manage',
  competitionsEdit: 'competitions.edit',
  resultsEdit: 'results.edit',
  entriesEdit: 'entries.edit',
  callsEdit: 'calls.edit',
  photosView: 'photos.view',
  settingsView: 'settings.view',
  themeView: 'theme.view',
  rolesView: 'roles.view',
  eventsView: 'events.view',
  circularsView: 'circulars.view',
  webcontentView: 'webcontent.view',
  chronicleView: 'chronicle.view',
  chronicleEdit: 'chronicle.edit',
  scoresView: 'scores.view',
  scoresEdit: 'scores.edit',
  websiteView: 'website.view',
  competitionsView: 'competitions.view',
  resultsView: 'results.view',
  entriesView: 'entries.view',
  callsView: 'calls.view',
  peeringView: 'peering.view',
  unitsView: 'units.view',
  loginsView: 'logins.view',
  loginsEdit: 'logins.edit',
} as const

/** Ergebnis von „Verwalter einrichten“ für eine Untereinheit. */
export interface UnitManagerResult {
  email: string
  role: string
  workspace_role: string | null
  mail: 'link' | 'password' | 'invitation' | 'none'
}
