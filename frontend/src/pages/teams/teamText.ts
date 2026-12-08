// Texte rund um Mannschaften, gemeinsam für Verwaltung und Mitgliederbereich.
import type { TeamTraining } from '../../api/teams.ts'
import { t } from '../../i18n/index.ts'

export function weekdayName(day: number): string {
  return [
    t('Montag'),
    t('Dienstag'),
    t('Mittwoch'),
    t('Donnerstag'),
    t('Freitag'),
    t('Samstag'),
    t('Sonntag'),
  ][day]
}

/** „Dienstag 17:00–18:30 Uhr, Sporthalle“ */
export function trainingText(g: TeamTraining): string {
  const time = t('{day} {from}–{to} Uhr', {
    day: weekdayName(g.weekday),
    from: g.starts_at,
    to: g.ends_at,
  })
  return g.location ? `${time}, ${g.location}` : time
}
