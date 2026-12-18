import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import axe from 'axe-core'
import { useState } from 'react'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import App from '../App.tsx'
import { AuthProvider } from '../auth/AuthContext.tsx'
import { DataTable } from '../components/DataTable.tsx'
import { Modal } from '../components/Modal.tsx'
import { Field } from '../components/ui.tsx'
import { OrgProvider } from '../org/OrgContext.tsx'
import { contrastRatio } from '../theme/contrast.ts'
import { buttonColors, hoverColor, linkColor, PAGE_BG } from '../theme/theme.ts'
import { fakeApi, testOrg, testUser } from './fakeApi.ts'

const SESSION = 'GET /_allauth/browser/v1/auth/session'
const loggedIn = () => ({ status: 200, body: { status: 200, data: { user: testUser } } })

describe('Farben aus dem Vereins-Theme', () => {
  it.each(['#ffffff', '#f5f6f4', '#f2f3f1', '#808080', '#ffd700', '#0e7c66', '#000000'])(
    '%s: Aktionsknöpfe unterscheiden sich vom Seitenhintergrund und behalten lesbare Schrift',
    (primary) => {
      const colors = buttonColors(primary, '#ffffff')
      for (const background of [colors.background, colors.hover]) {
        expect(contrastRatio(background, PAGE_BG)).toBeGreaterThanOrEqual(1.35)
        expect(contrastRatio(background, colors.foreground)).toBeGreaterThanOrEqual(4.5)
      }
    },
  )
  it('dunkelt helle Primärfarben für Links ab, bis 4,5 : 1 erreicht sind', () => {
    const link = linkColor('#909090')
    expect(contrastRatio(link, '#ffffff')).toBeGreaterThanOrEqual(4.5)
    // Farben, die Grund und Fließtext (W-16) schon genug abheben, bleiben unverändert
    expect(linkColor('#0d7661')).toBe('#0d7661')
  })

  it('wählt die Hoverfarbe so, dass dunkle Schrift lesbar bleibt', () => {
    const hover = hoverColor('#909090', '#1d2421')
    expect(contrastRatio(hover, '#1d2421')).toBeGreaterThan(contrastRatio('#909090', '#1d2421'))
    const dark = hoverColor('#123e7a', '#ffffff')
    expect(contrastRatio(dark, '#ffffff')).toBeGreaterThan(contrastRatio('#123e7a', '#ffffff'))
  })
})

describe('Tabellen auf dem Handy', () => {
  it('bietet die Sortierung zusätzlich als Auswahl an', async () => {
    render(
      <DataTable
        label="Züge"
        rows={[
          { id: 1, name: 'Herolde', count: 16 },
          { id: 2, name: 'Adler', count: 3 },
        ]}
        rowKey={(r) => r.id}
        columns={[
          { key: 'name', label: 'Name', value: (r) => r.name },
          { key: 'count', label: 'Mitglieder', value: (r) => r.count, numeric: true },
        ]}
        initialSort={{ key: 'name' }}
      />,
    )
    const cells = () =>
      screen
        .getAllByRole('row')
        .slice(1)
        .map((tr) => within(tr).getAllByRole('cell')[0].textContent)
    expect(cells()).toEqual(['Adler', 'Herolde'])
    expect(screen.getAllByRole('cell')[1]).toHaveAttribute('data-label', 'Mitglieder')
    await userEvent.setup().selectOptions(screen.getByLabelText('Sortieren nach'), 'count:desc')
    expect(cells()).toEqual(['Herolde', 'Adler'])
  })
})

