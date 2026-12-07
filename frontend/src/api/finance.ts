// Kasse: Konten, Kategorien, Buchungen, Belege, Jahresübersicht.
import { api } from './client.ts'
import type { Page } from './members.ts'

export type { Page }
import type { ClosingInput } from './typen.ts'
import { locale, t } from '../i18n/index.ts'

export type AccountKind = 'bank' | 'cash' | 'savings'
export type BookingKind = 'income' | 'expense' | 'transfer'
export type CategoryKind = 'income' | 'expense' | 'both'

export interface Account {
  id: number
  name: string
  /** DATEV-Finanzkonto (nur mit DATEV-Export) */
  datev_account?: string
  kind: AccountKind
  kind_label: string
  iban: string
  bic: string
  bank_name: string
  opening_balance: string
  opening_date: string
  is_active: boolean
  position: number
  /** Bestand heute */
  balance: string
  /** Bestand mit vorgemerkten Buchungen (Datum in der Zukunft), null wenn gleich */
  planned_balance: string | null
  booking_count: number
}

export interface CategoryUsage {
  deletable: boolean
  reasons: string[]
  is_archived: boolean
}

export interface Category {
  id: number
  name: string
  /** DATEV-Sachkonto (nur mit DATEV-Export) */
  datev_account?: string
  kind: CategoryKind
  kind_label: string
  tax_area: string
  tax_area_label: string
  /** Spenden: Einnahmen lassen sich als Zuwendung übernehmen */
  donations: boolean
  /** Künstlersozialabgabe: Ausgaben sind Honorare an selbständige Künstler */
  artist_fees?: boolean
  /** Umsatzsteuer-Vorgabe für neue Buchungen */
  vat_rate?: VatRate
  is_active: boolean
  booking_count: number
}

/** Umsatzsteuer einer Buchung: leer = nicht steuerbar */
export type VatRate = '' | 'exempt' | '7' | '19'
export type VatPeriod = 'month' | 'quarter' | 'year'

export interface Receipt {
  id: number
  name: string
  content_type: string
  size: number
  created_at: string
  // Ausgeblendet statt gelöscht (Aufbewahrungspflicht)
  hidden_at: string | null
  hidden_reason: string
  /** E-Rechnung (XRechnung, ZUGFeRD): ausgelesene Angaben, sonst leer */
  einvoice?: Partial<EInvoiceInfo>
}

export interface EInvoiceInfo {
  format: string
  credit_note: boolean
  number: string
  date: string | null
  due_date: string | null
  currency: string
  seller: string
  seller_vat_id: string
  buyer: string
  net: string | null
  tax: string | null
  gross: string | null
  payable: string
  iban: string
  buyer_reference: string
  lines: { text: string; quantity: string; unit: string; amount: string | null }[]
}

export interface EInvoiceSuggestion {
  kind: 'income' | 'expense'
  date: string | null
  amount: string
  counterparty: string
  reference: string
  text: string
}

/** Von der Belegerkennung vorgeschlagen (Foto oder PDF ohne E-Rechnung); leer = nicht erkannt */
export interface RecognizedReceipt {
  amount: string
  date: string
  seller: string
  number: string
  iban: string
  recognized: true
  source: 'pdf' | 'ocr' | ''
}

export interface Booking {
  id: number
  /** Fassung gegen gleichzeitiges Bearbeiten; geht bei jeder Änderung mit. */
  version?: number
  year: number
  number: number
  display_number: string
  date: string
  kind: BookingKind
  kind_label: string
  amount: string
  account: number
  account_name: string
  to_account: number | null
  to_account_name: string | null
  category: number | null
  category_name: string | null
  tax_area: string
  text: string
  reference: string
  counterparty: string
  /** Geschäftspartner (P2), freiwillig neben dem Freitext */
  partner?: number | null
  partner_name?: string | null
  membership: number | null
  member_name: string | null
  department: number | null
  department_name: string | null
  project: number | null
  project_name: string | null
  receipts: Receipt[]
  created_at: string
  // GoBD: festgeschrieben = nur noch Storno; löschbar nur am Tag der Erfassung
  fixed: boolean
  deletable: boolean
  cancels: { id: number; number: string } | null
  cancel_reason: string
  cancelled_by: { id: number; number: string; reason: string; date: string } | null
  /** Zahlungseingang zu einer Rechnung, falls die Buchung daraus stammt */
  invoice: { id: number; number: string } | null
  /** Splitbuchung: erster Teil (Belege, Kontoumsatz) und weitere Teile */
  /** Aufwandsvergütung an eine Person (Übungsleiterfreibetrag bzw. Ehrenamtspauschale) */
  allowance?: AllowanceKind | ''
  /** Honorar an selbständige Künstler (Künstlersozialabgabe) */
  artist_fee?: boolean
  /** Ausgabe für eine zweckgebundene Spende */
  earmark?: number | null
  earmark_name?: string | null
  /** Zuschuss: Einnahme = Auszahlung des Geldgebers, Ausgabe = Verwendung */
  grant?: number | null
  grant_name?: string | null
  /** Umsatzsteuer im Betrag und abziehbarer Anteil der Vorsteuer (%) */
  vat_rate?: VatRate
  input_tax_share?: number
  split?: {
    lead: { id: number; number: string }
    parts: { id: number; number: string; amount: string }[]
    is_lead: boolean
  } | null
}

export interface SplitPart {
  category: number
  amount: string
  project?: number | null
  text?: string
}

export interface Overview {
  year: number
  label: string
  start_date: string
  end_date: string
  years: { year: number; label: string }[]
  tax_areas_enabled: boolean
  accounts: {
    id: number
    name: string
    kind: AccountKind
    kind_label: string
    is_active: boolean
    start: string
    income: string
    expense: string
    transfer_in: string
    transfer_out: string
    end: string
  }[]
  categories: { id: number; name: string; tax_area: string; income: string; expense: string }[]
  tax_areas: { area: string; label: string; income: string; expense: string }[]
  totals: { income: string; expense: string; result: string; start: string; end: string }
  booking_count: number
}

