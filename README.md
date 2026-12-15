# HUBIplan

**Freie, webbasierte Vereinsverwaltung für Vereine jeder Art, von 10 bis 10.000 Mitgliedern.**

HUBIplan ersetzt Excel-Listen, Papierordner und Zettelkasse durch eine gemeinsame Anwendung im
Browser, auf Smartphone, Tablet und Laptop. Mitglieder, Beiträge, Kasse, Termine, Rundschreiben,
Dokumente und die Vereinswebseite liegen an einem Ort, mit klaren Rechten für Vorstand,
Untereinheiten und Mitglieder. Entstanden ist HUBIplan für einen Schützenverein mit vielen
Zügen und seinen Dachverband; alle Funktionen sind aber allgemein gehalten und lassen sich
einzeln ein- und ausschalten.

> **English:** HUBIplan is free (AGPL-3.0-or-later), self-hostable membership management for
> clubs and associations, built with Django, React and PostgreSQL. It targets German clubs
> (SEPA, GoBD-compliant cash book, German donation receipts). Once the operator enables
> it, each user can switch the interface to English; club documents (invoices, letters,
> receipts) and the developer documentation are in German. Issues, questions and security
> reports in English are welcome.

Zu HUBIplan gehören fünf Repositories:

| Repository | Inhalt |
| --- | --- |
| **hubiplan** (dieses) | die Vereinsverwaltung: Backend, Oberfläche, Betrieb |
| [hubiplan-website](https://github.com/hubiplan/hubiplan-website) | öffentliche Vereinswebseiten aus den Daten von HUBIplan |
| [hubiplan-android](https://github.com/hubiplan/hubiplan-android) | Android-App für Mitglieder, Vorstand und Kasse |
| [hubiplan-ios](https://github.com/hubiplan/hubiplan-ios) | App für iPhone und iPad (im Aufbau) |
| [hubiplan-website-product](https://github.com/hubiplan/hubiplan-website-product) | Produktwebseite, die HUBIplan vorstellt (statische Seiten) |

## Inhalt

- [Funktionen](#funktionen)
- [Aufbau](#aufbau)
- [Technik](#technik)
- [Ausprobieren mit Docker](#ausprobieren-mit-docker)
- [Entwicklung](#entwicklung)
- [Selbst betreiben](#selbst-betreiben)
- [Projektstruktur](#projektstruktur)
- [Dokumentation](#dokumentation)
- [Mitwirken](#mitwirken)
- [Sicherheit](#sicherheit)
- [Lizenz](#lizenz)

## Funktionen

Die Funktionen sind in **Module** gegliedert. Die Plattform gibt sie je Verein frei, der Verein
schaltet sie unter Einstellungen › Module ein und aus und kann sie für einzelne Untereinheiten
ausblenden; ein Dachverband kann Module an seine Vereine weitergeben
([docs/module.md](docs/module.md)). Vorlagen beim Anlegen schlagen passende Module vor, etwa für
Schützenverein, Musikverein oder Sportverein. Die Vorlage „Kassenbuch für gemeinnützige Vereine“
nutzt HUBIplan ganz ohne Mitgliederverwaltung, nur mit Kasse, Belegen, Geschäftspartnern und
Rechnungen.

**Mitglieder**
- Online-Mitgliedsantrag: eigenes Beitrittsformular je Verein oder Untereinheit mit Adresse
  und QR-Code, Bestätigung per Mail, Prüfung mit Dublettensuche, Zustimmungen nach Satzung,
  Rückfragen und Aufnahme mit einem Klick
- Mitgliedschaften mit Zeiträumen und selbst definierten Mitgliedsarten (z. B. „an
  Dachverband melden“, „aktiv“, „zählt für die Mitgliedsdauer“)
- Aufnahme mit Dublettenprüfung im Dachverband, Austritt, Wiedereintritt, Wechsel der
  Untereinheit oder des Vereins, Löschfrist; Mitgliedsnummer auf Wunsch automatisch
- Titel (Dr., Prof. … oder frei) in Akte, Anrede und Anschrift; Geburtsdatum freiwillig
- Familien und Haushalte: gemeinsame Anschrift und Post, Familienbeitrag, ein Zahler für
  mehrere Mitglieder, Zugang für Erziehungsberechtigte; Firmen zahlen für ihre Mitarbeiter
- Kündigung im Mitgliederbereich, die der Vorstand bestätigt
- Ermäßigung mit Nachweis (Schüler, Studierende …): Nachweis jährlich hochladen, Frist,
  Erinnerungen und regulärer Beitrag nach Fristablauf
  ([docs/beitragsnachweise.md](docs/beitragsnachweise.md))
- **Organisationen als Mitglieder** (Firmen, Vereine, Behörden): Rechtsform, Ansprechpartner
  mit eigenem Zugang, Rechnungsanschrift, Beitrag nach Größe, Firmenlastschrift (SEPA B2B)
- Zusatzfelder (auch Jahreszeiträume), Mitgliederfotos mit Einwilligung
- Ehrungen, Mitgliedsdauer, Jubiläen und Geburtstage, Mitgliederentwicklung
- Glückwünsche zu Geburtstag und Vereinsjubiläum per App, E-Mail oder Brief, mit Entwurf
  einige Tage vorher und Widerspruch im Mitgliederbereich
- Stichtagsstatistik nach Altersgruppe, Geschlecht, Wohnort und Abteilung (auch mit den
  Altersgruppen des Sportbunds) als PDF, Excel und CSV für Verband und Zuschussanträge
- Würden (z. B. Königinnen und Könige) mit Chronik und Excel-Import, Ämter mit Chronik,
  Vereinschronik als Zeitleiste
- Änderungsmeldungen der Mitglieder, die der Vorstand freigibt
- Mitgliedsausweis mit QR-Code, optional für Google Wallet und Apple Wallet
  (`.pkpass`, [Einrichtung](docs/wallet.md))
- Import aus Excel, Export als Excel und PDF, Datenübernahme als JSON
- Autospeichern, Rückgängig, Papierkorb und Änderungsprotokoll; bearbeiten zwei Personen
  denselben Eintrag, überschreibt die zweite Änderung die erste nicht still, sondern HUBIplan
  zeigt den neuen Stand ([docs/rueckgaengig.md](docs/rueckgaengig.md#gleichzeitiges-bearbeiten))

**Zugänge und Rechte**
- Anmeldung mit E-Mail und Passwort oder mit Passkey (auch in den Apps), Zwei-Faktor-Anmeldung
  (TOTP oder Passkey), Einladungen statt Startpasswörtern; Hinweis-Mail bei jeder Änderung an
  den Anmeldedaten und bei der Anmeldung auf einem unbekannten Gerät, Vorwarnung vor dem
  Sitzungsende
- Pflicht-2FA für jede Rolle mit Rechten (kurze Frist zum Einrichten, in der die
  folgenreichsten Rechte schon ruhen; der eigene Mitgliederbereich geht ohne); heikle Aktionen
  wie vollständige Exporte, Rollen vergeben oder endgültiges Löschen verlangen einen frischen
  Code
- Rollen mit einer Stufe je Bereich („kein Zugriff“, „lesen“, „bearbeiten“) und Zusatzrechten,
  je Einheit; eine Person kann mehrere Rollen haben ([docs/berechtigungen.md](docs/berechtigungen.md))
- „Ansicht als Rolle“: HUBIplan nur lesend so ansehen, wie eine Rolle es sieht, nie mit mehr
  als den eigenen Rechten ([docs/ansicht-als-rolle.md](docs/ansicht-als-rolle.md))
- Nextcloud des Vereins: Anmeldung mit dem HUBIplan-Konto (OpenID Connect), Gruppen laufend
  mit Rollen, Ämtern und Untereinheiten abgeglichen, Termine in Kalendern der Nextcloud
  (CalDAV), Dateien mit Frist je Art ablegen und übernehmen, Videoraum (Talk) am Termin
  ([docs/nextcloud.md](docs/nextcloud.md))
- „Mein Bereich“ für Mitglieder, Arbeitsbereich für Untereinheiten, Zugänge für Kassierer
  und Kassenprüfer; „Zu erledigen“ sammelt offene Punkte aus allen Bereichen; Konten lassen
  sich selbst löschen
- Startseite je Konto selbst zusammenstellen (Blöcke ziehen, Größe wählen, ausblenden), frei
  gewählte Schnellaktionen; Kacheln erscheinen bei Anlass (etwa Konto im Minus, laufende
  Umfrage) oder wahlweise immer oder nie, auch im Mitgliederbereich und in den Apps
  ([docs/startseite-kacheln.md](docs/startseite-kacheln.md)); „Einrichtung (Übersicht)“ zeigt den Stand aller Einrichtungsseiten;
  Schnellsuche im Kopf (Strg+K) findet Mitglieder, Seiten und Termine

**Vereinsleben**
- Kalender für Dachverband, Verein und Untereinheiten mit Serienterminen, Anhängen und
  Sichtbarkeit je Termin (auch „nur Vorstand“, mit eigenem Kalender-Abo für den Vorstand);
  gespeicherte Orte mit Anfahrt und Routenlink; fremde Kalender (Vereinsplaner, iCal)
  übernehmen ([docs/fremde-kalender.md](docs/fremde-kalender.md)); Termine aus dem
  Mailprogramm: Lädt jemand einen Verteiler wie `vorstand@…` ein, legt HUBIplan nach
  Bestätigung den Termin an; Zu- und Absagen gehen auch aus dem Mailprogramm
- Zu- und Absagen (auf Wunsch auch „Vielleicht“) mit Anmeldeschluss, Höchstzahl und
  Begleitpersonen, Teilnehmerlisten; Einladung, Änderung, Erinnerung und Rundschreiben zum
  Termin per E-Mail mit Rückmeldelink ohne Anmeldung, Jahresprogramm als PDF, Kalender-Abo (iCal)
- Anmeldungen mit Teilnahmegebühr: Tarife mit Preisstaffeln, Zusatzleistungen und
  Zusatzfragen, Rechnung und Zahlungsbestätigung, Warteliste, Abmeldefristen mit Stornostaffel
  und Ersatzperson; öffentliche Anmeldung für Nichtmitglieder mit eigener Veranstaltungsseite
  auf der Webseite, Infoschreiben an die Angemeldeten, Sammelanmeldung der Vereine zu Terminen
  des Dachverbands; vor Ort Eintrittskarten mit QR-Code, Einlass und Abendkasse (auch über
  Scan-Links für Helfer und in den Apps), Namensschilder und Teilnahmebescheinigungen.
  Kostenlose Veranstaltungen gehen genauso
- Training und Anwesenheit: abhaken oder per QR-Code selbst einchecken, Auswertung je
  Mitglied; mit Schießsport Schießbuch, Stand nach § 14 WaffG und Bestätigung der
  Schießtermine als PDF ([docs/training.md](docs/training.md))
- Pinnwand für kurze Neuigkeiten mit Fotos im Mitgliederbereich und in den Apps (kein Chat)
- Sammelbestellungen (Vereinskleidung, Festschrift …) mit Größen, Frist und Höchstmengen,
  Summen je Artikel als Excel, Preis und Rechnung freiwillig
- Aufgaben mit Fristen, Serien, Anhängen und Freigaben über Ebenen
  ([docs/aufgaben.md](docs/aufgaben.md))
- Versammlungen und Sitzungen: Einladung mit Tagesordnung, Anträge, Anwesenheit, Protokoll,
  Beschlussbuch und Wahlen, die direkt ins Amt übernommen werden; Anmelden per QR-Code
  und Online-Abstimmung mit gemischten Stimmzetteln bei geheimer Wahl
  ([docs/versammlungen.md](docs/versammlungen.md))
- Umfragen und Meinungsbilder: Termin finden, Essenswahl, freie Fragen, auf Wunsch anonym,
  mit Übernahme der Zusage in den Termin; anonyme Antworten werden gemischt, Ergebnisse auf
  Wunsch erst nach dem Schließen ([docs/umfragen.md](docs/umfragen.md))
- Helferdienste: Schichtpläne mit Selbsteintragung, Kontingenten für Untereinheiten und
  Nachweis geleisteter Dienste ([docs/helferdienste.md](docs/helferdienste.md)); Arbeitsstunden
  mit Ersatzbeitrag je fehlender Stunde im Beitragslauf ([docs/arbeitsstunden.md](docs/arbeitsstunden.md))
- Fristenkalender für Vereinspflichten (Freistellungsbescheid, Kassenprüfung,
  Transparenzregister …) mit Erinnerung an das zuständige Amt, Verlauf und der Aufgabe für das
  Registergericht nach einer Vorstandswahl ([docs/fristenkalender.md](docs/fristenkalender.md))
- Qualifikationen mit Ablaufdatum (Erste Hilfe, Übungsleiter, Einsicht ins Führungszeugnis …),
  Erinnerung vor dem Ablauf und Hinweis bei der Einteilung in Helferdienste
  ([docs/qualifikationen.md](docs/qualifikationen.md))
- Material, Räume und Anlagen mit Standort, Zustand und Verlauf; Belegung mit Anfragen aus
  dem Mitgliederbereich, Buchung für ein Mitglied, Wochen-, Monats- und Jahresansicht,
  Kalender-Abo, Mietpreis am Objekt und Rechnung aus der Buchung
  ([docs/material.md](docs/material.md))
- Musik: Auftritte mit Auftrittsart, Uniform, Besetzung, Verfügbarkeiten und Abrechnung
  (ein Vertrag auch für mehrere Tage), Proben, Programme, feste Instrumentenliste je Einheit und
  ein Notenarchiv mit Katalogimport ([docs/musik.md](docs/musik.md))

**Wettbewerbe und Meldungen**
- Schießen und andere Wettbewerbe mit Einzel- und Zugwertung, Stechen, Vogelschießen mit
  Pfändern, Auszeichnungen, Wanderpokale und Reihen über mehrere Jahre
- Erfassen auch ohne Netz, Standmodus für Tablet und Handy mit eigenem Standzugang,
  Live-Tabellen, Druckvorlagen, Urkunden und Startkarten
- Scheibenkatalog mit Wertung aus dem Trefferpunkt; Treffer antippen oder aus einem Foto der
  Scheibe vorschlagen lassen (das Foto wird nur im Speicher ausgewertet)
- Ergebnisse auf der Vereinswebseite und unter „Meine Ergebnisse“; Statistik mit Teilnahmen
  einschließlich Gästen, Starter aus den Anmeldungen eines Termins
- Meldungen an fremde Veranstalter (Mannschaften, Personen, Angaben) und Ausschreibungen an
  die eigenen Untereinheiten ([docs/wettbewerbe.md](docs/wettbewerbe.md),
  [docs/meldungen.md](docs/meldungen.md))

**Beiträge und Rechnungen**
- Beitragssätze je Mitgliedsart und Altersstufe, Beitragslauf mit Rechnungen an Mitglieder
  und Sammelrechnungen an Untereinheiten, Verbandsbeitrag des Dachverbands
- Anteiliger Beitrag bei Ein- und Austritt im Jahr wählbar: voll, je Monat, Quartal oder
  Halbjahr
- Rechnungen als PDF mit QR-Code, Versand per E-Mail, Mahnstufen; ohne Mitglieder-Modul
  gehen Rechnungen an Geschäftspartner
- SEPA-Lastschrift mit Mandaten, Lastschriftdatei (pain.008) und Vorabankündigung
- Rechnungen und Stornorechnungen als eigener Beleg
- Leistungsrechnungen an Geschäftspartner, E-Rechnungen (XRechnung, ZUGFeRD) erstellen und
  empfangen, Beitragsrechnungen als XRechnung an Mitglieder mit Leitweg-ID
  ([docs/e-rechnungen.md](docs/e-rechnungen.md)); Rechnungspostfach je Einheit, aus dem
  HUBIplan E-Rechnungen selbst abholt und im Hintergrund prüft; gewöhnliche Rechnungen (PDF,
  Foto) lassen sich dort auch ohne Buchung ablegen
- Belegerkennung: aus Foto oder PDF schlägt HUBIplan Betrag, Datum und Lieferant vor, lokal auf
  dem eigenen Server ohne fremde Dienste ([docs/belegerkennung.md](docs/belegerkennung.md))

**Geschäftspartner**
- Lieferanten, Dienstleister, Kunden, Sponsoren, Behörden und andere außerhalb der
  Mitgliederliste mit Ansprechpartnern, Zusatzfeldern, Bankverbindung und Excel-Import/-Export
- Vorschlag des Partners im Rechnungseingang und im Kassenbuch, Bestätigung bei geänderter IBAN
- Sponsoring mit Leistung und Gegenleistung, Verträge mit Kündigungsfrist und Erinnerung,
  Serienbrief und Verteiler ([docs/geschaeftspartner.md](docs/geschaeftspartner.md))

**Kasse, Steuern und Gemeinnützigkeit**
- Kasse mit Konten, Kategorien (mit Vorlagen), Splitbuchungen, Belegen, Projekten und eigenem
  Geschäftsjahr; Kontoauszüge (CAMT.053) werden eingelesen und offenen Posten zugeordnet
  ([docs/kontoauszug.md](docs/kontoauszug.md)); auf Wunsch holt HUBIplan die Umsätze über
  FinTS direkt bei der Bank, die PIN wird nicht gespeichert
  ([docs/bankanbindung.md](docs/bankanbindung.md))
- Auslagen erstatten: Mitglieder melden Ausgaben mit Belegfoto (auch in der App), die Kasse
  prüft, gibt frei (Vier-Augen-Regel) und zahlt bar, per GiroCode oder als Sammelüberweisung
  aus; Verzicht als Aufwandsspende ([docs/auslagen.md](docs/auslagen.md))
- Digitale Quittungen mit Unterschrift auf dem Display, Zählprotokoll, DATEV-Export,
  ZIP-Export für die Prüfung nach GoBD
  ([Verfahrensdokumentation](docs/verfahrensdokumentation-kasse.md))
- Kassenprüfung als Ablauf: Prüfauftrag, Stichproben, Kontenabgleich, Prüfbericht
- Haushaltsplan: Plan und Ist je Kategorie und Untereinheit, als PDF und Excel
  ([docs/haushaltsplan.md](docs/haushaltsplan.md))
- Kassenbericht, Jahresabschluss mit Sperre, Vermögensübersicht, Anlagenverzeichnis mit
  Abschreibung
- Steuerliche Auswertung nach den vier Bereichen eines gemeinnützigen Vereins mit
  Freigrenzen-Ampel, Umsatzsteuer und Kleinunternehmerregelung; Rücklagen mit Höchstbetrag,
  zweckgebundene Spenden und Mittelverwendungsrechnung
- Übungsleiterfreibetrag und Ehrenamtspauschale, Künstlersozialabgabe als Meldevorlage
- Zuwendungsbestätigungen nach amtlichem Muster und vereinfachter Zuwendungsnachweis
  ([docs/zuwendungen.md](docs/zuwendungen.md))

**Kommunikation und Dokumente**
- Rundschreiben als E-Mail, Serienbrief, Mitteilung im Mitgliederbereich oder Push in die App
- Mailverteiler, Postausgang mit Versand über SMTP
- Briefbogen und Word-Briefvorlage je Einheit, gestaltbar mit Linienfarbe, Schriften, eigenem
  Logo und Namen im Briefkopf
- Dokumentenablage mit Ordnern und Rechten, Satzung mit allen Fassungen
- Impressum und Datenschutzhinweise je Einheit

**Webseite und App**
- Inhalte der Vereinswebseite (Startseite, Textseiten und Seiten der Untereinheiten aus
  Abschnitten, Texte, Bilder und Alben mit Bildnachweis, Chronik, Würdenträger, Belegung,
  Veranstaltungsseiten mit Anmeldung, eigene Beiträge unter „Aktuelles“ mit Seite je Beitrag
  und Archiv, Beiträge von Instagram und Facebook mit Likes und Kommentaren) mit Entwurf,
  Vorschau und Veröffentlichen; wie Namen erscheinen, legt der Verein je Bereich fest (z. B.
  „V. Nachname“)
- Gestaltung über Designpakete, auch je Untereinheit ([docs/designpakete.md](docs/designpakete.md)),
  Feinabstimmung mit Reglern statt CSS, nach Bereichen der Webseite gegliedert, mitgelieferte
  Schriften zur Auswahl (ohne fremde Server), Titelfoto als Bühne oder Karussell, Vorschau
  als Handy, Tablet und Bildschirm, die letzten fünf Fassungen zum Zurückholen
- Erscheinungsbild je Einheit mit Farbpalette, Verläufen und eigenem Logo für den Dunkelmodus
- öffentliche, versionierte Schnittstelle für
  [hubiplan-website](https://github.com/hubiplan/hubiplan-website)
- Schnittstelle für die Apps ([Android](https://github.com/hubiplan/hubiplan-android),
  [iOS](https://github.com/hubiplan/hubiplan-ios)): Verbinden per QR-Code, Geräteschlüssel
  je Gerät, Push über Web-Push/UnifiedPush und als verschlüsseltes Wecksignal über Apple
  (APNs); Mindestversion der App je Plattform ([docs/app.md](docs/app.md)); auch Konten mit
  Rolle, aber ohne Mitgliederbereich verbinden sich und bekommen die Verwaltung samt Push für
  „Zu erledigen“; gemeinsame
  Gestaltung „Frisch mobil“ beider Apps mit Tablet- und iPad-Ansichten
  ([docs/app-gestaltung.md](docs/app-gestaltung.md))
- KI-Schnittstelle (Model Context Protocol): KI-Assistenten durchsuchen die Hilfe ohne
  Anmeldung; mit Anmeldung und Zusatzrecht lesen sie die Webseite der Einheit und bearbeiten
  Texte, Startseite, Menü, Gestaltung und Chronik als Entwurf, ändern auf Nachfrage
  Erscheinungsbild und Briefbogen und legen Beiträge für soziale Medien als Entwurf ab;
  veröffentlichen kann nur ein Mensch ([docs/mcp.md](docs/mcp.md))
- API für andere Programme: Der Vorstand gibt etwa der Software des Dachverbands oder einer
  eigenen Webseite einen Schlüssel, mit dem sie ausgewählte Daten liest (Einheit, Termine,
  Mitgliederzahlen ohne Personen, Vorstand, Veröffentlichtes); mit Ablaufdatum, Grenzen und
  OpenAPI-Beschreibung. Verbandsmeldung, Mitglieder, Ehrungen und Qualifikationen nur mit
  benanntem Empfänger und bestätigter Rechtsgrundlage, mit Abrufprotokoll; Benachrichtigungen
  bei Änderungen (Webhooks). Schreiben nur mit eigens angekreuzten Bereichen: Termine,
  Wettbewerbsergebnisse, Anwesenheit, Rundschreiben als Entwurf, Änderungen an Mitgliedern nur
  als Vorschlag; dazu die Prüfung von Mitgliedsausweisen. Jede Instanz beschreibt die
  Aufrufe lesbar unter `/api/partner/v1/docs/` ([docs/api.md](docs/api.md))

**Datenschutz**
- vertrauliche Felder (Kontaktdaten, Geburtsdatum, Bankverbindungen, SEPA-Mandate,
  Zusatzfelder), private Dateien, Änderungsprotokoll und Postausgang liegen verschlüsselt
  mit einem Schlüssel je Verein ([docs/betrieb.md](docs/betrieb.md#verschlüsselung-der-daten))
- Mandantentrennung zusätzlich in der Datenbank (Row-Level Security), Kasse und Protokoll
  dort schreibgeschützt; Einwilligungen für Fotos und Veröffentlichung, Löschfristen
  ([docs/aufbewahrung.md](docs/aufbewahrung.md)); Einheiten werden zweistufig gelöscht,
  endgültig erst nach Ablauf der Aufbewahrungsfristen
- Auskunft nach Art. 15 DSGVO mit allen Daten einer Person und ihres Kontos, Widerspruch gegen
  die Nennung des Namens in allen öffentlichen Ausgaben, Foto-Einwilligung für Minderjährige;
  verwaiste Konten werden nach 90 Tagen bereinigt
- Datenschutz-Werkzeuge: Verzeichnis der Verarbeitungstätigkeiten (Art. 30 DSGVO) aus den
  eingeschalteten Modulen, Auftragsverarbeiter aus den Geschäftspartnern, Datenpannen mit
  72-Stunden-Frist
- Wechsel der Datenschlüssel im laufenden Betrieb; Köderdaten (erfundene Mitglieder), deren
  Benutzung Alarm auslöst; Browser melden Verstöße gegen die Inhaltsrichtlinie (CSP) an die
  eigene Instanz ([docs/betrieb.md](docs/betrieb.md))

**Sprache, Hilfe und Lernhilfen**
- Oberfläche, Hinweis-Mails und Push auf Deutsch oder Englisch, je Benutzer wählbar, sobald
  der Betreiber Englisch freischaltet (`HUBIPLAN_LANGUAGES=de,en`,
  [docs/uebersetzung.md](docs/uebersetzung.md))
- Oberfläche im Design „Frisch“ mit Schrift Inter (liegt in der Anwendung, keine fremden
  Server), alle Seiten auch im Dunkelmodus: links die Bereichsleiste (vorgegeben Start,
  Mitglieder, Untereinheiten, Planung, Kommunikation, Webseite, Vereinsleben, Finanzen,
  Einstellungen; je Einheit frei anzuordnen unter Einstellungen › Menü, auch für die Apps),
  daneben das einklappbare Bereichsmenü; oben Schnellsuche, „Neu“ und „Zu erledigen“; wer auch
  Mitglied ist, wechselt zwischen den Sichten „Mein Verein“ und „Verwaltung“. Dichte „Kompakt“,
  stehende Tabellenköpfe, Suche, Sortieren, Filterchips und gemerkte Ansichten für lange Listen
- Hilfe-Seite mit Suche (auch nach Synonymen), Anleitungen nach Anlass mit Bildschirmfotos,
  „Hilfe zu dieser Seite“ (Taste `?`) und Rückmeldung „Hat das geholfen?“
  ([docs/hilfe.md](docs/hilfe.md))
- Erklärungen und Glossar direkt in der Oberfläche, Prüflisten für wiederkehrende Aufgaben
  ([docs/lernhilfen.md](docs/lernhilfen.md)); barrierearm bedienbar

## Aufbau

Eine Installation (Instanz) von HUBIplan ist mandantenfähig: eine Anwendung, eine Datenbank,
viele Organisationen.

| Ebene | Aufgabe |
| --- | --- |
| **Plattform** | die Instanz; legt Dachverbände und Vereine an, schaltet Module frei, sieht im Normalbetrieb keine Mitgliedsdaten |
| **Dachverband** (optional) | eigener Vorstand; sieht Daten seiner Vereine nur, soweit die Plattform das freigibt |
| **Verein** | verwaltet seine Mitglieder selbst, gehört höchstens einem Dachverband an |
| **Untereinheiten** | frei verschachtelbar (Abteilungen, Züge, Gruppen …); die Bezeichnung legt jeder Verein selbst fest |

Alle Einheiten sind vom selben Typ; Schalter legen fest, was eine Einheit kann (eigene
Mitglieder, Kasse, Rechnungen, Zugänge, Webseite). Jede Einheit hat eigene Rollen und ein
eigenes Erscheinungsbild (Farben, Logo oder Wappen). Die Trennung der Mandanten sichert neben
der Anwendung auch PostgreSQL Row-Level Security ab.

**Eigener Auftritt der Instanz:** Name, Farben, Logo und Symbol der Instanz sind einstellbar
und erscheinen auch in den Mails. Eine Einheit kann zusätzlich eigene Adressen bekommen, unter
denen Anmeldeseite und Mail-Links ihr Erscheinungsbild tragen
([docs/betrieb.md](docs/betrieb.md#weitere-adressen-je-einheit)).

**Verbund (optional):** Ein Verein kann auf einer anderen HUBIplan-Instanz laufen als sein
Dachverband. Die Instanzen koppeln sich mit einem Einmalcode und tauschen nur freigegebene
Daten aus, Ende-zu-Ende verschlüsselt und signiert ([docs/verbund.md](docs/verbund.md)).

```text
Browser ──HTTPS──> Caddy ──> Oberfläche (React, statisch)
                        └──> Backend (Django REST) ──> PostgreSQL
                                     └── Celery-Worker und Zeitplan ──> Redis
Vereinswebseite ──> /api/public/site/v1/      Apps (Android, iOS) ──> /api/app/v1/
Andere Programme ──> /api/partner/v1/          KI-Assistenten ──> MCP
```

Die Oberfläche spricht ausschließlich über die REST-API mit dem Backend.

## Technik

| Teil | Technik |
| --- | --- |
| Backend (`backend/`) | Python 3.13, Django 5.2 LTS, Django REST Framework, drf-spectacular (OpenAPI), django-allauth (Anmeldung, 2FA, Passkeys) |
| Frontend (`frontend/`) | React 19, TypeScript, Vite, Node.js 24 |
| Datenbank | PostgreSQL 18 mit Row-Level Security |
| Hintergrund-Jobs | Celery mit Redis 8 |
| Dateien | openpyxl (Excel), reportlab und pypdfium2 (PDF), Pillow (Bilder), Verovio (Notensatz) |
| Scheibenauswertung | OpenCV (ohne Oberfläche) und NumPy |
| Betrieb | Docker Compose, Caddy (HTTPS), gunicorn |

## Ausprobieren mit Docker

Voraussetzung: Docker mit Compose-Plugin (z. B. [Docker Desktop](https://www.docker.com/products/docker-desktop/)).

```bash
git clone https://github.com/hubiplan/hubiplan.git
cd hubiplan
docker compose up --build
```

Beim ersten Start werden die Images gebaut und die Datenbank angelegt. In einem zweiten
Terminal Demodaten anlegen (Dachverband und Verein mit 14 Zügen, rund 180 erfundene
Mitglieder, Demo-Webseite):

```bash
docker compose exec backend python manage.py seed_testdata --password <eigenes-Passwort>
```

Danach unter http://localhost:5173 anmelden, z. B. als `vorstand@hubertus-grimlinghausen.test`
mit dem gewählten Passwort. Weitere Demozugänge: [docs/testserver.md](docs/testserver.md#demodaten).
Zwei weitere erfundene Vereine legen `seed_demoverein` (Schützenverein Musterstadt) und
`seed_demokapelle` (Musikkapelle Musterdorf) an.
Einen eigenen Administrator legt `docker compose exec backend python manage.py createsuperuser` an.

| Adresse | Inhalt |
| --- | --- |
| http://localhost:5173 | Oberfläche |
| http://localhost:8000/api/docs/ | API-Dokumentation (OpenAPI, nur angemeldet; im Serverbetrieb aus) |
| http://localhost:8000/admin/ | Django-Admin (standardmäßig aus, `DJANGO_ADMIN_ENABLED=true`, nur mit Zwei-Faktor-Anmeldung) |

Änderungen in `backend/` und `frontend/src/` werden ohne Neustart übernommen. Ohne weitere
Angaben gelten Standardwerte für die Entwicklung; zum Anpassen `.env.example` nach `.env`
kopieren (die `.env` wird nie eingecheckt).

> Das Postgres-Passwort wird nur beim allerersten Start übernommen. Wer es später ändert,
> muss die Datenbank neu anlegen: `docker compose down -v` (löscht alle lokalen Daten).

## Entwicklung

**Backend ohne Docker** (Python 3.12 oder neuer; Datenbank und Redis z. B. mit
`docker compose up postgres redis`):

```bash
cd backend
python -m venv .venv
source .venv/bin/activate        # Windows: .venv\Scripts\activate
pip install --require-hashes --no-deps -r requirements-dev.txt
export DJANGO_DEBUG=true
export DATABASE_URL=postgres://hubiplan:hubiplan@localhost:5432/hubiplan
python manage.py migrate
python manage.py runserver
celery -A config worker --loglevel=info --pool=solo   # eigenes Terminal
```

Maßgeblich ist PostgreSQL, denn die Row-Level Security gibt es nur dort.

**Frontend ohne Docker** (Node.js 24):

```bash
cd frontend
npm install
npm run dev          # spricht das Backend auf Port 8000 an (anderes Ziel: BACKEND_URL)
```

**Prüfungen** während der Entwicklung:

```bash
cd backend && ruff check . && ruff format --check .
cd frontend && npm run typecheck && npm run lint && npm run format:check
```

**Vollständiger Test** vor jedem Merge und jedem Ausrollen (Linux oder WSL mit Docker):

```bash
scripts/test.sh <commit>                 # Backend (ruff, pip-audit, pytest gegen PostgreSQL 18) und Frontend (tsc, oxlint, Prettier, Vitest)
BACKUP_TEST=1 scripts/test.sh <commit>   # zusätzlich Backup und Rücksicherung
```

Das Skript prüft nur den eingecheckten Stand (`git archive`) in Wegwerf-Containern und
vermerkt einen grünen Stand als getestet; nur solche Stände rollt `deploy/deploy.sh` aus.
Damit sich mehrere Testläufe auf einem Rechner nicht gegenseitig ausbremsen, holt es sich
über [`scripts/testplatz.sh`](scripts/testplatz.sh) einen Testplatz; Plätze und Kerne stellt
jeder Rechner lokal ein. Während der Lauf wartet, findet `scripts/vorpruefung.sh` die
häufigsten Fehler in Sekunden. Tests laufen nie auf einem Server. GitHub Actions gibt es nur
zum Starten von Hand.

**Pull Requests** werden über den Merge-Zug getestet und gemergt: `scripts/zug.sh <PR>`
mischt den PR auf den neuesten main, testet genau diesen Stand und nennt bei Grün die PRs in
der Reihenfolge, in der sie zu mergen sind; main ist danach ohne eigenen Lauf ausrollbar
([docs/testserver.md](docs/testserver.md#merge-zug-regel-für-alle-threads-in-hubiplan)).

## Selbst betreiben

HUBIplan läuft auf jedem Linux-Server mit Docker und Compose-Plugin. Ausgerollt wird von
einem Rechner mit dem Repository per SSH:

```bash
scripts/test.sh <commit>
DEPLOY_HOST=root@hubiplan.example.org SITE_HOST=hubiplan.example.org deploy/deploy.sh <commit>
```

- Das Skript überträgt den eingecheckten Stand, baut die Images auf dem Server und startet
  alles neu. Schlägt der Start fehl, geht es automatisch zur vorigen Fassung zurück.
- Ausgerollt werden nur Stände, deren Quellcode öffentlich erreichbar ist, damit der Link
  unter „Lizenzen“ immer stimmt (AGPL § 13).
- Beim ersten Ausrollen entsteht auf dem Server eine `.env` mit zufälligen Geheimnissen
  (Vorlage [.env.server.example](.env.server.example)). Sie verlässt den Server nie;
  Passphrase und Schlüssel für Backups und 2FA unbedingt zusätzlich sicher verwahren.
- Caddy holt das HTTPS-Zertifikat selbst. Läuft auf dem Server schon ein Webserver, startet
  `HUBIPLAN_HINTER_PROXY=1` Caddy nur lokal auf `WEB_PORT` hinter diesem
  ([docs/echtbetrieb.md](docs/echtbetrieb.md), Beispiel mit HestiaCP).
- Mit Anmeldung als normaler Benutzer und `sudo`: `DEPLOY_SUDO=1`.

Releases heißen `JJJJ.MM.N`, sind signiert und stehen mit ihren Änderungen in
[CHANGELOG.md](CHANGELOG.md) ([docs/releases.md](docs/releases.md)). Wer möchte, spielt neue
Releases aus der Oberfläche heraus ein; ein Aktualisierer auf dem Server prüft vorher die
Signatur ([Selbstupdate](docs/betrieb.md#selbstupdate), standardmäßig aus). Jedes Ausrollen
behält einen Rückweg zur vorigen Fassung (`deploy/zurueck.sh`).

Im Betrieb laufen die Dienste `web` (Caddy), `backend` (gunicorn), `worker` und `beat`
(Celery, tägliche Jobs zu festen Uhrzeiten mit sichtbarem letztem Lauf), `backup` (tägliches,
mit age verschlüsseltes Backup mit Rücksicherungstest und auf Wunsch einem zweiten Ort, der
gegen Löschen vom Server geschützt werden kann), `postgres` und `redis`. Die Container laufen schreibgeschützt und ohne Zusatzrechte; die
Anwendung nutzt keinen Datenbank-Superuser. Geheimnisse, Backups, Rücksicherung, E-Mail,
Virenprüfung, Alarm-Mails und Updates: [docs/betrieb.md](docs/betrieb.md).

Wer HUBIplan für andere betreibt, beachtet die AGPL: Jede Instanz verlinkt unter „Lizenzen“
(Fußzeile) den Quellcode genau der laufenden Fassung. Wer HUBIplan verändert, muss den
geänderten Quellcode genauso anbieten.

## Projektstruktur

```text
backend/
  locale/          englische Texte des Backends
  config/          Einstellungen, URLs, Celery
  core/            Health-Check, CSRF, /api/me/, Row-Level Security, Verschlüsselung, Dateiprüfung
  accounts/        Benutzerkonten (E-Mail als Login), 2FA-Pflicht, Passkeys
  organizations/   Plattform und Einheiten, Impressum
  access/          Rollen und Rechte, Modulverzeichnis
  oidc/            Anmeldedienst (OpenID Connect) für die Nextcloud
  admission/       Online-Mitgliedsantrag (Beitrittsformular)
  members/         Mitglieder (Personen und Organisationen), Mitgliedschaften, Mitgliedsarten, Jubiläen
  customfields/    Zusatzfelder
  honors/          Würden und Chronik
  cards/           Mitgliedsausweise mit QR-Code
  exchange/        Import und Export (Excel, PDF)
  datatransfer/    Datenübernahme als JSON
  datakeys/        Wechsel der Datenschlüssel
  demodaten/       erfundene Demovereine (seed_testdata, seed_demoverein, seed_demokapelle)
  changes/         Rückgängig und Papierkorb
  audit/           Änderungsprotokoll
  portal/          Mitgliederbereich, Bereich für Untereinheiten, Anmeldelinks
  billing/         Beiträge, Beitragsläufe, Rechnungen, E-Rechnungen, Rechnungspostfach, SEPA, Geschäftspartner
  feeproofs/       Ermäßigung mit Nachweis (Beitragsnachweise)
  finance/         Kasse, Quittungen, Kassenprüfung, Steuern, Rücklagen, Anlagen, Zuwendungen, GoBD-Export
  expenses/        Auslagen erstatten
  events/          Termine, Zu- und Absagen, Kalender-Abos, Termine aus dem Mailprogramm
  training/        Training und Anwesenheit, Schießbuch
  pinboard/        Pinnwand
  orders/          Sammelbestellungen
  greetings/       Glückwünsche zu Geburtstag und Jubiläum
  hometiles/       Kacheln der Startseite
  privacy/         Datenschutz-Werkzeuge (Verarbeitungsverzeichnis, Auftragsverarbeiter, Datenpannen)
  registrations/   Anmeldungen mit Teilnahmegebühr, Eintrittskarten, Einlass
  places/          gespeicherte Orte mit Anfahrt
  competitions/    Wettbewerbe, Standmodus, Scheiben und Fotoerkennung, Urkunden
  entries/         Meldungen und Ausschreibungen
  circulars/       Rundschreiben
  letterhead/      Briefbogen und Word-Briefvorlage
  documents/       Dokumentenablage
  statutes/        Satzungen
  outbox/          Postausgang
  website/         Webseite: Inhalte, öffentliche Schnittstelle, Kontaktformular, Social Media
  peering/         Verbund mit anderen Instanzen
  mcpserver/       KI-Schnittstelle (Model Context Protocol)
  partnerapi/      API für andere Programme (/api/partner/v1/)
  devices/         App-Geräte, Push, Schnittstelle /api/app/v1/
  pushgateway/     eigenständiges Push-Gateway (Google für die Play-Fassung, Apple für iOS)
  todos/           Aufgaben
  meetings/        Versammlungen, Protokolle, Beschlussbuch
  helpers/         Helferdienste und Schichtpläne
  obligations/     Fristenkalender für Vereinspflichten
  qualifications/  Qualifikationen mit Ablaufdatum
  surveys/         Umfragen und Meinungsbilder
  materials/       Material, Räume und Anlagen
  bookings/        Belegung und Anfragen
  music/           Musik: Auftritte, Besetzung, Proben, Notenarchiv
  tests/           pytest
frontend/
  src/api/         Aufrufe ans Backend
  src/components/  gemeinsame Bausteine, Layout mit Navigation
  src/pages/       Seiten, nach Bereichen gegliedert
  src/help/        Hilfe: Anleitungen und Seitenhilfen (Markdown, de/en)
  src/learning/    Lernhilfen und Glossar
  src/i18n/        englische Texte der Oberfläche
  src/theme/       Farben und Logo als CSS-Variablen
  lizenzen/        erzeugt die Lizenzliste der Browser-Bibliotheken
deploy/            Caddy, Ausrollen und Rückweg, Servereinrichtung, Backup, Aktualisierer, HestiaCP-Vorlagen
scripts/           test.sh (vollständiger Test), zug.sh (Merge-Zug), vorpruefung.sh, testplatz.sh (Testplätze), hilfe-bilder.sh (Bilder der Hilfe), pakete-sperren.sh, sicherheitspruefung.sh, release.sh
docs/              Betrieb und Beschreibungen einzelner Bereiche
```

## Dokumentation

| Datei | Inhalt |
| --- | --- |
| [docs/konzept.md](docs/konzept.md) | Konzept in Kurzfassung: Ebenen, Rollen, Mitgliedschaften |
| [docs/architektur.md](docs/architektur.md) | Aufbau von Server und Web-Oberfläche, Schichten, Regeln für neuen Code |
| [docs/begriffe.md](docs/begriffe.md) | Begriffe in Oberfläche, App und Hilfe |
| [docs/module.md](docs/module.md) | Module: Freigabe, Einschalten, Vorlagen |
| [docs/berechtigungen.md](docs/berechtigungen.md) | Rollen: Bereiche mit drei Stufen, Zusatzrechte |
| [docs/betrieb.md](docs/betrieb.md) | Dienste, Geheimnisse, Backups, Mail, Updates, Notfall |
| [docs/echtbetrieb.md](docs/echtbetrieb.md) | Betrieb hinter einem vorhandenen Webserver (HestiaCP) |
| [docs/testserver.md](docs/testserver.md) | Testserver, Testplätze, Demodaten |
| [docs/releases.md](docs/releases.md) | Versionen, Releases, Changelog, Rollout-Protokoll |
| [docs/versionen.md](docs/versionen.md) | Schnittstellen, `features`, Verträglichkeit von Webseite und App |
| [docs/sicherheitspruefung.md](docs/sicherheitspruefung.md) | Sicherheitsprüfung |
| [docs/ansicht-als-rolle.md](docs/ansicht-als-rolle.md) | Ansicht als Rolle |
| [docs/verbund.md](docs/verbund.md) | Verbund mit anderen Instanzen |
| [docs/nextcloud.md](docs/nextcloud.md) | Anmeldung an der Nextcloud mit dem HUBIplan-Konto |
| [docs/app.md](docs/app.md) | Schnittstelle für die Apps (Android, iOS), Push |
| [docs/app-gestaltung.md](docs/app-gestaltung.md) | Gestaltung der Apps („Frisch mobil“) |
| [docs/startseite-kacheln.md](docs/startseite-kacheln.md) | Kacheln der Startseite bei Anlass |
| [docs/mcp.md](docs/mcp.md) | KI-Schnittstelle (Model Context Protocol) |
| [docs/api.md](docs/api.md) | API für andere Programme (Schlüssel, Bereiche, OpenAPI), offene Daten der Webseite |
| [docs/kontoauszug.md](docs/kontoauszug.md) | Kontoauszüge (CAMT.053) einlesen |
| [docs/bankanbindung.md](docs/bankanbindung.md) | Bankanbindung (FinTS): Umsätze direkt bei der Bank abrufen, Einrichtung für Betreiber |
| [docs/geschaeftspartner.md](docs/geschaeftspartner.md) | Geschäftspartner, Sponsoring, Verträge |
| [docs/e-rechnungen.md](docs/e-rechnungen.md) | Leistungsrechnungen, E-Rechnungen, Rechnungspostfach |
| [docs/kostenaufteilung.md](docs/kostenaufteilung.md) | Kosten aufteilen: Gesamtbetrag als Rechnung je Mitglied |
| [docs/belegerkennung.md](docs/belegerkennung.md) | Belegerkennung: Vorschläge aus Foto oder PDF, lokal |
| [docs/verfahrensdokumentation-kasse.md](docs/verfahrensdokumentation-kasse.md) | Verfahrensdokumentation Kasse und Quittungen (GoBD) |
| [docs/haushaltsplan.md](docs/haushaltsplan.md) | Haushaltsplan: Plan und Ist |
| [docs/auslagen.md](docs/auslagen.md) | Auslagen erstatten |
| [docs/arbeitsstunden.md](docs/arbeitsstunden.md) | Arbeitsstunden mit Ersatzbeitrag |
| [docs/beitragsnachweise.md](docs/beitragsnachweise.md) | Ermäßigung mit Nachweis (Beitragsnachweise) |
| [docs/aufbewahrung.md](docs/aufbewahrung.md) | Aufbewahrung und Löschung je Datenart (Rechtsgrundlage, Fristbeginn) |
| [docs/zuwendungen.md](docs/zuwendungen.md) | Zuwendungsbestätigungen |
| [docs/rueckgaengig.md](docs/rueckgaengig.md) | Autospeichern, Rückgängig, Papierkorb |
| [docs/rundschreiben.md](docs/rundschreiben.md) | Rundschreiben |
| [docs/aufgaben.md](docs/aufgaben.md) | Aufgaben |
| [docs/fremde-kalender.md](docs/fremde-kalender.md) | Fremde Kalender (Vereinsplaner, iCal) |
| [docs/versammlungen.md](docs/versammlungen.md) | Versammlungen, Protokolle, Beschlussbuch |
| [docs/umfragen.md](docs/umfragen.md) | Umfragen und Meinungsbilder |
| [docs/helferdienste.md](docs/helferdienste.md) | Helferdienste und Schichtpläne |
| [docs/training.md](docs/training.md) | Training und Anwesenheit, Schießnachweis |
| [docs/fristenkalender.md](docs/fristenkalender.md) | Fristenkalender für Vereinspflichten |
| [docs/qualifikationen.md](docs/qualifikationen.md) | Qualifikationen mit Ablaufdatum |
| [docs/material.md](docs/material.md), [docs/konzept-materialverwaltung.md](docs/konzept-materialverwaltung.md) | Material, Räume, Anlagen und Belegung |
| [docs/musik.md](docs/musik.md) | Musik: Auftritte, Besetzung, Proben, Notenarchiv |
| [docs/briefvorlage.md](docs/briefvorlage.md) | Briefbogen und Briefvorlage |
| [docs/dokumente.md](docs/dokumente.md) | Dokumentenablage und Satzung |
| [docs/wettbewerbe.md](docs/wettbewerbe.md) | Wettbewerbe, Standmodus, Scheiben und Fotoerkennung |
| [docs/meldungen.md](docs/meldungen.md) | Meldungen und Ausschreibungen |
| [docs/ehrungen.md](docs/ehrungen.md), [docs/wuerden.md](docs/wuerden.md), [docs/aemter.md](docs/aemter.md) | Ehrungen, Würden, Ämter |
| [docs/impressum.md](docs/impressum.md) | Impressum und Datenschutzhinweise |
| [docs/social-media-beitraege.md](docs/social-media-beitraege.md) | Social-Media-Beiträge auf der Webseite |
| [docs/designpakete.md](docs/designpakete.md) | Designpakete der Vereinswebseite |
| [docs/wallet.md](docs/wallet.md) | Mitgliedsausweis in Google Wallet und Apple Wallet |
| [docs/recovery-widerruf.md](docs/recovery-widerruf.md) | Passwort- und 2FA-Wechsel, Wiederherstellung |
| [docs/hilfe.md](docs/hilfe.md) | Hilfe: Anleitungen, Seitenhilfen, Bildschirmfotos |
| [docs/lernhilfen.md](docs/lernhilfen.md) | Lernhilfen, Glossar, Prüflisten |
| [docs/uebersetzung.md](docs/uebersetzung.md), [docs/glossar-en.md](docs/glossar-en.md) | Deutsch und Englisch, Begriffe |
| [docs/ui-rueckmeldungen.md](docs/ui-rueckmeldungen.md) | Rückmeldungen nach Aktionen in der Oberfläche |
| [docs/lizenzen.md](docs/lizenzen.md) | Lizenzen der Abhängigkeiten, Pflichten bei der Weitergabe |

## Mitwirken

Fehlermeldungen, Ideen und Pull Requests sind willkommen. Wie das geht und unter welchen
Bedingungen Beiträge aufgenommen werden, steht in [CONTRIBUTING.md](CONTRIBUTING.md).
Wichtig vorab: nur erfundene Daten in Tests, Beispielen und Fehlerberichten, nie echte
Mitgliederdaten. Neue Texte der Oberfläche und des Backends brauchen gleich auch die
englische Fassung ([docs/uebersetzung.md](docs/uebersetzung.md)); wer eine Seite oder einen
Ablauf ändert, passt die Hilfe mit an ([docs/hilfe.md](docs/hilfe.md)).

## Sicherheit

Sicherheitslücken bitte **nicht** als öffentliches Issue melden, sondern vertraulich über
[GitHub](https://github.com/hubiplan/hubiplan/security/advisories/new). Einzelheiten:
[SECURITY.md](SECURITY.md).

## Lizenz

Copyright © 2026 Ralf Philipsen (Philipsen EDV)

HUBIplan ist freie Software: Sie dürfen es unter den Bedingungen der **GNU Affero General
Public License**, wie von der Free Software Foundation veröffentlicht, weitergeben und/oder
ändern, entweder gemäß Version 3 der Lizenz oder (nach Ihrer Wahl) jeder späteren Version
(`AGPL-3.0-or-later`).

HUBIplan wird in der Hoffnung verbreitet, dass es nützlich ist, aber **ohne jede
Gewährleistung**, sogar ohne die implizite Gewährleistung der Marktreife oder der Eignung für
einen bestimmten Zweck. Einzelheiten stehen in der Lizenz. Den vollständigen Lizenztext
(englisch, maßgeblich) enthält die Datei [LICENSE](LICENSE).

Kurz gesagt: Jeder darf HUBIplan nutzen, verändern und weitergeben. Wer eine veränderte
Fassung weitergibt **oder als Online-Dienst betreibt**, muss den Quellcode dieser Fassung
unter derselben Lizenz zugänglich machen.

Jede Instanz zeigt unter „Lizenzen“ (Fußzeile) den Lizenztext und die Lizenzen der
enthaltenen Bibliotheken. Lizenzen der Abhängigkeiten und Pflichten bei der Weitergabe von
Images: [docs/lizenzen.md](docs/lizenzen.md). Einzelne Dateien unter anderen freien Lizenzen
(z. B. die HestiaCP-Vorlagen unter GPL-3.0) sind dort aufgeführt.

### Haftung und Verantwortung des Betreibers

HUBIplan wird unentgeltlich und nicht kommerziell bereitgestellt. Der Herausgeber betreibt keine
Instanz für andere und hat keinen Zugriff auf deren Daten. Wer HUBIplan betreibt, ist dafür allein
verantwortlich: Betrieb, Updates, Datensicherung und Sicherheit des Servers, die Verarbeitung im
Auftrag der Vereine (Art. 28 DSGVO) sowie Impressum und Datenschutzerklärung. Ob Ergebnisse wie
Beiträge, Zuwendungsbestätigungen, Steuer- oder Bankdateien stimmen, prüft der jeweilige Verein.
Der Herausgeber haftet nur, soweit das Gesetz es zwingend vorschreibt, etwa bei Vorsatz und grober
Fahrlässigkeit oder nach dem Produkthaftungsgesetz. Das ist keine Rechtsberatung.

> **English:** HUBIplan is provided free of charge and non-commercially. The publisher operates no
> instance for others and has no access to their data. Whoever operates HUBIplan is solely
> responsible for operation, updates, backups, security, data processing on behalf of the clubs
> and the legal notice. The publisher is liable only where the law makes it mandatory.
