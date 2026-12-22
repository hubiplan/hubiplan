// Kursleitung eintragen: Mitglieder und Mitarbeitende. Wer hier steht, führt die Anwesenheit des
// Kurses unter „Meine Leitung“, ohne eigene Rolle in der Verwaltung.
import { useEffect, useState } from 'react'
import type { CalendarBase } from '../../api/events.ts'
import { registrationApi } from '../../api/registrations.ts'
import type { CourseList } from '../../api/registrations.ts'
import { errorMessage } from '../forms.ts'
import { Alert, Field } from '../ui.tsx'
import { t } from '../../i18n/index.ts'

type Choices = Awaited<ReturnType<typeof registrationApi.courseLeaderChoices>>

export function CourseLeaders({
  base,
  eventId,
  data,
  onSaved,
}: {
  base: CalendarBase
  eventId: number
  data: CourseList
  onSaved: (next: CourseList) => void
}) {
  const members = data.leaders ?? []
  const staff = data.staff_leaders ?? []
  const [term, setTerm] = useState('')
  const [choices, setChoices] = useState<Choices>({ members: [], staff: [] })
  const [busy, setBusy] = useState(false)
  const [problem, setProblem] = useState('')
  const searching = term.trim().length >= 2

  useEffect(() => {
    if (!data.can_edit || !searching) return
    let current = true
    const timer = window.setTimeout(() => {
      registrationApi
        .courseLeaderChoices(base, eventId, term.trim())
        .then((found) => current && setChoices(found))
        .catch((err) => current && setProblem(errorMessage(err)))
    }, 250)
    return () => {
      current = false
      window.clearTimeout(timer)
    }
  }, [base, eventId, term, searching, data.can_edit])

  async function save(nextMembers: number[], nextStaff: number[]) {
    setBusy(true)
    setProblem('')
    try {
      onSaved(
        await registrationApi.setCourseLeaders(base, eventId, {
          members: nextMembers,
          staff: nextStaff,
        }),
      )
      setTerm('')
    } catch (err) {
      setProblem(errorMessage(err))
    } finally {
      setBusy(false)
    }
  }

  const memberIds = members.map((m) => m.membership)
  const staffIds = staff.map((s) => s.employment)
  const needle = term.trim().toLocaleLowerCase()
  const freeMembers = choices.members.filter((m) => !memberIds.includes(m.membership))
  const freeStaff = choices.staff.filter(
    (s) => !staffIds.includes(s.employment) && s.name.toLocaleLowerCase().includes(needle),
  )
  const removeButton = (name: string, action: () => void) =>
    data.can_edit && (
      <button
        type="button"
        className="button button-ghost"
        disabled={busy}
        aria-label={t('{name} aus der Kursleitung entfernen', { name })}
        onClick={action}
      >
        {t('Entfernen')}
      </button>
    )
  return (
    <section className="stack-sm">
      <h3>{t('Kursleitung')}</h3>
      {members.length + staff.length === 0 ? (
        <p className="muted small">{t('Noch keine Kursleitung eingetragen.')}</p>
      ) : (
        <ul className="plain-list">
          {members.map((m) => (
            <li key={`m${m.membership}`}>
              {m.name}{' '}
              {removeButton(
                m.name,
                () =>
                  void save(
                    memberIds.filter((id) => id !== m.membership),
                    staffIds,
                  ),
              )}
            </li>
          ))}
          {staff.map((s) => (
            <li key={`e${s.employment}`}>
              {s.name}
              <span className="muted small">
                {' '}
                · {s.active ? s.activity || t('Mitarbeitende') : t('Beschäftigung beendet')}
              </span>{' '}
              {removeButton(
                s.name,
                () =>
                  void save(
                    memberIds,
                    staffIds.filter((id) => id !== s.employment),
                  ),
              )}
            </li>
          ))}
        </ul>
      )}
      {data.can_edit && (
        <Field
          label={t('Kursleitung hinzufügen')}
          value={term}
          autoComplete="off"
          hint={t(
            'Die Kursleitung führt die Anwesenheit unter „Meine Leitung“ und sieht nur die Namen der Teilnehmenden.',
          )}
          onChange={(e) => setTerm(e.target.value)}
        />
      )}
      {searching && freeMembers.length + freeStaff.length > 0 && (
        <ul className="plain-list">
          {freeMembers.map((m) => (
            <li key={`m${m.membership}`}>
              {m.name}{' '}
              <button
                type="button"
                className="button button-ghost"
                disabled={busy}
                onClick={() => void save([...memberIds, m.membership], staffIds)}
              >
                {t('Hinzufügen')}
              </button>
            </li>
          ))}
          {freeStaff.map((s) => (
            <li key={`e${s.employment}`}>
              {s.name}
              <span className="muted small"> · {s.activity || t('Mitarbeitende')}</span>{' '}
              <button
                type="button"
                className="button button-ghost"
                disabled={busy}
                onClick={() => void save(memberIds, [...staffIds, s.employment])}
              >
                {t('Hinzufügen')}
              </button>
            </li>
          ))}
        </ul>
      )}
      {problem && <Alert kind="error">{problem}</Alert>}
    </section>
  )
}