export type TaxStatus = 'ok' | 'warn' | 'over'

export interface TaxArea {
  area: string
  label: string
  income: string
  expense: string
  result: string
}

export type AllowanceKind = 'trainer' | 'volunteer'

export type AssetMethod = 'none' | 'gwg' | 'pool' | 'linear'

/** Anlage im Anlagenverzeichnis, mit Werten des gewählten Geschäftsjahres */
export interface FixedAsset {
  /** Fassung gegen gleichzeitiges Bearbeiten */
  version?: number
  id: number
  name: string
  acquired_on: string
  cost: string
  net_cost: string | null
  tax_area: string
  tax_area_label: string
  method: AssetMethod
  method_label: string
  useful_life: number
  booking: number | null
  booking_number: string | null
  material_item: number | null
  material_name: string | null
  disposal: '' | 'sold' | 'scrapped' | 'given'
  disposal_label: string
  disposed_on: string | null
  note: string
  values: { depreciation: string; residual: string; book_start: string; book_end: string } | null
}

export interface AssetRegister {
  year: number
  label: string
  start_date: string
  end_date: string
  assets: FixedAsset[]
  totals: { depreciation: string; residual: string; book_end: string }
  suggest_from: string
}

/** Aufwandsvergütungen je Person und Kalenderjahr */
export interface AllowanceReport {
  year: number
  limits: Record<AllowanceKind, string>
  board_pay_allowed: boolean
  /** Untereinheiten, deren Zahlungen hier mitzählen */
  units: string[]
  /** Einheit, bei der diese Untereinheit mitzählt (leer, wenn hier zusammengerechnet wird) */
  counted_at: string
  people: {
    key: string
    name: string
    membership: number | null
    board: boolean
    board_warning: boolean
    kinds: {
      kind: AllowanceKind
      label: string
      total: string
      limit: string
      percent: number
      status: TaxStatus
    }[]
    bookings: {
      id: number
      display_number: string
      date: string
      amount: string
      allowance: AllowanceKind
      text: string
      /** Kassenbuch oder Verzicht als Aufwandsspende */
      source: 'booking' | 'waiver'
      /** Untereinheit, aus deren Kasse gezahlt wurde */
      unit: string
    }[]
  }[]
  warnings: { kind: string; text: string }[]
}

/** Steuerliche Auswertung eines Geschäftsjahres (Freigrenze, Bereiche, Kleinunternehmer) */
export interface TaxReport {
  year: number
  label: string
  start_date: string
  end_date: string
  /** Tag der Auswertung */
  today: string
  /** Veranlagungszeitraum (Kalenderjahr, in dem das Geschäftsjahr endet) */
  period: number
  enabled: boolean
  /** Einheit, bei der steuerlich zusammengerechnet wird */
  root: { id: number; name: string; is_self: boolean }
  units: {
    id: number
    name: string
    tax_areas_enabled: boolean
    business_income: string
    turnover: string
  }[]
  own_areas: TaxArea[]
  areas: TaxArea[]
  free_limit: { limit: string; income: string; status: TaxStatus; percent: number }
  business_result: string
  /** Korrektur durch Abschreibung (nur mit Anlagen, die abgeschrieben werden) */
  depreciation: {
    areas: {
      area: string
      label: string
      purchases: string
      depreciation: string
      residual: string
      adjustment: string
    }[]
    business_adjustment: string
  } | null
  business_result_after: string | null
  history: { year: number; label: string; income: string; result: string }[]
  small_business: {
    previous: string
    previous_limit: string
    current: string
    current_limit: string
    status: TaxStatus
  } | null
  warnings: { kind: string; text: string }[]
  declaration: {
    known: boolean
    text: string
    due?: boolean
    /** letztes vom Finanzamt geprüftes Jahr */
    checked_until?: number
    next_from?: number
    next_to?: number
  } | null
}

export interface FinanceSettings {
  tax_areas_enabled: boolean
  cash_counts_enabled?: boolean
  /** Abschluss aufheben nur zu zweit (Vier-Augen-Prinzip) */
  reopen_four_eyes?: boolean
  /** Diesen Schalter darf ändern, wer Rollen verwaltet */
  can_edit_four_eyes?: boolean
  /** Rücklagen nach § 62 AO (zuschaltbar) */
  reserves_enabled?: boolean
  /** Satzung erlaubt Vergütung des Vorstands (§ 27 Abs. 3 BGB) */
  board_pay_allowed?: boolean
  /** Umsatzsteuerpflichtig (kein Kleinunternehmer), Voranmeldungszeitraum, § 23a UStG */
  vat_registered?: boolean
  vat_period?: VatPeriod
  vat_flat_rate?: boolean
  /** Steuernummer wie im Bescheid und Land des Finanzamts (Datei für Mein ELSTER) */
  vat_tax_number?: string
  vat_state?: string
  vat_states?: { value: string; label: string }[]
  /** DATEV-Export für die Steuerberatung (zuschaltbar) */
  datev_enabled?: boolean
  datev_consultant?: string
  datev_client?: string
  datev_account_length?: number
  datev_chart?: string
  fiscal_start_month: number
  fiscal_start_day: number
  current_year: number
  current_label: string
  years: { year: number; label: string }[]
  tax_areas: { value: string; label: string }[]
  can_edit: boolean
  // Kasse festgeschrieben bis (von Hand) bzw. automatisch bis Ende des vorletzten Monats
  locked_until: string | null
  auto_locked_until: string
}

/** Umsatzsteuer-Voranmeldung als Vorlage (Kennzahlen) */
export interface VatReport {
  year: number
  period: VatPeriod
  index: number
  label: string
  start: string
  end: string
  periods: { index: number; label: string }[]
  registered: boolean
  flat_rate: boolean
  flat_rate_used: boolean
  flat_rate_allowed: boolean
  previous_taxable: string
  actual_input_tax: string
  flat_input_tax: string
  lines: {
    code: string
    label: string
    base: string | null
    base_euros: number | null
    tax: string | null
  }[]
  units: string[]
  counted_at: string
  warnings: { kind: string; text: string }[]
}

