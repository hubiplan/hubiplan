// Mitglied aufnehmen ohne Oberfläche (pages/members/aufnahme.ts)
import { describe, expect, it } from 'vitest'
import { formatDate } from '../components/forms.ts'
import {
  admissionSummary,
  admitPayload,
  emptyAdmission,
  isActiveConflict,
  transferPayload,
} from '../pages/members/aufnahme.ts'

const erika = () => ({
  ...emptyAdmission(),
  last_name: 'Muster',
  first_name: 'Erika',
  birth_date: '1980-05-17',
  member_type: '3',
  email: 'erika@example.org',
  department_ids: [9],
})

describe('Aufnahme', () => {
  it('beginnt als Person mit Eintritt heute', () => {
    const v = emptyAdmission()
    expect(v.kind).toBe('person')
    expect(v.country).toBe('Deutschland')
    expect(v.entry_date).toMatch(/^\d{4}-\d{2}-\d{2}$/)
  })

  it('fasst Person und Organisation zusammen', () => {
    expect(admissionSummary(erika())).toBe(`Muster, Erika · ${formatDate('1980-05-17')}`)
    expect(admissionSummary({ ...erika(), birth_date: '' })).toBe('Muster, Erika')
    expect(
      admissionSummary({ ...emptyAdmission(), kind: 'organization', last_name: 'Musterbau GmbH' }),
    ).toBe('Musterbau GmbH')
    expect(
      admissionSummary({
        ...emptyAdmission(),
        kind: 'organization',
        last_name: 'Musterbau',
        name_suffix: 'Werk Nord',
      }),
    ).toBe('Musterbau – Werk Nord')
  })

  it('schickt Mitgliedsart als Zahl und die verknüpfte Person mit', () => {
    expect(admitPayload(erika(), null)).toMatchObject({ member_type: 3, person: null })
    expect(admitPayload(erika(), { id: 42 })).toMatchObject({ person: 42, last_name: 'Muster' })
  })

  it('Wechselanfrage nur mit den Angaben für den Wechsel', () => {
    const p = transferPayload(erika(), { id: 42 })
    expect(p).toMatchObject({ person: 42, member_type: 3, department_ids: [9] })
    expect(p).not.toHaveProperty('kind')
    expect(p).not.toHaveProperty('gender')
  })

  it('Konflikt nur mit verknüpfter Person, die anderswo aktiv ist', () => {
    const fehler = 'Die Person ist bereits aktives Mitglied in einem anderen Verein.'
    expect(isActiveConflict({ id: 1 }, fehler)).toBe(true)
    expect(isActiveConflict(null, fehler)).toBe(false)
    expect(isActiveConflict({ id: 1 }, 'Pflichtfeld')).toBe(false)
    expect(isActiveConflict({ id: 1 }, undefined)).toBe(false)
  })
})
