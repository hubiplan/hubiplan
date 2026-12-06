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
  providers: ProviderInfo[]
  accounts: { id: number; name: string }[]
  fee_categories: { id: number; name: string }[]
  can_edit: boolean
}

export interface OnlinePaymentInput {
  provider?: ProviderId
  credentials?: Record<string, string>
  account?: number | null
  fee_category?: number | null
  active?: boolean
}

export type OnlinePaymentStatus = 'open' | 'paid' | 'failed' | 'cancelled' | 'expired'

export interface OnlinePaymentRow {
  id: number
  invoice: number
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
