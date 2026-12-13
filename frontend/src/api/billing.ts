// Beiträge und Rechnungen: Beitragsregeln, Beitragsläufe, Rechnungen, Zahlungen.
import { api, newRequestKey } from './client.ts'
import type { BankStep, BankStepInput } from './bank.ts'
import type { Party } from './einvoices.ts'
import type { Page, PickedMember } from './members.ts'

export type { Page }
import type { DeptTerms } from './typen.ts'

export type Rhythm = 'yearly' | 'halfyearly' | 'quarterly' | 'monthly'
/** Anteiliger Beitrag bei Eintritt oder Austritt im laufenden Zeitraum */
export type ProRataStep = 'off' | 'month' | 'quarter' | 'halfyear'
export type InvoiceStatus = 'draft' | 'open' | 'paid' | 'settled' | 'cancelled'

export interface PeriodInfo {
  index: number
  label: string
  start: string
  end: string
}

export interface BillingSettings {
  rhythm: Rhythm
  due_days: number
  /** Spiegel von pro_rata_step (an = nicht „off“), nur noch lesend */
  pro_rata_step: ProRataStep
  account: number | null
  category: number | null
  intro_text: string
  footer_text: string
  qr_code: boolean
  vat_enabled: boolean
  vat_rate: string
  tax_number: string
  club_rate_active: string | null
  club_rate_passive: string | null
  club_base_amount: string | null
  sepa_enabled: boolean
  creditor_id: string
  prenotification_days: number
  /** E-Rechnung (XRechnung) für Rechnungen an Mitglieder mit Leitweg-ID (J8a) */
  einvoice_members: boolean
  einvoice_contact: string
  einvoice_phone: string
  einvoice_email: string
  einvoice_identifier: string
  /** Vorbelegung für den Rechnungssteller einer Leistungsrechnung (nur lesend) */
  einvoice_seller?: Party
  einvoice_iban?: string
  rhythms: { value: Rhythm; label: string }[]
  accounts: { id: number; name: string; kind: string; has_iban: boolean }[]
  categories: { id: number; name: string }[]
  current_year: number
  years: { year: number; label: string }[]
  periods: Record<string, PeriodInfo[]>
  org_type: 'club' | 'federation' | 'unit'
  department_label: string
  department_label_plural: string
  department_terms?: DeptTerms
  clubs: { id: number; name: string }[]
  /** Führt die Einheit eigene Mitglieder (Rechnungen an Mitglieder möglich)? */
  keeps_members?: boolean
  /** Untereinheiten, an die Rechnungen gehen können */
  units?: { id: number; name: string }[]
  can_edit: boolean
}

export interface FeeRateRow {
  member_type: number
  name: string
  active: boolean
  amount: string | null
}

export interface WorkHourRow {
  member_type: number
  name: string
  active: boolean
  hours: string | null
  rate: string | null
}

export interface WorkHours {
  helpers_on: boolean
  /** Ersatzbeitrag nur mit dem Modul Beiträge und Rechnungen */
  billing_on?: boolean
  min_age: number | null
  max_age: number | null
  years: { year: number; label: string }[]
  rows: WorkHourRow[]
}

export interface WorkHourBalance {
  year: number
  label: string
  people: {
    membership: number
    name: string
    member_type: string
    required: string
    done: string
    missing: string
    amount: string
  }[]
  total: string
}

export interface AgeRate {
  id: number
  name: string
  member_type: number | null
  member_type_name: string | null
  min_age: number | null
  max_age: number | null
  amount: string | null
  discount_percent: string | null
}

/** Staffel nach Größe für Organisationsmitglieder (Mitarbeiter, Einwohner …) */
export interface SizeRate {
  id: number
  name: string
  member_type: number | null
  member_type_name: string | null
  min_size: number | null
  max_size: number | null
  amount: string
}

export interface RunSummary {
  counts: Record<InvoiceStatus, number>
  totals: Record<InvoiceStatus, string>
  members: number
  departments: number
  /** Rechnungen an Haushalte und Firmen */
  households: number
  paid: string
  unsent_with_email: number
  without_email: number
}

