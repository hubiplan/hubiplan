// Saisonwechsel: aus den gewählten Mannschaften die der nächsten Saison anlegen. Trainer und
// Betreuer kommen mit; Spieler wahlweise wie bisher, nach Jahrgängen oder gar nicht.
import { useState, type FormEvent } from 'react'
import { teamsApi } from '../../api/teams.ts'
import type { NextSeasonPlayers, Team } from '../../api/teams.ts'
import { Modal } from '../../components/Modal.tsx'
import { errorMessage } from '../../components/forms.ts'
import { Alert, Checkbox, Field, SelectField } from '../../components/ui.tsx'
import { t } from '../../i18n/index.ts'

function nextYear(day: string): string {
  const [y, rest] = [Number(day.slice(0, 4)), day.slice(4)]
  return rest === '-02-29' ? `${y + 1}-02-28` : `${y + 1}${rest}`
}

export function NextSeasonDialog({
  orgId,
  teams,
  onClose,
  onDone,
}: {
  orgId: number
  teams: Team[]
  onClose: () => void
  /** Beginn der neuen Saison */
  onDone: (start: string) => void
}) {
  const [chosen, setChosen] = useState<number[]>(teams.map((team) => team.id))
  const [players, setPlayers] = useState<NextSeasonPlayers>(
    teams.some((team) => team.birth_year_from || team.birth_year_to) ? 'birth_year' : 'keep',
  )
  const first = teams[0]
  const [start, setStart] = useState(first ? nextYear(first.season_start) : '')
  const [end, setEnd] = useState(first ? nextYear(first.season_end) : '')
  const [problem, setProblem] = useState('')
  const [busy, setBusy] = useState(false)

  async function submit(e: FormEvent) {
    e.preventDefault()
    setBusy(true)
    setProblem('')
    try {
      await teamsApi.nextSeason(orgId, {
        teams: chosen,
        players,
        season_start: start,
        season_end: end,
      })
      onDone(start)
    } catch (err) {
      setProblem(errorMessage(err))
    } finally {
      setBusy(false)
    }
  }

  return (
    <Modal title={t('Nächste Saison vorbereiten')} onClose={onClose}>
      <form onSubmit={submit} className="stack-sm">
        <p className="muted small">
          {t(
            'Für jede gewählte Mannschaft entsteht eine neue für die nächste Saison, mit Trainern, Betreuern und Trainingsgruppen. Die Mannschaften dieser Saison bleiben unverändert.',
          )}
        </p>
        <fieldset className="stack-sm">
          <legend>{t('Mannschaften')}</legend>
          {teams.map((team) => (
            <Checkbox
              key={team.id}
              label={team.name}
              checked={chosen.includes(team.id)}
              onChange={(on) =>
                setChosen((old) => (on ? [...old, team.id] : old.filter((id) => id !== team.id)))
              }
            />
          ))}
        </fieldset>
        <SelectField
          label={t('Spieler')}
          value={players}
          onChange={(e) => setPlayers(e.target.value as NextSeasonPlayers)}
          hint={
            players === 'birth_year'
              ? t(
                  'Die Jahrgänge jeder Mannschaft rücken um ein Jahr weiter. Spieler kommen in die Mannschaft, zu deren Jahrgängen sie dann passen; Mannschaften ohne Jahrgänge behalten ihren Kader.',
                )
              : undefined
          }
        >
          <option value="keep">{t('Kader übernehmen')}</option>
          <option value="birth_year">{t('nach Jahrgängen aufrücken')}</option>
          <option value="none">{t('ohne Spieler beginnen')}</option>
        </SelectField>
        <div className="grid-2">
          <Field
            label={t('Saisonbeginn')}
            type="date"
            value={start}
            onChange={(e) => setStart(e.target.value)}
            required
          />
          <Field
            label={t('Saisonende')}
            type="date"
            value={end}
            onChange={(e) => setEnd(e.target.value)}
            required
          />
        </div>
        {problem && <Alert kind="error">{problem}</Alert>}
        <div className="button-row">
          <button
            type="submit"
            className="button button-primary"
            disabled={busy || chosen.length === 0}
          >
            {t('Anlegen')}
          </button>
          <button type="button" className="button button-ghost" onClick={onClose}>
            {t('Abbrechen')}
          </button>
        </div>
      </form>
    </Modal>
  )
}
