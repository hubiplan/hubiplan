import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { afterEach, describe, expect, it, vi } from 'vitest'
import type { InvoiceRow } from '../api/billing.ts'
import { portalPayApi } from '../api/onlinepay.ts'
import type { OnlinePaymentSettings } from '../api/onlinepay.ts'
import { PortalInvoices } from '../pages/billing/MyInvoices.tsx'
import { OnlinePaymentCard } from '../pages/billing/OnlinePaymentCard.tsx'
import { fakeApi } from './fakeApi.ts'

const scope = vi.hoisted(() => ({ portal: [{ id: 9 }], select: vi.fn() }))
vi.mock('../org/OrgContext.tsx', async (importOriginal) => ({
  ...(await importOriginal<typeof import('../org/OrgContext.tsx')>()),
  useOrg: () => scope,
}))

afterEach(() => vi.restoreAllMocks())

const rechnung = {
  id: 3,
  number: '2030-0007',
  status: 'open',
  status_label: 'offen',
  recipient_kind: 'member',
  recipient_name: 'Erika Muster',
  recipient_email: '',
  membership: 4,
  department: null,
  department_name: null,
  club: null,
  club_name: null,
  issuer_name: '',
  run: null,
  run_label: null,
  project: null,
  project_name: null,
  date: '2030-02-01',
  due_date: '2030-02-15',
  subject: 'Jahresbeitrag 2030',
  total: '60.00',
  paid: '0.00',
  outstanding: '60.00',
  sent_at: null,
  overdue: false,
  dunning_level: 0,
  dunned_at: null,
  has_cancellation_pdf: false,
} as InvoiceRow

const info = {
  available: true,
  provider: 'mollie',
  provider_label: 'Mollie',
  test_mode: true,
  amount: '60.00',
  open: false,
}

describe('Online-Bezahlung im Mitgliederbereich', () => {
  it('leitet zur Bezahlseite des Anbieters', async () => {
    const assign = vi.spyOn(portalPayApi, 'go').mockImplementation(() => {})
    fakeApi({
      'GET /api/portal/9/invoices/': () => ({
        status: 200,
        body: { invoices: [rechnung], collective: [] },
      }),
      'GET /api/portal/9/invoices/3/pay/': () => ({ status: 200, body: info }),
      'POST /api/portal/9/invoices/3/pay/': () => ({
        status: 201,
        body: { ...info, url: 'https://www.mollie.com/checkout/test1' },
      }),
    })
    render(
      <MemoryRouter>
        <PortalInvoices accessId={9} />
      </MemoryRouter>,
    )
    await userEvent.click(await screen.findByRole('button', { name: 'Jetzt online bezahlen' }))
    expect(screen.getByText(/über Mollie/)).toHaveTextContent('Testbetrieb')
    await waitFor(() =>
      expect(assign).toHaveBeenCalledWith('https://www.mollie.com/checkout/test1'),
    )
  })

  it('meldet nach der Rückkehr, dass die Zahlung angekommen ist', async () => {
    let checked = false
    fakeApi({
      'GET /api/portal/9/invoices/': () => ({
        status: 200,
        body: {
          invoices: [checked ? { ...rechnung, status: 'paid', outstanding: '0.00' } : rechnung],
          collective: [],
        },
      }),
      'GET /api/portal/9/invoices/3/pay/': () => ({ status: 200, body: info }),
      'POST /api/portal/9/invoices/3/pay/check/': () => {
        checked = true
        return {
          status: 200,
          body: {
            ...info,
            available: false,
            status: 'paid',
            status_label: 'bezahlt',
            invoice_status: 'paid',
            outstanding: '0.00',
          },
        }
      },
    })
    render(
      <MemoryRouter initialEntries={['/mein-bereich/rechnungen?bezahlt=3&zugang=9']}>
        <PortalInvoices accessId={9} />
      </MemoryRouter>,
    )
    expect(await screen.findByText('Danke, die Zahlung ist angekommen.')).toBeInTheDocument()
    await waitFor(() =>
      expect(screen.queryByRole('button', { name: 'Jetzt online bezahlen' })).toBeNull(),
    )
  })
})

const settings: OnlinePaymentSettings = {
  provider: '',
  active: false,
  account: null,
  fee_category: null,
  live: false,
  checked_at: null,
  check_ok: false,
  check_message: '',
  stored: {},
  values: {},
  hook_url: '',
  providers: [
    {
      id: 'mollie',
      label: 'Mollie',
      fee_known: false,
      fields: [{ name: 'api_key', label: 'API-Schlüssel', secret: true, hint: '', choices: [] }],
    },
    {
      id: 'stripe',
      label: 'Stripe',
      fee_known: true,
      fields: [
        { name: 'secret_key', label: 'Geheimer Schlüssel', secret: true, hint: '', choices: [] },
      ],
    },
  ],
  accounts: [{ id: 21, name: 'Stripe-Konto' }],
  fee_categories: [{ id: 31, name: 'Kontoführung' }],
  can_edit: true,
}

describe('Online-Bezahlung einrichten', () => {
  it('hinterlegt Zugangsdaten, prüft sie und zeigt sie nicht wieder an', async () => {
    let sent: unknown = null
    fakeApi({
      'GET /api/orgs/7/billing/online-payment/': () => ({ status: 200, body: settings }),
      'PUT /api/orgs/7/billing/online-payment/': (init) => {
        sent = JSON.parse(String(init?.body))
        return {
          status: 200,
          body: {
            ...settings,
            provider: 'stripe',
            account: 21,
            stored: { secret_key: true },
            checked_at: '2030-01-01T10:00:00Z',
            check_ok: true,
            check_message: 'Verbindung zu Stripe steht.',
            hook_url: 'https://verein.example/api/public/pay/hook/abc/',
          },
        }
      },
      'GET /api/orgs/7/billing/online-payment/payments/': () => ({
        status: 200,
        body: { payments: [] },
      }),
    })
    render(<OnlinePaymentCard orgId={7} />)
    await userEvent.selectOptions(await screen.findByLabelText('Anbieter'), 'stripe')
    await userEvent.type(screen.getByLabelText('Geheimer Schlüssel'), 'sk_test_51Hq')
    await userEvent.selectOptions(screen.getByLabelText(/Konto in der Kasse/), '21')
    await userEvent.click(
      screen.getByRole('button', { name: 'Zugangsdaten hinterlegen und prüfen' }),
    )
    expect(await screen.findByText(/Verbindung zu Stripe steht/)).toHaveTextContent('Testbetrieb')
    expect(sent).toEqual({
      provider: 'stripe',
      credentials: { secret_key: 'sk_test_51Hq' },
      account: 21,
      fee_category: null,
    })
    expect(screen.getByLabelText('Geheimer Schlüssel')).toHaveValue('')
    expect(screen.getByLabelText('Geheimer Schlüssel')).toHaveAttribute(
      'placeholder',
      'hinterlegt – leer lassen, um ihn zu behalten',
    )
    expect(screen.getByRole('checkbox', { name: /im Mitgliederbereich anbieten/ })).toBeEnabled()
  })
})