export interface BookingFilter {
  jahr?: string
  konto?: string
  kategorie?: string
  art?: string
  bereich?: string
  suche?: string
  partner?: string
  ohne_beleg?: boolean
  /** Nummer der Veranstaltung oder "-" für Buchungen ohne Veranstaltung */
  veranstaltung?: string
  von?: string
  bis?: string
  page?: number
  page_size?: number
}

export type ProjectStatus = 'planned' | 'running' | 'done'

export interface Project {
  /** Fassung gegen gleichzeitiges Bearbeiten */
  version?: number
  id: number
  name: string
  starts_on: string
  ends_on: string | null
  description: string
  status: ProjectStatus
  status_label: string
  department: number | null
  department_name: string | null
  series: number | null
  series_name: string | null
  income: string
  expense: string
  result: string
  booking_count: number
  event_count: number
  /** Planwerte (Haushaltsplan), null wenn nichts geplant ist */
  plan_income: string | null
  plan_expense: string | null
}

export interface ProjectSeries {
  id: number
  name: string
  project_count: number
}

export interface ProjectEvent {
  id: number
  title: string
  starts_at: string
  ends_at: string
  all_day: boolean
  is_series: boolean
  is_cancelled?: boolean
  linked?: boolean
}

export interface Sums {
  income: string
  expense: string
  result: string
}

export interface ProjectEvaluation {
  /** Fassung gegen gleichzeitiges Bearbeiten */
  version?: number
  id: number
  name: string
  starts_on: string
  ends_on: string | null
  status: ProjectStatus
  status_label: string
  description: string
  department_name: string | null
  series: number | null
  series_name: string | null
  tax_areas_enabled: boolean
  categories: ({ id: number | null; name: string; tax_area: string } & Sums)[]
  tax_areas: ({ area: string; label: string } & Sums)[]
  totals: Sums
  /** Planwerte der Veranstaltung, null wenn nichts geplant ist */
  plan: Sums | null
  plan_income: string | null
  plan_expense: string | null
  booking_count: number
  bookings: {
    id: number
    display_number: string
    date: string
    kind: BookingKind
    kind_label: string
    amount: string
    text: string
    reference: string
    category_name: string | null
    account_name: string
    receipt_count: number
  }[]
  events: ProjectEvent[]
  open_invoices: { count: number; outstanding: string }
}

export interface SeriesComparison {
  id: number
  name: string
  projects: ({
    id: number
    name: string
    starts_on: string
    status: ProjectStatus
    status_label: string
    booking_count: number
  } & Sums)[]
  categories: { id: number | null; name: string; values: Sums[] }[]
}

/** Aufbewahrungsfrist eines abgeschlossenen Geschäftsjahres (Belege 8, Bücher 10 Jahre) */
export interface Retention {
  documents_from: string
  records_from: string
  documents_purged_at: string | null
  records_purged_at: string | null
  purged_by: string
  documents_due: boolean
  records_due: boolean
  /** Löschsperre (Grund); leer = keine Sperre */
  hold: string
  hold_by: string
  hold_at: string | null
}

export interface Closings {
  years: {
    year: number
    label: string
    end_date: string
    running: boolean
    closed: boolean
    closed_at: string | null
    closed_by: string | null
    /** Zahlen für die Prüfliste (nur offene Jahre) */
    checks?: ClosingInput | null
    /** Frühere, aufgehobene Abschlüsse (neueste zuerst) */
    reopened?: {
      closed_at: string
      closed_by: string
      reopened_at: string
      reopened_by: string
      reason: string
    }[]
    /** Unterschiede des jetzigen Abschlusses zum zuletzt aufgehobenen */
    changes?: string[]
    /** Ende der Aufbewahrungsfrist (nur abgeschlossene Jahre) */
    retention?: Retention | null
    /** Offener Antrag auf Aufheben (Vier-Augen-Prinzip) */
    reopen_request?: { by: string; at: string; reason: string; mine: boolean } | null
  }[]
  can_close: boolean
  can_reopen: boolean
  /** Abschluss aufheben nur zu zweit: Kasse beantragt, Vorstand bestätigt */
  reopen_four_eyes?: boolean
  can_request_reopen?: boolean
  can_confirm_reopen?: boolean
}

export type AuditResult = '' | 'ok' | 'issue' | 'na'
export type AuditRecommendation = '' | 'discharge' | 'notes' | 'refuse'

export interface CashAuditSummary {
  id: number
  year: number
  label: string
  status: 'open' | 'done'
  status_label: string
  auditors: string
  due_on: string | null
  recommendation: AuditRecommendation
  recommendation_label: string
  open_points: number
  closed_at: string | null
}

export interface CashAuditSample {
  id: number
  booking: number
  number: string
  date: string
  kind: string
  kind_label: string
  amount: string
  text: string
  counterparty: string
  category: string
  account: string
  receipts: { id: number; name: string }[]
  result: '' | 'ok' | 'issue'
  note: string
  checked_by: string
  checked_at: string | null
}

export interface CashAuditAccount {
  id: number
  account: number
  name: string
  kind: string
  book_balance: string
  statement_balance: string | null
  difference: string | null
  note: string
  checked_by: string
  checked_at: string | null
}

export interface CashAudit extends CashAuditSummary {
  sample_size: number
  findings: string
  meeting: number | null
  meeting_title: string | null
  checks: { key: string; label: string; result: AuditResult; note: string }[]
  samples: CashAuditSample[]
  accounts: CashAuditAccount[]
  facts: {
    bookings: number
    without_receipt: number
    gaps: string[]
    gap_count: number
    closed: boolean
    cash_counts: number
  }
  access: { name: string; until: string | null }[]
  can_audit: boolean
  can_manage: boolean
}

