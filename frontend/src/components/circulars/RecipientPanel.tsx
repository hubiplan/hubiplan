// Empfängerauswahl eines Rundschreibens: Filter, Vorschau der Empfänger,
// einzelne hinzufügen oder abwählen.
import { useEffect, useId, useState } from 'react'
import { channelLabel, circularApi } from '../../api/circulars.ts'
import type {
  Candidate,
  CircularAudience,
  CircularBase,
  CircularEvent,
  CircularFilters,
  CircularOptions,
  Recipients,
  SelectKey,
  SearchHit,
  EventResponseFilter,
} from '../../api/circulars.ts'
import { errorMessage } from '../forms.ts'
import { Alert, Checkbox } from '../ui.tsx'
import { useTerms } from '../../org/terms.ts'
import { t } from '../../i18n/index.ts'
import { Why } from '../../learning/Aids.tsx'

function toggle(list: number[] | undefined, id: number, on: boolean): number[] {
  const set = new Set(list ?? [])
  if (on) set.add(id)
  else set.delete(id)
  return [...set].sort((a, b) => a - b)
}

function numberOrNull(text: string): number | null {
  const n = Number.parseInt(text, 10)
  return Number.isNaN(n) ? null : n
}

function CheckList({
  legend,
  field,
  items,
  selected,
  filters,
  onFilters,
  onChange,
}: {
  legend: string
  field: SelectKey
  items: { id: number; name: string }[]
  selected: number[] | undefined
  filters: CircularFilters
  onFilters: (patch: Partial<CircularFilters>) => void
  onChange: (ids: number[]) => void
}) {
  // „alle“ und „nur ausgewählte“ sind getrennt gespeichert: „nur ausgewählte“ ohne
  // Häkchen heißt niemand, nie still alle (UI-Audit NMF-06).
  const chosen = selected ?? []
  const name = useId()
  if (items.length === 0) return null
  const some = (filters.selected ?? []).includes(field) || chosen.length > 0
  function setSome(on: boolean) {
    const rest = (filters.selected ?? []).filter((k) => k !== field)
    onFilters({ selected: on ? [...rest, field] : rest, ...(on ? {} : { [field]: [] }) })
  }
  return (
    <fieldset className="subcard stack-sm">
      <legend>{legend}</legend>
      <div className="button-row">
        <label className="checkbox">
          <input type="radio" name={name} checked={!some} onChange={() => setSome(false)} />
          <span>{t('alle')}</span>
        </label>
        <label className="checkbox">
          <input type="radio" name={name} checked={some} onChange={() => setSome(true)} />
          <span>{t('nur ausgewählte')}</span>
        </label>
      </div>
      {some && (
        <>
          {chosen.length === 0 && (
            <Alert kind="error">
              {t(
                'Noch nichts ausgewählt: So geht die Nachricht an niemanden. Bitte mindestens eins anhaken oder oben „alle“ wählen.',
              )}
            </Alert>
          )}
          {items.map((item) => (
            <Checkbox
              key={item.id}
              label={item.name}
              checked={chosen.includes(item.id)}
              onChange={(on) => onChange(toggle(selected, item.id, on))}
            />
          ))}
        </>
      )}
    </fieldset>
  )
}

/** Termin-Rundschreiben: an die Eingeladenen, wahlweise nur mit bestimmter Rückmeldung. */
function EventRecipients({
  event,
  filters,
  onFilters,
}: {
  event: CircularEvent
  filters: CircularFilters
  onFilters: (patch: Partial<CircularFilters>) => void
}) {
  const labels: [EventResponseFilter, string][] = [
    ['open', t('noch keine Rückmeldung')],
    ['yes', t('zugesagt')],
    ['no', t('nicht dabei')],
  ]
  const chosen = filters.event_responses ?? []
  const toggle = (value: EventResponseFilter, on: boolean) =>
    onFilters({
      event_responses: on ? [...chosen, value] : chosen.filter((v) => v !== value),
    })
  return (
    <fieldset className="stack-sm">
      <legend>{t('An die Eingeladenen von „{title}“', { title: event.title })}</legend>
      {event.rsvp_enabled && (
        <>
          <p className="muted small">
            {t('Ohne Häkchen an alle Eingeladenen, sonst nur an die mit dieser Rückmeldung:')}
          </p>
          {labels.map(([value, label]) => (
            <Checkbox
              key={value}
              label={label}
              checked={chosen.includes(value)}
              onChange={(on) => toggle(value, on)}
            />
          ))}
        </>
      )}
    </fieldset>
  )
}

