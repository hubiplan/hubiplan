# Änderungen an HUBIplan

Hier stehen die Änderungen je Release, das neueste oben. Versionen heißen `JJJJ.MM.N`
(Jahr, Monat, laufende Nummer im Monat), siehe [docs/releases.md](docs/releases.md).
English: [CHANGELOG.en.md](CHANGELOG.en.md).

<!-- Neue Versionen hier einfügen (scripts/release.sh) -->

## 2026.12.0 (2026-12-20)

Das dritte Release fasst knapp vier Wochen Entwicklung seit 2026.11.1 zusammen (226 Pull Requests).
Die wichtigsten Änderungen stehen hier nach Bereichen; jede einzelne Änderung ist im zugehörigen
Pull Request auf GitHub beschrieben.

### Neu

- **Mannschaften und Spielbetrieb:** Mannschaften je Saison mit Kader, Trainern und Saisonwechsel;
  Spiele mit Zu- und Absagen (Eltern antworten für ihre Kinder), Ampel, Nominierung und Aufstellung;
  Spielplan vom Verband per Kalenderlink mit Verlegungen und Absagen; Ergebnisse passend zur
  Sportart mit Saisonstatistik, „Spieler des Spiels“ und Terminabfragen; Heimspiele buchen Halle
  oder Platz von selbst. Neue Webseiten-Abschnitte zeigen Mannschaften und die Spiele am Wochenende.
- **Training und Kurse:** Trainingsgruppen und Kurse über eine ganze Saison, Anwesenheit je Kurstag,
  Übungsleiterstunden mit Vergütung, Freibetrag und gesammelter Auszahlung der Pauschalen;
  Interessenten und Probetraining mit Erinnerung und Einladung zum Online-Antrag.
- **Neue Module:** Punktekarten, Verzehrkonto (Strichliste mit Abrechnung per Rechnung),
  Fahrgemeinschaften, Zuschüsse und Fördermittel mit Verwendungsnachweis.
- **Geld online und bei der Bank:** Mitglieder und Gäste bezahlen Rechnungen, Teilnahmegebühren und
  Eintrittskarten online (Mollie, Stripe oder PayPal, das Geld geht direkt an den Verein); Spenden
  über die Webseite. Lastschriften (auch Firmenlastschrift), Sammelüberweisungen und
  Echtzeitüberweisungen gehen per FinTS mit TAN direkt an die Bank, mit Prüfung der
  Empfängernamen. PayPal-Konten lassen sich wie ein Bankkonto führen.
- **Buchhaltung:** Belegerkennung aus Foto oder PDF auf dem eigenen Server, Rechnungen ohne Buchung
  im Rechnungseingang, Bilanz und Gewinn- und Verlustrechnung, Sachkonten nach SKR 42/49 für den
  DATEV-Export, Umsatzsteuer-Voranmeldung als Datei für Mein ELSTER, Kosten auf Mitglieder aufteilen.
  HUBIplan lässt sich auch als reines Kassenbuch einrichten.
- **Mitglieder:** Bestandsmeldung an den Landessportbund (DOSB-Schnittstelle), Belegung zum
  sofortigen Buchen im Mitgliederbereich, öffentliche Vereinssuche, Lesebestätigung für
  Rundschreiben.
- **Datenschutz:** automatisch erzeugtes Datenschutzkonzept mit Maßnahmen, Löschkonzept, Rechten je
  Rolle und Freigabe mit Zwei-Faktor-Anmeldung; Verpflichtung auf Vertraulichkeit; für Betreiber
  Verzeichnis als Auftragsverarbeiter und Vertragsmuster.
- **Menü und Webseite:** Menü selbst anordnen (Einstellungen › Menü), auch für die Apps;
  Webseiten-Abschnitte mit Aussehen aus einer Galerie, nebeneinander, mit Sprungmarken,
  Randspalte und Inhaltsverzeichnis, eigene Designs zum Weitergeben und eine Festzeit-Gestaltung;
  eigene Beiträge unter „Aktuelles“, Namensform je Bereich, Likes und Kommentare von Instagram
  und Facebook.
