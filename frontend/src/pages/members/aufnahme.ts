// Mitglied aufnehmen ohne Oberfläche: leere Eingaben, Zusammenfassung der Person und was an
// den Server geht (Aufnahme oder Wechselanfrage). AdmitPage ruft diese Funktionen nur auf; so
// lassen sie sich ohne Bildschirm prüfen (test/AufnahmeLogik.test.ts).
import { todayIso } from '../../api/members.ts'
import type { Gender, MemberKind } from '../../api/members.ts'
import { formatDate } from '../../components/forms.ts'

export function emptyAdmission() {
  return {
    kind: 'person' as MemberKind,
    last_name: '',
    name_suffix: '',
    legal_form: '',
    legal_form_other: '',
    register: '',
    vat_id: '',
    website: '',
    size: '',
    first_name: '',
    birth_date: '',
    gender: '' as Gender,
    title: '',
    email: '',
    phone: '',
    street: '',
    postal_code: '',
    city: '',
    country: 'Deutschland',
    club_number: '',
    member_type: '',
    entry_date: todayIso(),
    department_ids: [] as number[],
  }
}

export type Admission = ReturnType<typeof emptyAdmission>

/** Kurzform der Person für den zweiten Schritt: Name, Geburtsdatum bzw. Name und Zusatz */
export function admissionSummary(v: Admission): string {
  return v.kind === 'organization'
    ? [v.last_name, v.name_suffix].filter(Boolean).join(' – ')
    : [`${v.last_name}, ${v.first_name}`, v.birth_date && formatDate(v.birth_date)]
        .filter(Boolean)
        .join(' · ')
}

/** Aufnahme: alle Eingaben, dazu die gefundene Person, mit der verknüpft wird (oder keine) */
export function admitPayload(v: Admission, linked: { id: number } | null): Record<string, unknown> {
  return { ...v, member_type: Number(v.member_type), person: linked?.id ?? null }
}

/** Wechselanfrage an den anderen Verein: nur die Angaben, die der Wechsel braucht */
export function transferPayload(v: Admission, linked: { id: number }) {
  return {
    person: linked.id,
    last_name: v.last_name,
    first_name: v.first_name,
    birth_date: v.birth_date,
    member_type: Number(v.member_type),
    entry_date: v.entry_date,
    club_number: v.club_number,
    department_ids: v.department_ids,
    email: v.email,
    phone: v.phone,
    street: v.street,
    postal_code: v.postal_code,
    city: v.city,
    country: v.country,
  }
}

/** Die verknüpfte Person ist anderswo schon aktives Mitglied: Dann bleibt nur der Wechsel */
export const isActiveConflict = (linked: unknown, memberTypeError?: string | null) =>
  !!linked && !!memberTypeError && memberTypeError.includes('bereits aktives Mitglied')
