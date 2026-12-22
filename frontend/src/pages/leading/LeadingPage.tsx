// „Meine Leitung“: Trainings, Kurse, Mannschaften und Dienste, denen das Konto zugeordnet ist.
// Die Zuordnung ist das Recht; eine Rolle in der Verwaltung braucht es dafür nicht
// (docs/mitarbeitende.md). Mitglieder finden Mannschaften und Dienste unter „Mein Bereich“.
import { useState } from 'react'
import { leadingApi } from '../../api/leading.ts'
import type { LedCourseRow } from '../../api/leading.ts'
import type { MyDuty } from '../../api/helpers.ts'
import type { LeadingEntry } from '../../api/portal.ts'
import type { LedTrainings, TrainingSession } from '../../api/training.ts'
import { CourseDays } from '../../components/calendar/Course.tsx'
import { formatDay, shortDay, today } from '../../components/calendar/time.ts'
import { formatDate, useLoad } from '../../components/forms.ts'
import { Modal } from '../../components/Modal.tsx'
import { PageHeader } from '../../components/PageHeader.tsx'
import { EmptyState, LoadError, Loading } from '../../components/ui.tsx'
import { t } from '../../i18n/index.ts'
import { useOrg } from '../../org/OrgContext.tsx'
import { timeText } from '../helpers/helpersHelpers.ts'
import { PortalTeams } from '../portal/PortalTeams.tsx'
import { SessionDialog } from '../training/SessionDialog.tsx'
import { weekdayLabel } from '../training/weekday.ts'

export function LeadingPage() {
  const { leading, loading } = useOrg()
  if (loading) return <Loading />
  return (
    <section className="stack">
      <PageHeader
        name={t('Meine Leitung')}
        subtitle={t('Trainings, Kurse, Mannschaften und Dienste, die du leitest.')}
      />
      {leading.length === 0 && <NothingLed />}
      {leading.map((entry) => (
        <LeadingUnit key={`${entry.kind}${entry.id}`} entry={entry} />
      ))}
    </section>
  )
}

function NothingLed() {
  return (
    <EmptyState title={t('Noch nichts zugeordnet')}>
      {t(
        'Du leitest gerade kein Training, keinen Kurs und keine Mannschaft. Das trägt der Verein ein.',
      )}
    </EmptyState>
  )
}

function LeadingUnit({ entry }: { entry: LeadingEntry }) {
  const has = (area: LeadingEntry['areas'][number]) => entry.areas.includes(area)
  return (
    <section className="stack">
      <h2>{[entry.org_name, entry.activity].filter(Boolean).join(' · ')}</h2>
      {entry.areas.length === 0 && <NothingLed />}
      {has('training') && <LedTraining base={entry.base} />}
      {has('courses') && <LedCourses base={entry.base} />}
      {has('teams') && <PortalTeams accessId={entry.base} />}
      {has('helpers') && <LedDuties base={entry.base} />}
    </section>
  )
}

function LedTraining({ base }: { base: string }) {
  const { data, error, reload } = useLoad(() => leadingApi.trainings(base), [base])
  const [open, setOpen] = useState<number | null>(null)
  if (error) return <LoadError message={error} onRetry={reload} />
  if (!data) return <Loading />
  const day = today()
  // Die Liste kommt neueste zuerst: kommende aufsteigend, vergangene wie geliefert
  const next = data.sessions
    .filter((s) => s.date >= day)
    .sort((a, b) => `${a.date}${a.starts_at}`.localeCompare(`${b.date}${b.starts_at}`))
  const past = data.sessions.filter((s) => s.date < day)
  return (
    <section className="card stack-sm">
      <h3>{t('Training')}</h3>
      {data.groups.length > 0 && <LedGroups groups={data.groups} />}
      <SessionList
        title={t('Heute und demnächst')}
        rows={next}
        empty={t('Kein Training in den nächsten 30 Tagen.')}
        onOpen={setOpen}
      />
      {past.length > 0 && (
        <details>
          <summary>{t('Vergangene Trainings: {n}', { n: past.length })}</summary>
          <SessionList title="" rows={past} empty="" onOpen={setOpen} />
        </details>
      )}
      {open !== null && (
        <SessionDialog
          base={leadingApi.trainingBase(base)}
          id={open}
          attendanceOnly
          options={{ ...data, can_edit: false, events: [] }}
          onClose={() => {
            setOpen(null)
            void reload()
          }}
        />
      )}
    </section>
  )
}

