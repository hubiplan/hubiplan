# Aufbewahrung und Löschung je Datenart

Fachfrage FQ10 und FQ12 aus dem Gesamtaudit vom 02.11.2026. Die Übersicht zeigt je Datenart,
warum HUBIplan sie speichert, ab wann die Frist läuft und was danach passiert. Sie ist eine
Arbeitshilfe für Vorstand und Plattform-Verwaltung, keine Rechtsberatung. Die
Datenschutzhinweise des Vereins (Seite „Datenschutz“) stützen sich auf diese Tabelle.

## Grundsätze

- **Gesetzliche Fristen stehen fest im Code** und lassen sich nicht verkürzen (z. B. § 147 AO
  für Belege und Bücher). Länger aufbewahren geht: je Geschäftsjahr mit einer
  **Löschsperre** (Finanzen › Abschluss & Berichte, mit Grund, protokolliert), etwa bei einer
  laufenden Betriebsprüfung oder einem Rechtsstreit.
- **Einstellbare Fristen** haben einen Schutz vor zu frühem Löschen. Wird die Löschfrist für
  ehemalige Mitglieder (Plattform › Einstellungen) verkürzt, gilt die kürzere Frist erst
  30 Tage später; bis dahin wird nach der vorigen, längeren gelöscht. Verlängern gilt sofort.
  Fristen über Umgebungsvariablen (z. B. `OUTBOX_RETENTION_DAYS`) ändert nur, wer den Server
  betreibt; sie stehen in [betrieb.md](betrieb.md).
- **Gelöscht wird automatisch** durch tägliche Hintergrundaufgaben. Die Löschungen von
  Mitgliedsdaten stehen zusätzlich auf der Löschliste und gelten damit auch nach dem
  Einspielen eines älteren Backups ([betrieb.md](betrieb.md), „Wiederherstellen“).
- **Backups** enthalten gelöschte Daten noch bis zu `BACKUP_KEEP_DAYS` Tage (Standard 30).

## Übersicht

Abkürzungen: Art. 6 (1) b = Vertrag/Mitgliedschaft, c = rechtliche Pflicht,
f = berechtigtes Interesse, a = Einwilligung (DSGVO).

