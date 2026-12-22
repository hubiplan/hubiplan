// Zugänge: Abteilungsbereich, Mitgliederbereich, Anmeldelinks, Postausgang.
import type { DatePrecision, DeptTerms, MenuLayout } from './typen.ts'
import { t } from '../i18n/index.ts'
import { api, listParams, request, requestBlob } from './client.ts'
import type { ListQuery, Paged } from './client.ts'
import type { CatalogModule, EffectiveTheme } from './orgs.ts'
import type { MemberRow, Page } from './members.ts'
export type { MemberRow, Page }

export interface DeptSummary {
  id: number
  name: string
  display_name?: string
  /** z. B. „Jägerzug › Gruppe 1“ */
  path?: string
  club_id: number
  club_name: string
  club_display_name?: string
  label: string
  terms?: DeptTerms
  date_precision?: DatePrecision
  permissions: string[]
  theme: EffectiveTheme
  imprint_key?: string
  /** für diese Untereinheit wirksame Module (ohne ausgeblendete) */
  modules?: string[]
  /** Anordnung des Menüs: die des Vereins */
  menu_layout?: MenuLayout | null
}

export interface MemberAccess {
  access: AccessInfo | null
  portal_enabled: boolean
  department_access_enabled: boolean
}

export type OutboxPage = Paged<OutgoingMail>

export interface OutboxSettings {
  platform_content: boolean
}

export interface PortalEntry {
  id: number
  /** eingeschaltete Module */
  modules?: string[]
  club_id: number
  club_name: string
  club_display_name?: string
  first_name: string
  last_name: string
  /** „organization“: Zugang als Ansprechpartner einer Organisation */
  member_kind?: 'person' | 'organization'
  member_name?: string
  date_precision?: DatePrecision
  theme: EffectiveTheme
  events_enabled?: boolean
  entries_enabled?: boolean
  competitions_enabled?: boolean
  bookings_enabled?: boolean
  helpers_enabled?: boolean
  meetings_enabled?: boolean
  /** Umfragen (Modul) und wie viele davon noch auf eine Antwort warten */
  surveys_enabled?: boolean
  surveys_open?: number
  /** Pinnwand (Modul) und Beiträge seit dem letzten Lesen */
  pinboard_enabled?: boolean
  pinboard_new?: number
  /** Training (Modul), Schießbuch (mit Schießsport) und offenes Einchecken */
  training_enabled?: boolean
  shooting_log_enabled?: boolean
  training_checkin?: number
  /** Sammelbestellungen (Modul) und offene ohne eigene Bestellung */
  orders_enabled?: boolean
  orders_open?: number
  tabs_enabled?: boolean
  /** offener Betrag auf dem Verzehrkonto */
  tabs_balance?: string | null
  /** Menüpunkt „Mannschaften“: steht in einem Kader */
  teams_enabled?: boolean
  /** Spiele mit laufender Abfrage ohne eigene Antwort */
  teams_open?: number
  /** Auslagen erstatten (Modul) und offene Rückfragen der Kasse */
  expenses_enabled?: boolean
  expenses_questions?: number
  /** Beitragsnachweise: Menüpunkt und Jahre, für die noch ein Nachweis fehlt */
  fee_proofs_enabled?: boolean
  fee_proofs_due?: number
  /** Module Aufgaben, Dokumente, Rundschreiben, Ausweise (fehlt bei älteren Servern: an) */
  todos_enabled?: boolean
  docs_enabled?: boolean
  circulars_enabled?: boolean
  cards_enabled?: boolean
  /** Aktive Musikerin oder aktiver Musiker (Mein Bereich › Musik) */
  musician?: boolean
  /** Ansprechpartner einer Firma, die für Mitarbeiter zahlt (Mein Bereich › Firma) */
  company?: boolean
  terms?: DeptTerms
  imprint_key?: string
  /**
   * Was die Person in diesem Zugang sieht (vom Server entschieden). Die Felder `…_enabled` oben
   * sind nur noch für ältere App-Stände da; die Oberfläche liest `kann`.
   */
  kann?: string[]
}

