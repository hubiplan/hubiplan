// „Zu erledigen“ im Kopf und als Kachel teilen sich eine Anfrage (Leistung 14.12.2026)
import { describe, expect, it } from 'vitest'
import { api } from '../api/client.ts'
import { orgApi } from '../api/orgs.ts'
import { fakeApi } from './fakeApi.ts'

const URL = 'GET /api/orgs/7/open-tasks/'

function zaehle(calls: { key: string }[]) {
  return calls.filter((c) => c.key === URL).length
}

describe('Zu erledigen teilen', () => {
  it('fragt bei gleichzeitigen Aufrufen nur einmal an', async () => {
    const calls = fakeApi({ [URL]: () => ({ status: 200, body: { items: [] } }) })
    const [a, b] = await Promise.all([orgApi.openTasks(7), orgApi.openTasks(7)])
    expect(a).toEqual({ items: [] })
    expect(b).toEqual({ items: [] })
    await orgApi.openTasks(7)
    expect(zaehle(calls)).toBe(1)
  })

  it('fragt nach einer ändernden Anfrage neu an', async () => {
    const calls = fakeApi({
      [URL]: () => ({ status: 200, body: { items: [] } }),
      'POST /api/orgs/7/todos/1/done/': () => ({ status: 200, body: {} }),
    })
    await orgApi.openTasks(7)
    await api.post('/api/orgs/7/todos/1/done/', {})
    await orgApi.openTasks(7)
    expect(zaehle(calls)).toBe(2)
  })

  it('hebt Fehler nicht auf', async () => {
    let n = 0
    const calls = fakeApi({
      [URL]: () => (n++ === 0 ? { status: 500, body: {} } : { status: 200, body: { items: [] } }),
    })
    await expect(orgApi.openTasks(7)).rejects.toThrow()
    await expect(orgApi.openTasks(7)).resolves.toEqual({ items: [] })
    expect(zaehle(calls)).toBe(2)
  })
})