/** Infoschreiben zu einem Termin mit Anmeldung: an die Angemeldeten, wahlweise nach Stand. */
function RegisteredRecipients({
  event,
  filters,
  onFilters,
}: {
  event: CircularEvent
  filters: CircularFilters
  onFilters: (patch: Partial<CircularFilters>) => void
}) {
  const states = filters.registration_states ?? []
  const paid = filters.registration_paid ?? []
  const stateLabels: ['registered' | 'waiting', string][] = [
    ['registered', t('angemeldet')],
    ['waiting', t('auf der Warteliste')],
  ]
  const paidLabels: ['paid' | 'open', string][] = [
    ['paid', t('bezahlt')],
    ['open', t('noch offen')],
  ]
  return (
    <fieldset className="stack-sm">
      <legend>{t('An die Angemeldeten von „{title}“', { title: event.title })}</legend>
      <p className="muted small">
        {t(
          'Geht an die Person, die angemeldet hat, auch an Gäste ohne Mitgliedschaft. Ohne Häkchen an alle Anmeldungen, sonst nur an die gewählten:',
        )}
      </p>
      {stateLabels.map(([value, label]) => (
        <Checkbox
          key={value}
          label={label}
          checked={states.includes(value)}
          onChange={(on) =>
            onFilters({
              registration_states: on ? [...states, value] : states.filter((v) => v !== value),
            })
          }
        />
      ))}
      {paidLabels.map(([value, label]) => (
        <Checkbox
          key={value}
          label={label}
          checked={paid.includes(value)}
          onChange={(on) =>
            onFilters({
              registration_paid: on ? [...paid, value] : paid.filter((v) => v !== value),
            })
          }
        />
      ))}
      <Checkbox
        label={t('Spätere Anmeldungen bekommen das Schreiben nachgeschickt')}
        hint={t('auch wer von der Warteliste nachrückt')}
        checked={filters.latecomers === true}
        onChange={(on) => onFilters({ latecomers: on })}
      />
    </fieldset>
  )
}

/** So viele Empfänger zeigt die Liste, bevor „Alle anzeigen“ gewählt wird (VW-58) */
const RECIPIENTS_SHOWN = 20

