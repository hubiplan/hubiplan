import { render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, useLocation } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import App from '../App.tsx'
import { AuthProvider } from '../auth/AuthContext.tsx'
import { OrgProvider } from '../org/OrgContext.tsx'
import { fakeApi, testOrg, testUser } from './fakeApi.ts'

const SESSION = 'GET /_allauth/browser/v1/auth/session'
const loggedIn = () => ({ status: 200, body: { status: 200, data: { user: testUser } } })
const B = '/api/orgs/7/billing'

function Where() {
  const { pathname, search } = useLocation()
  return <output data-testid="where">{pathname + search}</output>
}

function renderApp(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <AuthProvider>
        <OrgProvider>
          <App />
          <Where />
        </OrgProvider>
      </AuthProvider>
    </MemoryRouter>,
  )
}

const overview = {
  sepa_enabled: true,
  drafts: { count: 2, amount: '120.00' },
  open: { count: 3, amount: '180.00' },
  overdue: { count: 1, amount: '60.00' },
  dunnings_due: 1,
  debits_ready: 2,
  debits_pending: [],
  last_run: { id: 1, label: '2025', created_at: '2025-02-01T10:00:00Z' },
  can_edit: true,
}

function subnav() {
  const nav = screen.getByRole('navigation', { name: 'Hauptmenü' })
  return within(nav)
}