| Datenart | Zweck und Rechtsgrundlage | Frist beginnt | Danach |
|---|---|---|---|
| Stammdaten, Kontakt, Zusatzfelder, Zugehörigkeit, Ämter | Mitgliederverwaltung, Art. 6 (1) b | mit dem Ende der letzten Mitgliedschaft im Verein | nach der Löschfrist (Plattform, Standard 24 Monate) gelöscht; es bleiben Name, Geburtsjahr und Mitgliedszeiten |
| Rest nach der Löschfrist: Name, Geburtsjahr, Zeiträume | Vereinsgeschichte (Jubiläen, Ehrungen, Chronik), Art. 6 (1) f | – | bleibt, solange der Verein besteht; auf Widerspruch siehe „Chronik und Ehrungen“ |
| Würden, Begleitungen, Ehrungen, Wettbewerbsergebnisse | Vereinsgeschichte und öffentliche Chronik, Art. 6 (1) f | – | bleiben; jährliche Prüfung und Entfernen auf Wunsch (unten) |
| Fotos von Würden | Vereinsgeschichte, Art. 6 (1) a (Einwilligung) | – | auf der Webseite nur mit Einwilligung aller verknüpften Mitglieder; stehen Abgebildete nur mit Namen darauf, zusätzlich mit bestätigter Einwilligung am Foto (Gesamtaudit 15.11., PF-21) |
| Mitgliederfoto | Ausweis und Akte, Art. 6 (1) a | Widerruf oder Löschfrist | beim Widerruf bzw. mit den Mitgliedsdaten gelöscht |
| SEPA-Mandate | Lastschrift, Art. 6 (1) b, c | Ende des Mandats: Widerruf, sonst 36 Monate nach der letzten Lastschrift bzw. Unterschrift (SEPA-Regel) | Mandat bleibt als Beleg mit den Büchern; mit der Bücher-Bereinigung des Geschäftsjahres, in dem es endete (nach 10 Jahren), werden Kontoinhaber, IBAN und BIC anonymisiert, Referenz und Daten bleiben |
| Zahler eines Haushalts (Name, Anschrift, Mail) | Beiträge, Art. 6 (1) b | letztes Haushaltsmitglied gelöscht | mit den Mitgliedsdaten des letzten Haushaltsmitglieds geleert; Rechnungen behalten ihre eigene Kopie |
| Rechnungen, Quittungen, Buchungsbelege, Kontoauszüge | Buchführung, Art. 6 (1) c, § 147 AO | Ende des Kalenderjahres der tatsächlichen Belegentstehung | Belege nach 8 Jahren gelöscht (Finanzen › Abschluss, von Hand ausgelöst) |
| Bücher, Jahresabschlüsse | Buchführung, Art. 6 (1) c, § 147 AO | Ende des Kalenderjahres der letzten Eintragung bzw. Aufstellung | nach 10 Jahren anonymisiert (Beträge bleiben) |
| Auslagen (Antrag, Positionen, Belege, Bankverbindung, Verlauf) | Erstattung und Buchführung, Art. 6 (1) b, c, § 147 AO | ausgezahlt: wie Belege und Bücher; abgelehnt/zurückgezogen: Entscheidung; Entwurf: letzte Änderung | ausgezahlt: Belege nach 8 Jahren gelöscht, Antrag und Verlauf nach 10 Jahren anonymisiert; abgelehnt/zurückgezogen: Belege und Bankverbindung nach 6 Monaten gelöscht, Eckdaten Ende des Folgejahres; Entwürfe nach 90 Tagen gelöscht (siehe [auslagen.md](auslagen.md)) |
| Zuwendungsbestätigungen | § 50 EStDV, Art. 6 (1) c | wie oben | wie Belege |
| Postausgang (Mailtexte und Anhänge) | Nachweis des Versands, Art. 6 (1) b, f | Versand bzw. Anlage | zugestellt: Text, Anhänge, Betreff und „Antwort an“ nach 30 Tagen geleert, Kontaktformular nach 7; nicht zugestellt nach 90 Tagen (FQ14); Empfänger und Art bleiben |
| Rundschreiben (versandt) | Information der Mitglieder, Art. 6 (1) b | – | bleiben nachlesbar; Name, Mail, Anschrift und Platzhalterwerte in der Empfängerliste werden mit den Mitgliedsdaten geleert, der Zustellstand bleibt |
| Eingänge an Mailverteiler | Versand und Missbrauchsschutz, Art. 6 (1) f | Eingang | nach 90 Tagen gelöscht (längere Frist des Postausgangs) |
| Online-Mitgliedsantrag (Angaben, PDF mit Unterschrift, Erziehungsberechtigten, Mandat) | Aufnahme, Art. 6 (1) b | Annahme bzw. Löschung der Mitgliedsdaten | Angaben nach der Antragsfrist entfernt; das PDF mit den Mitgliedsdaten gelöscht (FF-28); Nummer, Daten und Entscheidung bleiben |
| Freigegebene Fassungen des Datenschutzkonzepts (PDF mit Name der freigebenden Person und Prüfsumme) | Rechenschaft, Art. 5 (2), Art. 6 (1) c | Freigabe | nach 3 Jahren gelöscht, die jüngste Fassung bleibt (täglicher Lauf `datenschutzkonzept-fassungen`) |
| Fahrgemeinschaften (Angebote mit Treffpunkt, Mitfahrten, Gesuche) | Organisation, Art. 6 (1) b | – | mit den Mitgliedsdaten gelöscht |
| Termin-Rückmeldungen, Helferdienste | Organisation, Art. 6 (1) b | – | Bemerkungen bzw. Name und Telefon mit den Mitgliedsdaten gelöscht |
| Meldungen (Mannschaften, Aufgaben) | Organisation von Anlässen, Art. 6 (1) b | Datum des Anlasses | nach einem Jahr auf Name, Mannschaft und Aufgabe gekürzt |
| Änderungen zum Rückgängigmachen | Fehlerkorrektur, Art. 6 (1) f | Änderung | nach 30 Tagen gelöscht |
| Änderungsprotokoll | Nachvollziehbarkeit, GoBD, Art. 6 (1) c, f | – | Inhalte zu einer Person werden mit deren Löschung geleert (Kette bleibt prüfbar) |
| Exporte, Importe, Datenübernahmen | Arbeitsdateien, Art. 6 (1) f | Erstellung | nach 7 bzw. 30 Tagen gelöscht |
| Benutzerkonto (Anmelde-E-Mail, Passkeys, Zwei-Faktor, Geräte, Nextcloud- und KI-Freigaben, Anmeldungen über andere Instanzen, Unterschrift, persönliche Aufgaben) | Anmeldung, Art. 6 (1) b | letzter Zugang (Mitgliederzugang oder Rolle) endet | nach 90 Tagen ohne Zugang gelöscht, zwei Wochen vorher Hinweismail; jederzeit selbst löschbar unter Mein Konto › Anmeldung & Sicherheit (ohne laufende Ämter); ein verknüpftes Nextcloud-Konto wird dabei deaktiviert, wenn der Dienst Konten verwaltet („Konten automatisch deaktivieren“), sonst bleibt es Sache der Nextcloud-Verwaltung |
| App-Geräte | Anmeldung, Art. 6 (1) b | letzte Nutzung | nach 180 Tagen ohne Nutzung abgemeldet, Push-Adresse gelöscht (täglicher Job `geraete-aufraeumen`) |
| Entwürfe in der App (nicht gesendet, nach dem Abmelden) | Kasse unterwegs, Art. 6 (1) b, c | Abmelden | nach 90 Tagen Rückfrage mit Export, nach 120 Tagen gelöscht; unlesbare sofort (FQ24) |
| Backups | Wiederherstellung, Art. 6 (1) f, Art. 32 | Erstellung | nach `BACKUP_KEEP_DAYS` Tagen |