export function RecipientPanel({
  base,
  circularId,
  options,
  audience,
  filters,
  onFilters,
  version,
  fixed = false,
  event = null,
}: {
  base: CircularBase
  circularId: number
  options: CircularOptions
  audience: CircularAudience
  filters: CircularFilters
  onFilters: (patch: Partial<CircularFilters>) => void
  version: number
  /** Empfänger kommen aus einem Verteiler: nur anzeigen, keine Filter */
  fixed?: boolean
  /** Rundschreiben zu einem Termin: an dessen Eingeladene */
  event?: CircularEvent | null
}) {
  const tm = useTerms()
  const [data, setData] = useState<Recipients | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [query, setQuery] = useState('')
  const [hits, setHits] = useState<SearchHit[]>([])
  const [showAll, setShowAll] = useState(false)
  const [listQuery, setListQuery] = useState('')

  useEffect(() => {
    let alive = true
    circularApi
      .recipients(base, circularId)
      .then((r) => {
        if (alive) {
          setData(r)
          setError(null)
        }
      })
      .catch((err) => alive && setError(errorMessage(err)))
    return () => {
      alive = false
    }
    // base ist ein neues Objekt je Aufruf; die Nummer genügt
    // oxlint-disable-next-line react-hooks/exhaustive-deps
  }, [circularId, version])

  useEffect(() => {
    if (query.trim().length < 2) return
    let alive = true
    const timer = setTimeout(() => {
      circularApi
        .search(base, circularId, query.trim())
        .then((r) => alive && setHits(r))
        .catch(() => alive && setHits([]))
    }, 300)
    return () => {
      alive = false
      clearTimeout(timer)
    }
    // oxlint-disable-next-line react-hooks/exhaustive-deps
  }, [query, circularId])

  const exclude = filters.exclude ?? []
  const include = filters.include ?? []
  function setExcluded(c: Candidate, excluded: boolean) {
    if (c.included && excluded) {
      onFilters({ include: include.filter((k) => k !== c.key) })
      return
    }
    onFilters({
      exclude: excluded ? [...exclude, c.key] : exclude.filter((k) => k !== c.key),
    })
  }

  const federation = options.org_type === 'federation'
  const boards = federation && audience === 'boards'
  const showGroup = federation || audience === 'departments' || audience === 'roles'
  const items = data?.items ?? []
  // VW-58: Die Liste beginnt kurz (am Handy standen sonst alle Empfänger untereinander);
  // wer jemanden abwählen will, sucht in der Liste.
  const needle = listQuery.trim().toLocaleLowerCase()
  const matching = needle
    ? items.filter((c) =>
        `${c.last_name} ${c.first_name ?? ''} ${c.email ?? ''}`
          .toLocaleLowerCase()
          .includes(needle),
      )
    : items
  const shown = showAll ? matching : matching.slice(0, RECIPIENTS_SHOWN)
  const [year] = useState(() => new Date().getFullYear())

  return (
    <div className="card card-wide">
      <h2>{t('Empfänger')}</h2>
      {fixed ? (
        <p className="muted small">
          {t(
            'Die Empfänger kommen aus dem gewählten Verteiler. Ändern lassen sie sich dort unter Rundschreiben › Verteiler.',
          )}
        </p>
      ) : (
        <>
          {event && audience === 'registered' && (
            <RegisteredRecipients event={event} filters={filters} onFilters={onFilters} />
          )}
          {event && audience !== 'registered' && (
            <EventRecipients event={event} filters={filters} onFilters={onFilters} />
          )}
          {audience === 'roles' ? (
            <>
              <p className="muted small">
                {t(
                  'Geht an die aktuellen Inhaber der gewählten Rollen des Vereins, ohne die Rollen in den {pl_dat}.',
                  { pl_dat: tm.pl_dat },
                )}
              </p>
              <CheckList
                field="club_roles"
                filters={filters}
                onFilters={onFilters}
                legend={t('Welche Rollen')}
                items={options.club_roles ?? []}
                selected={filters.club_roles}
                onChange={(ids) => onFilters({ club_roles: ids })}
              />
              {(options.club_roles ?? []).some((r) => r.is_board) && (
                <div className="button-row">
                  <button
                    type="button"
                    className="button button-ghost"
                    onClick={() =>
                      onFilters({
                        club_roles: (options.club_roles ?? [])
                          .filter((r) => r.is_board)
                          .map((r) => r.id),
                        selected: [
                          ...(filters.selected ?? []).filter((k) => k !== 'club_roles'),
                          'club_roles',
                        ],
                      })
                    }
                  >
                    {t('Alle Vorstandsrollen auswählen')}
                  </button>
                </div>
              )}
            </>
          ) : audience === 'departments' ? (
            <>
              <p className="muted small">
                {t('Geht an die aktuellen Inhaber von Rollen in den gewählten Einheiten.')}
              </p>
              <div className="grid-2">
                <CheckList
                  field="departments"
                  filters={filters}
                  onFilters={onFilters}
                  legend="Wo"
                  items={options.departments ?? []}
                  selected={filters.departments}
                  onChange={(ids) => onFilters({ departments: ids })}
                />
                <CheckList
                  field="role_names"
                  filters={filters}
                  onFilters={onFilters}
                  legend={t('Welche Rollen')}
                  items={(options.role_names ?? []).map((name, i) => ({ id: i, name }))}
                  selected={(filters.role_names ?? [])
                    .map((n) => (options.role_names ?? []).indexOf(n))
                    .filter((i) => i >= 0)}
                  onChange={(ids) =>
                    onFilters({ role_names: ids.map((i) => (options.role_names ?? [])[i]) })
                  }
                />
              </div>
            </>
          ) : audience === 'registered' ? null : federation ? (
            <>
              <CheckList
                field="clubs"
                filters={filters}
                onFilters={onFilters}
                legend={tm.Pl}
                items={options.clubs ?? []}
                selected={filters.clubs}
                onChange={(ids) => onFilters({ clubs: ids })}
              />
              {boards ? (
                <p className="muted small">
                  {t(
                    'Es schreiben die Inhaber von Vorstandsrollen mit Zugang; hat {ein} keinen, geht die Mail an die hinterlegte Kontaktadresse.',
                    { ein: tm.ein },
                  )}
                </p>
              ) : (
                <>
                  <Checkbox
                    label={t('nur an {e_akk} gemeldete Mitglieder', { e_akk: tm.e_akk })}
                    checked={!!filters.reported}
                    onChange={(on) => onFilters({ reported: on })}
                  />
                  {(options.honorary_titles ?? []).length > 0 && (
                    <CheckList
                      field="honorary_titles"
                      filters={filters}
                      onFilters={onFilters}
                      legend={t('Ehrungen')}
                      items={options.honorary_titles ?? []}
                      selected={filters.honorary_titles}
                      onChange={(ids) => onFilters({ honorary_titles: ids })}
                    />
                  )}
                </>
              )}
            </>
          ) : (
            <>
              <div className="grid-2">
                <CheckList
                  field="member_types"
                  filters={filters}
                  onFilters={onFilters}
                  legend={t('Mitgliedsarten')}
                  items={options.member_types ?? []}
                  selected={filters.member_types}
                  onChange={(ids) => onFilters({ member_types: ids })}
                />
                {!options.department && (
                  <CheckList
                    field="departments"
                    filters={filters}
                    onFilters={onFilters}
                    legend={t('Zugehörigkeit')}
                    items={options.departments ?? []}
                    selected={filters.departments}
                    onChange={(ids) => onFilters({ departments: ids })}
                  />
                )}
              </div>
              {(options.honorary_titles ?? []).length > 0 && (
                <CheckList
                  field="honorary_titles"
                  filters={filters}
                  onFilters={onFilters}
                  legend={t('Ehrungen')}
                  items={options.honorary_titles ?? []}
                  selected={filters.honorary_titles}
                  onChange={(ids) => onFilters({ honorary_titles: ids })}
                />
              )}
              <CheckList
                field="roles"
                filters={filters}
                onFilters={onFilters}
                legend={t('Inhaber von Rollen')}
                items={(options.roles ?? []).map((r) => ({
                  id: r.id,
                  name: options.department
                    ? r.name
                    : t('{name} ({department})', { name: r.name, department: r.department }),
                }))}
                selected={filters.roles}
                onChange={(ids) => onFilters({ roles: ids })}
              />
              {!options.department && (
                <Checkbox
                  label={t('nur Mitglieder mit einer Vorstandsrolle')}
                  checked={!!filters.board}
                  onChange={(on) => onFilters({ board: on })}
                />
              )}
              <div className="grid-3">
                <label className="field">
                  <span>{t('Alter ab')}</span>
                  <input
                    type="number"
                    min={0}
                    max={120}
                    value={filters.age_min ?? ''}
                    onChange={(e) => onFilters({ age_min: numberOrNull(e.target.value) })}
                  />
                </label>
                <label className="field">
                  <span>{t('Alter bis')}</span>
                  <input
                    type="number"
                    min={0}
                    max={120}
                    value={filters.age_max ?? ''}
                    onChange={(e) => onFilters({ age_max: numberOrNull(e.target.value) })}
                  />
                </label>
                <label className="field">
                  <span>{t('nur Jubilare im Jahr')}</span>
                  <input
                    type="number"
                    min={1900}
                    max={2200}
                    placeholder={String(year)}
                    value={filters.jubilee_year ?? ''}
                    onChange={(e) => onFilters({ jubilee_year: numberOrNull(e.target.value) })}
                  />
                </label>
              </div>
            </>
          )}

          {audience === 'members' && !federation && !event && (
            <>
              <Checkbox
                label={t('Briefe je Haushalt zusammenfassen')}
                hint={t('ein Brief bzw. eine Mail je Haushalt mit gleicher Anschrift')}
                checked={filters.households_merge !== false}
                onChange={(on) => onFilters({ households_merge: on })}
              />
              <Why k="circular_household_merge" />
            </>
          )}
          {audience === 'members' && (
            <div className="stack-sm">
              <label className="field">
                <span>{t('Einzelnes Mitglied hinzufügen')}</span>
                <input
                  type="search"
                  placeholder={t('Name suchen …')}
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
              </label>
              {query.trim().length >= 2 && hits.length > 0 && (
                <ul className="chips">
                  {hits.map((h) => {
                    const already = items.some((c) => c.key === h.key && !c.excluded)
                    return (
                      <li key={h.key}>
                        <button
                          type="button"
                          className="chip"
                          disabled={already}
                          onClick={() => {
                            onFilters({
                              include: [...include.filter((k) => k !== h.key), h.key],
                              exclude: exclude.filter((k) => k !== h.key),
                            })
                            setQuery('')
                          }}
                        >
                          + {h.last_name}, {h.first_name}
                          {federation && ` (${h.club})`}
                        </button>
                      </li>
                    )
                  })}
                </ul>
              )}
            </div>
          )}
        </>
      )}
      {error && <Alert kind="error">{error}</Alert>}
      {data && (
        <>
          <p>
            <strong>
              {(data.counts.app ?? 0) > 0 && t('{app} per App · ', { app: data.counts.app })}
              {data.counts.mail}{' '}
              {t('per E-Mail · {letter} per Brief', { letter: data.counts.letter })}
              {(data.counts.portal ?? 0) > 0 &&
                t(' · {portal} nur im Mitgliederbereich', { portal: data.counts.portal })}
            </strong>
            {!!data.counts.opted_out &&
              t(' · {opted_out} abgemeldet', { opted_out: data.counts.opted_out })}
            {!!data.counts.excluded &&
              t(' · {excluded} abgewählt', { excluded: data.counts.excluded })}
            {!!data.counts.merged &&
              t(' · {merged} im gemeinsamen Schreiben an den Haushalt', {
                merged: data.counts.merged,
              })}
          </p>
          {items.length === 0 ? (
            <p className="muted">{t('Für diese Auswahl gibt es keine Empfänger.')}</p>
          ) : (
            <>
              {items.length > RECIPIENTS_SHOWN && (
                <input
                  type="search"
                  className="search-input recipient-filter"
                  placeholder={t('In der Liste suchen: Name oder E-Mail')}
                  aria-label={t('In der Empfängerliste suchen')}
                  value={listQuery}
                  onChange={(e) => setListQuery(e.target.value)}
                />
              )}
              {matching.length === 0 && <p className="muted">{t('Nichts gefunden.')}</p>}
              <div className="table-scroll" hidden={matching.length === 0}>
                <table className="table">
                  <thead>
                    <tr>
                      <th>{t('Name')}</th>
                      {showGroup && (
                        <th className="col-optional">{federation ? tm.Sg : t('Rolle')}</th>
                      )}
                      <th>{t('Weg')}</th>
                      {!fixed && (
                        <th>
                          <span className="sr-only">{t('Auswahl')}</span>
                        </th>
                      )}
                    </tr>
                  </thead>
                  <tbody>
                    {shown.map((c) => (
                      <tr key={c.key} className={c.excluded ? 'muted' : undefined}>
                        <td>
                          {c.last_name}
                          {c.first_name && t(', {first_name}', { first_name: c.first_name })}
                          {c.included && <span className="badge">{t('einzeln')}</span>}
                          {c.email && <div className="muted small">{c.email}</div>}
                        </td>
                        {showGroup && (
                          <td className="col-optional">
                            {federation ? c.club : (c.departments ?? []).join(', ')}
                          </td>
                        )}
                        <td>
                          {c.channel ? channelLabel[c.channel] : '–'}
                          {(c.opted_out || c.merged_into) && (
                            <div className="muted small">{c.note}</div>
                          )}
                        </td>
                        {!fixed && (
                          <td>
                            <button
                              type="button"
                              className="link-button"
                              onClick={() => setExcluded(c, !c.excluded)}
                            >
                              {c.excluded ? t('wieder aufnehmen') : t('abwählen')}
                            </button>
                          </td>
                        )}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}
          {matching.length > shown.length && (
            <button
              type="button"
              className="link-button"
              aria-expanded={false}
              onClick={() => setShowAll(true)}
            >
              {t('Alle {n} anzeigen', { n: matching.length })}
            </button>
          )}
          {showAll && matching.length > RECIPIENTS_SHOWN && (
            <button
              type="button"
              className="link-button"
              aria-expanded={true}
              onClick={() => setShowAll(false)}
            >
              {t('Weniger anzeigen')}
            </button>
          )}
        </>
      )}
    </div>
  )
}
