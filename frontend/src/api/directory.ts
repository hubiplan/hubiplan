import { api } from './client.ts'

/** Eintrag der Vereinssuche dieser Instanz (/api/public/vereine/). */
export interface DirectoryClub {
  id: string
  name: string
  type: string
  postal_code: string
  city: string
  text: string
  offers: string[]
  /** veröffentlichte Webseite oder eigene Adresse; leer ohne */
  website: string
  /** Online-Antrag; leer, wenn er nicht eingeschaltet ist */
  join_url: string
}

export const directoryApi = {
  list: (q: string, place: string) => {
    const params = new URLSearchParams()
    if (q.trim()) params.set('q', q.trim())
    if (place.trim()) params.set('ort', place.trim())
    const query = params.toString()
    // enabled false: Die Plattform bietet keine Vereinssuche an
    return api.get<{ clubs: DirectoryClub[]; enabled?: boolean }>(
      `/api/public/vereine/${query ? `?${query}` : ''}`,
    )
  },
}
