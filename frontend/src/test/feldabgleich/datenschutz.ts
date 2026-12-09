// Erzeugt von scripts/feldabgleich.mjs aus backend/config/feldabgleich, nicht von Hand ändern.
// Echte Antworten des Servers (Demoverein, erfundene Daten). Meldet die Typprüfung
// hier einen Fehler, passen Server und Typ nicht zusammen: den Typ in
// src/api/dsgvo.ts anpassen (oder den Server).
import type { BreachList, PrivacyOverview } from '../../api/dsgvo.ts'

export const ueberblick: (PrivacyOverview)[] = [
 {
  "activities": [
   {
    "categories": "Name, Anschrift, Geburtsdatum, Kontaktdaten, Mitgliedsart, Eintritt und Austritt, Ämter, Zusatzfelder",
    "hidden": false,
    "id": null,
    "key": "members",
    "legal_basis": "Art. 6 Abs. 1 lit. b DSGVO (Mitgliedschaft)",
    "module": "members",
    "purpose": "Begründung und Durchführung der Mitgliedschaft nach der Satzung",
    "recipients": "Vorstand und berechtigte Funktionsträger; übergeordnete Verbände, soweit die Satzung eine Meldung vorsieht",
    "retention": "Nach Ende der Mitgliedschaft und Ablauf der Löschfrist (Standard 24 Monate) gelöscht; Name, Geburtsjahr und Mitgliedszeiten bleiben für die Vereinsgeschichte",
    "subjects": "Mitglieder, ehemalige Mitglieder, Erziehungsberechtigte",
    "third_country": "keine",
    "title": "Mitgliederverwaltung"
   },
   {
    "categories": "Angaben des Antrags, Unterschrift, gegebenenfalls SEPA-Mandat",
    "hidden": false,
    "id": null,
    "key": "admission",
    "legal_basis": "Art. 6 Abs. 1 lit. b DSGVO (Anbahnung der Mitgliedschaft)",
    "module": "members",
    "purpose": "Aufnahme neuer Mitglieder, auch über den Online-Antrag",
    "recipients": "keine Weitergabe außerhalb des Vereins",
    "retention": "Angaben nach der Antragsfrist entfernt, das PDF mit den Mitgliedsdaten gelöscht",
    "subjects": "Antragsteller, Erziehungsberechtigte",
    "third_country": "keine",
    "title": "Mitgliedsanträge"
   },
   {
    "categories": "Name, Anschrift, Kontoverbindung, Mandatsreferenz, Beträge, Zahlungsstand",
    "hidden": false,
    "id": null,
    "key": "fees",
    "legal_basis": "Art. 6 Abs. 1 lit. b und c DSGVO, § 147 AO",
    "module": "billing",
    "purpose": "Erhebung der Beiträge und Gebühren, Einzug per SEPA-Lastschrift",
    "recipients": "Kreditinstitut des Vereins, Steuerberater, Finanzamt bei Prüfungen",
    "retention": "Rechnungen 8 Jahre, SEPA-Mandate mit den Büchern; danach Kontodaten anonymisiert",
    "subjects": "Mitglieder, Zahler von Haushalten, Kunden",
    "third_country": "keine",
    "title": "Beiträge, Rechnungen und Lastschrift"
   },
   {
    "categories": "Namen in Buchungen und Belegen, Beträge, Kontoauszüge",
    "hidden": false,
    "id": null,
    "key": "finance",
    "legal_basis": "Art. 6 Abs. 1 lit. c DSGVO, § 147 AO",
    "module": "finance",
    "purpose": "Ordnungsgemäße Buchführung und Nachweis gegenüber dem Finanzamt",
    "recipients": "Kassenprüfer, Steuerberater, Finanzamt",
    "retention": "Belege nach 8 Jahren gelöscht, Bücher nach 10 Jahren anonymisiert",
    "subjects": "Mitglieder, Geschäftspartner, Spender",
    "third_country": "keine",
    "title": "Buchführung und Kasse"
   },
   {
    "categories": "Name, Kontoverbindung, Belege, Beträge",
    "hidden": false,
    "id": null,
    "key": "expenses",
    "legal_basis": "Art. 6 Abs. 1 lit. b und c DSGVO, § 147 AO",
    "module": "expenses",
    "purpose": "Erstattung von Auslagen der Mitglieder",
    "recipients": "Kreditinstitut des Vereins, Kassenprüfer",
    "retention": "Ausgezahlt wie Belege und Bücher; abgelehnt: Belege und Bankverbindung nach 6 Monaten",
    "subjects": "Mitglieder",
    "third_country": "keine",
    "title": "Auslagenerstattung"
   },
   {
    "categories": "Name, Anschrift, Betrag, Datum der Zuwendung",
    "hidden": false,
    "id": null,
    "key": "donations",
    "legal_basis": "Art. 6 Abs. 1 lit. c DSGVO, § 50 EStDV",
    "module": "donations",
    "purpose": "Ausstellung von Zuwendungsbestätigungen nach amtlichem Muster",
    "recipients": "Finanzamt bei Prüfungen",
    "retention": "Wie Belege: 8 Jahre",
    "subjects": "Spender",
    "third_country": "keine",
    "title": "Spenden und Zuwendungsbestätigungen"
   },
   {
    "categories": "Name, Funktion, Kontaktdaten, Vereinbarungen",
    "hidden": false,
    "id": null,
    "key": "partners",
    "legal_basis": "Art. 6 Abs. 1 lit. b und f DSGVO",
    "module": "",
    "purpose": "Zusammenarbeit mit Lieferanten, Dienstleistern und Sponsoren",
    "recipients": "keine Weitergabe außerhalb des Vereins",
    "retention": "Bis zum Ende der Zusammenarbeit; Belege wie in der Buchführung",
    "subjects": "Ansprechpartner von Geschäftspartnern",
    "third_country": "keine",
    "title": "Geschäftspartner"
   },
   {
    "categories": "Name, Rückmeldung, Bemerkung",
    "hidden": false,
    "id": null,
    "key": "events",
    "legal_basis": "Art. 6 Abs. 1 lit. b DSGVO",
    "module": "events",
    "purpose": "Planung von Terminen, Zu- und Absagen",
    "recipients": "keine Weitergabe außerhalb des Vereins",
    "retention": "Bemerkungen mit den Mitgliedsdaten gelöscht",
    "subjects": "Mitglieder",
    "third_country": "keine",
    "title": "Termine und Rückmeldungen"
   },
   {
    "categories": "Name, Kontaktdaten, Antworten auf Fragen, Zahlung, Einlass",
    "hidden": false,
    "id": null,
    "key": "registrations",
    "legal_basis": "Art. 6 Abs. 1 lit. b DSGVO",
    "module": "registrations",
    "purpose": "Anmeldung, Teilnahmegebühr und Einlass bei Veranstaltungen",
    "recipients": "keine Weitergabe außerhalb des Vereins",
    "retention": "Nach der Veranstaltung und dem Zahlungsnachweis wie Belege",
    "subjects": "Teilnehmende, auch Gäste",
    "third_country": "keine",
    "title": "Anmeldungen zu Veranstaltungen"
   },
   {
    "categories": "Name, Anwesenheit, Vollmachten, Wortmeldungen im Protokoll",
    "hidden": false,
    "id": null,
    "key": "meetings",
    "legal_basis": "Art. 6 Abs. 1 lit. b und c DSGVO",
    "module": "meetings",
    "purpose": "Einladung, Anwesenheit, Abstimmungen und Protokoll nach der Satzung",
    "recipients": "Registergericht (Protokollauszug bei Vorstandswahlen)",
    "retention": "Protokolle dauerhaft als Vereinsunterlage",
    "subjects": "Mitglieder",
    "third_country": "keine",
    "title": "Versammlungen"
   },
   {
    "categories": "Name, Anwesenheit; Schießtermine mit Disziplin, Waffenart und Kaliber",
    "hidden": false,
    "id": null,
    "key": "training",
    "legal_basis": "Art. 6 Abs. 1 lit. b und c DSGVO",
    "module": "training",
    "purpose": "Anwesenheit bei Übungsabenden und Trainings für Übungsleiterabrechnung und Zuschüsse; bei Sportschützen das Schießbuch als Nachweis für das waffenrechtliche Bedürfnis (§ 14 WaffG)",
    "recipients": "Schießsportverband und Waffenbehörde (Bestätigung auf Antrag)",
    "retention": "nach zehn Jahren gelöscht, mit den Mitgliedsdaten früher",
    "subjects": "Mitglieder",
    "third_country": "keine",
    "title": "Training und Anwesenheit"
   },
   {
    "categories": "Name, Telefon, Schicht",
    "hidden": false,
    "id": null,
    "key": "helpers",
    "legal_basis": "Art. 6 Abs. 1 lit. b DSGVO",
    "module": "helpers",
    "purpose": "Einteilung von Helferinnen und Helfern bei Veranstaltungen",
    "recipients": "keine Weitergabe außerhalb des Vereins",
    "retention": "Name und Telefon mit den Mitgliedsdaten gelöscht",
    "subjects": "Mitglieder und Helfer ohne Mitgliedschaft",
    "third_country": "keine",
    "title": "Helferdienste"
   },
   {
    "categories": "Name, Anschrift, Mailadresse, Geburtstag und Jubiläum bei Glückwünschen",
    "hidden": false,
    "id": null,
    "key": "circulars",
    "legal_basis": "Art. 6 Abs. 1 lit. b und f DSGVO",
    "module": "circulars",
    "purpose": "Information der Mitglieder per Mail, Brief und App",
    "recipients": "Mail-Dienst der Instanz",
    "retention": "Mailtexte im Postausgang nach 30 Tagen geleert; Empfängerdaten mit den Mitgliedsdaten gelöscht",
    "subjects": "Mitglieder",
    "third_country": "keine",
    "title": "Rundschreiben und Glückwünsche"
   },
   {
    "categories": "Name und Funktion, Fotos mit Einwilligung, Anfragen über das Kontaktformular",
    "hidden": false,
    "id": null,
    "key": "website",
    "legal_basis": "Art. 6 Abs. 1 lit. a und f DSGVO",
    "module": "website",
    "purpose": "Öffentliche Darstellung des Vereins, Kontaktformular",
    "recipients": "Öffentlichkeit (nur veröffentlichte Inhalte)",
    "retention": "Bis zum Widerruf bzw. Widerspruch; Kontaktformular nach 7 Tagen geleert",
    "subjects": "Mitglieder mit Funktion, Abgebildete, Besucher der Webseite",
    "third_country": "keine",
    "title": "Vereinswebseite"
   },
   {
    "categories": "Name, Ehrung oder Würde, Jahr, Fotos mit Einwilligung",
    "hidden": false,
    "id": null,
    "key": "honors",
    "legal_basis": "Art. 6 Abs. 1 lit. f DSGVO (Vereinsgeschichte)",
    "module": "honors",
    "purpose": "Ehrungen, Würden und Chronik des Vereins",
    "recipients": "Öffentlichkeit, soweit in der Chronik auf der Webseite",
    "retention": "Dauerhaft; Namen auf Widerspruch entfernt",
    "subjects": "Mitglieder und ehemalige Mitglieder",
    "third_country": "keine",
    "title": "Ehrungen und Vereinsgeschichte"
   },
   {
    "categories": "Name, Mannschaft, Ergebnisse",
    "hidden": false,
    "id": null,
    "key": "competitions",
    "legal_basis": "Art. 6 Abs. 1 lit. b und f DSGVO",
    "module": "competitions",
    "purpose": "Durchführung von Wettbewerben und Veröffentlichung der Ergebnisse",
    "recipients": "Verband, Öffentlichkeit bei veröffentlichten Ergebnissen",
    "retention": "Dauerhaft als Vereinsgeschichte; Namen auf Widerspruch entfernt",
    "subjects": "Teilnehmende",
    "third_country": "keine",
    "title": "Wettbewerbe und Ergebnisse"
   },
   {
    "categories": "Art der Qualifikation, Gültigkeit, Nachweis",
    "hidden": false,
    "id": null,
    "key": "qualifications",
    "legal_basis": "Art. 6 Abs. 1 lit. b und c DSGVO",
    "module": "qualifications",
    "purpose": "Nachweis von Übungsleiter-, Trainer- und Sachkundescheinen",
    "recipients": "Verband bei Zuschussanträgen",
    "retention": "Mit den Mitgliedsdaten gelöscht",
    "subjects": "Mitglieder mit Qualifikation",
    "third_country": "keine",
    "title": "Qualifikationen"
   },
   {
    "categories": "Je Zugang gewählt: Name, Geburtsdatum, Mitgliedsnummer, Kontakt und Anschrift, Mitgliedschaft, Untereinheiten, Ehrungen, Qualifikationen",
    "hidden": false,
    "id": null,
    "key": "api",
    "legal_basis": "Art. 6 Abs. 1 lit. b oder f DSGVO; bei Dienstleistern Vertrag nach Art. 28 DSGVO",
    "module": "api",
    "purpose": "Abgleich mit angebundenen Programmen, zum Beispiel Verbandssoftware oder Fachsoftware, über einzeln freigegebene API-Zugänge",
    "recipients": "Die an den API-Zugängen benannten Geschäftspartner (Einstellungen › API-Zugänge)",
    "retention": "Abrufprotokoll 90 Tage; beim Empfänger nach dessen Vertrag oder Rechtsgrundlage",
    "subjects": "Mitglieder, ehemalige Mitglieder, Erziehungsberechtigte",
    "third_country": "keine",
    "title": "Weitergabe über die API für andere Programme"
   },
   {
    "categories": "Anmelde-E-Mail, Passkeys, Zwei-Faktor-Daten, Geräte, Anmeldezeitpunkte",
    "hidden": false,
    "id": null,
    "key": "accounts",
    "legal_basis": "Art. 6 Abs. 1 lit. b DSGVO, Art. 32 DSGVO",
    "module": "",
    "purpose": "Zugang zu HUBIplan, Mitgliederbereich und App",
    "recipients": "Betreiber der HUBIplan-Instanz (Hosting)",
    "retention": "90 Tage nach Ende des letzten Zugangs gelöscht; Geräte nach 180 Tagen",
    "subjects": "Mitglieder und Funktionsträger mit Zugang",
    "third_country": "keine",
    "title": "Benutzerkonten und Anmeldung"
   },
   {
    "categories": "Geänderte Werte, Bearbeiter, Zeitpunkt; Sicherungskopien aller Daten",
    "hidden": false,
    "id": null,
    "key": "audit",
    "legal_basis": "Art. 6 Abs. 1 lit. c und f DSGVO, Art. 32 DSGVO",
    "module": "",
    "purpose": "Nachvollziehbarkeit von Änderungen, Wiederherstellung",
    "recipients": "Betreiber der HUBIplan-Instanz (Hosting)",
    "retention": "Inhalte zu einer Person mit deren Löschung geleert; Sicherungen nach 30 Tagen",
    "subjects": "Mitglieder, ehemalige Mitglieder, Erziehungsberechtigte",
    "third_country": "keine",
    "title": "Änderungsprotokoll und Sicherungen"
   },
   {
    "categories": "",
    "hidden": false,
    "id": 2,
    "key": "",
    "legal_basis": "",
    "module": "",
    "purpose": "Mitfahrten zu Turnieren",
    "recipients": "",
    "retention": "",
    "subjects": "",
    "third_country": "",
    "title": "Fahrgemeinschaften",
    "version": 1
   }
  ],
  "can_edit": true,
  "can_partners": true,
  "controller": {
   "address": "",
   "contact": "01234 000003",
   "name": "Schützenverein Musterstadt 1823 e.V.",
   "representatives": ""
  },
  "open_breaches": [
   {
    "affected": "",
    "categories": "",
    "closed_at": null,
    "consequences": "",
    "created_by": "Vera Vorstand",
    "description": "Liste ging an einen falschen Verteiler.",
    "discovered_at": "2026-12-01T21:19:50.116507+00:00",
    "id": 2,
    "measures": "",
    "no_report_reason": "",
    "notified_at": null,
    "occurred": "",
    "report_deadline": "2026-12-04T21:19:50.116507+00:00",
    "report_reference": "",
    "reported_at": null,
    "risk": "risk",
    "status": "report_due",
    "title": "Mitgliederliste falsch verschickt",
    "version": 1
   }
  ],
  "operator": {
   "name": "[Name und Anschrift des Betreibers]"
  },
  "processors": [],
  "settings": {
   "dpo_contact": "",
   "dpo_name": "",
   "hoster": "",
   "toms": "Zugang nur mit persönlichem Konto, Zwei-Faktor-Anmeldung für Funktionsträger; Rechte je Rolle nach dem Bedarf des Amts; verschlüsselte Übertragung (HTTPS); verschlüsselte Speicherung besonders schützenswerter Felder; Trennung der Vereine in der Datenbank (Zeilenschutz); Änderungsprotokoll; tägliche Sicherung; automatische Löschung nach festen Fristen.",
   "version": 1
  }
 }
]

export const vorfaelle: (BreachList)[] = [
 {
  "can_edit": true,
  "items": [
   {
    "affected": "",
    "categories": "",
    "closed_at": null,
    "consequences": "",
    "created_by": "Vera Vorstand",
    "description": "Liste ging an einen falschen Verteiler.",
    "discovered_at": "2026-12-01T21:19:50.116507+00:00",
    "id": 2,
    "measures": "",
    "no_report_reason": "",
    "notified_at": null,
    "occurred": "",
    "report_deadline": "2026-12-04T21:19:50.116507+00:00",
    "report_reference": "",
    "reported_at": null,
    "risk": "risk",
    "status": "report_due",
    "title": "Mitgliederliste falsch verschickt",
    "version": 1
   }
  ]
 }
]