/** Honorare an selbständige Künstler je Kalenderjahr (Künstlersozialabgabe) */
export interface ArtistFeeReport {
  year: number
  rate: string
  threshold: string
  total: string
  levy: string
  over_threshold: boolean
  due: string
  recipients: { name: string; total: string; count: number }[]
  bookings: {
    id: number
    display_number: string
    date: string
    amount: string
    text: string
    name: string
    category: string
  }[]
}

/** Vermögensübersicht zum Ende eines Geschäftsjahres */
/** Mittelverwendungsrechnung: ein Geschäftsjahr */
export interface UseOfFundsYear {
  year: number
  label: string
  carry_in: string
  inflow: string
  used: string
  reserve_add: string
  reserve_release: string
  uncovered: string
  carry_out: string
}

export interface UseOfFunds {
  year: number
  label: string
  current: UseOfFundsYear
  years: UseOfFundsYear[]
  by_origin: {
    year: number
    label: string
    amount: string
    deadline: string
    overdue: boolean
    due_now: boolean
  }[]
  overdue: string
  due_now: string
}

export interface NetAssets {
  year: number
  label: string
  start_date: string
  end_date: string
  accounts: { id: number; name: string; kind: string; balance: string }[]
  cash: string
  receivables: { total: string; count: number }
  fixed_assets: { total: string; count: number } | null
  liabilities: {
    total: string
    count: number
    items: {
      seller: string
      number: string
      date: string
      due_date: string | null
      amount: string
    }[]
  }
  assets_total: string
  net: string
  reserves: { total: string; items: { name: string; balance: string }[] } | null
  free: string
}

/** Bilanz und GuV aus der Kasse (finance/balance_sheet.py) */
export type YearEndKind = 'provision' | 'prepaid' | 'deferred'

export interface YearEndItem {
  id: number
  year: number
  kind: YearEndKind
  kind_label?: string
  text: string
  amount: string
  tax_area: string
}

export interface StatementLine {
  id: number
  name: string
  account: string
  tax_area: string
  area_label: string
  amount: string
}

export interface BalanceSheet {
  year: number
  label: string
  start_date: string
  end_date: string
  tax_areas_enabled: boolean
  aktiva: {
    fixed_assets: string
    receivables: string
    receivables_count: number
    accounts: { id: number; name: string; kind: string; balance: string }[]
    cash: string
    prepaid: string
    total: string
  }
  passiva: {
    equity: string
    club_capital: string
    reserves: string
    reserve_items: { name: string; balance: string }[]
    result: string
    provisions: string
    liabilities: string
    liabilities_count: number
    deferred: string
    total: string
  }
  previous: { equity: string; aktiva: string }
  income_statement: {
    income: StatementLine[]
    expense: StatementLine[]
    income_total: string
    expense_total: string
    cash_result: string
    corrections: { key: string; label: string; amount: string }[]
    result: string
  }
  new_openings: string
  items: YearEndItem[]
  item_kinds: { value: YearEndKind; label: string }[]
  tax_areas: { value: string; label: string }[]
  closed: boolean
  warnings: { kind: string; text: string }[]
}

/** Kontenrahmen SKR 42/49 mit Vorschlägen je Konto und Kategorie (finance/kontenrahmen.py) */
export type ChartName = 'SKR42' | 'SKR49'

export interface ChartRow {
  type: 'account' | 'category'
  id: number
  name: string
  detail: string
  active: boolean
  current: string
  suggestion: string
}

export interface ChartSuggestions {
  chart: ChartName | ''
  current: ChartName | ''
  charts: { value: ChartName; label: string }[]
  account_length: number
  rows: ChartRow[]
}

/** Haushaltsplan: Plan und Ist je Kategorie (und Untereinheit) eines Geschäftsjahres */
export type BudgetKind = 'income' | 'expense'

export interface BudgetLine {
  id: number
  kind: BudgetKind
  category: number
  category_name: string
  category_active: boolean
  department: number | null
  department_name: string | null
  amount: string
  note: string
  /** null bei einem künftigen Jahr */
  actual: string | null
  forecast: string | null
  previous_plan: string | null
  previous_actual: string
}

export interface BudgetTotals {
  plan: string
  actual: string | null
  forecast: string | null
  previous_plan: string
  previous_actual: string
}

export interface BudgetReport {
  year: number
  label: string
  start_date: string
  end_date: string
  phase: 'past' | 'current' | 'future'
  elapsed_percent: number | null
  years: { year: number; label: string }[]
  previous_label: string
  previous_has_budget: boolean
  budget: {
    id: number
    status: 'draft' | 'adopted'
    status_label: string
    adopted_on: string | null
    adopted_by: string
    note: string
    version: number
    updated_at: string
  } | null
  lines: BudgetLine[]
  unplanned: {
    kind: BudgetKind
    category: number
    category_name: string
    department: number | null
    department_name: string | null
    actual: string
  }[]
  totals: { income: BudgetTotals; expense: BudgetTotals; result: BudgetTotals }
}

export interface BudgetLineInput {
  kind: BudgetKind
  category: number
  department: number | null
  amount: string
  note: string
}

const base = (org: number) => `/api/orgs/${org}/finance`

