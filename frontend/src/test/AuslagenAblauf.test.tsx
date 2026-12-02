import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { PortalExpenses } from '../pages/portal/PortalExpenses.tsx'
import { DeptExpensesPage } from '../pages/expenses/DeptExpensesPage.tsx'
import { fakeApi } from './fakeApi.ts'

const dialog = vi.hoisted(() => ({ confirm: vi.fn(), prompt: vi.fn() }))
vi.mock('../components/dialog.ts', async (importOriginal) => ({
  ...(await importOriginal<typeof import('../components/dialog.ts')>()),
  confirmDialog: dialog.confirm,
  promptDialog: dialog.prompt,
}))
const scope = vi.hoisted(() => ({
  activeDept: { id: 5, expenses_enabled: true, permissions: ['expenses.view', 'expenses.edit'] },
}))
vi.mock('../org/OrgContext.tsx', async (importOriginal) => ({
  ...(await importOriginal<typeof import('../org/OrgContext.tsx')>()),
  useOrg: () => scope,
  useActiveOrg: () => ({ id: 1 }),
}))
vi.mock('../components/PageHeader.tsx', async (importOriginal) => ({
  ...(await importOriginal<typeof import('../components/PageHeader.tsx')>()),
  PageHeader: () => null,
}))
vi.mock('../pages/NoticePages.tsx', () => ({ NoAccessPage: () => <p>Kein Zugriff</p> }))

beforeEach(() => {
  dialog.confirm.mockReset().mockResolvedValue(true)
  dialog.prompt.mockReset()
  scope.activeDept = {
    id: 5,
    expenses_enabled: true,
    permissions: ['expenses.view', 'expenses.edit'],
  }
})

const options = {
  may_submit: true,
  mileage_enabled: false,
  km_rate: '0.30',
  advances_enabled: false,
  waiver_enabled: true,
  payee: null,
  departments: [],
  projects: [],
  categories: [],
  open_advances: [],
}

function claim(over: Record<string, unknown> = {}) {
  return {
    id: 4,
    number: 'A2099-0001',
    kind: 'expense',
    status: 'submitted',
    status_label: 'eingereicht',
    source: 'portal',
    name: 'Anna Muster',
    membership: 1,
    purpose: 'Hemden für die Jugend',
    note: '',
    purchase_date: '2099-01-02',
    department: null,
    department_name: '',
    project: null,
    project_name: '',
    invoice_to: 'club',
    payout: 'bank',
    route: '',
    km: null,
    km_rate: null,
    advance: null,
    advance_number: '',
    total: '45.90',
    approved_amount: null,
    reduce_reason: '',
    amount_due: '45.90',
    reject_reason: '',
    self_approved: false,
    reviewed: false,
    approved_once: false,
    submitted_at: '2099-01-02T10:00:00Z',
    decided_at: null,
    paid_at: null,
    created_at: '2099-01-02T10:00:00Z',
    version: 3,
    file_count: 1,
    files: [],
    events: [],
    lines: [{ id: 1, amount: '45.90', text: 'Hemden', category: null }],
    payee: { holder: 'Anna Muster', iban: 'DE89370400440532013000' },
    ...over,
  }
}

function portal(detail: () => Record<string, unknown>, extra = {}) {
  return fakeApi({
    'GET /api/portal/9/expenses/': () => ({ status: 200, body: { claims: [claim()], options } }),
    'GET /api/portal/9/expenses/4/': () => ({ status: 200, body: detail() }),
    ...extra,
  })
}

function openPortal() {
  render(
    <MemoryRouter initialEntries={['/mein-bereich/auslagen?auslage=4']}>
      <PortalExpenses accessId={9} />
    </MemoryRouter>,
  )
}

