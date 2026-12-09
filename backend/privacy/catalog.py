"""Vorschläge für das Verzeichnis der Verarbeitungstätigkeiten (Art. 30 Abs. 1 DSGVO).

Je eingeschaltetem Modul eine Tätigkeit mit Zweck, Rechtsgrundlage, Betroffenen, Daten,
Empfängern und Löschfrist. Fristen und Rechtsgrundlagen folgen docs/aufbewahrung.md; wer dort
etwas ändert, passt den Katalog mit an. ``module`` leer: gilt für jeden Verein. Ein Vorschlag,
keine Rechtsberatung.

Jedes Modul aus ``access/modules.py`` steht hier mit mindestens einer Tätigkeit oder in
``COVERED_BY`` (``tests/test_datenschutz_katalog.py``). Empfänger und Drittländer aus
angebundenen Diensten (Online-Bezahlung, Wallet, Social Media …) ergänzt ``connections.py``.
Fristen, die der Betrieb einstellt, stehen als Platzhalter im Text (``{months}`` usw.) und
werden mit den eingestellten Werten gefüllt.
"""

from __future__ import annotations

import os
from dataclasses import dataclass

from django.conf import settings
from django.utils.translation import gettext, gettext_noop

from access.modules import active_modules
from organizations.models import PlatformSettings

from . import connections


@dataclass(frozen=True)
class Activity:
    key: str
    module: str
    title: str
    purpose: str
    legal_basis: str
    subjects: str
    categories: str
    recipients: str
    retention: str

    def data(self, facts: dict | None = None, extra: list | None = None) -> dict:
        """``facts``: eingestellte Fristen (``retention_facts``); ``extra``: angebundene Dienste
        dieser Tätigkeit (``connections.for_activity``)."""

        recipients = gettext(self.recipients)
        names = [c.recipient_text() for c in extra or []]
        if names:
            recipients = "; ".join([recipients, *names])
        return {
            "key": self.key,
            "module": self.module,
            "title": gettext(self.title),
            "purpose": gettext(self.purpose),
            "legal_basis": gettext(self.legal_basis),
            "subjects": gettext(self.subjects),
            "categories": gettext(self.categories),
            "recipients": recipients,
            "third_country": connections.third_country_text(extra or []),
            "retention": gettext(self.retention).format(**(facts or retention_facts())),
        }


def retention_facts() -> dict:
    """Fristen, die Plattform und Betrieb einstellen, für die Platzhalter der Löschfristen."""

    return {
        "months": PlatformSettings.load().deletion_period_months,
        "outbox_days": getattr(settings, "OUTBOX_RETENTION_DAYS", 30),
        "backup_days": os.environ.get("BACKUP_KEEP_DAYS", "30"),
    }


MEMBERS_SUBJECTS = gettext_noop("Mitglieder, ehemalige Mitglieder, Erziehungsberechtigte")
NOBODY = gettext_noop("keine Weitergabe außerhalb des Vereins")

