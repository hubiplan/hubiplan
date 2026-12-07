# Bilanz und Kontenrahmen

HUBIplan führt ein Kassenbuch (Zahlungen) und keine doppelte Buchführung. Bilanz und Gewinn- und
Verlustrechnung zum Ende eines Geschäftsjahres werden daraus abgeleitet. Das reicht für die
Rechenschaft des Vorstands und für Vereine, die freiwillig bilanzieren. Wer nach Handels- oder
Steuerrecht bilanzieren muss, gibt den DATEV-Export an die Steuerberatung.

## Kontenrahmen (`finance/kontenrahmen.py`)

- Unter Finanzen › Einrichten › Bankkonten und Kassen wählt der Verein SKR 42 oder SKR 49.
  HUBIplan schlägt je Konto (Kasse, Bank) und je Kategorie ein Sachkonto vor: Stichwörter im
  Namen, Richtung (Einnahme oder Ausgabe), steuerlicher Bereich und Steuersatz. Ohne Treffer
  gilt ein Auffangkonto je Bereich.
- Die Vorschläge werden auf die Sachkontenlänge der Steuerberatung mit Nullen aufgefüllt.
  Übernommen wird nur, was der Verein bestätigt; der DATEV-Export und die Bilanz nutzen
  `Account.datev_account` und `Category.datev_account` wie bisher.
- Die Nummern sind Vorschläge. Besonders im SKR 42 sollte die Steuerberatung die Zuordnung
  einmal prüfen.
- Schnittstelle: `GET /api/orgs/<id>/finance/chart/?skr=SKR42|SKR49`,
  `POST …/finance/chart/` mit `{chart, items: [{type, id, datev_account}]}` (finance.edit,
  Protokoll).

## Bilanz (`finance/balance_sheet.py`)

- Aktiva: Anlagevermögen (Buchwerte aus dem Anlagenverzeichnis, ohne Anlagen „nur Verzeichnis“),
  offene Forderungen und Kontenstände zum Stichtag (`finance/net_assets.py`), aktive
  Rechnungsabgrenzung.
- Passiva: Eigenkapital (Vereinsvermögen, Rücklagen, Jahresergebnis), Rückstellungen,
  Verbindlichkeiten (offene Eingangsrechnungen und Auslagen), passive Rechnungsabgrenzung.
- Das Eigenkapital ist Aktiva minus Schulden; die Bilanz geht daher immer auf.
- GuV: Einnahmen und Ausgaben je Kategorie mit Sachkonto, darunter die Richtigstellung des
  Kassenergebnisses: Anschaffungen von Anlagen gegen Abschreibung und Restbuchwert,
  Veränderung der Forderungen, Verbindlichkeiten, Rückstellungen und Abgrenzungen.
- Weicht das Eigenkapital vom Vorjahr plus Ergebnis plus neu angelegten Anfangsbeständen ab,
  zeigt die Auswertung einen Hinweis (etwa nachträglich geänderte Anfangsbestände oder Anlagen
  ohne Buchung).
- Abschlussposten (`YearEndItem`, Migration finance 0048/0049 mit RLS): Rückstellung, aktive
  und passive Rechnungsabgrenzung je Geschäftsjahr, gelten zum Jahresende und werden im
  Folgejahr aufgelöst. Abgeschlossene Jahre sind gesperrt (`services.ensure_open`).
- Schnittstelle: `GET /api/orgs/<id>/finance/balance-sheet/?jahr=` (finance.view),
  `…/finance/year-end-items/` (Lesen finance.view, Ändern finance.edit).

## Rückweg

Die Migrationen legen nur die Tabelle für Abschlussposten an. Eine Fassung zurück bleibt sie
unbenutzt stehen; übernommene Sachkonten stehen in den bisherigen Feldern.
