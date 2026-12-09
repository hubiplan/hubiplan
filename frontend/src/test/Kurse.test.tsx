// Kurs (Anmeldung an einer Terminserie): Anwesenheit je Kurstag abhaken (Daten erfunden).
import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { CoursePanel } from '../components/calendar/Course.tsx'
import type { CourseList } from '../api/registrations.ts'
import { fakeApi } from './fakeApi.ts'

const base = '/api/orgs/1/' as const
const list: CourseList = {
  course: true,
  date_today: '2099-03-20',
  days: ['2099-03-03', '2099-03-10', '2099-03-17', '2099-03-24'],
  today: '2099-03-17',
  can_edit: true,
  participants: [
    {
      id: 9,
      name: 'Erika Beispiel',
      registration: 'A2099-0007',
      price_name: 'Gäste',
      member: false,
      attended: ['2099-03-03'],
      count: 1,
    },
  ],
}

describe('Kurs', () => {
  it('hakt die Anwesenheit am gewählten Kurstag ab', async () => {
    const calls = fakeApi({
      'GET /api/orgs/1/events/3/registration/course/': () => ({ status: 200, body: list }),
      'PUT /api/orgs/1/events/3/registration/course/': () => ({
        status: 200,
        body: {
          ...list,
          participants: [
            { ...list.participants[0], attended: ['2099-03-03', '2099-03-17'], count: 2 },
          ],
        },
      }),
    })
    render(<CoursePanel base={base} eventId={3} />)
    expect(await screen.findByText('4 Kurstage vom 03.03.2099 bis 24.03.2099.')).toBeInTheDocument()
    expect(screen.getByText(/1 von 4 Kurstagen/)).toBeInTheDocument()
    fireEvent.click(screen.getByRole('checkbox', { name: /Erika Beispiel/ }))
    await waitFor(() => expect(screen.getByText(/2 von 4 Kurstagen/)).toBeInTheDocument())
    const put = calls.find((c) => c.key === 'PUT /api/orgs/1/events/3/registration/course/')
    expect(JSON.parse(String(put?.init?.body))).toEqual({ day: '2099-03-17', present: [9] })
  })

  it('künftige Kurstage lassen sich nicht abhaken', async () => {
    fakeApi({
      'GET /api/orgs/1/events/3/registration/course/': () => ({ status: 200, body: list }),
    })
    render(<CoursePanel base={base} eventId={3} />)
    const select = await screen.findByLabelText('Kurstag')
    fireEvent.change(select, { target: { value: '2099-03-24' } })
    expect(screen.getByText('Anwesenheit gibt es erst am Kurstag.')).toBeInTheDocument()
    expect(screen.getByRole('checkbox', { name: /Erika Beispiel/ })).toBeDisabled()
  })
})