- **Musik:** Auftrittsarten, Uniformen mit Checkliste, mehrtägige Feste mit Vertrag und eine feste
  Instrumentenliste je Einheit.
- **Apps:** Verbindung auch für Konten mit nur einer Rolle, Hinweise aufs Telefon bei neuen Aufgaben,
  die heutigen Termine oben in „Zu tun“ mit passendem Schritt (Versammlung leiten, Einlass, Kasse).

### Verbessert

- **Menü neu gegliedert:** eigene Bereiche für Webseite, Untereinheiten, Übungs- und Spielbetrieb,
  Ausstattung und Sparten; „Verein“ heißt jetzt „Einstellungen“ mit allen Einstellungen direkt im
  Menü. Module sind unter Einstellungen › Module und Plattform › Module genauso gruppiert;
  ausgeschaltete Module verschwinden auch aus Webseite und Apps.
- **Gleichzeitiges Bearbeiten:** Speichern zwei Personen denselben Eintrag, überschreibt die zweite
  nicht mehr unbemerkt die erste, sondern HUBIplan meldet die Änderung. Das gilt für fast alle
  Bereiche.
- **Ruhiger und klarer:** Bearbeiten öffnet direkt am Eintrag, Formulare stehen bündig, Meldungen
  nennen das fehlende Feld, Menüpunkte ohne Zwei-Faktor-Anmeldung bleiben mit „ruht“ sichtbar,
  HUBIplan spricht überall mit „du“, und auf großen Bildschirmen steht die Oberfläche mittig und
  nutzt die Breite.
- **Schneller:** Die Verwaltung startet schneller, vor allem am Handy, und große Kassenbücher,
  Briefvorlagen und Aufgaben öffnen zügiger.
- **Hilfe:** neue Anleitungen und Lernhilfen für alle neuen Module und die neuen Bereiche der Apps;
  Bilder mit erfundenen Beispieldaten.

### Behoben

- Tabellenköpfe verdecken keine Zeilen mehr, Seiten mit Menü- oder Aufgabenänderungen im Protokoll
  stürzen nicht mehr ab, die Empfängerliste von Rundschreiben lädt wieder schnell, und beim
  Neuladen blitzen keine fremden Farben mehr auf.
- Kurz nach Mitternacht zeigen Rücklagen, ELSTER-Datei und Nachrichten den richtigen Tag.
- Nextcloud: Abmelden wirkt auch in HUBIplan, und der Kontenabgleich nennt den Grund für
  deaktivierte Konten.
- Die erzeugten Datenschutzhinweise nennen als Betreiber die Person oder Firma aus
  Plattform › Impressum. Texte bitte neu erzeugen und veröffentlichen.
- Verlegte oder abgesagte Spiele und Termine schicken Erinnerungen neu und behandeln Anmeldungen
  richtig.

### Sicherheit

- Ergebnisse mehrerer Sicherheitsprüfungen: Mail bei Anmeldung auf einem neuen Gerät, Passwörter
  mit Argon2id, `security.txt`, Köderdaten für Betreiber, frische Bestätigung bei wichtigen
  Kontoänderungen, strengere Rechte für Ansprechpartner und Organisationen, verschlüsselte
  persönliche Angaben in Meldungen und Lastschriftdateien, Schutz gegen sehr viele Anfragen.
- Kasse und Protokolle: abgeschlossene Jahre, Festschreibung und freigegebene Protokolle sind auch
  in der Datenbank gegen Änderungen geschützt; Protokolle und eigene Schießbuch-Einträge bestätigt
  eine zweite Person (Vier-Augen-Prinzip).
- Post-Quanten-Verfahren für den Austausch zwischen verbundenen Instanzen und für die Geräteschlüssel
  der Apps; HTTPS-Zertifikate mit RSA 4096; Django 5.2.20.
- Kurzmitteilungen aus der App gehen nur noch mit entsperrter Verwaltung; dafür die App
  aktualisieren.
- Datenbank, Webserver und Backup laufen mit aktualisierten Paketen, die bekannte Sicherheitslücken schließen.

### Für Betreiber

