import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it, vi } from 'vitest'
import { censusApi, lsbApi } from '../api/statistics.ts'
import type { CensusStats } from '../api/statistics.ts'
import App from '../App.tsx'
import { AuthProvider } from '../auth/AuthContext.tsx'
import { OrgProvider } from '../org/OrgContext.tsx'
import { fakeApi, testOrg, testUser } from './fakeApi.ts'

const SESSION = 'GET /_allauth/browser/v1/auth/session'
const loggedIn = () => ({ status: 200, body: { status: 200, data: { user: testUser } } })

const census = {
  stichtag: '2026-01-01',
  alter: 'sport',
  zaehlung: 'stichtag',
  schemes: [],
  age_groups: [],
  gender_labels: ['männlich', 'weiblich', 'divers', 'ohne Angabe'],
  types: [],
  arten: null,
  total: 0,
  persons: 0,
  organizations: 0,
  rows: [],
  genders: [0, 0, 0, 0],
  places: [],
  groups_title: '',
  groups: [],
} as unknown as CensusStats

describe('Bestandsmeldung an den Landessportbund', () => {
  it('zeigt Zahlen, Hinweise und speichert den Fachverband einer Abteilung', async () => {
    fakeApi({
      [SESSION]: loggedIn,
      'GET /api/me/organizations/': () => ({
        status: 200,
        body: [
          testOrg({
            modules: ['members'],
            permissions: ['members.view', 'members.edit'],
            lsb_report_enabled: true,
          }),
        ],
      }),
    })
    vi.spyOn(censusApi, 'load').mockResolvedValue(census)
    const settings = {
      lsb_number: '12345',
      lsb_contact: 'Erika Musterfrau',
      sport_code: '',
      departments: [{ id: 9, name: 'Fußball', sport_code: '', active: true }],
    }
    vi.spyOn(lsbApi, 'settings').mockResolvedValue(settings)
    const save = vi.spyOn(lsbApi, 'saveSettings').mockResolvedValue({
      ...settings,
      departments: [{ ...settings.departments[0], sport_code: '12' }],
    })
    vi.spyOn(lsbApi, 'report').mockResolvedValue({
      stichtag: '2026-01-01',
      persons: 4,
      counted: 3,
      organizations: 0,
      no_birth: 1,
      no_gender: 0,
      total: [{ year: 2011, counts: [1, 2, 0] }],
      sums: [1, 2, 0],
      federations: [],
      warnings: ['1 Mitglieder ohne Geburtsdatum fehlen in der Meldung.'],
    })
    render(
      <MemoryRouter initialEntries={['/mitglieder/entwicklung/stichtag']}>
        <AuthProvider>
          <OrgProvider>
            <App />
          </OrgProvider>
        </AuthProvider>
      </MemoryRouter>,
    )
    const card = await screen.findByTestId('lsb-report')
    expect(await within(card).findByText(/3 von 4 Mitgliedern gemeldet/)).toBeInTheDocument()
    expect(within(card).getByText(/ohne Geburtsdatum fehlen/)).toBeInTheDocument()
    expect(
      within(card).getByRole('link', { name: 'Datei für den Landessportbund' }),
    ).toHaveAttribute(
      'href',
      expect.stringContaining('/members/statistics/verbandsmeldung/?stichtag='),
    )
    const user = userEvent.setup()
    const code = within(card).getByLabelText('Fachverband für Fußball')
    await user.type(code, '12')
    await user.tab()
    expect(save).toHaveBeenCalledWith(7, { departments: [{ id: 9, sport_code: '12' }] })
  })
})
