---
key: page.finance_cashbook
titel: Finanzen › Kassenbuch
modul: finance
rechte: [finance.view]
routen: [/finanzen/kassenbuch]
stichworte:
  [
    Buchung,
    Beleg,
    Einnahme,
    Ausgabe,
    Kasse,
    Splitbuchung,
    Aufteilen,
    Belegerkennung,
    Foto,
    Kassenbon,
  ]
---

Im Kassenbuch steht jede Einnahme und Ausgabe mit Datum, Konto, Kategorie und Beleg. Buchungen eines abgeschlossenen Zeitraums lassen sich nicht mehr ändern, nur mit einer Gegenbuchung berichtigen. So bleibt das Kassenbuch prüfbar.

Buchen setzt die Zwei-Faktor-Anmeldung voraus. Fehlt sie, zeigt die Seite statt **Neue Buchung** einen Hinweis mit dem Weg zur Einrichtung; ein neues Konto wird nach der ersten Anmeldung einmal direkt dorthin geführt. Lesen geht auch ohne.

Buchungen mit Belegen nur stornieren. Importierte Kontoauszüge bleiben erhalten; unbenötigte Umsätze ignorieren. Gebuchte Kategorien für neue Zuordnungen archivieren und eine neue Kategorie anlegen. Mahnungen behalten ihre archivierte Fassung.

Die Namenssuche unterscheidet nicht zwischen Groß- und Kleinschreibung. Unicode-Schreibvarianten werden vereinheitlicht; „ß“ und „ss“ gelten dabei als gleich. Andere gewählte Filter gelten weiterhin.

Nach einem Wechsel der Auswahl werden die bisherigen Ergebnisse ausgeblendet, bis die neue Abfrage abgeschlossen ist. Falls das Laden fehlschlägt, kannst du mit **Erneut laden** dieselbe Auswahl erneut abfragen.

## Im Einzelnen

Schlägt das Laden der Konten oder Kategorien fehl, bietet **Erneut laden** einen lokalen Wiederholungsweg. Bereits eingegebene Buchungsangaben bleiben bei einer fehlgeschlagenen Aktualisierung erhalten.

Bearbeiten zwei Personen dieselbe Buchung, gilt die zuerst gespeicherte Änderung. Die zweite Person sieht „Die Buchung wurde inzwischen geändert. Bitte neu laden.“ und lädt die Seite neu. Das gilt auch für Löschen, Stornieren und Aufteilen.

**Aufteilen** (Splitbuchung): Gehört eine Zahlung zu mehreren Kategorien oder steuerlichen Bereichen, etwa die Abrechnung des Festwirts mit Getränken, Eintritt und Bandenwerbung, öffne die Buchung und wähle **Aufteilen**. Jeder Teil bekommt Kategorie, Betrag und auf Wunsch Veranstaltung und Text. Zusammen müssen die Teile genau den Betrag ergeben. Jeder Teil wird eine eigene Buchung mit eigener Nummer. Datum, Konto und Empfänger bzw. Zahler gelten für alle Teile, Belege und Kontoumsatz bleiben beim ersten Teil. Aufteilen geht, solange die Buchung nicht festgeschrieben ist und nicht zu einem Storno, einer Quittung, einer Rechnungszahlung oder einer Zuwendung gehört.

**Geschäftspartner**: Beim Feld Empfänger bzw. Zahler stehen eure Geschäftspartner (Verwaltung › Geschäftspartner) zuerst. Wählst du einen aus, wird die Buchung mit ihm verknüpft, und eine leere Kategorie bekommt seine Standardkategorie. Den Namen kannst du trotzdem frei ändern. Ist der Partner als künstlerisch tätig gekennzeichnet, zählt die Ausgabe für die Künstlersozialabgabe.

**Aufwandsvergütung an eine Person**: Zahlt der Verein einer Übungsleiterin oder einem Ehrenamtlichen eine Pauschale, wählst du bei der Ausgabe Übungsleiterfreibetrag oder Ehrenamtspauschale und trägst das Mitglied oder den Empfänger ein. Die Summen je Person stehen unter Finanzen › Pauschalen. Das Feld gibt es mit dem Modul Steuern & Gemeinnützigkeit.

**Umsatzsteuer im Betrag**: Ist der Verein umsatzsteuerpflichtig, wählst du bei Einnahmen und Ausgaben den Steuersatz (19 %, 7 %, steuerfrei oder keine). Der Betrag bleibt brutto; Netto und Steuer rechnet HUBIplan aus. Neue Buchungen übernehmen die Vorgabe der Kategorie (Einrichtung › Kategorien, Spalte **Umsatzsteuer**). Bei gemischt genutzten Ausgaben trägst du unter **Vorsteuer abziehbar (%)** den unternehmerischen Anteil ein. Die Summen stehen unter Finanzen › Steuern › Umsatzsteuer.

**Als Anlage erfassen**: Bei einer Ausgabe ab 250 € übernimmt dieser Knopf Betrag, Datum und Text in das Anlagenverzeichnis (Finanzen › Anlagegüter) und verknüpft die Anlage mit der Buchung.

## Beleg einlesen

**Beleg einlesen (Foto, PDF oder E-Rechnung)**: Bei einer neuen Ausgabe wählst du die Datei, und HUBIplan füllt die Buchung vor. Eine E-Rechnung (XML, ZUGFeRD) wird genau ausgelesen. Bei einem Foto oder einer anderen PDF schlägt die Belegerkennung Betrag, Datum, Lieferant und Rechnungsnummer vor. Sie liest den Text auf dem Server des Vereins, keine Datei geht an fremde Dienste. Die Texterkennung kann sich irren, prüfe deshalb jedes Feld. Konto und Kategorie wählst du selbst. Beim Buchen hängt HUBIplan die Datei als Beleg an.

## Filter und Ansichten

Gesetzte Filter stehen als Chips über der Liste; ein Klick entfernt den Filter. Mit **Als Ansicht merken** legst du eine Auswahl ohne Geschäftsjahr unter einem Namen ab, etwa „Bar ohne Beleg“, und wählst sie in jedem Jahr unter **Ansicht** wieder; das gilt für diesen Browser und dein Konto.