describe('Finanzen', () => {
  it('fasst Kasse und Beiträge unter einem Menüpunkt zusammen', async () => {
    const org = testOrg({
      modules: ['members', 'finance', 'billing'],
      permissions: ['billing.view', 'billing.edit', 'finance.view', 'finance.edit'],
      parent_name: null,
      sepa_enabled: true,
    })
    fakeApi({
      [SESSION]: loggedIn,
      'GET /api/me/organizations/': () => ({ status: 200, body: [org] }),
      [`GET ${B}/overview/`]: () => ({ status: 200, body: overview }),
      // „Zu erledigen“ kommt aus derselben Quelle wie auf der Startseite (Menüprüfung 2, N-03)
      [`GET /api/orgs/${org.id}/open-tasks/`]: () => ({
        status: 200,
        body: {
          items: [
            {
              kind: 'dunnings_due',
              area: 'finance',
              kind_label: 'Mahnungen',
              title: '1 Rechnung ist zu mahnen',
              detail: 'Mahnstufe erreicht',
              created_at: null,
              link: '/finanzen/rechnungen/mahnungen',
            },
            {
              kind: 'debits_ready',
              area: 'finance',
              kind_label: 'Lastschriften',
              title: '2 Rechnungen können per Lastschrift eingezogen werden',
              detail: 'Lastschriftlauf anlegen',
              created_at: null,
              link: '/finanzen/lastschrift',
            },
            {
              kind: 'meeting_minutes',
              area: 'meetings',
              kind_label: 'Versammlung',
              title: 'Protokoll zu „JHV“ fertigstellen',
              detail: '',
              created_at: null,
              link: '/versammlungen?versammlung=1',
            },
          ],
        },
      }),
    })
    renderApp('/finanzen')
    expect(await screen.findByRole('heading', { name: 'Offene Rechnungen' })).toBeInTheDocument()
    const nav = subnav()
    expect(nav.getByRole('link', { name: 'Finanzen' })).toBeInTheDocument()
    expect(nav.queryByRole('link', { name: 'Kasse' })).not.toBeInTheDocument()
    expect(nav.queryByRole('link', { name: 'Beiträge' })).not.toBeInTheDocument()
    // Arbeitsgruppen statt Zwischenzeilen (Konzept S-01); auf der Übersicht ist keine offen
    expect(nav.getByRole('link', { name: 'Übersicht' })).toBeInTheDocument()
    for (const name of [
      'Beiträge & Rechnungen',
      'Zahlungen',
      'Buchen',
      'Auswerten & abschließen',
      'Einrichtung',
    ])
      expect(nav.getByRole('button', { name: `Einträge von ${name}` })).toHaveAttribute(
        'aria-expanded',
        'false',
      )
    expect(nav.queryByRole('link', { name: 'Kassenbuch' })).not.toBeInTheDocument()
    // ▸ öffnet eine Gruppe zum Nachsehen, immer nur eine
    const user = userEvent.setup()
    await user.click(nav.getByRole('button', { name: 'Einträge von Buchen' }))
    expect(nav.getByRole('button', { name: 'Einträge von Buchen' })).toHaveAttribute(
      'aria-expanded',
      'true',
    )
    expect(nav.getByRole('link', { name: 'Kassenbuch' })).toBeInTheDocument()
    await user.click(nav.getByRole('button', { name: 'Einträge von Zahlungen' }))
    expect(nav.queryByRole('link', { name: 'Kassenbuch' })).not.toBeInTheDocument()
    for (const name of ['Lastschriften', 'Kontoauszüge'])
      expect(nav.getByRole('link', { name })).toBeInTheDocument()
    await user.click(nav.getByRole('button', { name: 'Einträge von Beiträge & Rechnungen' }))
    // Frühere Reiter von Rechnungen sind Einträge der Gruppe; Seitenkopf wie der Eintrag
    await user.click(nav.getByRole('link', { name: 'Mahnungen' }))
    expect(screen.getByTestId('where')).toHaveTextContent('/finanzen/rechnungen/mahnungen')
    expect(nav.getByRole('button', { name: 'Einträge von Beiträge & Rechnungen' })).toHaveAttribute(
      'aria-expanded',
      'true',
    )
    expect(nav.getByRole('link', { name: 'Mahnungen' })).toHaveAttribute('aria-current', 'page')
    expect(nav.getByRole('link', { name: 'Rechnungen' })).not.toHaveAttribute('aria-current')
    expect(nav.getByRole('link', { name: 'Beitragsläufe' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 1, name: 'Mahnungen' })).toBeInTheDocument()
    await user.click(nav.getByRole('link', { name: 'Übersicht' }))
    expect(screen.getByText('180,00 €')).toBeInTheDocument()
    expect(await screen.findByRole('link', { name: '1 Rechnung ist zu mahnen' })).toHaveAttribute(
      'href',
      '/finanzen/rechnungen/mahnungen',
    )
    expect(
      screen.getByRole('link', { name: /2 Rechnungen können per Lastschrift/ }),
    ).toBeInTheDocument()
    expect(screen.queryByRole('link', { name: /Protokoll/ })).not.toBeInTheDocument()
  })

  it('blendet Lastschriften aus, wenn sie ausgeschaltet sind', async () => {
    const org = testOrg({
      modules: ['members', 'billing'],
      permissions: ['billing.view', 'billing.edit'],
      parent_name: null,
      sepa_enabled: false,
    })
    fakeApi({
      [SESSION]: loggedIn,
      'GET /api/me/organizations/': () => ({ status: 200, body: [org] }),
      [`GET ${B}/overview/`]: () => ({
        status: 200,
        body: { ...overview, sepa_enabled: false, debits_ready: 0 },
      }),
    })
    renderApp('/finanzen/lastschrift/mandate')
    expect(await screen.findByRole('heading', { name: 'Offene Rechnungen' })).toBeInTheDocument()
    await waitFor(() => expect(screen.getByTestId('where')).toHaveTextContent(/^\/finanzen$/))
    const nav = subnav()
    expect(nav.queryByRole('link', { name: 'Lastschriften' })).not.toBeInTheDocument()
    // ohne Kassenrechte keine Kassen-Unterpunkte
    expect(nav.queryByRole('link', { name: 'Kassenbuch' })).not.toBeInTheDocument()
    expect(screen.queryByText(/Lastschrift/)).not.toBeInTheDocument()
  })

  it('zeigt Kassenprüfern Kasse und Rechnungseingang nur lesend', async () => {
    const org = testOrg({
      modules: ['members', 'finance', 'billing'],
      permissions: ['finance.view'],
      parent_name: null,
    })
    fakeApi({
      [SESSION]: loggedIn,
      'GET /api/me/organizations/': () => ({ status: 200, body: [org] }),
      'GET /api/orgs/7/finance/settings/': () => ({
        status: 200,
        body: { current_year: 2025, years: [], tax_areas: [], tax_areas_enabled: false },
      }),
      'GET /api/orgs/7/finance/incoming/?page=1': () => ({
        status: 200,
        body: { results: [], count: 0, next: null, previous: null },
      }),
      'GET /api/orgs/7/finance/overview/?jahr=2025': () => ({
        status: 200,
        body: {
          year: 2025,
          label: '2025',
          start_date: '2025-01-01',
          end_date: '2025-12-31',
          years: [{ year: 2025, label: '2025' }],
          tax_areas_enabled: false,
          accounts: [],
          categories: [],
          tax_areas: [],
          totals: { income: '0', expense: '0', result: '0', start: '0', end: '0' },
          booking_count: 0,
        },
      }),
    })
    // /finanzen/einrichtung ist die Gruppenseite „Einrichtung“ (Konzept S-01, F2)
    renderApp('/finanzen/einrichtung')
    expect(
      await screen.findByRole('heading', { level: 1, name: 'Einrichtung' }),
    ).toBeInTheDocument()
    expect(screen.getByText('Bankkonten und Barkassen')).toBeInTheDocument()
    const nav = subnav()
    const user = userEvent.setup()
    await user.click(
      within(screen.getByRole('main')).getByRole('link', { name: /^Bankkonten und Kassen/ }),
    )
    expect(await screen.findByText('nur lesen')).toBeInTheDocument()
    expect(screen.getByTestId('where')).toHaveTextContent('/finanzen/einrichtung/konten')
    // Nur Einträge mit Recht; „Einrichtung“ ist offen, weil die Seite darin liegt
    expect(nav.getByRole('button', { name: 'Einträge von Einrichtung' })).toHaveAttribute(
      'aria-expanded',
      'true',
    )
    for (const name of ['Bankkonten und Kassen', 'Kategorien'])
      expect(nav.getByRole('link', { name })).toBeInTheDocument()
    // Geschäftspartner haben einen eigenen Menüpunkt unter Verein
    expect(nav.getByRole('link', { name: 'Geschäftspartner' })).toHaveAttribute(
      'href',
      '/geschaeftspartner',
    )
    expect(nav.queryByRole('link', { name: 'Mahnstufen' })).not.toBeInTheDocument()
    expect(nav.getByRole('button', { name: 'Einträge von Buchen' })).toHaveAttribute(
      'aria-expanded',
      'false',
    )
    // Eine Gruppe mit nur einem Eintrag erscheint als einfacher Eintrag
    expect(
      nav.queryByRole('button', { name: 'Einträge von Beiträge & Rechnungen' }),
    ).not.toBeInTheDocument()
    expect(nav.queryByRole('button', { name: 'Einträge von Zahlungen' })).not.toBeInTheDocument()
    await user.click(nav.getByRole('link', { name: 'Übersicht' }))
    expect(await screen.findByText('Noch keine Konten angelegt.')).toBeInTheDocument()
    expect(screen.queryByRole('link', { name: 'Erstes Konto anlegen' })).not.toBeInTheDocument()
    await user.click(nav.getByRole('link', { name: 'Rechnungseingang' }))
    expect(await screen.findByText('Noch keine Eingangsrechnungen vorhanden.')).toBeInTheDocument()
    expect(screen.getByTestId('where')).toHaveTextContent('/finanzen/rechnungen/eingang')
    expect(
      screen.queryByLabelText('Rechnung ablegen (E-Rechnung, PDF oder Foto)'),
    ).not.toBeInTheDocument()
    expect(screen.queryByRole('link', { name: 'Leistungsrechnungen' })).not.toBeInTheDocument()
  })

  it('zeigt Gruppenseiten mit Beschreibung, Zu erledigen und Hauptaktion', async () => {
    const org = testOrg({
      modules: ['members', 'finance'],
      permissions: ['finance.view', 'finance.edit'],
      parent_name: null,
    })
    fakeApi({
      [SESSION]: loggedIn,
      'GET /api/me/organizations/': () => ({ status: 200, body: [org] }),
      [`GET /api/orgs/${org.id}/open-tasks/`]: () => ({
        status: 200,
        body: {
          items: [
            {
              kind: 'bookings_without_receipt',
              area: 'finance',
              kind_label: 'Kassenbuch',
              title: '3 Buchungen ohne Beleg',
              detail: '',
              created_at: null,
              link: '/finanzen/kassenbuch?ohne_beleg=1',
            },
          ],
        },
      }),
    })
    renderApp('/finanzen/buchen')
    expect(await screen.findByRole('heading', { level: 1, name: 'Buchen' })).toBeInTheDocument()
    const main = within(screen.getByRole('main'))
    const card = await main.findByRole('link', { name: /Kassenbuch/ })
    expect(card).toHaveAttribute('href', '/finanzen/kassenbuch')
    expect(await within(card).findByText('3 Buchungen ohne Beleg')).toBeInTheDocument()
    expect(within(card).getByText('Alle Buchungen des Jahres')).toBeInTheDocument()
    expect(main.getByRole('link', { name: /Quittungen/ })).not.toHaveTextContent('ohne Beleg')
    expect(main.getByRole('link', { name: 'Einnahme erfassen' })).toHaveAttribute(
      'href',
      '/finanzen/kassenbuch?buchung=neu-einnahme',
    )
    // In der Seitenleiste führt der Gruppenname zur Gruppenseite, die Gruppe ist offen
    const nav = subnav()
    expect(nav.getByRole('link', { name: 'Buchen' })).toHaveAttribute('aria-current', 'page')
    expect(nav.getByRole('button', { name: 'Einträge von Buchen' })).toHaveAttribute(
      'aria-expanded',
      'true',
    )
  })

  it('leitet alte Adressen samt Filter um', async () => {
    const org = testOrg({
      modules: ['members', 'finance', 'billing'],
      permissions: ['billing.view', 'finance.view'],
      parent_name: null,
    })
    fakeApi({
      [SESSION]: loggedIn,
      'GET /api/me/organizations/': () => ({ status: 200, body: [org] }),
    })
    renderApp('/beitraege/laeufe?x=1')
    await waitFor(() =>
      expect(screen.getByTestId('where')).toHaveTextContent(
        '/finanzen/rechnungen/beitragslaeufe?x=1',
      ),
    )
  })
})