ACTIVITIES: tuple[Activity, ...] = (
    Activity(
        "members",
        "members",
        gettext_noop("Mitgliederverwaltung"),
        gettext_noop("Begründung und Durchführung der Mitgliedschaft nach der Satzung"),
        gettext_noop("Art. 6 Abs. 1 lit. b DSGVO (Mitgliedschaft)"),
        MEMBERS_SUBJECTS,
        gettext_noop(
            "Name, Anschrift, Geburtsdatum, Kontaktdaten, Mitgliedsart, Eintritt und Austritt, "
            "Ämter, Zusatzfelder"
        ),
        gettext_noop(
            "Vorstand und berechtigte Funktionsträger; übergeordnete Verbände, soweit "
            "die Satzung eine Meldung vorsieht"
        ),
        gettext_noop(
            "Nach Ende der Mitgliedschaft und Ablauf der Löschfrist ({months} Monate) gelöscht; "
            "Name, Geburtsjahr und Mitgliedszeiten bleiben für die Vereinsgeschichte"
        ),
    ),
    Activity(
        "admission",
        "members",
        gettext_noop("Mitgliedsanträge"),
        gettext_noop("Aufnahme neuer Mitglieder, auch über den Online-Antrag"),
        gettext_noop("Art. 6 Abs. 1 lit. b DSGVO (Anbahnung der Mitgliedschaft)"),
        gettext_noop("Antragsteller, Erziehungsberechtigte"),
        gettext_noop("Angaben des Antrags, Unterschrift, gegebenenfalls SEPA-Mandat"),
        NOBODY,
        gettext_noop(
            "Angaben nach der Antragsfrist entfernt, das PDF mit den Mitgliedsdaten gelöscht"
        ),
    ),
    Activity(
        "fees",
        "billing",
        gettext_noop("Beiträge, Rechnungen und Lastschrift"),
        gettext_noop("Erhebung der Beiträge und Gebühren, Einzug per SEPA-Lastschrift"),
        gettext_noop("Art. 6 Abs. 1 lit. b und c DSGVO, § 147 AO"),
        gettext_noop("Mitglieder, Zahler von Haushalten, Kunden"),
        gettext_noop("Name, Anschrift, Kontoverbindung, Mandatsreferenz, Beträge, Zahlungsstand"),
        gettext_noop("Kreditinstitut des Vereins, Steuerberater, Finanzamt bei Prüfungen"),
        gettext_noop(
            "Rechnungen 8 Jahre, SEPA-Mandate mit den Büchern; danach Kontodaten anonymisiert"
        ),
    ),
    Activity(
        "finance",
        "finance",
        gettext_noop("Buchführung und Kasse"),
        gettext_noop("Ordnungsgemäße Buchführung und Nachweis gegenüber dem Finanzamt"),
        gettext_noop("Art. 6 Abs. 1 lit. c DSGVO, § 147 AO"),
        gettext_noop("Mitglieder, Geschäftspartner, Spender"),
        gettext_noop("Namen in Buchungen und Belegen, Beträge, Kontoauszüge"),
        gettext_noop("Kassenprüfer, Steuerberater, Finanzamt"),
        gettext_noop("Belege nach 8 Jahren gelöscht, Bücher nach 10 Jahren anonymisiert"),
    ),
    Activity(
        "expenses",
        "expenses",
        gettext_noop("Auslagenerstattung"),
        gettext_noop("Erstattung von Auslagen der Mitglieder"),
        gettext_noop("Art. 6 Abs. 1 lit. b und c DSGVO, § 147 AO"),
        gettext_noop("Mitglieder"),
        gettext_noop("Name, Kontoverbindung, Belege, Beträge"),
        gettext_noop("Kreditinstitut des Vereins, Kassenprüfer"),
        gettext_noop(
            "Ausgezahlt wie Belege und Bücher; abgelehnt: Belege und Bankverbindung nach 6 Monaten"
        ),
    ),
    Activity(
        "donations",
        "donations",
        gettext_noop("Spenden und Zuwendungsbestätigungen"),
        gettext_noop("Ausstellung von Zuwendungsbestätigungen nach amtlichem Muster"),
        gettext_noop("Art. 6 Abs. 1 lit. c DSGVO, § 50 EStDV"),
        gettext_noop("Spender"),
        gettext_noop("Name, Anschrift, Betrag, Datum der Zuwendung"),
        gettext_noop("Finanzamt bei Prüfungen"),
        gettext_noop("Wie Belege: 8 Jahre"),
    ),
    Activity(
        "partners",
        "",
        gettext_noop("Geschäftspartner"),
        gettext_noop("Zusammenarbeit mit Lieferanten, Dienstleistern und Sponsoren"),
        gettext_noop("Art. 6 Abs. 1 lit. b und f DSGVO"),
        gettext_noop("Ansprechpartner von Geschäftspartnern"),
        gettext_noop("Name, Funktion, Kontaktdaten, Vereinbarungen"),
        NOBODY,
        gettext_noop("Bis zum Ende der Zusammenarbeit; Belege wie in der Buchführung"),
    ),
    Activity(
        "events",
        "events",
        gettext_noop("Termine und Rückmeldungen"),
        gettext_noop("Planung von Terminen, Zu- und Absagen"),
        gettext_noop("Art. 6 Abs. 1 lit. b DSGVO"),
        gettext_noop("Mitglieder"),
        gettext_noop("Name, Rückmeldung, Bemerkung"),
        NOBODY,
        gettext_noop("Bemerkungen mit den Mitgliedsdaten gelöscht"),
    ),
    Activity(
        "registrations",
        "registrations",
        gettext_noop("Anmeldungen zu Veranstaltungen"),
        gettext_noop("Anmeldung, Teilnahmegebühr und Einlass bei Veranstaltungen"),
        gettext_noop("Art. 6 Abs. 1 lit. b DSGVO"),
        gettext_noop("Teilnehmende, auch Gäste"),
        gettext_noop("Name, Kontaktdaten, Antworten auf Fragen, Zahlung, Einlass"),
        NOBODY,
        gettext_noop("Nach der Veranstaltung und dem Zahlungsnachweis wie Belege"),
    ),
    Activity(
        "meetings",
        "meetings",
        gettext_noop("Versammlungen"),
        gettext_noop("Einladung, Anwesenheit, Abstimmungen und Protokoll nach der Satzung"),
        gettext_noop("Art. 6 Abs. 1 lit. b und c DSGVO"),
        gettext_noop("Mitglieder"),
        gettext_noop("Name, Anwesenheit, Vollmachten, Wortmeldungen im Protokoll"),
        gettext_noop("Registergericht (Protokollauszug bei Vorstandswahlen)"),
        gettext_noop("Protokolle dauerhaft als Vereinsunterlage"),
    ),
    Activity(
        "training",
        "training",
        gettext_noop("Training und Anwesenheit"),
        gettext_noop(
            "Anwesenheit bei Übungsabenden und Trainings für Übungsleiterabrechnung und "
            "Zuschüsse; bei Sportschützen das Schießbuch als Nachweis für das waffenrechtliche "
            "Bedürfnis (§ 14 WaffG)"
        ),
        gettext_noop("Art. 6 Abs. 1 lit. b und c DSGVO"),
        gettext_noop("Mitglieder"),
        gettext_noop("Name, Anwesenheit; Schießtermine mit Disziplin, Waffenart und Kaliber"),
        gettext_noop("Schießsportverband und Waffenbehörde (Bestätigung auf Antrag)"),
        gettext_noop("nach zehn Jahren gelöscht, mit den Mitgliedsdaten früher"),
    ),
    Activity(
        "helpers",
        "helpers",
        gettext_noop("Helferdienste"),
        gettext_noop("Einteilung von Helferinnen und Helfern bei Veranstaltungen"),
        gettext_noop("Art. 6 Abs. 1 lit. b DSGVO"),
        gettext_noop("Mitglieder und Helfer ohne Mitgliedschaft"),
        gettext_noop("Name, Telefon, Schicht"),
        NOBODY,
        gettext_noop("Name und Telefon mit den Mitgliedsdaten gelöscht"),
    ),
    Activity(
        "circulars",
        "circulars",
        gettext_noop("Rundschreiben und Glückwünsche"),
        gettext_noop("Information der Mitglieder per Mail, Brief und App"),
        gettext_noop("Art. 6 Abs. 1 lit. b und f DSGVO"),
        gettext_noop("Mitglieder"),
        gettext_noop("Name, Anschrift, Mailadresse, Geburtstag und Jubiläum bei Glückwünschen"),
        gettext_noop("Mail-Dienst der Instanz"),
        gettext_noop(
            "Mailtexte im Postausgang nach {outbox_days} Tagen geleert; Empfängerdaten mit den "
            "Mitgliedsdaten gelöscht"
        ),
    ),
    Activity(
        "website",
        "website",
        gettext_noop("Vereinswebseite"),
        gettext_noop("Öffentliche Darstellung des Vereins, Kontaktformular"),
        gettext_noop("Art. 6 Abs. 1 lit. a und f DSGVO"),
        gettext_noop("Mitglieder mit Funktion, Abgebildete, Besucher der Webseite"),
        gettext_noop(
            "Name und Funktion, Fotos mit Einwilligung, Anfragen über das Kontaktformular"
        ),
        gettext_noop("Öffentlichkeit (nur veröffentlichte Inhalte)"),
        gettext_noop("Bis zum Widerruf bzw. Widerspruch; Kontaktformular nach 7 Tagen geleert"),
    ),
    Activity(
        "honors",
        "honors",
        gettext_noop("Ehrungen und Vereinsgeschichte"),
        gettext_noop("Ehrungen, Würden und Chronik des Vereins"),
        gettext_noop("Art. 6 Abs. 1 lit. f DSGVO (Vereinsgeschichte)"),
        gettext_noop("Mitglieder und ehemalige Mitglieder"),
        gettext_noop("Name, Ehrung oder Würde, Jahr, Fotos mit Einwilligung"),
        gettext_noop("Öffentlichkeit, soweit in der Chronik auf der Webseite"),
        gettext_noop("Dauerhaft; Namen auf Widerspruch entfernt"),
    ),
    Activity(
        "competitions",
        "competitions",
        gettext_noop("Wettbewerbe und Ergebnisse"),
        gettext_noop("Durchführung von Wettbewerben und Veröffentlichung der Ergebnisse"),
        gettext_noop("Art. 6 Abs. 1 lit. b und f DSGVO"),
        gettext_noop("Teilnehmende"),
        gettext_noop("Name, Mannschaft, Ergebnisse"),
        gettext_noop("Verband, Öffentlichkeit bei veröffentlichten Ergebnissen"),
        gettext_noop("Dauerhaft als Vereinsgeschichte; Namen auf Widerspruch entfernt"),
    ),
    Activity(
        "qualifications",
        "qualifications",
        gettext_noop("Qualifikationen"),
        gettext_noop("Nachweis von Übungsleiter-, Trainer- und Sachkundescheinen"),
        gettext_noop("Art. 6 Abs. 1 lit. b und c DSGVO"),
        gettext_noop("Mitglieder mit Qualifikation"),
        gettext_noop("Art der Qualifikation, Gültigkeit, Nachweis"),
        gettext_noop("Verband bei Zuschussanträgen"),
        gettext_noop("Mit den Mitgliedsdaten gelöscht"),
    ),
    Activity(
        "api",
        "api",
        gettext_noop("Weitergabe über die API für andere Programme"),
        gettext_noop(
            "Abgleich mit angebundenen Programmen, zum Beispiel Verbandssoftware oder "
            "Fachsoftware, über einzeln freigegebene API-Zugänge"
        ),
        gettext_noop(
            "Art. 6 Abs. 1 lit. b oder f DSGVO; bei Dienstleistern Vertrag nach Art. 28 DSGVO"
        ),
        MEMBERS_SUBJECTS,
        gettext_noop(
            "Je Zugang gewählt: Name, Geburtsdatum, Mitgliedsnummer, Kontakt und Anschrift, "
            "Mitgliedschaft, Untereinheiten, Ehrungen, Qualifikationen"
        ),
        gettext_noop(
            "Die an den API-Zugängen benannten Geschäftspartner (Einstellungen › API-Zugänge)"
        ),
        gettext_noop(
            "Abrufprotokoll 90 Tage; beim Empfänger nach dessen Vertrag oder Rechtsgrundlage"
        ),
    ),
    Activity(
        "accounts",
        "",
        gettext_noop("Benutzerkonten und Anmeldung"),
        gettext_noop("Zugang zu HUBIplan, Mitgliederbereich und App"),
        gettext_noop("Art. 6 Abs. 1 lit. b DSGVO, Art. 32 DSGVO"),
        gettext_noop("Mitglieder und Funktionsträger mit Zugang"),
        gettext_noop("Anmelde-E-Mail, Passkeys, Zwei-Faktor-Daten, Geräte, Anmeldezeitpunkte"),
        gettext_noop("Betreiber der HUBIplan-Instanz (Hosting)"),
        gettext_noop("90 Tage nach Ende des letzten Zugangs gelöscht; Geräte nach 180 Tagen"),
    ),
    Activity(
        "audit",
        "",
        gettext_noop("Änderungsprotokoll und Sicherungen"),
        gettext_noop("Nachvollziehbarkeit von Änderungen, Wiederherstellung"),
        gettext_noop("Art. 6 Abs. 1 lit. c und f DSGVO, Art. 32 DSGVO"),
        MEMBERS_SUBJECTS,
        gettext_noop("Geänderte Werte, Bearbeiter, Zeitpunkt; Sicherungskopien aller Daten"),
        gettext_noop("Betreiber der HUBIplan-Instanz (Hosting)"),
        gettext_noop(
            "Inhalte zu einer Person mit deren Löschung geleert; Sicherungen nach {backup_days} "
            "Tagen"
        ),
    ),
    Activity(
        "cards",
        "cards",
        gettext_noop("Mitgliedsausweise"),
        gettext_noop("Digitaler Ausweis mit QR-Code und Prüfseite, auf Wunsch in der Wallet"),
        gettext_noop("Art. 6 Abs. 1 lit. b DSGVO"),
        gettext_noop("Mitglieder"),
        gettext_noop("Name, Mitgliedsnummer, Foto, Gültigkeit, Kennung im QR-Code"),
        gettext_noop("Wer den QR-Code prüft, sieht Name, Foto und Gültigkeit"),
        gettext_noop(
            "Nach dem Löschen der Mitgliedsdaten ungültig; die Prüfseite zeigt dann nichts mehr"
        ),
    ),
    Activity(
        "awards",
        "awards",
        gettext_noop("Ehrungen und Jubiläen"),
        gettext_noop("Ehrungen am Mitglied, Jubiläen und Mitgliedsdauer"),
        gettext_noop("Art. 6 Abs. 1 lit. b und f DSGVO (Vereinsgeschichte)"),
        gettext_noop("Mitglieder und ehemalige Mitglieder"),
        gettext_noop("Name, Ehrung, Datum, Mitgliedszeiten"),
        gettext_noop("Übergeordneter Verband bei Ehrungen des Verbands"),
        gettext_noop("Dauerhaft als Vereinsgeschichte; auf Widerspruch gelöscht"),
    ),
    Activity(
        "workhours",
        "workhours",
        gettext_noop("Arbeitsstunden"),
        gettext_noop("Pflichtstunden je Mitgliedsart und Ersatzbeitrag für fehlende Stunden"),
        gettext_noop("Art. 6 Abs. 1 lit. b DSGVO (Satzung, Beitragsordnung)"),
        gettext_noop("Mitglieder"),
        gettext_noop("Name, Soll- und geleistete Stunden, Ersatzbeitrag"),
        NOBODY,
        gettext_noop("Stunden wie die Helferdienste; Ersatzbeiträge als Rechnung wie Belege"),
    ),
    Activity(
        "rides",
        "rides",
        gettext_noop("Fahrgemeinschaften"),
        gettext_noop("Mitfahrten zu Terminen anbieten und finden"),
        gettext_noop("Art. 6 Abs. 1 lit. b DSGVO"),
        gettext_noop("Mitglieder"),
        gettext_noop("Name, freie Plätze, Treffpunkt und Abfahrt, Mitfahrende, Gesuche"),
        gettext_noop("Mitglieder, die den Termin sehen"),
        gettext_noop("Mit den Mitgliedsdaten gelöscht"),
    ),
    Activity(
        "todos",
        "todos",
        gettext_noop("Aufgaben"),
        gettext_noop("Eigene und geteilte Aufgaben der Funktionsträger mit Frist und Erinnerung"),
        gettext_noop("Art. 6 Abs. 1 lit. b und f DSGVO"),
        gettext_noop("Funktionsträger; in Aufgaben genannte Personen"),
        gettext_noop("Titel, Beschreibung, Zuständige, Fristen, Anhänge"),
        NOBODY,
        gettext_noop(
            "Gelöschte Aufgaben nach 30 Tagen endgültig entfernt; persönliche Aufgaben mit "
            "dem Benutzerkonto"
        ),
    ),
    Activity(
        "teams",
        "teams",
        gettext_noop("Mannschaften"),
        gettext_noop("Kader, Trainer und Trainingszeiten je Saison, Zu- und Absagen"),
        gettext_noop("Art. 6 Abs. 1 lit. b DSGVO"),
        gettext_noop("Spielerinnen und Spieler, Trainer, Betreuer"),
        gettext_noop("Name, Rolle in der Mannschaft, Zu- und Absagen mit Bemerkung"),
        gettext_noop("Trainer und Betreuer der Mannschaft"),
        gettext_noop(
            "Bemerkungen zu Zu- und Absagen nach Saisonende gelöscht; mit den Mitgliedsdaten "
            "entfernt"
        ),
    ),
    Activity(
        "punchcards",
        "punchcards",
        gettext_noop("Punktekarten"),
        gettext_noop("Zehner- und Punktekarten verkaufen und bei der Anwesenheit abstempeln"),
        gettext_noop("Art. 6 Abs. 1 lit. b und c DSGVO, § 147 AO"),
        gettext_noop("Mitglieder"),
        gettext_noop("Name, Karte, Stempel, Guthaben, Zahlung"),
        NOBODY,
        gettext_noop("Mit den Mitgliedsdaten gelöscht; verkaufte Karten als Rechnung wie Belege"),
    ),
    Activity(
        "material",
        "material",
        gettext_noop("Material und Ausleihe"),
        gettext_noop("Materialbestand verwalten und an Mitglieder oder Gäste ausleihen"),
        gettext_noop("Art. 6 Abs. 1 lit. b und f DSGVO"),
        gettext_noop("Mitglieder und Gäste, die etwas ausleihen"),
        gettext_noop("Name, Gegenstand, Ausgabe, Rückgabefrist, Standort beim Mitglied"),
        NOBODY,
        gettext_noop(
            "Keine feste Frist für Ausleihen; gelöschtes Material nach 30 Tagen endgültig entfernt"
        ),
    ),
    Activity(
        "bookings",
        "bookings",
        gettext_noop("Belegung von Räumen, Anlagen und Material"),
        gettext_noop("Buchungen und Anfragen, auf Wunsch mit Rechnung"),
        gettext_noop("Art. 6 Abs. 1 lit. b DSGVO"),
        gettext_noop("Mitglieder und Anfragende"),
        gettext_noop("Name, Kontaktdaten, Zeitraum, Notiz, Rechnung"),
        NOBODY,
        gettext_noop("Notizen mit den Mitgliedsdaten geleert; Rechnungen wie Belege"),
    ),
    Activity(
        "shooting",
        "shooting",
        gettext_noop("Schießsport"),
        gettext_noop(
            "Schießbuch und Schießnachweis für das waffenrechtliche Bedürfnis, Schießscheiben "
            "mit Trefferbild, Vogelschießen"
        ),
        gettext_noop("Art. 6 Abs. 1 lit. b und c DSGVO, § 14 WaffG"),
        gettext_noop("Sportschützen"),
        gettext_noop(
            "Name, Schießtermine, Disziplin, Waffenart, Kaliber, Ergebnisse, Scheibenfotos"
        ),
        gettext_noop("Waffenbehörde (Bestätigung auf Antrag des Mitglieds)"),
        gettext_noop("Schießbuch nach zehn Jahren gelöscht, mit den Mitgliedsdaten früher"),
    ),
    Activity(
        "performances",
        "performances",
        gettext_noop("Auftritte"),
        gettext_noop("Anfrage, Vertrag, Besetzung, Abrechnung und Auszahlung von Auftritten"),
        gettext_noop("Art. 6 Abs. 1 lit. b und c DSGVO, § 147 AO"),
        gettext_noop("Mitwirkende, Ansprechpartner der Veranstalter"),
        gettext_noop("Name, Besetzung, Gage, Auszahlung, Kontakt des Veranstalters"),
        gettext_noop("Veranstalter des Auftritts; Kreditinstitut des Vereins bei Auszahlungen"),
        gettext_noop("Abrechnung und Auszahlung wie Belege; Mitwirkende mit den Mitgliedsdaten"),
    ),
    Activity(
        "music",
        "music",
        gettext_noop("Musik"),
        gettext_noop("Musiker und Register, Proben, Abwesenheiten, Noten- und Instrumentenausgabe"),
        gettext_noop("Art. 6 Abs. 1 lit. b DSGVO"),
        gettext_noop("Musikerinnen und Musiker, auch Gäste"),
        gettext_noop("Name, Kontakt, Instrument, Abwesenheiten, ausgegebene Noten und Instrumente"),
        NOBODY,
        gettext_noop("Name und Kontakt der Musiker mit den Mitgliedsdaten geleert"),
    ),
    Activity(
        "entries",
        "entries",
        gettext_noop("Ausschreibungen und Meldungen"),
        gettext_noop("Meldungen von Mannschaften und Teilnehmenden an Veranstalter"),
        gettext_noop("Art. 6 Abs. 1 lit. b DSGVO"),
        gettext_noop("Gemeldete Mitglieder"),
        gettext_noop("Name, Mannschaft, Aufgabe, Angaben der Ausschreibung"),
        gettext_noop("Veranstalter, an die gemeldet wird"),
        gettext_noop("Nach einem Jahr auf Name, Mannschaft und Aufgabe gekürzt"),
    ),
    Activity(
        "chronicle",
        "chronicle",
        gettext_noop("Chronik"),
        gettext_noop("Zeitleiste der Vereinsgeschichte, auch auf der Webseite"),
        gettext_noop("Art. 6 Abs. 1 lit. f DSGVO (Vereinsgeschichte)"),
        gettext_noop("In der Chronik genannte oder abgebildete Personen"),
        gettext_noop("Namen in Einträgen, Bilder"),
        gettext_noop("Öffentlichkeit, soweit auf der Webseite veröffentlicht"),
        gettext_noop("Dauerhaft; jährliche Durchsicht, Namen auf Widerspruch entfernt"),
    ),
    Activity(
        "orders",
        "orders",
        gettext_noop("Sammelbestellungen"),
        gettext_noop("Sammelbestellungen und Größenabfragen, Abrechnung per Rechnung"),
        gettext_noop("Art. 6 Abs. 1 lit. b DSGVO"),
        gettext_noop("Bestellende Mitglieder"),
        gettext_noop("Name, Artikel, Größe, Menge, Betrag"),
        NOBODY,
        gettext_noop(
            "Zwei Jahre nach der Bestellfrist gelöscht, mit den Mitgliedsdaten früher; "
            "Rechnungen wie Belege"
        ),
    ),
    Activity(
        "tabs",
        "tabs",
        gettext_noop("Verzehrkonto"),
        gettext_noop("Strichliste für Getränke und Speisen, abgerechnet per Rechnung"),
        gettext_noop("Art. 6 Abs. 1 lit. b und c DSGVO, § 147 AO"),
        gettext_noop("Mitglieder"),
        gettext_noop("Name, Striche mit Datum, Abrechnung"),
        NOBODY,
        gettext_noop("Striche mit den Mitgliedsdaten gelöscht; Rechnungen wie Belege"),
    ),
    Activity(
        "pinboard",
        "pinboard",
        gettext_noop("Pinnwand"),
        gettext_noop("Kurze Neuigkeiten mit Foto im Mitgliederbereich und in der App"),
        gettext_noop("Art. 6 Abs. 1 lit. b und f DSGVO"),
        gettext_noop("Mitglieder, Verfasser, Abgebildete"),
        gettext_noop("Text, Foto, Verfasser, gelesen von"),
        gettext_noop("Mitglieder mit Zugang"),
        gettext_noop(
            "30 Tage nach dem Ende der Anzeige gelöscht, Beiträge ohne Ende nach einem Jahr"
        ),
    ),
    Activity(
        "surveys",
        "surveys",
        gettext_noop("Umfragen"),
        gettext_noop("Umfragen und Meinungsbilder, auf Wunsch anonym"),
        gettext_noop("Art. 6 Abs. 1 lit. b DSGVO"),
        gettext_noop("Teilnehmende Mitglieder"),
        gettext_noop("Antworten, bei nicht anonymen Umfragen mit Name"),
        NOBODY,
        gettext_noop(
            "Antworten nach der eingestellten Frist gelöscht, das Ergebnis bleibt als Zahl"
        ),
    ),
    Activity(
        "docs",
        "docs",
        gettext_noop("Dokumente"),
        gettext_noop("Ablage von Vereinsunterlagen mit Freigaben"),
        gettext_noop("Art. 6 Abs. 1 lit. b, c und f DSGVO je nach Unterlage"),
        gettext_noop("In Unterlagen genannte Personen"),
        gettext_noop("Inhalt der abgelegten Dateien"),
        gettext_noop("Personen und Rollen, für die ein Ordner freigegeben ist"),
        gettext_noop("Keine feste Frist; der Papierkorb wird nach 30 Tagen geleert"),
    ),
    Activity(
        "social",
        "social",
        gettext_noop("Beiträge aus Social Media"),
        gettext_noop("Beiträge aus Instagram und Facebook auf der Webseite zeigen"),
        gettext_noop("Art. 6 Abs. 1 lit. f DSGVO"),
        gettext_noop("Abgebildete und Kommentierende"),
        gettext_noop("Text, Bilder, Namen und Kommentare der Beiträge"),
        gettext_noop("Öffentlichkeit (Webseite)"),
        gettext_noop(
            "Im Kanal Gelöschtes beim nächsten Abgleich entfernt; alles beim Trennen des Kanals"
        ),
    ),
    Activity(
        "mcp",
        "mcp",
        gettext_noop("KI-Assistenten"),
        gettext_noop(
            "Funktionsträger lassen einen KI-Assistenten Inhalte wie die Webseite als Entwurf "
            "bearbeiten"
        ),
        gettext_noop("Art. 6 Abs. 1 lit. f DSGVO"),
        gettext_noop("Funktionsträger; in den Inhalten genannte Personen"),
        gettext_noop("Inhalte, die die freigegebenen Werkzeuge lesen oder ändern"),
        gettext_noop("Anbieter des KI-Assistenten, den die Person verbindet"),
        gettext_noop(
            "Freigaben enden nach 30 Tagen, ungenutzt nach 14; beim Anbieter nach dessen "
            "Bedingungen"
        ),
    ),
)

BY_KEY = {a.key: a for a in ACTIVITIES}

# Module ohne eigene Tätigkeit, mit dem Grund (nur für Entwickler, ``test_datenschutz_katalog``)
COVERED_BY = {
    "portal": "Benutzerkonten und Mitgliederverwaltung",
    "infrastructure": "Räume und Anlagen ohne Personen; Buchungen unter Belegung",
    "scores": "Notenbestand ohne Daten über Personen",
    "obligations": "Pflichten des Vereins ohne Personen",
    "tax": "Buchführung und Kasse",
    "grants": "Buchführung und Kasse",
}

DEFAULT_TOMS = gettext_noop(
    "Zugang nur mit persönlichem Konto, Zwei-Faktor-Anmeldung für Funktionsträger; Rechte je "
    "Rolle nach dem Bedarf des Amts; verschlüsselte Übertragung (HTTPS); verschlüsselte "
    "Speicherung besonders schützenswerter Felder; Trennung der Vereine in der Datenbank "
    "(Zeilenschutz); Änderungsprotokoll; tägliche Sicherung; automatische Löschung nach "
    "festen Fristen."
)


def suggestions(org) -> list[Activity]:
    modules = active_modules(org)
    return [a for a in ACTIVITIES if not a.module or a.module in modules]
