// „Kontakt speichern“ und Kalender-Abo per webcal/QR-Code (Konzept CardDAV/CalDAV, 21.12.2026).
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { FeedPanel } from '../components/calendar/Rsvp.tsx'
import { webcalUrl } from '../components/calendar/webcal.ts'
import { vcardName } from '../components/vcard.ts'
import { ClubContact } from '../pages/portal/PortalClubContact.tsx'
import { fakeApi } from './fakeApi.ts'

const base = '/api/portal/5/'
const off = { active: false, ics_url: null }
const club = {
  name: 'Schützenverein Musterstadt',
  address_extra: '',
  street: 'Schützenweg 1',
  postal_code: '12345',
  city: 'Musterstadt',
  email: 'info@verein.example',
  phone: '01234 111',
  website: '',
}

describe('Kalender-Abo in der Kalender-App öffnen', () => {
  it('bietet nach dem Erstellen webcal-Link und QR-Code an', async () => {
    const url = 'https://verein.example.org/api/public/feed/abc/termine.ics'
    fakeApi({
      [`GET ${base}events/feed/`]: () => ({ status: 200, body: off }),
      [`GET ${base}events/board-feed/`]: () => ({
        status: 200,
        body: { ...off, available: false },
      }),
      [`PUT ${base}events/feed/`]: () => ({ status: 200, body: { active: true, ics_url: url } }),
    })
    render(<FeedPanel base={base} />)
    await userEvent
      .setup()
      .click(await screen.findByRole('button', { name: 'Persönlichen Link erstellen' }))
    const link = await screen.findByRole('link', { name: 'In Kalender-App öffnen' })
    expect(link).toHaveAttribute(
      'href',
      'webcal://verein.example.org/api/public/feed/abc/termine.ics',
    )
    expect(screen.getByTitle('QR-Code für das Kalender-Abo')).toBeInTheDocument()
  })

  it('macht aus http und https einen webcal-Link', () => {
    expect(webcalUrl('https://a.example/x.ics')).toBe('webcal://a.example/x.ics')
    expect(webcalUrl('http://a.example/x.ics')).toBe('webcal://a.example/x.ics')
  })
})

describe('Kontakt speichern', () => {
  it('Dateiname wie auf dem Server', () => {
    expect(vcardName('Getränke Beispiel GmbH')).toBe('getr-nke-beispiel-gmbh.vcf')
    expect(vcardName('')).toBe('kontakt.vcf')
    expect(vcardName('Max_Muster 2')).toBe('max_muster-2.vcf')
  })

  it('lädt den Verein als Visitenkarte im Mitgliederbereich', async () => {
    const calls = fakeApi({
      [`GET ${base}club.vcf`]: () => ({ status: 200, body: 'BEGIN:VCARD\r\nEND:VCARD\r\n' }),
    })
    render(<ClubContact club={club} accessId={5} />)
    await userEvent.setup().click(screen.getByRole('button', { name: 'Kontakt speichern' }))
    expect(calls.some((c) => c.key === `GET ${base}club.vcf`)).toBe(true)
  })

  it('ohne Kontaktwege kein Knopf', () => {
    render(<ClubContact club={{ ...club, email: '', phone: '', street: '' }} accessId={5} />)
    expect(screen.queryByRole('button', { name: 'Kontakt speichern' })).not.toBeInTheDocument()
  })
})