export interface FeeRun {
  id: number
  year: number
  rhythm: Rhythm
  rhythm_label: string
  period: number
  start_date: string
  end_date: string
  label: string
  invoice_date: string
  due_date: string
  created_at: string
  /** Postversand der Rechnungen ohne E-Mail erledigt (Datum) */
  post_done_at: string | null
  summary: RunSummary
  created?: number
  skipped?: { membership: number; name: string; reason: string }[]
  sent?: number
  failed?: number
  finalized?: number
}

export interface RunPreview {
  label: string
  start: string
  end: string
  exists: boolean
  // Verein
  members?: number
  members_total?: string
  departments?: { id: number; name: string; members: number; total: string }[]
  /** Rechnungen an Haushalte und Firmen mit Familien- bzw. Firmenbeitrag (H2/H3) */
  households?: {
    id: number
    name: string
    kind: 'family' | 'company'
    members: number
    discount: string
    total: string
  }[]
  skipped?: { membership: number; name: string; reason: string }[]
  /** Zahlen für die Prüfliste */
  checks?: {
    unreachable: number
    with_mandate: number
    open_change_requests: number
    /** Mitglieder in mehreren Untereinheiten (Datenaudit 08.11. FD-05) */
    multi_units?: number
    /** Beitrag über einen Haushalt, der noch keinen Zahler hat */
    household_without_payer?: number
    /** Beitragsnachweise: normaler Beitrag mangels Nachweis, vorläufig ermäßigt, ungeprüft */
    proofs_regular?: number
    proofs_provisional?: number
    proofs_unreviewed?: number
    /** Arbeitsstunden: Jahr, für das abgerechnet wird (nur im ersten Zeitraum), Zahl und Summe */
    work_year?: number | null
    work_count?: number
    work_total?: string
  }
  // Dachverband
  clubs?: { id: number; name: string; members: number; total: string }[]
  clubs_total?: string
}

export interface InvoiceLine {
  id?: number
  text: string
  detail: string
  amount: string
  vat_rate?: string | null
  membership?: number | null
  member_name?: string | null
  is_fee?: boolean
  is_dunning_fee?: boolean
  /** Angaben der E-Rechnung zum Posten (Menge, Einzelpreis, Steuerkategorie) */
  electronic_data?: Record<string, unknown> | null
}

export interface DunningLevel {
  id: number
  level: number
  name: string
  days: number
  fee: string
  text: string
}

export interface Dunning {
  id: number
  level: number
  name: string
  date: string
  due_date: string
  fee: string
  sent_at: string | null
}

export interface DunningProposal extends InvoiceRow {
  days_overdue: number
  next_level: number
  next_level_name: string
  fee: string
}

export interface Payment {
  id: number
  date: string
  amount: string
  method: 'transfer' | 'cash' | 'debit' | 'online'
  method_label: string
  account_name: string
  booking_id: number
  booking_number: string
}

export interface InvoiceRow {
  /** Fassung gegen gleichzeitiges Bearbeiten */
  version?: number
  document_kind?: 'invoice' | 'advance' | 'final'
  prepaid?: string
  id: number
  number: string
  status: InvoiceStatus
  status_label: string
  recipient_kind:
    'member' | 'department' | 'club' | 'anonymized' | 'partner' | 'household' | 'registration'
  /** Geschäftspartner (E-Rechnung) */
  partner?: number | null
  /** Kategorie der Zahlungen (E-Rechnung) */
  payment_category?: number | null
  recipient_name: string
  recipient_email: string
  membership: number | null
  /** Haushalt oder Firma als Empfänger (Beitragslauf) */
  household?: number | null
  household_name?: string | null
  department: number | null
  department_name: string | null
  club: number | null
  club_name: string | null
  /** Einheit, die die Rechnung stellt */
  issuer_name: string
  run: number | null
  run_label: string | null
  project: number | null
  project_name: string | null
  date: string
  due_date: string
  subject: string
  total: string
  paid: string
  outstanding: string
  sent_at: string | null
  overdue: boolean
  dunning_level: number
  dunned_at: string | null
  has_cancellation_pdf: boolean
}

export interface CreditTarget {
  id: number
  number: string
  date: string
  subject: string
  outstanding: string
}

