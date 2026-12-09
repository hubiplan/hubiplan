// Interessenten und Probetraining (Lückenliste 09.12.2026, Punkt 4); alle Daten erfunden
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import type { Prospect } from '../api/admission.ts'
import { ProspectsPage } from '../pages/members/ProspectsPage.tsx'
import { fakeApi } from './fakeApi.ts'

vi.mock('../org/OrgContext.tsx', () => ({
  useActiveOrg: () => ({ id: 7, permissions: ['members.view', 'members.edit'], modules: [] }),
}))

const lea: Prospect = {
  id: 3,
  name: 'Lea Probe',
  first_name: 'Lea',
  last_name: 'Probe',
  email: 'lea.probe@example.org',
  phone: '',
  birth_year: 2012,
  note: '',
  interest: 'Jugend Luftgewehr',
  unit: null,
  unit_name: '',
  status: 'trial',
  status_label: 'Probetraining',
  trials: [{ date: '2099-05-04', time: '18:30', note: '', done: false, reminded: false }],
  next_trial: '2099-05-04',
  remind: true,
  consent: { text: 'Ich bin einverstanden …', at: '2099-05-01T10:00:00Z', by: '' },
  invited_at: null,
  last_contact: '2099-05-01',
  purge_after: '2099-11-01',
  created_at: '2099-05-01T10:00:00Z',
  version: 2,
}

const list = (results: Prospect[]) => ({
  status: 200,
  body: {
    results,
    consent_text: 'Ich bin einverstanden, dass der Verein meine Angaben speichert.',
    join_url: 'https://verein.example.org/mitglied-werden/abc',
    purge_months: 6,
  },
})

describe('Interessenten', () => {
  it('trägt nur mit Einwilligung ein', async () => {
    const calls = fakeApi({
      'GET /api/orgs/7/prospects/': () => list([]),
      'POST /api/orgs/7/prospects/': () => ({ status: 201, body: lea }),
    })
    const user = userEvent.setup()
    render(<ProspectsPage />)
    await user.click(await screen.findByRole('button', { name: 'Interessent eintragen' }))
    await user.type(screen.getByLabelText('Vorname'), 'Lea')
    await user.type(screen.getByLabelText('E-Mail'), 'lea.probe@example.org')
    const save = screen.getByRole('button', { name: 'Eintragen' })
    expect(save).toBeDisabled()
    expect(screen.getByText(/meine Angaben speichert/)).toBeInTheDocument()
    await user.click(screen.getByLabelText('Die Person ist einverstanden:'))
    await user.click(save)
    const post = calls.find((c) => c.key === 'POST /api/orgs/7/prospects/')!
    expect(JSON.parse(String(post.init!.body))).toMatchObject({
      first_name: 'Lea',
      consent: true,
      remind: true,
    })
  })

  it('zeigt Probetermine und lädt zum Online-Antrag ein', async () => {
    const calls = fakeApi({
      'GET /api/orgs/7/prospects/': () => list([lea]),
      'POST /api/orgs/7/prospects/3/invite/': () => ({
        status: 200,
        body: { ...lea, status: 'invited' },
      }),
    })
    const user = userEvent.setup()
    render(<ProspectsPage />)
    await user.click(await screen.findByRole('button', { name: 'Lea Probe' }))
    expect(screen.getByText(/18:30/)).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Zum Online-Antrag einladen' }))
    expect(await screen.findByText('Die Einladung zum Online-Antrag ist verschickt.')).toBeTruthy()
    expect(calls.some((c) => c.key === 'POST /api/orgs/7/prospects/3/invite/')).toBe(true)
  })
})
