import { render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it, vi } from 'vitest'
import type { LeadingEntry } from '../api/portal.ts'
import type { SessionDetail, TrainingSession } from '../api/training.ts'
import { CoursePanel } from '../components/calendar/Course.tsx'
import { memberAreas } from '../components/memberAreas.tsx'
import { modules } from '../modules.tsx'
import { LeadingPage } from '../pages/leading/LeadingPage.tsx'
import { TeamRoster } from '../pages/teams/TeamRoster.tsx'
import { Groups } from '../pages/training/Groups.tsx'
import { fakeApi } from './fakeApi.ts'

const eintrag: LeadingEntry = {
  kind: 'staff',
  id: 5,
  org_id: 3,
  org_name: 'SV Musterstadt',
  activity: 'Übungsleiterin',
  base: '/api/leading/5/',
  areas: ['training', 'courses', 'helpers'],
}
let leading: LeadingEntry[] = [eintrag]
vi.mock('../org/OrgContext.tsx', async (original) => ({
  ...(await original<typeof import('../org/OrgContext.tsx')>()),
  useOrg: () => ({ leading, loading: false }),
}))

const training: TrainingSession = {
  id: 21,
  department: null,
  date: '2030-03-04',
  starts_at: '18:00',
  ends_at: '19:30',
  hours: 1.5,
  title: 'Rückenkurs',
  kind: 'training',
  kind_label: 'Training',
  location: 'Halle',
  leader: '',
  note: '',
  shooting: false,
  discipline: '',
  weapon_class: '',
  caliber: '',
  permit_required: false,
  checkin_open: false,
  count: 0,
  version: 1,
} as TrainingSession

const detail = (present: boolean): SessionDetail => ({
  ...training,
  attendance: [
    {
      membership: 7,
      name: 'Anna Muster',
      first_name: 'Anna',
      last_name: 'Muster',
      present,
      source: null,
      shooting: false,
    },
  ],
  can_edit: true,
  checkin_possible: true,
  shooting_enabled: false,
})

const kurs = {
  event: 9,
  title: 'Yoga am Abend',
  location: '',
  next_day: '2030-03-05',
  course: true,
  date_today: '2026-12-22',
  days: ['2026-12-15'],
  today: '2026-12-15',
  can_edit: true,
  participants: [{ id: 1, name: 'Gerd Gast', attended: [] as string[], count: 0 }],
}

const page = () =>
  render(
    <MemoryRouter>
      <LeadingPage />
    </MemoryRouter>,
  )

describe('Meine Leitung', () => {
  it('führt Trainings, Kurse und Dienste ohne Ändern und Löschen', async () => {
    leading = [eintrag]
    const post = vi.fn(() => ({ status: 200, body: detail(true) }))
    const put = vi.fn(() => ({
      status: 200,
      body: { ...kurs, participants: [{ ...kurs.participants[0], attended: ['2026-12-15'] }] },
    }))
    fakeApi({
      'GET /api/leading/5/training/manage/': () => ({
        status: 200,
        body: {
          sessions: [training],
          targets: [],
          groups: [],
          kinds: [],
          shooting_enabled: false,
          disciplines: [],
        },
      }),
      'GET /api/leading/5/training/manage/21/': () => ({ status: 200, body: detail(false) }),
      'POST /api/leading/5/training/manage/21/attendance/': post,
      'GET /api/leading/5/courses/': () => ({
        status: 200,
        body: { courses: [{ ...kurs, days: 1 }] },
      }),
      'GET /api/leading/5/courses/9/': () => ({ status: 200, body: kurs }),
      'PUT /api/leading/5/courses/9/': put,
      'GET /api/leading/5/helpers/': () => ({
        status: 200,
        body: {
          mine: [
            {
              id: 1,
              plan: 'Sommerfest',
              duty: 'Theke',
              location: 'Zelt',
              starts_at: '2030-06-01T14:00:00Z',
              ends_at: '2030-06-01T17:00:00Z',
            },
          ],
        },
      }),
    })
    page()
    expect(
      await screen.findByRole('heading', { name: 'SV Musterstadt · Übungsleiterin' }),
    ).toBeInTheDocument()
    expect(await screen.findByText('Theke')).toBeInTheDocument()

    await userEvent.click(await screen.findByRole('button', { name: /Rückenkurs/ }))
    const dialog = await screen.findByRole('dialog')
    await userEvent.click(await within(dialog).findByRole('checkbox', { name: /Anna Muster/ }))
    await waitFor(() => expect(post).toHaveBeenCalled())
    expect(within(dialog).getByRole('button', { name: 'Einchecken öffnen' })).toBeInTheDocument()
    expect(within(dialog).queryByRole('button', { name: 'Bearbeiten' })).toBeNull()
    expect(within(dialog).queryByRole('button', { name: 'Löschen' })).toBeNull()
    await userEvent.click(within(dialog).getByRole('button', { name: /Schließen/ }))

    await userEvent.click(screen.getByRole('button', { name: 'Yoga am Abend' }))
    await userEvent.click(await screen.findByRole('checkbox', { name: /Gerd Gast/ }))
    await waitFor(() => expect(put).toHaveBeenCalled())
  })

  it('sagt es, wenn noch nichts zugeordnet ist', async () => {
    leading = [{ ...eintrag, areas: [] }]
    fakeApi({})
    page()
    expect(await screen.findByText('Noch nichts zugeordnet')).toBeInTheDocument()
  })

  it('steht nur mit Leitung im Menü', () => {
    const punkt = modules.find((m) => m.id === 'leitung')!
    expect(punkt.visible(null, { dept: null, portal: null })).toBe(false)
    expect(punkt.visible(null, { dept: null, portal: null, leading: true })).toBe(true)
    const zugang = { kann: [] } as unknown as Parameters<typeof memberAreas>[0]
    const pfade = (an: boolean) =>
      memberAreas(zugang, false, an).flatMap((a) => a.links.map((l) => l.to))
    expect(pfade(true)).toContain('/leitung')
    expect(pfade(false)).not.toContain('/leitung')
  })
})

