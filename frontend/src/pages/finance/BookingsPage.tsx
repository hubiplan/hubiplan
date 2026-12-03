// Kasse: Buchungen erfassen, suchen und mit Belegen versehen.
import { EditAt, EditSlot, editKey } from '../../components/EditInPlace.tsx'
import { Fragment, useEffect, useState } from 'react'
import { useSearchParams, Link } from 'react-router-dom'
import { FilterChips } from '../../components/liste/FilterChips.tsx'
import type { ActiveFilter } from '../../components/liste/FilterChips.tsx'
import { ViewPicker } from '../../components/liste/ViewPicker.tsx'
import { useDetailParam } from '../../components/detailParam.ts'
import { financeApi } from '../../api/finance.ts'
import type { Booking, BookingFilter, BookingKind } from '../../api/finance.ts'
import { orgApi, PERM } from '../../api/orgs.ts'
import { errorMessage, useLoad, useQueryLoad } from '../../components/forms.ts'
import { Alert, LoadError, Loading } from '../../components/ui.tsx'
import { MfaBookingNotice, useBookingPaused } from '../../components/MfaBookingNotice.tsx'
import { PageActions } from '../../components/PageHeader.tsx'
import { useActiveOrg } from '../../org/OrgContext.tsx'
import { confirmDialog } from '../../components/dialog.ts'
import { Term } from '../../learning/Aids.tsx'
import { t } from '../../i18n/index.ts'
import { PageNav } from '../../components/ListControls.tsx'
import { SuggestInput } from '../../components/SuggestInput.tsx'
import {
  useFinanceAccounts,
  useFinanceCategories,
  useFinanceSettings,
} from '../../components/masterData.ts'
import { BookingForm } from './BookingForm.tsx'
import { KIND_LABEL } from './bookingsHelpers.ts'
import { BookingRow } from './BookingRow.tsx'
import {
  detailValue,
  filterChipLabels,
  filterFromParams,
  filterValues,
  parseDetail,
  withFilter,
  withFilters,
} from './bookingsFilter.ts'

