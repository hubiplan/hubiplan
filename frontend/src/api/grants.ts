// Zuschüsse und Fördermittel (Modul „Zuschüsse“, Hilfe finanzen-zuschuesse): Antrag, Bescheid,
// Fristen und Verwendungsnachweis. Auszahlungen und Ausgaben sind Buchungen im Kassenbuch.
import { api } from './client.ts'

export type GrantStatus = 'planned' | 'applied' | 'granted' | 'rejected' | 'proven' | 'closed'

export interface Grant {
  id: number
  name: string
  funder: string
  file_number: string
  purpose: string
  status: GrantStatus
  status_label: string
  amount_requested: string | null
  amount_granted: string | null
  own_share: string | null
  apply_until: string | null
  applied_on: string | null
  decided_on: string | null
  period_from: string | null
  period_until: string | null
  proof_due: string | null
  proof_sent_on: string | null
  note: string
  /** Nächste Frist: Antrag (geplant) oder Verwendungsnachweis (bewilligt) */
  deadline: { kind: 'apply' | 'proof'; date: string; overdue: boolean } | null
  /** Ausgezahlt (Einnahmen mit diesem Zuschuss) */
  received: string
  /** Verwendet (Ausgaben mit diesem Zuschuss) */
  used: string
  unused: string
  /** Bewilligt, aber noch nicht ausgezahlt; null ohne bewilligten Betrag */
  outstanding: string | null
  bookings: number
}

export type GrantInput = Omit<
  Grant,
  'id' | 'status_label' | 'deadline' | 'received' | 'used' | 'unused' | 'outstanding' | 'bookings'
>

export interface GrantBooking {
  id: number
  display_number: string
  year: number
  date: string
  kind: 'income' | 'expense'
  kind_label: string
  text: string
  counterparty: string
  category_name: string | null
  account_name: string
  reference: string
  amount: string
}

const base = (org: number) => `/api/orgs/${org}/finance/grants`

export const grantApi = {
  list: (org: number) => api.get<Grant[]>(`${base(org)}/`),
  create: (org: number, data: GrantInput) => api.post<Grant>(`${base(org)}/`, data),
  update: (org: number, id: number, data: Partial<GrantInput>) =>
    api.patch<Grant>(`${base(org)}/${id}/`, data),
  remove: (org: number, id: number) => api.del(`${base(org)}/${id}/`),
  bookings: (org: number, id: number) => api.get<GrantBooking[]>(`${base(org)}/${id}/bookings/`),
  proofUrl: (org: number, id: number) => `${base(org)}/${id}/proof/`,
}
