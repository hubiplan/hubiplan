// Verzehrkonto (Modul „Verzehrkonto“, docs/verzehrkonto.md): Artikel, Strichliste, offene
// Konten und Abrechnung per Rechnung in der Verwaltung des Vereins.
import { api } from './client.ts'

export type TabEntryState = 'open' | 'billed' | 'cancelled'

export interface TabItem {
  id: number
  name: string
  price: string
  vat_rate: string
  vat_label: string
  position: number
  active: boolean
  /** Striche auf diesen Artikel */
  used: number | null
}

export interface TabEntry {
  id: number
  day: string
  name: string
  price: string
  quantity: number
  total: string
  event: number | null
  event_title: string
  state: TabEntryState
  invoice: number | null
  invoice_number: string
  created_at: string
  membership: number
  member_name: string
  cancelled_at: string | null
}

export interface TabAccount {
  membership: number
  name: string
  number: string
  total: string
  count: number
  last: string
  over_limit: boolean
}

export interface TabSettings {
  /** null = ohne Obergrenze */
  limit: string | null
  category: number | null
  category_name: string
}

export interface TabOverview {
  items: TabItem[]
  accounts: TabAccount[]
  summary: { open_total: string; open_members: number }
  settings: TabSettings
  events: { id: number; title: string; starts_at: string }[]
  categories: { id: number; name: string }[]
  vat_rates: { value: string; label: string }[]
  can_edit: boolean
  can_settle: boolean
}

export interface TabMember {
  id: number
  name: string
  number: string
  balance: string
}

export interface TabItemInput {
  name?: string
  price?: string
  vat_rate?: string
  position?: number
  active?: boolean
}

export interface TabAddInput {
  membership: number
  lines: { item: number; quantity: number }[]
  day?: string
  event?: number | null
}

const base = (orgId: number) => `/api/orgs/${orgId}/tabs/`

export const tabsApi = {
  overview: (orgId: number) => api.get<TabOverview>(base(orgId)),
  members: (orgId: number, q: string) =>
    api.get<{ members: TabMember[] }>(`${base(orgId)}members/?q=${encodeURIComponent(q)}`),
  entries: (orgId: number, membership: number | null, all = false) => {
    const params = new URLSearchParams()
    if (membership) params.set('mitglied', String(membership))
    if (all) params.set('alle', '1')
    const query = params.toString()
    return api.get<{ entries: TabEntry[] }>(`${base(orgId)}entries/${query ? `?${query}` : ''}`)
  },
  add: (orgId: number, data: TabAddInput) =>
    api.post<{ entries: TabEntry[]; balance: string }>(`${base(orgId)}entries/`, data),
  cancel: (orgId: number, id: number) =>
    api.post<TabEntry>(`${base(orgId)}entries/${id}/cancel/`, {}),
  createItem: (orgId: number, data: TabItemInput) =>
    api.post<TabItem>(`${base(orgId)}items/`, data),
  updateItem: (orgId: number, id: number, data: TabItemInput) =>
    api.patch<TabItem>(`${base(orgId)}items/${id}/`, data),
  deleteItem: (orgId: number, id: number) => api.del(`${base(orgId)}items/${id}/`),
  saveSettings: (orgId: number, data: { limit?: string; category?: number | null }) =>
    api.patch<TabSettings>(`${base(orgId)}settings/`, data),
  settle: (orgId: number, data: { until?: string; members?: number[] }) =>
    api.post<{
      invoices: { id: number; number: string; total: string }[]
      summary: TabOverview['summary']
    }>(`${base(orgId)}settle/`, data),
}

/** Mitgliederbereich und App: eigenes Verzehrkonto */
export interface PortalTab {
  balance: string
  limit: string | null
  open: Omit<TabEntry, 'membership' | 'member_name' | 'cancelled_at'>[]
  invoices: { id: number; number: string; date: string; subject: string; total: string }[]
}

export const portalTabApi = {
  get: (accessId: number) => api.get<PortalTab>(`/api/portal/${accessId}/tabs/`),
}
