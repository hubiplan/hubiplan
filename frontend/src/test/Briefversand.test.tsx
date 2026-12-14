import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { LetterServiceCard, LetterShopButton } from '../components/circulars/LetterShop.tsx'
import { fakeApi } from './fakeApi.ts'

const URL = '/api/orgs/1/circulars/5/lettershop/'

describe('Briefversand über LetterXpress', () => {
  it('reicht offene Briefe erst nach Bestätigung ein', async () => {
    const calls = fakeApi({
      [`GET ${URL}`]: () => ({
        status: 200,
        body: { configured: true, live: false, open: 2, sent: 0, price_each: '1.05', pages: 1 },
      }),
      [`POST ${URL}`]: () => ({
        status: 200,
        body: {
          configured: true,
          live: false,
          open: 0,
          sent: 2,
          price_each: null,
          submitted: 2,
          failed: [],
        },
      }),
    })
    render(<LetterShopButton base={{ org: 1 }} id={5} />)
    await userEvent.click(
      await screen.findByRole('button', { name: 'Per LetterXpress verschicken (2)' }),
    )
    const dialog = await screen.findByRole('alertdialog')
    expect(within(dialog).getByText(/im Testbetrieb/)).toBeInTheDocument()
    await userEvent.click(within(dialog).getByRole('button', { name: 'Einreichen' }))
    expect(await screen.findByText('2 Briefe eingereicht.')).toBeInTheDocument()
    const post = calls.find((c) => c.key === `POST ${URL}`)
    expect(JSON.parse(String(post?.init?.body))).toEqual({ confirm: true })
  })

  it('zeigt ohne Zugang keinen Knopf', async () => {
    fakeApi({
      [`GET ${URL}`]: () => ({
        status: 200,
        body: { configured: false, live: false, open: 2, sent: 0, price_each: null },
      }),
    })
    const { container } = render(<LetterShopButton base={{ org: 1 }} id={5} />)
    await new Promise((r) => setTimeout(r, 20))
    expect(container).toBeEmptyDOMElement()
  })

  it('zeigt einen hinterlegten Schlüssel nie an', async () => {
    fakeApi({
      'GET /api/orgs/1/circulars/lettershop/': () => ({
        status: 200,
        body: {
          configured: true,
          provider: 'letterxpress',
          username: 'musterverein',
          has_key: true,
          live: false,
          color: false,
          duplex: true,
        },
      }),
    })
    render(<LetterServiceCard orgId={1} />)
    expect(await screen.findByLabelText('Benutzername bei LetterXpress')).toHaveValue(
      'musterverein',
    )
    expect(screen.getByLabelText('API-Schlüssel')).toHaveValue('')
    expect(screen.getByText('Hinterlegt. Leer lassen, um ihn zu behalten.')).toBeInTheDocument()
  })
})