- **Bestehende Kopplungen zwischen HUBIplan-Instanzen müssen neu eingerichtet werden**
  (Post-Quanten-Verfahren).
- Plattformverwalter sehen vor dem Selbstupdate die Änderungen aller neuen Releases, können die
  Sicherung vorher abwählen und sieben Tage lang zur vorigen Version zurück.
- Beim Ausrollen prüft HUBIplan offene Migrationen, Gesundheit und unverschlüsselte Altdaten.
  Fehlermeldungen von restic gehen an die eingestellte Adresse.
- Die Belegerkennung bringt Tesseract im Backend-Image mit. Neu und freiwillig in der `.env`:
  `OFFENE_ANFRAGEN_JE_MINUTE`. Die Bankenliste für FinTS lädt die Plattformverwaltung unter
  Plattform › Einstellungen hoch.
- Der Webserver Caddy wird beim Ausrollen mit korrigiertem Go neu gebaut. Das dauert beim ersten Mal rund zwei Minuten
  länger, und der Server braucht dafür Zugriff auf proxy.golang.org und sum.golang.org.

Datenbank-Migrationen: 124


## 2026.11.1 (2026-11-22)

Das zweite Release fasst knapp drei Wochen Entwicklung seit 2026.11.0 zusammen (562 Pull Requests).
Die wichtigsten Änderungen stehen hier nach Bereichen; jede einzelne Änderung ist im zugehörigen
Pull Request auf GitHub beschrieben.

### Neu

- **Neue Oberfläche:** sieben Bereiche mit einheitlichem Seitenkopf (Pfad, Überschrift,
  Hauptaktion oben rechts), Schnellsuche (Strg+K), eine Startseite, die zuerst zeigt, was zu
  erledigen ist, und frei wählbare Schnellaktionen und Kacheln. Wer Mitglied ist und im Verein
  mitarbeitet, wechselt oben zwischen „Mein Verein“ und der Verwaltung. Auf dem Handy liegen die
  wichtigsten Bereiche in einer Leiste unten; für Mitglieder gibt es einen Dunkelmodus.
- **Aufgaben:** eigene und geteilte Aufgaben mit Zuständigen, Fristen, Erinnerungen per Mail und
  Push, Anhängen, Serien und Aufgaben über mehrere Einheiten.
- **Anmeldungen mit Teilnahmegebühr:** Tarife, Warteliste, Stornostufen, Zusatzleistungen,
  Anmeldung für Nichtmitglieder, Eintrittskarten mit QR-Code, Einlass und Abendkasse per Handy,
  Namensschilder und Teilnahmebescheinigungen, Sammelanmeldung über den Dachverband und eine
  eigene Veranstaltungsseite auf der Webseite.
- **Weitere Module:** Umfragen und Meinungsbilder, Training mit Anwesenheit und Schießnachweis,
  Sammelbestellungen, Pinnwand, Fristenkalender, Qualifikationen mit Ablaufdatum, Material und
  Infrastruktur mit Buchungskalender, Mietpreis und Rechnung, Helferdienste, Chronik als eigenes
  Modul.
- **Musikvereine:** Musiker und Gäste, Auftritte mit Besetzung, Angeboten und Abrechnung,
  Notenarchiv mit Stimmen, Notenmappen und MusicXML, Proben mit Programmen, Abwesenheiten.
- **Mitglieder:** Organisationen als Mitglieder (mit Ansprechpartnern, Stimme in Versammlungen,
  Firmenlastschrift und gestaffeltem Beitrag), Haushalte, abweichende Rechnungsanschrift, Titel,
  automatische Mitgliedsnummer, Online-Mitgliedsantrag, Kündigung im Mitgliederbereich, Ausweis
  in Google Wallet und Apple Wallet, Stichtagsstatistik als Meldedatei, Glückwünsche zu
  Geburtstagen und Jubiläen.
