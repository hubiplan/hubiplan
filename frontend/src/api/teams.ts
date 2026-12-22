// Mannschaften (Modul „Mannschaften“, docs/mannschaften.md): Mannschaften je Saison mit Kader,
// Trainingszeiten und Saisonwechsel in der Verwaltung; „Meine Mannschaften“ im Mitgliederbereich.
import { api } from './client.ts'

export type TeamRole = 'player' | 'coach' | 'assistant' | 'manager'

export interface TeamTraining {
  id: number
  name: string
  /** 0 = Montag … 6 = Sonntag */
  weekday: number
  starts_at: string
  ends_at: string
  location: string
}

export interface TeamMemberRow {
  id: number
  /** 0 oder leer bei Mitarbeitenden */
  membership: number | null
  employment?: number | null
  name: string
  role: TeamRole
  role_label: string
  number: string
  position: string
  /** nur für Verwaltung und Trainer */
  birth_year?: number | null
  /** Mitgliederbereich: der eigene Kaderplatz */
  me?: boolean
}

export interface Team {
  id: number
  name: string
  short_name: string
  sport: string
  age_group: string
  gender: '' | 'male' | 'female' | 'mixed'
  gender_label: string
  league: string
  department: number | null
  season_start: string
  season_end: string
  birth_year_from: number | null
  birth_year_to: number | null
  previous: number | null
  players_count: number
  coaches: string[]
  training_groups: number[]
  /** Spiele für alle Mitglieder sichtbar (sonst nur Kader) */
  matches_public: boolean
  /** Abfrage an den Kader so viele Tage vor dem Spiel */
  ask_days: number
  min_players: number | null
  match_minutes: number
  /** Qualifikation, die als Spielberechtigung gilt */
  pass_kind: number | null
  /** Kalenderlink des Verbands: nur ob einer hinterlegt ist, nie der Link selbst */
  feed: TeamFeed
  /** Ergebnisart: nach Sportart, Tore oder Punkte, Sätze, nur Endstand */
  score_mode: ScoreMode
  /** was „nach Sportart“ ergibt */
  score_mode_effective: Exclude<ScoreMode, 'auto'>
  /** Auf der Webseite zeigen (Abschnitte „Mannschaft“ und „Spiele am Wochenende“) */
  website: boolean
  /** Nach jedem Spiel den Spieler des Spiels wählen */
  player_vote: boolean
  /** Verwaltung: Halle oder Platz der Heimspiele (jedes Heimspiel bucht sie) */
  home_venue?: number | null
  version: number
  members?: TeamMemberRow[]
  trainings?: TeamTraining[]
}

export type ScoreMode = 'auto' | 'goals' | 'sets' | 'plain'

export interface MatchResult {
  own: number
  opponent: number
  /** Sätze: je Satz eigene und gegnerische Punkte */
  sets: [number, number][]
  note: string
  /** Heim zuerst, etwa „3:1 (25:20, 22:25, 25:18, 25:23)“ */
  text: string
  outcome: 'win' | 'draw' | 'loss' | null
}

export interface MatchScorer {
  membership: number
  name: string
  goals: number
}

export interface ResultInput {
  own?: number | null
  opponent?: number | null
  sets?: [number, number][]
  note?: string
  scorers?: { membership: number; goals: number }[]
  clear?: boolean
}

export interface TeamStats {
  mode: Exclude<ScoreMode, 'auto'>
  table: {
    played: number
    won: number
    drawn: number
    lost: number
    for: number
    against: number
  }
  players: {
    membership: number
    name: string
    appearances: number
    goals: number
    /** wie oft Spieler des Spiels (beendete Abstimmungen) */
    player_of_match: number
  }[]
  /** die Mannschaft wählt den Spieler des Spiels */
  player_vote: boolean
}

/** Spieler des Spiels: Stand der Abstimmung (null ohne Abstimmung) */
export interface MatchVote {
  open: boolean
  until: string
  closed: boolean
  /** abgegebene Stimmen */
  votes: number
  /** darf diese Person gerade abstimmen */
  can_vote: boolean
  my_choice: number | null
  /** wählbar (ohne die Person selbst) */
  candidates: { membership: number; name: string }[]
  /** nach dem Ende: die meisten Stimmen (bei Gleichstand mehrere) */
  winners: { membership: number; name: string; votes: number }[]
}

