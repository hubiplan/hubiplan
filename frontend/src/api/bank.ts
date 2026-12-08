// Kontoauszüge (CAMT.053): einlesen, Umsätze zuordnen und buchen.
import { api } from './client.ts'
import type { Page } from './members.ts'

export type { Page }

export interface BalanceCheck {
  bank: string
  book: string
  difference: string
  ok: boolean
}

export interface BankStatement {
  id: number
  account: number
  account_name: string
  file_name: string
  reference: string
  date_from: string | null
  date_to: string | null
  opening_balance: string | null
  closing_balance: string | null
  line_count: number
  duplicate_count: number
  open_count: number
  balance: BalanceCheck | null
  created_at: string
  /** leer = hochgeladene Datei, sonst der Bankweg des Abrufs (z. B. „fints“) */
  channel?: string
}

export type BankLineStatus = 'open' | 'done' | 'ignored'
export type Suggestion = '' | 'invoice' | 'debit_run' | 'booked' | 'return'

export interface BankLine {
  id: number
  statement: number
  account: number
  date: string
  amount: string
  credit: boolean
  name: string
  iban: string
  purpose: string
  return_code: string
  batch_count: number
  /** Einzelposten einer Sammelbuchung, wie sie im Auszug stehen */
  details: { amount: string; name: string; iban: string; purpose: string; end_to_end: string }[]
  status: BankLineStatus
  status_label: string
  suggestion: Suggestion
  suggestion_label: string
  /** Vorschlag beruht auf einer Referenz; sonst nur nach Betrag und Datum („bitte prüfen“) */
  suggestion_sure: boolean
  suggested: {
    invoice?: { id: number; number: string; recipient: string; outstanding: string }
    run?: { id: number; date: string; total: string }
    booking?: { id: number; number: string; text: string }
    membership?: { id: number; name: string }
  }
  booking: number | null
  booking_number: string | null
}

export type AssignInput =
  | { action: 'suggestion' | 'ignore' | 'reopen' }
  | { action: 'invoice'; invoice: number }
  | {
      action: 'booking'
      category: number
      membership?: number | null
      project?: number | null
      text?: string
    }

const base = (org: number) => `/api/orgs/${org}/finance`

export const bankApi = {
  statements: (org: number, page = 1) =>
    api.get<Page<BankStatement>>(
      `${base(org)}/bank-statements/?page_size=50${page > 1 ? `&page=${page}` : ''}`,
    ),
  upload: (org: number, file: File, account?: number | null) => {
    const form = new FormData()
    form.append('file', file)
    if (account) form.append('account', String(account))
    return api.post<{ lines: number; duplicates: number; statements: BankStatement[] }>(
      `${base(org)}/bank-statements/`,
      form,
    )
  },
  lines: (
    org: number,
    query: { auszug?: number; status?: BankLineStatus | ''; page?: number; size?: number },
  ) => {
    const p = new URLSearchParams({ page_size: String(query.size ?? 1000) })
    if (query.page && query.page > 1) p.set('page', String(query.page))
    if (query.auszug) p.set('auszug', String(query.auszug))
    if (query.status) p.set('status', query.status)
    return api.get<Page<BankLine>>(`${base(org)}/bank-lines/?${p.toString()}`)
  },
  assign: (org: number, id: number, data: AssignInput) =>
    api.post<BankLine>(`${base(org)}/bank-lines/${id}/assign/`, data),
  applySuggestions: (org: number, statement?: number) =>
    api.post<{ done: number; failed: string[] }>(
      `${base(org)}/bank-lines/apply-suggestions/`,
      statement ? { statement } : {},
    ),
}

// --- Bankanbindung: Umsätze direkt bei der Bank abrufen (finance/bank_fetch.py) ---

export interface BankAccess {
  id: number
  name: string
  way: string
  bank_code: string
  url: string
  /** nur die letzten zwei Zeichen des Anmeldenamens */
  login_hint: string
  tan_mechanism: string
  tan_mechanism_name: string
  tan_medium: string
  ready: boolean
  ibans: string[]
  accounts: { id: number; name: string; iban: string; fetched_until: string | null }[]
  last_success: string | null
  paused_until: string | null
  retry_needs_confirm: boolean
  /** Zahlungsaufträge reicht eine andere Person ein als die, die sie erstellt hat */
  four_eyes: boolean
  /** Erinnerung unter „Zu erledigen“ nach so vielen Tagen ohne Abruf; 0 = aus */
  remind_days: number
  /** letzte Freigabe (TAN) beim Einrichten oder Abrufen */
  tan_at: string | null
}

export interface BankAccessInput {
  name: string
  bank_code: string
  url: string
  login?: string
  customer_id?: string
  four_eyes?: boolean
  remind_days?: number
}