describe('Auslage im Mitgliederbereich bearbeiten', () => {
  it('beantwortet die Rückfrage der Kasse', async () => {
    let answered = false
    const frage = {
      kind: 'question',
      label: 'Rückfrage',
      who: 'Kasse',
      text: 'Bitte den Bon nachreichen',
      at: '2099-01-03T09:00:00Z',
    }
    const api = portal(
      () =>
        answered
          ? claim()
          : claim({ status: 'question', status_label: 'Rückfrage', events: [frage] }),
      {
        'POST /api/portal/9/expenses/4/answer/': () => {
          answered = true
          return { status: 200, body: claim() }
        },
      },
    )
    openPortal()
    expect(
      await screen.findByText('Rückfrage der Kasse: Bitte den Bon nachreichen'),
    ).toBeInTheDocument()
    fireEvent.change(screen.getByLabelText('Deine Antwort'), {
      target: { value: 'Bon liegt bei' },
    })
    fireEvent.click(screen.getByRole('button', { name: 'Antwort senden' }))
    expect(await screen.findByText('Antwort gesendet. Die Kasse prüft erneut.')).toBeInTheDocument()
    const call = api.find((c) => c.key === 'POST /api/portal/9/expenses/4/answer/')!
    expect(JSON.parse(String(call.init?.body))).toEqual({ text: 'Bon liegt bei' })
    expect(screen.queryByLabelText('Deine Antwort')).not.toBeInTheDocument()
  })

  it('zeigt den Grund, wenn die Antwort abgewiesen wird', async () => {
    portal(() => claim({ status: 'question', status_label: 'Rückfrage' }), {
      'POST /api/portal/9/expenses/4/answer/': () => ({
        status: 400,
        body: { detail: 'Zu dieser Auslage gibt es keine offene Rückfrage.' },
      }),
    })
    openPortal()
    fireEvent.click(await screen.findByRole('button', { name: 'Antwort senden' }))
    expect(
      await screen.findByText('Zu dieser Auslage gibt es keine offene Rückfrage.'),
    ).toBeInTheDocument()
  })

  it('zieht eine eingereichte Auslage nach Rückfrage zurück', async () => {
    let gone = false
    const api = portal(
      () =>
        gone
          ? claim({ status: 'withdrawn', status_label: 'zurückgezogen' })
          : claim({ can_withdraw: true }),
      {
        'POST /api/portal/9/expenses/4/withdraw/': () => {
          gone = true
          return { status: 200, body: claim({ status: 'withdrawn' }) }
        },
      },
    )
    openPortal()
    fireEvent.click(await screen.findByRole('button', { name: 'Zurückziehen' }))
    expect(await screen.findByText('Auslage zurückgezogen.')).toBeInTheDocument()
    expect(dialog.confirm).toHaveBeenCalledWith(
      expect.objectContaining({ title: 'Auslage zurückziehen?', final: true }),
    )
    expect(api.some((c) => c.key === 'POST /api/portal/9/expenses/4/withdraw/')).toBe(true)
  })

  it('zieht ohne Bestätigung nichts zurück', async () => {
    dialog.confirm.mockResolvedValue(false)
    const api = portal(() => claim({ can_withdraw: true }))
    openPortal()
    fireEvent.click(await screen.findByRole('button', { name: 'Zurückziehen' }))
    await waitFor(() => expect(dialog.confirm).toHaveBeenCalled())
    expect(api.some((c) => c.key.startsWith('POST '))).toBe(false)
  })

  it('löscht einen Entwurf ohne Nummer und kehrt zur Liste zurück', async () => {
    const api = portal(
      () => claim({ status: 'draft', status_label: 'Entwurf', number: '', can_withdraw: true }),
      { 'DELETE /api/portal/9/expenses/4/': () => ({ status: 204 }) },
    )
    openPortal()
    fireEvent.click(await screen.findByRole('button', { name: 'Löschen' }))
    expect(await screen.findByRole('button', { name: 'Auslage melden' })).toBeInTheDocument()
    expect(dialog.confirm).toHaveBeenCalledWith(
      expect.objectContaining({ title: 'Entwurf löschen?' }),
    )
    expect(api.some((c) => c.key === 'DELETE /api/portal/9/expenses/4/')).toBe(true)
  })

  it('verzichtet auf die Erstattung als Spende', async () => {
    let waived = false
    const api = portal(
      () =>
        waived
          ? claim({ status: 'waived', status_label: 'verzichtet (Spende)' })
          : claim({ status: 'approved', status_label: 'freigegeben', can_waive: true }),
      {
        'POST /api/portal/9/expenses/4/waive/': () => {
          waived = true
          return { status: 200, body: claim({ status: 'waived' }) }
        },
      },
    )
    openPortal()
    fireEvent.click(await screen.findByRole('button', { name: 'Als Spende verzichten' }))
    expect(
      await screen.findByText('Danke! Die Zuwendungsbestätigung kommt von der Kasse.'),
    ).toBeInTheDocument()
    expect(dialog.confirm).toHaveBeenCalledWith(
      expect.objectContaining({ title: 'Auf die Erstattung verzichten?' }),
    )
    expect(api.some((c) => c.key === 'POST /api/portal/9/expenses/4/waive/')).toBe(true)
    expect(screen.queryByRole('button', { name: 'Als Spende verzichten' })).not.toBeInTheDocument()
  })
})