export interface TeamFeed {
  set: boolean
  portal: string
  synced_at: string | null
  error: string
}

export interface FeedResult {
  created: number
  changed: number
  gone: number
}

export interface MatchChange {
  kind: 'new' | 'time' | 'place' | 'cancel' | 'restore' | 'gone'
  label: string
  before: string
  after: string
  at: string
}

export interface Choice {
  value: string
  label: string
}

export interface TeamOverview {
  teams: Team[]
  seasons: { start: string; end: string }[]
  season: { start: string; end: string } | null
  departments: { id: number; name: string }[]
  training_groups: (TeamTraining & { season_end: string })[]
  genders: Choice[]
  roles: Choice[]
  pass_kinds: { id: number; name: string }[]
  feed_portals: Choice[]
  score_modes: Choice[]
  /** Anlagen mit Buchungskalender als Heimspielstätte (nur mit Modul Belegung) */
  venues: { id: number; name: string }[]
  can_edit: boolean
  training_on: boolean
  bookings_on: boolean
}

export interface TeamInput {
  name?: string
  short_name?: string
  sport?: string
  age_group?: string
  gender?: string
  league?: string
  department?: number | null
  season_start?: string
  season_end?: string
  birth_year_from?: number | null
  birth_year_to?: number | null
  training_groups?: number[]
  matches_public?: boolean
  ask_days?: number | null
  min_players?: number | null
  match_minutes?: number | null
  pass_kind?: number | null
  score_mode?: ScoreMode
  website?: boolean
  player_vote?: boolean
  home_venue?: number | null
  /** neuer Kalenderlink; leer entfernt ihn */
  feed_url?: string
  feed_portal?: string
  version?: number
}

export interface MemberInput {
  membership?: number
  /** Mitarbeitende ohne Mitgliedschaft, nur als Trainer oder Betreuer */
  employment?: number
  role?: TeamRole
  number?: string
  position?: string
}

export interface StaffCandidate {
  employment: number
  name: string
  activity: string
  in_team: boolean
}

export interface Candidate {
  membership: number
  name: string
  birth_year: number | null
  in_team: boolean
}

export type MatchAnswer = 'yes' | 'no' | 'maybe'
export type MatchStatus = 'scheduled' | 'postponed' | 'cancelled' | 'played'

export interface MatchSummary {
  yes: number
  maybe: number
  no: number
  open: number
  players: number
  min_players: number | null
  /** Ampel gegen die Mindestzahl: green, yellow, red oder leer ohne Mindestzahl */
  light: '' | 'green' | 'yellow' | 'red'
}

export interface MatchReplyRow {
  membership: number
  name: string
  role: TeamRole
  answer: '' | MatchAnswer
  /** nur Verwaltung und Trainer */
  note?: string
  by?: 'self' | 'guardian' | 'staff'
}

export interface MatchSquadRow {
  membership: number
  name: string
  status: 'nominated' | 'reserve'
  starting: boolean
  number: string
  position: string
}

export interface Match {
  id: number
  team: { id: number; name: string }
  title: string
  opponent: string
  venue: 'home' | 'away' | 'neutral'
  kind: 'league' | 'cup' | 'friendly' | 'tournament'
  number: string
  status: MatchStatus
  starts_at: string
  ends_at: string
  location: string
  address: string
  /** „HH:MM“ am Spieltag */
  meeting_at: string | null
  meeting_point: string
  note: string
  event: number
  version: number
  summary: MatchSummary
  asked_at: string | null
  squad_sent_at: string | null
  /** Zu- und Absagen noch möglich */
  open: boolean
  replies: MatchReplyRow[]
  squad: MatchSquadRow[]
  /** Mitgliederbereich: eigene Antwort (auch für das Kind) */
  my_reply?: { answer: MatchAnswer; note: string; by: string } | null
  /** Verwaltung und Trainer: Kaderpersonen ohne gültige Spielberechtigung */
  pass_missing?: number[]
  /** Mitgliederbereich: Trainer der Mannschaft */
  can_manage?: boolean
  /** aus dem Kalender des Verbands (Anpfiff, Ort und Absage kommen von dort) */
  from_feed: boolean
  /** Verwaltung und Trainer: was der Abruf geändert hat */
  changes?: MatchChange[]
  /** Ergebnis, sobald eingetragen */
  result: MatchResult | null
  scorers: MatchScorer[]
  /** Ergebnisart der Mannschaft (nach Sportart aufgelöst) */
  score_mode: Exclude<ScoreMode, 'auto'>
  /** Spieler des Spiels (null, wenn die Mannschaft nicht abstimmt) */
  vote: MatchVote | null
  /** Verwaltung: Buchung der Heimspielstätte (nur Heimspiele mit Heimspielstätte) */
  booking?: MatchBooking | null
}

