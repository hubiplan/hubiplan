// Sammelüberweisung der Auslagen direkt bei der Bank einreichen (FinTS): PIN, Ergebnis der
// Empfängerüberprüfung bestätigen, dann TAN. Erfundene Personen und Konten.
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import App from '../App.tsx'
import { AuthProvider } from '../auth/AuthContext.tsx'
import { OrgProvider } from '../org/OrgContext.tsx'
import { fakeApi, testOrg, testUser } from './fakeApi.ts'

const SESSION = 'GET /_allauth/browser/v1/auth/session'
const loggedIn = () => ({ status: 200, body: { status: 200, data: { user: testUser } } })
const E = '/api/orgs/7/expenses'
const F = '/api/orgs/7/finance'
const PERMS = ['expenses.view', 'expenses.edit', 'finance.view', 'finance.edit']

const run = {
  id: 4,
  reference: '1d04e624-d884-4591-9750-07d7f19fbac0',
  bank_account: 1,
  execution_date: '2030-01-07',
  cancelled: false,
  exported: false,
  created_at: '2030-01-01T10:00:00Z',
  total: '80.00',
  items: [
    {
      claim: 11,
      number: 'A2030-0001',
      name: 'Muster, Anna',
      amount: '80.00',
      holder: 'Anna Muster',
      iban: 'DE89 … 3000',
      paid: false,
    },
  ],
  bank_submitted_at: null,
  bank_submitted_by_name: '',
  bank_orders: [],
  bank: { connected: true, obstacle: '' },
}

function show() {
  render(
    <MemoryRouter initialEntries={['/finanzen/auslagen/sammelueberweisung']}>
      <AuthProvider>
        <OrgProvider>
          <App />
        </OrgProvider>
      </AuthProvider>
    </MemoryRouter>,
  )
}

const step = (vop: unknown) => ({
  status: 200,
  body: {
    status: 'tan',
    task: 9,
    challenge: vop ? '' : 'Bitte TAN eingeben',
    decoupled: false,
    image: '',
    vop,
    expires_at: '2030-01-01T10:05:00Z',
  },
})

const check = {
  block: '1',
  results: [
    {
      ref: 'E-1',
      name: 'Anna Muster',
      iban: 'DE89 … 3000',
      amount: '80.00',
      status: 'RVMC',
      bank_name: 'Anna Beispiel-Muster',
      reason: '',
    },
  ],
  counts: { RVMC: 1 },
  all_match: false,
  notice: 'Bitte prüfen Sie die Empfänger.',
}

