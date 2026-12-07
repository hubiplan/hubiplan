// Zehner- und Punktekarten (Modul „Punktekarten“, docs/training.md): Kartenarten, Verkauf,
// Stempel und Übersicht in der Verwaltung des Vereins.
import { api } from './client.ts'
import type { SessionKind } from './training.ts'

export type CardScope = 'any' | 'group' | 'kind'
export type CardPayment = 'invoice' | 'cash' | 'free'
export type CardState = 'active' | 'used' | 'expired'

export interface CardType {
  id: number
  name: string
  price: string
  units: number
  /** Monate ab Verkauf; null = ohne Ablauf */
  valid_months: number | null
  scope: CardScope
  scope_label: string
  group: number | null
  kind: SessionKind | ''
  category: number | null
  active: boolean
  /** verkaufte Karten dieser Art */
  sold: number | null
}

export interface CardStamp {
  id: number
  date: string
  session: number | null
  session_title: string
  source: 'auto' | 'hand'
  source_label: string
  note: string
  cancelled: boolean
  cancelled_at: string | null
}

export interface PunchCard {
  id: number
  type: number
  type_name: string
  scope_label: string
  membership: number
  member_name: string
  units: number
  used: number
  remaining: number
  price: string
  sold_on: string
  valid_until: string | null
  payment: CardPayment
  payment_label: string
  invoice: number | null
  invoice_number: string
  state: CardState
  state_label: string
  note: string
  stamps?: CardStamp[]
}

export interface CardOverview {
  active: number
  open_units: number
  open_value: string
  expiring: PunchCard[]
  revenue: { type: number; name: string; count: number; total: string }[]
  year: number
}

export interface PunchCardData {
  types: CardType[]
  cards: PunchCard[]
  overview: CardOverview
  groups: { id: number; name: string }[]
  kinds: { value: SessionKind; label: string }[]
  categories: { id: number; name: string }[]
  accounts: { id: number; name: string }[]
  can_edit: boolean
  can_invoice: boolean
  can_cash: boolean
}

export interface CardTypeInput {
  name?: string
  price?: string
  units?: number | string
  valid_months?: number | string | null
  scope?: CardScope
  group?: number | null
  kind?: string
  category?: number | null
  active?: boolean
}

export interface SellInput {
  type: number
  membership: number
  payment: CardPayment
  account?: number | null
  note?: string
}

const base = (orgId: number) => `/api/orgs/${orgId}/punch-cards/`

export const punchCardApi = {
  list: (orgId: number, all = false) =>
    api.get<PunchCardData>(`${base(orgId)}${all ? '?alle=1' : ''}`),
  sell: (orgId: number, data: SellInput) => api.post<PunchCard>(base(orgId), data),
  card: (orgId: number, id: number) => api.get<PunchCard>(`${base(orgId)}${id}/`),
  createType: (orgId: number, data: CardTypeInput) =>
    api.post<CardType>(`${base(orgId)}types/`, data),
  updateType: (orgId: number, id: number, data: CardTypeInput) =>
    api.patch<CardType>(`${base(orgId)}types/${id}/`, data),
  deleteType: (orgId: number, id: number) => api.del(`${base(orgId)}types/${id}/`),
  stamp: (orgId: number, id: number, data: { date?: string; note?: string }) =>
    api.post<PunchCard>(`${base(orgId)}${id}/stamps/`, data),
  cancelStamp: (orgId: number, stampId: number) =>
    api.post<PunchCard>(`${base(orgId)}stamps/${stampId}/cancel/`, {}),
}