export const financeApi = {
  settings: (org: number) => api.get<FinanceSettings>(`${base(org)}/settings/`),
  lockUntil: (org: number, date: string) =>
    api.patch<FinanceSettings>(`${base(org)}/settings/`, { locked_until: date }),
  updateSettings: (org: number, data: Partial<FinanceSettings>) =>
    api.patch<FinanceSettings>(`${base(org)}/settings/`, data),
  /** DATEV-Buchungsstapel (EXTF) eines Geschäftsjahres */
  datevUrl: (org: number, year: number) => `${base(org)}/datev/?jahr=${year}`,
  vatElsterUrl: (org: number, year: number, period: VatPeriod, index: number) =>
    `${base(org)}/vat/elster/?jahr=${year}&art=${period}&zeitraum=${index}`,
  closings: (org: number) => api.get<Closings>(`${base(org)}/closings/`),
  closeYear: (org: number, year: number) => api.post<Closings>(`${base(org)}/closings/`, { year }),
  purgeYear: (org: number, year: number) =>
    api.post<{ done: string; counts: Record<string, number> }>(
      `${base(org)}/closings/aufbewahrung/`,
      { year },
    ),
  /** Löschsperre setzen (Grund) oder aufheben (leerer Text) */
  setRetentionHold: (org: number, year: number, hold: string) =>
    api.post<{ hold: string }>(`${base(org)}/closings/aufbewahrung/`, { year, hold }),
  /** Aufheben; mit Vier-Augen-Prinzip stellt das den Antrag */
  reopenYear: (org: number, year: number, reason: string) =>
    api.delWith<Closings>(`${base(org)}/closings/?jahr=${year}`, { reason }),
  confirmReopen: (org: number, year: number) =>
    api.delWith<Closings>(`${base(org)}/closings/?jahr=${year}`, { confirm: true }),
  withdrawReopen: (org: number, year: number) =>
    api.delWith<Closings>(`${base(org)}/closings/?jahr=${year}`, { withdraw: true }),
  reportUrl: (org: number, year: number) => `${base(org)}/report/?jahr=${year}`,
  /** ZIP für eine Prüfung (Finanzamt, Kassenprüfer): alle Finanzdaten mit Belegen und index.xml */
  exportUrl: (org: number, year: number) => `${base(org)}/export/?jahr=${year}`,
  overview: (org: number, year: number) => api.get<Overview>(`${base(org)}/overview/?jahr=${year}`),
  netAssets: (org: number, year: number) =>
    api.get<NetAssets>(`${base(org)}/net-assets/?jahr=${year}`),
  balanceSheet: (org: number, year: number) =>
    api.get<BalanceSheet>(`${base(org)}/balance-sheet/?jahr=${year}`),
  createYearEndItem: (org: number, data: Omit<YearEndItem, 'id' | 'kind_label'>) =>
    api.post<YearEndItem>(`${base(org)}/year-end-items/`, data),
  deleteYearEndItem: (org: number, id: number) => api.del(`${base(org)}/year-end-items/${id}/`),
  chart: (org: number, chart?: ChartName) =>
    api.get<ChartSuggestions>(`${base(org)}/chart/${chart ? `?skr=${chart}` : ''}`),
  applyChart: (
    org: number,
    chart: ChartName,
    items: { type: ChartRow['type']; id: number; datev_account: string }[],
  ) => api.post<ChartSuggestions>(`${base(org)}/chart/`, { chart, items }),
  vat: (org: number, year: number, period: VatPeriod, index: number) =>
    api.get<VatReport>(`${base(org)}/vat/?jahr=${year}&art=${period}&zeitraum=${index}`),
  budget: (org: number, year: number | null) =>
    api.get<BudgetReport>(`${base(org)}/budget/${year === null ? '' : `?jahr=${year}`}`),
  saveBudget: (
    org: number,
    year: number,
    data: { lines: BudgetLineInput[]; note?: string; version?: number },
  ) => api.put<BudgetReport>(`${base(org)}/budget/?jahr=${year}`, data),
  deleteBudget: (org: number, year: number, version?: number) =>
    api.delWith<BudgetReport>(`${base(org)}/budget/?jahr=${year}`, { version }),
  budgetStatus: (
    org: number,
    year: number,
    data: {
      status: 'draft' | 'adopted'
      adopted_on?: string
      adopted_by?: string
      version?: number
    },
  ) => api.post<BudgetReport>(`${base(org)}/budget/status/?jahr=${year}`, data),
  copyBudget: (org: number, year: number, source: 'plan' | 'actual', version?: number) =>
    api.post<BudgetReport>(`${base(org)}/budget/copy/?jahr=${year}`, { source, version }),
  budgetFileUrl: (org: number, year: number, als: 'pdf' | 'xlsx') =>
    `${base(org)}/budget/?jahr=${year}&als=${als}`,
  useOfFunds: (org: number, year: number) =>
    api.get<UseOfFunds>(`${base(org)}/use-of-funds/?jahr=${year}`),
  artistFees: (org: number, year: number) =>
    api.get<ArtistFeeReport>(`${base(org)}/artist-fees/?jahr=${year}`),
  artistFeesXlsxUrl: (org: number, year: number) =>
    `${base(org)}/artist-fees/?jahr=${year}&als=xlsx`,
  allowances: (org: number, year: number) =>
    api.get<AllowanceReport>(`${base(org)}/allowances/?jahr=${year}`),
  allowanceDeclarationUrl: (org: number, year: number, person: string) =>
    `${base(org)}/allowances/?jahr=${year}&als=pdf&person=${encodeURIComponent(person)}`,
  taxReport: (org: number, year: number) => api.get<TaxReport>(`${base(org)}/tax/?jahr=${year}`),
  taxReportUrl: (org: number, year: number, fmt: 'pdf' | 'xlsx') =>
    `${base(org)}/tax/?jahr=${year}&als=${fmt}`,

  accounts: (org: number) => api.get<Account[]>(`${base(org)}/accounts/`),
  createAccount: (org: number, data: Partial<Account>) =>
    api.post<Account>(`${base(org)}/accounts/`, data),
  updateAccount: (org: number, id: number, data: Partial<Account>) =>
    api.patch<Account>(`${base(org)}/accounts/${id}/`, data),
  deleteAccount: (org: number, id: number) => api.del(`${base(org)}/accounts/${id}/`),

  categories: (org: number) => api.get<Category[]>(`${base(org)}/categories/`),
  categoryTemplates: (org: number) =>
    api.get<CategoryTemplate[]>(`${base(org)}/categories/templates/`),
  applyCategoryTemplate: (org: number, template: string) =>
    api.post<{ created: string[] }>(`${base(org)}/categories/templates/`, { template }),
  createCategory: (org: number, data: Partial<Category>) =>
    api.post<Category>(`${base(org)}/categories/`, data),
  updateCategory: (org: number, id: number, data: Partial<Category>) =>
    api.patch<Category>(`${base(org)}/categories/${id}/`, data),
  deleteCategory: (org: number, id: number) => api.del(`${base(org)}/categories/${id}/`),
  categoryUsage: (org: number, id: number) =>
    api.get<CategoryUsage>(`${base(org)}/categories/${id}/usage/`),
  archiveCategory: (org: number, id: number) =>
    api.post<Category>(`${base(org)}/categories/${id}/archive/`),
  restoreCategory: (org: number, id: number) =>
    api.post<Category>(`${base(org)}/categories/${id}/restore/`),

  bookings: (org: number, f: BookingFilter) => {
    const q = new URLSearchParams()
    for (const [k, v] of Object.entries(f)) {
      if (v === undefined || v === '' || v === false) continue
      q.set(k, v === true ? '1' : String(v))
    }
    return api.get<Page<Booking>>(`${base(org)}/bookings/?${q}`)
  },
  counterparties: (org: number, kind?: string) =>
    api.get<{ name: string; count: number; partner?: number; category?: number | null }[]>(
      `${base(org)}/bookings/counterparties/${kind ? `?art=${kind}` : ''}`,
    ),
  booking: (org: number, id: number) => api.get<Booking>(`${base(org)}/bookings/${id}/`),
  createBooking: (org: number, data: Record<string, unknown>) =>
    api.post<Booking>(`${base(org)}/bookings/`, data),
  updateBooking: (org: number, id: number, data: Record<string, unknown>) =>
    api.patch<Booking>(`${base(org)}/bookings/${id}/`, data),
  /** `version`: geladene Fassung; der Server lehnt ab, wenn inzwischen geändert wurde. */
  deleteBooking: (org: number, id: number, version?: number) =>
    api.delWith<unknown>(`${base(org)}/bookings/${id}/`, { version }),
  assets: (org: number, year: number) =>
    api.get<AssetRegister>(`${base(org)}/assets/?jahr=${year}`),
  assetsXlsxUrl: (org: number, year: number) => `${base(org)}/assets/?jahr=${year}&als=xlsx`,
  assetMaterials: (org: number) =>
    api.get<{ id: number; name: string }[]>(`${base(org)}/assets/materials/`),
  createAsset: (org: number, data: Record<string, unknown>) =>
    api.post<FixedAsset>(`${base(org)}/assets/`, data),
  updateAsset: (org: number, id: number, data: Record<string, unknown>) =>
    api.patch<FixedAsset>(`${base(org)}/assets/${id}/`, data),
  deleteAsset: (org: number, id: number) => api.del(`${base(org)}/assets/${id}/`),
  audits: (org: number) => api.get<CashAuditSummary[]>(`${base(org)}/audits/`),
  audit: (org: number, id: number) => api.get<CashAudit>(`${base(org)}/audits/${id}/`),
  createAudit: (org: number, data: Record<string, unknown>) =>
    api.post<CashAudit>(`${base(org)}/audits/`, data),
  updateAudit: (org: number, id: number, data: Record<string, unknown>) =>
    api.patch<CashAudit>(`${base(org)}/audits/${id}/`, data),
  deleteAudit: (org: number, id: number) => api.del(`${base(org)}/audits/${id}/`),
  auditCheck: (org: number, id: number, data: Record<string, unknown>) =>
    api.post<CashAudit>(`${base(org)}/audits/${id}/check/`, data),
  auditDraw: (org: number, id: number, count: number) =>
    api.post<CashAudit>(`${base(org)}/audits/${id}/draw/`, { count }),
  closeAudit: (org: number, id: number) =>
    api.post<CashAudit>(`${base(org)}/audits/${id}/close/`, {}),
  reopenAudit: (org: number, id: number, reason: string) =>
    api.post<CashAudit>(`${base(org)}/audits/${id}/reopen/`, { reason }),
  auditPdfUrl: (org: number, id: number) => `${base(org)}/audits/${id}/pdf/`,
  auditMeetings: (org: number) =>
    api.get<{ id: number; title: string; date: string }[]>(`${base(org)}/audits/meetings/`),
  splitBooking: (org: number, id: number, parts: SplitPart[], version?: number) =>
    api.post<Booking[]>(`${base(org)}/bookings/${id}/split/`, { parts, version }),
  stornoBooking: (org: number, id: number, reason: string, version?: number) =>
    api.post<Booking>(`${base(org)}/bookings/${id}/storno/`, { reason, version }),
  renumber: (org: number, year: number) =>
    api.post<{ changed: number }>(`${base(org)}/bookings/renumber/`, { year }),

  projects: (org: number, f: { status?: string; reihe?: string } = {}) => {
    const q = new URLSearchParams()
    if (f.status) q.set('status', f.status)
    if (f.reihe) q.set('reihe', f.reihe)
    return api.get<Project[]>(`${base(org)}/projects/?${q}`)
  },
  createProject: (org: number, data: Record<string, unknown>) =>
    api.post<Project>(`${base(org)}/projects/`, data),
  updateProject: (org: number, id: number, data: Record<string, unknown>) =>
    api.patch<Project>(`${base(org)}/projects/${id}/`, data),
  deleteProject: (org: number, id: number) => api.del(`${base(org)}/projects/${id}/`),
  projectEvaluation: (org: number, id: number) =>
    api.get<ProjectEvaluation>(`${base(org)}/projects/${id}/evaluation/`),
  projectReportUrl: (org: number, id: number, als: 'pdf' | 'xlsx') =>
    `${base(org)}/projects/${id}/report/?als=${als}`,
  assignBookings: (org: number, id: number, bookings: number[]) =>
    api.post<{ changed: number }>(`${base(org)}/projects/${id}/assign/`, { bookings }),
  unassignBookings: (org: number, id: number, bookings: number[]) =>
    api.post<{ changed: number }>(`${base(org)}/projects/${id}/unassign/`, { bookings }),
  eventCandidates: (org: number, id: number, suche = '') =>
    api.get<ProjectEvent[]>(
      `${base(org)}/projects/${id}/event-candidates/${suche ? `?suche=${encodeURIComponent(suche)}` : ''}`,
    ),
  linkEvents: (org: number, id: number, data: { events?: number[]; unlink?: number[] }) =>
    api.post<ProjectEvaluation>(`${base(org)}/projects/${id}/link-events/`, data),

  series: (org: number) => api.get<ProjectSeries[]>(`${base(org)}/series/`),
  createSeries: (org: number, name: string) =>
    api.post<ProjectSeries>(`${base(org)}/series/`, { name }),
  updateSeries: (org: number, id: number, name: string) =>
    api.patch<ProjectSeries>(`${base(org)}/series/${id}/`, { name }),
  deleteSeries: (org: number, id: number) => api.del(`${base(org)}/series/${id}/`),
  seriesComparison: (org: number, id: number) =>
    api.get<SeriesComparison>(`${base(org)}/series/${id}/comparison/`),
  seriesReportUrl: (org: number, id: number, als: 'pdf' | 'xlsx') =>
    `${base(org)}/series/${id}/report/?als=${als}`,

  uploadReceipt: (org: number, booking: number, file: File) => {
    const form = new FormData()
    form.append('file', file)
    return api.post<Receipt>(`${base(org)}/bookings/${booking}/receipts/`, form)
  },
  receiptUrl: (org: number, id: number) => `${base(org)}/receipts/${id}/`,
  /** Lesbare Ansicht (PDF) einer E-Rechnung im XML-Format */
  receiptViewUrl: (org: number, id: number) => `${base(org)}/receipts/${id}/?ansicht=1`,
  /** Beleg lesen (nichts wird gespeichert): E-Rechnung auslesen oder Foto/PDF lokal erkennen */
  readEinvoice: (org: number, file: File) => {
    const form = new FormData()
    form.append('file', file)
    return api.post<{
      einvoice: EInvoiceInfo | null
      recognized: RecognizedReceipt | null
      suggestion: EInvoiceSuggestion
    }>(`${base(org)}/einvoice/`, form)
  },
  // Ohne Grund: löschen (nur kurz nach dem Hochladen), mit Grund: ausblenden
  deleteReceipt: (org: number, id: number, reason?: string) =>
    reason === undefined
      ? api.del(`${base(org)}/receipts/${id}/`)
      : api.delWith<Receipt>(`${base(org)}/receipts/${id}/`, { reason }),

  // Quittungen mit Unterschrift
  cashReceipts: (org: number, status?: CashReceiptStatus) =>
    api.get<Page<CashReceipt>>(`${base(org)}/cash-receipts/${status ? `?status=${status}` : ''}`),
  cashReceipt: (org: number, id: number) =>
    api.get<CashReceipt>(`${base(org)}/cash-receipts/${id}/`),
  createCashReceipt: (org: number, data: CashReceiptInput) =>
    api.post<CashReceipt>(`${base(org)}/cash-receipts/`, data),
  cashReceiptFromInvoice: (
    org: number,
    invoice: number,
    data: { account: number; amount?: string },
  ) => api.post<CashReceipt>(`${base(org)}/cash-receipts/from-invoice/${invoice}/`, data),
  updateCashReceipt: (org: number, id: number, data: Partial<CashReceiptInput>) =>
    api.patch<CashReceipt>(`${base(org)}/cash-receipts/${id}/`, data),
  deleteCashReceipt: (org: number, id: number) => api.del(`${base(org)}/cash-receipts/${id}/`),
  signCashReceipt: (
    org: number,
    id: number,
    role: SignatureRole,
    data: SignatureInput | { use_stored: true } | { declined: string },
  ) => api.put<CashReceipt>(`${base(org)}/cash-receipts/${id}/signatures/${role}/`, data),
  finalizeCashReceipt: (org: number, id: number, key: string, send: boolean) =>
    api.post<CashReceipt>(
      `${base(org)}/cash-receipts/${id}/finalize/`,
      { confirmed: true, send },
      key,
    ),
  cancelCashReceipt: (org: number, id: number, reason: string) =>
    api.post<CashReceipt>(`${base(org)}/cash-receipts/${id}/cancel/`, { reason }),
  sendCashReceipt: (org: number, id: number, email?: string) =>
    api.post<CashReceipt>(`${base(org)}/cash-receipts/${id}/send/`, email ? { email } : {}),
  cashReceiptPdfUrl: (org: number, id: number) => `${base(org)}/cash-receipts/${id}/pdf/`,
}

