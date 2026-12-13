// Spiel anlegen oder ändern: Gegner, Anpfiff, Heim oder auswärts, Art, Spielnummer, Ort,
// Treffpunkt und Hinweis; beim Ändern auch der Stand (verlegt, abgesagt, gespielt).
import { useState, type FormEvent } from 'react'
import type { Match, MatchChoices, MatchInput } from '../../api/teams.ts'
import { Modal } from '../../components/Modal.tsx'
import { errorMessage } from '../../components/forms.ts'
import { Alert, Field, SelectField } from '../../components/ui.tsx'
import { t } from '../../i18n/index.ts'

function localInput(value: string | null | undefined): string {
  return value ? value.slice(0, 16) : ''
}

export function MatchForm({
  match,
  choices,
  fixedStart,
  onClose,
  onSave,
}: {
  match?: Match
  choices: MatchChoices
  /** Anpfiff steht fest (Spiel aus einer Verfügbarkeitsabfrage) */
  fixedStart?: string
  onClose: () => void
  onSave: (data: MatchInput) => Promise<void>
}) {
  const [data, setData] = useState<MatchInput>({
    opponent: match?.opponent ?? '',
    venue: match?.venue ?? 'home',
    kind: match?.kind ?? 'league',
    number: match?.number ?? '',
    status: match?.status ?? 'scheduled',
    starts_at: localInput(fixedStart ?? match?.starts_at),
    location: match?.location ?? '',
    address: match?.address ?? '',
    meeting_at: match?.meeting_at ?? '',
    meeting_point: match?.meeting_point ?? '',
    note: match?.note ?? '',
  })
  const [problem, setProblem] = useState('')
  const [busy, setBusy] = useState(false)
  const set = (key: keyof MatchInput, value: string) => setData((d) => ({ ...d, [key]: value }))

  async function submit(e: FormEvent) {
    e.preventDefault()
    setBusy(true)
    setProblem('')
    try {
      await onSave(match ? { ...data, version: match.version } : data)
    } catch (err) {
      setProblem(errorMessage(err))
    } finally {
      setBusy(false)
    }
  }

  return (
    <Modal title={match ? match.title : t('Neues Spiel')} onClose={onClose}>
      <form onSubmit={submit} className="stack-sm">
        <Field
          label={t('Gegner')}
          value={data.opponent}
          onChange={(e) => set('opponent', e.target.value)}
          maxLength={100}
          required
        />
        <div className="grid-2">
          <Field
            label={t('Anpfiff')}
            type="datetime-local"
            value={data.starts_at}
            onChange={(e) => set('starts_at', e.target.value)}
            disabled={fixedStart !== undefined}
            required
          />
          <SelectField
            label={t('Heim oder auswärts')}
            value={data.venue}
            onChange={(e) => set('venue', e.target.value)}
          >
            {choices.venues.map((c) => (
              <option key={c.value} value={c.value}>
                {c.label}
              </option>
            ))}
          </SelectField>
        </div>
        <div className="grid-2">
          <SelectField
            label={t('Art')}
            value={data.kind}
            onChange={(e) => set('kind', e.target.value)}
          >
            {choices.kinds.map((c) => (
              <option key={c.value} value={c.value}>
                {c.label}
              </option>
            ))}
          </SelectField>
          <Field
            label={t('Spielnummer')}
            value={data.number}
            onChange={(e) => set('number', e.target.value)}
            maxLength={30}
          />
        </div>
        <div className="grid-2">
          <Field
            label={t('Spielort')}
            value={data.location}
            onChange={(e) => set('location', e.target.value)}
            maxLength={200}
            placeholder={t('z. B. Sporthalle Musterstadt')}
          />
          <Field
            label={t('Anschrift')}
            value={data.address}
            onChange={(e) => set('address', e.target.value)}
            maxLength={300}
          />
        </div>
        <div className="grid-2">
          <Field
            label={t('Treffpunkt um')}
            type="time"
            value={data.meeting_at}
            onChange={(e) => set('meeting_at', e.target.value)}
          />
          <Field
            label={t('Treffpunkt')}
            value={data.meeting_point}
            onChange={(e) => set('meeting_point', e.target.value)}
            maxLength={200}
            placeholder={t('z. B. Parkplatz am Vereinsheim')}
          />
        </div>
        {match && (
          <SelectField
            label={t('Stand')}
            value={data.status}
            onChange={(e) => set('status', e.target.value)}
          >
            {choices.statuses.map((c) => (
              <option key={c.value} value={c.value}>
                {c.label}
              </option>
            ))}
          </SelectField>
        )}
        <Field
          label={t('Hinweis')}
          value={data.note}
          onChange={(e) => set('note', e.target.value)}
          maxLength={500}
        />
        {problem && <Alert kind="error">{problem}</Alert>}
        <div className="button-row">
          <button type="submit" className="button button-primary" disabled={busy}>
            {match ? t('Speichern') : t('Anlegen')}
          </button>
          <button type="button" className="button button-ghost" onClick={onClose}>
            {t('Abbrechen')}
          </button>
        </div>
      </form>
    </Modal>
  )
}
