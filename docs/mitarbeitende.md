# Mitarbeitende ohne Mitgliedschaft

Ein Verein kann Menschen beschäftigen, die nicht Mitglied sind: Angestellte der Geschäftsstelle,
Minijobber, Honorarkräfte (Übungsleitung, Hauswart), Freiwilligendienst oder beauftragte
Dienstleister (Lohnbüro, Steuerkanzlei). Sie brauchen Zugriff auf bestimmte Teile der
Verwaltung, aber keine Mitgliedsakte.

Modul: `staff` („Mitarbeitende“, Gruppe Verbindungen, für Vereine und Dachverbände, zunächst
ausgeschaltet). Seite: Einstellungen › Mitarbeitende. Rechte: `roles.view` zum Ansehen,
`roles.edit` zum Ändern; Ändern verlangt eine frische Zwei-Faktor-Bestätigung.

## Modell

- `access.Employment` (Beschäftigung) je Einheit: Konto (`user`), optional Akte (`person`),
  Vor- und Nachname, Tätigkeit (freier Text), Art (`employed`, `minijob`, `fee`, `volunteer`,
  `external`), dienstliches Telefon, Beginn und Ende. Name und Telefon sind verschlüsselt.
- `Role.kind`: `office` (Amt, wie bisher) oder `activity` (Tätigkeit). Eine Tätigkeit ist nie
  Vorstand, nie vertretungsberechtigt, nie auf dem Briefbogen und nie in der Ämterchronik.
- `RoleAssignment.employment`: Rollen aus einer Beschäftigung. Sie folgen deren Zeitraum und enden
  mit ihr. Andere Rollen desselben Kontos (etwa als Kassenprüfer) bleiben unberührt.

- Rollen von Untereinheiten: Eine Beschäftigung kann statt oder neben Tätigkeitsrollen auch Rollen
  selbst verwalteter Untereinheiten haben. Sie geben Rechte nur dort und darunter
  (`memberaccess.services.department_contexts`), nie in der ganzen Einheit; der Standardmanager
  `RoleAssignment.objects` lässt sie deshalb aus.

Eine Beschäftigung ist keine Mitgliedschaft: Sie zählt nicht in Statistiken, Beiträgen oder
Bestandsmeldungen.

## Regeln

- Zwei-Faktor-Anmeldung ist Pflicht, wie für jedes Konto mit Rechten (`accounts/mfa_policy.py`).
- Die Verpflichtung auf Vertraulichkeit gilt für Rollen aus einer Beschäftigung immer; abschaltbar
  ist sie nur für Ämter (`privacy/vertraulichkeit.py`).
- Bei Art `external` weist die Oberfläche auf den Vertrag zur Auftragsverarbeitung hin.
- Rechte reichen nie weiter als die Rollen; Feldrechte gibt es nicht.
- Leitung ohne Rolle: Trainingsgruppen (`GroupMember`), Trainings (`SessionLeader`), Mannschaften
  (`TeamMember`, nie als Spieler), Kurse (`CourseLeader`) und Helferschichten (`ShiftAssignment`)
  nennen entweder `membership` oder `employment`. Die Zuordnung ist das Recht (`access/leads.py`):
  Sie öffnet genau diese Gruppen, solange die Beschäftigung läuft und das Modul an ist. Ein
  Wächter in der Datenbank lehnt Beschäftigungen anderer Einheiten ab.
- Mails (Erinnerung an Schichten, Nachrichten der Mannschaft) gehen an die Adresse des Kontos.
- Das Ende einer Beschäftigung beendet Rollen und Leitungen am selben Tag. Die Fachmodule melden
  dafür bei `leads.register` an, was endet (Vorschau) und was aufzuräumen ist: Künftige Trainings
  verlieren die Leitung, künftige Schichten werden frei. Vergangenes bleibt als Nachweis.
- Übungsleiterstunden zählen auch für Mitarbeitende; „Auszahlung anlegen“ lässt sie aus, weil sie
  über ihren Vertrag bezahlt werden.
