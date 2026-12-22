// Einstellungen › Mitarbeitende (Modul „staff“): Beschäftigungen ohne Mitgliedschaft.
import { api } from './client.ts'

export type EmploymentKind = 'employed' | 'minijob' | 'fee' | 'volunteer' | 'external'

export interface EmploymentRole {
  assignment: number
  id: number
  name: string
  valid_from: string
  valid_until: string | null
}

export interface Employment {
  id: number
  first_name: string
  last_name: string
  name: string
  activity: string
  kind: EmploymentKind
  kind_label: string
  email: string
  phone: string
  valid_from: string
  valid_until: string | null
  active: boolean
  /** Einwilligung, Name und Tätigkeit auf der Webseite zu nennen (Geschäftsstelle) */
  website_consent: boolean
  website_consent_on: string | null
  ended: boolean
  /** ein Jahr nach dem Ende: nur noch Name, Tätigkeit und Zeitraum */
  reduced: boolean
  person: number | null
  roles: EmploymentRole[]
  has_mfa: boolean
  awaiting_password: boolean
  last_login: string | null
  /** Verpflichtung auf Vertraulichkeit bestätigt (null: unbekannt) */
  pledged: boolean | null
  version: number
  invited?: boolean
}

export interface ActivityRole {
  id: number
  name: string
  /** Name der Untereinheit; null: Tätigkeitsrolle der ganzen Einheit */
  unit: string | null
  permissions: string[]
}

export interface StaffList {
  employments: Employment[]
  roles: ActivityRole[]
  kinds: { value: EmploymentKind; label: string }[]
}

export interface RoleTemplate {
  id: string
  name: string
  description: string
  permissions: string[]
}

export interface EmploymentInput {
  first_name: string
  last_name: string
  email?: string
  activity: string
  kind: EmploymentKind
  phone: string
  valid_from: string
  valid_until: string | null
  roles: number[]
  website_consent: boolean
  version?: number
}

export interface EndPreview {
  day: string
  roles: string[]
  other_roles: string[]
  /** Gruppen, Mannschaften, Kurse und Schichten, deren Leitung endet */
  leads?: string[]
}

const base = (org: number) => `/api/orgs/${org}/staff/`

export const staffApi = {
  list: (org: number) => api.get<StaffList>(base(org)),
  create: (org: number, data: EmploymentInput) => api.post<Employment>(base(org), data),
  update: (org: number, id: number, data: Partial<EmploymentInput>) =>
    api.patch<Employment>(`${base(org)}${id}/`, data),
  endPreview: (org: number, id: number, day: string) =>
    api.get<EndPreview>(`${base(org)}${id}/end/?day=${encodeURIComponent(day)}`),
  end: (org: number, id: number, day: string) =>
    api.post<Employment>(`${base(org)}${id}/end/`, { day }),
  templates: (org: number) => api.get<RoleTemplate[]>(`${base(org)}templates/`),
  fromTemplate: (org: number, template: string) =>
    api.post<ActivityRole>(`${base(org)}templates/`, { template }),
}
