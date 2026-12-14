// Gemeinsames für Spiele: Aufrufe an den Server (Verwaltung oder Mitgliederbereich), Ampel der
// Zusagen und Beschriftungen aus den Auswahllisten des Servers.
import type {
  Choice,
  FeedResult,
  Match,
  MatchInput,
  MatchList,
  ReplyInput,
  ResultInput,
  SquadInput,
  TeamStats,
} from '../../api/teams.ts'
import { t } from '../../i18n/index.ts'

export interface MatchActions {
  list: (past: boolean) => Promise<MatchList>
  create: (data: MatchInput) => Promise<Match>
  importText: (text: string) => Promise<{ created: number }>
  get: (id: number) => Promise<Match>
  update: (id: number, data: MatchInput) => Promise<Match>
  remove: (id: number) => Promise<unknown>
  reply: (id: number, data: ReplyInput) => Promise<Match>
  squad: (id: number, rows: SquadInput) => Promise<Match>
  publish: (id: number) => Promise<Match>
  /** Kalenderlink des Verbands jetzt abrufen */
  syncFeed: () => Promise<FeedResult>
  /** Ergebnis eintragen oder (clear) entfernen */
  result: (id: number, data: ResultInput) => Promise<Match>
  /** Saisonstatistik der Mannschaft */
  stats: () => Promise<TeamStats>
  /** Mitgliederbereich: Spieler des Spiels wählen (null nimmt die Stimme zurück) */
  vote?: (id: number, player: number | null) => Promise<Match>
}

export function lightLabel(light: Match['summary']['light']): string {
  if (light === 'green') return t('reicht')
  if (light === 'yellow') return t('knapp')
  if (light === 'red') return t('zu wenige')
  return ''
}

export function lightClass(light: Match['summary']['light']): string {
  if (light === 'green') return 'badge badge-ok'
  if (light === 'yellow') return 'badge badge-warn'
  if (light === 'red') return 'badge badge-error'
  return 'badge'
}

export function choiceLabel(choices: Choice[], value: string): string {
  return choices.find((c) => c.value === value)?.label ?? value
}
