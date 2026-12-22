// Meine Mannschaften im Mitgliederbereich: Mannschaften der laufenden und kommenden Saison mit
// Trainingszeiten und Kader. Trainer, Co-Trainer und Betreuer pflegen hier den Kader.
import { useMemo, useState } from 'react'
import { portalTeamsApi } from '../../api/teams.ts'
import type { MemberInput, PortalTeam, TeamsOwner } from '../../api/teams.ts'
import { formatDate, useLoad } from '../../components/forms.ts'
import { EmptyState, LoadError, Loading } from '../../components/ui.tsx'
import { t } from '../../i18n/index.ts'
import { TeamMatches } from '../teams/TeamMatches.tsx'
import { TeamPolls, type PollActions } from '../teams/TeamPolls.tsx'
import type { MatchActions } from '../teams/matchText.ts'
import { TeamRoster } from '../teams/TeamRoster.tsx'
import { trainingText } from '../teams/teamText.ts'

export function PortalTeams({ accessId }: { accessId: TeamsOwner }) {
  const { data, error, reload } = useLoad(() => portalTeamsApi.list(accessId), [accessId])
  if (error) return <LoadError message={error} onRetry={reload} />
  if (!data) return <Loading />
  if (data.teams.length === 0) {
    return (
      <EmptyState title={t('Keine Mannschaft')}>
        {t('Du stehst gerade in keinem Kader. Das trägt dein Trainer oder der Verein ein.')}
      </EmptyState>
    )
  }
  return (
    <div className="stack">
      {data.teams.map((team) => (
        <PortalTeamCard
          key={team.id}
          accessId={accessId}
          team={team}
          onChanged={() => void reload()}
        />
      ))}
    </div>
  )
}

function PortalTeamCard({
  accessId,
  team,
  onChanged,
}: {
  accessId: TeamsOwner
  team: PortalTeam
  onChanged: () => void
}) {
  const actions = useMemo(
    () => ({
      search: (q: string) => portalTeamsApi.candidates(accessId, team.id, q),
      add: (input: MemberInput) => portalTeamsApi.addMember(accessId, team.id, input),
      update: (member: number, input: MemberInput) =>
        portalTeamsApi.updateMember(accessId, team.id, member, input),
      remove: (member: number) => portalTeamsApi.removeMember(accessId, team.id, member),
    }),
    [accessId, team.id],
  )
  const matchActions = useMemo<MatchActions>(
    () => ({
      list: (past) => portalTeamsApi.matches(accessId, team.id, past),
      create: (input) => portalTeamsApi.createMatch(accessId, team.id, input),
      importText: (text) => portalTeamsApi.importMatches(accessId, team.id, text),
      get: (id) => portalTeamsApi.match(accessId, id),
      update: (id, input) => portalTeamsApi.updateMatch(accessId, id, input),
      remove: (id) => portalTeamsApi.removeMatch(accessId, id),
      reply: (id, input) => portalTeamsApi.reply(accessId, id, input),
      squad: (id, rows) => portalTeamsApi.setSquad(accessId, id, rows),
      publish: (id) => portalTeamsApi.publishSquad(accessId, id),
      syncFeed: () => portalTeamsApi.syncFeed(accessId, team.id),
      result: (id, input) => portalTeamsApi.setResult(accessId, id, input),
      stats: () => portalTeamsApi.stats(accessId, team.id),
      vote: (id, player) => portalTeamsApi.vote(accessId, id, player),
    }),
    [accessId, team.id],
  )
  const pollActions = useMemo<PollActions>(
    () => ({
      list: (all) => portalTeamsApi.polls(accessId, team.id, all),
      create: (input) => portalTeamsApi.createPoll(accessId, team.id, input),
      update: (id, input) => portalTeamsApi.updatePoll(accessId, id, input),
      remove: (id) => portalTeamsApi.removePoll(accessId, id),
      answer: (id, input) => portalTeamsApi.answerPoll(accessId, id, input),
      remind: (id) => portalTeamsApi.remindPoll(accessId, id),
      match: (id, input) => portalTeamsApi.matchFromPoll(accessId, id, input),
    }),
    [accessId, team.id],
  )
  const [matchesKey, setMatchesKey] = useState(0)
  // Mitarbeitende leiten nur: Für Spiele und Abfragen antworten Mitglieder
  const own = team.members.find((m) => m.me)?.membership || undefined
  const facts = [team.league, team.age_group].filter(Boolean)
  return (
    <section className="card stack-sm">
      <h2>{team.name}</h2>
      <p className="muted">
        {[
          ...facts,
          t('Saison {from} – {to}', {
            from: formatDate(team.season_start),
            to: formatDate(team.season_end),
          }),
        ].join(' · ')}
      </p>
      {team.trainings.length > 0 && (
        <div>
          <h3>{t('Training')}</h3>
          <ul className="plain-list">
            {team.trainings.map((g) => (
              <li key={g.id}>{trainingText(g)}</li>
            ))}
          </ul>
        </div>
      )}
      {(team.can_manage || team.polls.length > 0) && (
        <>
          <h3>{t('Verfügbarkeit')}</h3>
          <TeamPolls
            actions={pollActions}
            canManage={team.can_manage}
            answering={own !== undefined}
            onMatchCreated={() => setMatchesKey((k) => k + 1)}
          />
        </>
      )}
      <h3>{t('Spiele')}</h3>
      <TeamMatches
        actions={matchActions}
        reloadKey={matchesKey}
        canManage={team.can_manage}
        feed={team.feed}
        ownMembership={own}
      />
      <h3>{t('Kader')}</h3>
      <TeamRoster
        members={team.members}
        roles={team.roles}
        canManage={team.can_manage}
        actions={actions}
        onChanged={onChanged}
      />
    </section>
  )
}
