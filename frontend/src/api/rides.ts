// Fahrgemeinschaften zu Terminen im Mitgliederbereich (Modul „Fahrgemeinschaften“,
// docs/fahrgemeinschaften.md). Jede Antwort ist die Übersicht eines Termintags.
import { api } from './client.ts'
import type { CalendarBase } from './events.ts'

export interface RideOffer {
  id: number
  driver_name: string
  seats: number
  free: number
  meeting_point: string
  /** „HH:MM“ oder null */
  departs_at: string | null
  note: string
  passengers: string[]
  mine: boolean
  joined: boolean
}

export interface RideSearch {
  id: number
  name: string
  place: string
  note: string
  mine: boolean
}

export interface RideDay {
  date: string
  offers: RideOffer[]
  requests: RideSearch[]
  /** eigene Fahrt angeboten */
  driving: boolean
  /** Fahrt, in der ich mitfahre */
  seat: number | null
  searching: boolean
  /** Anbieten, Mitfahren und Suchen möglich (eigener Verein, nicht vorbei, nicht abgesagt) */
  open: boolean
  closed_reason: string
}

export interface RideOfferInput {
  seats: number
  meeting_point: string
  departs_at: string | null
  note: string
}

const url = (base: CalendarBase, event: number) => `${base}events/${event}/rides/`

export const rideApi = {
  day: (base: CalendarBase, event: number, date: string) =>
    api.get<RideDay>(`${url(base, event)}?date=${date}`),
  offer: (base: CalendarBase, event: number, date: string, data: RideOfferInput) =>
    api.post<RideDay>(url(base, event), { ...data, date }),
  withdraw: (base: CalendarBase, event: number, date: string) =>
    api.del(`${url(base, event)}?date=${date}`) as Promise<RideDay>,
  join: (base: CalendarBase, event: number, ride: number) =>
    api.post<RideDay>(`${url(base, event)}${ride}/seat/`, {}),
  leave: (base: CalendarBase, event: number, date: string) =>
    api.del(`${url(base, event)}seat/?date=${date}`) as Promise<RideDay>,
  search: (
    base: CalendarBase,
    event: number,
    date: string,
    data: { place: string; note: string },
  ) => api.post<RideDay>(`${url(base, event)}search/`, { ...data, date }),
  stopSearch: (base: CalendarBase, event: number, date: string) =>
    api.del(`${url(base, event)}search/?date=${date}`) as Promise<RideDay>,
}
