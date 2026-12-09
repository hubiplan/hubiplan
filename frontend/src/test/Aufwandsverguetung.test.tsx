// Übungsleitervergütung aus den Übungsleiterstunden als Sammelauszahlung anlegen
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import type { LeaderHours } from '../api/training.ts'
import { LeaderPayout } from '../pages/training/LeaderPayout.tsx'
import { fakeApi } from './fakeApi.ts'

const hours: LeaderHours = {
  start: '2030-01-01',
  end: '2030-06-30',
  people: [
    { membership: 4, name: 'Bernd Beispiel', sessions: 3, hours: 4.5, amount: '67.50' },
    { membership: 5, name: 'Carla Muster', sessions: 1, hours: 1.5, amount: '0.00' },
  ],
  total_hours: 6,
  total_amount: '67.50',
  trainer_limit: '3300.00',
}

describe('Übungsleitervergütung auszahlen', () => {
  it('legt je gewählter Person eine Aufwandsvergütung an und zeigt Hinweise', async () => {
    const calls = fakeApi({
      'GET /api/orgs/3/expenses/options/': () => ({
        status: 200,
        body: { categories: [{ id: 9, name: 'Übungsbetrieb' }], accounts: [] },
      }),
      'POST /api/orgs/3/expenses/allowances/': () => ({
        status: 201,
        body: {
          claims: [
            {
              id: 1,
              number: 'A2030-0001',
              name: 'Bernd Beispiel',
              amount: '67.50',
              status: 'submitted',
              status_label: 'eingereicht',
              payout: 'bank',
              hint: 'Mehr als der Freibetrag.',
            },
          ],
        },
      }),
    })
    const user = userEvent.setup()
    render(
      <MemoryRouter>
        <LeaderPayout orgId={3} data={hours} />
      </MemoryRouter>,
    )
    await user.click(screen.getByRole('button', { name: 'Auszahlung anlegen' }))
    await user.selectOptions(await screen.findByLabelText(/Kategorie/), '9')
    // Ohne Betrag ist Carla nicht vorgewählt
    expect(screen.getByRole('checkbox', { name: 'Carla Muster auszahlen' })).not.toBeChecked()
    expect(screen.getByText(/1 Personen, zusammen/)).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Anlegen' }))
    expect(await screen.findByText(/1 Aufwandsvergütungen angelegt/)).toBeInTheDocument()
    expect(screen.getByText('Bernd Beispiel: Mehr als der Freibetrag.')).toBeInTheDocument()
    const post = calls.find((c) => c.key === 'POST /api/orgs/3/expenses/allowances/')!
    expect(JSON.parse(String(post.init!.body))).toMatchObject({
      allowance: 'trainer',
      category: 9,
      date: '2030-06-30',
      rows: [{ membership: 4, amount: '67.50' }],
    })
  })

  it('zeigt keinen Knopf, wenn niemand einen Betrag hat', () => {
    render(
      <MemoryRouter>
        <LeaderPayout
          orgId={3}
          data={{ ...hours, people: [{ ...hours.people[1] }], total_amount: '0.00' }}
        />
      </MemoryRouter>,
    )
    expect(screen.queryByRole('button', { name: 'Auszahlung anlegen' })).toBeNull()
  })
})