## Verzeichnis der Verarbeitungstätigkeiten

Verwaltung › DSGVO erstellt daraus das Verzeichnis nach Art. 30 DSGVO: je eingeschaltetem Modul
eine Tätigkeit mit Zweck, Rechtsgrundlage und Löschfrist (`backend/privacy/catalog.py`). Wer hier
eine Frist ändert, passt den Steckbrief im selben PR mit an.

**Steckbriefe:** Jedes Fachmodul beschreibt seine Verarbeitung in seiner `datenschutz.py` und
meldet sie in `apps.py` an (`core/datenschutz.py`): Tätigkeiten (`Activity`) und angebundene
Dienste (`Connection`, z. B. Stripe in `onlinepay`, Wallet in `cards`, Meta in `website`, Push in
`devices`). Anzeichen für ein hohes Risiko (Vorprüfung zur
Datenschutz-Folgenabschätzung, z. B. Gesundheitsdaten in `registrations`) meldet ein Modul mit
`register_risk`. Ein Modul ohne eigene Personendaten meldet `register_no_data` mit Grund;
`tests/test_datenschutz_katalog.py` verlangt für jedes Modul das eine oder andere. Fristen, die
Plattform oder Betrieb einstellen (Löschfrist, `OUTBOX_RETENTION_DAYS`, `BACKUP_KEEP_DAYS`),
stehen als Platzhalter im Text und werden mit den eingestellten Werten gefüllt. Eingeschaltete
Dienste erscheinen im Verzeichnis bei den Empfängern und, für Mitglieder relevant (Bezahlung,
Ausweis, Konto), in den Datenschutzhinweisen für Mitglieder; Anbieter mit Sitz oder Konzern
außerhalb der EU mit der Bitte, die Garantie für die Übermittlung zu prüfen. HUBIplan beurteilt
sie nicht. Dort stehen auch Auftragsverarbeiter
(Geschäftspartner mit der Rolle „Auftragsverarbeiter“) und das Protokoll von Datenpannen mit der
72-Stunden-Frist (Art. 33 DSGVO); Beschreibung und Maßnahmen einer Panne sind verschlüsselt.