describe('Auslagen in der Untereinheit', () => {
  function dept(detail: () => Record<string, unknown>, extra = {}) {
    return fakeApi({
      'GET /api/depts/5/expenses/': () => ({
        status: 200,
        body: {
          claims: [claim({ needs_confirm: true })],
          waiting: 1,
          can_confirm: true,
        },
      }),
      'GET /api/depts/5/expenses/4/': () => ({ status: 200, body: detail() }),
      ...extra,
    })
  }

  function openDept(path = '/untereinheit/auslagen') {
    render(
      <MemoryRouter initialEntries={[path]}>
        <DeptExpensesPage />
      </MemoryRouter>,
    )
  }

  it('zeigt wartende Auslagen und bestätigt sachlich', async () => {
    let confirmed = false
    const api = dept(
      () =>
        confirmed
          ? claim({ status: 'confirmed', status_label: 'bestätigt' })
          : claim({ can_confirm: true, needs_confirm: true }),
      {
        'POST /api/depts/5/expenses/4/confirm/': () => {
          confirmed = true
          return { status: 200, body: claim({ status: 'confirmed' }) }
        },
      },
    )
    openDept()
    expect(await screen.findByText('1 Auslagen warten auf eure Bestätigung.')).toBeInTheDocument()
    expect(screen.getByText('bitte bestätigen')).toBeInTheDocument()
    fireEvent.click(
      screen.getByRole('button', { name: 'A2099-0001 · Anna Muster · Hemden für die Jugend' }),
    )
    fireEvent.click(await screen.findByRole('button', { name: 'Sachlich bestätigen' }))
    expect(
      await screen.findByText('Sachlich bestätigt. Jetzt prüft die Kasse.'),
    ).toBeInTheDocument()
    const call = api.find((c) => c.key === 'POST /api/depts/5/expenses/4/confirm/')!
    expect(JSON.parse(String(call.init?.body))).toEqual({ version: 3 })
    expect(screen.queryByRole('button', { name: 'Sachlich bestätigen' })).not.toBeInTheDocument()
  })

  it('stellt eine Rückfrage nur mit Text', async () => {
    dialog.prompt.mockResolvedValueOnce(null).mockResolvedValueOnce('Wofür genau?')
    const api = dept(() => claim({ can_confirm: true }), {
      'POST /api/depts/5/expenses/4/ask/': () => ({
        status: 200,
        body: claim({ status: 'question' }),
      }),
    })
    openDept('/untereinheit/auslagen?auslage=4')
    const frage = await screen.findByRole('button', { name: 'Rückfrage stellen' })
    fireEvent.click(frage)
    await waitFor(() => expect(dialog.prompt).toHaveBeenCalledTimes(1))
    expect(api.some((c) => c.key.startsWith('POST '))).toBe(false)
    fireEvent.click(frage)
    expect(await screen.findByText('Rückfrage gesendet.')).toBeInTheDocument()
    const call = api.find((c) => c.key === 'POST /api/depts/5/expenses/4/ask/')!
    expect(JSON.parse(String(call.init?.body))).toEqual({ text: 'Wofür genau?', version: 3 })
  })

  it('zeigt die Fehlermeldung, wenn eine andere Untereinheit bestätigen muss', async () => {
    dept(() => claim({ can_confirm: true }), {
      'POST /api/depts/5/expenses/4/confirm/': () => ({
        status: 400,
        body: { detail: 'Diese Auslage bestätigt eine andere Untereinheit.' },
      }),
    })
    openDept('/untereinheit/auslagen?auslage=4')
    fireEvent.click(await screen.findByRole('button', { name: 'Sachlich bestätigen' }))
    expect(
      await screen.findByText('Diese Auslage bestätigt eine andere Untereinheit.'),
    ).toBeInTheDocument()
  })

  it('ohne Bestätigungsrecht nur lesen', async () => {
    dept(() => claim({ can_confirm: false }))
    openDept('/untereinheit/auslagen?auslage=4')
    expect(await screen.findByRole('button', { name: 'Zurück zur Liste' })).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Sachlich bestätigen' })).not.toBeInTheDocument()
  })

  it('ohne Recht oder ohne Modul kein Zugriff und kein Abruf', () => {
    scope.activeDept = { id: 5, expenses_enabled: true, permissions: [] }
    const api = dept(() => claim())
    openDept()
    expect(screen.getByText('Kein Zugriff')).toBeInTheDocument()
    expect(api).toHaveLength(0)
  })

  it('zeigt einen leeren Stand', async () => {
    fakeApi({
      'GET /api/depts/5/expenses/': () => ({
        status: 200,
        body: { claims: [], waiting: 0, can_confirm: false },
      }),
    })
    openDept()
    expect(await screen.findByText('Keine Auslagen')).toBeInTheDocument()
  })
})