describe('Mitarbeitende auswählen', () => {
  it('im Kader nur als Trainer oder Betreuer', async () => {
    const add = vi.fn(async () => ({}))
    render(
      <TeamRoster
        members={[]}
        roles={[
          { value: 'player', label: 'Spieler' },
          { value: 'coach', label: 'Trainer' },
        ]}
        canManage
        actions={{
          search: async () => ({
            members: [],
            staff: [
              { employment: 5, name: 'Petra Beispiel', activity: 'Trainerin', in_team: false },
            ],
          }),
          add,
          update: vi.fn(),
          remove: vi.fn(),
        }}
        onChanged={() => {}}
      />,
    )
    await userEvent.type(screen.getByLabelText('Mitglied in den Kader aufnehmen'), 'Petra')
    expect(await screen.findByText('Petra Beispiel')).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'In den Kader' })).toBeNull()
    await userEvent.selectOptions(screen.getByLabelText('als'), 'coach')
    await userEvent.click(screen.getByRole('button', { name: 'In den Kader' }))
    expect(add).toHaveBeenCalledWith({ employment: 5, role: 'coach' })
  })

  it('als Leitung einer Trainingsgruppe', async () => {
    const base = '/api/orgs/3/training/'
    const gruppe = {
      id: 11,
      department: null,
      name: 'Rückenkurs',
      description: '',
      kind: 'training',
      kind_label: 'Training',
      weekday: 1,
      starts_at: '18:00',
      ends_at: '19:30',
      hours: 1.5,
      location: '',
      season_start: '2030-01-01',
      season_end: '2030-12-31',
      hourly_rate: null,
      members_count: 0,
      leaders_count: 0,
      sessions_count: 0,
      version: 1,
    }
    const offen = {
      ...gruppe,
      members: [],
      staff_leaders: [],
      can_edit: true,
      candidates: [{ membership: 7, name: 'Anna Muster' }],
      staff_candidates: [{ employment: 5, name: 'Petra Beispiel', activity: 'Trainerin' }],
    }
    const gesendet: unknown[] = []
    fakeApi({
      [`GET ${base}groups/`]: () => ({ status: 200, body: { groups: [gruppe], can_edit: true } }),
      [`GET ${base}groups/11/`]: () => ({ status: 200, body: offen }),
      [`POST ${base}groups/11/members/`]: (init: RequestInit | undefined) => {
        gesendet.push(JSON.parse(String(init?.body)))
        return {
          status: 200,
          body: { ...offen, staff_leaders: [{ ...offen.staff_candidates[0], active: true }] },
        }
      },
    })
    render(<Groups base={base} />)
    await userEvent.click(await screen.findByRole('button', { name: 'Rückenkurs' }))
    await userEvent.selectOptions(await screen.findByLabelText('Person'), 'e5')
    expect(screen.getByLabelText('als')).toBeDisabled()
    await userEvent.click(screen.getByRole('button', { name: 'Aufnehmen' }))
    expect(await screen.findByRole('button', { name: 'Austragen' })).toBeInTheDocument()
    expect(gesendet).toEqual([{ employment: 5, role: 'leader' }])
  })

  it('als Kursleitung', async () => {
    const url = '/api/orgs/3/events/9/registration/course/'
    const gesendet: unknown[] = []
    const verwaltung = { ...kurs, leaders: [], staff_leaders: [] }
    fakeApi({
      [`GET ${url}`]: () => ({ status: 200, body: verwaltung }),
      [`GET ${url}leaders/?q=petra`]: () => ({
        status: 200,
        body: {
          members: [],
          staff: [
            { employment: 5, name: 'Petra Beispiel', activity: 'Yogalehrerin' },
            { employment: 6, name: 'Hans Haus', activity: 'Hauswart' },
          ],
        },
      }),
      [`PUT ${url}leaders/`]: (init: RequestInit | undefined) => {
        gesendet.push(JSON.parse(String(init?.body)))
        return {
          status: 200,
          body: {
            ...verwaltung,
            staff_leaders: [
              { employment: 5, name: 'Petra Beispiel', activity: 'Yogalehrerin', active: true },
            ],
          },
        }
      },
    })
    render(<CoursePanel base="/api/orgs/3/" eventId={9} />)
    await userEvent.type(await screen.findByLabelText('Kursleitung hinzufügen'), 'petra')
    await userEvent.click(await screen.findByRole('button', { name: 'Hinzufügen' }))
    expect(
      await screen.findByRole('button', { name: 'Petra Beispiel aus der Kursleitung entfernen' }),
    ).toBeInTheDocument()
    expect(gesendet).toEqual([{ members: [], staff: [5] }])
  })
})
