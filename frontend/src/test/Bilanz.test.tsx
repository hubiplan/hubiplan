import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import App from '../App.tsx'
import { AuthProvider } from '../auth/AuthContext.tsx'
import { OrgProvider } from '../org/OrgContext.tsx'
import { fakeApi, testOrg, testUser } from './fakeApi.ts'

const SESSION = 'GET /_allauth/browser/v1/auth/session'
const loggedIn = () => ({ status: 200, body: { status: 200, data: { user: testUser } } })
const F = '/api/orgs/7/finance'

const sheet = (items: { id: number; kind: string; text: string; amount: string }[]) => ({
  year: 2025,
  label: '2025',
  start_date: '2025-01-01',
  end_date: '2025-12-31',
  tax_areas_enabled: false,
  aktiva: {
    fixed_assets: '11100.00',
    receivables: '0.00',
    receivables_count: 0,
    accounts: [{ id: 1, name: 'Girokonto', kind: 'bank', balance: '8700.00' }],
    cash: '8700.00',
    prepaid: '0.00',
    total: '19800.00',
  },
  passiva: {
    equity: '19300.00',
    club_capital: '20000.00',
    reserves: '0.00',
    reserve_items: [],
    result: '-700.00',
    provisions: items.length ? '500.00' : '0.00',
    liabilities: '0.00',
    liabilities_count: 0,
    deferred: '0.00',
    total: '19800.00',
  },
  previous: { equity: '20000.00', aktiva: '20000.00' },
  income_statement: {
    income: [
      {
        id: 3,
        name: 'Mitgliedsbeiträge',
        account: '4000',
        tax_area: '',
        area_label: '',
        amount: '1000.00',
      },
    ],
    expense: [
      {
        id: 4,
        name: 'Büromaterial',
        account: '6815',
        tax_area: '',
        area_label: '',
        amount: '300.00',
      },
    ],
    income_total: '1000.00',
    expense_total: '12300.00',
    cash_result: '-11300.00',
    corrections: [
      { key: 'assets_purchase', label: 'Anschaffungen von Anlagen', amount: '12000.00' },
      { key: 'depreciation', label: 'Abschreibungen auf Anlagen', amount: '-900.00' },
    ],
    result: '-700.00',
  },
  new_openings: '0.00',
  items: items.map((i) => ({ ...i, year: 2025, tax_area: '' })),
  item_kinds: [
    { value: 'provision', label: 'Rückstellung' },
    { value: 'prepaid', label: 'aktive Rechnungsabgrenzung' },
    { value: 'deferred', label: 'passive Rechnungsabgrenzung' },
  ],
  tax_areas: [],
  closed: false,
  warnings: [],
})

describe('Bilanz', () => {
  it('zeigt Aktiva, Passiva und GuV und legt eine Rückstellung an', async () => {
    const org = testOrg({
      modules: ['members', 'finance'],
      permissions: ['finance.view', 'finance.edit'],
      parent_name: null,
    })
    let items: { id: number; kind: string; text: string; amount: string }[] = []
    let posted: unknown = null
    fakeApi({
      [SESSION]: loggedIn,
      'GET /api/me/organizations/': () => ({ status: 200, body: [org] }),
      [`GET ${F}/settings/`]: () => ({
        status: 200,
        body: {
          current_year: 2025,
          years: [{ year: 2025, label: '2025' }],
          tax_areas: [],
          tax_areas_enabled: false,
        },
      }),
      [`GET ${F}/balance-sheet/?jahr=2025`]: () => ({ status: 200, body: sheet(items) }),
      [`POST ${F}/year-end-items/`]: (init) => {
        posted = JSON.parse(String(init?.body))
        items = [{ id: 9, kind: 'provision', text: 'Prüfung', amount: '500.00' }]
        return { status: 201, body: { ...items[0], year: 2025, tax_area: '' } }
      },
    })
    render(
      <MemoryRouter initialEntries={['/finanzen/auswertung/bilanz']}>
        <AuthProvider>
          <OrgProvider>
            <App />
          </OrgProvider>
        </AuthProvider>
      </MemoryRouter>,
    )
    const aktiva = await screen.findByTestId('aktiva')
    expect(within(aktiva).getAllByText(/19\.800,00/).length).toBeGreaterThan(0)
    expect(within(screen.getByTestId('passiva')).getByText(/20\.000,00/)).toBeInTheDocument()
    const guv = screen.getByTestId('income-statement')
    expect(within(guv).getByText('Mitgliedsbeiträge')).toBeInTheDocument()
    expect(within(guv).getByText('4000')).toBeInTheDocument()

    const user = userEvent.setup()
    const box = screen.getByTestId('year-end-items')
    await user.type(within(box).getByLabelText(/Bezeichnung/), 'Prüfung')
    await user.type(within(box).getByLabelText(/Betrag/), '500')
    await user.click(within(box).getByRole('button', { name: 'Posten hinzufügen' }))
    expect(await within(box).findByText(/Rückstellung: Prüfung/)).toBeInTheDocument()
    expect(posted).toMatchObject({
      year: 2025,
      kind: 'provision',
      text: 'Prüfung',
      amount: '500',
    })
  })
})
