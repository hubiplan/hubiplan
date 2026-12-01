// Würden und Chronik („Wer war wann König?“).
import { api } from './client.ts'

export interface Dignity {
  /** Fassung gegen gleichzeitiges Bearbeiten */
  version?: number
  id: number
  name: string
  unit: number | null
  unit_name: string | null
  sort_order: number
  is_public: boolean
  is_archived: boolean
  /** Ordnungszahl je Vorname („Michael II.“) */
  numbered: boolean
  /** mehrfacher Würdenträger: jede Regentschaft zählt neu */
  count_each_reign: boolean
  /** Einheiten darunter sehen ihre eigenen Träger und können sie auf der Webseite zeigen */
  share_down: boolean
  /** Mehrzahl von Hand, leer = abgeleitet (plural) */
  name_plural: string
  plural: string
  reign_count: number
  /** Webseite #149: Adresse auf der Webseite (/wuerden/…/); leer gesendet = aus dem Namen */
  web_slug?: string
  /** true: Adresse folgt dem Namen */
  web_slug_auto?: boolean
}

export interface Companion {
  id?: number
  label: string
  person: number | null
  name: string
  display_name?: string
  sort_order?: number
}

export interface Reign {
  /** Fassung gegen gleichzeitiges Bearbeiten */
  version?: number
  id: number
  dignity: number
  dignity_name: string
  year: number | null
  /** Endjahr bei „Startjahr/Endjahr“ (year ist dann das Startjahr) */
  end_year: number | null
  valid_from: string | null
  valid_until: string | null
  period_text: string
  person: number | null
  name: string
  display_name: string
  /** von Hand gesetzte Ordnungszahl, leer = automatisch */
  ordinal: number | null
  /** wirksame Ordnungszahl als römische Zahl, leer ohne Zählung */
  ordinal_text: string
  /** „Vorname Zahl. Nachname“ bzw. der Name ohne Zählung */
  numbered_name: string
  note: string
  /** Woher der Würdenträger kam: Einheit darunter oder frei als Text */
  origin: number | null
  origin_name: string
  origin_text: string
  companions: Companion[]
  photo: {
    url: string
    small_url: string
    /** Breite des gespeicherten Bildes in Pixeln */
    width?: number
    /** Einwilligung der nur mit Namen Abgebildeten bestätigt (PF-21) */
    consent?: boolean
    /** Auf der Regentschaft steht jemand nur mit Namen */
    free_names?: boolean
  } | null
}

export type ReignInput = Pick<
  Reign,
  'dignity' | 'year' | 'valid_from' | 'valid_until' | 'person' | 'name' | 'note'
> & {
  end_year?: number | null
  ordinal?: number | null
  origin?: number | null
  origin_name?: string
  companions: Companion[]
}

/** Einheit zur Auswahl „aus“ */
export interface Origin {
  id: number
  name: string
}

/** Würde der Einheit darüber, die an diese Einheit weitergegeben ist (nur eigene Träger) */
export interface SharedDignity {
  id: number
  name: string
  owner: string
  reigns: {
    id: number
    period_text: string
    year: number
    numbered_name: string
    note: string
    companions: { label: string; name: string }[]
  }[]
}

export interface HonorsPerson {
  id: number
  first_name: string
  last_name: string
  birth_year: number | null
}

export interface Candidate {
  id: number
  name: string
  birth_year: number | null
}

export interface ImportCompanion {
  label: string
  name: string
  person_id: number | null
  candidates?: Candidate[]
}

export interface ImportRow {
  line: number
  year: number | null
  end_year: number | null
  dignity: string
  dignity_id: number | null
  name: string
  person_id: number | null
  candidates: Candidate[]
  companions: ImportCompanion[]
  note: string
  ordinal: number | null
  ordinal_text: string
  origin: number | null
  origin_name: string
  origin_text: string
  duplicate: boolean
  errors: string[]
}

