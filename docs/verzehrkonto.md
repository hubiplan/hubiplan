# Verzehrkonto

Modul `tabs` (aus, braucht Mitglieder sowie Beiträge und Rechnungen). Getränke und Speisen im
Vereinsheim oder auf Festen gehen als Strich auf das Konto eines Mitglieds und werden gesammelt per
Rechnung abgerechnet. Code: `backend/tabs/`, Oberfläche `frontend/src/pages/tabs/`.

## Grenzen

- **Kein Barverkauf, keine Bons.** HUBIplan nimmt beim Verzehrkonto kein Geld an. Damit ist es kein
  elektronisches Aufzeichnungssystem mit Kassenfunktion im Sinne der Kassensicherungsverordnung
  (keine TSE). Ob das für einen Verein so passt, klärt er mit seiner Steuerberatung.
- Nur Mitglieder haben ein Konto; Gäste zahlen weiter an der Kasse.

## Daten

- `TabSettings`: Obergrenze je Konto (leer: ohne) und Einnahme-Kategorie der Rechnungen (leer: die
  der Rechnungen allgemein).
- `TabItem`: Artikel mit Preis, Steuersatz (wie Buchungen: keine, steuerfrei, 7 %, 19 %),
  Reihenfolge und „im Angebot“. Artikel mit Strichen werden nicht gelöscht.
- `TabEntry`: Strich mit Menge, Tag (bis 31 Tage zurück), optional Termin. Bezeichnung, Preis und
  Steuersatz werden beim Eintragen festgehalten. Zurückgenommene Striche bleiben mit Zeitpunkt und
  Person stehen; abgerechnete zeigen auf ihre Rechnung und lassen sich nicht mehr zurücknehmen.

Zeilenschutz je Verein; ein Auslöser prüft, dass Mitgliedschaft, Artikel, Termin und Rechnung
eines Strichs zum selben Verein gehören.

## Rechte

- `tabs.view`: offene Konten und Striche sehen.
- `tabs.edit`: Strichliste (eintragen, zurücknehmen), Artikel und Einstellungen.
- Abrechnen braucht zusätzlich `billing.edit` und das Modul Rechnungen.

Beim Einspielen bekommen Rollen mit `billing.edit` beide Rechte, Rollen mit `billing.view` das
Leserecht. Für den Thekendienst legt der Verein eine eigene Rolle nur mit `tabs.edit` an.

## Obergrenze

Beim Eintragen wird die Mitgliedschaft gesperrt; überschreiten das Offene und die neuen Striche
die Obergrenze, trägt die Strichliste nichts ein.

## Abrechnen

`POST /api/orgs/<id>/tabs/settle/` mit `until` (Stichtag, Vorgabe heute) und optional `members`:
je Mitglied eine festgeschriebene Rechnung über alle offenen Striche bis zum Stichtag, gleiche
Artikel (Bezeichnung, Preis, Steuersatz) in einer Position mit Steuersatz. Mitglieder mit
Lastschriftmandat sind damit im nächsten Lastschriftlauf; die Zahlung bucht wie jede Rechnung.

## Mitgliederbereich und Apps

`GET /api/portal/<Zugang>/tabs/` (nur lesen, siehe [app.md](app.md)); `tabs_enabled` und
`tabs_balance` im Überblick des Mitgliederbereichs.

## Datenschutz

Auskunft: `verzehrkonto.json` mit allen Strichen. Beim Löschen einer Mitgliedschaft werden die
Striche gelöscht; Rechnungen bleiben in den Finanzen. Bei der Vollübernahme kommen Artikel,
Einstellungen und Striche mit.