export interface Invoice extends InvoiceRow {
  /** verrechnete Anzahlungsrechnungen (Schlussrechnung) */
  advance_invoices?: number[]
  has_hybrid?: boolean
  has_cancellation_hybrid?: boolean
  electronic_data?: Record<string, unknown>
  recipient_address: string
  note: string
  cancelled_at: string | null
  /** Stornorechnung (konzepte/bankanbindung-stornorechnung.md) */
  cancel_reason: string
  cancellation_date: string | null
  cancellation_number: string
  cancellation_sent_at: string | null
  /** Guthaben einer stornierten Rechnung (Zahlungen, die noch an ihr hängen) */
  credit: string
  /** lässt sich als neuer Entwurf kopieren (nicht aus Beitragslauf, keine Anzahlung) */
  copyable: boolean
  lines: InvoiceLine[]
  payments: Payment[]
  dunnings: Dunning[]
  vat: { rate: string; gross: string; net: string; vat: string }[]
}

export interface InvoiceFilter {
  status?: string
  lauf?: string
  suche?: string
  ueberfaellig?: boolean
  gemahnt?: boolean
  verein?: string
  veranstaltung?: string
  /** Rechnungen eines Mitglieds (Mitgliederakte › Beiträge) */
  mitglied?: number
  page?: number
}

export interface InvoiceInput {
  recipient_kind?: 'member' | 'department' | 'club' | 'unit'
  /** Untereinheit als Empfänger (gilt für alle Einheiten gleich) */
  unit?: number | null
  membership?: number | null
  department?: number | null
  club?: number | null
  date?: string
  due_date?: string
  subject?: string
  note?: string
  project?: number | null
  lines?: {
    id?: number | null
    text: string
    detail: string
    amount: string
    vat_rate?: string | null
  }[]
}

export interface BillingOverview {
  sepa_enabled: boolean
  drafts: { count: number; amount: string }
  open: { count: number; amount: string }
  overdue: { count: number; amount: string }
  dunnings_due: number
  debits_ready: number
  debits_pending: { id: number; collection_date: string; total: string }[]
  last_run: { id: number; label: string; created_at: string } | null
  can_edit: boolean
}

const base = (org: number) => `/api/orgs/${org}/billing`

/** Kosten aufteilen: ein Gesamtbetrag wird je Mitglied zu einer Rechnung. */
export interface CostSplitOptions {
  categories: { id: number; name: string }[]
  projects: { id: number; name: string }[]
  due_days: number
  max_people: number
}

export interface CostSplitInput {
  subject: string
  text?: string
  total: string
  club_share?: string
  category?: number | ''
  project?: number | ''
  due_date?: string
  people: { membership: number; share: number }[]
  preview?: boolean
  send?: boolean
}

export interface CostSplitPreview {
  total: string
  club_share: string
  split: string
  due_date: string
  people: { membership: number; name: string; share: number; amount: string }[]
}

export interface CostSplitResult extends CostSplitPreview {
  invoices: { id: number; number: string; membership: number }[]
  sent: number
}