export interface BankAccessList {
  /** auf diesem Server eingerichtet (Produktregistrierung hinterlegt) */
  available: boolean
  /** für diesen Verein eingeschaltet */
  enabled: boolean
  accesses: BankAccess[]
}

/** Ergebnis der Empfängerüberprüfung für einen Posten einer Überweisung */
export interface PayeeCheckRow {
  ref: string
  name: string
  /** gekürzt, z. B. „DE02 … 2051“ */
  iban: string
  amount: string
  /** RCVC passt, RVMC passt fast, RVNM passt nicht, RVNA nicht prüfbar, leer unbekannt */
  status: '' | 'RCVC' | 'RVMC' | 'RVNM' | 'RVNA' | 'PDNG'
  /** Name, den die Bank beim Empfänger führt (bei „passt fast“) */
  bank_name: string
  reason: string
}

export interface PayeeCheck {
  block: string
  results: PayeeCheckRow[]
  counts: Record<string, number>
  all_match: boolean
  /** Hinweistext der Bank zur Ausführung trotz Abweichung */
  notice: string
}

/** Antwort auf einen Schritt bei der Bank */
export type BankStep =
  | {
      status: 'tan'
      task: number
      challenge: string
      decoupled: boolean
      image: string
      /** Überweisungen: erst das Ergebnis der Empfängerüberprüfung bestätigen, dann TAN */
      vop?: PayeeCheck | null
      expires_at: string
    }
  | {
      status: 'choose'
      need: 'mechanism' | 'medium'
      mechanisms: { id: string; name: string }[]
      media: string[]
      mechanism: string
    }
  | { status: 'done'; kind: 'setup'; linked: string[]; unlinked: string[] }
  | { status: 'done'; kind: 'fetch'; lines: number; duplicates: number; statements: number[] }
  | {
      status: 'done'
      kind: 'order'
      /** von der Bank angenommene Aufträge in diesem Vorgang */
      orders: { block: string; order: string; text: string }[]
      /** alle Blöcke sind jetzt eingereicht */
      complete: boolean
      accepted: number
      /** Überweisungen: die Auslagen sind gebucht */
      booked?: boolean
    }

/** Die PIN geht nur im Körper dieser einen Anfrage an den Server und wird nie gespeichert. */
export interface BankStepInput {
  pin: string
  tan?: string
  mechanism?: string
  medium?: string
  confirm_retry?: boolean
  /** Ergebnis der Empfängerüberprüfung gesehen und bestätigt */
  confirm_vop?: boolean
}

export const bankAccessApi = {
  list: (org: number) => api.get<BankAccessList>(`${base(org)}/bank-access/`),
  create: (org: number, data: BankAccessInput) =>
    api.post<BankAccess>(`${base(org)}/bank-access/`, data),
  update: (org: number, id: number, data: Partial<BankAccessInput>) =>
    api.patch<BankAccess>(`${base(org)}/bank-access/${id}/`, data),
  remove: (org: number, id: number) => api.del(`${base(org)}/bank-access/${id}/`),
  setup: (org: number, id: number, data: BankStepInput) =>
    api.post<BankStep>(`${base(org)}/bank-access/${id}/setup/`, data),
  fetch: (org: number, id: number, data: BankStepInput) =>
    api.post<BankStep>(`${base(org)}/bank-access/${id}/fetch/`, data),
  proceed: (org: number, task: number, data: BankStepInput) =>
    api.post<BankStep>(`${base(org)}/bank-tasks/${task}/continue/`, data),
  cancel: (org: number, task: number) =>
    api.post<unknown>(`${base(org)}/bank-tasks/${task}/cancel/`),
  /** FinTS-Adresse zur Bankleitzahl aus der Bankenliste des Betreibers (falls er eine hat) */
  lookup: (org: number, bankCode: string) =>
    api.post<BankLookup>(`${base(org)}/bank-access/lookup/`, { bank_code: bankCode }),
}

export type BankLookup = { found: false } | { found: true; name: string; url: string }

/** Plattformverwaltung: Bankenliste der DK für den Adressvorschlag (nie mit Inhalten) */
export interface PlatformBankList {
  available: boolean
  present: boolean
  loaded_at: string | null
  banks: number
  writable: boolean
  custom_path: boolean
}

export const platformBankListApi = {
  state: () => api.get<PlatformBankList>('/api/platform/fints-bankenliste/'),
  upload: (file: File) => {
    const form = new FormData()
    form.append('file', file)
    return api.post<PlatformBankList>('/api/platform/fints-bankenliste/', form)
  },
  remove: () => api.delWith<PlatformBankList>('/api/platform/fints-bankenliste/', {}),
}