## Einheiten löschen (Gesamtaudit 10.11., F02)

Die Plattform-Verwaltung löscht einen Verein, Dachverband oder eine Untereinheit in zwei
Stufen (`organizations/deletion.py`):

1. **Stilllegen und Löschung vormerken:** Die Einheit und alle Untereinheiten darunter sind
   sofort stillgelegt (kein Zugriff), die Daten bleiben. Solange die Vormerkung gilt, lässt
   sich die Einheit nicht wieder einschalten, auch nicht vom Dachverband. Die Plattform kann
   die Vormerkung zurücknehmen.
2. **Endgültig löschen:** frühestens 30 Tage nach der Vormerkung (leere Einheiten ohne je ein
   Mitglied und ohne Finanzdaten sofort) und erst, wenn für jedes
   Geschäftsjahr mit Finanzdaten der Einheit und ihrer Untereinheiten beide Fristen nach
   § 147 AO abgelaufen sind (wie oben: Belege 8, Bücher 10 Jahre ab der letzten Eintragung).
   Eine Löschsperre in einem Geschäftsjahr verhindert das Löschen. Bestätigt wird mit dem
   Namen der Einheit und einem frischen Code der Zwei-Faktor-Anmeldung
   (`accounts/step_up.py`); bei Finanzdaten zusätzlich mit der Angabe, wer die Fristen geprüft
   hat (Kassenprüfer oder Steuerberater). Die Angabe steht im Plattformprotokoll.

Gelöschte Einheiten stehen auf der Löschliste (Kennung und Anlagezeitpunkt, keine Namen).
Taucht eine davon nach dem Einspielen eines älteren Backups wieder auf, wird sie beim Start
und täglich erneut gelöscht; lässt sie sich nicht automatisch löschen, kommt eine Alarm-Mail.

Personen eines Vereins im Dachverband liegen im Bereich des Dachverbands. Waren sie nur in der
gelöschten Einheit (und ihren Untereinheiten) Mitglied, gehen Person, gemeinsame Kontaktdaten
und Verbandsmeldung mit (Gesamtaudit 15.11., PF-15); wer noch anderswo Mitglied ist, bleibt.
Verweist außer Kontaktdaten und Verbandsmeldung noch etwas auf eine Person (etwa ein Amt, eine Ehrung,
eine Würde oder eine Qualifikation im Dachverband), bleibt sie stehen (Protokoll des Workers).

English: Units are deleted in two stages. Stage 1 deactivates the unit and its subunits and
schedules deletion; data is kept and the unit cannot be reactivated until the scheduling is
withdrawn. Stage 2 is possible 30 days later at the earliest (immediately for an empty unit that never had members or financial data) and only after the § 147 AO
retention periods of every financial year have expired, without legal holds, confirmed with
the unit name, a fresh two-factor code and the person who verified the periods. Deleted
units go on the deletion list and are deleted again after an older backup is restored.

## Chronik und Ehrungen (FQ12)

Namen ehemaliger Mitglieder in Würden, Begleitungen, Ehrungen und Wettbewerbsergebnissen
bleiben auch nach der Löschfrist, weil die Vereinsgeschichte ohne sie nicht vollständig ist
(berechtigtes Interesse, Art. 6 (1) f). Dafür gilt:

- **Zweck:** Vereinsgeschichte, Chronik auf der Webseite (nur Würden mit „in der Chronik auf
  der Webseite“), Jubiläen. Keine anderen Auswertungen.
- **Prüfung:** Der Vorstand sieht einmal im Jahr (z. B. vor der Jahreshauptversammlung) die
  öffentliche Chronik durch und entscheidet, ob Einträge ohne Bezug zur Vereinsgeschichte
  entfernt werden.