export function BookingsPage() {
  const org = useActiveOrg()
  const canEdit = org.permissions.includes(PERM.financeEdit)
  // Ohne Zwei-Faktor-Anmeldung zieht der Server das Recht zu buchen ab: Grund nennen, statt
  // die Seite nur als „nur lesen“ zu zeigen
  const paused = useBookingPaused() && !canEdit
  const [params, setParams] = useSearchParams()
  const settings = useFinanceSettings(org.id)
  const accounts = useFinanceAccounts(org.id)
  const categories = useFinanceCategories(org.id)
  const projects = useLoad(() => financeApi.projects(org.id), [org.id])
  const departments = useLoad(
    () => (org.type === 'club' ? orgApi.departmentChoices(org.id) : Promise.resolve([])),
    [org.id, org.type],
  )
  const partners = useLoad(() => financeApi.counterparties(org.id), [org.id])
  const [search, setSearch] = useState(params.get('suche') ?? '')
  const [partner, setPartner] = useState(params.get('partner') ?? '')
  const [error, setError] = useState<string | null>(null)
  // Geöffnete Buchung in der Adresse: ?buchung=12 bzw. ?buchung=neu-ausgabe
  const detail = useDetailParam('buchung')
  const [loaded, setLoaded] = useState<Booking | null>(null)
  const [missing, setMissing] = useState<string | null>(null)
  const { openedId, newKind } = parseDetail(detail.value)
  const [version, setVersion] = useState(0)
  const [notice, setNotice] = useState<string | null>(null)

  const filter: BookingFilter = filterFromParams(params, settings.data?.current_year)
  const year = filter.jahr ?? ''
  const filterKey = JSON.stringify(filter)

  const {
    data,
    error: queryError,
    reload,
  } = useQueryLoad(
    () => financeApi.bookings(org.id, JSON.parse(filterKey) as BookingFilter),
    [org.id, filterKey, version],
    !!year && search === filter.suche && partner.trim() === filter.partner,
  )
  const editing: Booking | BookingKind | null =
    newKind ??
    (openedId !== null
      ? (data?.results.find((b) => b.id === openedId) ?? (loaded?.id === openedId ? loaded : null))
      : null)
  function setEditing(b: Booking | BookingKind | null, replace = false) {
    if (b === null) return detail.close()
    if (typeof b !== 'string') setLoaded(b)
    const v = detailValue(b)
    if (replace) detail.replace(v)
    else detail.open(v)
  }

  // Gesetzte Filter als Chips und gemerkte Ansichten (Web-Oberfläche, Listen-Bausteine)
  const filterParams = filterValues(params)
  function applyFilters(v: Record<string, string>) {
    setParams(withFilters(params, v), { replace: true })
    setSearch(v.suche ?? '')
    setPartner(v.partner ?? '')
  }
  const chips: ActiveFilter[] = filterChipLabels(filter, {
    accounts: accounts.data,
    categories: categories.data,
    taxAreas: settings.data?.tax_areas,
    projects: projects.data,
  }).map((c) => ({ ...c, onRemove: () => applyFilters({ ...filterParams, [c.key]: '' }) }))

  function setFilter(key: string, value: string) {
    setParams(withFilter(params, key, value), { replace: true })
  }

  useEffect(() => {
    const tm = setTimeout(() => {
      if ((params.get('suche') ?? '') !== search) setFilter('suche', search)
    }, 300)
    return () => clearTimeout(tm)
    // oxlint-disable-next-line react-hooks/exhaustive-deps
  }, [search])

  useEffect(() => {
    const tm = setTimeout(() => {
      if ((params.get('partner') ?? '') !== partner.trim()) setFilter('partner', partner.trim())
    }, 400)
    return () => clearTimeout(tm)
    // oxlint-disable-next-line react-hooks/exhaustive-deps
  }, [partner])

  // Direkt aufgerufene Buchung (Link, Neuladen), die nicht auf der aktuellen Seite steht
  useEffect(() => {
    if (openedId === null || loaded?.id === openedId) return
    if (data?.results.some((b) => b.id === openedId)) return
    let alive = true
    financeApi
      .booking(org.id, openedId)
      .then((b) => {
        if (alive) {
          setLoaded(b)
          setMissing(null)
        }
      })
      .catch((err) => alive && setMissing(errorMessage(err)))
    return () => {
      alive = false
    }
  }, [org.id, openedId, loaded, data])

  const loadError = settings.error ?? accounts.error ?? categories.error
  const baseError = loadError ? (
    <LoadError
      message={loadError}
      onRetry={() => {
        if (settings.error) void settings.reload()
        if (accounts.error) void accounts.reload()
        if (categories.error) void categories.reload()
      }}
    />
  ) : null
  if (baseError && (!settings.data || !accounts.data || !categories.data)) return baseError
  if (!settings.data || !accounts.data || !categories.data) return <Loading />

  const refresh = () => {
    setError(null)
    setVersion((v) => v + 1)
    void accounts.reload()
    void partners.reload()
  }
  const pages = data ? Math.max(1, Math.ceil(data.count / 100)) : 1

  if (accounts.data.length === 0) {
    // Ohne zweiten Faktor lässt sich auch kein Konto anlegen: zuerst dorthin führen
    if (paused) return <MfaBookingNotice />
    return (
      <div className="card empty-state">
        <p>
          {t('Zum Buchen muss zuerst ein Konto eingerichtet werden:')}{' '}
          <Link to="/finanzen/einrichtung/konten">{t('Finanzen → Einrichtung → Konten')}</Link>.
        </p>
      </div>
    )
  }

  async function renumber() {
    const label = settings.data!.years.find((y) => String(y.year) === year)?.label
    if (
      await confirmDialog({
        title: t('Buchungen neu nummerieren?'),
        message: t('Alle Buchungen im Geschäftsjahr {x} werden nach Datum neu durchnummeriert.', {
          x: label ?? year,
        }),
        confirmLabel: t('Neu nummerieren'),
        danger: false,
      })
    ) {
      financeApi
        .renumber(org.id, Number(year))
        .then((r) => {
          setNotice(t('{changed} Buchungsnummern geändert.', { changed: r.changed }))
          refresh()
        })
        .catch((err) => setError(errorMessage(err)))
    }
  }

  return (
    <div className="stack">
      {baseError}
      {/* Seitenkopf (S-05, W-14): ein Knopf „Neue Buchung“ mit Auswahl, Sammelaktion im Menü */}
      <PageActions
        primary={
          canEdit && editing === null
            ? {
                label: t('Neue Buchung'),
                items: [
                  { label: t('Einnahme'), onClick: () => setEditing('income') },
                  { label: t('Ausgabe'), onClick: () => setEditing('expense') },
                  { label: t('Umbuchung'), onClick: () => setEditing('transfer') },
                ],
              }
            : null
        }
        actions={[
          canEdit &&
            !!year &&
            year !== 'alle' && { label: t('Neu nummerieren'), onClick: () => void renumber() },
        ]}
      />
      {paused && <MfaBookingNotice />}
      {openedId !== null && editing === null && missing && (
        <Alert kind="error">
          {t('Die Buchung lässt sich nicht öffnen:')} {missing}
        </Alert>
      )}
      {editing !== null && (
        <EditAt at={typeof editing === 'string' ? null : editKey('booking', editing.id)}>
          <BookingForm
            key={typeof editing === 'string' ? `${editing}-${version}` : editing.id}
            orgId={org.id}
            isClub={org.type === 'club'}
            hasMembers={org.modules.includes('members')}
            booking={typeof editing === 'string' ? null : editing}
            kind={typeof editing === 'string' ? editing : editing.kind}
            accounts={accounts.data}
            categories={categories.data}
            departments={departments.data ?? []}
            projects={projects.data ?? []}
            vatRegistered={!!settings.data?.vat_registered}
            canEdit={canEdit}
            onSaved={(b, again) => {
              refresh()
              if (again) setVersion((v) => v + 1)
              setEditing(again ? b.kind : b, true)
            }}
            onClose={() => {
              setEditing(null)
              refresh()
            }}
          />
        </EditAt>
      )}

      <div className="card card-wide filters">
        <input
          type="search"
          className="search-input"
          placeholder={t('Suchen: Text, Empfänger/Zahler, Belegnummer, Betrag oder Nummer')}
          aria-label={t('Buchungen suchen')}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <SuggestInput
          type="search"
          suggestions={(partners.data ?? []).map((p) => ({ value: p.name }))}
          placeholder={t('Empfänger/Zahler')}
          aria-label={t('Empfänger/Zahler')}
          value={partner}
          onChange={(e) => setPartner(e.target.value)}
        />
        <select
          aria-label={t('Geschäftsjahr')}
          value={year}
          onChange={(e) => setFilter('jahr', e.target.value)}
        >
          {settings.data.years.map((y) => (
            <option key={y.year} value={y.year}>
              {y.label}
            </option>
          ))}
          <option value="alle">{t('alle Jahre')}</option>
        </select>
        <select
          aria-label={t('Konto')}
          value={filter.konto}
          onChange={(e) => setFilter('konto', e.target.value)}
        >
          <option value="">{t('alle Konten')}</option>
          {accounts.data.map((a) => (
            <option key={a.id} value={a.id}>
              {a.name}
            </option>
          ))}
        </select>
        <select
          aria-label={t('Kategorie')}
          value={filter.kategorie}
          onChange={(e) => setFilter('kategorie', e.target.value)}
        >
          <option value="">{t('alle Kategorien')}</option>
          {categories.data.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
        <select
          aria-label={t('Art')}
          value={filter.art}
          onChange={(e) => setFilter('art', e.target.value)}
        >
          <option value="">{t('alle Arten')}</option>
          {Object.entries(KIND_LABEL).map(([k, label]) => (
            <option key={k} value={k}>
              {label}
            </option>
          ))}
        </select>
        {settings.data.tax_areas_enabled && (
          <select
            aria-label={t('steuerlicher Bereich')}
            value={filter.bereich}
            onChange={(e) => setFilter('bereich', e.target.value)}
          >
            <option value="">{t('alle Bereiche')}</option>
            {settings.data.tax_areas.map((a) => (
              <option key={a.value} value={a.value}>
                {a.label}
              </option>
            ))}
            <option value="-">{t('ohne Zuordnung')}</option>
          </select>
        )}
        {(projects.data?.length ?? 0) > 0 && (
          <select
            aria-label={t('Veranstaltung')}
            value={filter.veranstaltung}
            onChange={(e) => setFilter('veranstaltung', e.target.value)}
          >
            <option value="">{t('alle Veranstaltungen')}</option>
            <option value="-">{t('ohne Veranstaltung')}</option>
            {projects.data!.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>
        )}
        <label className="checkbox">
          <input
            type="checkbox"
            checked={filter.ohne_beleg}
            onChange={(e) => setFilter('ohne_beleg', e.target.checked ? '1' : '')}
          />
          <span>{t('ohne Beleg')}</span>
        </label>
      </div>

      <div className="list-tools">
        <FilterChips filters={chips} onClearAll={() => applyFilters({})} />
        <ViewPicker
          list={`kassenbuch.${org.id}`}
          current={filterParams}
          standard={{}}
          onApply={applyFilters}
        />
      </div>

      <div className="card card-wide">
        {error && <Alert kind="error">{error}</Alert>}
        {notice && <Alert kind="success">{notice}</Alert>}
        {queryError && <LoadError message={queryError} onRetry={() => void reload()} />}
        {!data ? (
          !queryError && (
            <p className="muted" role="status">
              {t('Wird geladen …')}
            </p>
          )
        ) : data.results.length === 0 ? (
          <p className="muted">{t('Keine Buchungen gefunden.')}</p>
        ) : (
          <>
            <p className="muted small">
              {data.count} {t('Buchungen')}
            </p>
            <div className="table-scroll">
              <table className="table">
                <thead>
                  <tr>
                    <th>{t('Nr.')}</th>
                    <th>{t('Datum')}</th>
                    <th>{t('Text')}</th>
                    <th>{t('Konto')}</th>
                    <th>{t('Kategorie')}</th>
                    <th className="num">{t('Betrag')}</th>
                    <th>
                      <Term k="receipt">{t('Beleg')}</Term>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {data.results.map((b) => (
                    <Fragment key={b.id}>
                      <BookingRow
                        booking={b}
                        account={filter.konto ? Number(filter.konto) : null}
                        onOpen={() => setEditing(b)}
                      />
                      <EditSlot id={editKey('booking', b.id)} colSpan={7} />
                    </Fragment>
                  ))}
                </tbody>
              </table>
            </div>
            {pages > 1 && (
              <PageNav
                prevDisabled={filter.page! <= 1}
                nextDisabled={filter.page! >= pages}
                onPrev={() => setFilter('seite', filter.page! > 2 ? String(filter.page! - 1) : '')}
                onNext={() => setFilter('seite', String(filter.page! + 1))}
              >
                {t('Seite {page} von', { page: filter.page })} {pages}
              </PageNav>
            )}
          </>
        )}
      </div>
    </div>
  )
}