// --- Quittungen mit Unterschrift (konzepte/digitale-quittung.md) ---

export type CashReceiptStatus = 'draft' | 'final' | 'cancelled'
export type SignatureRole = 'treasurer' | 'counterparty'

/** Gespeicherte Form einer Unterschrift: Breite 1000, Linienzüge als x,y,x,y,… */
export interface StoredShape {
  w: number
  h: number
  s: number[][]
}

/** So schickt das Zeichenfeld eine Unterschrift (nur Form, keine Zeit- oder Druckwerte). */
export interface SignatureInput {
  width: number
  height: number
  strokes: [number, number][][]
  signed_at?: string
}

export interface CashReceiptInput {
  direction: 'in' | 'out'
  counterparty_name: string
  counterparty_address: string
  membership: number | null
  email: string
  amount: string
  purpose: string
  vat_rate: string | null
  account: number | null
  category: number | null
  project: number | null
}

export interface CashReceipt extends CashReceiptInput {
  id: number
  /** Fassung gegen gleichzeitiges Bearbeiten */
  version?: number
  direction_label: string
  status: CashReceiptStatus
  status_label: string
  account_name: string
  category_name: string
  invoice: number | null
  invoice_number: string | null
  treasurer_signature: StoredShape | null
  treasurer_name: string
  treasurer_signed_at: string | null
  counterparty_signature: StoredShape | null
  counterparty_signed_at: string | null
  no_signature_reason: string
  confirmation_text: string
  missing: string[]
  has_stored_signature: boolean
  number: string
  receipt_date: string | null
  booking: number | null
  booking_number: string | null
  finalized_at: string | null
  pdf_sha256: string
  cancel_reason: string
  cancelled_at: string | null
  cancel_number: string | null
  /** Prüfsumme des Stornobelegs (leer ohne Storno) */
  cancel_sha256: string
  sent_at: string | null
  source: string
  created_at: string
  updated_at: string
}

