// Erzeugt von scripts/feldabgleich.mjs aus backend/config/feldabgleich, nicht von Hand ändern.
// Echte Antworten des Servers (Demoverein, erfundene Daten). Meldet die Typprüfung
// hier einen Fehler, passen Server und Typ nicht zusammen: den Typ in
// src/api/help.ts anpassen (oder den Server).
import type { HelpDone, OrgHelp } from '../../api/help.ts'

export const erledigt: (HelpDone)[] = [
 {
  "help_done": [
   "start.profile"
  ]
 }
]

export const verein: (OrgHelp)[] = [
 {
  "admin_roles": [
   "Vorstand"
  ],
  "can_edit": true,
  "contacts": [
   {
    "email": "anna@example.org",
    "hint": "Mitglieder",
    "name": "Anna Beispiel"
   }
  ],
  "contacts_from": {
   "name": "SV Musterstadt",
   "own": true
  },
  "notes": {},
  "own_contacts": [
   {
    "email": "anna@example.org",
    "hint": "Mitglieder",
    "name": "Anna Beispiel"
   }
  ],
  "rights": {
   "api.manage": "API-Zugänge verwalten: anderen Programmen einen Schlüssel für ausgewählte Daten geben (nur mit Zwei-Faktor-Anmeldung)",
   "audit.view": "Änderungsprotokoll und Postausgang einsehen",
   "billing.edit": "Beitragsregeln, Beitragsläufe, Rechnungen, Mahnungen und Zahlungen bearbeiten",
   "billing.view": "Beiträge, Rechnungen und Zahlungsstand lesen",
   "bookings.edit": "Buchungen für andere eintragen und freigeben",
   "bookings.view": "Buchungskalender sehen und buchen",
   "calls.edit": "Ausschreibungen verwalten, Meldungen bestätigen",
   "calls.view": "Ausschreibungen an die Untereinheiten sehen",
   "cards.edit": "Ausweise (QR-Code) erstellen und sperren",
   "cards.view": "Ausweise sehen und prüfen",
   "chronicle.edit": "Chronik pflegen: Zeitleiste, Einleitung und Bilder",
   "chronicle.view": "Chronik lesen",
   "circulars.edit": "Rundschreiben verfassen und versenden (E-Mails und Serienbriefe)",
   "circulars.view": "Gesendete und empfangene Rundschreiben sehen",
   "competitions.edit": "Wettbewerbe verwalten: anlegen, Wertungen, abschließen, Auswertung",
   "competitions.view": "Wettbewerbe, Wertungen und Ranglisten sehen",
   "docs.edit": "Dokumentenablage verwalten: Ordner, Dokumente, Freigaben",
   "docs.view": "Dokumentenablage lesen",
   "entries.edit": "Meldungen an Veranstalter zusammenstellen und abgeben",
   "entries.view": "Eigene Meldungen sehen",
   "events.edit": "Termine verwalten: Kalender, Kategorien, öffentlicher Link",
   "events.view": "Kalender, Rückmeldungen und Anhänge sehen",
   "expenses.edit": "Auslagen prüfen und freigeben, in Untereinheiten sachlich bestätigen (auszahlen nur mit dem Recht, die Kasse zu führen)",
   "expenses.view": "Auslagen der Mitglieder und ihre Belege sehen",
   "export.full": "Vollständigen Datenexport und Auskunft nach DSGVO erstellen",
   "export.lists": "Mitgliederlisten exportieren (Excel und PDF)",
   "finance.edit": "Kasse führen: Konten, Kategorien, Buchungen, Belege",
   "finance.view": "Kasse, Belege und Berichte lesen (z. B. Kassenprüfer)",
   "helpers.edit": "Dienstpläne anlegen und Helfer einteilen",
   "helpers.view": "Dienstpläne und Einteilungen sehen",
   "infrastructure.edit": "Infrastruktur, Bereiche und Zuordnungen bearbeiten",
   "infrastructure.view": "Infrastruktur wie Schießstand oder Vereinsheim sehen",
   "logins.edit": "Anmeldelinks schicken und Zugänge beenden",
   "logins.view": "Sehen, wer einen Zugang hat",
   "material.edit": "Material, Standorte und Zuordnungen bearbeiten",
   "material.view": "Materialbestand und Zuordnungen sehen",
   "mcp.connect": "KI-Assistenten verbinden: Webseite als Entwurf bearbeiten (nur mit Zwei-Faktor-Anmeldung, nie veröffentlichen, nie mehr als die eigenen Rechte)",
   "meetings.edit": "Versammlungen vorbereiten, einladen und protokollieren",
   "meetings.view": "Versammlungen, Tagesordnungen und Protokolle sehen",
   "members.edit": "Mitglieder anlegen und ändern, Austritte, Import",
   "members.view": "Liste, Akten, Ämter, Ehrungen, Würden und Jubiläen sehen",
   "music.edit": "Musiker und Auftritte bearbeiten",
   "music.view": "Musiker und Auftritte lesen",
   "obligations.edit": "Pflichten anlegen, ändern und als erledigt vermerken",
   "obligations.view": "Pflichten und Fristen des Vereins sehen",
   "orders.edit": "Sammelbestellungen anlegen, Bestellungen eintragen, Ausgabe abhaken; Rechnungen nur zusammen mit dem Recht für Rechnungen",
   "orders.view": "Sammelbestellungen und Bestellungen der Mitglieder sehen",
   "partners.edit": "Geschäftspartner anlegen, ändern und zusammenführen",
   "partners.view": "Geschäftspartner und Ansprechpartner sehen",
   "peering.edit": "Verbund verwalten (Namen und Rechnungen nur zusammen mit den Rechten dafür)",
   "peering.view": "Verbund mit anderen HUBIplan-Instanzen sehen",
   "photos.edit": "Fotos hochladen, Einwilligungen und Freigabelinks",
   "photos.view": "Fotos der Mitglieder sehen",
   "pinboard.edit": "Beiträge an die Pinnwand schreiben, ändern und löschen, auch aus der App",
   "pinboard.view": "Beiträge der Pinnwand sehen",
   "privacy.edit": "Verzeichnis pflegen und Datenpannen dokumentieren",
   "privacy.view": "Verarbeitungsverzeichnis, Auftragsverarbeiter und Datenpannen sehen",
   "registrations.edit": "Anmeldungen einrichten, Teilnehmende anmelden und abmelden",
   "registrations.view": "Anmeldungen, Teilnehmende und Zahlungsstand sehen",
   "results.edit": "Ergebnisse erfassen: Starter, Werte und Stechen (z. B. Schießmeister)",
   "results.view": "Starter und Ergebnisse sehen",
   "roles.edit": "Rollen festlegen und besetzen",
   "roles.preview": "Ansicht als Rolle: HUBIplan so ansehen, wie eine Rolle es sieht (nur lesen, nie mehr als die eigenen Rechte)",
   "roles.view": "Rollen, Rechte und Inhaber sehen",
   "scores.edit": "Notenbestand pflegen: Stücke, Arrangements, Stimmen und Notendateien",
   "scores.view": "Notenbestand lesen",
   "settings.edit": "Organisationsdaten und Korps bearbeiten",
   "settings.view": "Organisationsdaten, Satzung, Mitgliedsarten, Zusatzfelder, Briefvorlage und Impressum sehen",
   "surveys.edit": "Umfragen anlegen, starten und beenden",
   "surveys.view": "Umfragen und Ergebnisse mit Namen sehen",
   "tabs.edit": "Striche eintragen und zurücknehmen, Artikel pflegen; abrechnen nur zusammen mit dem Recht für Rechnungen",
   "tabs.view": "Offene Verzehrkonten und Striche sehen",
   "teams.edit": "Mannschaften anlegen, Kader pflegen und die nächste Saison vorbereiten",
   "teams.view": "Mannschaften und Kader sehen",
   "theme.edit": "Erscheinungsbild ändern",
   "theme.view": "Farben, Logo und Designs sehen",
   "todos.edit": "Aufgaben mit anderen teilen",
   "todos.view": "Eigene und mit mir geteilte Aufgaben",
   "training.edit": "Trainings anlegen, Anwesenheit erfassen, Schießtermine eintragen und bestätigen",
   "training.view": "Trainings, Anwesenheit und Schießbuch sehen",
   "webcontent.edit": "Inhalte der Webseite bearbeiten (Texte und Bilder)",
   "webcontent.view": "Texte und Bilder der Webseite sehen",
   "website.edit": "Webseite einrichten: Zustand, Domains, Vorschau, Bausteine",
   "website.view": "Zustand, Domains, Design und Bausteine sehen"
  }
 }
]