function LedGroups({ groups }: { groups: LedTrainings['groups'] }) {
  return (
    <ul className="plain-list">
      {groups.map((g) => (
        <li key={g.id}>
          <strong>{g.name}</strong>
          <span className="muted small">
            {' '}
            ·{' '}
            {[
              `${weekdayLabel(g.weekday)} ${g.starts_at}–${g.ends_at}`,
              g.department_name,
              g.location,
            ]
              .filter(Boolean)
              .join(' · ')}
          </span>
        </li>
      ))}
    </ul>
  )
}

function SessionList({
  title,
  rows,
  empty,
  onOpen,
}: {
  title: string
  rows: TrainingSession[]
  empty: string
  onOpen: (id: number) => void
}) {
  return (
    <>
      {title && <h4>{title}</h4>}
      {rows.length === 0 ? (
        <p className="muted">{empty}</p>
      ) : (
        <ul className="plain-list">
          {rows.map((s) => (
            <li key={s.id}>
              <button type="button" className="link-button" onClick={() => onOpen(s.id)}>
                {[formatDate(s.date), s.starts_at, s.title].filter(Boolean).join(' · ')}
              </button>
              <span className="muted small">
                {' '}
                ·{' '}
                {s.cancelled
                  ? t('Fällt aus')
                  : [s.location, t('{n} anwesend', { n: s.count })].filter(Boolean).join(' · ')}
              </span>
            </li>
          ))}
        </ul>
      )}
    </>
  )
}

function LedCourses({ base }: { base: string }) {
  const { data, error, reload } = useLoad(() => leadingApi.courses(base), [base])
  const [open, setOpen] = useState<LedCourseRow | null>(null)
  if (error) return <LoadError message={error} onRetry={reload} />
  if (!data) return <Loading />
  return (
    <section className="card stack-sm">
      <h3>{t('Kurse')}</h3>
      <ul className="plain-list">
        {data.courses.map((c) => (
          <li key={c.event}>
            <button type="button" className="link-button" onClick={() => setOpen(c)}>
              {c.title}
            </button>
            <span className="muted small">
              {' '}
              ·{' '}
              {[
                c.next_day
                  ? t('nächster Kurstag {date}', { date: formatDay(c.next_day, false) })
                  : t('alle Kurstage vorbei'),
                c.location,
              ]
                .filter(Boolean)
                .join(' · ')}
            </span>
          </li>
        ))}
      </ul>
      {open && (
        <Modal
          title={t('Anwesenheit im Kurs: {title}', { title: open.title })}
          guard={false}
          onClose={() => setOpen(null)}
        >
          <LedCourse base={base} event={open.event} />
        </Modal>
      )}
    </section>
  )
}

function LedCourse({ base, event }: { base: string; event: number }) {
  const { data, error, reload, setData } = useLoad(
    () => leadingApi.course(base, event),
    [base, event],
  )
  if (error) return <LoadError message={error} onRetry={reload} />
  if (!data) return <Loading />
  return (
    <CourseDays
      data={data}
      save={async (day, present) =>
        setData(await leadingApi.setCourseDay(base, event, day, present))
      }
    />
  )
}

function LedDuties({ base }: { base: string }) {
  const { data, error, reload } = useLoad(() => leadingApi.duties(base), [base])
  if (error) return <LoadError message={error} onRetry={reload} />
  if (!data) return <Loading />
  return (
    <section className="card stack-sm">
      <h3>{t('Meine Dienste')}</h3>
      <ul className="plain-list">
        {data.mine.map((m) => (
          <DutyRow key={m.id} duty={m} />
        ))}
      </ul>
    </section>
  )
}

function DutyRow({ duty }: { duty: MyDuty }) {
  return (
    <li>
      <strong>{duty.duty}</strong>
      {` · ${shortDay(duty.starts_at)} ${timeText(duty.starts_at)}–${timeText(duty.ends_at)}`}
      <span className="muted small">
        {' '}
        · {[duty.location, duty.plan].filter(Boolean).join(' · ')}
      </span>
    </li>
  )
}
