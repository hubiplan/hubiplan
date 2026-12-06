// Plattform › Module: Freigabe je Einheit auf eigener Seite, Gruppen wie im Menü,
// aufbauende Module eingerückt unter ihrer Voraussetzung.
import { render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import App from '../App.tsx'
import { AuthProvider } from '../auth/AuthContext.tsx'
import { moduleTree } from '../api/modules.ts'
import { OrgProvider } from '../org/OrgContext.tsx'
import { fakeApi, testOrg, testUser } from './fakeApi.ts'

const SESSION = 'GET /_allauth/browser/v1/auth/session'

const mod = (id: string, label: string, extra: Record<string, unknown> = {}) => ({
  id,
  label,
  description: `Beschreibung ${label}`,
  default: false,
  requires: [] as string[],
  requires_any: [] as string[],
  org_types: ['federation', 'club'],
  ...extra,
})

const DIRECTORY = [
  {
    id: 'planning',
    label: 'Planung',
    modules: [
      mod('events', 'Termine', { org_types: ['federation', 'club', 'unit'] }),
      mod('meetings', 'Versammlungen', { requires: ['events'] }),
    ],
  },
  {
    id: 'life',
    label: 'Vereinsleben',
    modules: [
      mod('competitions', 'Wettbewerbe'),
      mod('shooting', 'Schießsport', { requires: ['competitions'] }),
    ],
  },
  {
    id: 'communication',
    label: 'Kommunikation',
    modules: [mod('surveys', 'Umfragen', { org_types: ['club'] })],
  },
]

const org = (id: number, extra: Record<string, unknown>) => ({
  id,
  type: 'club',
  type_label: 'Verein',
  keeps_members: true,
  federation: null,
  federation_name: null,
  name: `Einheit ${id}`,
  display_name: `Einheit ${id}`,
  founding_year: null,
  street: '',
  postal_code: '',
  city: '',
  country: 'Deutschland',
  contact_email: '',
  contact_phone: '',
  website: '',
  federation_member_access: 'none',
  federation_show_former_memberships: false,
  enabled_modules: ['events'],
  released_modules: ['events'],
  modules_pass_down: false,
  tax_areas_enabled: false,
  is_active: true,
  club_count: 0,
  logo_url: null,
  ...extra,
})

const ORGS = [
  org(1, {
    type: 'federation',
    type_label: 'Dachverband',
    keeps_members: false,
    name: 'Dachverband Musterstadt',
    display_name: 'Dachverband Musterstadt',
  }),
  org(2, {
    federation: 1,
    name: 'Schützenverein Beispieldorf',
    display_name: 'Schützenverein Beispieldorf',
  }),
]

function renderPage(path: string, routes: Parameters<typeof fakeApi>[0] = {}) {
  const api = fakeApi({
    [SESSION]: () => ({ status: 200, body: { status: 200, data: { user: testUser } } }),
    'GET /api/me/organizations/': () => ({
      status: 200,
      body: [testOrg({ type: 'platform', permissions: ['platform.edit'] })],
    }),
    'GET /api/platform/orgs/': () => ({ status: 200, body: ORGS }),
    'GET /api/modules/': () => ({ status: 200, body: DIRECTORY }),
    ...routes,
  })
  render(
    <MemoryRouter initialEntries={[path]}>
      <AuthProvider>
        <OrgProvider>
          <App />
        </OrgProvider>
      </AuthProvider>
    </MemoryRouter>,
  )
  return api
}

describe('Plattform › Module', () => {
  it('rückt aufbauende Module unter ihre Voraussetzung derselben Gruppe', () => {
    const tree = moduleTree([
      mod('scores', 'Notenarchiv'),
      mod('chronicle', 'Chronik'),
      mod('music', 'Musik', { requires: ['events', 'scores'] }),
    ])
    expect(tree.map((x) => [x.module.id, x.child])).toEqual([
      ['scores', false],
      ['music', true],
      ['chronicle', false],
    ])
  })

  it('gibt für einen Verein frei, nimmt Voraussetzungen mit und speichert', async () => {
    const user = userEvent.setup()
    const saved = { ...ORGS[1], released_modules: ['competitions', 'events', 'shooting'] }
    const api = renderPage('/plattform/module?einheit=2', {
      'PATCH /api/platform/orgs/2/': () => ({ status: 200, body: saved }),
    })
    const life = (await screen.findByRole('group', { name: /Vereinsleben/ })) as HTMLElement
    expect(within(life).getByText('0 von 2')).toBeInTheDocument()
    const shooting = within(life).getByRole('checkbox', { name: /Schießsport/ })
    expect(shooting.closest('.module-child')).not.toBeNull()
    expect(
      within(life)
        .getByRole('checkbox', { name: /^Wettbewerbe/ })
        .closest('.module-child'),
    ).toBeNull()
    // Umfragen gibt es für Vereine
    expect(screen.getByRole('checkbox', { name: /Umfragen/ })).toBeInTheDocument()
    // Weitergabe nur bei einem Dachverband
    expect(screen.queryByRole('checkbox', { name: /Darf den Einheiten darunter/ })).toBeNull()

    const save = screen.getByRole('button', { name: 'Speichern' })
    expect(save).toBeDisabled()
    await user.click(shooting)
    expect(within(life).getByRole('checkbox', { name: /^Wettbewerbe/ })).toBeChecked()
    expect(within(life).getByText('2 von 2')).toBeInTheDocument()
    await user.click(save)
    expect(await screen.findByText('Gespeichert.')).toBeInTheDocument()
    const call = api.find((c) => c.key === 'PATCH /api/platform/orgs/2/')!
    const body = JSON.parse(String(call.init?.body))
    expect([...body.released_modules].sort()).toEqual(['competitions', 'events', 'shooting'])
    expect(body).not.toHaveProperty('modules_pass_down')
  })

  it('zeigt beim Dachverband nur passende Module und die Weitergabe', async () => {
    const user = userEvent.setup()
    const api = renderPage('/plattform/module?einheit=1', {
      'PATCH /api/platform/orgs/1/': () => ({
        status: 200,
        body: { ...ORGS[0], modules_pass_down: true },
      }),
    })
    const pass = await screen.findByRole('checkbox', { name: /Darf den Einheiten darunter/ })
    expect(screen.queryByRole('checkbox', { name: /Umfragen/ })).toBeNull()
    await user.click(pass)
    await user.click(screen.getByRole('button', { name: 'Speichern' }))
    await waitFor(() => expect(api.some((c) => c.key === 'PATCH /api/platform/orgs/1/')).toBe(true))
    const call = api.find((c) => c.key === 'PATCH /api/platform/orgs/1/')!
    expect(JSON.parse(String(call.init?.body)).modules_pass_down).toBe(true)
  })

  it('Einheiten verlinken auf die Freigabe statt Häkchen im Formular', async () => {
    renderPage('/plattform/organisationen')
    const links = await screen.findAllByRole('link', { name: 'Module freigeben' })
    expect(links[1]).toHaveAttribute('href', '/plattform/module?einheit=2')
  })
})
