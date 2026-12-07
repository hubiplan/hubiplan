// Zuschüsse und Fördermittel: Menüpunkt mit Modul, Übersicht mit Frist, neuer Zuschuss
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import App from '../App.tsx'
import type { Grant } from '../api/grants.ts'
import type { OrgSummary } from '../api/orgs.ts'
import { AuthProvider } from '../auth/AuthContext.tsx'
import { OrgProvider } from '../org/OrgContext.tsx'
import { financeAccess, financeSections } from '../pages/finance/access.ts'
import { fakeApi, testOrg, testUser } from './fakeApi.ts'

const SESSION = 'GET /_allauth/browser/v1/auth/session'
const loggedIn = () => ({ status: 200, body: { status: 200, data: { user: testUser } } })
const G = '/api/orgs/7/finance/grants'
const base = {
  modules: ['members', 'finance', 'grants'],
  permissions: ['finance.view', 'finance.edit'],
}

const zuschuss: Grant = {
  id: 4,
  name: 'Flutlichtanlage',
  funder: 'Stadt Musterstadt',
  file_number: 'SF-12',
  purpose: '',
  status: 'granted',
  status_label: 'bewilligt',
  amount_requested: '6000.00',
  amount_granted: '5000.00',
  own_share: null,
  apply_until: null,
  applied_on: '2030-01-10',
  decided_on: '2030-03-01',
  period_from: null,
  period_until: null,
  proof_due: '2030-12-31',
  proof_sent_on: null,
  note: '',
  deadline: { kind: 'proof', date: '2030-12-31', overdue: false },
  received: '3000.00',
  used: '1200.00',
  unused: '1800.00',
  outstanding: '2000.00',
  bookings: 2,
}

function renderApp(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <AuthProvider>
        <OrgProvider>
          <App />
        </OrgProvider>
      </AuthProvider>
    </MemoryRouter>,
  )
}

describe('Zuschüsse', () => {
  it('erscheinen nur mit Modul', () => {
    const on = financeSections(financeAccess(testOrg(base) as unknown as OrgSummary))
    expect(on.map((s) => s.label)).toContain('Zuschüsse')
    const off = financeSections(
      financeAccess(testOrg({ ...base, modules: ['finance'] }) as unknown as OrgSummary),
    )
    expect(off.map((s) => s.label)).not.toContain('Zuschüsse')
  })

  it('zeigt Zahlen und Frist und legt einen Zuschuss an', async () => {
    let sent: Record<string, unknown> | null = null
    fakeApi({
      [SESSION]: loggedIn,
      'GET /api/me/organizations/': () => ({ status: 200, body: [testOrg(base)] }),
      [`GET ${G}/`]: () => ({ status: 200, body: [zuschuss] }),
      [`POST ${G}/`]: (init) => {
        sent = JSON.parse(String(init?.body))
        return { status: 201, body: { ...zuschuss, id: 5 } }
      },
    })
    const user = userEvent.setup()
    renderApp('/finanzen/zuschuesse')
    expect(await screen.findByRole('heading', { name: 'Flutlichtanlage' })).toBeInTheDocument()
    expect(screen.getByText(/Verwendungsnachweis einreichen bis 31\.12\.2030/)).toBeInTheDocument()
    expect(screen.getByText('Noch ausstehend')).toBeInTheDocument()
    await user.click(screen.getAllByRole('button', { name: 'Neuer Zuschuss' })[0])
    const dialog = await screen.findByRole('dialog')
    await user.type(within(dialog).getByLabelText('Vorhaben'), 'Vereinsbus')
    await user.type(within(dialog).getByLabelText('Geldgeber'), 'Stiftung Muster')
    await user.type(within(dialog).getByLabelText('Beantragt in Euro'), '12.500,50')
    await user.click(within(dialog).getByRole('button', { name: 'Speichern' }))
    expect(sent).toMatchObject({
      name: 'Vereinsbus',
      funder: 'Stiftung Muster',
      status: 'planned',
      amount_requested: '12500.50',
      amount_granted: null,
      proof_due: null,
    })
  })
})
