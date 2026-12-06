// Lastschriftlauf direkt bei der Bank einreichen (FinTS): PIN, Freigabe je Auftrag, Sperren.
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
const B = '/api/orgs/7/billing'
const F = '/api/orgs/7/finance'

function org(permissions: string[]) {
  return testOrg({ modules: ['members', 'finance', 'billing'], permissions, sepa_enabled: true })
}

const run = {
  id: 3,
  collection_date: '2030-01-07',
  account: 1,
  account_name: 'Girokonto',
  status: 'created',
  status_label: 'erstellt',
  total: '90.00',
  created_at: '2030-01-01T10:00:00Z',
  booked_at: null,
  items: [
    {
      id: 1,
      invoice: 5,
      invoice_number: 'R2030-0001',
      recipient_name: 'Erika Beispiel',
      recipient_email: 'erika@example.org',
      payer: 'Erika Beispiel',
      mandate_reference: 'MITGL-11-1',
      amount: '60.00',
      sequence: 'FRST',
      prenotified_at: '2030-01-01T10:00:00Z',
      payment: null,
    },
    {
      id: 2,
      invoice: 6,
      invoice_number: 'R2030-0002',
      recipient_name: 'Otto Muster',
      recipient_email: 'otto@example.org',
      payer: 'Otto Muster',
      mandate_reference: 'MITGL-12-1',
      amount: '30.00',
      sequence: 'RCUR',
      prenotified_at: '2030-01-01T10:00:00Z',
      payment: null,
    },
  ],
  problems: [],
  bank_orders: [],
  bank_submitted_at: null,
  bank_submitted_by_name: '',
  downloaded_at: null,
  bank: { connected: true, obstacle: '' },
}

function routes(permissions: string[], runs: () => unknown[], extra = {}) {
  return {
    [SESSION]: loggedIn,
    'GET /api/me/organizations/': () => ({ status: 200, body: [org(permissions)] }),
    [`GET ${B}/debits/proposals/`]: () => ({
      status: 200,
      body: {
        creditor_id: 'DE98ZZZ09999999999',
        account: 'Girokonto',
        account_has_iban: true,
        earliest: '2030-01-07',
        prenotification_days: 5,
        invoices: [],
      },
    }),
    [`GET ${B}/debits/`]: () => ({ status: 200, body: runs() }),
    ...extra,
  }
}

function show() {
  render(
    <MemoryRouter initialEntries={['/finanzen/lastschrift']}>
      <AuthProvider>
        <OrgProvider>
          <App />
        </OrgProvider>
      </AuthProvider>
    </MemoryRouter>,
  )
}

const tan = (task: number) => ({
  status: 200,
  body: {
    status: 'tan',
    task,
    challenge: 'Bitte TAN eingeben',
    decoupled: false,
    image: '',
    expires_at: '2030-01-01T10:05:00Z',
  },
})

describe('Lastschrift bei der Bank einreichen', () => {
  it('reicht mit PIN und einer TAN je Auftrag ein', async () => {
    const sent: { url: string; body: Record<string, unknown> }[] = []
    let current: unknown = run
    let step = 0
    fakeApi(
      routes(['billing.view', 'billing.edit', 'finance.view', 'finance.edit'], () => [current], {
        [`POST ${B}/debits/3/bank/`]: (init?: RequestInit) => {
          sent.push({ url: 'bank', body: JSON.parse(String(init?.body)) })
          return tan(9)
        },
        [`POST ${F}/bank-tasks/9/continue/`]: (init?: RequestInit) => {
          sent.push({ url: 'continue', body: JSON.parse(String(init?.body)) })
          step += 1
          if (step === 1) return tan(9)
          current = {
            ...run,
            bank_submitted_at: '2030-01-01T10:02:00Z',
            bank_submitted_by_name: 'Kassiererin',
            bank_orders: [
              { block: 'A', order: 'AUFTRAG-1', count: 1, sum: '60.00', at: '' },
              { block: 'B', order: 'AUFTRAG-2', count: 1, sum: '30.00', at: '' },
            ],
            bank: { connected: true, obstacle: 'Der Lauf ist schon bei der Bank eingereicht.' },
          }
          return {
            status: 200,
            body: { status: 'done', kind: 'order', orders: [], complete: true, accepted: 2 },
          }
        },
      }),
    )
    const user = userEvent.setup()
    show()
    await user.click(await screen.findByRole('button', { name: 'Bei der Bank einreichen' }))
    expect(screen.getByText(/2 Lastschriften über 90,00/)).toBeInTheDocument()
    await user.type(screen.getByLabelText(/PIN für das Online-Banking/), 'geheim77')
    await user.click(screen.getByRole('button', { name: 'Einreichen' }))
    for (let i = 0; i < 2; i++) {
      await user.type(await screen.findByLabelText('TAN'), '123456')
      await user.click(screen.getByRole('button', { name: 'Bestätigen' }))
    }
    expect(await screen.findByText('Bei der Bank eingereicht.')).toBeInTheDocument()
    expect(await screen.findByText(/AUFTRAG-1, AUFTRAG-2/)).toBeInTheDocument()
    // Eingereicht: weder Knopf noch Datei
    expect(screen.queryByRole('button', { name: 'Bei der Bank einreichen' })).toBeNull()
    expect(screen.queryByRole('link', { name: 'Datei für die Bank (SEPA-XML)' })).toBeNull()
    expect(sent[0]).toEqual({
      url: 'bank',
      body: { pin: 'geheim77', confirm_retry: false, confirm_download: false },
    })
    expect(sent.slice(1).every((s) => s.body.tan === '123456')).toBe(true)
    expect(document.body.innerHTML).not.toContain('geheim77')
  })

  it('verlangt nach dem Herunterladen eine Bestätigung', async () => {
    const sent: Record<string, unknown>[] = []
    fakeApi(
      routes(
        ['billing.view', 'billing.edit', 'finance.view', 'finance.edit'],
        () => [{ ...run, downloaded_at: '2030-01-01T09:00:00Z' }],
        {
          [`POST ${B}/debits/3/bank/`]: (init?: RequestInit) => {
            sent.push(JSON.parse(String(init?.body)))
            return tan(9)
          },
        },
      ),
    )
    const user = userEvent.setup()
    show()
    await user.click(await screen.findByRole('button', { name: 'Bei der Bank einreichen' }))
    await user.type(screen.getByLabelText(/PIN für das Online-Banking/), 'geheim77')
    const submit = screen.getByRole('button', { name: 'Einreichen' })
    expect(submit).toBeDisabled()
    await user.click(screen.getByLabelText(/nicht im Online-Banking eingereicht/))
    await user.click(submit)
    expect(await screen.findByLabelText('TAN')).toBeInTheDocument()
    expect(sent[0]).toMatchObject({ confirm_download: true })
  })

  it('zeigt, was dagegen spricht, und ohne Recht an der Kasse keinen Knopf', async () => {
    fakeApi(
      routes(['billing.view', 'billing.edit', 'finance.view', 'finance.edit'], () => [
        { ...run, bank: { connected: true, obstacle: 'Vier-Augen-Prinzip: anders.' } },
      ]),
    )
    show()
    expect(await screen.findByText('Vier-Augen-Prinzip: anders.')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Bei der Bank einreichen' })).toBeDisabled()
  })

  it('ohne Recht an der Kasse nur die Datei', async () => {
    fakeApi(routes(['billing.view', 'billing.edit', 'finance.view'], () => [run]))
    show()
    expect(
      await screen.findByRole('link', { name: 'Datei für die Bank (SEPA-XML)' }),
    ).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Bei der Bank einreichen' })).toBeNull()
  })
})
