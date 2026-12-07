import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { afterEach, describe, expect, it, vi } from 'vitest'
import type { InvoiceRow } from '../api/billing.ts'
import { portalPayApi } from '../api/onlinepay.ts'
import type { DonateInfo, OnlinePaymentSettings } from '../api/onlinepay.ts'
import { PortalInvoices } from '../pages/billing/MyInvoices.tsx'
import { OnlinePaymentCard } from '../pages/billing/OnlinePaymentCard.tsx'
import { PublicDonatePage } from '../pages/PublicDonatePage.tsx'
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
  donations: false,
  donation_category: null,
  donation_url: '',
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
  donation_categories: [{ id: 41, name: 'Spenden', donations: true }],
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

describe('Spenden über die Webseite', () => {
  const eingerichtet = {
    ...settings,
    provider: 'mollie' as const,
    active: true,
    account: 21,
    check_ok: true,
    checked_at: '2030-01-01T10:00:00Z',
    check_message: 'Verbindung zu Mollie steht.',
  }

  it('schaltet Spenden mit Kategorie ein und zeigt die Spendenseite', async () => {
    let sent: unknown = null
    fakeApi({
      'GET /api/orgs/7/billing/online-payment/': () => ({ status: 200, body: eingerichtet }),
      'PUT /api/orgs/7/billing/online-payment/': (init) => {
        sent = JSON.parse(String(init?.body))
        return {
          status: 200,
          body: {
            ...eingerichtet,
            donations: true,
            donation_category: 41,
            donation_url: 'https://verein.example/spenden/k3Y',
          },
        }
      },
      'GET /api/orgs/7/billing/online-payment/payments/': () => ({
        status: 200,
        body: { payments: [] },
      }),
    })
    render(<OnlinePaymentCard orgId={7} />)
    const schalter = await screen.findByRole('checkbox', { name: /Spenden über die Webseite/ })
    expect(schalter).toBeDisabled()
    await userEvent.selectOptions(screen.getByLabelText('Kategorie für Spenden'), '41')
    expect(schalter).toBeEnabled()
    await userEvent.click(schalter)
    expect(sent).toEqual({ donations: true, donation_category: 41 })
    expect(
      await screen.findByRole('link', { name: 'https://verein.example/spenden/k3Y' }),
    ).toBeInTheDocument()
  })
})

const spendenInfo: DonateInfo = {
  club: 'Musikverein Musterdorf',
  imprint_key: 'imp1',
  provider_label: 'Mollie',
  test_mode: true,
  min: '1.00',
  max: '10000.00',
  presets: ['10', '25', '50', '100'],
  receipt: true,
}

function spendenseite(path: string) {
  render(
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route path="/spenden/:key" element={<PublicDonatePage />} />
      </Routes>
    </MemoryRouter>,
  )
}

describe('Öffentliche Spendenseite', () => {
  it('nimmt Betrag und Namen auf und leitet zum Anbieter', async () => {
    const go = vi.spyOn(portalPayApi, 'go').mockImplementation(() => {})
    let sent: unknown = null
    fakeApi({
      'GET /api/public/donate/k3Y/': () => ({ status: 200, body: spendenInfo }),
      'POST /api/public/donate/k3Y/': (init) => {
        sent = JSON.parse(String(init?.body))
        return { status: 201, body: { url: 'https://www.mollie.com/checkout/test1' } }
      },
    })
    spendenseite('/spenden/k3Y')
    expect(
      await screen.findByRole('heading', { name: 'Spende an Musikverein Musterdorf' }),
    ).toBeInTheDocument()
    expect(screen.getByText(/kein echtes Geld/)).toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: 'Anderer Betrag' }))
    await userEvent.type(screen.getByLabelText('Betrag in Euro'), '30')
    await userEvent.type(screen.getByLabelText('Ihr Name'), 'Erika Muster')
    await userEvent.click(screen.getByRole('checkbox', { name: /Zuwendungsbestätigung/ }))
    await userEvent.type(screen.getByLabelText('Anschrift'), 'Am Markt 1')
    await userEvent.click(screen.getByRole('button', { name: 'Weiter zur Bezahlung' }))
    await waitFor(() => expect(go).toHaveBeenCalledWith('https://www.mollie.com/checkout/test1'))
    expect(sent).toEqual({
      amount: '30',
      name: 'Erika Muster',
      address: 'Am Markt 1',
      receipt: true,
      note: '',
    })
  })

  it('bedankt sich nach der Rückkehr', async () => {
    fakeApi({
      'GET /api/public/donate/k3Y/': () => ({ status: 200, body: spendenInfo }),
      'POST /api/public/donate/k3Y/check/': () => ({
        status: 200,
        body: { status: 'paid', status_label: 'bezahlt', amount: '25.00' },
      }),
    })
    spendenseite('/spenden/k3Y?vorgang=abc')
    expect(await screen.findByText(/Vielen Dank für Ihre Spende/)).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Weiter zur Bezahlung' })).toBeNull()
  })

  it('meldet einen ungültigen Link', async () => {
    fakeApi({
      'GET /api/public/donate/weg/': () => ({ status: 404, body: { detail: 'Nicht gefunden.' } }),
    })
    spendenseite('/spenden/weg')
    expect(await screen.findByText(/keine Spenden möglich/)).toBeInTheDocument()
  })
})
