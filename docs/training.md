# Training und Anwesenheit, Schießnachweis

Modul `training` (Gruppe Vereinsleben, nur Vereine, setzt Mitglieder voraus), Lückenliste
20.11.2026, B1. Code in `backend/training/`, Oberfläche unter Planen › Training und im
Mitgliederbereich unter Training.

## Trainings und Anwesenheit

- Ein **Training** (`TrainingSession`) gehört zum Verein oder zu einer Untereinheit, hat Datum,
  Uhrzeit, Art (Übungsabend, Training, Wettkampf, Sonstiges), Ort, Leitung (freier Text, auch
  Gäste) und eine verschlüsselte Bemerkung. Aus einem Kalendertermin (auch Serien, ±14 Tage)
  lässt sich ein Training übernehmen.
- **Anwesenheit** (`Attendance`) je Mitglied und Training, Quelle `hand` (abgehakt) oder `code`
  (selbst eingecheckt). Zur Auswahl stehen die aktuellen Mitglieder der Einheit.
- **Einchecken per QR-Code**: Die Leitung öffnet das Einchecken; der Code ist ein HMAC über
  Training und 30-Sekunden-Fenster (wie bei Versammlungen) und gilt auch im Fenster davor.
  Link im QR-Code: `/mein-bereich/training/da/<Training>?v=<Verein>&c=<Code>`. Einchecken geht
  nur am Tag des Trainings und am Tag davor oder danach, in Untereinheiten nur für deren
  Mitglieder.
- **Auswertung**: Trainings, Stunden und Teilnahmen je Mitglied im Zeitraum, auch als Excel.
- Rechte `training.view` und `training.edit`; die Migration gibt sie Rollen mit `events.edit`
  (beide) bzw. `events.view` (Ansehen).

## Trainingsgruppen und Übungsleiterstunden

- Eine **Trainingsgruppe** (`TrainingGroup`, `training/groups.py`) hat Wochentag, Uhrzeit, Ort,
  Art, Saison (höchstens zwei Jahre) und optional einen Satz je Stunde. Mitglieder stehen in
  `GroupMember` mit Rolle `member` oder `leader`. Kandidaten sind die aktuellen Mitglieder der
  Einheit.
- **Trainings anlegen** (`generate`) legt je Woche der Saison ein `TrainingSession` mit Verweis
  `group` an, höchstens 120 auf einmal; vorhandene Tage der Gruppe werden übersprungen. Die
  Übungsleiter der Gruppe werden als `SessionLeader` eingetragen, das freie Feld `leader` bekommt
  ihre Namen. Änderungen an der Gruppe wirken nur auf danach angelegte Trainings. Gelöschte
  Gruppen lassen ihre Trainings stehen (`SET_NULL`).
- `TrainingSession.cancelled` (fällt aus): zählt weder in der Auswertung noch bei den Stunden.
- **Übungsleiterstunden** (`leader_hours`, `GET …/training/leader-hours/?von=&bis=`): je Person
  Trainings, Stunden und Betrag (Stunden × Satz der Gruppe), dazu der Übungsleiterfreibetrag des
  Jahres aus `finance.allowances`. Grundlage sind nur `SessionLeader`, nicht der freie Text.
  Mit **Auszahlung anlegen** werden daraus Aufwandsvergütungen in den Auslagen (Sammelauszahlung,
  siehe [auslagen.md](auslagen.md)); nur im Verein und mit `expenses.edit`.
- Die neuen Felder (`group`, `group_name`, `cancelled`, `leaders`, `in_group`) liefert nur die
  Verwaltung; Mitgliederbereich und App-Schnittstelle bleiben unverändert.
- **Übungsleiter in der App** (`training/leading.py`): Wer in einer laufenden Gruppe Übungsleiter
  ist oder an einem Training als Leitung steht, sieht im Mitgliederbereich `groups` („Meine
  Gruppen“) und `leads` und führt über `…/training/manage/` Anwesenheit und Einchecken seiner
  Trainings, auch ohne `training.edit`. Anlegen und Ändern bleiben beim Recht (403).
- RLS auf allen drei Tabellen; der Trigger `training_group_guard` prüft, dass Gruppe, Training
  und Mitgliedschaft zur selben Organisation gehören. Datenübertragung nimmt Gruppen,
  Gruppenmitglieder und Übungsleiter mit; Vergessen eines Mitglieds löscht seine Einträge.

## Schießbuch (mit Modul Schießsport)

- Ein Training kann ein **Schießtermin** sein (Disziplin, Kurz- oder Langwaffe, Kaliber,
  erlaubnispflichtig). Jede Anwesenheit erzeugt dann einen bestätigten Eintrag im Schießbuch
  (`ShootingEntry`, Quelle `training`); Austragen löscht ihn wieder.
- Der Vorstand trägt Termine von Hand ein (Quelle `board`, gleich bestätigt). Mitglieder melden
  Termine in anderen Vereinen oder bei Wettkämpfen im Mitgliederbereich (Quelle `member`,
  Status `reported`); sie zählen erst nach Bestätigung. Gemeldete Einträge kann das Mitglied
  zurückziehen.
- Disziplinen: Vorschläge aus einer festen Liste und den bisher verwendeten.