export const billingApi = {
  splitOptions: (org: number) => api.get<CostSplitOptions>(`${base(org)}/split/`),
  splitPreview: (org: number, data: CostSplitInput) =>
    api.post<CostSplitPreview>(`${base(org)}/split/`, { ...data, preview: true }),
  split: (org: number, data: CostSplitInput, key = newRequestKey()) =>
    api.post<CostSplitResult>(`${base(org)}/split/`, { ...data, preview: false }, key),
  overview: (org: number) => api.get<BillingOverview>(`${base(org)}/overview/`),
  /** Mitglieder einer Untereinheit als Rechnungsempfänger */
  members: (org: number, term: string) =>
    api.get<PickedMember[]>(`${base(org)}/members/?suche=${encodeURIComponent(term)}`),
  settings: (org: number) => api.get<BillingSettings>(`${base(org)}/settings/`),
  updateSettings: (org: number, data: Partial<BillingSettings>) =>
    api.patch<BillingSettings>(`${base(org)}/settings/`, data),
  fees: (org: number) => api.get<FeeRateRow[]>(`${base(org)}/fees/`),
  saveFees: (org: number, rows: { member_type: number; amount: string | null }[]) =>
    api.put<FeeRateRow[]>(`${base(org)}/fees/`, rows),
  workHours: (org: number) => api.get<WorkHours>(`${base(org)}/work-hours/`),
  saveWorkHours: (
    org: number,
    data: {
      min_age?: number | null
      max_age?: number | null
      rows?: { member_type: number; hours: string | null; rate: string | null }[]
    },
  ) => api.put<WorkHours>(`${base(org)}/work-hours/`, data),
  workHourBalance: (org: number, year: number) =>
    api.get<WorkHourBalance>(`${base(org)}/work-hours/balance/?jahr=${year}`),
  ageRates: (org: number) => api.get<AgeRate[]>(`${base(org)}/age-rates/`),
  createAgeRate: (org: number, data: Partial<AgeRate>) =>
    api.post<AgeRate>(`${base(org)}/age-rates/`, data),
  deleteAgeRate: (org: number, id: number) => api.del(`${base(org)}/age-rates/${id}/`),
  sizeRates: (org: number) => api.get<SizeRate[]>(`${base(org)}/size-rates/`),
  createSizeRate: (org: number, data: Partial<SizeRate>) =>
    api.post<SizeRate>(`${base(org)}/size-rates/`, data),
  deleteSizeRate: (org: number, id: number) => api.del(`${base(org)}/size-rates/${id}/`),

  runs: (org: number) => api.get<FeeRun[]>(`${base(org)}/runs/`),
  run: (org: number, id: number) => api.get<FeeRun>(`${base(org)}/runs/${id}/`),
  preview: (org: number, year: number, period: number) =>
    api.post<RunPreview>(`${base(org)}/runs/preview/`, { year, period }),
  createRun: (org: number, data: { year: number; period: number; invoice_date: string }) =>
    api.post<FeeRun>(`${base(org)}/runs/`, data),
  rebuildRun: (org: number, id: number, confirmed = false) =>
    api.post<FeeRun>(`${base(org)}/runs/${id}/rebuild/${confirmed ? '?bestaetigt=1' : ''}`),
  finalizeRun: (org: number, id: number) => api.post<FeeRun>(`${base(org)}/runs/${id}/finalize/`),
  sendRun: (org: number, id: number) => api.post<FeeRun>(`${base(org)}/runs/${id}/send/`),
  postDone: (org: number, id: number, done: boolean) =>
    api.post<FeeRun>(`${base(org)}/runs/${id}/postversand/`, { done }),
  deleteRun: (org: number, id: number) => api.del(`${base(org)}/runs/${id}/`),
  runPdfUrl: (org: number, id: number, which = '') =>
    `${base(org)}/runs/${id}/pdf/${which ? `?nur=${which}` : ''}`,

  invoices: (org: number, f: InvoiceFilter) => {
    const q = new URLSearchParams()
    for (const [k, v] of Object.entries(f)) {
      if (v === undefined || v === '' || v === false) continue
      q.set(k, v === true ? '1' : String(v))
    }
    return api.get<Page<InvoiceRow>>(`${base(org)}/invoices/?${q}`)
  },
  invoice: (org: number, id: number) => api.get<Invoice>(`${base(org)}/invoices/${id}/`),
  // Ein Schlüssel je Speichern: eine automatische Wiederholung nach Verbindungsabbruch
  // legt nichts doppelt an und ändert die Posten nicht ein zweites Mal
  createInvoice: (org: number, data: InvoiceInput) =>
    api.post<Invoice>(`${base(org)}/invoices/`, data, newRequestKey()),
  updateInvoice: (org: number, id: number, data: InvoiceInput) =>
    api.patch<Invoice>(`${base(org)}/invoices/${id}/`, data, newRequestKey()),
  deleteInvoice: (org: number, id: number) => api.del(`${base(org)}/invoices/${id}/`),
  finalize: (org: number, id: number) => api.post<Invoice>(`${base(org)}/invoices/${id}/finalize/`),
  cancel: (org: number, id: number, reason: string) =>
    api.post<Invoice>(`${base(org)}/invoices/${id}/cancel/`, { reason }),
  copyInvoice: (org: number, id: number) => api.post<Invoice>(`${base(org)}/invoices/${id}/copy/`),
  refundCredit: (org: number, id: number) =>
    api.post<Invoice>(`${base(org)}/invoices/${id}/refund/`),
  creditTargets: (org: number, id: number) =>
    api.get<CreditTarget[]>(`${base(org)}/invoices/${id}/credit-targets/`),
  applyCredit: (org: number, id: number, target: number) =>
    api.post<Invoice>(`${base(org)}/invoices/${id}/credit/`, { target }),
  sendCancellation: (org: number, id: number) =>
    api.post<Invoice>(`${base(org)}/invoices/${id}/send-cancellation/`),
  cancellationPdfUrl: (org: number, id: number) => `${base(org)}/invoices/${id}/cancellation-pdf/`,
  send: (org: number, id: number) => api.post<Invoice>(`${base(org)}/invoices/${id}/send/`),
  pdfUrl: (org: number, id: number) => `${base(org)}/invoices/${id}/pdf/`,
  addPayment: (
    org: number,
    id: number,
    data: { date: string; amount?: string; method: string; account: number },
    requestKey?: string,
  ) => api.post<Invoice>(`${base(org)}/invoices/${id}/payments/`, data, requestKey),
  deletePayment: (org: number, id: number) => api.del(`${base(org)}/payments/${id}/`),
  receiptUrl: (org: number, id: number) => `${base(org)}/payments/${id}/receipt/`,

  dunningLevels: (org: number) => api.get<DunningLevel[]>(`${base(org)}/dunning-levels/`),
  createDunningLevel: (org: number, data: Partial<DunningLevel>) =>
    api.post<DunningLevel>(`${base(org)}/dunning-levels/`, data),
  deleteDunningLevel: (org: number, id: number) => api.del(`${base(org)}/dunning-levels/${id}/`),
  dunnings: (org: number) =>
    api.get<{ levels: DunningLevel[]; proposals: DunningProposal[] }>(`${base(org)}/dunnings/`),
  dun: (org: number, invoices: number[], send: boolean) =>
    api.post<{ created: number; sent: number; unsent: number[] }>(`${base(org)}/dunnings/`, {
      invoices,
      send,
    }),
  dunningPdfUrl: (org: number, ids: number[]) => `${base(org)}/dunnings/pdf/?ids=${ids.join(',')}`,

  received: (org: number) =>
    api.get<{ federation: string | null; invoices: Invoice[] }>(`${base(org)}/received/`),
  receivedPdfUrl: (org: number, id: number) => `${base(org)}/received/${id}/pdf/`,
}