export interface MatchBooking {
  id: number
  /** Bezeichnung der Halle oder des Platzes */
  item: string
  /** gebucht, noch zu klären (belegt oder Freigabe offen), storniert */
  state: 'booked' | 'pending' | 'cancelled'
}

export interface MatchChoices {
  venues: Choice[]
  kinds: Choice[]
  statuses: Choice[]
  answers: Choice[]
  squad_statuses: Choice[]
}

export interface MatchList extends MatchChoices {
  matches: Match[]
}

export interface MatchInput {
  opponent?: string
  venue?: string
  kind?: string
  number?: string
  status?: string
  starts_at?: string
  location?: string
  address?: string
  meeting_at?: string
  meeting_point?: string
  note?: string
  version?: number
}

export interface ReplyInput {
  answer: '' | MatchAnswer
  note?: string
  membership?: number
}

export type SquadInput = Omit<MatchSquadRow, 'name'>[]

export type NextSeasonPlayers = 'keep' | 'birth_year' | 'none'

// --- Verfügbarkeitsabfragen ---

export interface PollOption {
  id: number
  starts_at: string
  label: string
  yes: number
  maybe: number
  no: number
}

export interface PollMemberRow {
  membership: number
  name: string
  role: TeamRole
  /** je Termin (Schlüssel = Termin) die Antwort und wer sie gab */
  answers: Record<string, { answer: MatchAnswer; by: 'self' | 'guardian' | 'staff' }>
}

export interface Poll {
  id: number
  team: { id: number; name: string }
  title: string
  note: string
  deadline: string | null
  closed: boolean
  /** Antworten noch möglich */
  open: boolean
  /** Spiel, das aus einem Termin entstand */
  match: number | null
  sent_at: string | null
  reminded_at: string | null
  version: number
  created_at: string
  players: number
  /** Spieler ohne jede Antwort */
  unanswered: number
  options: PollOption[]
  /** Mitgliederbereich: eigene Antworten (auch für das Kind), Schlüssel = Termin */
  my_answers?: Record<string, MatchAnswer>
  /** Verwaltung und Trainer: alle Antworten mit Namen */
  members?: PollMemberRow[]
  can_remind?: boolean
  /** Mitgliederbereich: Trainer der Mannschaft */
  can_manage?: boolean
}

export interface PollList extends MatchChoices {
  polls: Poll[]
  availability_answers: Choice[]
}

export interface PollInput {
  title?: string
  note?: string
  deadline?: string | null
  closed?: boolean
  options?: { id?: number; starts_at: string; label?: string }[]
  notify?: boolean
  version?: number
}

export interface PollAnswersInput {
  answers: Record<string, '' | MatchAnswer>
  membership?: number
}

const base = (org: number) => `/api/orgs/${org}/teams/`

