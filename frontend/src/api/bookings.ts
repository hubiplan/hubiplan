import { api } from './client.ts'
import type { StockKind } from './materials.ts'

export interface BookingRules {
  enabled: boolean
  approval: boolean
  buffer_before: number
  buffer_after: number
  horizon_days: number
  website: 'off' | 'busy' | 'titles'
  portal?: boolean
  /** Mitglieder buchen freie Zeiten sofort, ohne Freigabe */
  portal_instant?: boolean
  /** Sofortbuchung: höchstens so viele Stunden je Buchung (0 = ohne Grenze) */
  portal_max_hours?: number
  /** Sofortbuchung: höchstens so viele kommende Buchungen je Mitglied und Objekt */
  portal_max_open?: number
  /** Mietpreis als Vorschlag für Rechnungen ("" = keiner) */
  price?: string
  price_unit?: 'booking' | 'day' | 'hour'
}

export interface BookableItem {
  id: number
  kind: StockKind
  inventory_number: string
  title: string
  facility: number | null
  facility_type: string
  condition: string
  rules: BookingRules
  can_book: boolean
  can_manage: boolean
}

export type BookingStatus = 'requested' | 'confirmed' | 'rejected' | 'cancelled'

export interface Booking {
  id: number
  item: number
  item_title: string
  title: string
  details: boolean
  note: string
  starts_at: string
  ends_at: string
  all_day: boolean
  repeat: 'none' | 'weekly' | 'monthly' | 'yearly'
  repeat_interval: number
  repeat_until: string | null
  status: BookingStatus
  visibility: 'public' | 'members' | 'board'
  contact: { name?: string; email?: string; phone?: string }
  /** Für dieses Mitglied gebucht (nur für die Verwaltung sichtbar) */
  member: number | null
  member_name: string
  /** Rechnung über die Miete (nur mit Rechnungsrecht sichtbar) */
  invoice: number | null
  invoice_number: string
  invoice_status: string
  can_invoice: boolean
  price_suggestion?: string
  event: number | null
  event_title: string
  competition: number | null
  competition_title: string
  needs_review: boolean
  own: boolean
  booked_by: string
  can_manage: boolean
  can_cancel: boolean
  version: number
  loan: boolean
  handed_out_at: string | null
  handed_out_by: string
  returned_at: string | null
  returned_by: string
  exceptions: string[]
}

export interface Occurrence {
  booking: number
  item: number
  item_title: string
  title: string
  starts_at: string
  ends_at: string
  original_start: string
  all_day: boolean
  status: BookingStatus
  series: boolean
  own: boolean
  needs_review: boolean
  member_name: string
}

export interface BookingConflict {
  booking: number
  starts_at: string
  ends_at: string
}

export type BookableItems = { items: BookableItem[]; can_manage_all: boolean }

export type BookingCalendar = { occurrences: Occurrence[]; requests: Booking[] }

export const bookingApi = {
  items: (base: string) => api.get<BookableItems>(`${base}items/`),
  list: (base: string, query: string) => api.get<BookingCalendar>(`${base}?${query}`),
  get: (base: string, id: number) => api.get<Booking>(`${base}${id}/`),
  forMember: (base: string, memberId: number) =>
    api.get<{ bookings: Booking[] }>(`${base}member/${memberId}/`),
  create: (base: string, data: object) => api.post<Booking>(base, data),
  update: (base: string, booking: Booking, data: object) =>
    api.patch<Booking>(`${base}${booking.id}/`, { ...data, version: booking.version }),
  decide: (base: string, booking: Booking, action: 'confirm' | 'reject' | 'cancel') =>
    api.post<Booking>(`${base}${booking.id}/decision/`, { action, version: booking.version }),
  handover: (
    base: string,
    booking: Booking,
    action: 'out' | 'return' | 'undo',
    extra: { update_item?: boolean; condition?: string; condition_note?: string } = {},
  ) =>
    api.post<Booking>(`${base}${booking.id}/handover/`, {
      action,
      version: booking.version,
      ...extra,
    }),
  invoice: (base: string, booking: Booking, amount: string) =>
    api.post<Booking>(`${base}${booking.id}/invoice/`, { amount, version: booking.version }),
  skip: (base: string, booking: Booking, originalStart: string, restore = false) =>
    api.post<Booking>(`${base}${booking.id}/skip/`, {
      original_start: originalStart,
      restore,
      version: booking.version,
    }),
}

export interface PortalBookingItem {
  id: number
  kind: StockKind
  title: string
  facility: number | null
  horizon_days: number
  /** freie Zeiten sofort buchen statt anfragen */
  instant: boolean
  /** höchstens so viele Stunden je Sofortbuchung (0 = ohne Grenze) */
  max_hours: number
}

export interface PortalBusy {
  item: number
  title: string
  starts_at: string
  ends_at: string
  all_day: boolean
  own: boolean
}

export interface PortalOwnBooking {
  id: number
  item: number
  item_title: string
  title: string
  note: string
  starts_at: string
  ends_at: string
  all_day: boolean
  status: BookingStatus
  version: number
}

export const portalBookingApi = {
  list: (access: number, start: string) =>
    api.get<{ items: PortalBookingItem[]; occurrences: PortalBusy[]; own: PortalOwnBooking[] }>(
      `/api/portal/${access}/bookings/?start=${start}`,
    ),
  request: (access: number, data: object) =>
    api.post<PortalOwnBooking>(`/api/portal/${access}/bookings/`, data),
  cancel: (access: number, booking: PortalOwnBooking) =>
    api.post<PortalOwnBooking>(`/api/portal/${access}/bookings/${booking.id}/cancel/`, {
      version: booking.version,
    }),
}
