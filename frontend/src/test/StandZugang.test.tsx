// Standzugang ohne Schlüssel in der Adresse und Knopf „Standzugang beenden“
// (Sicherheitsprüfung 13.12.2026, M-09; erfundene Daten)
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import {
  authorizeStandCache,
  bindStandUser,
  clearStandCache,
  loadStandCache,
  saveStandCache,
  standRevision,
  standTokenKey,
} from '../api/standCache.ts'
import { StandTokenPage } from '../pages/competitions/StandPage.tsx'

vi.mock('../pages/competitions/StandPanel.tsx', () => ({ StandPanel: () => null }))
vi.mock('../pages/competitions/LiveTables.tsx', () => ({ LiveTables: () => null }))
vi.mock('../pages/competitions/BirdStand.tsx', () => ({ BirdStand: () => null }))
vi.mock('../pages/competitions/BirdSetup.tsx', () => ({ StandAccessCard: () => null }))

const detail = {
  id: 42,
  title: 'Erfundener Testwettbewerb',
  own: true,
  form: 'einzel',
  stand_access: { expires_at: '2099-01-01T00:00:00Z', label: 'Test' },
}

function page(entry: string, path = '/stand/zugang') {
  return render(
    <MemoryRouter initialEntries={[entry]}>
      <Routes>
        <Route path={path} element={<StandTokenPage />} />
      </Routes>
    </MemoryRouter>,
  )
}

beforeEach(() => {
  clearStandCache()
  bindStandUser(null)
  sessionStorage.clear()
  window.history.replaceState(null, '', '/')
})

afterEach(() => {
  vi.restoreAllMocks()
})

it('nimmt den Schlüssel hinter „#“ aus Adresse und Verlauf und merkt ihn nur im Tab', async () => {
  const token = 'abcdefghijkl-hash-credential'
  window.history.replaceState(null, '', `/stand/zugang#${token}`)
  vi.spyOn(globalThis, 'fetch').mockRejectedValue(new TypeError('offline'))
  page('/stand/zugang')
  expect(window.location.pathname).toBe('/stand/zugang')
  expect(window.location.hash).toBe('')
  expect(window.location.href).not.toContain(token)
  expect(sessionStorage.getItem('hubiplan.stand.zugang')).toBe(token)
})

it('nimmt auch den Schlüssel älterer Links aus dem Pfad', async () => {
  const token = 'abcdefghijkl-path-credential'
  window.history.replaceState(null, '', `/stand/zugang/${token}`)
  vi.spyOn(globalThis, 'fetch').mockRejectedValue(new TypeError('offline'))
  page(`/stand/zugang/${token}`, '/stand/zugang/:token')
  expect(window.location.pathname).toBe('/stand/zugang')
  expect(sessionStorage.getItem('hubiplan.stand.zugang')).toBe(token)
})

it('lädt neu mit dem gemerkten Schlüssel und verlangt ohne ihn den QR-Code', async () => {
  page('/stand/zugang')
  expect(screen.getByText(/Kein Standzugang auf diesem Gerät/)).toBeVisible()
})

it('„Standzugang beenden“ entfernt Schlüssel und Stand-Speicher auf dem Gerät', async () => {
  const token = 'abcdefghijkl-end-credential'
  sessionStorage.setItem('hubiplan.stand.zugang', token)
  const key = await standTokenKey(token)
  authorizeStandCache(key, detail.stand_access.expires_at)
  saveStandCache(key, 'detail', detail, standRevision())
  vi.spyOn(globalThis, 'fetch').mockRejectedValue(new TypeError('offline'))
  page('/stand/zugang')
  expect(await screen.findByText(detail.title)).toBeVisible()
  await userEvent.click(screen.getByRole('button', { name: 'Standzugang beenden' }))
  await waitFor(() => expect(screen.getByText(/Kein Standzugang auf diesem Gerät/)).toBeVisible())
  expect(sessionStorage.getItem('hubiplan.stand.zugang')).toBeNull()
  expect(loadStandCache(key, 'detail')).toBeNull()
})