describe('Sammelüberweisung bei der Bank einreichen', () => {
  it('zeigt die Empfängerüberprüfung und verlangt bei Abweichung die Bestätigung', async () => {
    const sent: { url: string; body: Record<string, unknown> }[] = []
    let current: unknown = run
    fakeApi({
      [SESSION]: loggedIn,
      'GET /api/me/organizations/': () => ({
        status: 200,
        body: [testOrg({ modules: ['members', 'finance', 'expenses'], permissions: PERMS })],
      }),
      [`GET ${E}/transfers/`]: () => ({
        status: 200,
        body: { runs: [current], ready: [], banks: [{ id: 1, name: 'Girokonto' }], can_pay: true },
      }),
      [`POST ${E}/transfers/4/bank/`]: (init?: RequestInit) => {
        sent.push({ url: 'bank', body: JSON.parse(String(init?.body)) })
        return step(check)
      },
      [`POST ${F}/bank-tasks/9/continue/`]: (init?: RequestInit) => {
        const body = JSON.parse(String(init?.body))
        sent.push({ url: 'continue', body })
        if (body.confirm_vop) return step(null)
        current = {
          ...run,
          exported: true,
          bank_submitted_at: '2030-01-01T10:02:00Z',
          bank_submitted_by_name: 'Kassiererin',
          bank: { connected: true, obstacle: 'Der Lauf ist schon bei der Bank eingereicht.' },
        }
        return {
          status: 200,
          body: {
            status: 'done',
            kind: 'order',
            orders: [],
            complete: true,
            accepted: 1,
            booked: true,
          },
        }
      },
    })
    const user = userEvent.setup()
    show()
    await user.click(await screen.findByRole('button', { name: 'Bei der Bank einreichen' }))
    await user.type(screen.getByLabelText(/PIN für das Online-Banking/), 'geheim77')
    await user.click(screen.getByRole('button', { name: 'Einreichen' }))

    expect(await screen.findByText('Empfängerüberprüfung')).toBeInTheDocument()
    expect(screen.getByText(/Name passt fast/)).toBeInTheDocument()
    expect(screen.getByText(/Anna Beispiel-Muster/)).toBeInTheDocument()
    const next = screen.getByRole('button', { name: 'Weiter zur Freigabe' })
    expect(next).toBeDisabled()
    await user.click(screen.getByLabelText(/trotzdem überweisen/))
    await user.click(next)

    await user.type(await screen.findByLabelText('TAN'), '123456')
    await user.click(screen.getByRole('button', { name: 'Bestätigen' }))
    expect(await screen.findByText('Bei der Bank eingereicht und gebucht.')).toBeInTheDocument()
    expect(await screen.findByText(/bei der Bank eingereicht/)).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Bei der Bank einreichen' })).toBeNull()
    expect(screen.queryByRole('button', { name: 'Datei herunterladen' })).toBeNull()

    expect(sent[0]).toEqual({
      url: 'bank',
      body: { pin: 'geheim77', confirm_retry: false, confirm_download: false, instant: false },
    })
    expect(sent[1].body).toMatchObject({ confirm_vop: true })
    expect(sent[2].body).toMatchObject({ tan: '123456' })
    expect(document.body.innerHTML).not.toContain('geheim77')
  })

  it('reicht auf Wunsch als Echtzeitüberweisung ein', async () => {
    const sent: Record<string, unknown>[] = []
    let current: unknown = run
    fakeApi({
      [SESSION]: loggedIn,
      'GET /api/me/organizations/': () => ({
        status: 200,
        body: [testOrg({ modules: ['members', 'finance', 'expenses'], permissions: PERMS })],
      }),
      [`GET ${E}/transfers/`]: () => ({
        status: 200,
        body: { runs: [current], ready: [], banks: [{ id: 1, name: 'Girokonto' }], can_pay: true },
      }),
      [`POST ${E}/transfers/4/bank/`]: (init?: RequestInit) => {
        sent.push(JSON.parse(String(init?.body)))
        return step(null)
      },
      [`POST ${F}/bank-tasks/9/continue/`]: () => {
        current = {
          ...run,
          exported: true,
          bank_submitted_at: '2030-01-01T10:02:00Z',
          bank_submitted_by_name: 'Kassiererin',
          bank_orders: [
            { order: '', count: 1, at: '2030-01-01T10:02:00Z', vop: [], instant: true },
          ],
          bank: { connected: true, obstacle: 'Der Lauf ist schon bei der Bank eingereicht.' },
        }
        return {
          status: 200,
          body: { status: 'done', kind: 'order', orders: [], complete: true, booked: true },
        }
      },
    })
    const user = userEvent.setup()
    show()
    await user.click(await screen.findByRole('button', { name: 'Bei der Bank einreichen' }))
    await user.click(screen.getByLabelText(/Als Echtzeitüberweisung einreichen/))
    await user.type(screen.getByLabelText(/PIN für das Online-Banking/), 'geheim77')
    await user.click(screen.getByRole('button', { name: 'Einreichen' }))
    await user.type(await screen.findByLabelText('TAN'), '123456')
    await user.click(screen.getByRole('button', { name: 'Bestätigen' }))
    expect(await screen.findByText(/als Echtzeitüberweisung eingereicht/)).toBeInTheDocument()
    expect(sent[0]).toMatchObject({ instant: true })
  })

  it('ohne Bankzugang kein Knopf', async () => {
    fakeApi({
      [SESSION]: loggedIn,
      'GET /api/me/organizations/': () => ({
        status: 200,
        body: [testOrg({ modules: ['members', 'finance', 'expenses'], permissions: PERMS })],
      }),
      [`GET ${E}/transfers/`]: () => ({
        status: 200,
        body: {
          runs: [{ ...run, bank: { connected: false, obstacle: '' } }],
          ready: [],
          banks: [],
          can_pay: true,
        },
      }),
    })
    show()
    expect(await screen.findByRole('button', { name: 'Datei herunterladen' })).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Bei der Bank einreichen' })).toBeNull()
  })
})