export interface CollectiveLine {
  id: number
  number: string
  date: string
  subject: string
  department_name: string
  amount: string
  status: InvoiceStatus
  status_label: string
}

export interface Mandate {
  id: number
  reference: string
  /** CORE = Basislastschrift, B2B = Firmenlastschrift (nur Organisationen, J8b) */
  scheme: 'CORE' | 'B2B'
  scheme_label: string
  membership: number | null
  club: number | null
  household: number | null
  payer_name: string
  holder: string
  iban: string
  iban_masked: string
  bic: string
  signed_on: string
  source: 'paper' | 'online'
  source_label: string
  status: 'active' | 'revoked'
  status_label: string
  revoked_on: string | null
  last_used_on: string | null
  expired: boolean
  created_at: string
}

export interface DebitItem {
  id: number
  invoice: number
  invoice_number: string
  recipient_name: string
  recipient_email: string
  payer: string
  mandate_reference: string
  amount: string
  sequence: 'FRST' | 'RCUR'
  prenotified_at: string | null
  payment: number | null
}

export interface DebitRun {
  id: number
  collection_date: string
  account: number
  account_name: string
  status: 'created' | 'booked' | 'cancelled'
  status_label: string
  total: string
  created_at: string
  booked_at: string | null
  items: DebitItem[]
  /** Was die Datei ungültig macht (Mandat widerrufen, Rechnung bezahlt …) */
  problems?: string[]
  prenotified?: number
  booked?: number
  /** Direkt bei der Bank eingereicht: je Block der Datei die Auftragsnummer der Bank */
  bank_orders?: { block: string; order: string; count: number; sum: string; at: string }[]
  bank_submitted_at?: string | null
  bank_submitted_by_name?: string
  /** Datei heruntergeladen (vielleicht schon im Online-Banking hochgeladen) */
  downloaded_at?: string | null
  /** Einzugskonto mit Bankzugang verbunden; was gerade gegen das Einreichen spricht */
  bank?: { connected: boolean; obstacle: string }
}

