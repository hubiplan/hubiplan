import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import { DirectoryPage } from '../pages/DirectoryPage.tsx'
import { fakeApi } from './fakeApi.ts'

const bogen = {
  id: 'a1',
  name: 'Bogenclub Beispieldorf',
  type: 'club',
  postal_code: '54321',
  city: 'Beispieldorf',
  text: 'Bogenschießen für alle',
  offers: ['Bogen', 'Jugend'],
  website: 'https://bogen.example/',
  join_url: 'https://verein.example/mitglied-werden/k1',
}

describe('Vereinssuche', () => {
  it('zeigt eingetragene Vereine und sucht nach Wort und Ort', async () => {
    fakeApi({
      'GET /api/public/vereine/': () => ({ status: 200, body: { clubs: [bogen] } }),
      'GET /api/public/vereine/?q=Jugend&ort=543': () => ({ status: 200, body: { clubs: [] } }),
    })
    render(
      <MemoryRouter>
        <DirectoryPage />
      </MemoryRouter>,
    )
    expect(
      await screen.findByRole('heading', { name: 'Bogenclub Beispieldorf' }),
    ).toBeInTheDocument()
    expect(screen.getByText('54321 Beispieldorf')).toBeInTheDocument()
    expect(screen.getByText('Bogen · Jugend')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Webseite' })).toHaveAttribute(
      'href',
      'https://bogen.example/',
    )
    expect(screen.getByRole('link', { name: 'Mitglied werden' })).toHaveAttribute(
      'href',
      'https://verein.example/mitglied-werden/k1',
    )
    await userEvent.type(screen.getByLabelText('Suchwort'), 'Jugend')
    await userEvent.type(screen.getByLabelText('PLZ oder Ort'), '543')
    await userEvent.click(screen.getByRole('button', { name: 'Suchen' }))
    expect(await screen.findByText('Nichts gefunden.')).toBeInTheDocument()
  })
})
