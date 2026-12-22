// Trainingsgruppen über eine Saison und Übungsleiterstunden (Lückenliste 06.12.2026, Punkt 3;
// docs/training.md).
import { useState } from 'react'
import type { FormEvent } from 'react'
import { trainingApi } from '../../api/training.ts'
import type { GroupDetail, GroupDraft, SessionKind, TrainingGroup } from '../../api/training.ts'
import { confirmDialog } from '../../components/dialog.ts'
import { EmptyList } from '../../components/EmptyList.tsx'
import { Modal } from '../../components/Modal.tsx'
import { useRowSearch } from '../../components/RowSearch.tsx'
import { useRowSort } from '../../components/RowSort.tsx'
import { errorMessage, formatDate, useAutoSave, useForm, useLoad } from '../../components/forms.ts'
import {
  Alert,
  Checkbox,
  Field,
  LoadError,
  Loading,
  SaveStatus,
  SelectField,
} from '../../components/ui.tsx'
import { formatEuro } from '../../i18n/format.ts'
import { t } from '../../i18n/index.ts'
import { LeaderPayout } from './LeaderPayout.tsx'
import { weekdayLabel } from './weekday.ts'

function isoDate(d: Date) {
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
}

/** Saison als Vorschlag: ab heute bis Ende Juni des nächsten Sommers */
function seasonGuess(): Pick<GroupDraft, 'season_start' | 'season_end'> {
  const now = new Date()
  const endYear = now.getMonth() >= 6 ? now.getFullYear() + 1 : now.getFullYear()
  return { season_start: isoDate(now), season_end: `${endYear}-06-30` }
}

function emptyDraft(): GroupDraft {
  return {
    name: '',
    description: '',
    kind: 'training',
    weekday: 1,
    starts_at: '18:00',
    ends_at: '19:30',
    location: '',
    hourly_rate: '',
    ...seasonGuess(),
  }
}

function draftOf(g: TrainingGroup): GroupDraft {
  return {
    name: g.name,
    description: g.description,
    kind: g.kind,
    weekday: g.weekday,
    starts_at: g.starts_at,
    ends_at: g.ends_at,
    location: g.location,
    season_start: g.season_start,
    season_end: g.season_end,
    hourly_rate: g.hourly_rate ?? '',
  }
}

export function Groups({ base }: { base: string }) {
  const [all, setAll] = useState(false)
  const { data, error, reload } = useLoad(() => trainingApi.groups(base, all), [base, all])
  const [open, setOpen] = useState<number | 'new' | null>(null)
  if (error) return <LoadError message={error} onRetry={reload} />
  if (!data) return <Loading />
  return (
    <div className="stack">
      <p className="muted">
        {t(
          'Eine Gruppe trainiert jede Woche am selben Tag zur selben Zeit, über eine Saison. Aus ihr legst du die Trainings an; ihre Übungsleiter zählen für die Übungsleiterstunden.',
        )}
      </p>
      {data.can_edit && (
        <div className="button-row">
          <button type="button" className="button button-primary" onClick={() => setOpen('new')}>
            {t('Neue Gruppe')}
          </button>
        </div>
      )}
      <Checkbox label={t('Auch abgelaufene Saisons zeigen')} checked={all} onChange={setAll} />
      {data.groups.length === 0 ? (
        <EmptyList
          title={t('Noch keine Trainingsgruppen.')}
          canAdd={data.can_edit}
          action={{ label: t('Neue Gruppe'), onClick: () => setOpen('new') }}
        >
          {t('Zum Beispiel Jugendtraining dienstags oder Übungsabend der Aktiven.')}
        </EmptyList>
      ) : (
        <GroupTable groups={data.groups} onOpen={setOpen} />
      )}
      {open !== null && (
        <GroupDialog
          base={base}
          id={open === 'new' ? null : open}
          onCreated={(id) => {
            setOpen(id)
            void reload()
          }}
          onClose={() => {
            setOpen(null)
            void reload()
          }}
        />
      )}
    </div>
  )
}

