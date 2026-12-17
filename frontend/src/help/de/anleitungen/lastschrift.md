---
key: guide.debit_run
titel: Lastschrift erstellen und bei der Bank einreichen
modul: billing
rechte: [billing.edit]
routen: [/finanzen/lastschrift]
reihe: 50
stichworte: [SEPA, Lastschrift, Einzug, Bank, XML, FinTS, einreichen, Vier-Augen-Prinzip]
---

Vorher: Die Gläubiger-ID steht unter Einrichtung › Rechnung & Zahlung, und die Mitglieder haben ein SEPA-Mandat.

1. Öffne [Finanzen › Lastschriften](/finanzen/lastschrift).
2. Prüfe die Liste „Vor dem Lastschriftlauf“, etwa auslaufende Mandate.
3. Wähle das Einzugsdatum und klicke auf die Schaltfläche zum Erstellen der Lastschriften.
4. Reiche den Lauf bei der Bank ein: Ist das Einzugskonto mit einem Bankzugang verbunden, klicke auf **Bei der Bank einreichen**, gib deine PIN ein und gib die Aufträge frei. Sonst lade die Datei herunter und reiche sie im Online-Banking ein. Nie beides, sonst zieht die Bank doppelt ein.
5. Hat die Bank eingezogen, klicke auf **Als eingezogen buchen** und dann auf **Zahlungen buchen**. Die Rechnungen gelten dann als bezahlt.

Das Einzugsdatum muss ein Bankarbeitstag sein: kein Wochenende und keiner der TARGET2-Feiertage (1. Januar, Karfreitag, Ostermontag, 1. Mai, 25. und 26. Dezember). HUBIplan nennt sonst den nächsten Bankarbeitstag.

## Direkt bei der Bank einreichen

Dafür braucht das Einzugskonto einen eingerichteten Bankzugang (siehe „Umsätze direkt bei der Bank abrufen“) und du das Recht, die Kasse zu bearbeiten. Erst- und Folgelastschriften gehen als getrennte Aufträge an die Bank; jeder braucht eine eigene Freigabe. Danach steht am Lauf, wann und von wem er eingereicht wurde, mit der Auftragsnummer der Bank. Ein zweites Einreichen ist gesperrt.

- Die Bank braucht den Auftrag spätestens einen Bankarbeitstag vor dem Einzug.
- Wurde die Datei schon heruntergeladen, fragt HUBIplan nach, ob sie wirklich nicht im Online-Banking eingereicht ist.
- Lehnt die Bank einen der Aufträge ab, bleibt der Rest eingereicht. Reichst du noch einmal ein, gehen nur die fehlenden.
- Firmenlastschriften (B2B) gehen als eigener Auftrag an die Bank. Bietet die Bank das über FinTS nicht an, bleibt dafür die Datei.
- Gebucht wird weiterhin erst mit **Als eingezogen buchen**, wenn das Geld da ist.
- Ist beim Bankzugang „Aufträge nur durch eine zweite Person“ angehakt, reicht jemand anderes den Lauf ein als die Person, die ihn erstellt hat.

![Ausgangspunkt: Lastschrift erstellen und bei der Bank einreichen](bild:lastschrift)
