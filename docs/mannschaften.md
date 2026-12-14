# Mannschaften

Vereine mit Spielbetrieb (Fußball, Handball, Volleyball, Tischtennis, Rundenwettkämpfe im
Schießsport …) führen ihre Mannschaften mit Kader, Trainern und Betreuern. Modul `teams`
(braucht `members` und `events`, nur Vereine). Spielpläne kommen später aus den Kalendern der
Verbände; HUBIplan organisiert den Verein um die Spiele herum: Mannschaften, Kader,
Trainingsgruppen und Saisonwechsel (Stufe 1), Spiele mit Zu- und Absagen und Aufstellung
(Stufe 2).

## Daten

| Modell | Inhalt |
| --- | --- |
| `teams.Team` | Mannschaft einer Saison: Bezeichnung, Kurzname, Sportart, Altersklasse, Geschlecht (`male`, `female`, `mixed` oder leer), Liga, Saisonbeginn und -ende (höchstens zwei Jahre), Jahrgänge von–bis, Abteilung (optional), Vorgänger der letzten Saison, Reihenfolge |
| `teams.TeamMember` | Kader: Mitgliedschaft, Rolle (`player`, `coach`, `assistant`, `manager`), Rückennummer, Position; je Mannschaft und Mitgliedschaft einmal |
| `teams.TeamTraining` | Verknüpfung mit 0 bis n Trainingsgruppen aus dem Modul Training |
| `teams.Match` | Spiel: Mannschaft, genau ein Termin (`events.Event`), Gegner, Heim/Auswärts/neutral, Art (Liga, Pokal, Freundschaftsspiel, Turnier), Spielnummer, Treffpunkt mit Zeit, Stand (angesetzt, verlegt, abgesagt, gespielt), Hinweis, Zeitpunkte von Abfrage, Erinnerung und Bekanntgabe der Aufstellung |
| `teams.MatchReply` | Zu- oder Absage (oder vielleicht) einer Kaderperson mit freiwilliger Bemerkung und wer geantwortet hat (selbst, Erziehungsberechtigte, Trainer) |
| `teams.MatchSquad` | Nominierung: nominiert oder Ersatz, Startaufstellung, Rückennummer und Position für das Spiel |

Die Mannschaft hat dazu `matches_public` (Spiele für alle Mitglieder sichtbar), `ask_days`
(Abfrage so viele Tage vorher, 1–60), `min_players` (Ampel), `match_minutes` (Dauer des
Termins) und `pass_kind` (Qualifikation, die als Spielberechtigung gilt).

Zeilenschutz je Verein und Wächter-Trigger `teams_scope_guard`: Abteilung, Vorgänger,
Mitgliedschaft, Trainingsgruppe, Spielberechtigung, Termin und Spiel gehören zum Verein der
Mannschaft (Migrationen `teams/0002` und `teams/0004`).
Alle Tabellen stehen im Datenexport; Kaderplätze in der Auskunft (`mannschaften.json`),
Antworten und Nominierungen in `spiele.json`. Mit der Mitgliedschaft verschwinden Kaderplätze,
Antworten und Nominierungen. Bemerkungen zu Antworten löscht ein täglicher Lauf nach Saisonende
(`teams.tasks.purge_reply_notes`).

Eine Mannschaft gilt für eine Saison. Zum Saisonwechsel entsteht je Mannschaft eine neue mit
Verweis auf die alte; so bleiben Kader und (später) Spiele der alten Saison unverändert.

## Rechte

Eigener Bereich `teams` (Lesen, Bearbeiten). Wer Training bearbeiten darf, bekommt beim
Einspielen der Migration auch Mannschaften bearbeiten; wer Training sehen darf, Mannschaften
sehen. Trainer, Co-Trainer und Betreuer pflegen den Kader ihrer eigenen Mannschaften im
Mitgliederbereich, ohne Verwaltungsrechte. Spieler sehen dort ihre Mannschaften und den Kader
mit Namen, Rolle, Nummer und Position; keine Kontaktdaten.

## Spiele (`teams/matches.py`)

Zu jedem Spiel gehört genau ein Termin mit `managed_by = "teams"`: Titel „Mannschaft – Gegner“
(auswärts umgekehrt), Ende nach `match_minutes`, abgesagt mit dem Spiel. Im Kalender lässt er
sich weder ändern noch löschen (`Viewer.can_edit`), mit dem Spiel verschwindet er. Sichtbarkeit
`team` („nur Mannschaft“) ist neu: Der Kalender meldet dafür eine weitere Sicht an
(`events.services.register_visibility`). Sie zeigt den Termin im Mitgliederbereich, im Abo und
in den Apps den Kaderpersonen (über den Zugang des Kindes auch den Erziehungsberechtigten) und in
der Verwaltung allen mit `teams.view`. Öffentliche Seiten, Weitergaben, Verbund und
Schnittstellen zu anderen Programmen kennen nur `public` und `members` und lassen ihn daher aus.
Im Kalender lässt sich `team` nicht wählen. Mit `matches_public` wird der Termin `members`.