export const signatureApi = {
  get: () =>
    api.get<{ signature: StoredShape | null; updated_at: string | null }>('/api/me/signature/'),
  save: (data: SignatureInput) =>
    api.put<{ signature: StoredShape | null; updated_at: string | null }>(
      '/api/me/signature/',
      data,
    ),
  remove: () => api.del('/api/me/signature/'),
}

const EUR = new Intl.NumberFormat(locale(), { style: 'currency', currency: 'EUR' })

export function euro(value: string | number | null | undefined): string {
  const n = typeof value === 'number' ? value : Number(value ?? 0)
  return EUR.format(Number.isFinite(n) ? n : 0)
}

/** "12,50" oder "1.234,56" in "12.50" bzw. "1234.56" umwandeln. */
export function parseAmount(input: string): string {
  const t = input.trim().replace(/\s|€/g, '')
  if (!t) return ''
  const normalized = t.includes(',') ? t.replace(/\./g, '').replace(',', '.') : t
  return normalized
}

export interface CashCount {
  id: number
  kind: 'count' | 'event'
  kind_label: string
  account: number
  account_name: string
  date: string
  title: string
  project: number | null
  denominations: Record<string, number>
  counted: string
  expected: string
  difference: string
  opening: string
  expenses: string
  withdrawals: string
  takings: string
  lines: { category: number; name: string; amount: string }[]
  note: string
  counted_by: string
  witness: string
  bookings: { id: number; number: string }[]
  pdf_sha256: string
  created_at: string
}

