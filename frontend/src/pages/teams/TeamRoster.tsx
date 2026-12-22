// Kader einer Mannschaft: Liste mit Rolle, Rückennummer und Position, Mitglieder suchen und
// aufnehmen, Kaderplatz ändern oder austragen. Gemeinsam für die Verwaltung und für Trainer im
// Mitgliederbereich; die Aufrufe an den Server kommen von außen.
import { useEffect, useState, type FormEvent } from 'react'
import type {
  Candidate,
  Choice,
  MemberInput,
  StaffCandidate,
  TeamMemberRow,
} from '../../api/teams.ts'
import { confirmDialog } from '../../components/dialog.ts'
import { EmptyList } from '../../components/EmptyList.tsx'
import { Modal } from '../../components/Modal.tsx'
import { useRowSearch } from '../../components/RowSearch.tsx'
import { useRowSort } from '../../components/RowSort.tsx'
import { errorMessage } from '../../components/forms.ts'
import { Alert, Field, SelectField } from '../../components/ui.tsx'
import { t } from '../../i18n/index.ts'
import { HiddenTh } from '../../components/HiddenTh.tsx'

export interface RosterActions {
  search: (q: string) => Promise<{ members: Candidate[]; staff?: StaffCandidate[] }>
  add: (data: MemberInput) => Promise<unknown>
  update: (member: number, data: MemberInput) => Promise<unknown>
  remove: (member: number) => Promise<unknown>
}

