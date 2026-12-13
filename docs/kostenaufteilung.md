# Kosten aufteilen

Ein Gesamtbetrag, etwa der Bus einer Mannschaftsfahrt oder ein gemeinsamer Hallenbeitrag, wird
auf ausgewählte Mitglieder verteilt; je Person entsteht eine festgeschriebene Rechnung
(`billing/split.py`, Ansicht `billing/split_views.py`). Nur im Verein, nicht im Verband oder in
Untereinheiten.

## Ablauf

1. `GET /api/orgs/<id>/billing/split/` (Recht `billing.view`): Einnahme-Kategorien
   (`categories`), Veranstaltungen (`projects`), Zahlungsziel in Tagen (`due_days`) und
   Höchstzahl Personen (`max_people`, 300).
2. `POST …/billing/split/` mit `preview: true` (Recht `billing.edit`): Vorschau mit `total`,
   `club_share`, `split`, `due_date` und je Person `membership`, `name`, `share`, `amount`;
   legt nichts an.
3. Dasselbe ohne `preview`: legt die Rechnungen an (Antwort 201 mit Vorschau, `invoices` mit
   `id`, `number`, `membership` und `sent`). Mit `send: true` gehen sie gleich per Mail hinaus;
   wer keine Mailadresse hat, bekommt sie wie jede Rechnung auf Papier. Mit Kopfzeile
   `Idempotency-Key` legt eine doppelt gesendete Anfrage nichts doppelt an.

## Angaben

- `subject` (Pflicht), `text` (Zeile der Rechnung, Vorgabe: Betreff)
- `total` und optional `club_share` (Anteil, den der Verein trägt; Komma oder Punkt, ganze Cent)
- `people`: Liste mit `membership` und `share` (Anteile 1–99, Vorgabe 1), jedes Mitglied einmal
- optional `category` (muss Einnahmen erlauben), `project`, `due_date` (nicht vor heute)

## Rechnen

Verteilt wird `total − club_share` nach Anteilen, auf ganze Cent abgerundet; übrige Cent gehen
der Reihe nach an die ersten Personen der Liste. Jede Person muss mindestens einen Cent zahlen.
Die Rechnungen sind gewöhnliche Mitgliederrechnungen (Kategorie und Veranstaltung für die
spätere Zahlung, Vermerk mit Gesamtbetrag und Anteil) und lassen sich wie jede andere mahnen,
per Lastschrift einziehen oder stornieren. Das Protokoll vermerkt „Kosten aufgeteilt“.