- Ein Jahr nach dem Ende leert die tägliche Aufgabe `mitarbeitende-aufraeumen`
  (`access.tasks.staff_daily`) Telefon und Aktenverweis und setzt `reduced_at`. Danach bleiben
  nur Name, Tätigkeit und Zeitraum; die Beschäftigung lässt sich nicht mehr ändern. Das Konto
  selbst folgt den üblichen Löschfristen.

## Vorlagen

Für den Start gibt es Vorlagen für Tätigkeitsrollen (`access/staff.py`, `TEMPLATES`):
Geschäftsstelle, Buchhaltung, Hauswart, Theke und Kasse. Eine Vorlage legt eine Rolle der Art
Tätigkeit mit den Rechten an, die es in der Einheit gibt; danach lässt sie sich unter Rollen und
Rechte frei anpassen.

## Datenschutz

- Datenschutzkonzept: eigene Verarbeitung „Mitarbeitende“ (`access/datenschutz.py`), Rechtsgrundlage
  Art. 6 Abs. 1 lit. b DSGVO und § 26 BDSG.
- Auskunft nach Art. 15: Teil „beschaeftigung“ (`privacy/auskunft.py`).
- Datenübernahme in eine andere Instanz: Beschäftigungen werden nicht übernommen, weil sie an
  Konten hängen; Mitarbeitende am Ziel neu aufnehmen. Ihre Leitungen fehlen dort ebenso.

## Vereinswebseite

Webseite › Kontaktformular › Geschäftsstelle (`Website.office_*`, `website/office.py`): Funktionsadresse,
Telefon und Öffnungszeiten stehen auf der Kontaktseite, das Formular kann an die Funktionsadresse
schicken (Empfänger `geschaeftsstelle`). Name und Tätigkeit einer Person erscheinen nur mit
eingetragener Einwilligung (`Employment.website_consent_on`), eingeschaltetem Modul und während der
Beschäftigung. Der erzeugte Datenschutztext nennt sie dann. Öffentlich: Feld `office` in
`GET /api/public/site/v1/<Schlüssel>/contact/`.

## Schnittstelle

| Pfad | Zweck |
| --- | --- |
| `GET/POST /api/orgs/<id>/staff/` | Liste mit Tätigkeitsrollen und Arten; neue Beschäftigung (legt bei Bedarf ein Konto an und lädt ein) |
| `GET/PATCH /api/orgs/<id>/staff/<pk>/` | eine Beschäftigung; Ändern mit `version` |
| `GET/POST /api/orgs/<id>/staff/<pk>/end/` | Vorschau (`?day=`) und Beenden zum Tag |
| `GET/POST /api/orgs/<id>/staff/templates/` | Vorlagen; Rolle aus Vorlage anlegen |
| `GET /api/me/contexts/` | `leading`: je Beschäftigung oder Mitgliedschaft mit Leitung `kind`, `base` und `areas` |
| `/api/leading/<Beschäftigung>/training/manage/…` | geleitete Trainings: Anwesenheit und Einchecken wie im Mitgliederbereich |
| `/api/leading/<Beschäftigung>/courses/…` | geleitete Kurse: Kurstage und Anwesenheit |
| `/api/leading/<Beschäftigung>/teams/…` | geleitete Mannschaften, gleiche Wege wie im Mitgliederbereich |
| `GET /api/leading/<Beschäftigung>/helpers/` | eigene Helferschichten |

Im Browser zeigt „Meine Leitung“ (`/leitung`, `frontend/src/pages/leading/`) alles davon; Mitglieder
sehen dort ihre Trainings und Kurse, Mannschaften und Dienste weiter unter „Mein Bereich“.

## Etappen

1. Beschäftigung, Tätigkeitsrollen, Seite Mitarbeitende (umgesetzt).
2. Rollen von Untereinheiten an Beschäftigungen (umgesetzt).
3. Leitung von Gruppen, Trainings, Mannschaften, Helferschichten und Kursen (umgesetzt).
4. Apps (Android und iOS): „Meine Leitung“ und Mitarbeitende zum Nachsehen (umgesetzt).
5. Vereinswebseite: Geschäftsstelle als Kontakt (umgesetzt).
