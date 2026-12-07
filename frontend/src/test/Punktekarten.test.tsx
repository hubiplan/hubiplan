import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import type { PunchCard, PunchCardData } from '../api/punchcards.ts'
import { PortalTraining } from '../pages/portal/PortalTraining.tsx'
import { PunchCards } from '../pages/training/PunchCards.tsx'
import { fakeApi } from './fakeApi.ts'

const karte: PunchCard = {
  id: 11,
  type: 3,
  type_name: 'Zehnerkarte Schießstand',
  scope_label: 'jedes Training',
  membership: 4,
  member_name: 'Anna Muster',
  units: 10,
  used: 1,
  remaining: 9,
  price: '45.00',
  sold_on: '2030-03-01',
  valid_until: '2031-02-28',
  payment: 'cash',
  payment_label: 'bar',
  invoice: null,
  invoice_number: '',
  state: 'active',
  state_label: 'gültig',
  note: '',
  stamps: [
    {
      id: 21,
      date: '2030-03-04',
      session: 5,
      session_title: 'Übungsabend',
      source: 'auto',
      source_label: 'bei der Anwesenheit',
      note: '',
      cancelled: false,
      cancelled_at: null,
    },
  ],
}

const daten: PunchCardData = {
  types: [
    {
      id: 3,
      name: 'Zehnerkarte Schießstand',
      price: '45.00',
      units: 10,
      valid_months: 12,
      scope: 'any',
      scope_label: 'jedes Training',
      group: null,
      kind: '',
      category: null,
      active: true,
      sold: 1,
    },
  ],
  cards: [karte],
  overview: {
    active: 1,
    open_units: 9,
    open_value: '40.50',
    expiring: [],
    revenue: [{ type: 3, name: 'Zehnerkarte Schießstand', count: 1, total: '45.00' }],
    year: 2030,
  },
  groups: [],
  kinds: [{ value: 'competition', label: 'Wettkampf' }],
  categories: [{ id: 8, name: 'Schießstand' }],
  accounts: [{ id: 2, name: 'Barkasse' }],
  can_edit: true,
  can_invoice: true,
  can_cash: true,
}

describe('Punktekarten in der Verwaltung', () => {
  it('zeigt Übersicht und Karten und stempelt von Hand', async () => {
    let gestempelt = false
    fakeApi({
      'GET /api/orgs/7/punch-cards/': () => ({ status: 200, body: daten }),
      'GET /api/orgs/7/punch-cards/11/': () => ({ status: 200, body: karte }),
      'POST /api/orgs/7/punch-cards/11/stamps/': () => {
        gestempelt = true
        return { status: 201, body: { ...karte, used: 2, remaining: 8 } }
      },
    })
    render(<PunchCards orgId={7} />)
    expect(await screen.findByText(/1 gültige Karten mit 9 offenen Einheiten/)).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Karte verkaufen' })).toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: 'Anna Muster' }))
    const dialog = await screen.findByRole('dialog')
    expect(within(dialog).getByText(/1 von 10 Einheiten genutzt/)).toBeInTheDocument()
    await userEvent.click(within(dialog).getByRole('button', { name: 'Von Hand stempeln' }))
    expect(gestempelt).toBe(true)
    expect(await within(dialog).findByText(/2 von 10 Einheiten genutzt/)).toBeInTheDocument()
  })

  it('legt eine Kartenart an', async () => {
    let sent: Record<string, unknown> | null = null
    fakeApi({
      'GET /api/orgs/7/punch-cards/': () => ({ status: 200, body: { ...daten, types: [] } }),
      'POST /api/orgs/7/punch-cards/types/': (init) => {
        sent = JSON.parse(String(init?.body))
        return { status: 201, body: daten.types[0] }
      },
    })
    render(<PunchCards orgId={7} />)
    await userEvent.click(await screen.findByRole('button', { name: 'Neue Kartenart' }))
    const dialog = await screen.findByRole('dialog')
    await userEvent.type(within(dialog).getByLabelText('Bezeichnung'), 'Kurs Bogenschießen')
    await userEvent.type(within(dialog).getByLabelText('Preis in Euro'), '30')
    await userEvent.selectOptions(within(dialog).getByLabelText('Gilt für'), 'kind')
    await userEvent.selectOptions(within(dialog).getByLabelText('Art'), 'competition')
    await userEvent.click(within(dialog).getByRole('button', { name: 'Speichern' }))
    expect(sent).toMatchObject({
      name: 'Kurs Bogenschießen',
      price: '30',
      units: '10',
      scope: 'kind',
      kind: 'competition',
      valid_months: null,
    })
  })
})

describe('Punktekarten im Mitgliederbereich', () => {
  it('zeigt die eigene Karte mit Verlauf', async () => {
    fakeApi({
      'GET /api/portal/9/training/': () => ({
        status: 200,
        body: {
          attendance: [],
          count_year: 1,
          count_12: 1,
          checkin: [],
          shooting_enabled: false,
          targets: [],
          punch_cards: [karte],
        },
      }),
    })
    render(<PortalTraining accessId={9} />)
    expect(await screen.findByRole('heading', { name: 'Meine Punktekarten' })).toBeInTheDocument()
    expect(screen.getByText(/noch 9 von 10/)).toBeInTheDocument()
    expect(screen.getByText(/Übungsabend/)).toBeInTheDocument()
  })
})