/** Sieht die Person in diesem Zugang den Bereich? Einzige Quelle ist `kann`. */
export function portalKann(entry: PortalEntry | null | undefined, name: string): boolean {
  return !!entry?.kann?.includes(name)
}

/** „Meine Leitung“: was das Konto als Mitarbeitende oder als Mitglied selbst leitet */
export type LeadingArea = 'training' | 'courses' | 'teams' | 'helpers'

export interface LeadingEntry {
  kind: 'staff' | 'member'
  /** Beschäftigung oder Mitgliederzugang */
  id: number
  org_id: number
  org_name: string
  activity: string
  /** Anfang aller Adressen dieser Leitung */
  base: string
  areas: LeadingArea[]
}

export interface Contexts {
  /** Anmeldung aus der App */
  app?: boolean
  departments: DeptSummary[]
  portal: PortalEntry[]
  /** fehlt bei älteren Servern */
  leading?: LeadingEntry[]
}

export interface AccessInfo {
  email: string
  created_at: string
  last_login: string | null
  login: 'link' | 'password'
}

export interface ContactData {
  email: string
  phone: string
  street: string
  postal_code: string
  city: string
  country: string
}

export interface DeptMember {
  id: number
  /** Fassung gegen gleichzeitiges Bearbeiten; geht beim Ändern mit. */
  version?: number
  /** „organization“ bei Organisationsmitgliedern (Ansprechpartner-Zugang) */
  kind?: 'person' | 'organization'
  display_name?: string
  last_name: string
  first_name: string
  birth_date: string | null
  gender?: string
  title?: string
  club_number: string
  member_type: string | null
  entry_date: string | null
  departments: string[]
  contact: ContactData | null
  access?: AccessInfo | null
}

export interface ChangeRequest {
  id: number
  member_id: number
  member_name: string
  data: Record<string, string>
  previous: Record<string, string | null>
  message: string
  status: 'pending' | 'accepted' | 'rejected'
  status_label: string
  response: string
  created_at: string
  decided_at: string | null
}

export interface Cancellation {
  id: number
  member_id: number
  member_name: string
  exit_date: string
  earliest_date: string
  message: string
  status: 'pending' | 'accepted' | 'rejected' | 'withdrawn'
  status_label: string
  response: string
  created_at: string
  decided_at: string | null
}

/** Kündigung im Mitgliederbereich: eingeschaltet, möglich, frühestes Datum, Verlauf */
export interface CancellationInfo {
  enabled: boolean
  possible: boolean
  earliest_date: string | null
  /** Regel in Worten, z. B. „mit einer Frist von 3 Monaten zum Ende des Geschäftsjahres“ */
  rule: string
  /** schon eingetragener Austritt in der Zukunft */
  planned_exit: string | null
  requests: Cancellation[]
}

export interface PortalDetail extends DeptMember {
  status: 'active' | 'former'
  contact_changes_need_approval: boolean
  club: {
    name: string
    address_extra?: string
    street: string
    postal_code: string
    city: string
    email: string
    phone: string
    website: string
  }
  change_requests: ChangeRequest[]
  /** fehlt bei älteren Serverständen */
  cancellation?: CancellationInfo
}

export interface DeptRole {
  id: number
  name: string
  permissions: string[]
  holder_count: number
  /** Fassung gegen gleichzeitiges Bearbeiten */
  version?: number
}

export interface Holder {
  id: number
  member_id: number
  member_name: string
  role: number
  role_name: string
  valid_from: string
  valid_until: string | null
  /** beim Besetzen beendete Vorgänger */
  ended?: string[]
}

export interface OutgoingMail {
  id: number
  created_at: string
  organization_name: string | null
  to: string
  reply_to: string
  subject: string
  body: string
  kind: string
  status: 'stored' | 'sent' | 'failed'
  status_label: string
  error: string
  attachments: { index: number; name: string; size: number }[]
  /** Plattform-Postausgang ohne Freigabe des Vereins: nur Kopfdaten */
  content_hidden?: boolean
}

