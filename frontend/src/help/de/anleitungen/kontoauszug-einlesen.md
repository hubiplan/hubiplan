---
key: guide.bank_statement
titel: Kontoauszug einlesen und zuordnen
modul: finance
rechte: [finance.edit]
routen: [/finanzen/kontoauszuege]
reihe: 110
stichworte: [Kontoauszug, CAMT, Bank, Umsätze, Zuordnung, PayPal, CSV]
---

1. Lade im Online-Banking den Kontoauszug als CAMT.053 herunter (oft „CAMT-Export“, XML oder ZIP).
2. Öffne [Finanzen › Kontoauszüge](/finanzen/kontoauszuege), wähle die Datei und klicke auf **Einlesen**.
3. HUBIplan schlägt für jeden Umsatz vor, wozu er gehört. Prüfe die Vorschläge und klicke auf **Übernehmen**, oder auf **Alle Vorschläge übernehmen**.
4. Für Umsätze ohne Vorschlag wählst du **Rechnung zuordnen** oder **Neue Buchung**.

**PayPal-Konto:** Lege unter [Finanzen › Einrichten › Bankkonten und Kassen](/finanzen/einrichtung/konten) ein Bankkonto „PayPal“ ohne IBAN an. In
PayPal lädst du unter Aktivitäten › Kontoauszüge › Aktivitäten herunterladen die Umsätze als
CSV herunter (nur Euro, nur abgeschlossene Zahlungen werden übernommen). Beim Einlesen wählst du
unter **Konto** das PayPal-Konto. Jede Zahlung kommt mit dem vollen Betrag herein, das
PayPal-Entgelt steht als eigener Umsatz daneben und wird mit einer Ausgabenkategorie (z. B.
Kontoführung) gebucht. Steht die Rechnungsnummer in der Zahlung, schlägt HUBIplan die Rechnung
vor. Die Abbuchung von PayPal auf euer Bankkonto buchst du als Umbuchung.

Für diesen Weg braucht HUBIplan keine Bankzugangsdaten. Ist die Bankanbindung eingeschaltet, kannst du die Umsätze auch [direkt bei der Bank abrufen](/hilfe/umsaetze-abrufen).

![Ausgangspunkt: Kontoauszug einlesen und zuordnen](bild:kontoauszug-einlesen)