- **Widerspruch (Art. 21 DSGVO):** In der Akte des ehemaligen Mitglieds unter „Datenschutz“
  entfernt „Namen aus Chronik und Ehrungen entfernen“ den Namen aus Würden, Begleitungen und
  Wettbewerbsergebnissen dieses Vereins und seiner Einheiten (dort steht dann „Name auf
  Wunsch entfernt“) und löscht Ehrungen und Fotos dieser Würden. Jahre und Würden bleiben als
  Lücke. Ist die Person in keinem anderen Verein erfasst, wird auch ihr Name anonymisiert.
  Das geht erst nach dem Löschen der Mitgliedsdaten und steht auf der Löschliste.
  Der Widerspruch gilt für alle öffentlichen Ausgaben (Fachfrage FF-25): Für die
  Mitgliedschaft gelten danach alle Widersprüche der Webseite (Name mit Funktion, Würden und
  Chronik, Wettbewerbsergebnisse), alle Einwilligungen enden, und die Namenskopien in
  Startern, Stechen, Meldungen und Preisen werden ersetzt. So bleibt der Name auch dann
  verborgen, wenn die Person in einem anderen Verein noch Mitglied ist. Interne Protokolle
  (Versammlungen, Änderungsprotokoll) bleiben.

## DSGVO-Auskunft bei Sammelrechnungen (FQ13)

Die Auskunft eines Mitglieds enthält Rechnungen an die Person vollständig. Aus
Sammelrechnungen an andere (z. B. an eine Abteilung) enthält sie nur die eigenen Posten,
mit Nummer, Datum, Betreff und Rechnungsempfänger als Zusammenhang; Posten, Anschrift und
Zahlungen anderer Personen und das PDF der ganzen Rechnung bleiben draußen.

## CAMT-Originale und spätere Importe

Einlesen, Entfernen und Fristbereinigung von Kontoauszügen werden je Verein serialisiert.
Mehrere Auszüge dürfen dasselbe unveränderte Original teilen; die Datei wird erst nach
erfolgreichem Commit und ohne verbleibenden Verweis entfernt. Ein fehlgeschlagener Import
entfernt nur neu angelegte Dateien. Der Import muss eine eigene äußerste Transaktion haben.

Fehlen im Auszug Periodendaten, dienen die enthaltenen Buchungstage als Fristanker. Bei
vollständig undatierten leeren Auszügen gilt konservativ das Importdatum. Bestehende fehlende
Periodendaten werden entsprechend ergänzt. Das verändert die Originaldatei nicht. Noch
vorhandene Originale können nach Fristablauf erneut bereinigt werden, auch wenn das Jahr
bereits einen Bereinigungsvermerk hat. Löschsperren gelten weiterhin.

Auszüge für bereits bereinigte Geschäftsjahre können nicht erneut eingelesen werden:
Sie würden entfernte personenbezogene Angaben zurückbringen. Eine fachlich notwendige
Wiederaufnahme benötigt eine gesonderte Entscheidung und Dokumentation.

Der Widerspruch gegen Chroniknamen ist mit neuen Mitgliedschaften derselben Person
serialisiert. Freitexte, fremde Partnerkopien und externe Veröffentlichungen gehören
weiterhin zur gesonderten Prüfung durch den Vorstand.

English: CAMT import, removal and retention cleanup are serialized per club. Shared original
files survive until their last reference is removed and the transaction commits. Failed
imports delete only newly created files. Missing statement periods use entry dates, or the
import date for completely undated empty statements. Existing missing dates are backfilled
without changing original files. Retention cleanup can revisit remaining originals; legal
holds still apply. Imports into already purged financial years are rejected to prevent
reintroducing personal data. History-name erasure shares the person's lifecycle lock;
free-text and external partner copies still require separate review.

### Auszüge über Jahresgrenzen und widersprüchliche Zeiträume

Neue CAMT-Importe lesen auch direkte ISO-Zeitangaben im Periodenkopf. Ein umgekehrter
Zeitraum oder darin nicht enthaltene Buchungstage werden vor der Dateianlage abgewiesen.
Valutatage dürfen weiterhin vom Buchungstag abweichen.