// Beschriftungen erst beim Lesen übersetzen
export const FIELD_LABELS: Record<string, string> = {
  get last_name() {
    return t('Name')
  },
  get first_name() {
    return t('Vorname')
  },
  get birth_date() {
    return t('Geburtsdatum')
  },
  get gender() {
    return t('Geschlecht')
  },
  get title() {
    return t('Titel')
  },
  get email() {
    return t('E-Mail')
  },
  get phone() {
    return t('Telefon')
  },
  get street() {
    return t('Straße und Hausnummer')
  },
  get postal_code() {
    return t('PLZ')
  },
  get city() {
    return t('Ort')
  },
  get country() {
    return t('Land')
  },
}

const dept = (id: number) => `/api/depts/${id}`
const org = (id: number) => `/api/orgs/${id}`

/** Zugang eines Ansprechpartners statt des Mitglieds (Organisationsmitglieder) */
function contactQuery(contact?: number): string {
  return contact ? `?ansprechpartner=${contact}` : ''
}

export const portalApi = {
  contexts: () => api.get<Contexts>('/api/me/contexts/'),

  // Abteilungsbereich
  deptMembers: (id: number, params: { suche?: string; page?: number; page_size?: number }) => {
    const q = new URLSearchParams()
    if (params.suche) q.set('suche', params.suche)
    q.set('page', String(params.page ?? 1))
    if (params.page_size) q.set('page_size', String(params.page_size))
    return api.get<Page<MemberRow>>(`${dept(id)}/members/?${q}`)
  },
  deptMember: (id: number, member: number) => api.get<DeptMember>(`${dept(id)}/members/${member}/`),
  /** `version`: geladene Fassung; der Server lehnt ab, wenn inzwischen geändert wurde. */
  updateDeptMember: (id: number, member: number, data: Record<string, string>, version?: number) =>
    api.patch<DeptMember>(`${dept(id)}/members/${member}/`, { ...data, version }),
  sendDeptAccess: (id: number, member: number, transfer = false) =>
    api.post<{ access: AccessInfo; sent: 'link' | 'password' }>(
      `${dept(id)}/members/${member}/access/`,
      { transfer },
    ),
  removeDeptAccess: (id: number, member: number) =>
    api.del(`${dept(id)}/members/${member}/access/`),
  deptRoles: (id: number) =>
    api.get<{ roles: DeptRole[]; catalog: CatalogModule[] }>(`${dept(id)}/roles/`),
  createDeptRole: (id: number, data: { name: string; permissions: string[] }) =>
    api.post<DeptRole>(`${dept(id)}/roles/`, data),
  updateDeptRole: (id: number, role: number, data: Partial<DeptRole>) =>
    api.patch<DeptRole>(`${dept(id)}/roles/${role}/`, data),
  deleteDeptRole: (id: number, role: number) => api.del(`${dept(id)}/roles/${role}/`),
  reorderDeptRoles: (id: number, ids: number[]) => api.post(`${dept(id)}/roles/reorder/`, { ids }),
  holders: (id: number) => api.get<Holder[]>(`${dept(id)}/holders/`),
  addHolder: (
    id: number,
    data: { member: number; role: number; valid_from?: string; end_previous?: boolean },
  ) => api.post<Holder>(`${dept(id)}/holders/`, data),
  endHolder: (id: number, holder: number) => api.post<Holder>(`${dept(id)}/holders/${holder}/end/`),

  // Mitgliederbereich
  portal: (access: number) => api.get<PortalDetail>(`/api/portal/${access}/`),
  /** „Kontakt speichern“ in der Kontaktkarte: der Verein als vCard-Datei */
  clubVcard: (access: number) => requestBlob('GET', `/api/portal/${access}/club.vcf`),
  requestChange: (access: number, data: Record<string, string>) =>
    api.post<{ applied: Record<string, string>; request: ChangeRequest | null }>(
      `/api/portal/${access}/change-requests/`,
      data,
    ),
  cancel: (access: number, data: { exit_date?: string; message: string }) =>
    api.post<Cancellation>(`/api/portal/${access}/cancellation/`, { ...data, confirm: true }),
  withdrawCancellation: (access: number, id: number) =>
    api.del(`/api/portal/${access}/cancellation/${id}/`),

  // Vereinsseite
  memberAccess: (orgId: number, member: number, contact?: number) =>
    api.get<MemberAccess>(`${org(orgId)}/members/${member}/access/${contactQuery(contact)}`),
  sendMemberAccess: (orgId: number, member: number, transfer = false, contact?: number) =>
    api.post<{ access: AccessInfo; sent: 'link' | 'password' }>(
      `${org(orgId)}/members/${member}/access/${contactQuery(contact)}`,
      { transfer },
    ),
  removeMemberAccess: (orgId: number, member: number, contact?: number) =>
    api.del(`${org(orgId)}/members/${member}/access/${contactQuery(contact)}`),
  changeRequests: (orgId: number, status = 'pending') =>
    api.get<ChangeRequest[]>(`${org(orgId)}/change-requests/?status=${status}`),
  decide: (orgId: number, id: number, accept: boolean, response = '', overwrite = false) =>
    api.post<ChangeRequest>(`${org(orgId)}/change-requests/${id}/decide/`, {
      accept,
      response,
      overwrite,
    }),
  cancellations: (orgId: number, status = 'pending') =>
    api.get<Cancellation[]>(`${org(orgId)}/cancellations/?status=${status}`),
  decideCancellation: (
    orgId: number,
    id: number,
    data: { accept: boolean; response?: string; exit_date?: string },
  ) => api.post<Cancellation>(`${org(orgId)}/cancellations/${id}/decide/`, data),

  // Postausgang
  outbox: (orgId: number, query: ListQuery = {}) =>
    api.get<OutboxPage>(`${org(orgId)}/outbox/${listParams(query)}`),
  outboxSettings: (orgId: number) => api.get<OutboxSettings>(`${org(orgId)}/outbox/settings/`),
  saveOutboxSettings: (orgId: number, platform_content: boolean) =>
    api.patch<{ platform_content: boolean }>(`${org(orgId)}/outbox/settings/`, {
      platform_content,
    }),
  outboxAttachmentUrl: (orgId: number, mail: number, index: number) =>
    `${org(orgId)}/outbox/${mail}/attachments/${index}/`,
  platformOutbox: (query: ListQuery = {}) =>
    api.get<Paged<OutgoingMail>>(`/api/platform/outbox/${listParams(query)}`),
  platformAttachmentUrl: (mail: number, index: number) =>
    `/api/platform/outbox/${mail}/attachments/${index}/`,
}

