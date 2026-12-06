import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import type { LeaderHours, TrainingGroup } from '../api/training.ts'
import { Groups, LeaderHoursView } from '../pages/training/Groups.tsx'
import { fakeApi } from './fakeApi.ts'

const base = '/api/orgs/3/training/'

const gruppe: TrainingGroup = {
  id: 11,
  department: null,
  name: 'Jugendtraining Musterstadt',
  description: '',
  kind: 'training',
  kind_label: 'Training',
  weekday: 1,
  starts_at: '18:00',
  ends_at: '19:30',
  hours: 1.5,
  location: 'Halle Beispielweg',
  season_start: '2030-09-01',
  season_end: '2031-06-30',
  hourly_rate: '15.00',
  members_count: 8,
  leaders_count: 2,
  sessions_count: 30,
  version: 1,
}

describe('Trainingsgruppen', () => {
  it('listet die Gruppen mit Wochentag und Teilnehmern', async () => {
    fakeApi({
      [`GET ${base}groups/`]: () => ({ status: 200, body: { groups: [gruppe], can_edit: true } }),
    })
    render(<Groups base={base} />)
    const zeile = (await screen.findByText('Jugendtraining Musterstadt')).closest('tr')!
    expect(within(zeile).getByText(/Dienstag/)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Neue Gruppe' })).toBeInTheDocument()
  })

  it('zeigt die Übungsleiterstunden mit Summe und Freibetrag', async () => {
    const hours: LeaderHours = {
      start: '2030-01-01',
      end: '2030-12-31',
      people: [
        { membership: 4, name: 'Bernd Beispiel', sessions: 3, hours: 4.5, amount: '67.50' },
        { membership: 5, name: 'Carla Muster', sessions: 1, hours: 1.5, amount: '22.50' },
      ],
      total_hours: 6,
      total_amount: '90.00',
      trainer_limit: '3300.00',
    }
    const heute = new Date()
    const bis = `${heute.getFullYear()}-${String(heute.getMonth() + 1).padStart(2, '0')}-${String(heute.getDate()).padStart(2, '0')}`
    const von = `${heute.getFullYear()}-01-01`
    fakeApi({
      [`GET ${base}leader-hours/?von=${von}&bis=${bis}`]: () => ({ status: 200, body: hours }),
    })
    render(<LeaderHoursView base={base} />)
    expect(await screen.findByText('Bernd Beispiel')).toBeInTheDocument()
    expect(screen.getByText('Carla Muster')).toBeInTheDocument()
    expect(screen.getByText(/Zusammen 6 Stunden/)).toBeInTheDocument()
    expect(screen.getByText(/Übungsleiterfreibetrag je Person und Jahr/)).toBeInTheDocument()
  })
})