Spiele kommen von Hand oder aus einer Tabelle (CSV, Semikolon oder Komma, Kopfzeile mit Datum,
Uhrzeit, Gegner, Heim/Auswärts, Ort, Anschrift, Art, Spielnummer; höchstens 200 Zeilen, Fehler
mit Zeilennummer, alles oder nichts).

## Heimspiele buchen (`teams/home_games.py`)

`Team.home_venue` ist eine Anlage (`MaterialItem`, `kind="facility"`) mit eingeschaltetem
Buchungskalender; wählbar nur mit Modul `bookings`, der Wächter `teams_scope_guard` prüft den
Verein. Jedes kommende Heimspiel bekommt eine `bookings.Booking` dieser Anlage mit `event` =
Termin des Spiels. Zeiten und Absage folgen dem Termin über `bookings.signals.event_saved`;
`home_games.sync` legt die Buchung nach Anlegen, Ändern und Verbandsabruf an oder storniert sie
(Auswärtsspiel, abgesagt, andere Heimspielstätte), `release` vor dem Löschen eines Spiels oder
der Mannschaft. Braucht die Anlage eine Freigabe, ist die Buchung eine Anfrage; ist sie belegt,
bleibt sie unbestätigt mit `needs_review` (wie bei verlegten Terminen). Angefasst werden nur
Buchungen der Heimspielstätte. Vergangene Spiele bleiben unverändert. Die Verwaltung sieht am
Spiel `booking` (`booked`, `pending`, `cancelled`); Mitgliederbereich und Apps bekommen weder
`home_venue` noch `booking`.

## Zu- und Absagen, Nachrichten (`teams/notify.py`)

- Antworten nur Kaderpersonen, bis zum Anpfiff und nicht bei abgesagten Spielen. Wer über den
  Zugang eines Erziehungsberechtigten antwortet, steht als `guardian`; Trainer tragen Antworten
  für andere als `staff` ein. Das Kind antwortet nur mit eigenem Zugang (Konzept F4).
- Stündlich (`teams.tasks.send_match_requests`): Abfrage `ask_days` vor dem Spiel an den Kader,
  Erinnerung 48 Stunden vor dem Spiel (frühestens 12 Stunden nach der Abfrage) an Spieler ohne
  Antwort. Erst wird markiert, dann gesendet: lieber eine Nachricht zu wenig als doppelt.
- Aufstellung bekanntgeben, Verlegung (Zeit oder Ort) und Absage nach der Abfrage gehen sofort
  hinaus.
- Jede Kaderperson bekommt einen Push vom Typ `info` auf alle ihre Zugänge (auch die der
  Erziehungsberechtigten). Wer keinen Push bekommt, erhält eine Mail an die Adresse der Akte,
  Minderjährige auch an Erziehungsberechtigte mit „erhält Rundschreiben“; die Stundengrenze für
  Massenmails gilt.
- Ampel: Zusagen der Spieler gegen `min_players` (grün reicht, gelb mit „vielleicht“, sonst rot).

## Verfügbarkeitsabfrage (`teams/polls.py`)

Steht der Termin noch nicht fest (Turnier, Freundschaftsspiel), fragt die Verwaltung oder ein
Trainer bis zu zehn mögliche Termine ab (`AvailabilityPoll` mit `AvailabilityOption`, optional
`deadline`). Jede Kaderperson antwortet je Termin mit `yes`, `maybe` oder `no`
(`AvailabilityAnswer`, eine je Termin und Person; leer nimmt zurück); für Kinder antworten
Erziehungsberechtigte über den Zugang des Kindes, Trainer tragen mit `membership` für andere ein.
Vergangene Termine und abgeschlossene Abfragen nehmen keine Antworten an.

- Anlegen schickt die Abfrage an die Spieler (Push, sonst Mail wie bei Spielen,
  `notify.deliver`). **Erinnern** geht an Spieler ohne jede Antwort, höchstens alle zwölf Stunden.
- Termine lassen sich ändern; bekannte Termine behalten ihre Antworten, neue müssen in der
  Zukunft liegen.
- `POST …/polls/<id>/match/` mit `option` legt aus dem Termin ein Spiel an (Felder wie beim
  Spiel), überträgt die Antworten als `MatchReply` und schließt die Abfrage.