function GroupTable({ groups, onOpen }: { groups: TrainingGroup[]; onOpen: (id: number) => void }) {
  const search = useRowSearch(
    groups,
    (g) => [g.name, g.location, weekdayLabel(g.weekday)].join(' '),
    t('Gruppen'),
  )
  const sort = useRowSort(search.shown, {
    name: (g) => g.name,
    weekday: (g) => g.weekday * 10000 + Number(g.starts_at.replace(':', '')),
    season: (g) => g.season_start,
    members: (g) => g.members_count,
    sessions: (g) => g.sessions_count,
  })
  return (
    <>
      {search.field}
      <div className="table-wrap">
        <table className="table">
          <thead>
            <tr>
              {sort.head('name', t('Gruppe'))}
              {sort.head('weekday', t('Wann'))}
              {sort.head('season', t('Saison'))}
              {sort.head('members', t('Teilnehmer'), { className: 'num' })}
              {sort.head('sessions', t('Trainings'), { className: 'num' })}
            </tr>
          </thead>
          <tbody>
            {sort.rows.map((g) => (
              <tr key={g.id}>
                <td>
                  <button type="button" className="link-button" onClick={() => onOpen(g.id)}>
                    {g.name}
                  </button>
                  {g.location && <span className="muted small"> · {g.location}</span>}
                </td>
                <td>
                  {weekdayLabel(g.weekday)} {g.starts_at}–{g.ends_at}
                </td>
                <td>
                  {formatDate(g.season_start)} – {formatDate(g.season_end)}
                </td>
                <td className="num">
                  {g.members_count}
                  {g.leaders_count > 0 && (
                    <span className="muted small">
                      {' '}
                      {t('+ {n} Übungsleiter', { n: g.leaders_count })}
                    </span>
                  )}
                </td>
                <td className="num">{g.sessions_count}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  )
}

function GroupFields({
  values,
  set,
}: {
  values: GroupDraft
  set: <K extends keyof GroupDraft>(key: K, value: GroupDraft[K]) => void
}) {
  return (
    <div className="grid-2">
      <Field
        label={t('Bezeichnung')}
        value={values.name}
        required
        maxLength={200}
        onChange={(e) => set('name', e.target.value)}
      />
      <SelectField
        label={t('Art')}
        value={values.kind}
        onChange={(e) => set('kind', e.target.value as SessionKind)}
      >
        <option value="training">{t('Training')}</option>
        <option value="practice">{t('Übungsabend')}</option>
        <option value="rehearsal">{t('Probe')}</option>
        <option value="other">{t('Sonstiges')}</option>
      </SelectField>
      <SelectField
        label={t('Wochentag')}
        value={String(values.weekday)}
        onChange={(e) => set('weekday', Number(e.target.value))}
      >
        {[0, 1, 2, 3, 4, 5, 6].map((d) => (
          <option key={d} value={d}>
            {weekdayLabel(d)}
          </option>
        ))}
      </SelectField>
      <div className="grid-2">
        <Field
          label={t('Beginn')}
          type="time"
          value={values.starts_at}
          required
          onChange={(e) => set('starts_at', e.target.value)}
        />
        <Field
          label={t('Ende')}
          type="time"
          value={values.ends_at}
          required
          onChange={(e) => set('ends_at', e.target.value)}
        />
      </div>
      <Field
        label={t('Saisonbeginn')}
        type="date"
        value={values.season_start}
        required
        onChange={(e) => set('season_start', e.target.value)}
      />
      <Field
        label={t('Saisonende')}
        type="date"
        value={values.season_end}
        required
        onChange={(e) => set('season_end', e.target.value)}
      />
      <Field
        label={t('Ort (optional)')}
        value={values.location}
        maxLength={200}
        onChange={(e) => set('location', e.target.value)}
      />
      <Field
        label={t('Satz je Stunde für die Übungsleiter (optional)')}
        value={values.hourly_rate}
        inputMode="decimal"
        maxLength={7}
        hint={t('leer: nur Stunden zählen, kein Betrag')}
        onChange={(e) => set('hourly_rate', e.target.value)}
      />
      <Field
        label={t('Beschreibung (optional)')}
        value={values.description}
        maxLength={500}
        onChange={(e) => set('description', e.target.value)}
      />
    </div>
  )
}

function GroupDialog({
  base,
  id,
  onCreated,
  onClose,
}: {
  base: string
  id: number | null
  onCreated: (id: number) => void
  onClose: () => void
}) {
  const { data, error, reload } = useLoad(
    () => (id === null ? Promise.resolve(null) : trainingApi.group(base, id)),
    [base, id],
  )
  if (id === null) return <CreateGroup base={base} onCreated={onCreated} onClose={onClose} />
  return (
    <Modal title={data?.name ?? t('Gruppe')} onClose={onClose} guard={false}>
      {error ? (
        <LoadError message={error} onRetry={reload} />
      ) : !data ? (
        <Loading />
      ) : (
        <GroupView base={base} initial={data} onClose={onClose} />
      )}
    </Modal>
  )
}

function CreateGroup({
  base,
  onCreated,
  onClose,
}: {
  base: string
  onCreated: (id: number) => void
  onClose: () => void
}) {
  const form = useForm<GroupDraft>(emptyDraft())
  const create = (e: FormEvent) => {
    e.preventDefault()
    void form.submit(async () => {
      const made = await trainingApi.createGroup(base, form.values)
      onCreated(made.id)
    }, t('Gruppe angelegt.'))
  }
  return (
    <Modal title={t('Neue Gruppe')} onClose={onClose} guard>
      <form className="stack" onSubmit={create}>
        <GroupFields values={form.values} set={form.set} />
        {form.message?.kind === 'error' && <Alert kind="error">{form.message.text}</Alert>}
        {Object.values(form.errors).map((text) => (
          <Alert kind="error" key={text}>
            {text}
          </Alert>
        ))}
        <div className="button-row">
          <button type="submit" className="button button-primary" disabled={form.busy}>
            {t('Gruppe anlegen')}
          </button>
          <button type="button" className="button button-ghost" onClick={onClose}>
            {t('Abbrechen')}
          </button>
        </div>
      </form>
    </Modal>
  )
}

function GroupView({
  base,
  initial,
  onClose,
}: {
  base: string
  initial: GroupDetail
  onClose: () => void
}) {
  const [group, setGroup] = useState(initial)
  const [editing, setEditing] = useState(false)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [busy, setBusy] = useState(false)
  const [pick, setPick] = useState('')
  const [role, setRole] = useState<'member' | 'leader'>('member')
  const [from, setFrom] = useState(() =>
    initial.season_start > isoDate(new Date()) ? initial.season_start : isoDate(new Date()),
  )
  const [to, setTo] = useState(initial.season_end)
  const run = async (action: () => Promise<GroupDetail>, done?: (g: GroupDetail) => string) => {
    setBusy(true)
    setError('')
    setNotice('')
    try {
      const next = await action()
      setGroup(next)
      if (done) setNotice(done(next))
    } catch (err) {
      setError(errorMessage(err))
    } finally {
      setBusy(false)
    }
  }
  const remove = async () => {
    const yes = await confirmDialog({
      title: t('Gruppe löschen?'),
      message: t(
        'Die angelegten Trainings bleiben mit ihrer Anwesenheit als einzelne Trainings erhalten.',
      ),
      confirmLabel: t('Löschen'),
      final: false,
    })
    if (!yes) return
    try {
      await trainingApi.removeGroup(base, group.id)
      onClose()
    } catch (err) {
      setError(errorMessage(err))
    }
  }
  const inGroup = new Set(group.members.map((m) => m.membership))
  const free = (group.candidates ?? []).filter((c) => !inGroup.has(c.membership))
  const staff = group.staff_leaders ?? []
  const freeStaff = (group.staff_candidates ?? []).filter(
    (c) => !staff.some((s) => s.employment === c.employment),
  )
  // Auswahl „m<Mitglied>“ oder „e<Beschäftigung>“; Mitarbeitende leiten nur
  const staffPicked = pick.startsWith('e')
  const leaders = group.members.filter((m) => m.role === 'leader')
  const members = group.members.filter((m) => m.role === 'member')
  return (
    <div className="stack">
      <p className="muted">
        {[
          `${weekdayLabel(group.weekday)} ${group.starts_at}–${group.ends_at}`,
          `${formatDate(group.season_start)} – ${formatDate(group.season_end)}`,
          group.location,
          group.hourly_rate
            ? t('{rate} je Stunde', { rate: formatEuro(Number(group.hourly_rate)) })
            : '',
        ]
          .filter(Boolean)
          .join(' · ')}
      </p>
      {group.description && <p>{group.description}</p>}
      {error && <Alert kind="error">{error}</Alert>}
      {notice && <Alert kind="success">{notice}</Alert>}
      {group.can_edit && editing && (
        <EditGroup base={base} group={group} onSaved={setGroup} onDone={() => setEditing(false)} />
      )}
      {group.can_edit && !editing && (
        <div className="button-row">
          <button
            type="button"
            className="button button-secondary"
            onClick={() => setEditing(true)}
          >
            {t('Bearbeiten')}
          </button>
          <button type="button" className="button button-danger" onClick={() => void remove()}>
            {t('Löschen')}
          </button>
        </div>
      )}
      <h3>{t('Übungsleiter')}</h3>
      <MemberList
        rows={leaders}
        canEdit={group.can_edit}
        busy={busy}
        empty={staff.length ? '' : t('Noch keine Übungsleiter.')}
        onRemove={(m) => void run(() => trainingApi.setGroupMember(base, group.id, m, ''))}
      />
      {staff.length > 0 && (
        <ul className="plain-list">
          {staff.map((s) => (
            <li key={s.employment}>
              {s.name}
              <span className="muted small">
                {' '}
                · {s.active ? s.activity || t('Mitarbeitende') : t('Beschäftigung beendet')}
              </span>{' '}
              {group.can_edit && (
                <button
                  type="button"
                  className="button button-ghost"
                  disabled={busy}
                  onClick={() =>
                    void run(() => trainingApi.setGroupStaff(base, group.id, s.employment, ''))
                  }
                >
                  {t('Austragen')}
                </button>
              )}
            </li>
          ))}
        </ul>
      )}
      <h3>{t('Teilnehmer: {n}', { n: members.length })}</h3>
      <MemberList
        rows={members}
        canEdit={group.can_edit}
        busy={busy}
        empty={t('Noch keine Teilnehmer.')}
        onRemove={(m) => void run(() => trainingApi.setGroupMember(base, group.id, m, ''))}
      />
      {group.can_edit && (
        <form
          className="button-row"
          onSubmit={(e) => {
            e.preventDefault()
            if (!pick) return
            const id = Number(pick.slice(1))
            void run(() =>
              staffPicked
                ? trainingApi.setGroupStaff(base, group.id, id, 'leader')
                : trainingApi.setGroupMember(base, group.id, id, role),
            )
            setPick('')
          }}
        >
          <SelectField
            label={freeStaff.length ? t('Person') : t('Mitglied')}
            value={pick}
            onChange={(e) => setPick(e.target.value)}
          >
            <option value="">{t('Bitte wählen')}</option>
            {free.map((c) => (
              <option key={c.membership} value={`m${c.membership}`}>
                {c.name}
              </option>
            ))}
            {freeStaff.length > 0 && (
              <optgroup label={t('Mitarbeitende')}>
                {freeStaff.map((c) => (
                  <option key={c.employment} value={`e${c.employment}`}>
                    {[c.name, c.activity].filter(Boolean).join(', ')}
                  </option>
                ))}
              </optgroup>
            )}
          </SelectField>
          <SelectField
            label={t('als')}
            value={staffPicked ? 'leader' : role}
            disabled={staffPicked}
            onChange={(e) => setRole(e.target.value as 'member' | 'leader')}
          >
            <option value="member">{t('Teilnehmer')}</option>
            <option value="leader">{t('Übungsleiter')}</option>
          </SelectField>
          <button type="submit" className="button button-secondary" disabled={busy || !pick}>
            {t('Aufnehmen')}
          </button>
        </form>
      )}
      <h3>{t('Trainings anlegen')}</h3>
      <p className="muted small">
        {t(
          'Legt jede Woche am {day} ein Training an, nur innerhalb der Saison. Schon vorhandene Tage bleiben, wie sie sind. Bisher: {n} Trainings.',
          { day: weekdayLabel(group.weekday), n: group.sessions_count },
        )}
      </p>
      {group.can_edit && (
        <form
          className="training-filter"
          onSubmit={(e) => {
            e.preventDefault()
            void run(
              () => trainingApi.generate(base, group.id, from, to),
              (g) => t('{n} Trainings angelegt.', { n: g.created ?? 0 }),
            )
          }}
        >
          <Field
            label={t('Von')}
            type="date"
            value={from}
            onChange={(e) => setFrom(e.target.value)}
          />
          <Field label={t('Bis')} type="date" value={to} onChange={(e) => setTo(e.target.value)} />
          <button type="submit" className="button button-primary" disabled={busy}>
            {t('Trainings anlegen')}
          </button>
        </form>
      )}
    </div>
  )
}

function MemberList({
  rows,
  canEdit,
  busy,
  empty,
  onRemove,
}: {
  rows: GroupDetail['members']
  canEdit: boolean
  busy: boolean
  empty: string
  onRemove: (membership: number) => void
}) {
  if (rows.length === 0 && !empty) return null
  if (rows.length === 0) return <p className="muted small">{empty}</p>
  return (
    <ul className="plain-list">
      {rows.map((m) => (
        <li key={m.membership}>
          {m.name}{' '}
          {canEdit && (
            <button
              type="button"
              className="button button-ghost"
              disabled={busy}
              onClick={() => onRemove(m.membership)}
            >
              {t('Austragen')}
            </button>
          )}
        </li>
      ))}
    </ul>
  )
}

function EditGroup({
  base,
  group,
  onSaved,
  onDone,
}: {
  base: string
  group: GroupDetail
  onSaved: (g: GroupDetail) => void
  onDone: () => void
}) {
  const form = useForm<GroupDraft>(draftOf(group))
  const auto = useAutoSave(form, (changes) => trainingApi.updateGroup(base, group.id, changes), {
    version: group.version,
    onSaved: (result) => onSaved(result as GroupDetail),
  })
  return (
    <form
      className="stack"
      onSubmit={(e) => {
        e.preventDefault()
        void auto.flush().then((ok) => ok && onDone())
      }}
    >
      <GroupFields values={form.values} set={form.set} />
      <p className="muted small">
        {t(
          'Änderungen gelten für Trainings, die du danach anlegst; angelegte bleiben, wie sie sind.',
        )}
      </p>
      {auto.state !== 'idle' && <SaveStatus auto={auto} />}
      {Object.values(form.errors).map((text) => (
        <Alert kind="error" key={text}>
          {text}
        </Alert>
      ))}
      <div className="button-row">
        <button type="submit" className="button button-secondary">
          {t('Schließen')}
        </button>
      </div>
    </form>
  )
}

function yearStart() {
  return `${new Date().getFullYear()}-01-01`
}

/** ``payoutOrg``: Verein, in dem die Person Aufwandsvergütungen anlegen darf (Kasse) */
export function LeaderHoursView({ base, payoutOrg }: { base: string; payoutOrg?: number | null }) {
  const [von, setVon] = useState(yearStart)
  const [bis, setBis] = useState(() => isoDate(new Date()))
  const { data, error, reload } = useLoad(
    () => trainingApi.leaderHours(base, von, bis),
    [base, von, bis],
  )
  const rows = data?.people ?? []
  const search = useRowSearch(rows, (r) => r.name, t('Übungsleiter'))
  const sort = useRowSort(search.shown, {
    name: (r) => r.name,
    sessions: (r) => r.sessions,
    hours: (r) => r.hours,
    amount: (r) => Number(r.amount),
  })
  return (
    <div className="stack">
      <p className="muted">
        {t(
          'Wer im Zeitraum wie viele Trainings geleitet hat, mit Stunden und, wenn die Gruppe einen Satz hat, dem Betrag. Ausgefallene Trainings zählen nicht. Mit „Auszahlung anlegen“ entsteht daraus je Person eine Aufwandsvergütung in den Auslagen.',
        )}
      </p>
      <div className="training-filter">
        <Field label={t('Von')} type="date" value={von} onChange={(e) => setVon(e.target.value)} />
        <Field label={t('Bis')} type="date" value={bis} onChange={(e) => setBis(e.target.value)} />
      </div>
      {error ? (
        <LoadError message={error} onRetry={reload} />
      ) : !data ? (
        <Loading />
      ) : rows.length === 0 ? (
        <p className="muted">
          {t('Im Zeitraum hat niemand ein Training geleitet, das einer Person zugeordnet ist.')}
        </p>
      ) : (
        <>
          <p role="status">
            {t('Zusammen {hours} Stunden, {amount}.', {
              hours: data.total_hours.toLocaleString(),
              amount: formatEuro(Number(data.total_amount)),
            })}{' '}
            <span className="muted small">
              {t('Übungsleiterfreibetrag je Person und Jahr: {limit}.', {
                limit: formatEuro(Number(data.trainer_limit)),
              })}
            </span>
          </p>
          {search.field}
          <div className="table-wrap">
            <table className="table">
              <thead>
                <tr>
                  {sort.head('name', t('Name'))}
                  {sort.head('sessions', t('Trainings'), { className: 'num' })}
                  {sort.head('hours', t('Stunden'), { className: 'num' })}
                  {sort.head('amount', t('Betrag'), { className: 'num' })}
                </tr>
              </thead>
              <tbody>
                {sort.rows.map((r) => (
                  <tr key={r.membership ?? `e${r.employment}`}>
                    <td>
                      {r.name}
                      {r.employment && <span className="muted small"> · {t('Mitarbeitende')}</span>}
                    </td>
                    <td className="num">{r.sessions}</td>
                    <td className="num">{r.hours.toLocaleString()}</td>
                    <td className="num">{formatEuro(Number(r.amount))}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {payoutOrg ? <LeaderPayout orgId={payoutOrg} data={data} /> : null}
        </>
      )}
    </div>
  )
}
