// Einstellungen › Mitarbeitende: Liste, Aufnahme mit Rolle aus Vorlage und Menüpunkt je Modul.
import { render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import App from '../App.tsx'
import { AuthProvider } from '../auth/AuthContext.tsx'
import { OrgProvider } from '../org/OrgContext.tsx'
import { fakeApi, testOrg, testUser } from './fakeApi.ts'

const SESSION = 'GET /_allauth/browser/v1/auth/session'
const loggedIn = () => ({ status: 200, body: { status: 200, data: { user: testUser } } })

const employment = (id: number, name: string, extra = {}) => ({
  id,
  first_name: 'Petra',
  last_name: name,
  name: `Petra ${name}`,
  activity: 'Buchhaltung',
  kind: 'employed',
  kind_label: 'angestellt',
  email: `petra${id}@example.org`,
  phone: '',
  valid_from: '2026-01-01',
  valid_until: null,
  active: true,
  ended: false,
  reduced: false,
  person: null,
  website_consent: false,
  website_consent_on: null,
  roles: [],
  has_mfa: false,
  awaiting_password: false,
  last_login: null,
  pledged: true,
  version: 1,
  ...extra,
})

function setup(modules = [...testOrg().modules, 'staff']) {
  const roles: { id: number; name: string; unit: string | null; permissions: string[] }[] = [
    { id: 5, name: 'Betreuung (Jugend)', unit: 'Jugend', permissions: [] },
  ]
  const created: unknown[] = []
  fakeApi({
    [SESSION]: loggedIn,
    'GET /api/me/organizations/': () => ({ status: 200, body: [testOrg({ modules })] }),
    'GET /api/orgs/7/staff/': () => ({
      status: 200,
      body: {
        employments: [
          employment(1, 'Beispiel'),
          employment(2, 'Früher', { ended: true, active: false, valid_until: '2026-02-01' }),
        ],
        roles: [...roles],
        kinds: [{ value: 'employed', label: 'angestellt' }],
      },
    }),
    'GET /api/orgs/7/staff/templates/': () => ({
      status: 200,
      body: [{ id: 'office', name: 'Geschäftsstelle', description: '', permissions: [] }],
    }),
    'POST /api/orgs/7/staff/templates/': () => {
      const role = { id: 9, name: 'Geschäftsstelle', unit: null, permissions: [] }
      roles.push(role)
      return { status: 201, body: role }
    },
    'POST /api/orgs/7/staff/': (init?: RequestInit) => {
      created.push(JSON.parse(String(init?.body)))
      return { status: 201, body: { ...employment(3, 'Neu'), invited: true } }
    },
  })
  render(
    <MemoryRouter initialEntries={['/einstellungen/mitarbeitende']}>
      <AuthProvider>
        <OrgProvider>
          <App />
        </OrgProvider>
      </AuthProvider>
    </MemoryRouter>,
  )
  return created
}

describe('Einstellungen › Mitarbeitende', () => {
  it('zeigt laufende und auf Wunsch beendete Beschäftigungen', async () => {
    setup()
    expect(await screen.findByRole('button', { name: 'Petra Beispiel' })).toBeInTheDocument()
    expect(screen.queryByText('Petra Früher')).not.toBeInTheDocument()
    await userEvent.click(screen.getByLabelText(/Beendete Beschäftigung/))
    expect(screen.getByText('Petra Früher')).toBeInTheDocument()
  })

  it('nimmt jemanden mit einer Rolle aus einer Vorlage auf und behält die Eingaben', async () => {
    const created = setup()
    await userEvent.click(
      await screen.findByRole('button', { name: 'Mitarbeiterin oder Mitarbeiter hinzufügen' }),
    )
    await userEvent.type(screen.getByLabelText('Vorname'), 'Petra')
    await userEvent.type(screen.getByLabelText('Nachname'), 'Neu')
    await userEvent.type(screen.getByLabelText('E-Mail-Adresse für die Anmeldung'), 'p@example.org')
    await userEvent.type(screen.getByLabelText('Tätigkeit'), 'Büro')
    await screen.findByRole('option', { name: 'Geschäftsstelle' })
    await userEvent.selectOptions(
      screen.getByLabelText('Neue Tätigkeitsrolle aus Vorlage'),
      'office',
    )
    await userEvent.click(screen.getByRole('button', { name: 'Rolle anlegen' }))
    expect(await screen.findByRole('checkbox', { name: 'Geschäftsstelle' })).toBeChecked()
    const units = screen.getByRole('group', { name: 'Rollen in Untereinheiten' })
    await userEvent.click(within(units).getByRole('checkbox', { name: 'Betreuung (Jugend)' }))
    await userEvent.click(screen.getByLabelText(/Name und Tätigkeit auf der Webseite nennen/))
    await userEvent.click(screen.getByRole('button', { name: 'Speichern' }))
    await waitFor(() => expect(created).toHaveLength(1))
    expect(created[0]).toMatchObject({
      first_name: 'Petra',
      last_name: 'Neu',
      email: 'p@example.org',
      activity: 'Büro',
      roles: [9, 5],
      website_consent: true,
    })
    expect(
      await screen.findByText('Gespeichert. Die Einladung zum Konto ist unterwegs.'),
    ).toBeInTheDocument()
  })

  it('gibt es ohne das Modul nicht', async () => {
    setup(testOrg().modules)
    await waitFor(() =>
      expect(screen.queryByRole('link', { name: 'Mitarbeitende' })).not.toBeInTheDocument(),
    )
    expect(screen.queryByRole('heading', { name: 'Mitarbeitende' })).not.toBeInTheDocument()
  })
})
