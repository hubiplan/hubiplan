# Zuschüsse und Fördermittel

Anträge auf Fördermittel mit Stand, Fristen und zahlenmäßigem Verwendungsnachweis. Seite:
Finanzen › Buchen › Zuschüsse (`/finanzen/zuschuesse`), Rechte `finance.view` (lesen) und
`finance.edit` (ändern), Modul `grants` (braucht `finance`, für Vereine und Dachverbände).

## Daten

| Modell | Inhalt |
| --- | --- |
| `finance.Grant` | Vorhaben, Geldgeber, Aktenzeichen, Zweck, Stand (geplant, beantragt, bewilligt, abgelehnt, nachgewiesen, abgeschlossen), Beträge (beantragt, bewilligt, Eigenanteil), Fristen und Daten (Antragsfrist, beantragt am, Bescheid vom, Förderzeitraum, Verwendungsnachweis bis, eingereicht am), Notiz |
| `finance.Booking.grant` | Zuschuss einer Buchung: Einnahme = Auszahlung des Geldgebers, Ausgabe = Verwendung; nicht bei Umbuchungen |

Row-Level Security und ein Wächter-Trigger, der nur Zuschüsse desselben Vereins an einer
Buchung zulässt (Migration `finance/0047`). `finance.Grant` steht im Datenexport
(`datatransfer/tables.py`). Ein Zuschuss mit Buchungen lässt sich nicht löschen.
Die Zuordnung einer Buchung ist wie Veranstaltung und Zweckbindung auch in abgeschlossenen
Jahren änderbar, weil sich keine Beträge ändern.

## Rechnung (`finance/grants.py`)

- Ausgezahlt und ausgegeben: Summe der Einnahmen bzw. Ausgaben mit diesem Zuschuss, ohne
  Stornos und stornierte Buchungen.
- Noch nicht verwendet = ausgezahlt − ausgegeben; noch ausstehend = bewilligt − ausgezahlt.
- Frist: Antragsfrist bei Stand „geplant“, Verwendungsnachweis bei „bewilligt“ ohne
  Einreichungsdatum. 30 Tage vorher erscheint sie unter „Zu erledigen“ (Bereich Finanzen),
  hervorgehoben ab 7 Tagen vorher und bei Überschreitung.
- Verwendungsnachweis: Excel-Datei mit Übersicht, Auszahlungen und Ausgaben (Nummer, Datum,
  Text, Empfänger/Zahler, Kategorie, Belegnummer, Betrag). Den Sachbericht schreibt der Verein.

## API

`/api/orgs/<id>/finance/grants/` (Liste mit Zahlen und Frist, Anlegen), `…/<pk>/` (Ändern,
Löschen), `…/<pk>/bookings/` (Buchungen), `…/<pk>/proof/` (Excel). Ohne Modul: 404.
Buchungen tragen `grant` und `grant_name`.
