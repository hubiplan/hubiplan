# Mannschaften

Vereine mit Spielbetrieb (Fußball, Handball, Volleyball, Tischtennis, Rundenwettkämpfe im
Schießsport …) führen ihre Mannschaften mit Kader, Trainern und Betreuern. Modul `teams`
(braucht `members` und `events`, nur Vereine). Spielpläne kommen später aus den Kalendern der
Verbände; HUBIplan organisiert den Verein um die Spiele herum. Diese Stufe enthält die
Grundlage: Mannschaften, Kader, Trainingsgruppen und den Saisonwechsel.

## Daten

| Modell | Inhalt |
| --- | --- |
| `teams.Team` | Mannschaft einer Saison: Bezeichnung, Kurzname, Sportart, Altersklasse, Geschlecht (`male`, `female`, `mixed` oder leer), Liga, Saisonbeginn und -ende (höchstens zwei Jahre), Jahrgänge von–bis, Abteilung (optional), Vorgänger der letzten Saison, Reihenfolge |
| `teams.TeamMember` | Kader: Mitgliedschaft, Rolle (`player`, `coach`, `assistant`, `manager`), Rückennummer, Position; je Mannschaft und Mitgliedschaft einmal |
| `teams.TeamTraining` | Verknüpfung mit 0 bis n Trainingsgruppen aus dem Modul Training |

Zeilenschutz je Verein und Wächter-Trigger `teams_scope_guard`: Abteilung, Vorgänger,
Mitgliedschaft und Trainingsgruppe gehören zum Verein der Mannschaft (Migration `teams/0002`).
Alle drei Tabellen stehen im Datenexport; Kaderplätze auch in der Auskunft
(`mannschaften.json`). Mit der Mitgliedschaft verschwinden ihre Kaderplätze.

Eine Mannschaft gilt für eine Saison. Zum Saisonwechsel entsteht je Mannschaft eine neue mit
Verweis auf die alte; so bleiben Kader und (später) Spiele der alten Saison unverändert.

## Rechte

Eigener Bereich `teams` (Lesen, Bearbeiten). Wer Training bearbeiten darf, bekommt beim
Einspielen der Migration auch Mannschaften bearbeiten; wer Training sehen darf, Mannschaften
sehen. Trainer, Co-Trainer und Betreuer pflegen den Kader ihrer eigenen Mannschaften im
Mitgliederbereich, ohne Verwaltungsrechte. Spieler sehen dort ihre Mannschaften und den Kader
mit Namen, Rolle, Nummer und Position; keine Kontaktdaten.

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

Mitgliederbereich unter `/api/portal/<Zugang>/teams/`: Liste der eigenen Mannschaften mit
Kader (`me` markiert die eigene Zeile, `can_manage` sagt, ob man den Kader pflegen darf) und für
Trainer dieselben Kader-Aufrufe wie oben. Sich selbst austragen geht dort nicht. Die Übersicht
des Mitgliederbereichs meldet `teams_enabled`.