Für bereits vorhandene Originale umfasst der Schutzzeitraum sowohl die gespeicherten
Periodengrenzen als auch alle tatsächlichen Buchungstage. Die Dateibereinigung richtet
sich nach dem spätesten dieser Tage und damit dem jüngsten betroffenen Geschäftsjahr.
Eine Löschsperre in einem früheren oder dazwischenliegenden betroffenen Geschäftsjahr
bricht die Bereinigung vollständig ab. Nach Aufheben der Sperre lässt sie sich erneut
ausführen. Das Setzen einer Sperre ist mit Import und Dateilöschung serialisiert.
Auch die normale Löschung prüft alle geschlossenen Geschäftsjahre im gesamten Zeitraum.

Ein Bereinigungsvermerk für ein älteres Jahr entfernt kein Original, das noch jüngere
Umsätze belegt. Originaldateien werden weder zugeschnitten noch inhaltlich geändert;
Saldenstichtage werden nicht automatisch umgeschrieben.

English: New imports read direct ISO period dates and reject reversed periods or booking
dates outside the stated period before writing files. Value dates can still differ.
Existing originals are protected by both stored period bounds and actual booking dates;
retention uses the latest relevant date. A hold in any covered fiscal year aborts cleanup,
including earlier or intermediate years and non-calendar fiscal years. Normal deletion
also respects all closed years in that range. Hold changes share the file-lifecycle lock.
An older year's cleanup does not remove originals that still support newer entries.
Original bytes and reported balance dates are not rewritten.


## Ergänzungen zur GoBD Sicherung vom 3. November 2026

Buchungen mit Belegen werden storniert; ihre Originaldateien bleiben erhalten.
Dies umfasst auch strukturierte Leistungsrechnungen und den Rechnungseingang:
XML-Originale, eingegangene PDF-Dateien, Stornos und technische Prüfberichte sind
in Prüfexport und Bereinigung einbezogen. Frühere Prüfberichte bleiben bei erneuter
Validierung erhalten. Eingänge werden dem Empfangsjahr zugeordnet; ein zugeordneter
Kassenbeleg ist eine eigenständige Kopie. Der allgemeine Rückgängig-Befehl kann
archivierte Eingänge und ihre zugeordneten Buchungen nicht verändern.
Details: [Geschäftspartner und E-Rechnungen](e-rechnungen.md).
Importierte Kontoauszüge lassen sich nicht löschen. Fehlerhafte Umsätze werden ignoriert.
Gebuchte Kategorien bleiben fachlich unverändert; für neue Zuordnungen eine neue Kategorie
anlegen und die bisherige bei Bedarf archivieren. Konten und Kategorien sind vom allgemeinen
Rückgängig ausgeschlossen. Eine Festschreibung lässt sich darüber nicht zurücksetzen.

Die Fristen berücksichtigen das Kalenderjahr der tatsächlichen Erfassung von Belegen sowie
bei Büchern die letzte protokollierte Eintragung und die Aufstellung des Abschlusses.
Später erfasste Unterlagen verschieben die Frist für das gesamte Geschäftsjahr konservativ.
Eine Löschsperre verlängert die Aufbewahrung weiterhin. Mahnungen werden bei ihrer Erstellung
mit Prüfsumme archiviert und mit dem Jahresexport ausgegeben; spätere Zahlungen verändern
diese Fassung nicht. Bestehende Mahnungen ohne Archiv können ihre ursprüngliche Fassung
nur aus noch vorhandenen Versandkopien belegen. Ein späterer Abruf sichert lediglich den
dann vorhandenen Stand und stellt keine historische Versandfassung wieder her.

Bargeldeinnahmen und Bargeldausgaben täglich festhalten. Bei technischem Ausfall täglich
Ersatzbelege führen, anschließend mit Bezug auf diese Belege nachtragen. Verantwortliche,
Berechtigungsprüfung, zweiter Sicherungsort und Rücksicherungstests werden vom Verein in
der ausgefüllten Verfahrensdokumentation mit Datum und Nachweis festgehalten.