describe('Navigation', () => {
  it('Menüknopf benennt seinen Zustand, Esc schließt und gibt den Fokus zurück', async () => {
    fakeApi({
      [SESSION]: loggedIn,
      'GET /api/me/organizations/': () => ({ status: 200, body: [testOrg()] }),
    })
    render(
      <MemoryRouter initialEntries={['/einstellungen/xyz']}>
        <AuthProvider>
          <OrgProvider>
            <App />
          </OrgProvider>
        </AuthProvider>
      </MemoryRouter>,
    )
    const user = userEvent.setup()
    const toggle = await screen.findByRole('button', { name: 'Navigation öffnen' })
    expect(toggle).toHaveAttribute('aria-controls', 'hauptnavigation')
    await user.click(toggle)
    expect(toggle).toHaveAccessibleName('Navigation schließen')
    expect(document.getElementById('inhalt')).toHaveAttribute('inert')
    await user.keyboard('{Escape}')
    expect(toggle).toHaveAttribute('aria-expanded', 'false')
    expect(toggle).toHaveFocus()
    expect(document.getElementById('inhalt')).not.toHaveAttribute('inert')
  })
})

// Prüft gerenderte Bausteine mit axe-core. Farbkontraste kann jsdom nicht berechnen
// (dafür die Theme-Tests oben); alles andere (Namen, Rollen, ARIA-Bezüge) zählt.
async function verstoesse() {
  const result = await axe.run(document.body, { rules: { 'color-contrast': { enabled: false } } })
  return result.violations.map(
    (v) => `${v.id}: ${v.help} (${v.nodes.map((n) => n.target).join(', ')})`,
  )
}

function VorschlagFeld() {
  const [value, setValue] = useState('')
  return (
    <Field
      label="Ort"
      value={value}
      onChange={(e) => setValue(e.target.value)}
      suggestions={[{ value: 'Musterstadt', detail: 'Hauptstraße 1' }, { value: 'Musterdorf' }]}
    />
  )
}

describe('Barrierefreiheit gemeinsamer Bausteine (axe)', () => {
  it('Tabelle mit Suche, Sortierung und Aktionen', async () => {
    render(
      <main>
        <h1>Züge</h1>
        <DataTable
          label="Züge"
          rows={[
            { id: 1, name: 'Herolde', count: 16 },
            { id: 2, name: 'Adler', count: 3 },
          ]}
          rowKey={(r) => r.id}
          columns={[
            { key: 'name', label: 'Zug', value: (r) => r.name, sortable: true },
            { key: 'count', label: 'Mitglieder', value: (r) => r.count, numeric: true },
          ]}
          actions={(r) => <button type="button">{`${r.name} bearbeiten`}</button>}
        />
      </main>,
    )
    expect(await verstoesse()).toEqual([])
  })

  it('Dialog mit Formular', async () => {
    render(
      <main>
        <h1>Seite</h1>
        <Modal title="Zug anlegen" onClose={() => undefined}>
          <form>
            <Field label="Name" defaultValue="" />
            <button type="submit">Speichern</button>
          </form>
        </Modal>
      </main>,
    )
    expect(screen.getByRole('dialog', { name: 'Zug anlegen' })).toBeInTheDocument()
    expect(await verstoesse()).toEqual([])
  })

  it('Eingabefeld mit geöffneter Vorschlagsliste', async () => {
    render(
      <main>
        <h1>Seite</h1>
        <VorschlagFeld />
      </main>,
    )
    await userEvent.setup().type(screen.getByLabelText('Ort'), 'Muster')
    expect(screen.getByRole('listbox')).toBeVisible()
    expect(await verstoesse()).toEqual([])
  })

  it('Grundgerüst nach der Anmeldung', async () => {
    fakeApi({
      [SESSION]: loggedIn,
      'GET /api/me/organizations/': () => ({ status: 200, body: [testOrg()] }),
    })
    render(
      <MemoryRouter initialEntries={['/einstellungen/xyz']}>
        <AuthProvider>
          <OrgProvider>
            <App />
          </OrgProvider>
        </AuthProvider>
      </MemoryRouter>,
    )
    await screen.findByRole('button', { name: 'Navigation öffnen' })
    expect(await verstoesse()).toEqual([])
  })
})