### Auswertung nach § 14 WaffG

`services.evaluate(membership, on)` zählt nur bestätigte Einträge mit erlaubnispflichtigen
Waffen, je Tag höchstens einer je Disziplin. Die Zeiträume zählen vom Prüftag rückwärts.

- **Erwerb (Abs. 3)**: seit mindestens zwölf Monaten Mitglied und in den letzten zwölf Monaten
  entweder in jedem Monat mindestens einmal oder insgesamt mindestens 18-mal.
- **Besitz (Abs. 4)** je Waffenart, letzte 24 Monate: in jedem Quartal mindestens einmal oder in
  beiden Zwölfmonatszeiträumen je mindestens sechsmal. Nach zehn Jahren seit der ersten
  Waffenbesitzkarte genügt die Mitgliedschaft (nur Hinweis).
- Hinweise ohne Rechtswirkung: Pause über vier Monate (BSSB), Mehrheit der Termine in anderen
  Vereinen. Was der Verband anerkennt, entscheidet er; HUBIplan zeigt nur den Stand.

**Bestätigung der Schießtermine (PDF)**: bestätigte Termine der letzten 24 Monate (oder bis zum
Stichtag, wahlweise nur Kurz- oder Langwaffe) mit Stand nach Abs. 3 und 4, Bestätigungstext,
Unterschriftsfeld für den Vorstand nach § 26 BGB und Vereinsstempel; Anlage zum Antrag beim
Verband.

## Punktekarten (Modul `punchcards`)

Zehner- und Punktekarten, nur im Verein; das Modul setzt Training und Rechnungen voraus.

- `CardType`: Bezeichnung, Preis, Einheiten (1–500), Gültigkeit in Monaten ab Verkauf (leer: ohne
  Ablauf), Geltung `any` (jedes Training), `group` (eine Trainingsgruppe) oder `kind` (eine Art
  von Termin), Einnahme-Kategorie, „im Verkauf“. Löschen nur ohne verkaufte Karten.
- `PunchCard`: Karte eines Mitglieds (nur Personen). Einheiten, Preis und Ablauf werden beim
  Verkauf festgehalten. Bezahlung `invoice` (Rechnung mit einer Zeile, gleich festgeschrieben;
  braucht `billing.edit`), `cash` (Einnahme-Buchung auf dem gewählten Konto; braucht
  `finance.edit`) oder `free`.
- `Stamp`: Stempel, `auto` aus der Anwesenheit (`services.set_present`, auch beim Einchecken) oder
  `hand`. Gestempelt wird die passende Karte mit Guthaben, die am frühesten abläuft (ohne Ablauf
  zuletzt); abgesagte Trainings stempeln nicht. Austragen der Anwesenheit und „Zurücknehmen“
  setzen `cancelled_at`, der Stempel bleibt im Verlauf. Höchstens ein gültiger Stempel je
  Anwesenheit (Unique-Constraint).
- Übersicht: gültige Karten, offene Einheiten und ihr Wert (anteiliger Preis), Karten mit Ablauf
  in 30 Tagen, Verkauf im laufenden Jahr je Kartenart.
- RLS auf allen drei Tabellen; der Trigger `training_card_guard` prüft Verein von Kartenart,
  Gruppe, Mitgliedschaft, Rechnung, Karte, Training und Anwesenheit. Auskunft (`punktekarten` in
  `training.json`), Vergessen löscht Karten und Stempel (Rechnung und Buchung bleiben),
  Datenübertragung nimmt alles mit.
- Mitgliederbereich und App: `punch_cards` in `/api/portal/<Zugang>/training/` (eigene Karten
  mit gültigen Stempeln; leer ohne Modul).

## Datenschutz

- Verarbeitungstätigkeit „training“ im Verzeichnis; Anwesenheit und Schießbuch stehen in der
  Auskunft (`training.json`) und werden beim Vergessen eines Mitglieds gelöscht.
- Die tägliche Aufgabe `training-aufraeumen` löscht Trainings und Einträge nach zehn Jahren
  (Nachweis über zehn Jahre Waffenbesitz).
- Datenübertragung: Trainings, Anwesenheit und Schießbuch gehen mit; Einchecken und der Schlüssel
  dafür sowie die bestätigende Person nicht.

## Schnittstellen

- Verwaltung: `/api/orgs/<Verein>/training/…` und `/api/depts/<Untereinheit>/training/…`
  (Liste mit `?von=&bis=`, `options/`, `report/?format=xlsx`, `<id>/`, `<id>/attendance/`,
  `<id>/checkin/`), Schießbuch nur im Verein: `/api/orgs/<Verein>/shooting-log/…` und
  `/api/orgs/<Verein>/members/<Mitglied>/shooting-log/` samt `pdf/?von=&bis=&waffe=`.
- Punktekarten nur im Verein: `/api/orgs/<Verein>/punch-cards/` (Liste `?alle=1&mitglied=`,
  POST verkauft), `types/`, `types/<id>/`, `<id>/`, `<id>/stamps/`, `stamps/<id>/cancel/`.
- Mitgliederbereich und App: siehe [app.md](app.md) (`/api/portal/<Zugang>/training/…`).
