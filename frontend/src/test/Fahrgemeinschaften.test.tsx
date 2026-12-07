// Fahrgemeinschaften am Termin im Mitgliederbereich: anzeigen, mitfahren, Fahrt anbieten,
// ohne Modul (404) erscheint nichts. Erfundene Daten.
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import type { RideDay } from '../api/rides.ts'
import { RidesPanel } from '../components/calendar/RidesPanel.tsx'
import { fakeApi } from './fakeApi.ts'

const BASE = '/api/portal/3/'
const R = `${BASE}events/9/rides/`

const tag: RideDay = {
  date: '2030-06-01',
  open: true,
  closed_reason: '',
  driving: false,
  seat: null,
  searching: false,
  offers: [
    {
      id: 4,
      driver_name: 'Erika Muster',
      seats: 3,
      free: 2,
      meeting_point: 'Vereinsheim',
      departs_at: '17:30',
      note: '',
      passengers: ['Max Beispiel'],
      mine: false,
      joined: false,
    },
  ],
  requests: [{ id: 2, name: 'Paul Probe', place: 'Markt', note: '', mine: false }],
}

describe('Fahrgemeinschaften', () => {
  it('zeigt Angebote und Gesuche und fährt mit', async () => {
    const calls = fakeApi({
      [`GET ${R}?date=2030-06-01`]: () => ({ status: 200, body: tag }),
      [`POST ${R}4/seat/`]: () => ({
        status: 200,
        body: {
          ...tag,
          seat: 4,
          offers: [
            { ...tag.offers[0], free: 1, joined: true, passengers: ['Max Beispiel', 'Ich'] },
          ],
        },
      }),
    })
    render(<RidesPanel base={BASE} eventId={9} date="2030-06-01" />)
    expect(await screen.findByText('Erika Muster')).toBeInTheDocument()
    expect(screen.getByText(/2 von 3 Plätzen frei/)).toBeInTheDocument()
    expect(screen.getByText(/Paul Probe/)).toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: 'Mitfahren' }))
    expect(await screen.findByRole('button', { name: 'Nicht mehr mitfahren' })).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Fahrt anbieten' })).not.toBeInTheDocument()
    expect(calls.some((c) => c.key === `POST ${R}4/seat/`)).toBe(true)
  })

  it('bietet eine Fahrt an', async () => {
    let sent: Record<string, unknown> = {}
    fakeApi({
      [`GET ${R}?date=2030-06-01`]: () => ({
        status: 200,
        body: { ...tag, offers: [], requests: [] },
      }),
      [`POST ${R}`]: (init) => {
        sent = JSON.parse(String(init?.body))
        return { status: 200, body: { ...tag, driving: true } }
      },
    })
    render(<RidesPanel base={BASE} eventId={9} date="2030-06-01" />)
    expect(await screen.findByText('Noch bietet niemand eine Fahrt an.')).toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: 'Fahrt anbieten' }))
    await userEvent.type(screen.getByLabelText('Treffpunkt'), 'Kirchplatz')
    await userEvent.click(screen.getByRole('button', { name: 'Fahrt anbieten' }))
    await screen.findByText('Erika Muster')
    expect(sent).toMatchObject({ date: '2030-06-01', seats: 3, meeting_point: 'Kirchplatz' })
  })

  it('zeigt ohne Modul nichts', async () => {
    const calls = fakeApi({
      [`GET ${R}?date=2030-06-01`]: () => ({ status: 404, body: { detail: 'Nicht gefunden.' } }),
    })
    const { container } = render(<RidesPanel base={BASE} eventId={9} date="2030-06-01" />)
    await new Promise((r) => setTimeout(r, 20))
    expect(calls.length).toBeGreaterThan(0)
    expect(container).toBeEmptyDOMElement()
  })
})
