---
key: page.teams
titel: Teams
modul: teams
rechte: [teams.view, teams.edit]
routen: [/mannschaften]
stichworte:
  [
    Team,
    Squad,
    Season,
    Coach,
    Player,
    Shirt number,
    Youth,
    Birth year,
    Availability,
    Poll,
    Tournament,
  ]
---

Under **Teams** you keep the club's teams per season, for example “1st men” or “under-13s”. Each
team has a squad with players, coaches, assistant coaches and team managers, and its training
times.

## Create a team

With **New team** you enter the name, sport, league or division, age group and the season. For
youth teams you enter the birth years, for example 2014 to 2015. If the module “Practice and
rehearsals” is switched on, you choose the training groups in which the team trains. Attendance
and coaching hours continue there.

## Squad

Clicking the team's name opens it. Under **Squad** you search for a member by name or membership
number, choose the role and click **Add to squad**. **Edit** changes role, shirt number and position,
**Remove** takes someone out of the squad. A member can be in several teams.

Coaches, assistant coaches and team managers also maintain their team's squad themselves under
“My area › Teams”, without needing a right in the administration. Players see their team, the
training times and the names in the squad there.

With the Staff module the search also shows employees without a membership. They can be coach,
assistant coach or team manager, but not player, and find the team under What I lead.

## Matches

Under **Matches** you find the team's upcoming and played matches. With **New match** you enter
the opponent, kick-off, home or away, venue and meeting point. With
**Matches from a spreadsheet** you take over a fixture list as a table (CSV) with the columns
date, time, opponent, home/away, location, address, kind and match number; date and opponent are
required.

Each match is an entry in the calendar. Only the squad, the parents or guardians of children in
the squad and people allowed to see teams see it; with “Matches visible to all members” on the
team, all members see it. The entry can only be changed on the match, not in the calendar. When a
match is rescheduled or cancelled, HUBIplan tells the squad.

## Hall or pitch for home matches

With the Bookings module you choose a “Home venue” under **Edit**, that is the hall or pitch of
the home matches. You can pick facilities whose booking calendar is switched on. Every upcoming
home match then books this facility for the match time, including matches from the
association's fixture list. If a match has no location, the home venue is shown there.

If the match is rescheduled, the booking moves with it. If it is cancelled, deleted or turned
into an away match, the booking is cancelled. If the facility is already taken at that time or
needs approval, the match shows “booking not confirmed yet”; this is sorted out under
**Bookings**. Other bookings for the same entry, such as the clubhouse for the party afterwards,
stay as they are.

## Fixture list from the association

Many association portals offer a calendar subscription per team, for example fussball.de,
handball.net or nuLiga. Enter the link under **Edit** at “Association calendar link”. HUBIplan
fetches the fixture list every six hours; **Fetch fixture list** does it right away.

Every calendar entry with a time becomes a match. HUBIplan reads the opponent, home or away, cup
or tournament and the match number from the entry. If it does not recognise your own club, the
whole title becomes the opponent; correct it once by hand. On later fetches HUBIplan only takes
kick-off, venue and cancellation from the association; meeting point and notes stay. HUBIplan
tells the squad about rescheduling and cancellations and lists them on the match under “Changes
by the association”. If a match later disappears from the fixture list, it stays and is marked
“no longer in fixture list”.

After saving, HUBIplan no longer shows the link because it may contain access data.

## Replies

At “Ask days before”, HUBIplan asks the squad by app or email whether they are coming. For
children, the parents or guardians reply with their own access. Two days before the match,
HUBIplan reminds every player who has not replied. In the match you see the replies with their
notes and can enter a reply yourself, for example after a phone call. With “Minimum players”, a
traffic light shows whether there are enough.

## Ask for availability

If the date is not fixed yet, for example for a tournament or a friendly, use
**Ask for availability** under **Availability** to ask about up to ten possible dates, with a
deadline if you like. The squad gets the poll by app or email and answers for each date with “can”, “maybe” or
“cannot”; for children, the parents or guardians answer. For each date you see how many can make
it, and under **Answers in detail** every single answer. **Remind** sends a message to all players
who have not answered, at most every twelve hours.

**Create match for this date** turns the best date into a match. The answers become replies to
the match, and the poll is closed. HUBIplan deletes polls 90 days after their last date.

## Selection and line-up

In the match, under **Selection and line-up**, you pick the players, each as selected or
substitute, the starting line-up, shirt number and position, and click **Apply line-up**. Only
with **Announce line-up** does the squad see it and get a message. If a player licence is chosen
on the team, for example the qualification “Player licence”, players without a valid entry get a
note. They can still be selected.

## Results and statistics

After kick-off, **Enter result** in the match records the result, own team first. **Results** on
the team sets how it is counted. “by sport” means sets for volleyball, table tennis, badminton
and tennis, goals or points for football, handball, hockey and basketball, otherwise just the
final score. For sets you enter the points of each set, and HUBIplan counts the sets won. For
goals or points you can pick the **Scorers** from the squad. An addition such as “a.e.t.”
appears after the result.

Under **Played matches**, the **Season statistics** show wins, draws, losses, the goal difference
and, for each player, appearances and goals. A selection counts as an appearance.

## Player of the match

With **Vote for the player of the match** on the team, those involved vote after every match on
who played best: for three days from kick-off in the members' area and in the app. Players who
took part, parents and guardians for their child, and coaches and team managers may vote. Players
in the announced line-up can be chosen, otherwise those who accepted, otherwise the whole squad.
Nobody votes for themselves. Until the end, everyone sees only their own vote and how many have
voted, afterwards everyone sees the result. HUBIplan never shows who voted for whom. The season
statistics count how often someone was player of the match. HUBIplan deletes the votes after the
end of the season.

## On the website

**Show on the website** on the team makes it available for the website sections **Team** and
**Matches this weekend**. They show league, training times, matches and results, but no names of
players, coaches or scorers.

## Prepare next season

**Prepare next season** creates the next season's teams from the chosen teams, with coaches, team
managers and training groups. For the players you choose:

- **Keep the squad**: everyone stays in their team.
- **move up by birth year**: the birth years of each team move on by one year, and each player
  goes to the team that their birth year then fits. Teams without birth years keep their squad.
- **start without players**: the squad is empty except for coaches and team managers.

The current season's teams stay unchanged. **Season** switches between seasons.
