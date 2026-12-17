import { render, screen, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import App from '../App.tsx'
import { AuthProvider } from '../auth/AuthContext.tsx'
import { OrgProvider } from '../org/OrgContext.tsx'
import { fakeApi, testOrg, testUser } from './fakeApi.ts'

// Web-Oberfläche W10: Begrüßung mit Datum und Kurzübersicht „Zu erledigen“ auf der Startseite;
// UI-/UX-Audit 17.12. W-13: je Art eine Zeile, „Startseite anpassen“ am Seitenende
const SESSION = 'GET /_allauth/browser/v1/auth/session'

function task(kind: string, label: string, title: string, link: string) {
  return { kind, kind_label: label, title, detail: '', created_at: null, link }
}

describe('Startseite der Verwaltung', () => {
  it('begrüßt mit Datum und fasst „Zu erledigen“ nach Art zusammen', async () => {
    const org = testOrg({ permissions: ['members.view', 'members.edit'] })
    fakeApi({
      [SESSION]: () => ({
        status: 200,
        body: { status: 200, data: { user: { ...testUser, display: 'Petra Erdacht' } } },
      }),
      'GET /api/me/organizations/': () => ({ status: 200, body: [org] }),
      'GET /api/orgs/7/open-tasks/': () => ({
        status: 200,
        body: {
          items: [
            task('application', 'Mitgliedsantrag', 'Max Beispiel', '/mitglieder/anfragen'),
            task('application', 'Mitgliedsantrag', 'Eva Probe', '/mitglieder/anfragen'),
            task(
              'change_request',
              'Datenänderung',
              'Erika Muster',
              '/mitglieder/anfragen/aenderungen',
            ),
          ],
        },
      }),
      'GET /api/orgs/7/jubilees/?von=': () => ({ status: 200, body: [] }),
    })
    render(
      <MemoryRouter initialEntries={['/']}>
        <AuthProvider>
          <OrgProvider>
            <App />
          </OrgProvider>
        </AuthProvider>
      </MemoryRouter>,
    )
    expect(await screen.findByText(/^(Guten Morgen|Guten Tag|Guten Abend), Petra$/)).toBeVisible()
    // Je Art eine aufklappbare Zeile mit Zähler (UI-/UX-Audit 17.12., W-13)
    const groups = await screen.findByRole('list', { name: 'Nach Art' })
    const rows = within(groups).getAllByRole('group')
    expect(rows.map((r) => r.querySelector('summary')?.textContent)).toEqual([
      'Mitgliedsantrag2',
      'Datenänderung1',
    ])
    expect(
      within(rows[1]).getByRole('link', { name: 'Erika Muster', hidden: true }),
    ).toHaveAttribute('href', '/mitglieder/anfragen/aenderungen')
    // Die Art steht nicht noch einmal in jeder Zeile
    expect(
      within(rows[0]).queryByText('Mitgliedsantrag', { selector: 'span:not(.task-group-label)' }),
    ).toBeNull()
    expect(screen.getByRole('button', { name: 'Alle 3 ansehen' })).toBeVisible()
  })
})
