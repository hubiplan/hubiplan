// Webseite › Kontaktformular: Geschäftsstelle auf der Kontaktseite.
import { useState } from 'react'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import type { WebsiteSettings } from '../api/website.ts'
import { OfficeSettings } from '../pages/website/OfficeSettings.tsx'

let current: Partial<WebsiteSettings>

function Host({ errors = {} }: { errors?: Record<string, string> }) {
  const [value, setValue] = useState({
    office_on: false,
    office_email: '',
    office_phone: '',
    office_hours: '',
  } as WebsiteSettings)
  current = value
  return (
    <OfficeSettings
      value={value}
      errors={errors}
      onChange={(key, next) => setValue((old) => ({ ...old, [key]: next }))}
    />
  )
}

describe('Geschäftsstelle', () => {
  it('zeigt die Angaben erst nach dem Einschalten', async () => {
    render(<Host />)
    expect(screen.queryByLabelText('Öffnungszeiten')).not.toBeInTheDocument()
    await userEvent.click(screen.getByLabelText('Geschäftsstelle auf der Kontaktseite zeigen'))
    await userEvent.type(
      screen.getByLabelText('E-Mail-Adresse der Geschäftsstelle'),
      'buero@example.org',
    )
    await userEvent.type(screen.getByLabelText('Öffnungszeiten'), 'Montag 9 bis 12 Uhr')
    expect(current).toMatchObject({
      office_on: true,
      office_email: 'buero@example.org',
      office_hours: 'Montag 9 bis 12 Uhr',
    })
    expect(screen.getByText(/Namen erscheinen nur/)).toBeInTheDocument()
  })

  it('nennt Fehler am Feld', async () => {
    render(<Host errors={{ office_hours: 'Zu lang.' }} />)
    await userEvent.click(screen.getByLabelText('Geschäftsstelle auf der Kontaktseite zeigen'))
    expect(screen.getByLabelText('Öffnungszeiten')).toBeInvalid()
    expect(screen.getByText('Zu lang.')).toBeInTheDocument()
  })
})