describe('Arbeitsbereich einer Untereinheit', () => {
  it('zeigt nur Kasse und Rollen, keine Mitglieder', async () => {
    const org = testOrg({
      id: 9,
      name: 'Jägerzug',
      type: 'unit',
      type_label: 'Zug',
      modules: ['finance'],
      permissions: ['finance.view', 'roles.edit'],
    })
    fakeApi({
      [SESSION]: loggedIn,
      'GET /api/me/organizations/': () => ({ status: 200, body: [org] }),
      'GET /api/orgs/9/roles/': () => ({ status: 200, body: [] }),
      'GET /api/orgs/9/assignments/': () => ({ status: 200, body: [] }),
      'GET /api/orgs/9/assignments/?aktiv=1': () => ({ status: 200, body: [] }),
    })
    renderApp('/einstellungen')
    await waitFor(() =>
      expect(screen.getByTestId('where')).toHaveTextContent('/einstellungen/rollen'),
    )
    const nav = subnav()
    expect(nav.getByRole('link', { name: 'Finanzen' })).toBeInTheDocument()
    expect(nav.getByRole('link', { name: 'Einstellungen' })).toBeInTheDocument()
    expect(nav.queryByRole('link', { name: 'Mitglieder' })).not.toBeInTheDocument()
    expect(screen.queryByRole('link', { name: 'Organisation' })).not.toBeInTheDocument()
  })
})
