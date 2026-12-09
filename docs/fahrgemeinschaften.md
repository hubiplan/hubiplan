# Fahrgemeinschaften

Mitglieder bieten zu einem Termin ihres Vereins eine Mitfahrt an, fahren bei anderen mit
oder melden, dass sie eine Mitfahrt suchen. Modul `rides` (braucht `events` und `portal`,
nur Vereine); sichtbar im Mitgliederbereich am geöffneten Termin und in den Apps.

## Daten

| Modell | Inhalt |
| --- | --- |
| `events.Ride` | Angebot: Termin, Tag, Fahrer (Mitgliedschaft), freie Plätze 1–8, Treffpunkt, Abfahrt, Hinweis; je Termin, Tag und Fahrer einmal |
| `events.RidePassenger` | Mitfahrt: Fahrt und Mitgliedschaft |
| `events.RideRequest` | Gesuch: Termin, Tag, Mitgliedschaft, Abfahrtsort, Hinweis |

Zeilenschutz je Verein und Wächter-Trigger `events_ride_guard`: Fahrer, Mitfahrende, Gesuch
und Termin gehören zum Verein der Fahrt (Migration `events/0023`). Daher gibt es keine
Fahrgemeinschaften zu weitergegebenen Terminen des Dachverbands. Alle drei Tabellen stehen im
Datenexport und in der Auskunft (`fahrgemeinschaften.json`). Mit dem Termin oder der
Mitgliedschaft verschwinden auch die Fahrten.

## Regeln (`events/rides.py`)

- Nur für nicht abgesagte Termine an einem Tag, an dem der Termin stattfindet (bei Serien der
  Tag der Wiederholung), und nicht für vergangene Tage.
- Je Termin und Tag fährt ein Mitglied entweder selbst oder bei genau einer Fahrt mit. Wer
  mitfährt oder selbst anbietet, verliert sein Gesuch.
- Plätze lassen sich nicht unter die Zahl der Mitfahrenden senken; volle Fahrten nehmen
  niemanden mehr auf.
- Sichtbar sind Namen von Fahrern, Mitfahrenden und Suchenden für alle Mitglieder, die den
  Termin sehen; keine Kontaktdaten. Benachrichtigungen per Mail gibt es nicht.

## API (Mitgliederbereich und Apps)

Alle Antworten sind die Übersicht eines Tages: `date`, `offers` (`id`, `driver_name`, `seats`,
`free`, `meeting_point`, `departs_at` „HH:MM“ oder `null`, `note`, `passengers` (Namen),
`mine`, `joined`), `requests` (`id`, `name`, `place`, `note`, `mine`), `driving`, `seat`
(Fahrt, in der man mitfährt, oder `null`), `searching`, `open`, `closed_reason`.

| Aufruf | Wirkung |
| --- | --- |
| `GET /api/portal/<Zugang>/events/<Termin>/rides/?date=JJJJ-MM-TT` | Übersicht |
| `POST …/rides/` | eigene Fahrt anbieten oder ändern: `date`, `seats`, `meeting_point`, `departs_at`, `note` |
| `DELETE …/rides/?date=` | eigenes Angebot zurückziehen (Mitfahrten entfallen) |
| `POST …/rides/<Fahrt>/seat/` | mitfahren |
| `DELETE …/rides/seat/?date=` | nicht mehr mitfahren |
| `POST …/rides/search/` | Mitfahrt suchen: `date`, `place`, `note` |
| `DELETE …/rides/search/?date=` | Gesuch zurücknehmen |

Ohne Modul antworten alle Aufrufe mit 404.

## Löschen

Werden die Daten eines Mitglieds gelöscht (Löschfrist oder Widerruf), entfallen seine Angebote
mit Treffpunkt und Mitfahrenden, seine Mitfahrten und Gesuche (`events/loeschung.py`, siehe
[aufbewahrung.md](aufbewahrung.md)).
