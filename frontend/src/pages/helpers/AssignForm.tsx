import { useCallback, useState } from 'react'
import type { FormEvent } from 'react'
import { ApiError } from '../../api/client.ts'
import { helperApi } from '../../api/helpers.ts'
import type { PickedMember } from '../../api/members.ts'
import { MemberPicker } from '../../components/MemberPicker.tsx'
import { confirmDialog } from '../../components/dialog.ts'
import { errorMessage } from '../../components/forms.ts'
import { useOptionalOrg } from '../../org/OrgContext.tsx'
import { t } from '../../i18n/index.ts'
import './helpers.css'

export function AssignForm({
  base,
  orgId,
  label,
  assign,
  membersOnly = false,
  onDone,
}: {
  base: string
  orgId: number
  label: string
  assign: (data: object) => Promise<unknown>
  membersOnly?: boolean
  onDone: (changed: boolean) => Promise<void>
}) {
  const org = useOptionalOrg()
  const staffOn = !!(org?.active?.modules ?? org?.activeDept?.modules)?.includes('staff')
  const [who, setWho] = useState<'member' | 'staff' | 'external'>('member')
  const external = who === 'external'
  const [member, setMember] = useState<PickedMember | null>(null)
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const searchMembers = useCallback((term: string) => helperApi.members(base, term), [base])
  const searchStaff = useCallback(
    async (term: string): Promise<PickedMember[]> =>
      (await helperApi.staff(base, term)).map((s) => ({
        id: s.employment,
        first_name: '',
        last_name: s.name,
      })),
    [base],
  )
  const choose = (next: typeof who) => {
    setWho(next)
    setMember(null)
  }
  const submit = async (e: FormEvent) => {
    e.preventDefault()
    const data = external
      ? { name, phone }
      : who === 'staff'
        ? { employment: member?.id }
        : { membership: member?.id }
    setBusy(true)
    setError('')
    try {
      try {
        await assign(data)
      } catch (err) {
        const body = err instanceof ApiError ? (err.body as { warnings?: string[] }) : null
        if (!body?.warnings?.length) throw err
        const yes = await confirmDialog({
          title: t('Trotzdem einteilen?'),
          message: errorMessage(err),
          confirmLabel: t('Trotzdem einteilen'),
          danger: false,
        })
        if (!yes) return
        await assign({ ...data, force: true })
      }
      await onDone(true)
    } catch (err) {
      setError(errorMessage(err))
    } finally {
      setBusy(false)
    }
  }
  return (
    <form
      className="assign-form stack"
      aria-label={t('Einteilen: {shift}', { shift: label })}
      onSubmit={submit}
    >
      {!membersOnly && (
        <div className="segmented" role="group" aria-label={t('Wer?')}>
          <button
            type="button"
            className={`button button-ghost${who === 'member' ? ' is-active' : ''}`}
            aria-pressed={who === 'member'}
            onClick={() => choose('member')}
          >
            {t('Mitglied')}
          </button>
          {staffOn && (
            <button
              type="button"
              className={`button button-ghost${who === 'staff' ? ' is-active' : ''}`}
              aria-pressed={who === 'staff'}
              onClick={() => choose('staff')}
            >
              {t('Mitarbeitende')}
            </button>
          )}
          <button
            type="button"
            className={`button button-ghost${external ? ' is-active' : ''}`}
            aria-pressed={external}
            onClick={() => choose('external')}
          >
            {t('Externe Person')}
          </button>
        </div>
      )}
      {external ? (
        <>
          <label className="field">
            <span>{t('Name')}</span>
            <input
              value={name}
              maxLength={200}
              required
              onChange={(e) => setName(e.target.value)}
            />
          </label>
          <label className="field">
            <span>{t('Telefon')}</span>
            <input
              type="tel"
              value={phone}
              maxLength={50}
              onChange={(e) => setPhone(e.target.value)}
            />
          </label>
        </>
      ) : (
        <MemberPicker
          key={who}
          orgId={orgId}
          value={member}
          onChange={setMember}
          label={who === 'staff' ? t('Mitarbeitende') : t('Mitglied')}
          search={who === 'staff' ? searchStaff : searchMembers}
        />
      )}
      {error && <p role="alert">{error}</p>}
      <div className="button-row">
        <button type="button" className="button button-ghost" onClick={() => onDone(false)}>
          {t('Abbrechen')}
        </button>
        <button
          className="button button-primary"
          disabled={busy || (external ? !name.trim() : !member)}
        >
          {t('Einteilen')}
        </button>
      </div>
    </form>
  )
}
