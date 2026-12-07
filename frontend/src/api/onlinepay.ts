// Online-Bezahlung: Anbieter des Vereins (Mollie, Stripe, PayPal) und Bezahlen von Rechnungen
// im Mitgliederbereich.
import { api } from './client.ts'
import type { InvoiceStatus } from './billing.ts'

export type ProviderId = 'mollie' | 'stripe' | 'paypal'

export interface ProviderField {
  name: string
  label: string
  /** geheim: wird nach dem Speichern nie wieder angezeigt */
  secret: boolean
  hint: string
  choices: { value: string; label: string }[]
}

export interface ProviderInfo {
  id: ProviderId
  label: string
  /** nennt der Anbieter die Gebühr gleich mit der Zahlung? */
  fee_known: boolean
  fields: ProviderField[]
}

export interface OnlinePaymentSettings {
  provider: ProviderId | ''
  active: boolean
  account: number | null
  fee_category: number | null
  live: boolean
  checked_at: string | null
  check_ok: boolean
  check_message: string
  /** welche Zugangsfelder hinterlegt sind */
  stored: Record<string, boolean>
  /** nicht geheime Felder (Client-ID, Umgebung) */
  values: Record<string, string>
  hook_url: string
  /** Spenden über die Webseite annehmen */
  donations: boolean
  donation_category: number | null
  /** Adresse der Spendenseite, sobald alles eingerichtet ist */
  donation_url: string
  providers: ProviderInfo[]
  accounts: { id: number; name: string }[]
  fee_categories: { id: number; name: string }[]
  /** Einnahme-Kategorien; Spenden-Kategorien zuerst */
  donation_categories: { id: number; name: string; donations: boolean }[]
  can_edit: boolean
}

export interface OnlinePaymentInput {
  provider?: ProviderId
  credentials?: Record<string, string>
  account?: number | null
  fee_category?: number | null
  active?: boolean
  donations?: boolean
  donation_category?: number | null
}

export type OnlinePaymentStatus = 'open' | 'paid' | 'failed' | 'cancelled' | 'expired'

export interface OnlinePaymentRow {
  id: number
  kind: 'invoice' | 'donation'
  invoice: number | null
  /** Rechnungsnummer, bei Spenden „Spende“ */
  invoice_number: string
  recipient: string
  provider: ProviderId
  amount: string
  fee: string | null
  status: OnlinePaymentStatus
  status_label: string
  live: boolean
  note: string
  created_at: string
  paid_at: string | null
}

export interface PayInfo {
  available: boolean
  provider: ProviderId | ''
  provider_label: string
  test_mode: boolean
  amount: string
  /** es gibt schon einen offenen Bezahlvorgang */
  open: boolean
}

export interface PayCheck extends PayInfo {
  status: OnlinePaymentStatus | ''
  status_label: string
  invoice_status: InvoiceStatus
  outstanding: string
}

export const onlinePayApi = {
  settings: (orgId: number) =>
    api.get<OnlinePaymentSettings>(`/api/orgs/${orgId}/billing/online-payment/`),
  save: (orgId: number, data: OnlinePaymentInput) =>
    api.put<OnlinePaymentSettings>(`/api/orgs/${orgId}/billing/online-payment/`, data),
  check: (orgId: number) =>
    api.post<OnlinePaymentSettings>(`/api/orgs/${orgId}/billing/online-payment/check/`, {}),
  payments: (orgId: number) =>
    api.get<{ payments: OnlinePaymentRow[] }>(
      `/api/orgs/${orgId}/billing/online-payment/payments/`,
    ),
  syncPayments: (orgId: number) =>
    api.post<{ payments: OnlinePaymentRow[] }>(
      `/api/orgs/${orgId}/billing/online-payment/payments/`,
      {},
    ),
}

export const portalPayApi = {
  info: (access: number, invoice: number) =>
    api.get<PayInfo>(`/api/portal/${access}/invoices/${invoice}/pay/`),
  start: (access: number, invoice: number) =>
    api.post<PayInfo & { url: string }>(`/api/portal/${access}/invoices/${invoice}/pay/`, {}),
  check: (access: number, invoice: number) =>
    api.post<PayCheck>(`/api/portal/${access}/invoices/${invoice}/pay/check/`, {}),
  /** zur Bezahlseite des Anbieters wechseln */
  go: (url: string) => window.location.assign(url),
}

/** Öffentliche Spendenseite /spenden/:key */
export interface DonateInfo {
  club: string
  imprint_key: string
  provider_label: string
  test_mode: boolean
  min: string
  max: string
  presets: string[]
  /** Verein stellt Zuwendungsbestätigungen aus */
  receipt: boolean
}

export interface DonateInput {
  amount: string
  name: string
  address: string
  receipt: boolean
  note: string
}

export interface DonateCheck {
  status: OnlinePaymentStatus
  status_label: string
  amount: string
}

const donateUrl = (key: string) => `/api/public/donate/${encodeURIComponent(key)}/`

export const donateApi = {
  info: (key: string) => api.get<DonateInfo>(donateUrl(key)),
  start: (key: string, data: DonateInput) => api.post<{ url: string }>(donateUrl(key), data),
  check: (key: string, token: string) =>
    api.post<DonateCheck>(`${donateUrl(key)}check/`, { token }),
}
