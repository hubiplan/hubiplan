import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import type { TabOverview } from '../api/tabs.ts'
import { PortalTabs } from '../pages/portal/PortalTabs.tsx'
import { TabAccounts } from '../pages/tabs/TabAccounts.tsx'
import { TallySheet } from '../pages/tabs/TallySheet.tsx'
import { fakeApi } from './fakeApi.ts'

const daten: TabOverview = {
  items: [
    {
      id: 1,
      name: 'Pils 0,3 l',
      price: '2.20',
      vat_rate: '19',
      vat_label: '19 %',
      position: 0,
      active: true,
      used: 3,
    },
    {
      id: 2,
      name: 'Bratwurst',
      price: '3.50',
      vat_rate: '7',
      vat_label: '7 %',
      position: 1,
      active: true,
      used: 0,
    },
  ],
  accounts: [
    {
      membership: 4,
      name: 'Anna Muster',
      number: '17',
      total: '6.60',
      count: 3,
      last: '2030-03-01',
      over_limit: false,
    },
  ],
  summary: { open_total: '6.60', open_members: 1 },
  settings: { limit: '30.00', category: null, category_name: '' },
  events: [],
  categories: [],
  vat_rates: [{ value: '19', label: '19 %' }],
  can_edit: true,
  can_settle: true,
}

describe('Strichliste', () => {
  it('sucht ein Mitglied, zählt Striche und trägt sie ein', async () => {
    let sent: Record<string, unknown> | null = null
    fakeApi({
      'GET /api/orgs/7/tabs/entries/': () => ({ status: 200, body: { entries: [] } }),
      'GET /api/orgs/7/tabs/members/?q=Anna': () => ({
        status: 200,
        body: { members: [{ id: 4, name: 'Anna Muster', number: '17', balance: '6.60' }] },
      }),
      'POST /api/orgs/7/tabs/entries/': (init) => {
        sent = JSON.parse(String(init?.body))
        return { status: 201, body: { entries: [], balance: '15.90' } }
      },
    })
    render(<TallySheet orgId={7} data={daten} onChanged={() => undefined} />)
    await userEvent.type(screen.getByLabelText('Mitglied suchen'), 'Anna')
    await userEvent.click(await screen.findByRole('button', { name: /Anna Muster/ }))
    const pils = screen.getByRole('button', { name: /^Pils 0,3 l/ })
    await userEvent.click(pils)
    await userEvent.click(pils)
    await userEvent.click(screen.getByRole('button', { name: /^Bratwurst/ }))
    await userEvent.click(screen.getByRole('button', { name: /Eintragen/ }))
    expect(sent).toMatchObject({
      membership: 4,
      lines: [
        { item: 1, quantity: 2 },
        { item: 2, quantity: 1 },
      ],
      event: null,
    })
    expect(await screen.findByText(/Eingetragen für Anna Muster/)).toBeInTheDocument()
  })
})

describe('Konten', () => {
  it('rechnet nach Rückfrage ab', async () => {
    let settled = false
    fakeApi({
      'POST /api/orgs/7/tabs/settle/': () => {
        settled = true
        return {
          status: 201,
          body: {
            invoices: [{ id: 9, number: 'R-2030-0009', total: '6.60' }],
            summary: { open_total: '0.00', open_members: 0 },
          },
        }
      },
    })
    render(<TabAccounts orgId={7} data={daten} onChanged={() => undefined} />)
    expect(screen.getByRole('button', { name: 'Anna Muster' })).toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: 'Rechnungen erstellen' }))
    const dialog = await screen.findByRole('alertdialog')
    await userEvent.click(within(dialog).getByRole('button', { name: 'Abrechnen' }))
    expect(await screen.findByText(/1 Rechnungen über zusammen/)).toBeInTheDocument()
    expect(settled).toBe(true)
  })
})

describe('Verzehrkonto im Mitgliederbereich', () => {
  it('zeigt Offenes und Rechnungen', async () => {
    fakeApi({
      'GET /api/portal/9/tabs/': () => ({
        status: 200,
        body: {
          balance: '4.40',
          limit: '30.00',
          open: [
            {
              id: 1,
              day: '2030-03-01',
              name: 'Pils 0,3 l',
              price: '2.20',
              quantity: 2,
              total: '4.40',
              event: null,
              event_title: '',
              state: 'open',
              invoice: null,
              invoice_number: '',
              created_at: '2030-03-01T20:00:00Z',
            },
          ],
          invoices: [
            { id: 5, number: 'R-2030-0005', date: '2030-02-01', subject: 'Verzehr', total: '8.80' },
          ],
        },
      }),
    })
    render(<PortalTabs accessId={9} />)
    expect(await screen.findByRole('heading', { name: /Offen:/ })).toBeInTheDocument()
    expect(screen.getByText(/2 × Pils 0,3 l/)).toBeInTheDocument()
    expect(screen.getByText(/R-2030-0005/)).toBeInTheDocument()
  })
})