export function TeamRoster({
  members,
  roles,
  canManage,
  actions,
  onChanged,
}: {
  members: TeamMemberRow[]
  roles: Choice[]
  canManage: boolean
  actions: RosterActions
  onChanged: () => void | Promise<void>
}) {
  const [editing, setEditing] = useState<TeamMemberRow | null>(null)
  const [problem, setProblem] = useState('')
  const showYear = members.some((m) => m.birth_year !== undefined)
  const search = useRowSearch(
    members,
    (m) => `${m.name} ${m.role_label} ${m.number} ${m.position}`,
    t('Kader'),
  )
  const sorting = useRowSort(search.shown, {
    name: (m) => m.name,
    role: (m) => m.role_label,
    number: (m) => Number(m.number) || 999,
  })

  async function remove(row: TeamMemberRow) {
    const yes = await confirmDialog({
      title: t('Aus dem Kader austragen?'),
      message: t('„{name}“ steht danach nicht mehr im Kader.', { name: row.name }),
      confirmLabel: t('Austragen'),
      danger: true,
      final: false,
    })
    if (!yes) return
    setProblem('')
    try {
      await actions.remove(row.id)
      await onChanged()
    } catch (err) {
      setProblem(errorMessage(err))
    }
  }

  return (
    <div className="stack-sm">
      {members.length === 0 ? (
        <EmptyList title={t('Noch niemand im Kader.')} canAdd={false} />
      ) : (
        <>
          {members.length > 8 && search.field}
          <table className="table">
            <thead>
              <tr>
                {sorting.head('number', t('Nr.'), { className: 'num' })}
                {sorting.head('name', t('Name'))}
                {sorting.head('role', t('Rolle'))}
                <th>{t('Position')}</th>
                {showYear && <th className="num">{t('Jahrgang')}</th>}
                {canManage && <HiddenTh />}
              </tr>
            </thead>
            <tbody>
              {sorting.rows.map((m) => (
                <tr key={m.id}>
                  <td className="num">{m.number}</td>
                  <td>{m.name}</td>
                  <td>{m.role_label}</td>
                  <td>{m.position}</td>
                  {showYear && <td className="num">{m.birth_year ?? ''}</td>}
                  {canManage && (
                    <td className="actions">
                      <span className="button-row">
                        <button
                          type="button"
                          className="button button-ghost"
                          onClick={() => setEditing(m)}
                        >
                          {t('Bearbeiten')}
                        </button>
                        {/* Trainer im Mitgliederbereich tragen sich nicht selbst aus */}
                        {!m.me && (
                          <button
                            type="button"
                            className="button button-ghost"
                            onClick={() => void remove(m)}
                          >
                            {t('Austragen')}
                          </button>
                        )}
                      </span>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </>
      )}
      {problem && <Alert kind="error">{problem}</Alert>}
      {canManage && <AddMember roles={roles} actions={actions} onAdded={onChanged} />}
      {editing && (
        <MemberDialog
          row={editing}
          roles={roles}
          onClose={() => setEditing(null)}
          onSave={async (data) => {
            await actions.update(editing.id, data)
            setEditing(null)
            await onChanged()
          }}
        />
      )}
    </div>
  )
}

function AddMember({
  roles,
  actions,
  onAdded,
}: {
  roles: Choice[]
  actions: RosterActions
  onAdded: () => void | Promise<void>
}) {
  const [term, setTerm] = useState('')
  const [found, setFound] = useState<Candidate[]>([])
  const [staff, setStaff] = useState<StaffCandidate[]>([])
  const [role, setRole] = useState('player')
  const [problem, setProblem] = useState('')

  useEffect(() => {
    if (term.trim().length < 2) return
    let current = true
    const timer = window.setTimeout(() => {
      actions
        .search(term)
        .then((r) => {
          if (!current) return
          setFound(r.members)
          setStaff(r.staff ?? [])
        })
        .catch(() => {})
    }, 250)
    return () => {
      current = false
      window.clearTimeout(timer)
    }
  }, [term, actions])

  async function add(who: Pick<MemberInput, 'membership' | 'employment'>) {
    setProblem('')
    try {
      await actions.add({ ...who, role: role as MemberInput['role'] })
      setTerm('')
      setFound([])
      setStaff([])
      await onAdded()
    } catch (err) {
      setProblem(errorMessage(err))
    }
  }

  return (
    <div className="stack-sm">
      <div className="grid-2">
        <Field
          label={t('Mitglied in den Kader aufnehmen')}
          value={term}
          onChange={(e) => setTerm(e.target.value)}
          placeholder={t('Name oder Mitgliedsnummer')}
          autoComplete="off"
        />
        <SelectField label={t('als')} value={role} onChange={(e) => setRole(e.target.value)}>
          {roles.map((r) => (
            <option key={r.value} value={r.value}>
              {r.label}
            </option>
          ))}
        </SelectField>
      </div>
      {term.trim().length >= 2 && found.length > 0 && (
        <ul className="plain-list">
          {found.map((c) => (
            <li key={c.membership}>
              {c.name}
              {c.birth_year && <span className="muted small"> · {c.birth_year}</span>}
              {c.in_team ? (
                <span className="muted small"> · {t('schon im Kader')}</span>
              ) : (
                <button
                  type="button"
                  className="button button-ghost"
                  onClick={() => void add({ membership: c.membership })}
                >
                  {t('In den Kader')}
                </button>
              )}
            </li>
          ))}
        </ul>
      )}
      {term.trim().length >= 2 && staff.length > 0 && (
        <>
          <h4>{t('Mitarbeitende')}</h4>
          {role === 'player' && (
            <p className="muted small">
              {t(
                'Mitarbeitende ohne Mitgliedschaft leiten nur. Wähle dafür bei „als“ eine andere Rolle.',
              )}
            </p>
          )}
          <ul className="plain-list">
            {staff.map((c) => (
              <li key={c.employment}>
                {c.name}
                {c.activity && <span className="muted small"> · {c.activity}</span>}
                {c.in_team ? (
                  <span className="muted small"> · {t('schon im Kader')}</span>
                ) : (
                  role !== 'player' && (
                    <button
                      type="button"
                      className="button button-ghost"
                      onClick={() => void add({ employment: c.employment })}
                    >
                      {t('In den Kader')}
                    </button>
                  )
                )}
              </li>
            ))}
          </ul>
        </>
      )}
      {problem && <Alert kind="error">{problem}</Alert>}
    </div>
  )
}

function MemberDialog({
  row,
  roles,
  onClose,
  onSave,
}: {
  row: TeamMemberRow
  roles: Choice[]
  onClose: () => void
  onSave: (data: MemberInput) => Promise<void>
}) {
  const [role, setRole] = useState<string>(row.role)
  const [number, setNumber] = useState(row.number)
  const [position, setPosition] = useState(row.position)
  const [problem, setProblem] = useState('')
  const [busy, setBusy] = useState(false)

  async function submit(e: FormEvent) {
    e.preventDefault()
    setBusy(true)
    setProblem('')
    try {
      await onSave({
        role: role as MemberInput['role'],
        number: number.trim(),
        position: position.trim(),
      })
    } catch (err) {
      setProblem(errorMessage(err))
    } finally {
      setBusy(false)
    }
  }

  return (
    <Modal title={row.name} onClose={onClose}>
      <form onSubmit={submit} className="stack-sm">
        <SelectField label={t('Rolle')} value={role} onChange={(e) => setRole(e.target.value)}>
          {roles.map((r) => (
            <option key={r.value} value={r.value}>
              {r.label}
            </option>
          ))}
        </SelectField>
        <div className="grid-2">
          <Field
            label={t('Rückennummer')}
            value={number}
            onChange={(e) => setNumber(e.target.value)}
            maxLength={3}
            inputMode="numeric"
          />
          <Field
            label={t('Position')}
            value={position}
            onChange={(e) => setPosition(e.target.value)}
            maxLength={40}
            placeholder={t('z. B. Tor, Abwehr, Rückraum')}
          />
        </div>
        {problem && <Alert kind="error">{problem}</Alert>}
        <div className="button-row">
          <button type="submit" className="button button-primary" disabled={busy}>
            {t('Speichern')}
          </button>
          <button type="button" className="button button-ghost" onClick={onClose}>
            {t('Abbrechen')}
          </button>
        </div>
      </form>
    </Modal>
  )
}
