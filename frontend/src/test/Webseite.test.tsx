import { act, render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it, vi } from 'vitest'
import App from '../App.tsx'
import { leaveTo } from '../api/peering.ts'
import { AuthProvider } from '../auth/AuthContext.tsx'
import { OrgProvider } from '../org/OrgContext.tsx'
import { PublicationSection } from '../pages/members/PublicationSection.tsx'
import { fakeApi, testOrg, testUser } from './fakeApi.ts'

const SESSION = 'GET /_allauth/browser/v1/auth/session'
const loggedIn = () => ({ status: 200, body: { status: 200, data: { user: testUser } } })
const base = '/api/orgs/7/website/'
// Vorschau öffnen: Schlüssel per Formular an die Webseite (hubiplan-website #196)
const PREVIEW = {
  token: 't',
  url: 'https://www.beispiel.test/vorschau?schluessel=t',
  action: 'https://www.beispiel.test/vorschau/',
  seite: null,
}

/** Abgeschickte Formulare (jsdom schickt nichts ab) */
function spySubmits() {
  const sent: { action: string; method: string; target: string; fields: Record<string, string> }[] =
    []
  vi.spyOn(HTMLFormElement.prototype, 'submit').mockImplementation(function (
    this: HTMLFormElement,
  ) {
    const fields: Record<string, string> = {}
    for (const input of Array.from(this.querySelectorAll('input'))) fields[input.name] = input.value
    sent.push({ action: this.action, method: this.method, target: this.target, fields })
  })
  return sent
}

const website = (state = 'maintenance', extra: Record<string, unknown> = {}) => ({
  state,
  maintenance_text: 'Hier entsteht unsere neue Webseite.',
  blocks: { board: true, events: true, contact: true },
  name_format: 'full',
  show_vacant: false,
  missing_consent: 'omit',
  units_mode: 'all',
  unit_ids: [],
  include_unit_events: true,
  include_parent_events: false,
  include_parent_honors: false,
  allow_indexing: true,
  contact_limit_per_hour: 20,
  public_key: 'abc',
  effective_state: state,
  url: 'https://www.beispiel.test/',
  domains: [{ id: 1, hostname: 'www.beispiel.test', is_primary: true }],
  preview_links: [],
  privacy_mode: 'text',
  privacy_text: '',
  privacy_url: '',
  privacy_generated_at: null,
  checks: [
    { key: 'imprint', label: 'Impressum vollständig', ok: true, blocking: true, hint: '' },
    {
      key: 'privacy',
      label: 'Datenschutzhinweise der Webseite',
      ok: false,
      blocking: true,
      hint: 'Bitte erzeugen oder eintragen.',
    },
    { key: 'domain', label: 'Domain eingetragen', ok: true, blocking: true, hint: '' },
  ],
  ...extra,
})

const data = (site: unknown, moduleEnabled = true) => ({
  module_enabled: moduleEnabled,
  can_manage: true,
  can_edit_content: true,
  preview_only: false,
  block_labels: {
    board: 'Vorstand und Ansprechpartner',
    events: 'Termine und Kalender-Abo',
    contact: 'Kontaktformular',
  },
  units: [],
  website: site,
})

