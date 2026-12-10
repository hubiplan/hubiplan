// Kein Farbblitzen beim Neuladen (Ralf 10.12.2026): Die zuletzt gültigen Farben stehen schon vor
// dem ersten Zeichnen (public/farben-vorab.js) und bleiben, bis Sitzung und Einheit geladen sind.
import { act, render, waitFor } from '@testing-library/react'
import { readFileSync } from 'node:fs'
import { afterEach, describe, expect, it } from 'vitest'
import { AuthProvider } from '../auth/AuthContext.tsx'
import { OrgProvider } from '../org/OrgContext.tsx'
import { PRODUCT_NAME, setPlatform } from '../theme/platform.ts'
import { applyPlatformTheme, applyTheme, rememberTheme, VORAB_KEY } from '../theme/theme.ts'
import { fakeApi, testOrg, testUser } from './fakeApi.ts'

const SESSION = 'GET /_allauth/browser/v1/auth/session'
const loggedIn = () => ({ status: 200, body: { status: 200, data: { user: testUser } } })
const loggedOut = () => ({ status: 401, body: { status: 401, data: { flows: [] } } })
const MUSTERSTADT = {
  primary: '#7a1f1f',
  on_primary: '#ffffff',
  accent: '#f2b33d',
  on_accent: '#000000',
}
const INSTANZ = {
  primary: '#1f4e79',
  on_primary: '#ffffff',
  accent: '#f2b33d',
  on_accent: '#000000',
}

const root = document.documentElement
const primary = () => root.style.getPropertyValue('--color-primary')

/** Das Skript so ausführen, wie der Browser es vor der Oberfläche lädt. */
function runEarlyScript() {
  new Function(readFileSync('public/farben-vorab.js', 'utf8'))()
}

/** Zustand eines frisch geladenen Browserfensters: keine Farben am Element, keine Stilregel. */
function freshPage() {
  for (const name of Array.from(root.style)) root.style.removeProperty(name)
  document.getElementById('plattform-farben')?.remove()
  delete root.dataset.theme
  delete root.dataset.farbenVorab
}

afterEach(() => {
  act(() => setPlatform({ name: PRODUCT_NAME, short_name: '', logo_url: null, theme: null }))
  applyTheme(null)
  freshPage()
  localStorage.clear()
})

describe('Farben vor dem ersten Zeichnen', () => {
  it('setzt die gemerkten Vereinsfarben sofort, hell und dunkel', () => {
    rememberTheme(MUSTERSTADT)
    freshPage()
    runEarlyScript()
    expect(primary()).toBe('#7a1f1f')
    expect(root.style.getPropertyValue('--sidebar-bg')).not.toBe('')
    expect(root.dataset.theme).toBeUndefined()

    freshPage()
    localStorage.setItem('hubiplan.darstellung', 'dark')
    runEarlyScript()
    expect(root.dataset.theme).toBe('dark')
    // Im Dunkeln eigene Seitenleiste (Vereinsfarbe nur als Tönung)
    rememberTheme(MUSTERSTADT)
    const stored = JSON.parse(localStorage.getItem(VORAB_KEY)!)
    expect(root.style.getPropertyValue('--sidebar-bg')).toBe(stored.einheit.dark['--sidebar-bg'])
    expect(stored.einheit.dark['--sidebar-bg']).not.toBe(stored.einheit.light['--sidebar-bg'])
  })

  it('setzt die gemerkten Instanzfarben als Stilregel', () => {
    applyPlatformTheme(INSTANZ)
    freshPage()
    runEarlyScript()
    const css = document.getElementById('plattform-farben')?.textContent ?? ''
    expect(css).toContain('--color-primary: #1f4e79')
    // Stärker als theme.css, das erst nach dem Skript geladen wird (hell und dunkel)
    expect(css).toContain('html:root {')
    expect(css).toContain("html:root[data-theme='dark'] {")
    // Standardfarben der Instanz: nichts mehr gemerkt
    applyPlatformTheme(null)
    expect(localStorage.getItem(VORAB_KEY)).toBeNull()
  })

  it('ohne gemerkte Farben oder mit unlesbaren Daten bleibt alles beim Standard', () => {
    runEarlyScript()
    expect(primary()).toBe('')
    localStorage.setItem(VORAB_KEY, '{kaputt')
    runEarlyScript()
    expect(primary()).toBe('')
    expect(document.getElementById('plattform-farben')).toBeNull()
  })

  it('Vereinsfarben bleiben beim Laden stehen, kein Zwischenstand in Instanzfarben', async () => {
    fakeApi({
      [SESSION]: loggedIn,
      'GET /api/me/organizations/': () => ({
        status: 200,
        body: [testOrg({ theme: { ...MUSTERSTADT, primary: '#205020' } })],
      }),
    })
    rememberTheme(MUSTERSTADT)
    runEarlyScript()
    act(() => setPlatform({ name: PRODUCT_NAME, short_name: '', logo_url: null, theme: INSTANZ }))
    const seen: string[] = []
    const observer = new MutationObserver(() => seen.push(primary()))
    observer.observe(root, { attributes: true, attributeFilter: ['style'] })
    render(
      <AuthProvider>
        <OrgProvider>
          <div />
        </OrgProvider>
      </AuthProvider>,
    )
    expect(primary()).toBe('#7a1f1f')
    await waitFor(() => expect(primary()).toBe('#205020'))
    await act(async () => {})
    observer.disconnect()
    // Nie leer (dann gälte die Instanz), nur gemerkte und dann geladene Farbe
    expect(seen.every((c) => c === '#7a1f1f' || c === '#205020')).toBe(true)
    // Die geladene Farbe gilt beim nächsten Laden
    expect(JSON.parse(localStorage.getItem(VORAB_KEY)!).einheit.light['--color-primary']).toBe(
      '#205020',
    )
  })

  it('abgemeldet: gemerkte Vereinsfarben verschwinden, die Instanz gilt', async () => {
    fakeApi({ [SESSION]: loggedOut })
    rememberTheme(MUSTERSTADT)
    runEarlyScript()
    render(
      <AuthProvider>
        <OrgProvider>
          <div />
        </OrgProvider>
      </AuthProvider>,
    )
    await waitFor(() => expect(primary()).toBe(''))
    expect(localStorage.getItem(VORAB_KEY)).toBeNull()
  })
})
