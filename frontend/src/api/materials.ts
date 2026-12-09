import { api } from './client.ts'

export type StockKind = 'material' | 'facility'

export interface StockRow {
  id: number
  kind: StockKind
  inventory_number: string
  title: string
  condition: string
  location_kind: string
  member_name: string
  location_note: string
}

export interface Material {
  id: number
  kind?: StockKind
  inventory_number: string
  title: string
  description: string
  purpose: string
  location_kind: 'member' | 'address' | 'facility' | 'unknown'
  member: number | null
  member_name: string
  address: Record<string, string>
  facility?: number | null
  facility_title?: string
  belongs_to?: number | null
  belongs_to_title?: string
  facility_type?: string
  ownership?: string
  capacity?: number | null
  lanes?: { facility: string; count: number }[]
  booking_rules?: Partial<import('./bookings.ts').BookingRules>
  access_note?: string
  /** Gespeicherter Ort der Anlage (Einstellungen › Orte) */
  place?: number | null
  place_name?: string
  areas?: StockRow[]
  contents?: StockRow[]
  accessories?: StockRow[]
  parent?: { id: number; title: string; address: Record<string, string> } | null
  location_note: string
  condition: 'ready' | 'limited' | 'defective' | 'retired'
  condition_note: string
  size?: string
  maintenance_due?: string | null
  version: number
  music_equipment?: { id: number; loaned: boolean; due_date: string | null }
  deleted_at: string | null
  location_review: boolean
  usage_review?: boolean
  photo_url: string | null
  next_use?: {
    event?: number
    title: string
    starts_at: string
    original_start?: string
    all_day?: boolean
    kind?: string
  } | null
  events?: MaterialEvent[]
  todos?: { id: number; title: string; status: string }[]
  documents?: { id: number; title: string }[]
  uses?: {
    event: number
    title: string
    starts_at: string
    original_start: string
    all_day?: boolean
    kind: string
  }[]
}

export interface MaterialEvent {
  id: number
  event: number
  title: string
  kind: 'event' | 'series' | 'occurrence' | 'exclude'
  original_start: string | null
  all_day?: boolean
  valid_from: string | null
  valid_until: string | null
  note: string
  needs_review: boolean
  cancelled: boolean
}

export interface MaterialChoice {
  id: number
  title: string
  series?: boolean
  starts_at?: string
  area?: boolean
}

export type MaterialPage = { items: Material[]; count: number; page: number; can_edit: boolean }

export const materialApi = {
  list: (base: string, query = '') => api.get<MaterialPage>(`${base}?${query}`),
  get: (base: string, id: number, trash = false) =>
    api.get<Material>(`${base}${id}/${trash ? '?trash=1' : ''}`),
  create: (base: string, data: object) => api.post<Material>(base, data),
  update: (base: string, id: number, data: object) => api.patch<Material>(`${base}${id}/`, data),
  link: (base: string, item: Material, data: object) =>
    api.post<Material>(`${base}${item.id}/links/`, { ...data, version: item.version }),
  remove: (base: string, item: Material) =>
    api.delWith<void>(`${base}${item.id}/`, { version: item.version }),
  restore: (base: string, item: Material) =>
    api.post<Material>(`${base}${item.id}/restore/`, { version: item.version }),
}