export interface CashCountInput {
  kind: 'count' | 'event'
  account: number
  date: string
  title?: string
  project?: number | null
  denominations: Record<string, number>
  opening?: string
  expenses?: string
  withdrawals?: string
  lines?: { category: number; amount: string }[]
  note?: string
  category?: number | null
  counted_by: string
  witness?: string
}

/** Stückelung in Cent: Scheine und Münzen */
export const DENOMINATIONS = [
  50000, 20000, 10000, 5000, 2000, 1000, 500, 200, 100, 50, 20, 10, 5, 2, 1,
]

export const cashCountApi = {
  list: (org: number) =>
    api.get<{ results: CashCount[]; count: number }>(`${base(org)}/cash-counts/?page=1`),
  create: (org: number, data: CashCountInput) =>
    api.post<CashCount>(`${base(org)}/cash-counts/`, data),
  pdfUrl: (org: number, id: number) => `${base(org)}/cash-counts/${id}/pdf/`,
}

/** Rücklage nach § 62 AO (bindet Mittel für einen Zweck, bewegt kein Geld) */
export type ReserveKind = 'purpose' | 'replacement' | 'free' | 'other'

export const RESERVE_KINDS: { value: ReserveKind; label: string }[] = [
  {
    value: 'purpose',
    get label() {
      return t('Projektrücklage (§ 62 Abs. 1 Nr. 1 AO)')
    },
  },
  {
    value: 'replacement',
    get label() {
      return t('Wiederbeschaffungsrücklage (§ 62 Abs. 1 Nr. 2 AO)')
    },
  },
  {
    value: 'free',
    get label() {
      return t('freie Rücklage (§ 62 Abs. 1 Nr. 3 AO)')
    },
  },
  {
    value: 'other',
    get label() {
      return t('sonstige Rücklage')
    },
  },
]

export interface ReserveMovement {
  id: number
  direction: 'add' | 'release'
  direction_label: string
  date: string
  year: number
  year_label: string
  amount: string
  note: string
  created_by_name: string
  created_at: string
  /** Geschäftsjahr noch offen: lässt sich löschen */
  open: boolean
}

export interface Reserve {
  id: number
  name: string
  kind: ReserveKind
  kind_label: string
  purpose: string
  is_active: boolean
  balance: string
  movements: ReserveMovement[]
}

/** Vorlage für Kategorien eines Schützen-, Sport- oder Musikvereins */
export interface CategoryTemplate {
  key: string
  label: string
  categories: {
    name: string
    kind: string
    kind_label: string
    tax_area: string
    tax_area_label: string
    donations: boolean
    artist_fees: boolean
    exists: boolean
  }[]
}

export interface ReserveOverview {
  reserves: Reserve[]
  total: string
  funds: string
  free: string
}

/** Höchstbetrag der freien Rücklage und Vorschlag Wiederbeschaffung (§ 62 AO) */
export interface ReserveLimits {
  year: number
  label: string
  free: {
    assets_surplus: string
    ideal_income: string
    purpose_surplus: string
    business_surplus: string
    other_funds: string
    limit: string
    income: string
    carry: string
    available: string
    added: string
    over: string
  }
  replacement: { depreciation: string; added: string } | null
  use_of_funds: boolean
  use_of_funds_from: string
}

export const reserveApi = {
  list: (org: number) => api.get<ReserveOverview>(`${base(org)}/reserves/`),
  limits: (org: number, year: number) =>
    api.get<ReserveLimits>(`${base(org)}/reserves/limits/?jahr=${year}`),
  create: (org: number, data: Pick<Reserve, 'name' | 'kind' | 'purpose'>) =>
    api.post<Reserve>(`${base(org)}/reserves/`, data),
  update: (
    org: number,
    id: number,
    data: Partial<Pick<Reserve, 'name' | 'purpose' | 'is_active'>>,
  ) => api.patch<Reserve>(`${base(org)}/reserves/${id}/`, data),
  remove: (org: number, id: number) => api.del(`${base(org)}/reserves/${id}/`),
  move: (
    org: number,
    id: number,
    data: { direction: 'add' | 'release'; date: string; amount: string; note: string },
  ) => api.post<ReserveMovement>(`${base(org)}/reserves/${id}/movements/`, data),
  removeMove: (org: number, id: number, move: number) =>
    api.del(`${base(org)}/reserves/${id}/movements/${move}/`),
}