export interface DebitProposals {
  creditor_id: string
  creditor_valid?: boolean
  /** aktive Mandate, die bald verfallen */
  expiring_soon?: number
  account: string | null
  account_has_iban: boolean
  earliest: string
  prenotification_days: number
  invoices: (InvoiceRow & {
    mandate: string
    holder: string
    iban_masked: string
    has_email?: boolean
  })[]
}

export const sepaApi = {
  mandates: (
    org: number,
    f: { suche?: string; status?: string; mitglied?: number; page?: number } = {},
  ) => {
    const q = new URLSearchParams()
    for (const [k, v] of Object.entries(f)) if (v) q.set(k, String(v))
    return api.get<Page<Mandate>>(`${base(org)}/mandates/?${q}`)
  },
  createMandate: (
    org: number,
    data: {
      membership?: number | null
      club?: number | null
      household?: number | null
      holder: string
      iban: string
      bic: string
      signed_on: string
      scheme?: 'CORE' | 'B2B'
    },
  ) => api.post<Mandate>(`${base(org)}/mandates/`, data),
  revokeMandate: (org: number, id: number) =>
    api.post<Mandate>(`${base(org)}/mandates/${id}/revoke/`),
  proposals: (org: number) => api.get<DebitProposals>(`${base(org)}/debits/proposals/`),
  runs: (org: number) => api.get<DebitRun[]>(`${base(org)}/debits/`),
  createRun: (org: number, invoices: number[], collection_date: string) =>
    api.post<DebitRun>(`${base(org)}/debits/`, { invoices, collection_date }),
  bookRun: (org: number, id: number) => api.post<DebitRun>(`${base(org)}/debits/${id}/book/`),
  cancelRun: (org: number, id: number) => api.post<DebitRun>(`${base(org)}/debits/${id}/cancel/`),
  /** Bei der Bank einreichen (FinTS); die PIN geht nur in dieser Anfrage an den Server */
  submitRun: (org: number, id: number, data: BankStepInput & { confirm_download?: boolean }) =>
    api.post<BankStep>(`${base(org)}/debits/${id}/bank/`, data),
  xmlUrl: (org: number, id: number) => `${base(org)}/debits/${id}/xml/`,
  prenotificationsUrl: (org: number, id: number, all = false) =>
    `${base(org)}/debits/${id}/prenotifications/${all ? '?alle=1' : ''}`,
}

export interface PortalMandate {
  available: boolean
  club_name: string
  creditor_id: string
  mandate: Mandate | null
  text: string
}

export const portalBillingApi = {
  mandate: (access: number) => api.get<PortalMandate>(`/api/portal/${access}/mandate/`),
  grantMandate: (
    access: number,
    data: { holder: string; iban: string; bic: string; consent: boolean },
  ) => api.post<PortalMandate>(`/api/portal/${access}/mandate/`, data),
  revokeMandate: (access: number) => api.del(`/api/portal/${access}/mandate/`),
  invoices: (access: number) =>
    api.get<{ invoices: InvoiceRow[]; collective: CollectiveLine[] }>(
      `/api/portal/${access}/invoices/`,
    ),
  pdfUrl: (access: number, id: number) => `/api/portal/${access}/invoices/${id}/pdf/`,
  cancellationPdfUrl: (access: number, id: number) =>
    `/api/portal/${access}/invoices/${id}/pdf/?storno=1`,
  deptInvoices: (dept: number) => api.get<Invoice[]>(`/api/depts/${dept}/invoices/`),
  deptPdfUrl: (dept: number, id: number) => `/api/depts/${dept}/invoices/${id}/pdf/`,
}
