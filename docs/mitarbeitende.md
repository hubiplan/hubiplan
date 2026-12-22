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
  Konten hängen; Mitarbeitende am Ziel neu aufnehmen.

## Schnittstelle

| Pfad | Zweck |
| --- | --- |
| `GET/POST /api/orgs/<id>/staff/` | Liste mit Tätigkeitsrollen und Arten; neue Beschäftigung (legt bei Bedarf ein Konto an und lädt ein) |
| `GET/PATCH /api/orgs/<id>/staff/<pk>/` | eine Beschäftigung; Ändern mit `version` |
| `GET/POST /api/orgs/<id>/staff/<pk>/end/` | Vorschau (`?day=`) und Beenden zum Tag |
| `GET/POST /api/orgs/<id>/staff/templates/` | Vorlagen; Rolle aus Vorlage anlegen |

## Etappen

1. Beschäftigung, Tätigkeitsrollen, Seite Mitarbeitende (umgesetzt).
2. Rollen von Untereinheiten an Beschäftigungen (umgesetzt).
3. Leitung von Gruppen, Übungseinheiten, Mannschaften, Helferschichten und Kursen.
4. Apps (Android und iOS).
5. Vereinswebseite: Geschäftsstelle als Kontakt.
