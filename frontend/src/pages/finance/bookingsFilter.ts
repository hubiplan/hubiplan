// Kasse › Buchungen ohne Oberfläche: Filter und geöffnete Buchung aus der Adresse lesen und
// schreiben, Filter als Chips beschriften. BookingsPage ruft diese Funktionen nur auf; so lassen
// sie sich ohne Bildschirm prüfen (test/BuchungenFilter.test.ts).
import type { BookingFilter, BookingKind } from '../../api/finance.ts'
import { t } from '../../i18n/index.ts'
import { KIND_LABEL } from './bookingsHelpers.ts'

const KIND_PARAM: Record<BookingKind, string> = {
  income: 'einnahme',
  expense: 'ausgabe',
  transfer: 'umbuchung',
}
const NEW_KIND: Record<string, BookingKind> = {
  einnahme: 'income',
  ausgabe: 'expense',
  umbuchung: 'transfer',
}

/** Filter, die als Chips erscheinen und sich als Ansicht merken lassen. Das Geschäftsjahr
 * bleibt außen vor, damit eine Ansicht in jedem Jahr passt. */
export const FILTER_KEYS = [
  'suche',
  'partner',
  'konto',
  'kategorie',
  'art',
  'bereich',
  'veranstaltung',
  'ohne_beleg',
] as const

/** Filter der Liste aus der Adresse; ohne ``jahr`` das laufende Geschäftsjahr (leer, solange
 * es noch nicht geladen ist) */
export function filterFromParams(params: URLSearchParams, currentYear?: number): BookingFilter {
  return {
    jahr: params.get('jahr') ?? (currentYear !== undefined ? String(currentYear) : ''),
    konto: params.get('konto') ?? '',
    kategorie: params.get('kategorie') ?? '',
    art: params.get('art') ?? '',
    bereich: params.get('bereich') ?? '',
    suche: params.get('suche') ?? '',
    partner: params.get('partner') ?? '',
    ohne_beleg: params.get('ohne_beleg') === '1',
    veranstaltung: params.get('veranstaltung') ?? '',
    page: Number(params.get('seite') ?? 1),
  }
}

export function filterValues(params: URLSearchParams): Record<string, string> {
  return Object.fromEntries(FILTER_KEYS.map((k) => [k, params.get(k) ?? '']))
}

/** Alle Filter auf einmal (gemerkte Ansicht, Chip entfernt); beginnt wieder auf Seite 1 */
export function withFilters(params: URLSearchParams, v: Record<string, string>): URLSearchParams {
  const next = new URLSearchParams(params)
  for (const k of FILTER_KEYS) {
    if (v[k]) next.set(k, v[k])
    else next.delete(k)
  }
  next.delete('seite')
  return next
}

/** Ein Filter; neue Filter beginnen auf Seite 1, Blättern selbst behält die Seite */
export function withFilter(params: URLSearchParams, key: string, value: string): URLSearchParams {
  const next = new URLSearchParams(params)
  if (value) next.set(key, value)
  else next.delete(key)
  if (key !== 'seite') next.delete('seite')
  return next
}

/** Geöffnete Buchung in der Adresse: ?buchung=12 bzw. ?buchung=neu-ausgabe */
export function parseDetail(value: string | null | undefined): {
  openedId: number | null
  newKind: BookingKind | undefined
} {
  return {
    openedId: value && /^\d+$/.test(value) ? Number(value) : null,
    newKind: value?.startsWith('neu-') ? NEW_KIND[value.slice(4)] : undefined,
  }
}

export const detailValue = (b: { id: number } | BookingKind) =>
  typeof b === 'string' ? `neu-${KIND_PARAM[b]}` : String(b.id)

/** Namen zu den Nummern in den Filtern; „…“, solange sie noch laden */
export interface FilterNames {
  accounts?: { id: number; name: string }[] | null
  categories?: { id: number; name: string }[] | null
  taxAreas?: { value: string; label: string }[] | null
  projects?: { id: number; name: string }[] | null
}

/** Beschriftung der gesetzten Filter als Chips, in fester Reihenfolge */
export function filterChipLabels(
  filter: BookingFilter,
  names: FilterNames,
): { key: (typeof FILTER_KEYS)[number]; label: string }[] {
  const name = (list: { id: number; name: string }[] | null | undefined, id?: string) =>
    list?.find((x) => String(x.id) === id)?.name ?? '…'
  const out: { key: (typeof FILTER_KEYS)[number]; label: string }[] = []
  if (filter.suche) out.push({ key: 'suche', label: `${t('Suche')}: ${filter.suche}` })
  if (filter.partner)
    out.push({ key: 'partner', label: `${t('Empfänger/Zahler')}: ${filter.partner}` })
  if (filter.konto)
    out.push({ key: 'konto', label: `${t('Konto')}: ${name(names.accounts, filter.konto)}` })
  if (filter.kategorie)
    out.push({
      key: 'kategorie',
      label: `${t('Kategorie')}: ${name(names.categories, filter.kategorie)}`,
    })
  if (filter.art)
    out.push({
      key: 'art',
      label: `${t('Art')}: ${KIND_LABEL[filter.art as BookingKind] ?? filter.art}`,
    })
  if (filter.bereich)
    out.push({
      key: 'bereich',
      label:
        filter.bereich === '-'
          ? `${t('steuerlicher Bereich')}: ${t('ohne Zuordnung')}`
          : `${t('steuerlicher Bereich')}: ${names.taxAreas?.find((a) => a.value === filter.bereich)?.label ?? filter.bereich}`,
    })
  if (filter.veranstaltung)
    out.push({
      key: 'veranstaltung',
      label:
        filter.veranstaltung === '-'
          ? t('ohne Veranstaltung')
          : `${t('Veranstaltung')}: ${name(names.projects, filter.veranstaltung)}`,
    })
  if (filter.ohne_beleg) out.push({ key: 'ohne_beleg', label: t('ohne Beleg') })
  return out
}