- Aufräumen: 90 Tage nach dem letzten Termin löscht der tägliche Job `purge_reply_notes` die
  Abfrage mit allen Antworten. Auskunft (`spiele.json`, `verfuegbarkeit`) und Löschung der
  Mitgliedsdaten umfassen die Antworten.
- Die Startzeile „Mannschaften“ zählt offene Abfragen ohne eigene Antwort mit (`teams_open`).

## Nominierung und Aufstellung

Trainer oder Verwaltung setzen den Spieltagskader als ganze Liste (`PUT …/squad/`), nur aus dem
Kader, Startaufstellung nur für Nominierte. Der Kader sieht ihn erst nach der Bekanntgabe.
`pass_missing` nennt Kaderpersonen ohne gültige Qualifikation `pass_kind` am Spieltag; das ist
nur ein Hinweis.

## Saisonwechsel (`teams/services.py`, `next_season`)

Für die gewählten Mannschaften entstehen neue mit um ein Jahr verschobener Saison (oder den
angegebenen Daten) und um ein Jahr verschobenen Jahrgängen. Trainer und Betreuer sowie die
Trainingsgruppen kommen immer mit. Spieler:

- `keep`: Kader wird übernommen.
- `birth_year`: Spieler aller gewählten Mannschaften kommen in die neue Mannschaft, deren
  Jahrgänge und Geschlecht passen; bei mehreren passenden in die Nachfolgerin der eigenen,
  sonst in die erste. Mannschaften ohne Jahrgänge behalten ihren Kader. Wer nirgends passt,
  bleibt draußen und lässt sich von Hand aufnehmen.
- `none`: neue Mannschaften ohne Spieler.

Ausgetretene Mitglieder kommen nie mit.

## Spielplan vom Verband (`teams/feed.py`)

Je Mannschaft ein Kalenderlink (iCal) aus dem Verbandsportal, verschlüsselt gespeichert
(`Team.feed_url`, Zweck „kalender“) und nie ausgegeben; die API meldet nur `feed.set`, Portal,
Zeitpunkt und Fehler des letzten Abrufs. Alle 6 Stunden (`spielplaene-abrufen`) und auf Knopfdruck
(höchstens einmal je Minute) liest `sync` den Kalender: neue künftige Termine werden Spiele
(`Match.remote_key` = UID), bei bekannten übernimmt HUBIplan nur Anpfiff, Ort und Absage.
Verschiebt sich ein schon abgefragtes Spiel, bekommt der Kader eine Nachricht. Fehlt ein Spiel
im Kalender, wird es einmal als „nicht mehr im Spielplan“ vermerkt, nicht gelöscht. Jede Änderung
steht in `MatchChange` (Verlauf für Trainer und Verwaltung). Gegner, Heim/Auswärts, Art und
Spielnummer liest `read_item` aus Titel und Beschreibung; was es nicht erkennt, bleibt als
neutraler Titel stehen.

## Ergebnisse und Statistik (`teams/results.py`)

`Team.score_mode`: `auto` (nach `sport`: Satzsportarten Volleyball, Tischtennis, Badminton,
Tennis; Tore oder Punkte bei Fußball, Handball, Hockey, Basketball u. a.; sonst Endstand),
`goals`, `sets`, `plain`. `set_result` nimmt `own`/`opponent` oder `sets` (Liste
`[eigen, Gegner]`, höchstens sieben; die Satzzahl rechnet der Server), `note` (Zusatz) und bei
`goals` `scorers` (nur Spieler des Kaders, Summe höchstens `own`). Ein Ergebnis gibt es erst ab
einer Stunde vor dem Anpfiff und nicht bei abgesagten Spielen; `clear` nimmt es zurück.
`stats` liefert die Saisonbilanz und je Spieler Einsätze (nominiert in gespielten Spielen) und
Tore.

## Spieler des Spiels (`teams/votes.py`)

Schalter `Team.player_vote` (Vorgabe aus, geht beim Saisonwechsel mit). Abstimmung ab Anpfiff
`VOTE_DAYS` = 3 Tage, nicht bei abgesagten Spielen. Wählbar (`candidates`): nominierte Spieler
der bekanntgegebenen Aufstellung, sonst Spieler mit Zusage, sonst alle Spieler des Kaders.
Abstimmen (`may_vote`): diese Spieler (Erziehungsberechtigte über den Zugang des Kindes, eine
Stimme je Kind) sowie Trainer, Co-Trainer und Betreuer. `MatchVote` (teams 0013/0014: Zeilenschutz,
Wächter, Prüfregel gegen die eigene Stimme) hält je Spiel und Person eine Stimme, änderbar bis
zum Ende. `vote` in jedem Spiel: `open`, `until`, `closed`, `votes` (Anzahl), `can_vote`,
`my_choice`, `candidates` (ohne die Person selbst), `winners` erst nach dem Ende (meiste
Stimmen, Gleichstand mehrere). Wer wen gewählt hat, gibt keine Schnittstelle aus; die Auskunft
nennt nur die eigenen Stimmen. `stats` zählt `player_of_match` je Spieler. Der tägliche Lauf
`purge_reply_notes` löscht die Stimmen nach Saisonende.

