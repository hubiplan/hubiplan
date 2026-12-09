// Plattform › Datenschutz: Angaben des Betreibers als Auftragsverarbeiter, Verzeichnis nach
// Art. 30 Abs. 2 DSGVO und Vertragsmuster (Datenschutzkonzept Stufe 5). Alles erfunden.
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import App from '../App.tsx'
import { AuthProvider } from '../auth/AuthContext.tsx'
import { OrgProvider } from '../org/OrgContext.tsx'
import { fakeApi, testOrg, testUser } from './fakeApi.ts'

const URL = '/api/platform/privacy/'
const STATE = {
  operator: {
    name: 'Muster-Betrieb GmbH',
    address: 'Musterweg 1, 12345 Musterstadt',
    representatives: '',
    contact: '',
    missing: false,
  },
  settings: { dpo_name: '', dpo_contact: '', toms: '', subprocessors: '', version: 1 },
  measures: [{ label: 'Virenprüfung', value: 'nicht eingerichtet', state: 'hint' }],
  clubs: [
    {
      id: 5,
      name: 'Musterverein e. V.',
      address: '',
      representatives: '',
      activities: ['Mitgliederverwaltung', 'Beiträge'],
      third_countries: ['Stripe (Sitz USA)'],
    },
  ],
}

function renderPage() {
  const api = fakeApi({
    'GET /_allauth/browser/v1/auth/session': () => ({
      status: 200,
      body: { status: 200, data: { user: testUser } },
    }),
    'GET /api/me/organizations/': () => ({
      status: 200,
      body: [testOrg({ type: 'platform', permissions: ['platform.edit'] })],
    }),
    [`GET ${URL}`]: () => ({ status: 200, body: STATE }),
    [`PUT ${URL}`]: (init?: RequestInit) => ({
      status: 200,
      body: { ...JSON.parse(String(init?.body ?? '{}')), version: 2 },
    }),
  })
  render(
    <MemoryRouter initialEntries={['/plattform/datenschutz']}>
      <AuthProvider>
        <OrgProvider>
          <App />
        </OrgProvider>
      </AuthProvider>
    </MemoryRouter>,
  )
  return api
}

describe('Plattform › Datenschutz', () => {
  it('zeigt Betreiber, Vereine und speichert die Unterauftragsverarbeiter', async () => {
    const user = userEvent.setup()
    const api = renderPage()
    expect(await screen.findByText('Muster-Betrieb GmbH')).toBeInTheDocument()
    expect(screen.getByText('Musterverein e. V.')).toBeInTheDocument()
    expect(screen.getByText(/Drittland möglich: Stripe/)).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Vertragsmuster als PDF' })).toHaveAttribute(
      'href',
      `${URL}?als=avv`,
    )
    await user.type(screen.getByLabelText(/^Unterauftragsverarbeiter/), 'Muster-Rechenzentrum')
    await user.click(screen.getByRole('button', { name: 'Speichern' }))
    await waitFor(() => expect(api.some((c) => c.key === `PUT ${URL}`)).toBe(true))
    const body = JSON.parse(String(api.find((c) => c.key === `PUT ${URL}`)!.init?.body))
    expect(body.subprocessors).toBe('Muster-Rechenzentrum')
  })
})
