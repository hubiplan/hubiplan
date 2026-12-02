// Plattform › Version (konzepte/update-ueber-weboberflaeche.md, Etappe 1): Changelog vor dem
// Knopf, Sicherung wählbar mit Untergrenze, „Von Hand nötig“ und Rückweg.
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import type { PlatformUpdate, ReleaseNotes } from '../api/orgs.ts'
import { PlatformVersionPage } from '../pages/platform/PlatformVersionPage.tsx'
import { fakeApi } from './fakeApi.ts'

const URL = '/api/platform/update/'

function release(version: string, extra: Partial<ReleaseNotes> = {}): ReleaseNotes {
  return {
    version,
    url: '',
    notes: `### Neu\n\n- Erfundene Neuerung in ${version}`,
    no_way_back: false,
    manual: [],
    ...extra,
  }
}

function stand(extra: Partial<PlatformUpdate> = {}): PlatformUpdate {
  return {
    enabled: true,
    update: { version: '2026.12.0', url: '', running: '2026.11.1' },
    plan: {
      releases: [release('2026.12.0')],
      complete: true,
      no_way_back: false,
      manual: [],
      backup: { state: 'ok', last_ok: '2026-12-01T03:00:00Z', fresh: true },
      backup_required: [],
    },
    selfupdate: { enabled: true, pending: false, result: null, rollback: null },
    virus_scan: { enabled: true, required: true },
    ...extra,
  }
}

function zeige(daten: PlatformUpdate) {
  const calls = fakeApi({
    [`GET ${URL}`]: () => ({ status: 200, body: daten }),
    [`POST ${URL}`]: () => ({
      status: 202,
      body: { enabled: true, pending: true, result: null, rollback: null },
    }),
    'GET /lizenzen/version.txt': () => ({ status: 404 }),
  })
  render(
    <MemoryRouter>
      <PlatformVersionPage />
    </MemoryRouter>,
  )
  return calls
}

function gesendet(calls: ReturnType<typeof fakeApi>) {
  const post = calls.find((c) => c.key === `POST ${URL}`)
  return JSON.parse(String(post?.init?.body))
}

describe('Plattform › Version', () => {
  it('zeigt den Changelog und aktualisiert auf Wunsch ohne Sicherung', async () => {
    const calls = zeige(stand())
    expect(await screen.findByText(/Erfundene Neuerung in 2026\.12\.0/)).toBeInTheDocument()
    const sichern = screen.getByRole('checkbox', { name: /Vorher sichern/ })
    expect(sichern).toBeChecked()
    expect(sichern).toBeEnabled()
    await userEvent.click(sichern)
    await userEvent.type(screen.getByLabelText(/Dein Passwort/), 'geheim')
    await userEvent.click(screen.getByRole('button', { name: 'Auf 2026.12.0 aktualisieren' }))
    expect(gesendet(calls)).toEqual({
      version: '2026.12.0',
      password: 'geheim',
      backup: false,
      manual_done: false,
    })
    expect(await screen.findByText(/Die Aktualisierung läuft/)).toBeInTheDocument()
  })

  it('sperrt das Abwählen der Sicherung und verlangt die Bestätigung der Schritte von Hand', async () => {
    const daten = stand()
    daten.plan = {
      ...daten.plan!,
      releases: [
        release('2026.11.2'),
        release('2026.12.0', { no_way_back: true, manual: ['MAIL_X in die .env'] }),
      ],
      no_way_back: true,
      manual: ['MAIL_X in die .env'],
      backup_required: ['no_way_back', 'skip'],
    }
    const calls = zeige(daten)
    expect(await screen.findByText(/Kein Rückweg:/)).toBeInTheDocument()
    expect(screen.getByText('MAIL_X in die .env')).toBeInTheDocument()
    expect(screen.getByText(/HUBIPLAN_VON_HAND_ERLEDIGT=2026\.12\.0/)).toBeInTheDocument()
    const sichern = screen.getByRole('checkbox', { name: /Vorher sichern/ })
    expect(sichern).toBeChecked()
    expect(sichern).toBeDisabled()
    expect(screen.getByText(/das Update hat keinen Rückweg, es überspringt Releases/)).toBeVisible()
    await userEvent.type(screen.getByLabelText(/Dein Passwort/), 'geheim')
    const knopf = screen.getByRole('button', { name: 'Auf 2026.12.0 aktualisieren' })
    expect(knopf).toBeDisabled()
    await userEvent.click(screen.getByRole('checkbox', { name: /Schritte von Hand/ }))
    await userEvent.click(knopf)
    expect(gesendet(calls)).toMatchObject({ backup: true, manual_done: true })
  })

  it('bietet den Rückweg an, solange der Server ihn meldet', async () => {
    const calls = zeige(
      stand({
        update: null,
        plan: null,
        selfupdate: {
          enabled: true,
          pending: false,
          result: { status: 'ok', version: '2026.12.0', zeit: '2026-12-02T03:00:00Z' },
          rollback: { version: '2026.11.1', until: '2026-12-09T03:00:00Z' },
        },
      }),
    )
    await userEvent.type(await screen.findByLabelText(/Dein Passwort/), 'geheim')
    await userEvent.click(screen.getByRole('button', { name: 'Zurück auf 2026.11.1' }))
    expect(gesendet(calls)).toEqual({ action: 'rollback', password: 'geheim' })
  })
})