export const teamsApi = {
  overview: (org: number, season?: string) =>
    api.get<TeamOverview>(`${base(org)}${season ? `?saison=${encodeURIComponent(season)}` : ''}`),
  get: (org: number, id: number) => api.get<Team>(`${base(org)}${id}/`),
  create: (org: number, data: TeamInput) => api.post<Team>(base(org), data),
  update: (org: number, id: number, data: TeamInput) => api.patch<Team>(`${base(org)}${id}/`, data),
  remove: (org: number, id: number) => api.del(`${base(org)}${id}/`),
  candidates: (org: number, id: number, q: string) =>
    api.get<{ members: Candidate[]; staff?: StaffCandidate[] }>(
      `${base(org)}${id}/candidates/?q=${encodeURIComponent(q)}`,
    ),
  addMember: (org: number, id: number, data: MemberInput) =>
    api.post<Team>(`${base(org)}${id}/members/`, data),
  updateMember: (org: number, id: number, member: number, data: MemberInput) =>
    api.patch<Team>(`${base(org)}${id}/members/${member}/`, data),
  removeMember: (org: number, id: number, member: number) =>
    api.delWith<Team>(`${base(org)}${id}/members/${member}/`, {}),
  nextSeason: (
    org: number,
    data: {
      teams: number[]
      players: NextSeasonPlayers
      season_start?: string
      season_end?: string
    },
  ) => api.post<{ teams: Team[] }>(`${base(org)}next-season/`, data),
  matches: (org: number, team: number, past = false) =>
    api.get<MatchList>(`${base(org)}${team}/matches/${past ? '?vergangen=1' : ''}`),
  createMatch: (org: number, team: number, data: MatchInput) =>
    api.post<Match>(`${base(org)}${team}/matches/`, data),
  importMatches: (org: number, team: number, text: string) =>
    api.post<{ created: number }>(`${base(org)}${team}/matches/import/`, { text }),
  match: (org: number, id: number) => api.get<Match>(`${base(org)}matches/${id}/`),
  updateMatch: (org: number, id: number, data: MatchInput) =>
    api.patch<Match>(`${base(org)}matches/${id}/`, data),
  removeMatch: (org: number, id: number) => api.del(`${base(org)}matches/${id}/`),
  reply: (org: number, id: number, data: ReplyInput) =>
    api.post<Match>(`${base(org)}matches/${id}/replies/`, data),
  setSquad: (org: number, id: number, squad: SquadInput) =>
    api.put<Match>(`${base(org)}matches/${id}/squad/`, { squad }),
  publishSquad: (org: number, id: number) =>
    api.post<Match>(`${base(org)}matches/${id}/squad/publish/`, {}),
  syncFeed: (org: number, team: number) => api.post<FeedResult>(`${base(org)}${team}/feed/`, {}),
  setResult: (org: number, id: number, data: ResultInput) =>
    api.put<Match>(`${base(org)}matches/${id}/result/`, data),
  stats: (org: number, team: number) => api.get<TeamStats>(`${base(org)}${team}/stats/`),
  polls: (org: number, team: number, all = false) =>
    api.get<PollList>(`${base(org)}${team}/polls/${all ? '?alle=1' : ''}`),
  createPoll: (org: number, team: number, data: PollInput) =>
    api.post<Poll>(`${base(org)}${team}/polls/`, data),
  poll: (org: number, id: number) => api.get<Poll>(`${base(org)}polls/${id}/`),
  updatePoll: (org: number, id: number, data: PollInput) =>
    api.patch<Poll>(`${base(org)}polls/${id}/`, data),
  removePoll: (org: number, id: number) => api.del(`${base(org)}polls/${id}/`),
  answerPoll: (org: number, id: number, data: PollAnswersInput) =>
    api.post<Poll>(`${base(org)}polls/${id}/answers/`, data),
  remindPoll: (org: number, id: number) => api.post<Poll>(`${base(org)}polls/${id}/remind/`, {}),
  matchFromPoll: (org: number, id: number, data: MatchInput & { option: number }) =>
    api.post<Match>(`${base(org)}polls/${id}/match/`, data),
}

// --- Mitgliederbereich ---

export interface PortalTeam extends Team {
  members: TeamMemberRow[]
  trainings: TeamTraining[]
  /** Trainer, Co-Trainer und Betreuer pflegen den Kader */
  can_manage: boolean
  roles: Choice[]
  next_matches: Match[]
  vote_matches?: Match[]
  /** offene Verfügbarkeitsabfragen der Mannschaft */
  polls: Poll[]
}

/** Zugang im Mitgliederbereich oder Adressanfang einer Leitung (`/api/leading/<id>/`) */
export type TeamsOwner = number | string

const portalBase = (owner: TeamsOwner) =>
  typeof owner === 'string' ? `${owner}teams/` : `/api/portal/${owner}/teams/`