function renderApp(
  routes: Record<string, () => { status: number; body?: unknown }>,
  path = '/webseite',
  extra: string[] = [],
  modules: string[] = [],
) {
  const org = testOrg({
    permissions: ['members.view', 'roles.edit', 'website.edit', ...extra],
    modules: ['members', 'website', ...modules],
  })
  const calls = fakeApi({
    [SESSION]: loggedIn,
    'GET /api/me/organizations/': () => ({ status: 200, body: [org] }),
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
  return calls
}

describe('Webseite', () => {
  it('ohne freigeschaltetes Modul nur ein Hinweis', async () => {
    renderApp({ [`GET ${base}`]: () => ({ status: 200, body: data(null, false) }) })
    expect(await screen.findByText(/ist für TV Beispielhausen nicht freigeschaltet/)).toBeVisible()
    expect(screen.queryByRole('button', { name: 'Webseite einrichten' })).not.toBeInTheDocument()
  })

  it('richtet die Webseite ein und zeigt Zustand, Domain und Vorschau', async () => {
    const calls = renderApp({
      [`GET ${base}`]: () => ({ status: 200, body: data(null) }),
      [`POST ${base}`]: () => ({ status: 201, body: data(website()) }),
      [`GET ${base}held/`]: () => ({ status: 200, body: [] }),
    })
    await userEvent
      .setup()
      .click(await screen.findByRole('button', { name: 'Webseite einrichten' }))
    expect(await screen.findByLabelText(/Zustand der Webseite/)).toHaveValue('maintenance')
    expect(screen.getByRole('button', { name: 'Vorschau öffnen' })).toBeVisible()
    expect(calls.some((c) => c.key === `POST ${base}`)).toBe(true)
    // Domains stehen im eigenen Reiter
    await userEvent.setup().click(screen.getByRole('link', { name: 'Internetadresse' }))
    expect(await screen.findByText('www.beispiel.test')).toBeVisible()
  })

  it('speichert den Zustand automatisch', async () => {
    const calls = renderApp({
      [`GET ${base}`]: () => ({ status: 200, body: data(website()) }),
      [`PUT ${base}`]: () => ({ status: 200, body: data(website('public')) }),
      [`GET ${base}held/`]: () => ({
        status: 200,
        body: [
          {
            id: 1,
            recipient_name: 'Verein',
            sender_name: 'Max',
            sender_email: 'max@example.org',
            subject: 'Angebot',
            body: 'Billige Uhren',
            reason: 'enthält 4 Links',
            created_at: '2026-10-28T10:00:00Z',
          },
        ],
      }),
    })
    const user = userEvent.setup()
    const select = await screen.findByLabelText(/Zustand der Webseite/)
    await user.selectOptions(select, 'public')
    await waitFor(() => expect(calls.some((c) => c.key === `PUT ${base}`)).toBe(true), {
      timeout: 3000,
    })
    const put = calls.find((c) => c.key === `PUT ${base}`)
    expect(JSON.parse(String(put?.init?.body))).toEqual({ state: 'public' })
    // Zurückgehaltene Nachrichten unter „Kontaktformular“
    await user.click(screen.getByRole('link', { name: 'Kontaktformular' }))
    expect(await screen.findByText('Grund: enthält 4 Links')).toBeVisible()
  })

  it('stellt die Startseite zusammen', async () => {
    const home = [
      { key: 'carousel', on: true },
      { key: 'greeting', on: true },
      { key: 'events', on: true },
      { key: 'instagram', on: false },
    ]
    const withHome = {
      ...data(website('maintenance', { home_sections: home, blocks: { events: false } })),
      home_labels: {
        carousel: 'Bilderkarussell',
        greeting: 'Willkommenstext',
        events: 'Nächste Termine',
        instagram: 'Instagram-Beiträge',
      },
      home_needs_block: { events: 'events' },
    }
    const calls = renderApp(
      {
        [`GET ${base}`]: () => ({ status: 200, body: withHome }),
        [`PUT ${base}`]: () => ({ status: 200, body: withHome }),
      },
      '/webseite/startseite',
    )
    const user = userEvent.setup()
    expect(
      await screen.findByText(/Bereich „Termine und Kalender-Abo“ ist oben ausgeschaltet/),
    ).toBeVisible()
    // Reihenfolge per Ziehen (Ralf 10.11.): Griff mit der Tastatur verschieben
    screen.getByRole('button', { name: 'Willkommenstext verschieben' }).focus()
    await user.keyboard('{ArrowUp}')
    await waitFor(() => expect(calls.some((c) => c.key === `PUT ${base}`)).toBe(true), {
      timeout: 3000,
    })
    const put = calls.find((c) => c.key === `PUT ${base}`)
    const body = JSON.parse(String(put?.init?.body))
    const sent = body.home_sections ?? body.draft?.home_sections
    expect(sent.map((s: { key: string }) => s.key)).toEqual([
      'greeting',
      'carousel',
      'events',
      'instagram',
    ])
    expect(screen.queryByRole('button', { name: 'Willkommenstext nach oben' })).toBeNull()
  })

  it('fügt der Startseite einen eigenen Abschnitt hinzu (G3)', async () => {
    const home = [
      { key: 'greeting', on: true },
      { key: 'events', on: true },
    ]
    const withHome = {
      ...data(website('public', { home_sections: home, draft: {} })),
      home_labels: { greeting: 'Willkommenstext', events: 'Nächste Termine' },
      home_kinds: { text: 'Text', banner: 'Banner' },
      home_choices: { roles: [], albums: [], events: [] },
    }
    const calls = renderApp(
      {
        [`GET ${base}`]: () => ({ status: 200, body: withHome }),
        [`PUT ${base}`]: () => ({ status: 200, body: withHome }),
      },
      '/webseite/startseite',
    )
    const user = userEvent.setup()
    await user.click(await screen.findByRole('button', { name: 'Abschnitt hinzufügen' }))
    const dialog = await screen.findByRole('dialog', { name: 'Abschnitt hinzufügen' })
    // Nur die Arten, die der Server anbietet
    expect(within(dialog).queryByRole('button', { name: /Zitat/ })).toBeNull()
    await user.click(within(dialog).getByRole('button', { name: /^Text\s*Überschrift und Text/ }))
    const editor = await screen.findByRole('dialog', { name: 'Text' })
    await user.type(within(editor).getByLabelText('Überschrift (optional)'), 'Über uns')
    // Breite steht unter „Mehr“ (Aussehen als Galerie, webseite-individueller W1)
    await user.click(within(editor).getByText('Mehr: Breite, Ausrichtung, Abstand'))
    await user.click(within(editor).getByRole('button', { name: 'Volle Breite' }))
    await user.click(within(editor).getByRole('button', { name: 'Übernehmen' }))
    await waitFor(
      () => {
        const put = calls.filter((c) => c.key === `PUT ${base}`).at(-1)
        const body = JSON.parse(String(put?.init?.body ?? '{}'))
        const sent = body.draft?.home_sections ?? body.home_sections ?? []
        expect(sent.at(-1)).toMatchObject({
          kind: 'text',
          on: true,
          width: 'full',
          data: { title: 'Über uns' },
        })
      },
      { timeout: 3000 },
    )
  })

  it('öffnet nach der Wahl einer Art gleich den Editor, ohne leeren Abschnitt (UX-Audit WS-17)', async () => {
    const home = [{ key: 'greeting', on: true }]
    const withHome = {
      ...data(website('public', { home_sections: home, draft: {} })),
      home_labels: { greeting: 'Willkommenstext' },
      home_kinds: { text: 'Text' },
      home_choices: { roles: [], albums: [], events: [] },
    }
    const calls = renderApp(
      {
        [`GET ${base}`]: () => ({ status: 200, body: withHome }),
        [`PUT ${base}`]: () => ({ status: 200, body: withHome }),
      },
      '/webseite/startseite',
    )
    const user = userEvent.setup()
    await user.click(await screen.findByRole('button', { name: 'Abschnitt hinzufügen' }))
    const dialog = await screen.findByRole('dialog', { name: 'Abschnitt hinzufügen' })
    await user.click(within(dialog).getByRole('button', { name: /^Text\s*Überschrift und Text/ }))
    const editor = await screen.findByRole('dialog', { name: 'Text' })
    // Das erste Feld hat den Fokus, gespeichert ist noch nichts
    await waitFor(() =>
      expect(document.activeElement).toBe(within(editor).getByLabelText('Überschrift (optional)')),
    )
    await new Promise((r) => setTimeout(r, 1200))
    expect(calls.filter((c) => c.key === `PUT ${base}`)).toHaveLength(0)
    // Schließen ohne Eingabe verwirft den neuen Abschnitt
    await user.click(within(editor).getByRole('button', { name: 'Schließen' }))
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
    expect(screen.queryByText(/Überschrift und Text/)).toBeNull()
    expect(calls.filter((c) => c.key === `PUT ${base}`)).toHaveLength(0)
  })

  it('legt häufige Fragen und eine Anfahrt an (neue Abschnittsarten)', async () => {
    const withHome = {
      ...data(website('public', { home_sections: [{ key: 'greeting', on: true }], draft: {} })),
      home_labels: { greeting: 'Willkommenstext' },
      home_kinds: { faq: 'Häufige Fragen', directions: 'Anfahrt', divider: 'Trenner' },
      home_choices: {
        roles: [],
        albums: [],
        events: [],
        places: [{ id: 7, name: 'Schützenhalle' }],
        categories: [],
        documents: [],
      },
    }
    const calls = renderApp(
      {
        [`GET ${base}`]: () => ({ status: 200, body: withHome }),
        [`PUT ${base}`]: () => ({ status: 200, body: withHome }),
      },
      '/webseite/startseite',
    )
    const user = userEvent.setup()
    const lastSent = () => {
      const put = calls.filter((c) => c.key === `PUT ${base}`).at(-1)
      const body = JSON.parse(String(put?.init?.body ?? '{}'))
      return body.draft?.home_sections ?? body.home_sections ?? []
    }
    await user.click(await screen.findByRole('button', { name: 'Abschnitt hinzufügen' }))
    let dialog = await screen.findByRole('dialog', { name: 'Abschnitt hinzufügen' })
    await user.click(within(dialog).getByRole('button', { name: /^Häufige Fragen/ }))
    let editor = await screen.findByRole('dialog', { name: 'Häufige Fragen' })
    await user.type(within(editor).getByLabelText('Frage'), 'Wie werde ich Mitglied?')
    await user.click(within(editor).getByRole('button', { name: 'Frage hinzufügen' }))
    expect(within(editor).getAllByLabelText('Frage')).toHaveLength(2)
    await user.click(within(editor).getAllByRole('button', { name: 'Frage entfernen' })[1])
    await user.click(within(editor).getByRole('button', { name: 'Übernehmen' }))
    await waitFor(
      () =>
        expect(lastSent().at(-1)).toMatchObject({
          kind: 'faq',
          data: { items: [{ question: 'Wie werde ich Mitglied?' }] },
        }),
      { timeout: 3000 },
    )
    await user.click(screen.getByRole('button', { name: 'Abschnitt hinzufügen' }))
    dialog = await screen.findByRole('dialog', { name: 'Abschnitt hinzufügen' })
    await user.click(within(dialog).getByRole('button', { name: /^Anfahrt/ }))
    editor = await screen.findByRole('dialog', { name: 'Anfahrt' })
    await user.selectOptions(within(editor).getByLabelText('Ort'), 'Schützenhalle')
    await user.click(within(editor).getByRole('button', { name: 'Übernehmen' }))
    await waitFor(
      () =>
        expect(lastSent().at(-1)).toMatchObject({
          kind: 'directions',
          column: 'side',
          data: { place: 7 },
        }),
      { timeout: 3000 },
    )
  })

  it('wählt die Darstellung eines Bereichs im Entwurf (G5, seit 16.11. in der Feinabstimmung)', async () => {
    const withLayouts = {
      ...data(website('public', { draft: {}, layouts: {}, style: {} })),
      style_catalog: { options: { date: ['tile', 'strip', 'card'] }, locks: {} },
      layout_catalog: [
        {
          area: 'events',
          variants: [
            { key: 'list', label: 'Liste nach Monaten' },
            { key: 'calendar', label: 'Monatskalender' },
          ],
        },
      ],
    }
    const calls = renderApp(
      {
        [`GET ${base}`]: () => ({ status: 200, body: withLayouts }),
        [`PUT ${base}`]: () => ({ status: 200, body: withLayouts }),
      },
      '/webseite/bereiche',
    )
    const user = userEvent.setup()
    // Die alte Adresse führt zu „Bereiche der Webseite“ in der Feinabstimmung
    expect(await screen.findByRole('heading', { name: 'Bereiche der Webseite' })).toBeVisible()
    const group = await screen.findByRole('group', { name: 'Ansicht der Termine' })
    expect(within(group).getByRole('button', { name: 'Liste nach Monaten' })).toHaveAttribute(
      'aria-pressed',
      'true',
    )
    await user.click(within(group).getByRole('button', { name: 'Monatskalender' }))
    await waitFor(
      () => {
        const put = calls.filter((c) => c.key === `PUT ${base}`).at(-1)
        const body = JSON.parse(String(put?.init?.body ?? '{}'))
        expect(body.draft?.layouts).toEqual({ events: 'calendar' })
      },
      { timeout: 3000 },
    )
  })

  it('ändert mit „Inhalte bearbeiten“ nur den Inhalt eines Abschnitts (F7)', async () => {
    const home = [
      { key: 'greeting', on: true },
      { key: 'text-1', kind: 'text', on: true, width: 'full', data: { title: 'Über uns' } },
    ]
    const site = (extra: Record<string, unknown>) => ({
      ...data(website('public', { home_sections: home, draft: {}, ...extra })),
      can_manage: false,
      can_edit_home_content: true,
      home_labels: { greeting: 'Willkommenstext' },
      home_kinds: { text: 'Text' },
      home_choices: { roles: [], albums: [], events: [] },
    })
    const edited = [home[0], { ...home[1], data: { title: 'Wer wir sind' } }]
    const org = testOrg({
      permissions: ['members.view', 'webcontent.edit'],
      modules: ['members', 'website'],
    })
    const calls = fakeApi({
      [SESSION]: loggedIn,
      'GET /api/me/organizations/': () => ({ status: 200, body: [org] }),
      [`GET ${base}`]: () => ({ status: 200, body: site({}) }),
      [`PUT ${base}home-content/`]: () => ({
        status: 200,
        body: site({ draft: { home_sections: edited }, draft_content_only: true }),
      }),
      [`POST ${base}home-content/publish/`]: () => ({ status: 200, body: site({}) }),
    })
    render(
      <MemoryRouter initialEntries={['/webseite/startseite']}>
        <AuthProvider>
          <OrgProvider>
            <App />
          </OrgProvider>
        </AuthProvider>
      </MemoryRouter>,
    )
    const user = userEvent.setup()
    // Kein Hinzufügen, kein Verschieben, nur Bearbeiten
    await user.click(await screen.findByRole('button', { name: 'Text bearbeiten' }))
    expect(screen.queryByRole('button', { name: 'Abschnitt hinzufügen' })).toBeNull()
    const editor = await screen.findByRole('dialog', { name: 'Text' })
    expect(within(editor).queryByRole('button', { name: 'Volle Breite' })).toBeNull()
    const title = within(editor).getByLabelText('Überschrift (optional)')
    await user.clear(title)
    await user.type(title, 'Wer wir sind')
    await user.click(within(editor).getByRole('button', { name: 'Übernehmen' }))
    await waitFor(() => {
      const put = calls.filter((c) => c.key === `PUT ${base}home-content/`).at(-1)
      const body = JSON.parse(String(put?.init?.body ?? '{}'))
      expect(body.home_sections[1]).toMatchObject({
        key: 'text-1',
        width: 'full',
        data: { title: 'Wer wir sind' },
      })
    })
    expect(screen.queryByRole('button', { name: 'Verwerfen' })).toBeNull()
    await user.click(await screen.findByRole('button', { name: 'Veröffentlichen' }))
    await waitFor(() =>
      expect(calls.some((c) => c.key === `POST ${base}home-content/publish/`)).toBe(true),
    )
  })

  it('legt eine Hinweisleiste mit Zeitraum an (G6)', async () => {
    const site = data(website('public', { notice_text: '', notice_target: {}, menu_items: [] }))
    const calls = renderApp({
      [`GET ${base}`]: () => ({ status: 200, body: site }),
      [`PUT ${base}`]: () => ({ status: 200, body: site }),
    })
    const user = userEvent.setup()
    await user.type(await screen.findByLabelText('Text der Hinweisleiste'), 'Schützenfest')
    await user.type(screen.getByLabelText('Zeigen bis'), '2099-08-25')
    await user.selectOptions(screen.getByLabelText('Ziel'), 'url')
    await waitFor(
      () => {
        const bodies = calls
          .filter((c) => c.key === `PUT ${base}`)
          .map((c) => JSON.parse(String(c.init?.body ?? '{}')))
        const merged = Object.assign({}, ...bodies)
        expect(merged).toMatchObject({
          notice_text: 'Schützenfest',
          notice_until: '2099-08-25',
          notice_target: { url: 'https://' },
        })
        // Die Hinweisleiste gehört nicht zum Entwurf der Gestaltung
        expect(bodies.some((b) => b.draft?.notice_text)).toBe(false)
      },
      { timeout: 3000 },
    )
  })

  it('speichert die Gestaltung als Datei und lädt sie in den Entwurf (G6)', async () => {
    const designs = [
      { key: 'classic', label: 'Klassisch', hint: 'erfunden', roles: [] },
      { key: 'festive', label: 'Festlich', hint: 'erfunden', roles: [] },
    ]
    const site = {
      ...data(website('public', { draft: {}, style: {}, layouts: {}, color_roles: {} })),
      designs,
    }
    const calls = renderApp(
      {
        [`GET ${base}`]: () => ({ status: 200, body: site }),
        [`PUT ${base}`]: () => ({ status: 200, body: site }),
      },
      '/webseite/fassungen',
    )
    const user = userEvent.setup()
    expect(await screen.findByRole('button', { name: 'Gestaltung speichern' })).toBeVisible()
    const file = new File(
      [
        JSON.stringify({
          format: 'hubiplan-gestaltung',
          version: 1,
          design: 'festive',
          color_roles: { festive: { kopf: 1 } },
          style: { ecken: 'rund' },
          layouts: { events: 'calendar' },
        }),
      ],
      'gestaltung-festive.json',
      { type: 'application/json' },
    )
    await user.upload(screen.getByLabelText('Gestaltung laden'), file)
    expect(await screen.findByText(/Die Gestaltung ist geladen und steht im Entwurf/)).toBeVisible()
    await waitFor(
      () => {
        const put = calls.filter((c) => c.key === `PUT ${base}`).at(-1)
        const body = JSON.parse(String(put?.init?.body ?? '{}'))
        expect(body.draft).toMatchObject({
          design: 'festive',
          color_roles: { festive: { kopf: 1 } },
          style: { ecken: 'rund' },
          layouts: { events: 'calendar' },
        })
      },
      { timeout: 3000 },
    )
    // Eine fremde Datei lehnt die Seite ab
    await user.upload(
      screen.getByLabelText('Gestaltung laden'),
      new File(['{"a":1}'], 'x.json', { type: 'application/json' }),
    )
    expect(await screen.findByText('Die Datei ist keine Gestaltung aus HUBIplan.')).toBeVisible()
  })

  it('legt einen Link nach außen an und hebt ihn als Knopf hervor', async () => {
    const items = [
      {
        key: 'contact',
        label: 'Kontakt',
        default_label: 'Kontakt',
        renamable: true,
        hint: '',
        toggle: 'contact',
        heading: false,
        parent: null,
      },
    ]
    const body = {
      ...data(
        website('maintenance', {
          menu: [{ key: 'contact', children: [] }],
          menu_items: items,
          block_names: {},
          menu_links: {},
          menu_button: '',
        }),
      ),
    }
    const calls = renderApp(
      {
        [`GET ${base}`]: () => ({ status: 200, body }),
        [`PUT ${base}`]: () => ({ status: 200, body }),
      },
      '/webseite/aufbau',
    )
    const user = userEvent.setup()
    await user.click(await screen.findByRole('button', { name: 'Link nach außen hinzufügen' }))
    await user.click(screen.getByRole('button', { name: 'Neuer Link umbenennen' }))
    const name = screen.getByRole('textbox', {
      name: 'Name des Links im Menü (leer: Link entfernen)',
    })
    await user.clear(name)
    await user.type(name, 'Dachverband')
    await user.type(
      screen.getByRole('textbox', { name: 'Adresse des Links (mit https://)' }),
      'https://www.example.org/',
    )
    await user.selectOptions(
      screen.getByRole('combobox', { name: 'Menüpunkt als Knopf hervorheben' }),
      'link:1',
    )
    await waitFor(
      () => {
        const last = calls.filter((c) => c.key === `PUT ${base}`).at(-1)
        const sent = JSON.parse(String(last?.init?.body ?? '{}'))
        expect(sent.block_names).toEqual({ 'link:1': 'Dachverband' })
        expect(sent.menu_links).toEqual({ 'link:1': 'https://www.example.org/' })
        expect(sent.menu_button).toBe('link:1')
      },
      { timeout: 4000 },
    )
  })

  it('setzt einen Menüpunkt nur in den Fuß (Webseite #75)', async () => {
    const items = ['events', 'contact'].map((key) => ({
      key,
      label: key === 'contact' ? 'Kontakt' : 'Termine',
      default_label: key === 'contact' ? 'Kontakt' : 'Termine',
      renamable: true,
      hint: '',
      toggle: key,
      heading: false,
      parent: null,
    }))
    const body = {
      ...data(
        website('maintenance', {
          menu: [
            { key: 'events', children: [] },
            { key: 'contact', children: [] },
          ],
          menu_items: items,
          block_names: {},
          menu_links: {},
          menu_button: '',
          menu_places: {},
        }),
      ),
    }
    const calls = renderApp(
      {
        [`GET ${base}`]: () => ({ status: 200, body }),
        [`PUT ${base}`]: () => ({ status: 200, body }),
      },
      '/webseite/aufbau',
    )
    const user = userEvent.setup()
    await user.click(await screen.findByText('Menüpunkte im Fuß'))
    await user.selectOptions(screen.getByRole('combobox', { name: 'Kontakt' }), 'footer')
    await waitFor(
      () => {
        const last = calls.filter((c) => c.key === `PUT ${base}`).at(-1)
        const sent = JSON.parse(String(last?.init?.body ?? '{}'))
        expect(sent.menu_places).toEqual({ contact: 'footer' })
      },
      { timeout: 4000 },
    )
  })

  it('stellt Stilregler ein, sperrt Vorgaben des Designs und stellt zurück', async () => {
    const roles = [{ key: 'header', label: 'Kopf', default: 0 }]
    const body = {
      ...data(website('maintenance', { design: 'sidebar', color_roles: {}, style: {} })),
      designs: [{ key: 'sidebar', label: 'Seitenleiste', hint: 'erfunden', roles, package: false }],
      style_catalog: {
        options: {
          font: ['system', 'modern', 'festive'],
          logo_pos: ['left', 'center', 'right'],
          logo: 'switch',
          name: 'switch',
        },
        locks: { sidebar: { logo_pos: null } },
      },
    }
    const calls = renderApp(
      {
        [`GET ${base}`]: () => ({ status: 200, body }),
        [`PUT ${base}`]: () => ({ status: 200, body }),
        [`GET ${base}images/`]: () => ({ status: 200, body: [] }),
      },
      '/webseite/feinabstimmung/schrift',
    )
    const user = userEvent.setup()
    const lastStyle = () => {
      const last = calls.filter((c) => c.key === `PUT ${base}`).at(-1)
      return JSON.parse(String(last?.init?.body ?? '{}')).style
    }
    const modern = await screen.findByRole('button', { name: 'Modern' })
    expect(modern).toHaveAttribute('aria-pressed', 'false')
    await user.click(modern)
    expect(modern).toHaveAttribute('aria-pressed', 'true')
    await waitFor(() => expect(lastStyle()).toEqual({ font: 'modern' }), { timeout: 4000 })
    // Bereichsleiste zählt verstellte Regler
    const nav = screen.getByRole('navigation', { name: 'Bereiche der Feinabstimmung' })
    expect(within(nav).getByRole('link', { name: /Schrift/ })).toHaveTextContent('1')
    // Seitenleiste legt die Lage des Wappens selbst fest: eine Zeile mit Link zum Design
    await user.click(within(nav).getByRole('link', { name: /Kopf und Menü/ }))
    expect(
      await screen.findByText(/Legt das Design „Seitenleiste“ selbst fest: Lage des Wappens\./),
    ).toBeVisible()
    expect(screen.getAllByRole('link', { name: 'Design wechseln' }).length).toBeGreaterThan(0)
    expect(screen.queryByRole('button', { name: 'mittig' })).toBeNull()
    // Wappen und Vereinsname stehen seit der Kopf-Galerie (W6 b) unter „Weitere Einstellungen“
    expect(screen.queryByRole('switch', { name: 'Vereinsname' })).toBeNull()
    await user.click(screen.getByRole('button', { name: /Weitere Einstellungen \(2\)/ }))
    // Wappen aus, dann Name aus: das Wappen geht wieder an (nie beide aus)
    await user.click(screen.getByRole('switch', { name: 'Wappen' }))
    await user.click(screen.getByRole('switch', { name: 'Vereinsname' }))
    await waitFor(() => expect(lastStyle()).toEqual({ font: 'modern', logo: true, name: false }), {
      timeout: 4000,
    })
    // Zurück zur Schrift: zweiter Klick stellt zurück
    await user.click(within(nav).getByRole('link', { name: /Schrift/ }))
    const again = await screen.findByRole('button', { name: 'Modern' })
    await user.click(again)
    expect(again).toHaveAttribute('aria-pressed', 'false')
  })

  it('stellt dunkle Darstellung, Kontrast und Karussell ein (Ralf 13.11.)', async () => {
    const roles = [{ key: 'header', label: 'Kopf', default: 0 }]
    const body = {
      ...data(website('maintenance', { design: 'classic', color_roles: {}, style: {} })),
      designs: [{ key: 'classic', label: 'Klassisch', hint: 'erfunden', roles, package: false }],
      style_catalog: {
        options: {
          dark: ['off', 'auto'],
          contrast: 'switch',
          hero: ['low', 'medium', 'normal', 'high'],
          carousel: ['off', 'slow', 'normal'],
        },
        locks: {},
      },
    }
    const calls = renderApp(
      {
        [`GET ${base}`]: () => ({ status: 200, body }),
        [`PUT ${base}`]: () => ({ status: 200, body }),
        [`GET ${base}images/`]: () => ({ status: 200, body: [] }),
      },
      '/webseite/feinabstimmung',
    )
    const user = userEvent.setup()
    const lastStyle = () => {
      const last = calls.filter((c) => c.key === `PUT ${base}`).at(-1)
      return JSON.parse(String(last?.init?.body ?? '{}')).style
    }
    await user.click(await screen.findByRole('link', { name: /Lesbarkeit/ }))
    await user.click(await screen.findByRole('button', { name: 'nach Gerät' }))
    await user.click(screen.getByRole('switch', { name: /^Kontrast erhöht/ }))
    await user.click(screen.getByRole('link', { name: /Titelbild und Startseite/ }))
    await user.click(await screen.findByRole('button', { name: 'mittel' }))
    await user.click(screen.getByRole('button', { name: 'nur von Hand' }))
    await waitFor(
      () =>
        expect(lastStyle()).toEqual({
          dark: 'auto',
          contrast: true,
          hero: 'medium',
          carousel: 'off',
        }),
      { timeout: 4000 },
    )
  })

  it('Feinabstimmung: Design-Stufe, Voreinstellung, Chips, Suche und Zurücksetzen (Ralf 14.11.)', async () => {
    const roles = [{ key: 'header', label: 'Kopf', default: 0 }]
    const body = {
      ...data(
        website('maintenance', {
          design: 'classic',
          color_roles: {},
          style: {},
          home_sections: [{ key: 'carousel', on: false }],
          blocks: { board: true, events: true, search: false },
        }),
      ),
      designs: [{ key: 'classic', label: 'Klassisch', hint: 'erfunden', roles, package: false }],
      style_catalog: {
        options: {
          font: ['system', 'modern', 'festive'],
          corners: ['square', 'slight', 'round'],
          logo: 'switch',
          logo_pos: ['left', 'center', 'right'],
          search: ['nav', 'header', 'footer'],
          hero_shade: ['none', 'light', 'strong'],
          hero_tint: ['dark', 'primary', 'accent'],
          size: ['normal', 'large', 'xlarge'],
          contrast: 'switch',
        },
        locks: {},
        defaults: { classic: { font: 'system', logo: true, logo_pos: 'left' } },
        presets: { readable: { size: 'large', contrast: true }, calm: { corners: 'slight' } },
      },
    }
    const calls = renderApp(
      {
        [`GET ${base}`]: () => ({ status: 200, body }),
        [`PUT ${base}`]: () => ({ status: 200, body }),
        [`GET ${base}images/`]: () => ({ status: 200, body: [] }),
      },
      '/webseite/feinabstimmung',
    )
    const user = userEvent.setup()
    const lastStyle = () => {
      const last = calls.filter((c) => c.key === `PUT ${base}`).at(-1)
      return JSON.parse(String(last?.init?.body ?? '{}')).style
    }
    const nav = await screen.findByRole('navigation', { name: 'Bereiche der Feinabstimmung' })
    // Ohne Bereich: Schnellstart mit Voreinstellungen
    expect(screen.getByRole('heading', { name: 'Schnellstart' })).toBeVisible()
    // Die Stufe des Designs ist markiert
    await user.click(within(nav).getByRole('link', { name: /Schrift/ }))
    const system = await screen.findByRole('button', { name: 'System' })
    expect(system).toHaveClass('is-default')
    expect(screen.getByRole('button', { name: 'Modern' })).not.toHaveClass('is-default')
    // Was nicht greift, bleibt sichtbar und sagt warum (ohne Titelbild, ohne Suche)
    await user.click(within(nav).getByRole('link', { name: /Titelbild und Startseite/ }))
    expect(
      (await screen.findAllByText(/Die Startseite zeigt kein Titelbild/)).length,
    ).toBeGreaterThan(0)
    expect(screen.queryByRole('button', { name: 'leicht' })).toBeNull()
    // Voreinstellung setzt mehrere Regler; Hinweis mit „Rückgängig“
    await user.click(within(nav).getByRole('link', { name: /Schnellstart/ }))
    await user.click(await screen.findByRole('button', { name: /^Gut lesbar/ }))
    await waitFor(() => expect(lastStyle()).toEqual({ size: 'large', contrast: true }), {
      timeout: 4000,
    })
    expect(screen.getByText('Voreinstellung „Gut lesbar“ übernommen.')).toBeVisible()
    expect(within(nav).getByRole('link', { name: /Lesbarkeit/ })).toHaveTextContent('2')
    // „Nur Verstelltes“ listet alle verstellten Regler; × stellt einen zurück
    await user.click(within(nav).getByRole('link', { name: /Nur Verstelltes/ }))
    const list = await screen.findByRole('list', { name: 'Verstellte Regler' })
    expect(within(list).getByRole('link', { name: /Schriftgröße: größer/ })).toBeVisible()
    await user.click(within(list).getByRole('button', { name: 'Kontrast erhöht zurücksetzen' }))
    await waitFor(() => expect(lastStyle()).toEqual({ size: 'large' }), { timeout: 4000 })
    // Suche über alle Bereiche, auch Weitere Einstellungen und Verschobenes
    const search = screen.getByRole('searchbox', { name: 'Regler suchen' })
    await user.type(search, 'Wappen')
    expect(screen.getByRole('switch', { name: 'Wappen' })).toBeVisible()
    expect(screen.queryByRole('button', { name: 'System' })).toBeNull()
    await user.clear(search)
    await user.type(search, 'Anrede')
    expect(screen.getByText(/Steht jetzt unter Webseite › Übersicht › Anrede/)).toBeVisible()
    await user.clear(search)
    await user.type(search, 'gibtesnicht')
    expect(screen.getByText('Kein Regler gefunden.')).toBeVisible()
    await user.clear(search)
    // Erklärung hinter (i)
    await user.click(within(nav).getByRole('link', { name: /Lesbarkeit/ }))
    const info = await screen.findByRole('button', { name: 'Erklärung zu „Kontrast erhöht“' })
    expect(
      screen.queryByText('Dunklere Schrift und kräftigere Linien, leichter zu lesen.'),
    ).toBeNull()
    await user.click(info)
    expect(
      screen.getByText('Dunklere Schrift und kräftigere Linien, leichter zu lesen.'),
    ).toBeVisible()
    // ↺ am Regler stellt zurück, „Rückgängig“ holt es wieder
    await user.click(screen.getByRole('button', { name: 'Schriftgröße zurücksetzen' }))
    await waitFor(() => expect(lastStyle()).toEqual({}), { timeout: 4000 })
    const undo = screen.getByRole('group', { name: 'Verlauf der Gestaltung' })
    await user.click(within(undo).getByRole('button', { name: /Rückgängig/ }))
    await waitFor(() => expect(lastStyle()).toEqual({ size: 'large' }), { timeout: 4000 })
    await user.click(within(undo).getByRole('button', { name: /Wiederholen/ }))
    await waitFor(() => expect(lastStyle()).toEqual({}), { timeout: 4000 })
  })

  it('„Zeigen“: Klick in die Vorschau öffnet den Bereich (Ralf 16.11.)', async () => {
    const roles = [{ key: 'header', label: 'Kopf', default: 0 }]
    const body = {
      ...data(website('maintenance', { design: 'classic', color_roles: {}, style: {}, draft: {} })),
      designs: [{ key: 'classic', label: 'Klassisch', hint: 'erfunden', roles, package: false }],
      style_catalog: { options: { footer: ['dark', 'light', 'color'] }, locks: {} },
    }
    renderApp(
      {
        [`GET ${base}`]: () => ({ status: 200, body }),
        [`POST ${base}preview/`]: () => ({
          status: 200,
          body: PREVIEW,
        }),
        [`GET ${base}images/`]: () => ({ status: 200, body: [] }),
      },
      '/webseite/feinabstimmung',
    )
    spySubmits()
    const user = userEvent.setup()
    const frame = (await screen.findByTitle('Vorschau der Webseite')) as HTMLIFrameElement
    // Ältere Webseiten melden sich nicht: kein Knopf
    expect(screen.queryByRole('button', { name: /Zeigen/ })).toBeNull()
    // Der Browser nennt bei jeder Nachricht den Ursprung des Absenders: hier die Vorschau
    const send = (
      data: unknown,
      source: MessageEventSource | null = frame.contentWindow,
      origin = 'https://www.beispiel.test',
    ) =>
      act(() => {
        window.dispatchEvent(new MessageEvent('message', { data, source, origin }))
      })
    send({ hubiplan: 'zeigen-bereit' })
    const point = await screen.findByRole('button', { name: /Zeigen/ })
    await user.click(point)
    expect(point).toHaveAttribute('aria-pressed', 'true')
    // Fremde Fenster zählen nicht
    send({ hubiplan: 'bereich', bereich: 'fuss' }, window)
    expect(screen.queryByRole('heading', { name: 'Fuß', level: 2 })).toBeNull()
    // Hat sich die Vorschau auf eine fremde Seite bewegt, zählt ihre Nachricht nicht
    send({ hubiplan: 'bereich', bereich: 'fuss' }, frame.contentWindow, 'https://fremd.example')
    expect(screen.queryByRole('heading', { name: 'Fuß', level: 2 })).toBeNull()
    send({ hubiplan: 'bereich', bereich: 'fuss' })
    expect(await screen.findByRole('heading', { name: 'Fuß', level: 2 })).toBeVisible()
  })

  it('Vorschau springt zur geänderten Stelle (Ralf 14.11.)', async () => {
    const { previewUrl } = await import('../pages/website/DesignPreview.tsx')
    const { previewFocus } = await import('../pages/website/styleTuningCatalog.ts')
    const b = 'https://www.beispiel.test/'
    expect(previewUrl(b, 2, previewFocus('footer', true))).toBe(`${b}vorschau/design/?neu=2#fuss`)
    expect(previewUrl(b, 3, previewFocus('page_title', true))).toBe(
      `${b}vorschau/design/?neu=3&ziel=unterseite`,
    )
    expect(previewUrl(b, 4, previewFocus('date_text', false))).toBe(`${b}vorschau/design/?neu=4`)
    // Webseite #96: Größe des Seitentitels zeigt ebenfalls eine Unterseite
    expect(previewFocus('title_size', true)).toEqual({ target: 'unterseite' })
    expect(previewFocus('nav_mobile', true)).toEqual({ target: 'kopf', device: 'phone' })
    expect(previewUrl(b, 5, previewFocus('font', true))).toBe(`${b}vorschau/design/?neu=5`)
  })

  it('legt Gestaltung als Entwurf an, zeigt die Vorschau und veröffentlicht (G2)', async () => {
    const roles = [{ key: 'header', label: 'Kopf', default: 0 }]
    const site = (draft: Record<string, unknown>, versions: unknown[] = []) => ({
      ...data(
        website('maintenance', {
          design: 'classic',
          color_roles: {},
          style: {},
          draft,
          design_versions: versions,
        }),
      ),
      designs: [{ key: 'classic', label: 'Klassisch', hint: 'erfunden', roles, package: false }],
      style_catalog: { options: { font: ['system', 'modern', 'festive'] }, locks: {} },
    })
    const versions = [
      { id: 2, published_at: '2026-11-10T13:00:00Z', published_by: 'Erika Muster' },
      { id: 1, published_at: '2026-11-09T13:00:00Z', published_by: '' },
    ]
    const calls = renderApp(
      {
        [`GET ${base}`]: () => ({ status: 200, body: site({}) }),
        [`PUT ${base}`]: () => ({ status: 200, body: site({ style: { font: 'modern' } }) }),
        [`POST ${base}preview/`]: () => ({
          status: 200,
          body: PREVIEW,
        }),
        [`POST ${base}design/publish/`]: () => ({ status: 200, body: site({}, versions) }),
        [`GET ${base}images/`]: () => ({ status: 200, body: [] }),
      },
      '/webseite/feinabstimmung/schrift',
    )
    const sent = spySubmits()
    const user = userEvent.setup()
    expect(await screen.findByText('Alles veröffentlicht.')).toBeInTheDocument()
    const frame = await screen.findByTitle('Vorschau der Webseite')
    // Der Schlüssel geht per Formular (POST) in den Rahmen, nicht in dessen Adresse
    await waitFor(() => expect(sent).toHaveLength(1))
    expect(sent[0]).toEqual({
      action: 'https://www.beispiel.test/vorschau/',
      method: 'post',
      target: frame.getAttribute('name'),
      fields: { schluessel: 't' },
    })
    expect(frame.getAttribute('name')).toMatch(/^vorschau-/)
    expect(frame).not.toHaveAttribute('src')
    // „In neuem Fenster“ zeigt die Webseite ohne Schlüssel
    expect(screen.getByRole('link', { name: 'In neuem Fenster' })).toHaveAttribute(
      'href',
      'https://www.beispiel.test/',
    )
    await user.click(screen.getByRole('button', { name: 'Modern' }))
    await waitFor(
      () => {
        const last = calls.filter((c) => c.key === `PUT ${base}`).at(-1)
        const sent = JSON.parse(String(last?.init?.body ?? '{}'))
        expect(sent).toEqual({ draft: { style: { font: 'modern' } } })
      },
      { timeout: 4000 },
    )
    expect(
      await screen.findByText(
        'Nicht veröffentlichte Änderungen. Besucher sehen noch den bisherigen Stand.',
      ),
    ).toBeInTheDocument()
    // Nach dem Speichern lädt die Vorschau neu, ohne neuen Schlüssel
    await waitFor(() =>
      expect(screen.getByTitle('Vorschau der Webseite')).toHaveAttribute(
        'src',
        'https://www.beispiel.test/vorschau/design/?neu=1',
      ),
    )
    await user.click(screen.getByRole('button', { name: 'Veröffentlichen' }))
    expect(await screen.findByText('Alles veröffentlicht.')).toBeInTheDocument()
    expect(calls.some((c) => c.key === `POST ${base}design/publish/`)).toBe(true)
    // Frühere Fassungen stehen unter „Fassungen“ (S3, Ralf 14.11.)
    await user.click(screen.getByRole('link', { name: 'Fassungen' }))
    expect(await screen.findByText('Frühere Fassungen der Gestaltung')).toBeInTheDocument()
    expect(screen.getAllByRole('button', { name: 'Zurückholen' })).toHaveLength(1)
  })

  it('Vorschau schon verbunden: Design-Cookie per Formular zurücksetzen', async () => {
    const { PREVIEW_PREFIX } = await import('../auth/browserTraces.ts')
    sessionStorage.setItem(`${PREVIEW_PREFIX}abc`, String(Date.now()))
    const roles = [{ key: 'header', label: 'Kopf', default: 0 }]
    const body = {
      ...data(website('maintenance', { design: 'classic', color_roles: {}, style: {}, draft: {} })),
      designs: [{ key: 'classic', label: 'Klassisch', hint: 'erfunden', roles, package: false }],
      style_catalog: { options: { font: ['system', 'modern'] }, locks: {} },
    }
    const sent = spySubmits()
    const calls = renderApp(
      {
        [`GET ${base}`]: () => ({ status: 200, body }),
        [`GET ${base}images/`]: () => ({ status: 200, body: [] }),
      },
      '/webseite/feinabstimmung/schrift',
    )
    const frame = await screen.findByTitle('Vorschau der Webseite')
    await waitFor(() => expect(sent).toHaveLength(1))
    expect(sent[0]).toEqual({
      action: 'https://www.beispiel.test/vorschau/design/',
      method: 'post',
      target: frame.getAttribute('name'),
      fields: {},
    })
    // Ohne neuen Schlüssel
    expect(calls.some((c) => c.key === `POST ${base}preview/`)).toBe(false)
  })

  it('„Vorschau öffnen“ schickt den Schlüssel per Formular in ein neues Fenster', async () => {
    const sent = spySubmits()
    renderApp({
      [`GET ${base}`]: () => ({ status: 200, body: data(website()) }),
      [`GET ${base}held/`]: () => ({ status: 200, body: [] }),
      [`POST ${base}preview/`]: () => ({
        status: 200,
        body: { ...PREVIEW, seite: 'www.beispiel.test' },
      }),
    })
    const user = userEvent.setup()
    await user.click(await screen.findByRole('button', { name: 'Vorschau öffnen' }))
    await waitFor(() => expect(sent).toHaveLength(1))
    expect(sent[0]).toEqual({
      action: 'https://www.beispiel.test/vorschau/',
      method: 'post',
      target: '_blank',
      fields: { schluessel: 't', seite: 'www.beispiel.test' },
    })
    // Blockt der Browser das Fenster, schickt ein Knopf dasselbe Formular (ohne noreferrer)
    const again = screen.getByRole('button', { name: 'Vorschau hier öffnen' })
    const form = again.closest('form') as HTMLFormElement
    expect(form).toHaveAttribute('method', 'post')
    expect(form).toHaveAttribute('action', 'https://www.beispiel.test/vorschau/')
    expect(form).toHaveAttribute('target', '_blank')
    expect(form).not.toHaveAttribute('rel')
    expect(Object.fromEntries(new FormData(form))).toEqual({
      schluessel: 't',
      seite: 'www.beispiel.test',
    })
  })

  it('„Vorschau ansehen“ eines Designs schickt das Design im Formular mit', async () => {
    const roles = [{ key: 'header', label: 'Kopf', default: 0 }]
    const body = {
      ...data(website('maintenance', { design: 'classic', color_roles: {} })),
      designs: [
        { key: 'classic', label: 'Klassisch', hint: 'erfunden', roles, package: false },
        { key: 'festive', label: 'Festlich', hint: 'erfunden', roles, package: false },
      ],
    }
    const sent = spySubmits()
    renderApp(
      {
        [`GET ${base}`]: () => ({ status: 200, body }),
        [`POST ${base}preview/`]: () => ({ status: 200, body: PREVIEW }),
      },
      '/webseite/gestaltung',
    )
    const user = userEvent.setup()
    const buttons = await screen.findAllByRole('button', { name: 'Vorschau ansehen' })
    await user.click(buttons[1])
    await waitFor(() => expect(sent).toHaveLength(1))
    expect(sent[0]).toEqual({
      action: 'https://www.beispiel.test/vorschau/',
      method: 'post',
      target: '_blank',
      fields: { schluessel: 't', design: 'festive' },
    })
    const form = screen.getByRole('button', { name: 'Vorschau hier öffnen' }).closest('form')
    expect(Object.fromEntries(new FormData(form as HTMLFormElement))).toEqual({
      schluessel: 't',
      design: 'festive',
    })
  })

  it('warnt am Regler vor schwer lesbarer Fraktur (UX-Audit WS-15)', async () => {
    const roles = [{ key: 'header', label: 'Kopf', default: 0 }]
    const body = {
      ...data(
        website('public', {
          design: 'classic',
          color_roles: {},
          style: { heading_font: 'fraktur' },
          draft: {},
        }),
      ),
      designs: [{ key: 'classic', label: 'Klassisch', hint: 'erfunden', roles, package: false }],
      style_catalog: { options: { heading_font: ['text', 'fraktur'] }, locks: {} },
    }
    renderApp(
      {
        [`GET ${base}`]: () => ({ status: 200, body }),
        [`POST ${base}preview/`]: () => ({
          status: 200,
          body: PREVIEW,
        }),
        [`GET ${base}images/`]: () => ({ status: 200, body: [] }),
      },
      '/webseite/feinabstimmung/schrift',
    )
    spySubmits()
    expect(await screen.findByText(/Fraktur ist für viele schwer lesbar/)).toHaveAttribute(
      'role',
      'note',
    )
  })

  it('heftet die Leiste mit offenen Änderungen in Menü und Bereiche oben an', async () => {
    const body = data(website('public', { draft: { style: { font: 'modern' } } }))
    renderApp({ [`GET ${base}`]: () => ({ status: 200, body }) }, '/webseite/aufbau')
    const text = await screen.findByText(
      'Nicht veröffentlichte Änderungen. Besucher sehen noch den bisherigen Stand.',
    )
    const bar = text.closest('.draft-bar') as HTMLElement
    expect(bar).toHaveClass('draft-bar-sticky')
    // Steht vor der ersten Karte, nicht mitten zwischen den Karten
    const first = screen.getByRole('heading', { name: 'Seiten' })
    expect(bar.compareDocumentPosition(first) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
    // „Veröffentlichen“ ist der Hauptknopf, „Verwerfen“ der Nebenknopf
    expect(screen.getByRole('button', { name: 'Veröffentlichen' })).toHaveClass('button-primary')
    expect(screen.getByRole('button', { name: 'Verwerfen' })).not.toHaveClass('button-primary')
  })

  it('sortiert die Untereinheiten direkt in der Liste der Webseite (Ralf 15.11.)', async () => {
    const units = [
      { id: 1, name: 'Jägerzug', parent: null },
      { id: 2, name: 'Fahnenzug', parent: null },
      { id: 3, name: 'Tambourcorps', parent: 1 },
    ]
    const site = website('public', { units_mode: 'selected', unit_ids: [1] })
    const body = { ...data(site), units, can_sort_units: true }
    const calls = renderApp(
      {
        [`GET ${base}`]: () => ({ status: 200, body }),
        'POST /api/orgs/7/departments/reorder/': () => ({ status: 200, body: {} }),
      },
      '/webseite/aufbau',
      ['settings.edit'],
    )
    // Häkchen bleiben, dazu je Zeile ein Griff
    expect(await screen.findByRole('checkbox', { name: 'Jägerzug' })).toBeChecked()
    expect(screen.getByRole('checkbox', { name: 'Tambourcorps' })).not.toBeChecked()
    const handle = screen.getByRole('button', { name: 'Fahnenzug verschieben' })
    handle.focus()
    await userEvent.keyboard('{ArrowUp}')
    await waitFor(() =>
      expect(calls.some((c) => c.key === 'POST /api/orgs/7/departments/reorder/')).toBe(true),
    )
    const call = calls.find((c) => c.key === 'POST /api/orgs/7/departments/reorder/')
    expect(JSON.parse(String(call?.init?.body))).toEqual({ parent: null, ids: [2, 1] })
  })

  it('zeigt ohne Recht „Einheit bearbeiten“ nur die Häkchen ohne Griff', async () => {
    const units = [
      { id: 1, name: 'Jägerzug', parent: null },
      { id: 2, name: 'Fahnenzug', parent: null },
    ]
    const site = website('public', { units_mode: 'selected', unit_ids: [] })
    const body = { ...data(site), units, can_sort_units: false }
    renderApp({ [`GET ${base}`]: () => ({ status: 200, body }) }, '/webseite/aufbau')
    expect(await screen.findByRole('checkbox', { name: 'Fahnenzug' })).not.toBeChecked()
    expect(screen.queryByRole('button', { name: /verschieben/ })).not.toBeInTheDocument()
  })

  it.each([
    { units: [], parents: false, unitsBox: false, parentBox: false },
    { units: [], parents: true, unitsBox: false, parentBox: true },
    { units: [{ id: 7, name: 'Jägerzug' }], parents: false, unitsBox: true, parentBox: false },
  ])(
    'zeigt im Block Termine nur Häkchen für Einheiten, die es gibt (%o)',
    async ({ units, parents, unitsBox, parentBox }) => {
      const site = website('public', { include_unit_events: true, include_parent_events: false })
      const body = { ...data(site), units, has_parent_units: parents }
      renderApp(
        { [`GET ${base}`]: () => ({ status: 200, body }) },
        '/webseite/aufbau',
        [],
        ['events'],
      )
      await screen.findByRole('heading', { name: 'Seiten' })
      // Der Block „Startseite“ ohne Funktion ist weg
      expect(screen.queryByRole('heading', { name: 'Startseite' })).not.toBeInTheDocument()
      // Weder Einheiten darunter noch darüber: der ganze Block entfällt
      const heading = screen.queryByRole('heading', { name: 'Termine' })
      if (unitsBox || parentBox) expect(heading).toBeInTheDocument()
      else expect(heading).not.toBeInTheDocument()
      const u = screen.queryByRole('checkbox', {
        name: 'Öffentliche Termine der Untereinheiten im Kalender der Webseite',
      })
      const p = screen.queryByRole('checkbox', {
        name: /Öffentliche Termine der übergeordneten Einheiten/,
      })
      if (unitsBox) expect(u).toBeChecked()
      else expect(u).not.toBeInTheDocument()
      if (parentBox) expect(p).not.toBeChecked()
      else expect(p).not.toBeInTheDocument()
    },
  )

  it('zeigt eingespielte Designs und lädt Pakete für die eigene Einheit', async () => {
    const roles = [{ key: 'header', label: 'Kopf', default: 0 }]
    const designs = [
      { key: 'classic', label: 'Klassisch', hint: 'erfunden', roles, package: false },
      {
        key: 'hubertus',
        label: 'Musterdesign',
        hint: 'erfunden',
        roles,
        package: true,
        sketch: 'classic',
      },
    ]
    const body = (admin: boolean) => ({
      ...data(website('maintenance', { design: 'hubertus', color_roles: {} })),
      designs,
      can_import_designs: admin,
    })
    const check = {
      key: 'muster',
      label: 'Muster',
      label_en: '',
      hint: '',
      sketch: 'classic',
      roles: ['header'],
      templates: ['seite/kopf.html'],
      css_bytes: 20,
      warnings: [],
      exists: false,
      source: 'classic',
    }
    const calls = renderApp(
      {
        [`GET ${base}`]: () => ({ status: 200, body: body(true) }),
        [`GET ${base}design-packages/`]: () => ({ status: 200, body: [] }),
        [`POST ${base}design-packages/`]: () => ({
          status: 200,
          body: { ok: true, package: check },
        }),
      },
      '/webseite/gestaltung',
    )
    const user = userEvent.setup()
    expect(await screen.findByRole('radio', { name: /Musterdesign/ })).toBeChecked()
    expect(screen.getByText('Eigenes Design')).toBeInTheDocument()
    await user.click(screen.getByText('Design weitergeben'))
    expect(screen.getByRole('button', { name: 'Als Paket speichern' })).toBeInTheDocument()
    const file = new File(['PK'], 'design-classic.zip', { type: 'application/zip' })
    await user.upload(screen.getByLabelText('Designpaket (ZIP)'), file)
    await user.type(screen.getByLabelText('Kürzel'), 'muster')
    await user.click(screen.getByRole('button', { name: 'Prüfen' }))
    expect(await screen.findByText(/Paket in Ordnung/)).toBeInTheDocument()
    expect(screen.getByText(/Farbzuordnung von „classic“/)).toBeInTheDocument()
    const post = calls.find((c) => c.key === `POST ${base}design-packages/`)
    const form = post?.init?.body as FormData
    expect(form.get('key')).toBe('muster')
    expect(form.get('check')).toBe('1')
    // Ohne Plattformrecht immer nur für die eigene Einheit (#481)
    expect(form.get('unit')).toBe('1')
    expect(screen.queryByLabelText('nur für diese Einheit')).not.toBeInTheDocument()
    expect(screen.queryByText('Designs der Einheiten')).not.toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Einspielen' })).toBeEnabled()
  })

  it('Plattformverwalter sperren Designs der Einheiten', async () => {
    const body = {
      ...data(website('maintenance', { design: 'classic', color_roles: {} })),
      designs: [{ key: 'classic', label: 'Klassisch', hint: 'erfunden', roles: [] }],
      can_import_designs: true,
      designs_platform: true,
    }
    const unitPackage = {
      id: 7,
      key: 'eigen',
      label: 'Eigenes Muster',
      unit: 'Musterverein',
      blocked: false,
      css_bytes: 20,
      created_at: '2026-11-15T10:00:00Z',
      updated_at: '2026-11-15T10:00:00Z',
    }
    const calls = renderApp(
      {
        [`GET ${base}`]: () => ({ status: 200, body }),
        [`GET ${base}design-packages/`]: () => ({ status: 200, body: [] }),
        [`GET ${base}design-package-units/`]: () => ({ status: 200, body: [unitPackage] }),
        [`PATCH ${base}design-package-units/`]: () => ({
          status: 200,
          body: { ...unitPackage, blocked: true },
        }),
      },
      '/webseite/gestaltung',
    )
    const user = userEvent.setup()
    await user.click(await screen.findByText('Design weitergeben'))
    expect(screen.getByLabelText('nur für diese Einheit')).not.toBeChecked()
    expect(await screen.findByText('Designs der Einheiten')).toBeInTheDocument()
    expect(screen.getByText('Musterverein')).toBeInTheDocument()
    await user.click(screen.getByLabelText('gesperrt'))
    const patch = calls.find((c) => c.key === `PATCH ${base}design-package-units/`)
    expect(JSON.parse(patch?.init?.body as string)).toEqual({ id: 7, blocked: true })
    expect(await screen.findByLabelText('gesperrt')).toBeChecked()
  })

  it('ohne Verwaltungsrecht kein Einspielen', async () => {
    const body = {
      ...data(website('maintenance', { design: 'classic', color_roles: {} })),
      designs: [{ key: 'classic', label: 'Klassisch', hint: 'erfunden', roles: [] }],
      can_import_designs: false,
    }
    renderApp({ [`GET ${base}`]: () => ({ status: 200, body }) }, '/webseite/gestaltung')
    const user = userEvent.setup()
    await user.click(await screen.findByText('Design weitergeben'))
    expect(screen.getByRole('button', { name: 'Als Paket speichern' })).toBeInTheDocument()
    expect(screen.queryByText('Design aus Paket laden')).not.toBeInTheDocument()
  })

  it('wählt ein Design und ordnet Farben zu', async () => {
    const designs = ['classic', 'festive', 'sidebar', 'stage', 'newspaper'].map((key) => ({
      key,
      label: {
        classic: 'Klassisch',
        festive: 'Festlich',
        sidebar: 'Seitenleiste',
        stage: 'Bühne',
        newspaper: 'Zeitung',
      }[key],
      hint: 'erfunden',
      roles: [
        { key: 'header', label: 'Kopf', default: 0 },
        { key: 'footer', label: 'Fuß', default: 'dark' },
      ],
    }))
    const body = {
      ...data(website('maintenance', { design: 'classic', color_roles: {} })),
      designs,
      palette: [
        { color: '#1f4e2c', on_color: '#ffffff', name: 'Grün' },
        { color: '#c9a227', on_color: '#1d2421', name: 'Gold' },
        { color: '#8b1e2d', on_color: '#ffffff', name: 'Weinrot' },
      ],
    }
    const calls = renderApp(
      {
        [`GET ${base}`]: () => ({ status: 200, body }),
        [`PUT ${base}`]: () => ({ status: 200, body }),
      },
      '/webseite/gestaltung',
    )
    const user = userEvent.setup()
    await user.click(await screen.findByRole('radio', { name: /Festlich/ }))
    await waitFor(() => expect(calls.some((c) => c.key === `PUT ${base}`)).toBe(true), {
      timeout: 3000,
    })
    const put = calls.find((c) => c.key === `PUT ${base}`)
    expect(JSON.parse(String(put?.init?.body)).design).toBe('festive')
    expect(screen.getAllByRole('button', { name: 'Vorschau ansehen' })).toHaveLength(5)
    await user.selectOptions(screen.getByLabelText('Fuß'), '2')
    await waitFor(
      () =>
        expect(
          calls.some(
            (c) =>
              c.key === `PUT ${base}` &&
              JSON.parse(String(c.init?.body)).color_roles?.festive?.footer === 2,
          ),
        ).toBe(true),
      { timeout: 3000 },
    )
    expect(screen.getAllByRole('option', { name: /3\. Farbe \(Weinrot\)/ }).length).toBeGreaterThan(
      0,
    )
  })

  it('alte Adresse Webseite › Datenschutz führt zu Einstellungen › Datenschutz', async () => {
    renderApp(
      {
        [`GET ${base}`]: () => ({ status: 200, body: data(website()) }),
        [`GET ${base}held/`]: () => ({ status: 200, body: [] }),
        'GET /api/orgs/7/departments/': () => ({ status: 200, body: [] }),
        'GET /api/orgs/7/imprint/': () => ({ status: 404, body: { detail: 'Nicht gefunden.' } }),
      },
      '/webseite/datenschutz',
      // Den Punkt unter Einstellungen gibt es nur mit Leserecht auf die Einstellungen (W-01)
      ['settings.view'],
    )
    expect(
      await screen.findByRole('heading', { name: 'Datenschutzhinweise der Webseite' }),
    ).toBeVisible()
    expect(
      screen.getAllByRole('link', { name: 'Datenschutz' }).map((a) => a.getAttribute('href')),
    ).toContain('/einstellungen/datenschutz')
  })

  it('verlinkt in der Prüfliste das Feld „Verantwortlich“ im Impressum', async () => {
    const site = website('maintenance', {
      checks: [
        {
          key: 'responsible',
          label: 'Verantwortlich für den Inhalt (§ 18 Abs. 2 MStV)',
          ok: false,
          blocking: false,
          hint: 'Die Webseite hat eigene Texte.',
        },
      ],
    })
    renderApp({
      [`GET ${base}`]: () => ({ status: 200, body: data(site) }),
      [`GET ${base}held/`]: () => ({ status: 200, body: [] }),
    })
    // Ralf 2026-10-31: „Wo mache ich das? Kann das hier verlinkt werden?“
    expect(await screen.findByRole('link', { name: 'Erledigen' })).toHaveAttribute(
      'href',
      '/einstellungen/impressum?feld=verantwortlich',
    )
  })

  it('zeigt die Prüfliste und erzeugt die Datenschutzhinweise', async () => {
    const generated = website('maintenance', {
      privacy_text: 'Datenschutzhinweise für die Webseite von TV Beispielhausen',
      privacy_generated_at: '2026-10-28T10:00:00Z',
      checks: [
        { key: 'imprint', label: 'Impressum vollständig', ok: true, blocking: true, hint: '' },
        {
          key: 'privacy',
          label: 'Datenschutzhinweise der Webseite',
          ok: true,
          blocking: true,
          hint: '',
        },
        { key: 'domain', label: 'Domain eingetragen', ok: true, blocking: true, hint: '' },
      ],
    })
    const calls = renderApp({
      [`GET ${base}`]: () => ({ status: 200, body: data(website()) }),
      [`GET ${base}held/`]: () => ({ status: 200, body: [] }),
      [`POST ${base}privacy/generate/`]: () => ({ status: 200, body: data(generated) }),
      'GET /api/orgs/7/departments/': () => ({ status: 200, body: [] }),
      'GET /api/orgs/7/imprint/': () => ({ status: 404, body: { detail: 'Nicht gefunden.' } }),
    })
    expect(await screen.findByText('Prüfliste vor dem Veröffentlichen')).toBeVisible()
    expect(screen.getByText(/Bitte erzeugen oder eintragen/)).toBeVisible()
    const user = userEvent.setup()
    // Die Prüfliste führt direkt zu Einstellungen › Datenschutz
    await user.click(screen.getByRole('link', { name: 'Erledigen' }))
    expect(await screen.findByText(/Zwei getrennte Texte für zwei Personengruppen/)).toBeVisible()
    await user.click(await screen.findByRole('button', { name: 'Textentwurf erzeugen' }))
    expect(
      await screen.findByRole('textbox', { name: 'Entwurf der Datenschutzhinweise' }),
    ).toHaveTextContent('Datenschutzhinweise für die Webseite von TV Beispielhausen')
    expect(calls.some((c) => c.key === `POST ${base}privacy/generate/`)).toBe(true)
  })
})

describe('Inhalte der Webseite', () => {
  const text = (over: Record<string, unknown> = {}) => ({
    id: 5,
    kind: 'page',
    kind_label: 'Textseite',
    department: null,
    department_name: null,
    slug: 'geschichte',
    menu_position: 0,
    show_in_menu: true,
    title: 'Geschichte',
    is_published: false,
    has_changes: true,
    published_at: null,
    updated_at: '2026-10-28T10:00:00Z',
    body: 'Gegründet 1920.',
    image: null,
    image_data: null,
    gallery: [],
    gallery_interval: 7,
    gallery_random: false,
    published_title: '',
    published_body: '',
    revisions: [],
    ...over,
  })

  it('öffnet aus der Untereinheit heraus deren Text zum Anlegen', async () => {
    renderApp(
      {
        [`GET ${base}`]: () => ({ status: 200, body: data(website()) }),
        [`GET ${base}texts/`]: () => ({
          status: 200,
          body: {
            texts: [],
            units: [
              { id: 3, name: 'Erster Zug' },
              { id: 4, name: 'Zweiter Zug' },
            ],
          },
        }),
        [`GET ${base}images/`]: () => ({ status: 200, body: [] }),
      },
      '/webseite/inhalte?einheit=4',
    )
    const select = await screen.findByLabelText(/Untereinheit/)
    expect(select).toHaveValue('4')
  })

  it('öffnet eine Textseite und veröffentlicht sie', async () => {
    const calls = renderApp(
      {
        [`GET ${base}`]: () => ({ status: 200, body: data(website()) }),
        [`GET ${base}texts/`]: () => ({ status: 200, body: { texts: [text()], units: [] } }),
        [`GET ${base}texts/5/`]: () => ({ status: 200, body: text() }),
        [`GET ${base}images/`]: () => ({ status: 200, body: [] }),
        [`POST ${base}texts/5/publish/`]: () => ({
          status: 200,
          body: text({
            is_published: true,
            has_changes: false,
            published_at: '2026-10-28T11:00:00Z',
            revisions: [
              {
                id: 1,
                title: 'Geschichte',
                published_at: '2026-10-28T11:00:00Z',
                published_by: 'Uwe',
              },
            ],
          }),
        }),
      },
      '/webseite/inhalte',
    )
    const user = userEvent.setup()
    expect(await screen.findByText(/Entwurf, nicht veröffentlicht/)).toBeVisible()
    await user.click(screen.getByRole('button', { name: 'Geschichte' }))
    expect(await screen.findByRole('textbox', { name: 'Text' })).toHaveTextContent(
      'Gegründet 1920.',
    )
    await user.click(screen.getByRole('button', { name: 'Veröffentlichen' }))
    expect(await screen.findByText('Frühere Fassungen')).toBeVisible()
    expect(calls.some((c) => c.key === `POST ${base}texts/5/publish/`)).toBe(true)
  })

  it('fügt einer Textseite ein Zitat unter dem Text hinzu (G4)', async () => {
    const page = text({ slug: 'verein', title: 'Verein', sections: [{ key: 'body', on: true }] })
    const options = {
      block_labels: {},
      blocks: {},
      home_labels: { body: 'Text der Seite' },
      home_kinds: { text: 'Text', quote: 'Zitat' },
      home_choices: { roles: [], albums: [], events: [] },
      units: [],
      menu_items: [],
    }
    const calls = renderApp(
      {
        [`GET ${base}`]: () => ({ status: 200, body: data(website()) }),
        [`GET ${base}texts/`]: () => ({
          status: 200,
          body: { texts: [page], units: [], section_options: options },
        }),
        [`GET ${base}texts/5/`]: () => ({ status: 200, body: page }),
        [`PUT ${base}texts/5/`]: () => ({ status: 200, body: page }),
        [`GET ${base}images/`]: () => ({ status: 200, body: [] }),
      },
      '/webseite/inhalte',
    )
    const user = userEvent.setup()
    await user.click(await screen.findByRole('button', { name: 'Verein' }))
    const list = await screen.findByRole('list', { name: 'Abschnitte der Seite' })
    expect(within(list).getByText('Text der Seite')).toBeVisible()
    // Der Text der Seite lässt sich nicht löschen
    expect(within(list).queryByRole('button', { name: 'Text der Seite löschen' })).toBeNull()
    await user.click(screen.getByRole('button', { name: 'Abschnitt hinzufügen' }))
    const dialog = await screen.findByRole('dialog', { name: 'Abschnitt hinzufügen' })
    await user.click(within(dialog).getByRole('button', { name: /^Zitat/ }))
    const editor = await screen.findByRole('dialog', { name: 'Zitat' })
    expect(within(editor).queryByText('Spalte')).toBeNull()
    await user.click(within(editor).getByRole('button', { name: 'Übernehmen' }))
    await waitFor(
      () => {
        const put = calls.filter((c) => c.key === `PUT ${base}texts/5/`).at(-1)
        const body = JSON.parse(String(put?.init?.body ?? '{}'))
        expect(body.sections?.map((s: { key: string; kind?: string }) => s.kind ?? s.key)).toEqual([
          'body',
          'quote',
        ])
      },
      { timeout: 3000 },
    )
  })

  it('setzt ein Titelbild über die Überschrift einer Textseite (G6)', async () => {
    const page = text({ slug: 'verein', title: 'Verein', sections: [{ key: 'body', on: true }] })
    const options = {
      block_labels: {},
      blocks: {},
      home_labels: { body: 'Text der Seite' },
      home_kinds: { text: 'Text', cover: 'Titelbild' },
      home_choices: { roles: [], albums: [], events: [] },
      units: [],
      menu_items: [],
    }
    const calls = renderApp(
      {
        [`GET ${base}`]: () => ({ status: 200, body: data(website()) }),
        [`GET ${base}texts/`]: () => ({
          status: 200,
          body: { texts: [page], units: [], section_options: options },
        }),
        [`GET ${base}texts/5/`]: () => ({ status: 200, body: page }),
        [`PUT ${base}texts/5/`]: () => ({ status: 200, body: page }),
        [`GET ${base}images/`]: () => ({ status: 200, body: [] }),
      },
      '/webseite/inhalte',
    )
    const user = userEvent.setup()
    await user.click(await screen.findByRole('button', { name: 'Verein' }))
    await user.click(await screen.findByRole('button', { name: 'Abschnitt hinzufügen' }))
    const dialog = await screen.findByRole('dialog', { name: 'Abschnitt hinzufügen' })
    await user.click(within(dialog).getByRole('button', { name: /^Titelbild/ }))
    const editor = await screen.findByRole('dialog', { name: 'Titelbild' })
    // Steht immer oben in voller Breite: kein Aussehen zu wählen
    expect(within(editor).queryByText('Hintergrund')).toBeNull()
    expect(within(editor).getByText(/immer ganz oben über der Überschrift/)).toBeVisible()
    await user.click(within(editor).getByRole('button', { name: 'Übernehmen' }))
    await waitFor(
      () => {
        const put = calls.filter((c) => c.key === `PUT ${base}texts/5/`).at(-1)
        const body = JSON.parse(String(put?.init?.body ?? '{}'))
        expect(body.sections?.map((s: { key: string; kind?: string }) => s.kind ?? s.key)).toEqual([
          'body',
          'cover',
        ])
      },
      { timeout: 3000 },
    )
    // Ein zweites Titelbild gibt es nicht
    await user.click(screen.getByRole('button', { name: 'Abschnitt hinzufügen' }))
    const again = await screen.findByRole('dialog', { name: 'Abschnitt hinzufügen' })
    expect(within(again).queryByRole('button', { name: /^Titelbild/ })).toBeNull()
    expect(within(again).getByRole('button', { name: /^Text/ })).toBeVisible()
  })

  it('legt eine Einleitung für einen Bereich an (G5)', async () => {
    const intro = text({ id: 8, kind: 'intro', slug: 'board', title: '', area_label: 'Vorstand' })
    const calls = renderApp(
      {
        [`GET ${base}`]: () => ({ status: 200, body: data(website()) }),
        [`GET ${base}texts/`]: () => ({
          status: 200,
          body: {
            texts: [],
            units: [],
            intro_areas: [
              { area: 'board', label: 'Vorstand' },
              { area: 'gallery', label: 'Galerie' },
            ],
          },
        }),
        [`POST ${base}texts/`]: () => ({ status: 201, body: intro }),
        [`GET ${base}texts/8/`]: () => ({ status: 200, body: intro }),
        [`GET ${base}images/`]: () => ({ status: 200, body: [] }),
      },
      '/webseite/inhalte',
    )
    const user = userEvent.setup()
    expect(await screen.findByRole('heading', { name: 'Einleitungen der Bereiche' })).toBeVisible()
    await user.click(screen.getByRole('button', { name: 'Einleitung für einen Bereich' }))
    await user.click(screen.getByRole('button', { name: 'Anlegen' }))
    await waitFor(() => {
      const post = calls.find((c) => c.key === `POST ${base}texts/`)
      expect(JSON.parse(String(post?.init?.body ?? '{}'))).toEqual({ kind: 'intro', slug: 'board' })
    })
  })

  const img = (id: number, alt: string, over: Record<string, unknown> = {}) => ({
    id,
    key: `k${id}`,
    caption: '',
    alt_text: alt,
    decorative: false,
    width: 60,
    height: 40,
    url: `/img/${id}`,
    small_url: `/img/${id}?size=small`,
    original_url: `/img/${id}?size=original`,
    markdown: `![${alt}](bild:k${id})`,
    uploaded_at: '2026-10-28T10:00:00Z',
    department: null,
    department_name: null,
    crop: {},
    version: 0,
    used: true,
    ...over,
  })
  const units = [
    { id: 4, name: 'Zweiter Zug' },
    { id: 5, name: 'Dritter Zug' },
  ]

  it('zeigt die Bilder als Kacheln mit Suche und Filtern', async () => {
    renderApp(
      {
        [`GET ${base}`]: () => ({ status: 200, body: data(website()) }),
        [`GET ${base}texts/`]: () => ({ status: 200, body: { texts: [], units } }),
        [`GET ${base}images/`]: () => ({
          status: 200,
          body: [
            img(1, 'Fahne'),
            img(2, '', { caption: 'Zelt', used: false }),
            img(3, 'Gruppenbild', { department: 4, department_name: 'Zweiter Zug' }),
          ],
        }),
      },
      '/webseite/bilder',
    )
    const user = userEvent.setup()
    expect(await screen.findByText('3 Bilder')).toBeVisible()
    expect(screen.getByText('ohne Beschreibung', { selector: 'small' })).toBeVisible()
    expect(screen.getByText('nicht verwendet', { selector: 'small' })).toBeVisible()
    await user.selectOptions(screen.getByLabelText('Gehört zu'), '4')
    expect(screen.getByText('1 von 3 Bildern')).toBeVisible()
    expect(screen.getByRole('button', { name: /Gruppenbild/ })).toBeVisible()
    await user.selectOptions(screen.getByLabelText('Gehört zu'), 'all')
    await user.selectOptions(screen.getByLabelText('Zustand'), 'no_alt')
    expect(screen.getByRole('button', { name: /Zelt/ })).toBeVisible()
    expect(screen.queryByRole('button', { name: /Fahne/ })).toBeNull()
    await user.selectOptions(screen.getByLabelText('Zustand'), 'all')
    await user.type(screen.getByLabelText('Suchen'), 'fah')
    expect(screen.getByText('1 von 3 Bildern')).toBeVisible()
  })

  it('sortiert die Bilder nach Hochladedatum, Name oder letzter Änderung', async () => {
    renderApp(
      {
        [`GET ${base}`]: () => ({ status: 200, body: data(website()) }),
        [`GET ${base}texts/`]: () => ({ status: 200, body: { texts: [], units: [] } }),
        [`GET ${base}images/`]: () => ({
          status: 200,
          body: [
            img(1, 'Bühne', {
              uploaded_at: '2026-10-01T10:00:00Z',
              updated_at: '2026-10-30T10:00:00Z',
            }),
            img(2, 'Zelt', {
              uploaded_at: '2026-10-20T10:00:00Z',
              updated_at: '2026-10-20T10:00:00Z',
            }),
            img(3, 'Abzeichen', {
              uploaded_at: '2026-10-10T10:00:00Z',
              updated_at: '2026-10-10T10:00:00Z',
            }),
          ],
        }),
      },
      '/webseite/bilder',
    )
    const user = userEvent.setup()
    await screen.findByText('3 Bilder')
    const order = () =>
      screen
        .getAllByRole('button', { name: /Bühne|Zelt|Abzeichen/ })
        .map((b) => b.textContent?.match(/Bühne|Zelt|Abzeichen/)?.[0])
    expect(order()).toEqual(['Zelt', 'Abzeichen', 'Bühne'])
    await user.selectOptions(screen.getByLabelText('Sortieren'), 'oldest')
    expect(order()).toEqual(['Bühne', 'Abzeichen', 'Zelt'])
    await user.selectOptions(screen.getByLabelText('Sortieren'), 'name')
    expect(order()).toEqual(['Abzeichen', 'Bühne', 'Zelt'])
    await user.selectOptions(screen.getByLabelText('Sortieren'), 'changed')
    expect(order()).toEqual(['Bühne', 'Zelt', 'Abzeichen'])
  })

  it('ändert Angaben und Zuordnung eines Bildes im Fenster „Bild bearbeiten“', async () => {
    const image = img(3, 'Gruppenbild')
    const calls = renderApp(
      {
        [`GET ${base}`]: () => ({ status: 200, body: data(website()) }),
        [`GET ${base}texts/`]: () => ({ status: 200, body: { texts: [], units } }),
        [`GET ${base}images/`]: () => ({ status: 200, body: [image] }),
        [`GET ${base}images/3/`]: () => ({
          status: 200,
          body: {
            ...image,
            usage: [{ text: 6, label: 'Willkommen', places: ['Bilderkarussell'] }],
          },
        }),
        [`PUT ${base}images/3/`]: () => ({
          status: 200,
          body: { ...image, alt_text: 'Gruppenbild am Zelt', department: 5 },
        }),
      },
      '/webseite/bilder',
    )
    const user = userEvent.setup()
    await user.click(await screen.findByRole('button', { name: /Gruppenbild/ }))
    const dialog = await screen.findByRole('dialog', { name: 'Bild bearbeiten' })
    expect(await within(dialog).findByRole('link', { name: 'Willkommen' })).toHaveAttribute(
      'href',
      '/webseite/inhalte?text=6',
    )
    expect(within(dialog).getByText(/Bilderkarussell/)).toBeVisible()
    // Nur ein „Schließen“ (oben im Fenster)
    expect(within(dialog).getAllByRole('button', { name: 'Schließen' })).toHaveLength(1)
    const alt = within(dialog).getByLabelText('Alternativtext (was zu sehen ist)')
    await user.clear(alt)
    await user.type(alt, 'Gruppenbild am Zelt')
    await user.selectOptions(within(dialog).getByLabelText(/Gehört zu/), '5')
    await waitFor(
      () => {
        const sent = calls
          .filter((c) => c.key === `PUT ${base}images/3/`)
          .map((c) => JSON.parse(String(c.init?.body)))
        const merged = Object.assign({}, ...sent)
        expect(merged).toEqual({ alt_text: 'Gruppenbild am Zelt', department: 5 })
      },
      { timeout: 3000 },
    )
    // Schließen speichert vorher und schließt das Fenster
    await user.type(alt, '!')
    await user.click(within(dialog).getByRole('button', { name: 'Schließen' }))
    await waitFor(() =>
      expect(screen.queryByRole('dialog', { name: 'Bild bearbeiten' })).toBeNull(),
    )
    const last = calls.filter((c) => c.key === `PUT ${base}images/3/`).at(-1)
    expect(JSON.parse(String(last?.init?.body))).toEqual({ alt_text: 'Gruppenbild am Zelt!' })
  })

  it('lädt mehrere Bilder hoch und wählt den Ausschnitt später neu', async () => {
    if (!URL.createObjectURL) {
      URL.createObjectURL = vi.fn(() => 'blob:test')
      URL.revokeObjectURL = vi.fn()
    }
    const image = img(3, 'Gruppenbild', {
      crop: { x: 0, y: 0, width: 50, height: 100, rotation: 0, aspect: '16:9' },
    })
    const calls = renderApp(
      {
        [`GET ${base}`]: () => ({ status: 200, body: data(website()) }),
        [`GET ${base}texts/`]: () => ({ status: 200, body: { texts: [], units } }),
        [`GET ${base}images/`]: () => ({ status: 200, body: [image] }),
        [`POST ${base}images/`]: () => ({ status: 201, body: img(8, '') }),
        [`GET ${base}images/3/`]: () => ({ status: 200, body: { ...image, usage: [] } }),
        'GET /img/3?size=original': () => ({ status: 200, body: 'bild' }),
        [`POST ${base}images/3/crop/`]: () => ({ status: 200, body: { ...image, version: 1 } }),
      },
      '/webseite/bilder',
    )
    const user = userEvent.setup()
    await screen.findByText('1 Bild')
    await user.selectOptions(screen.getByLabelText('Gehört zu'), '4')
    const files = [
      new File(['a'], 'a.jpg', { type: 'image/jpeg' }),
      new File(['b'], 'b.jpg', { type: 'image/jpeg' }),
    ]
    await user.upload(screen.getByLabelText('Bilder hochladen'), files)
    for (let n = 0; n < 2; n++) {
      const crop = await screen.findByRole('dialog', { name: 'Bildausschnitt festlegen' })
      await user.click(within(crop).getByRole('button', { name: 'Unverändert übernehmen' }))
      await waitFor(() =>
        expect(calls.filter((c) => c.key === `POST ${base}images/`)).toHaveLength(n + 1),
      )
    }
    const form = calls.find((c) => c.key === `POST ${base}images/`)!.init!.body as FormData
    // Unverändert: die Datei ist zugleich das Original, neue Bilder gehören zum Filter
    expect(form.get('original')).toBeNull()
    expect(form.get('department')).toBe('4')

    await user.selectOptions(screen.getByLabelText('Gehört zu'), 'all')
    await user.click(screen.getByRole('button', { name: /Gruppenbild/ }))
    const dialog = await screen.findByRole('dialog', { name: 'Bild bearbeiten' })
    await user.click(await within(dialog).findByRole('button', { name: 'Ausschnitt ändern' }))
    const crop = await screen.findByRole('dialog', { name: 'Ausschnitt ändern' })
    // Der zuletzt gewählte Ausschnitt ist vorgewählt
    expect(within(crop).getByLabelText('Seitenverhältnis')).toHaveValue('16:9')
    await user.click(within(crop).getByRole('button', { name: 'Unverändert übernehmen' }))
    await waitFor(() =>
      expect(calls.some((c) => c.key === `POST ${base}images/3/crop/`)).toBe(true),
    )
    const sent = calls.find((c) => c.key === `POST ${base}images/3/crop/`)!.init!.body as FormData
    expect(JSON.parse(String(sent.get('crop')))).toMatchObject({ width: 100, height: 100 })
  })

  it('lädt ein kopiertes Bild mit Strg+V hoch', async () => {
    if (!URL.createObjectURL) {
      URL.createObjectURL = vi.fn(() => 'blob:test')
      URL.revokeObjectURL = vi.fn()
    }
    const calls = renderApp(
      {
        [`GET ${base}`]: () => ({ status: 200, body: data(website()) }),
        [`GET ${base}texts/`]: () => ({ status: 200, body: { texts: [], units } }),
        [`GET ${base}images/`]: () => ({ status: 200, body: [] }),
        [`POST ${base}images/`]: () => ({ status: 201, body: img(8, '') }),
        [`GET ${base}images/8/`]: () => ({ status: 200, body: { ...img(8, ''), usage: [] } }),
      },
      '/webseite/bilder',
    )
    const user = userEvent.setup()
    await screen.findByText(/Strg\+V/)
    // Text einfügen lädt nichts hoch, ein kopiertes Bild schon
    const paste = (files: File[]) => {
      const event = new Event('paste', { bubbles: true, cancelable: true })
      Object.defineProperty(event, 'clipboardData', { value: { files } })
      document.dispatchEvent(event)
      return event
    }
    expect(paste([]).defaultPrevented).toBe(false)
    expect(paste([new File(['p'], 'image.png', { type: 'image/png' })]).defaultPrevented).toBe(true)
    const crop = await screen.findByRole('dialog', { name: 'Bildausschnitt festlegen' })
    // Während des Zuschneidens öffnet ein zweites Strg+V kein weiteres Fenster
    expect(paste([new File(['q'], 'image.png', { type: 'image/png' })]).defaultPrevented).toBe(
      false,
    )
    await user.click(within(crop).getByRole('button', { name: 'Unverändert übernehmen' }))
    await waitFor(() =>
      expect(calls.filter((c) => c.key === `POST ${base}images/`)).toHaveLength(1),
    )
    const form = calls.find((c) => c.key === `POST ${base}images/`)!.init!.body as FormData
    expect((form.get('file') as File).name).toMatch(/^zwischenablage-.*\.png$/)
  })

  it('löscht ein verwendetes Bild nach Rückfrage mit den Stellen', async () => {
    const image = img(3, 'Gruppenbild', { caption: 'Gruppenbild' })
    const calls = renderApp(
      {
        [`GET ${base}`]: () => ({ status: 200, body: data(website()) }),
        [`GET ${base}texts/`]: () => ({ status: 200, body: { texts: [], units: [] } }),
        [`GET ${base}images/`]: () => ({ status: 200, body: [image] }),
        [`GET ${base}images/3/`]: () => ({ status: 200, body: { ...image, usage: [] } }),
        [`DELETE ${base}images/3/`]: () => ({
          status: 409,
          body: {
            detail: 'Das Bild wird noch verwendet: Musterzug: Bilderkarussell.',
            places: ['Musterzug: Bilderkarussell'],
            revisions: [],
          },
        }),
        [`DELETE ${base}images/3/?trotzdem=1`]: () => ({ status: 204 }),
      },
      '/webseite/bilder',
    )
    const user = userEvent.setup()
    await user.click(await screen.findByRole('button', { name: /Gruppenbild/ }))
    const dialog = await screen.findByRole('dialog', { name: 'Bild bearbeiten' })
    await user.click(await within(dialog).findByRole('button', { name: 'Löschen' }))
    await user.click(
      within(await screen.findByRole('alertdialog')).getByRole('button', { name: 'Löschen' }),
    )
    const again = await screen.findByRole('alertdialog', { name: 'Bild trotzdem löschen?' })
    expect(within(again).getByText(/Musterzug: Bilderkarussell/)).toBeVisible()
    await user.click(within(again).getByRole('button', { name: 'Trotzdem löschen' }))
    await waitFor(() =>
      expect(calls.some((c) => c.key === `DELETE ${base}images/3/?trotzdem=1`)).toBe(true),
    )
  })

  it('stellt das Bilderkarussell der Begrüßung zusammen', async () => {
    const greeting = text({ id: 6, kind: 'greeting', title: 'Willkommen', slug: '', gallery: [1] })
    const calls = renderApp(
      {
        [`GET ${base}`]: () => ({ status: 200, body: data(website()) }),
        [`GET ${base}texts/`]: () => ({ status: 200, body: { texts: [greeting], units: [] } }),
        [`GET ${base}texts/6/`]: () => ({ status: 200, body: greeting }),
        [`GET ${base}images/`]: () => ({ status: 200, body: [img(1, 'Fahne'), img(2, 'Zelt')] }),
        [`PUT ${base}texts/6/`]: () => ({ status: 200, body: { ...greeting, gallery: [2, 1] } }),
      },
      '/webseite/inhalte',
    )
    const user = userEvent.setup()
    await user.click(await screen.findByRole('button', { name: 'Willkommen' }))
    await user.click(await screen.findByRole('button', { name: 'Bilder ändern' }))
    const picker = await screen.findByRole('dialog', { name: 'Bilder fürs Karussell' })
    expect(within(picker).getByRole('button', { name: /Fahne/ })).toHaveAttribute(
      'aria-pressed',
      'true',
    )
    await user.click(within(picker).getByRole('button', { name: /Zelt/ }))
    await user.click(within(picker).getByRole('button', { name: 'Übernehmen (2 von 10)' }))
    await user.click(screen.getByRole('button', { name: 'Zelt nach vorn' }))
    await waitFor(
      () => {
        const put = calls.filter((c) => c.key === `PUT ${base}texts/6/`).at(-1)
        expect(put && JSON.parse(String(put.init?.body))).toEqual({ gallery: [2, 1] })
      },
      { timeout: 3000 },
    )
  })

  it('zeigt unter Webseite › Texte bei der Chronik nur Adresse und Menü', async () => {
    const chronik = text({ title: 'Chronik', slug: 'geschichte', has_timeline: true })
    renderApp(
      {
        [`GET ${base}`]: () => ({ status: 200, body: data(website()) }),
        [`GET ${base}texts/`]: () => ({ status: 200, body: { texts: [chronik], units: [] } }),
        [`GET ${base}texts/5/`]: () => ({ status: 200, body: chronik }),
        [`GET ${base}images/`]: () => ({ status: 200, body: [] }),
      },
      '/webseite/inhalte',
      ['chronicle.view', 'chronicle.edit'],
      ['chronicle'],
    )
    const user = userEvent.setup()
    await user.click(await screen.findByRole('button', { name: 'Chronik' }))
    expect(
      await screen.findByText(/Einleitung und Zeitleiste der Chronik pflegst du unter/),
    ).toBeVisible()
    expect(screen.getByRole('link', { name: 'Zur Chronik' })).toHaveAttribute('href', '/chronik')
    expect(screen.getByLabelText('Adresse')).toHaveValue('geschichte')
    expect(screen.queryByRole('textbox', { name: 'Einleitung (optional)' })).toBeNull()
    expect(screen.queryByRole('button', { name: 'Ereignis hinzufügen' })).toBeNull()
    expect(screen.queryByRole('button', { name: 'Veröffentlichen' })).toBeNull()
  })

  it('baut die Zeitleiste der Chronik mit Ereignissen und Kapiteln', async () => {
    const chronik = text({
      title: 'Chronik',
      has_timeline: true,
      timeline: [
        {
          kind: 'event',
          year: 1949,
          until: null,
          title: 'Neuanfang',
          text: '',
          images: [],
          image_position: 'auto',
        },
      ],
    })
    const calls = renderApp(
      {
        [`GET ${base}`]: () => ({ status: 200, body: data(website()) }),
        [`GET /api/orgs/7/chronicle/`]: () => ({
          status: 200,
          body: { text: chronik, can_edit: true, website: true },
        }),
        [`GET ${base}texts/5/`]: () => ({ status: 200, body: chronik }),
        [`GET ${base}images/`]: () => ({ status: 200, body: [] }),
        [`PUT ${base}texts/5/`]: () => ({ status: 200, body: chronik }),
      },
      '/chronik',
      ['chronicle.view', 'chronicle.edit'],
      ['chronicle'],
    )
    const user = userEvent.setup()
    expect(await screen.findByRole('textbox', { name: 'Einleitung (optional)' })).toBeVisible()
    // Ereignis als Zeitraum; ohne Überschrift wird nichts übernommen
    await user.click(screen.getByRole('button', { name: 'Ereignis hinzufügen' }))
    const form = screen.getByRole('group', { name: 'Neues Ereignis' })
    await user.type(within(form).getByLabelText('Jahr'), '1939')
    await user.type(within(form).getByLabelText(/^bis/), '1948')
    await user.click(within(form).getByRole('button', { name: 'Übernehmen' }))
    expect(within(form).getByText('Bitte eine Überschrift angeben.')).toBeVisible()
    await user.type(within(form).getByLabelText('Überschrift'), 'Ruhezeit')
    await user.click(within(form).getByRole('button', { name: 'Übernehmen' }))
    expect(screen.getByText('1939–1948')).toBeVisible()
    // Kapitel ohne Bildauswahl, steht vor den Ereignissen seines Jahres
    await user.click(screen.getByRole('button', { name: 'Kapitel hinzufügen' }))
    const chapter = screen.getByRole('group', { name: 'Neues Kapitel' })
    expect(within(chapter).queryByText('Bilder (optional)')).toBeNull()
    await user.type(within(chapter).getByLabelText('Beginnt im Jahr'), '1939')
    await user.type(within(chapter).getByLabelText(/^bis/), '1949')
    await user.type(within(chapter).getByLabelText('Name des Kapitels'), 'Krieg und Neubeginn')
    await user.click(within(chapter).getByRole('button', { name: 'Übernehmen' }))
    await waitFor(
      () => {
        const put = calls.filter((c) => c.key === `PUT ${base}texts/5/`).at(-1)
        const body = put && JSON.parse(String(put.init?.body))
        expect(body?.timeline?.map((e: { title: string }) => e.title)).toEqual([
          'Krieg und Neubeginn',
          'Ruhezeit',
          'Neuanfang',
        ])
      },
      { timeout: 3000 },
    )
    // Reihenfolge auf der Webseite: neueste Einträge oben
    const newest = screen.getByRole('checkbox', { name: /Neueste Einträge oben/ })
    expect(newest).not.toBeChecked()
    await user.click(newest)
    await waitFor(
      () => {
        const put = calls.filter((c) => c.key === `PUT ${base}texts/5/`).at(-1)
        expect(put && JSON.parse(String(put.init?.body))).toEqual({ timeline_newest_first: true })
      },
      { timeout: 3000 },
    )
  })

  it('zeigt mehrere Bilder je Ereignis der Zeitleiste', async () => {
    const chronik = text({
      title: 'Chronik',
      has_timeline: true,
      timeline: [
        {
          kind: 'event',
          year: 2020,
          until: 2022,
          title: 'Verschobenes Jubiläum',
          text: '',
          images: [1, 2, 3],
          image_position: 'auto',
        },
      ],
    })
    const calls = renderApp(
      {
        [`GET ${base}`]: () => ({ status: 200, body: data(website()) }),
        [`GET /api/orgs/7/chronicle/`]: () => ({
          status: 200,
          body: { text: chronik, can_edit: true, website: true },
        }),
        [`GET ${base}texts/5/`]: () => ({ status: 200, body: chronik }),
        [`GET ${base}images/`]: () => ({
          status: 200,
          body: [img(1, 'Plakat 2020'), img(2, 'Plakat 2021'), img(3, 'Plakat 2022')],
        }),
        [`PUT ${base}texts/5/`]: () => ({ status: 200, body: chronik }),
      },
      '/chronik',
      ['chronicle.view', 'chronicle.edit'],
      ['chronicle'],
    )
    const user = userEvent.setup()
    await user.click(
      await screen.findByRole('button', { name: '2020–2022 Verschobenes Jubiläum bearbeiten' }),
    )
    const form = screen.getByRole('group', { name: 'Ereignis bearbeiten' })
    expect(within(form).getByText('Plakat 2021')).toBeVisible()
    // Reihenfolge ändern und ein Bild entfernen
    await user.click(within(form).getByRole('button', { name: 'Plakat 2022 nach vorn' }))
    await user.click(within(form).getByRole('button', { name: 'Plakat 2020 entfernen' }))
    // Bildposition: Standard abwechselnd, hier groß unter dem Text
    const position = within(form).getByLabelText('Bildposition')
    expect(position).toHaveValue('auto')
    await user.selectOptions(position, 'groß unter dem Text')
    await user.click(within(form).getByRole('button', { name: 'Übernehmen' }))
    await waitFor(
      () => {
        const put = calls.filter((c) => c.key === `PUT ${base}texts/5/`).at(-1)
        const body = put && JSON.parse(String(put.init?.body))
        expect(body?.timeline?.[0]?.images).toEqual([3, 2])
        expect(body?.timeline?.[0]?.image_position).toBe('below')
      },
      { timeout: 3000 },
    )
  })

  it('stellt Wechselzeit und Startbild je Karussell ein', async () => {
    const greeting = text({
      id: 6,
      kind: 'greeting',
      title: 'Willkommen',
      slug: '',
      gallery: [1, 2],
    })
    const calls = renderApp(
      {
        [`GET ${base}`]: () => ({ status: 200, body: data(website()) }),
        [`GET ${base}texts/`]: () => ({ status: 200, body: { texts: [greeting], units: [] } }),
        [`GET ${base}texts/6/`]: () => ({ status: 200, body: greeting }),
        [`GET ${base}images/`]: () => ({ status: 200, body: [img(1, 'Fahne'), img(2, 'Zelt')] }),
        [`PUT ${base}texts/6/`]: () => ({
          status: 200,
          body: { ...greeting, gallery_interval: 12 },
        }),
      },
      '/webseite/inhalte',
    )
    const user = userEvent.setup()
    await user.click(await screen.findByRole('button', { name: 'Willkommen' }))
    const field = await screen.findByLabelText('Nächstes Bild nach (Sekunden)')
    expect(field).toHaveValue(7)
    await user.clear(field)
    await user.type(field, '12')
    await waitFor(
      () => {
        const put = calls.filter((c) => c.key === `PUT ${base}texts/6/`).at(-1)
        expect(put && JSON.parse(String(put.init?.body))).toEqual({ gallery_interval: 12 })
      },
      { timeout: 3000 },
    )
    await user.selectOptions(screen.getByLabelText('Beginnt mit'), 'einem zufälligen Bild')
    await waitFor(
      () => {
        const put = calls.filter((c) => c.key === `PUT ${base}texts/6/`).at(-1)
        expect(put && JSON.parse(String(put.init?.body))).toEqual({ gallery_random: true })
      },
      { timeout: 3000 },
    )
    // Bildunterschriften: Standard aus, gilt für Bild und Karussell
    const captions = screen.getByRole('checkbox', { name: /Bildunterschriften auf der Webseite/ })
    expect(captions).not.toBeChecked()
    await user.click(captions)
    await waitFor(
      () => {
        const put = calls.filter((c) => c.key === `PUT ${base}texts/6/`).at(-1)
        expect(put && JSON.parse(String(put.init?.body))).toEqual({ show_captions: true })
      },
      { timeout: 3000 },
    )
  })

  it('zeigt bei der Bildauswahl einer Untereinheit zuerst deren Bilder', async () => {
    const unitText = text({
      id: 7,
      kind: 'unit',
      kind_label: 'Text einer Untereinheit',
      department: 4,
      department_name: 'Zweiter Zug',
      title: 'Zweiter Zug',
      slug: '',
    })
    const calls = renderApp(
      {
        [`GET ${base}`]: () => ({ status: 200, body: data(website()) }),
        [`GET ${base}texts/`]: () => ({ status: 200, body: { texts: [unitText], units } }),
        [`GET ${base}texts/7/`]: () => ({ status: 200, body: unitText }),
        [`GET ${base}images/`]: () => ({
          status: 200,
          body: [
            img(1, 'Vereinsfahne'),
            img(2, 'Zug zwei', { department: 4, department_name: 'Zweiter Zug' }),
            img(3, 'Zug drei', { department: 5, department_name: 'Dritter Zug' }),
          ],
        }),
        [`PUT ${base}texts/7/`]: () => ({ status: 200, body: { ...unitText, image: 2 } }),
      },
      '/webseite/inhalte?text=7',
    )
    const user = userEvent.setup()
    const choice = await screen.findByRole('group', { name: 'Bild der Untereinheit' })
    await user.click(within(choice).getByRole('button', { name: 'Bild wählen' }))
    const picker = await screen.findByRole('dialog', { name: 'Bild der Untereinheit' })
    expect(within(picker).getByRole('button', { name: /Vereinsfahne/ })).toBeVisible()
    expect(within(picker).queryByRole('button', { name: /Zug drei/ })).toBeNull()
    await user.click(within(picker).getByLabelText('nur Zweiter Zug'))
    expect(within(picker).queryByRole('button', { name: /Vereinsfahne/ })).toBeNull()
    expect(within(picker).getByRole('button', { name: /Zug zwei/ })).toBeVisible()
    await user.click(within(picker).getByLabelText('alle Bilder'))
    expect(within(picker).getByRole('button', { name: /Zug drei/ })).toBeVisible()
    await user.click(within(picker).getByRole('button', { name: /Zug zwei/ }))
    expect(await within(choice).findByRole('button', { name: 'Bearbeiten' })).toBeVisible()
    await waitFor(
      () => {
        const put = calls.filter((c) => c.key === `PUT ${base}texts/7/`).at(-1)
        expect(put && JSON.parse(String(put.init?.body))).toEqual({ image: 2 })
      },
      { timeout: 3000 },
    )
  })
})

describe('Veröffentlichung in der Mitgliederakte', () => {
  const path = '/api/orgs/7/members/11/publication/'
  const cat = (category: string, kind: string, active: boolean, published: boolean) => ({
    category,
    label: category === 'name' ? 'Name mit Funktion' : 'Foto',
    kind,
    active,
    published,
    since: active ? '2026-10-01' : null,
    source: active ? 'paper' : '',
    history: [],
  })

  it('zeigt Stand und erfasst eine Einwilligung', async () => {
    const calls = fakeApi({
      [`GET ${path}`]: () => ({
        status: 200,
        body: {
          categories: [
            cat('name', 'objection', false, true),
            cat('photo', 'consent', false, false),
          ],
        },
      }),
      [`PUT ${path}`]: () => ({
        status: 200,
        body: {
          categories: [cat('name', 'objection', false, true), cat('photo', 'consent', true, true)],
        },
      }),
    })
    render(<PublicationSection orgId={7} memberId={11} canEdit />)
    expect(await screen.findByText('kein Widerspruch')).toBeVisible()
    await userEvent.setup().click(screen.getByRole('button', { name: 'Einwilligung erfassen' }))
    expect(await screen.findByText('Einwilligung seit 1.10.2026')).toBeVisible()
    const put = calls.find((c) => c.key === `PUT ${path}`)
    expect(JSON.parse(String(put?.init?.body))).toEqual({
      category: 'photo',
      active: true,
      source: 'paper',
    })
  })

  it('legt einen Instagram-Kanal an und schickt zum Verbinden zu Meta', async () => {
    const feed = {
      id: 5,
      kind: 'instagram',
      kind_label: 'Instagram',
      department: null,
      department_name: null,
      mode: 'auto',
      max_posts: 24,
      show_link: true,
      strip_hashtags: true,
      is_active: true,
      app_id: '',
      config_id: '',
      via_facebook: true,
      has_secret: false,
      status: 'new',
      status_label: 'nicht verbunden',
      account_name: '',
      token_expires_at: null,
      last_sync_at: null,
      last_error: '',
      connected_at: null,
      redirect_uri: 'https://verein.musterkapelle.test/api/website/social/callback/',
      unit_redirect_uri: null,
      pages: [],
      post_count: 0,
      pending_count: 0,
    }
    let feeds: unknown[] = []
    const assign = vi.spyOn(leaveTo, 'go').mockImplementation(() => {})
    const calls = renderApp(
      {
        [`GET ${base}`]: () => ({ status: 200, body: data(website()) }),
        [`GET ${base}social/`]: () => ({
          status: 200,
          body: {
            feeds,
            redirect_uri: 'https://hubiplan.test/api/website/social/callback/',
            units: [],
            can_manage: true,
          },
        }),
        [`POST ${base}social/`]: () => {
          feeds = [feed]
          return { status: 201, body: feed }
        },
        [`PUT ${base}social/5/`]: () => ({
          status: 200,
          body: { ...feed, app_id: '123', has_secret: true },
        }),
        [`POST ${base}social/5/connect/`]: () => ({
          status: 200,
          body: { url: 'https://www.facebook.com/v26.0/dialog/oauth?x=1' },
        }),
      },
      '/webseite/beitraege',
    )
    const user = userEvent.setup()
    expect(await screen.findByText(/Weiterleitungs-URI/)).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Kanal hinzufügen' }))
    await user.click(screen.getByRole('button', { name: 'Anlegen' }))
    await user.type(await screen.findByLabelText(/^App-ID/), '123')
    await user.type(screen.getByLabelText(/^App-Geheimnis/), 'abc')
    const button = screen.getByRole('button', { name: 'Mit Instagram verbinden' })
    await user.type(screen.getByLabelText(/^Konfigurations-ID/), '987')
    await user.click(button)
    await waitFor(() =>
      expect(assign).toHaveBeenCalledWith('https://www.facebook.com/v26.0/dialog/oauth?x=1'),
    )
    const put = calls.find((c) => c.key === `PUT ${base}social/5/`)
    expect(JSON.parse(String(put?.init?.body))).toEqual({
      app_id: '123',
      config_id: '987',
      via_facebook: true,
      app_secret: 'abc',
    })
  })

  it('zeigt Likes und Kommentare und gibt einen Kommentar frei', async () => {
    const feed = {
      id: 8,
      kind: 'instagram',
      kind_label: 'Instagram',
      department: null,
      department_name: null,
      mode: 'auto',
      max_posts: 24,
      show_link: true,
      strip_hashtags: true,
      is_active: true,
      show_counts: true,
      comments: 'approval',
      comments_need_connect: false,
      app_id: '123',
      config_id: '9',
      via_facebook: true,
      has_secret: true,
      status: 'ok',
      status_label: 'verbunden',
      account_name: 'musterkapelle',
      token_expires_at: null,
      last_sync_at: null,
      last_error: '',
      connected_at: '2026-11-20T10:00:00Z',
      redirect_uri: 'https://x.test/api/website/social/callback/',
      unit_redirect_uri: null,
      pages: [],
      post_count: 1,
      pending_count: 0,
    }
    const post = {
      id: 3,
      feed: 8,
      media_type: 'image',
      text: 'Probenwochenende',
      permalink: '',
      published_at: '2026-11-20T10:00:00Z',
      state: 'visible',
      state_label: 'sichtbar',
      like_count: 12,
      comment_count: 1,
      comments: [
        {
          id: 41,
          author: 'erika_m',
          text: 'Schön war es!',
          published_at: '2026-11-20T11:00:00Z',
          state: 'pending',
        },
      ],
      images: [],
    }
    const calls = renderApp(
      {
        [`GET ${base}`]: () => ({ status: 200, body: data(website()) }),
        [`GET ${base}social/`]: () => ({
          status: 200,
          body: { feeds: [feed], redirect_uri: feed.redirect_uri, units: [], can_manage: true },
        }),
        [`GET ${base}social/posts/?kanal=8`]: () => ({ status: 200, body: [post] }),
        [`PUT ${base}social/comments/41/`]: () => ({ status: 200, body: post }),
      },
      '/webseite/beitraege',
    )
    const user = userEvent.setup()
    await user.click(await screen.findByRole('button', { name: 'Instagram' }))
    await user.click(screen.getByRole('button', { name: 'Beiträge ansehen' }))
    expect(await screen.findByText('Schön war es!')).toBeInTheDocument()
    expect(screen.getByText(/12 Likes · 1 Kommentare/)).toBeInTheDocument()
    expect(screen.getByLabelText('Kommentare zeigen')).toHaveValue('approval')
    await user.click(screen.getByRole('button', { name: 'Kommentar freigeben' }))
    await waitFor(() =>
      expect(calls.some((c) => c.key === `PUT ${base}social/comments/41/`)).toBe(true),
    )
    const put = calls.find((c) => c.key === `PUT ${base}social/comments/41/`)
    expect(JSON.parse(String(put?.init?.body))).toEqual({ state: 'visible' })
  })

  it('zeigt die Weiterleitungs-URI je Kanal und stellt auf die Vereinsadresse um', async () => {
    const old = 'https://hubiplan.test/api/website/social/callback/'
    const unit = 'https://verein.musterkapelle.test/api/website/social/callback/'
    const feed = {
      id: 7,
      kind: 'facebook',
      kind_label: 'Facebook-Seite',
      department: null,
      department_name: null,
      mode: 'auto',
      max_posts: 24,
      show_link: true,
      strip_hashtags: true,
      is_active: true,
      app_id: '123',
      config_id: '',
      via_facebook: true,
      has_secret: true,
      status: 'new',
      status_label: 'nicht verbunden',
      account_name: '',
      token_expires_at: null,
      last_sync_at: null,
      last_error: '',
      connected_at: null,
      redirect_uri: old,
      unit_redirect_uri: unit as string | null,
      pages: [],
      post_count: 0,
      pending_count: 0,
    }
    const calls = renderApp(
      {
        [`GET ${base}`]: () => ({ status: 200, body: data(website()) }),
        [`GET ${base}social/`]: () => ({
          status: 200,
          body: { feeds: [feed], redirect_uri: unit, units: [], can_manage: true },
        }),
        [`PUT ${base}social/7/`]: () => ({
          status: 200,
          body: { ...feed, redirect_uri: unit, unit_redirect_uri: null },
        }),
      },
      '/webseite/beitraege',
    )
    expect(await screen.findByText(old)).toBeInTheDocument()
    expect(
      screen.getByText(/Meta schickt nach dem Verbinden zu https:\/\/hubiplan.test/),
    ).toBeInTheDocument()
    await userEvent.setup().click(screen.getByRole('button', { name: 'Vereinsadresse verwenden' }))
    await waitFor(() => expect(calls.some((c) => c.key === `PUT ${base}social/7/`)).toBe(true))
    const put = calls.find((c) => c.key === `PUT ${base}social/7/`)
    expect(JSON.parse(String(put?.init?.body))).toEqual({ use_unit_address: true })
  })

  it('führt nach der Rückkehr von Meta zur Seite Social-Media-Beiträge', async () => {
    renderApp(
      {
        [`GET ${base}`]: () => ({ status: 200, body: data(website()) }),
        [`GET ${base}social/`]: () => ({
          status: 200,
          body: { feeds: [], redirect_uri: 'https://x.test/cb/', units: [], can_manage: true },
        }),
      },
      '/social-rueckkehr?fehler=Kein+Konto',
    )
    expect(await screen.findByText(/Nicht verbunden: Kein Konto/)).toBeInTheDocument()
  })
})

describe('Entwürfe für Beiträge', () => {
  it('zeigt Entwürfe, markiert erledigt', async () => {
    let done: string | null = null
    const draft = () => ({
      id: 3,
      channel: 'instagram',
      channel_label: 'Instagram',
      text: 'Morgen ist Schützenfest!',
      images: [{ id: 4, url: '/b.jpg', small_url: '/b-klein.jpg', alt_text: 'Fahne' }],
      created_at: '2026-11-12T10:00:00Z',
      created_by: 'Erika Muster',
      via: 'KI-Assistent (Testassistent)',
      done_at: done,
    })
    const calls = renderApp(
      {
        [`GET ${base}`]: () => ({ status: 200, body: data(website()) }),
        [`GET ${base}social/`]: () => ({
          status: 200,
          body: { feeds: [], redirect_uri: 'https://x.test/cb/', units: [], can_manage: true },
        }),
        [`GET ${base}social/drafts/`]: () => ({
          status: 200,
          body: { drafts: [draft()], can_manage: true },
        }),
        [`PUT ${base}social/drafts/3/`]: () => {
          done = '2026-11-12T11:00:00Z'
          return { status: 200, body: draft() }
        },
      },
      '/webseite/beitraege',
      [],
      ['social'],
    )
    expect(await screen.findByText('Morgen ist Schützenfest!')).toBeInTheDocument()
    expect(screen.getByAltText('Fahne')).toBeInTheDocument()
    await userEvent.setup().click(screen.getByRole('button', { name: 'Als erledigt markieren' }))
    await waitFor(() =>
      expect(screen.queryByRole('button', { name: 'Als erledigt markieren' })).toBeNull(),
    )
    const put = calls.find((c) => c.key === `PUT ${base}social/drafts/3/`)
    expect(JSON.parse(String(put?.init?.body))).toEqual({ done: true })
  })
  it('eigene Beiträge unter Aktuelles anlegen und veröffentlichen (#707)', async () => {
    const post = (published: boolean) => ({
      id: 9,
      slug: 'sommerfest',
      title: 'Sommerfest',
      date: '2019-06-15',
      body: '',
      images: [],
      videos: [],
      department: null,
      department_name: null,
      is_published: published,
      has_changes: !published,
      published_at: published ? '2026-11-23T12:00:00Z' : null,
      updated_at: '2026-11-23T12:00:00Z',
    })
    let posts: unknown[] = []
    const calls = renderApp(
      {
        [`GET ${base}`]: () => ({ status: 200, body: data(website()) }),
        [`GET ${base}news/`]: () => ({ status: 200, body: { posts, units: [] } }),
        [`POST ${base}news/`]: () => {
          posts = [post(false)]
          return { status: 201, body: post(false) }
        },
        [`GET ${base}images/`]: () => ({ status: 200, body: [] }),
        [`POST ${base}news/9/publish/`]: () => ({ status: 200, body: post(true) }),
      },
      '/webseite/aktuelles',
    )
    const user = userEvent.setup()
    expect(await screen.findByText('Noch keine eigenen Beiträge.')).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Neuer Beitrag' }))
    await user.type(screen.getByLabelText(/^Titel/), 'Sommerfest')
    const date = screen.getByLabelText(/^Datum/)
    await user.clear(date)
    await user.type(date, '2019-06-15')
    await user.click(screen.getByRole('button', { name: 'Anlegen' }))
    const created = calls.find((c) => c.key === `POST ${base}news/`)
    expect(JSON.parse(String(created?.init?.body))).toEqual({
      title: 'Sommerfest',
      date: '2019-06-15',
    })
    const form = await screen.findByRole('form', { name: 'Beitrag bearbeiten' })
    expect(within(form).getByText(/Noch nicht veröffentlicht/)).toBeInTheDocument()
    await user.click(within(form).getByRole('button', { name: 'Veröffentlichen' }))
    expect(await within(form).findByText(/Veröffentlicht am/)).toBeInTheDocument()
  })
})