// Anmeldelinks (ohne Anmeldung)
export async function requestLoginLink(email: string): Promise<string> {
  const { status, body } = await request<{ detail?: string }>('POST', '/api/public/login-link/', {
    email,
  })
  if (status === 429) throw new Error(body.detail ?? t('Zu viele Versuche. Bitte später erneut.'))
  if (status >= 400) throw new Error('Bitte eine gültige E-Mail-Adresse angeben.')
  return body.detail ?? 'Wenn ein Zugang besteht, ist ein Anmeldelink unterwegs.'
}

export async function redeemLoginLink(
  token: string,
): Promise<
  | { ok: true; user: { id: number; email: string; display: string } }
  | { ok: false; message: string }
> {
  const { status, body } = await request<{
    id: number
    email: string
    display: string
    detail?: string
  }>('POST', `/api/public/login-link/${token}/`)
  if (status === 200) return { ok: true, user: body }
  return { ok: false, message: body.detail ?? 'Der Link ist ungültig oder abgelaufen.' }
}

/** Ist das Modul in dieser Untereinheit wirksam? Einzige Quelle ist `modules`. */
export function deptModuleOn(
  dept: DeptSummary | null | undefined,
  id: string,
): dept is DeptSummary {
  return !!dept?.modules?.includes(id)
}
