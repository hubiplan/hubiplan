# Interessenten und Probetraining

Wer zum Schnuppern oder Probetraining kommt, ist noch kein Mitglied und hat keinen Antrag gestellt.
Der Verein trägt solche Personen unter Mitglieder › Mitgliedsanträge › Interessenten ein
(`admission/prospects.py`, Modell `admission.Prospect`, Migration `admission 0003`).

- **Angaben** (verschlüsselt): Vorname, Nachname, E-Mail, Telefon, Geburtsjahr, Bemerkung; dazu
  Interesse (Freitext) und optional eine Untereinheit. Name und E-Mail oder Telefon sind Pflicht.
- **Einwilligung**: Ohne `consent: true` wird nichts gespeichert. Der Wortlaut
  (`consent_text`) wird mit Zeitpunkt und Konto am Eintrag festgehalten.
- **Probetermine**: Liste mit Datum, Uhrzeit, Hinweis, „war da“; höchstens 20.
- **Erinnerung**: Celery-Aufgabe `admission.tasks.remind_prospects` täglich 17:05 Uhr schickt am
  Vortag eines Probetermins eine Mail (einmal je Termin, nur mit `remind` und E-Mail).
- **Einladung**: `POST …/prospects/<id>/invite/` schickt den Link zum Online-Antrag
  (`/mitglied-werden/<Schlüssel>`); ohne eingeschalteten Online-Antrag 400.
- **Löschfrist**: Jede Änderung setzt `last_contact`. Gelöscht wird sechs Monate danach, bei
  „Mitglied geworden“ oder „kein Interesse mehr“ 30 Tage danach (dieselbe tägliche Aufgabe).
- **Rechte**: lesen mit `members.view`, ändern mit `members.edit`; Zeilenschutz je Verein.
- **Schnittstelle**: `GET/POST /api/orgs/<Verein>/prospects/` (`?ansicht=alle` auch
  abgeschlossene), `GET/PATCH/DELETE …/prospects/<id>/`, `POST …/<id>/trials/`,
  `PATCH/DELETE …/<id>/trials/<n>/`, `POST …/<id>/invite/`.
- Das Protokoll vermerkt Anlegen, Löschen und Einladung ohne Namen, damit nach der Löschfrist
  nichts zur Person übrig bleibt.
