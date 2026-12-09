// Spalte „Künstlerhonorare“ in Einrichtung › Kategorien nur, wo Ausgaben möglich sind;
// erfundene Daten
import { render, screen, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import App from '../App.tsx'
import { AuthProvider } from '../auth/AuthContext.tsx'
import { OrgProvider } from '../org/OrgContext.tsx'
import { fakeApi, testOrg, testUser } from './fakeApi.ts'

const SESSION = 'GET /_allauth/browser/v1/auth/session'
const loggedIn = () => ({ status: 200, body: { status: 200, data: { user: testUser } } })
const F = '/api/orgs/7/finance'

const cat = (id: number, name: string, kind: 'income' | 'expense' | 'both') => ({
  id,
  name,
  kind,
  kind_label: kind,
  tax_area: 'ideal',
  tax_area_label: 'ideeller Bereich',
  donations: false,
  artist_fees: false,
  is_active: true,
  booking_count: 0,
})

function show(categories: ReturnType<typeof cat>[]) {
  fakeApi({
    [SESSION]: loggedIn,
    'GET /api/me/organizations/': () => ({
      status: 200,
      body: [
        testOrg({
          modules: ['members', 'finance', 'tax'],
          permissions: ['finance.view', 'finance.edit'],
        }),
      ],
    }),
    [`GET ${F}/categories/`]: () => ({ status: 200, body: categories }),
    [`GET ${F}/settings/`]: () => ({
      status: 200,
      body: { current_year: 2026, years: [], tax_areas: [], tax_areas_enabled: false },
    }),
    [`GET ${F}/categories/templates/`]: () => ({ status: 200, body: [] }),
  })
  render(
    <MemoryRouter initialEntries={['/finanzen/einrichtung/kategorien']}>
      <AuthProvider>
        <OrgProvider>
          <App />
        </OrgProvider>
      </AuthProvider>
    </MemoryRouter>,
  )
}

describe('Kategorien: Spalte Künstlerhonorare', () => {
  it('fehlt, wenn alle Kategorien nur Einnahmen sind', async () => {
    show([cat(1, 'Mitgliedsbeiträge', 'income'), cat(2, 'Spenden', 'income')])
    const table = await screen.findByRole('table')
    expect(within(table).getByText('Mitgliedsbeiträge')).toBeInTheDocument()
    expect(within(table).queryByText('Künstlerhonorare')).not.toBeInTheDocument()
  })

  it('zeigt den Haken nur bei Kategorien mit Ausgaben', async () => {
    show([cat(1, 'Mitgliedsbeiträge', 'income'), cat(2, 'Musik und Spielmannszüge', 'expense')])
    const table = await screen.findByRole('table')
    expect(within(table).getByText('Künstlerhonorare')).toBeInTheDocument()
    expect(
      screen.getByRole('checkbox', {
        name: 'Musik und Spielmannszüge: Honorare an Künstler (Künstlersozialabgabe)',
      }),
    ).toBeInTheDocument()
    expect(
      screen.queryByRole('checkbox', {
        name: 'Mitgliedsbeiträge: Honorare an Künstler (Künstlersozialabgabe)',
      }),
    ).not.toBeInTheDocument()
  })
})