- **Finanzen:** Umsätze direkt von der Bank abrufen (FinTS), Geschäftspartner, Rechnungseingang
  mit Rechnungspostfach, XRechnung für Leistungen und Mitglieder mit Leitweg-ID, Stornorechnungen,
  Splitbuchung, Pauschalen für Ehrenamtliche, Anlagenverzeichnis, Kassenprüfung,
  Künstlersozialabgabe, Vermögensübersicht, Rücklagen, Haushaltsplan, steuerliche Auswertung,
  vereinfachter Spendennachweis, zweckgebundene Spenden, Auslagen erstatten, Ermäßigung mit
  Nachweis, Arbeitsstunden mit Ersatzbeitrag, anteiliger Beitrag bei Eintritt.
- **Vereinswebseite:** Startseite und Textseiten als Baukasten mit vielen neuen Abschnittsarten
  (u. a. Countdown, Häufige Fragen, Partner), Galerie mit Alben, Kopfbilder, Titelfoto als Bühne,
  Feinabstimmung nach Bereichen der Seite, neue Schriften, Änderungen zuerst als Entwurf mit
  Fassungen, Urheberangaben an Bildern, Belegungsanzeige.
- **Termine:** Orte mit Räumen, Anhänge und Dokumente am Termin, Rundschreiben an alle
  Eingeladenen, Termine aus Outlook, Thunderbird oder dem Telefon anlegen, Vorstands-Abo,
  Abgleich mit dem Kalender der Nextcloud.
- **Versammlungen:** Anwesenheit per QR-Code, Unterpunkte in der Tagesordnung, Wahl direkt ins
  Amt übernehmen.
- **Verbindungen:** Anmelden mit Passkey (Web und Apps), KI-Assistenten (z. B. Claude) mit
  Anmeldung über `/api/mcp/` für Hilfe, Webseite, Erscheinungsbild und Chronik, eine öffentliche
  API für andere Programme mit lesenden und schreibenden Zugängen, tiefere Nextcloud-Anbindung
  (Gruppen, Dateien, Videoraum) und Datenschutz-Werkzeuge unter Verwaltung › DSGVO.
- **Apps:** Vorstände entscheiden in der App über Anträge und Belegungsanfragen und leiten
  Versammlungen; Geschäftspartner nachschlagen; Standzugang für Schießmeister.
- **Hilfe:** Neuigkeiten zu jeder Version unter Hilfe › Neuigkeiten, viele neue Anleitungen und
  Lernhilfen, „Hat das geholfen?“ unter jedem Hilfetext.
- **Selbstbetrieb:** eigener Name, Farben, Logo und Symbol für die Installation, eigene Adressen
  je Verein, Hinweis auf neue Releases und Aktualisieren aus der Plattformverwaltung.

### Verbessert

- Mitgliedsakte, Finanzen, Termin-Dialog, Monatskalender und Wettbewerbe sind übersichtlicher
  gegliedert; Knöpfe, Felder und Rückfragen sind überall einheitlich.
- Angaben in Versammlungen und vielen Dialogen speichern sich automatisch.
- Mitgliederliste, Mitgliedersuche, Kalender und Kalender-Abos sind bei großen Vereinen deutlich
  schneller; HUBIplan lädt beim ersten Öffnen schneller.
- Module lassen sich je Verein und Untereinheit freigeben; ausgeschaltete Module verschwinden
  aus Menüs, Rollen und Einstellungen.
- Das Geburtsdatum ist freiwillig. Viele kleine Verbesserungen aus der Bedienbarkeitsprüfung.

### Behoben

- Die englische Oberfläche ist vollständiger übersetzt.
- Hintergrundaufgaben wie Mailversand starten zuverlässig; große Anhänge kommen auch über den
  Verbund an.
- Datenschutz: Auskunft nach Art. 15 DSGVO vollständig, Widerspruch gegen öffentliche Nennung
  wirkt überall, Löschungen und Anonymisierung erfassen auch SEPA-Mandate und Nextcloud-Konten.
- Weitere Fehler in Startseite, Aufgaben, Dachverband-Export und -Kalender, Finanzauswertungen
  und Anzeige behoben.

### Sicherheit