export const portalTeamsApi = {
  list: (access: TeamsOwner) =>
    api.get<{ teams: PortalTeam[]; guardian: boolean } & MatchChoices>(portalBase(access)),
  candidates: (access: TeamsOwner, id: number, q: string) =>
    api.get<{ members: Candidate[]; staff?: StaffCandidate[] }>(
      `${portalBase(access)}${id}/candidates/?q=${encodeURIComponent(q)}`,
    ),
  addMember: (access: TeamsOwner, id: number, data: MemberInput) =>
    api.post<PortalTeam>(`${portalBase(access)}${id}/members/`, data),
  updateMember: (access: TeamsOwner, id: number, member: number, data: MemberInput) =>
    api.patch<PortalTeam>(`${portalBase(access)}${id}/members/${member}/`, data),
  removeMember: (access: TeamsOwner, id: number, member: number) =>
    api.delWith<PortalTeam>(`${portalBase(access)}${id}/members/${member}/`, {}),
  matches: (access: TeamsOwner, team: number, past = false) =>
    api.get<MatchList & { can_manage: boolean }>(
      `${portalBase(access)}${team}/matches/${past ? '?vergangen=1' : ''}`,
    ),
  createMatch: (access: TeamsOwner, team: number, data: MatchInput) =>
    api.post<Match>(`${portalBase(access)}${team}/matches/`, data),
  importMatches: (access: TeamsOwner, team: number, text: string) =>
    api.post<{ created: number }>(`${portalBase(access)}${team}/matches/import/`, { text }),
  match: (access: TeamsOwner, id: number) => api.get<Match>(`${portalBase(access)}matches/${id}/`),
  updateMatch: (access: TeamsOwner, id: number, data: MatchInput) =>
    api.patch<Match>(`${portalBase(access)}matches/${id}/`, data),
  removeMatch: (access: TeamsOwner, id: number) => api.del(`${portalBase(access)}matches/${id}/`),
  reply: (access: TeamsOwner, id: number, data: ReplyInput) =>
    api.post<Match>(`${portalBase(access)}matches/${id}/reply/`, data),
  setSquad: (access: TeamsOwner, id: number, squad: SquadInput) =>
    api.put<Match>(`${portalBase(access)}matches/${id}/squad/`, { squad }),
  publishSquad: (access: TeamsOwner, id: number) =>
    api.post<Match>(`${portalBase(access)}matches/${id}/squad/publish/`, {}),
  syncFeed: (access: TeamsOwner, team: number) =>
    api.post<FeedResult>(`${portalBase(access)}${team}/feed/`, {}),
  setResult: (access: TeamsOwner, id: number, data: ResultInput) =>
    api.put<Match>(`${portalBase(access)}matches/${id}/result/`, data),
  vote: (access: TeamsOwner, id: number, player: number | null) =>
    api.post<Match>(`${portalBase(access)}matches/${id}/vote/`, { player: player ?? '' }),
  stats: (access: TeamsOwner, team: number) =>
    api.get<TeamStats>(`${portalBase(access)}${team}/stats/`),
  polls: (access: TeamsOwner, team: number, all = false) =>
    api.get<PollList & { can_manage: boolean }>(
      `${portalBase(access)}${team}/polls/${all ? '?alle=1' : ''}`,
    ),
  createPoll: (access: TeamsOwner, team: number, data: PollInput) =>
    api.post<Poll>(`${portalBase(access)}${team}/polls/`, data),
  poll: (access: TeamsOwner, id: number) => api.get<Poll>(`${portalBase(access)}polls/${id}/`),
  updatePoll: (access: TeamsOwner, id: number, data: PollInput) =>
    api.patch<Poll>(`${portalBase(access)}polls/${id}/`, data),
  removePoll: (access: TeamsOwner, id: number) => api.del(`${portalBase(access)}polls/${id}/`),
  answerPoll: (access: TeamsOwner, id: number, data: PollAnswersInput) =>
    api.post<Poll>(`${portalBase(access)}polls/${id}/answers/`, data),
  remindPoll: (access: TeamsOwner, id: number) =>
    api.post<Poll>(`${portalBase(access)}polls/${id}/remind/`, {}),
  matchFromPoll: (access: TeamsOwner, id: number, data: MatchInput & { option: number }) =>
    api.post<Match>(`${portalBase(access)}polls/${id}/match/`, data),
}