const base = (org: number) => `/api/orgs/${org}/honors/`

export const honorsApi = {
  dignities: (org: number) => api.get<Dignity[]>(`${base(org)}dignities/`),
  createDignity: (org: number, data: Partial<Dignity>) =>
    api.post<Dignity>(`${base(org)}dignities/`, data),
  updateDignity: (org: number, id: number, data: Partial<Dignity>) =>
    api.patch<Dignity>(`${base(org)}dignities/${id}/`, data),
  /** Reihenfolge der Würden einer Einheit (unit null: die Einheit selbst) */
  reorderDignities: (org: number, unit: number | null, ids: number[]) =>
    api.post(`${base(org)}dignities/reorder/`, { unit, ids }),
  deleteDignity: (org: number, id: number, withReigns = false) =>
    api.del(`${base(org)}dignities/${id}/${withReigns ? '?mit_regentschaften=1' : ''}`),
  reigns: (org: number, params: { wuerde?: number; person?: number } = {}) => {
    const q = new URLSearchParams()
    if (params.wuerde) q.set('wuerde', String(params.wuerde))
    if (params.person) q.set('person', String(params.person))
    const qs = q.toString()
    return api.get<Reign[]>(`${base(org)}reigns/${qs ? `?${qs}` : ''}`)
  },
  createReign: (org: number, data: ReignInput) => api.post<Reign>(`${base(org)}reigns/`, data),
  updateReign: (org: number, id: number, data: ReignInput) =>
    api.put<Reign>(`${base(org)}reigns/${id}/`, data),
  deleteReign: (org: number, id: number) => api.del(`${base(org)}reigns/${id}/`),
  /** Frühere Text-Einträge gleichen Namens mit einem Mitglied verknüpfen (ohne confirm: zählen) */
  linkReignName: (org: number, data: { name: string; person: number; confirm?: boolean }) =>
    api.post<{ linked: number; found: number }>(`${base(org)}reigns/link-name/`, data),
  uploadPhoto: (org: number, id: number, file: File, consent = false) => {
    const form = new FormData()
    form.append('file', file)
    if (consent) form.append('consent', 'true')
    return api.post<Reign['photo']>(`${base(org)}reigns/${id}/photo/`, form)
  },
  setPhotoConsent: (org: number, id: number, consent: boolean) =>
    api.patch<Reign['photo']>(`${base(org)}reigns/${id}/photo/`, { consent }),
  /** Würden-Fotos mit freien Namen ohne bestätigte Einwilligung: Anzahl bzw. alle bestätigen */
  photoConsentOpen: (org: number) => api.get<{ open: number }>(`${base(org)}photo-consent/`),
  confirmAllPhotos: (org: number) =>
    api.post<{ open: number; confirmed: number }>(`${base(org)}photo-consent/`, { all: true }),
  deletePhoto: (org: number, id: number) => api.del(`${base(org)}reigns/${id}/photo/`),
  origins: (org: number) => api.get<Origin[]>(`${base(org)}origins/`),
  shared: (org: number) => api.get<SharedDignity[]>(`${base(org)}shared/`),
  people: (org: number, term: string) =>
    api.get<HonorsPerson[]>(`${base(org)}people/?suche=${encodeURIComponent(term)}`),
  importPreview: (org: number, file: File) => {
    const form = new FormData()
    form.append('file', file)
    return api.post<{ rows: ImportRow[]; new_dignities: string[] }>(
      `${base(org)}import/preview/`,
      form,
    )
  },
  importRows: (
    org: number,
    rows: {
      year: number
      end_year: number | null
      dignity: string
      name: string
      person_id: number | null
      note: string
      ordinal: number | null
      origin: number | null
      origin_name: string
      companions: { label: string; name: string; person_id: number | null }[]
    }[],
    requestKey?: string,
  ) =>
    api.post<{ created: number; dignities_created: string[] }>(
      `${base(org)}import/`,
      { rows },
      requestKey,
    ),
}