- Jedes Verwaltungsrecht verlangt die Zwei-Faktor-Anmeldung; heikle Schritte wie vollständige
  Exporte, Rollen vergeben oder endgültiges Löschen verlangen einen frischen Code. Hinweismails
  bei Änderungen an Anmeldung und Passwort.
- Namen und weitere Personendaten sind zusätzlich verschlüsselt gespeichert; Datenschlüssel
  lassen sich je Verein wechseln.
- Festgeschriebene Buchungen, Belege und Kassensperren sind auch in der Datenbank geschützt;
  Kassenprüfer bekommen wöchentlich eine Prüfsumme.
- Geheime Abstimmungen und anonyme Umfragen werden so gespeichert, dass sich Antworten niemandem
  zuordnen lassen.
- Anmeldesperren treffen nur noch den Angreifer; Schutz gegen Übernahme über eine zweite
  E-Mail-Adresse und gegen abgefangene App-Codes; KI-Assistenten sind enger begrenzt.
- Hochgeladene Dateien, Importe und Exporte sind gegen manipulierte Inhalte gehärtet; der
  Virenscanner sperrt bei Ausfall statt abzulehnen.

### Für Betreiber

- Updates ohne Datenbankänderung laufen ohne Unterbrechung. Selbstupdate aus der
  Plattformverwaltung (standardmäßig aus); der tägliche Release-Hinweis lässt sich mit
  `HUBIPLAN_UPDATE_CHECK=0` abschalten. Release-Tags sind signiert.
- Tägliche Hintergrundaufgaben laufen zu festen Nachtzeiten, mit Mail, wenn eine ausbleibt.
- Der technische Admin-Bereich `/admin/` ist standardmäßig aus (`DJANGO_ADMIN_ENABLED`).
- Hinter einem eigenen Proxy muss `HUBIPLAN_PROXY_HOSTS` gesetzt sein.
- Vereine werden in zwei Stufen gelöscht (erst stillgelegt, frühestens 30 Tage später endgültig).
- Die Datensicherung liest die Datenbank mit eigenem, nur lesendem Zugang; restic kann die
  Postfächer mitsichern. Beim Ausrollen wird geprüft, dass der Quellcode öffentlich ist.
- Die Apps prüfen die Mindestversion getrennt für Android und iOS.

Datenbank-Migrationen: 298


## 2026.11.0 (2026-11-03)

Erstes Release von HUBIplan. Es fasst den Stand nach der Veröffentlichung als freie Software
(AGPL) zusammen; ab hier stehen die Änderungen jedes Releases einzeln in dieser Datei.

### Neu

- Mitgliederverwaltung mit Mitgliedschaften, Mitgliedsarten, Zusatzfeldern, Ehrungen,
  Jubiläen, Würden und Ämtern mit Chronik, Mitgliedsausweis, Import und Export
- Rollen mit frei wählbaren Rechten je Einheit (Bereiche mit „kein Zugriff“, „lesen“,
  „bearbeiten“), „Ansicht als Rolle“, Zwei-Faktor-Anmeldung, Anmeldung an der Nextcloud
- Beiträge, Rechnungen, SEPA-Lastschrift, Kasse nach GoBD mit Kontoauszügen und digitalen
  Quittungen, Zuwendungsbestätigungen, Jahresabschluss
- Termine mit Zu- und Absagen, Kalender-Abo und fremden Kalendern (Vereinsplaner, iCal)
- Wettbewerbe und Meldungen, Standmodus, Scheibenkatalog, Live-Tabellen
- Rundschreiben, Mailverteiler, Briefvorlagen, Dokumentenablage, Satzung
- Inhalte der Vereinswebseite mit Chronik als Zeitleiste, Designpaketen und Vorschau
- Schnittstelle für die Android-App, Oberfläche auf Deutsch und Englisch, Hilfe und Lernhilfen
- Die laufende Version steht auf der Seite „Lizenzen“

### Für Betreiber

- Ausrollen mit Rückweg (`deploy/zurueck.sh`), Sperre gegen gleichzeitige Läufe und
  Rollout-Protokoll; Versionen und Releases siehe `docs/releases.md`
- Daten verschlüsselt je Verein, tägliches Backup mit Rücksicherungstest

