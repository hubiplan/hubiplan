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
  membership: number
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
  version: number
  members?: TeamMemberRow[]
  trainings?: TeamTraining[]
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
  can_edit: boolean
  training_on: boolean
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
  version?: number
}

export interface MemberInput {
  membership?: number
  role?: TeamRole
  number?: string
  position?: string
}

export interface Candidate {
  membership: number
  name: string
  birth_year: number | null
  in_team: boolean
}

export type NextSeasonPlayers = 'keep' | 'birth_year' | 'none'

const base = (org: number) => `/orgs/${org}/teams/`

export const teamsApi = {
  overview: (org: number, season?: string) =>
    api.get<TeamOverview>(`${base(org)}${season ? `?saison=${encodeURIComponent(season)}` : ''}`),
  get: (org: number, id: number) => api.get<Team>(`${base(org)}${id}/`),
  create: (org: number, data: TeamInput) => api.post<Team>(base(org), data),
  update: (org: number, id: number, data: TeamInput) => api.patch<Team>(`${base(org)}${id}/`, data),
  remove: (org: number, id: number) => api.del(`${base(org)}${id}/`),
  candidates: (org: number, id: number, q: string) =>
    api.get<{ members: Candidate[] }>(`${base(org)}${id}/candidates/?q=${encodeURIComponent(q)}`),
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
}

// --- Mitgliederbereich ---

export interface PortalTeam extends Team {
  members: TeamMemberRow[]
  trainings: TeamTraining[]
  /** Trainer, Co-Trainer und Betreuer pflegen den Kader */
  can_manage: boolean
  roles: Choice[]
}

const portalBase = (access: number) => `/portal/${access}/teams/`

export const portalTeamsApi = {
  list: (access: number) => api.get<{ teams: PortalTeam[] }>(portalBase(access)),
  candidates: (access: number, id: number, q: string) =>
    api.get<{ members: Candidate[] }>(
      `${portalBase(access)}${id}/candidates/?q=${encodeURIComponent(q)}`,
    ),
  addMember: (access: number, id: number, data: MemberInput) =>
    api.post<PortalTeam>(`${portalBase(access)}${id}/members/`, data),
  updateMember: (access: number, id: number, member: number, data: MemberInput) =>
    api.patch<PortalTeam>(`${portalBase(access)}${id}/members/${member}/`, data),
  removeMember: (access: number, id: number, member: number) =>
    api.delWith<PortalTeam>(`${portalBase(access)}${id}/members/${member}/`, {}),
}