## Webseite (`teams/public.py`)

Nur Mannschaften mit `Team.website` in laufender Saison. Abschnitt „Mannschaft“ (`team`):
Name, Liga, Altersklasse, Trainingszeiten, bis zu drei nächste Spiele und drei letzte Ergebnisse.
„Spiele am Wochenende“ (`matches`): alle Spiele von Freitag bis Sonntag (Montag bis Donnerstag
das kommende Wochenende), höchstens 40, ohne Spiele kein Abschnitt. Keine Namen von Personen,
keine Zu- und Absagen.

## API

Verwaltung unter `/api/orgs/<id>/teams/`:

| Aufruf | Wirkung |
| --- | --- |
| `GET ?season=<Beginn>` | Mannschaften (Vorgabe: laufende Saison), Saisons, Abteilungen, Trainingsgruppen |
| `POST` | Mannschaft anlegen (`training_groups`: Liste von IDs) |
| `GET/PATCH/DELETE <pk>/` | Mannschaft mit Kader; `PATCH` mit `version` (sonst 409 bei gleichzeitiger Änderung) |
| `GET <pk>/candidates/?q=` | aktuelle Mitglieder zum Aufnehmen |
| `POST <pk>/members/` | Mitglied in den Kader (`membership`, `role`, `number`, `position`) |
| `PATCH/DELETE <pk>/members/<id>/` | Kaderplatz ändern oder austragen |
| `POST next-season/` | Saisonwechsel (`teams`, `players`, optional `season_start`, `season_end`) |
| `GET/POST <pk>/matches/` | Spiele (`?vergangen=1` gespielte) mit Auswahllisten; Spiel anlegen |
| `POST <pk>/matches/import/` | Spiele aus Tabelle (`text`) |
| `GET/PATCH/DELETE matches/<id>/` | Spiel; `PATCH` mit `version` (sonst 409) |
| `POST matches/<id>/replies/` | Antwort für eine Kaderperson (`membership`, `answer`, `note`) |
| `PUT matches/<id>/squad/`, `POST matches/<id>/squad/publish/` | Aufstellung setzen, bekanntgeben |
| `POST <pk>/feed/` | Spielplan vom Verband jetzt abrufen |
| `PUT matches/<id>/result/` | Ergebnis eintragen (`own`, `opponent` oder `sets`, `note`, `scorers`) oder `clear` |
| `GET <pk>/stats/` | Saisonstatistik (mit `player_of_match` je Spieler, wenn die Mannschaft abstimmt) |
| `GET/POST <pk>/polls/` | Verfügbarkeitsabfragen (`?alle=1` auch abgeschlossene) mit Auswahllisten; anlegen (`title`, `note`, `deadline`, `options` mit `starts_at`, `label`, optional `notify`) |
| `GET/PATCH/DELETE polls/<id>/` | Abfrage mit Antworten je Person; `PATCH` mit `version` (sonst 409), `closed`, `options` (bekannte mit `id`) |
| `POST polls/<id>/answers/` | Antworten (`answers`: Termin-ID → `yes`/`maybe`/`no`/leer, `membership`) |
| `POST polls/<id>/remind/` | Spieler ohne Antwort erinnern (400 innerhalb von zwölf Stunden) |
| `POST polls/<id>/match/` | Spiel aus Termin `option` anlegen, Antworten übernehmen, Abfrage schließen |

Mitgliederbereich unter `/api/portal/<Zugang>/teams/` (auch für Erziehungsberechtigte, dann
ohne Kaderpflege; Aufrufe in [app.md](app.md)): Liste der eigenen Mannschaften mit
Kader (`me` markiert die eigene Zeile, `can_manage` sagt, ob man den Kader pflegen darf) und für
Trainer dieselben Kader-Aufrufe wie oben. Sich selbst austragen geht dort nicht. Abfragen laufen dort unter
`…/teams/<id>/polls/` und `…/teams/polls/<id>/` (mit `answers/`, `remind/`, `match/`); jede
Mannschaft trägt `polls` (laufende Abfragen, höchstens fünf). Spieler des Spiels:
`POST …/teams/matches/<id>/vote/` mit `player` (leer nimmt die Stimme zurück). Die Übersicht
des Mitgliederbereichs meldet `teams_enabled`.
