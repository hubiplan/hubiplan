// Kurs (Anmeldung an einer Terminserie): Anwesenheit je Kurstag abhaken und je Person zählen.
import { useState } from 'react'
import type { CalendarBase } from '../../api/events.ts'
import { registrationApi } from '../../api/registrations.ts'
import type { CourseList } from '../../api/registrations.ts'
import { errorMessage, useLoad } from '../forms.ts'
import { Alert, Checkbox, Loading, SelectField } from '../ui.tsx'
import { CourseLeaders } from './CourseLeaders.tsx'
import { formatDay } from './time.ts'
import { t } from '../../i18n/index.ts'

export function CoursePanel({ base, eventId }: { base: CalendarBase; eventId: number }) {
  const { data, error, setData } = useLoad(
    () => registrationApi.course(base, eventId),
    [base, eventId],
  )
  if (error) return <Alert kind="error">{error}</Alert>
  if (!data) return <Loading />
  return (
    <div className="stack">
      {data.leaders && (
        <CourseLeaders base={base} eventId={eventId} data={data} onSaved={setData} />
      )}
      <CourseDays
        data={data}
        save={async (day, present) =>
          setData(await registrationApi.setCourseDay(base, eventId, { day, present }))
        }
      />
    </div>
  )
}

/** Kurstag wählen und Anwesenheit abhaken; auch für die Kursleitung unter „Meine Leitung“ */
export function CourseDays({
  data,
  save,
}: {
  data: CourseList
  save: (day: string, present: number[]) => Promise<void>
}) {
  const [day, setDay] = useState(data.today ?? data.days[0] ?? '')
  const [busy, setBusy] = useState(false)
  const [problem, setProblem] = useState<string | null>(null)
  const future = day > data.date_today
  const total = data.days.length

  async function toggle(id: number, value: boolean) {
    const present = data.participants
      .filter((p) => (p.id === id ? value : p.attended.includes(day)))
      .map((p) => p.id)
    setBusy(true)
    setProblem(null)
    try {
      await save(day, present)
    } catch (err) {
      setProblem(errorMessage(err))
    } finally {
      setBusy(false)
    }
  }

  if (!total) return <p className="muted">{t('Der Kurs hat keine Kurstage.')}</p>
  return (
    <div className="stack">
      <p className="muted small">
        {t('{n} Kurstage vom {start} bis {end}.', {
          n: total,
          start: formatDay(data.days[0], false),
          end: formatDay(data.days[total - 1], false),
        })}
      </p>
      <SelectField label={t('Kurstag')} value={day} onChange={(e) => setDay(e.target.value)}>
        {data.days.map((d) => (
          <option key={d} value={d}>
            {formatDay(d, false)}
          </option>
        ))}
      </SelectField>
      {problem && <Alert kind="error">{problem}</Alert>}
      {future && <p className="muted small">{t('Anwesenheit gibt es erst am Kurstag.')}</p>}
      {data.participants.length === 0 ? (
        <p className="muted">{t('Noch keine Teilnehmenden.')}</p>
      ) : (
        <ul className="plain-list">
          {data.participants.map((p) => (
            <li key={p.id}>
              <Checkbox
                label={p.name}
                hint={t('{n} von {total} Kurstagen', { n: p.count, total })}
                checked={p.attended.includes(day)}
                disabled={!data.can_edit || future}
                busy={busy}
                onChange={(value) => void toggle(p.id, value)}
              />
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
