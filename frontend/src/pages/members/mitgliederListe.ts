// Mitgliederliste ohne Oberfläche: gespeicherte Spalten und Auswahl, Filter als Chips,
// Sortierung und Seitengröße. MemberListPage ruft diese Funktionen nur auf; so lassen sie sich
// ohne Bildschirm prüfen (test/MitgliederlisteLogik.test.ts).
import { GENDERS } from '../../api/members.ts'
import type { ListParams } from '../../api/members.ts'
import { lang, t } from '../../i18n/index.ts'

const DEFAULT_COLUMNS = ['member_type', 'birth_date', 'entry_date', 'departments']
const COLUMN_KEY = 'hubiplan.mitgliederliste.spalten'

export function loadColumns(): string[] {
  try {
    const raw = localStorage.getItem(COLUMN_KEY)
    return raw ? (JSON.parse(raw) as string[]) : DEFAULT_COLUMNS
  } catch {
    return DEFAULT_COLUMNS
  }
}

export function saveColumns(cols: string[]) {
  try {
    localStorage.setItem(COLUMN_KEY, JSON.stringify(cols))
  } catch {
    // ohne Speicher geht es auch
  }
}

// Suche, Filter, Sortierung und Seite überstehen den Weg in die Akte und zurück
// (nur für diese Sitzung im Browser, nicht in der teilbaren Adresse).
export const LIST_KEY = (org: number) => `hubiplan.mitgliederliste.${org}`
export const STANDARD: ListParams = { status: 'aktiv', sortierung: 'name' }

export function loadListState(org: number): ListParams | null {
  try {
    const raw = sessionStorage.getItem(LIST_KEY(org))
    return raw ? (JSON.parse(raw) as ListParams) : null
  } catch {
    return null
  }
}

/** Mehrere Ebenen (z. B. Korps und Züge): Spalte und Filter nennen alle Bezeichnungen. */
export function levelTerms(
  rows: {
    label?: string
    label_plural?: string
    label_en?: string
    label_plural_en?: string
    depth?: number
  }[],
  terms: Record<string, string>,
): { Sg: string; pl: string } {
  const en = lang() === 'en'
  const sg: string[] = []
  const pl: string[] = []
  for (const d of [...rows].sort((a, b) => (a.depth ?? 0) - (b.depth ?? 0))) {
    const one = (en && d.label_en) || d.label
    if (!one || sg.includes(one)) continue
    sg.push(one)
    pl.push((en && d.label_plural_en) || d.label_plural || one)
  }
  if (sg.length < 2) return { Sg: terms.Sg, pl: terms.pl }
  return { Sg: sg.join(' / '), pl: pl.join(' / ') }
}

export function toggledColumns(columns: string[], key: string, on: boolean): string[] {
  return on ? [...columns, key] : columns.filter((c) => c !== key)
}

/** Seitengröße aus der Auswahl (10, 20 oder 50), sonst die des Bildschirms */
export function pageSizeOf(params: ListParams, fallback: number): number {
  return [10, 20, 50].includes(params.page_size ?? 0) ? params.page_size! : fallback
}

/** Zahl der gesetzten Filter; „alle“ beim Status zählt nicht */
export function filterCount(params: ListParams): number {
  return [
    params.status !== 'alle',
    params.art,
    params.geschlecht,
    params.typ,
    params.abteilung,
    params.ehrentitel,
    params.haushalt,
  ].filter(Boolean).length
}

/** Gleiche Spalte noch einmal: absteigend; andere Spalte: aufsteigend */
export const nextSort = (current: string | undefined, key: string) =>
  current === key ? `-${key}` : key

export function sortDirection(
  current: string | undefined,
  key: string,
): 'ascending' | 'descending' | undefined {
  if (current === key) return 'ascending'
  if (current === `-${key}`) return 'descending'
  return undefined
}

/** Namen zu den Nummern in den Filtern; „…“, solange sie noch laden */
export interface ListNames {
  types?: { id: number; name: string }[] | null
  /** Untereinheit, schon mit ihrem angezeigten Namen */
  departments?: { id: number; name: string }[] | null
  titles?: { id: number; name: string }[] | null
  /** Bezeichnung der Untereinheiten, z. B. „Zug“ */
  unitTerm: string
}

/** Gesetzte Filter als Chips: Beschriftung und Wert, auf den „entfernen“ den Filter setzt */
export function chipLabels(
  params: ListParams,
  names: ListNames,
): { key: keyof ListParams; label: string; reset: string }[] {
  const name = (list: { id: number; name: string }[] | null | undefined, id?: string) =>
    list?.find((x) => String(x.id) === String(id))?.name ?? '…'
  const out: { key: keyof ListParams; label: string; reset: string }[] = []
  if (params.status !== 'aktiv')
    out.push({
      key: 'status',
      label: params.status === 'ehemalig' ? t('ehemalige Mitglieder') : t('alle Mitglieder'),
      reset: 'aktiv',
    })
  if (params.art)
    out.push({
      key: 'art',
      label: `${t('Mitgliedsart')}: ${name(names.types, params.art)}`,
      reset: '',
    })
  if (params.typ)
    out.push({
      key: 'typ',
      label: params.typ === 'person' ? t('nur Personen') : t('nur Organisationen'),
      reset: '',
    })
  if (params.geschlecht)
    out.push({
      key: 'geschlecht',
      label: `${t('Geschlecht')}: ${
        params.geschlecht === 'ohne'
          ? t('ohne Angabe')
          : (GENDERS.find((g) => g.value === params.geschlecht)?.label ?? params.geschlecht)
      }`,
      reset: '',
    })
  if (params.abteilung)
    out.push({
      key: 'abteilung',
      label: `${names.unitTerm}: ${name(names.departments, params.abteilung)}`,
      reset: '',
    })
  if (params.ehrentitel)
    out.push({
      key: 'ehrentitel',
      label:
        params.ehrentitel === 'mit'
          ? t('mit Ehrung')
          : `${t('Ehrungen')}: ${name(names.titles, params.ehrentitel)}`,
      reset: '',
    })
  if (params.haushalt)
    out.push({
      key: 'haushalt',
      label:
        params.haushalt === 'mit'
          ? t('in einem Haushalt oder einer Firma')
          : t('ohne Haushalt und Firma'),
      reset: '',
    })
  return out
}
