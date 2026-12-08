// Mannschaft anlegen oder ändern: Bezeichnung, Sportart, Altersklasse, Liga, Saison, Jahrgänge,
// Abteilung und Trainingsgruppen.
import { useState, type FormEvent } from 'react'
import { ApiError } from '../../api/client.ts'
import { teamsApi } from '../../api/teams.ts'
import type { Team, TeamInput, TeamOverview } from '../../api/teams.ts'
import { Modal } from '../../components/Modal.tsx'
import { errorMessage, formatDate } from '../../components/forms.ts'
import { Alert, Checkbox, Field, SelectField } from '../../components/ui.tsx'
import { t } from '../../i18n/index.ts'
import { trainingText } from './teamText.ts'

/** Vorschlag für eine neue Saison: 1. Juli bis 30. Juni, ab Juli die kommende */
function defaultSeason(): { start: string; end: string } {
  const now = new Date()
  const year = now.getMonth() >= 6 ? now.getFullYear() : now.getFullYear() - 1
  return { start: `${year}-07-01`, end: `${year + 1}-06-30` }
}

const year = (value: string) => (value.trim() ? Number(value) : null)

export function TeamForm({
  orgId,
  team,
  data,
  onClose,
  onSaved,
}: {
  orgId: number
  team: Team | null
  data: TeamOverview
  onClose: () => void
  onSaved: (team: Team) => void
}) {
  const season = data.season ?? defaultSeason()
  const [name, setName] = useState(team?.name ?? '')
  const [shortName, setShortName] = useState(team?.short_name ?? '')
  const [sport, setSport] = useState(team?.sport ?? '')
  const [ageGroup, setAgeGroup] = useState(team?.age_group ?? '')
  const [gender, setGender] = useState<string>(team?.gender ?? '')
  const [league, setLeague] = useState(team?.league ?? '')
  const [department, setDepartment] = useState(team?.department ? String(team.department) : '')
  const [start, setStart] = useState(team?.season_start ?? season.start)
  const [end, setEnd] = useState(team?.season_end ?? season.end)
  const [fromYear, setFromYear] = useState(
    team?.birth_year_from ? String(team.birth_year_from) : '',
  )
  const [toYear, setToYear] = useState(team?.birth_year_to ? String(team.birth_year_to) : '')
  const [groups, setGroups] = useState<number[]>(team?.training_groups ?? [])
  const [fields, setFields] = useState<Record<string, string>>({})
  const [problem, setProblem] = useState('')
  const [busy, setBusy] = useState(false)
  // Trainingsgruppen, deren Saison noch nicht vorbei ist, und die schon gewählten
  const offered = data.training_groups.filter((g) => g.season_end >= start || groups.includes(g.id))

  async function submit(e: FormEvent) {
    e.preventDefault()
    setBusy(true)
    setProblem('')
    setFields({})
    const input: TeamInput = {
      name: name.trim(),
      short_name: shortName.trim(),
      sport: sport.trim(),
      age_group: ageGroup.trim(),
      gender,
      league: league.trim(),
      department: department ? Number(department) : null,
      season_start: start,
      season_end: end,
      birth_year_from: year(fromYear),
      birth_year_to: year(toYear),
      training_groups: groups,
    }
    try {
      const saved = team
        ? await teamsApi.update(orgId, team.id, { ...input, version: team.version })
        : await teamsApi.create(orgId, input)
      onSaved(saved)
    } catch (err) {
      if (err instanceof ApiError) setFields(err.fieldErrors)
      setProblem(errorMessage(err))
    } finally {
      setBusy(false)
    }
  }

  return (
    <Modal title={team ? t('Mannschaft bearbeiten') : t('Neue Mannschaft')} onClose={onClose}>
      <form onSubmit={submit} className="stack-sm">
        <div className="grid-2">
          <Field
            label={t('Bezeichnung')}
            value={name}
            onChange={(e) => setName(e.target.value)}
            error={fields.name}
            placeholder={t('z. B. 1. Herren, D-Jugend')}
            maxLength={100}
            required
          />
          <Field
            label={t('Kurzname')}
            value={shortName}
            onChange={(e) => setShortName(e.target.value)}
            error={fields.short_name}
            placeholder={t('z. B. H1, mD2')}
            maxLength={20}
          />
        </div>
        <div className="grid-2">
          <Field
            label={t('Sportart')}
            value={sport}
            onChange={(e) => setSport(e.target.value)}
            error={fields.sport}
            placeholder={t('z. B. Fußball, Handball, Volleyball')}
            maxLength={60}
          />
          <Field
            label={t('Liga oder Spielklasse')}
            value={league}
            onChange={(e) => setLeague(e.target.value)}
            error={fields.league}
            placeholder={t('z. B. Kreisliga A')}
            maxLength={100}
          />
        </div>
        <div className="grid-2">
          <Field
            label={t('Altersklasse')}
            value={ageGroup}
            onChange={(e) => setAgeGroup(e.target.value)}
            error={fields.age_group}
            placeholder={t('z. B. Herren, D-Jugend, U15')}
            maxLength={40}
          />
          <SelectField
            label={t('Geschlecht')}
            value={gender}
            onChange={(e) => setGender(e.target.value)}
            error={fields.gender}
          >
            {data.genders.map((g) => (
              <option key={g.value} value={g.value}>
                {g.label}
              </option>
            ))}
          </SelectField>
        </div>
        <div className="grid-2">
          <Field
            label={t('Saisonbeginn')}
            type="date"
            value={start}
            onChange={(e) => setStart(e.target.value)}
            error={fields.season_start}
            required
          />
          <Field
            label={t('Saisonende')}
            type="date"
            value={end}
            onChange={(e) => setEnd(e.target.value)}
            error={fields.season_end}
            required
          />
        </div>
        <div className="grid-2">
          <Field
            label={t('Jahrgang von')}
            value={fromYear}
            onChange={(e) => setFromYear(e.target.value)}
            error={fields.birth_year_from}
            inputMode="numeric"
            maxLength={4}
            hint={t(
              'Für Jugendmannschaften; danach richtet sich das Aufrücken zur nächsten Saison.',
            )}
          />
          <Field
            label={t('Jahrgang bis')}
            value={toYear}
            onChange={(e) => setToYear(e.target.value)}
            error={fields.birth_year_to}
            inputMode="numeric"
            maxLength={4}
          />
        </div>
        {data.departments.length > 0 && (
          <SelectField
            label={t('Abteilung')}
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
            error={fields.department}
          >
            <option value="">{t('keine')}</option>
            {data.departments.map((d) => (
              <option key={d.id} value={d.id}>
                {d.name}
              </option>
            ))}
          </SelectField>
        )}
        {data.training_on && (
          <fieldset className="stack-sm">
            <legend>{t('Trainingsgruppen')}</legend>
            {offered.length === 0 ? (
              <p className="muted small">
                {t('Trainingsgruppen legst du unter Training › Gruppen an.')}
              </p>
            ) : (
              offered.map((g) => (
                <Checkbox
                  key={g.id}
                  label={`${g.name}: ${trainingText(g)}`}
                  hint={t('Saison bis {date}', { date: formatDate(g.season_end) })}
                  checked={groups.includes(g.id)}
                  onChange={(on) =>
                    setGroups((old) => (on ? [...old, g.id] : old.filter((id) => id !== g.id)))
                  }
                />
              ))
            )}
            {fields.training_groups && <p className="field-error">{fields.training_groups}</p>}
          </fieldset>
        )}
        {problem && <Alert kind="error">{problem}</Alert>}
        <div className="button-row">
          <button type="submit" className="button button-primary" disabled={busy}>
            {t('Speichern')}
          </button>
          <button type="button" className="button button-ghost" onClick={onClose}>
            {t('Abbrechen')}
          </button>
        </div>
      </form>
    </Modal>
  )
}
