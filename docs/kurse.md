# Kurse über mehrere Termine

Eine Anmeldung (Modul Anmeldungen) an einem Serientermin gilt als **Kurs**: Gäste und Mitglieder
melden sich einmal für alle Termine an und zahlen die Teilnahmegebühr einmal. Es gibt kein eigenes
Kursmodell; Grundlage sind `Event.is_series` und die Termine der Serie (`registrations/course.py`).

- **Kurstage**: die Termine der Serie ohne ausgefallene, höchstens 200. Ohne Enddatum der Serie
  zählen die Termine bis ein Jahr nach dem ersten.
- **Anzeige**: Die öffentliche Anmeldeseite und „Meine Anmeldung“ nennen die Kurstage
  (`course_days`), die Bestätigungsmail ebenso.
- **Anwesenheit je Kurstag**: `GET/PUT /api/orgs/<Verein>/events/<id>/registration/course/`
  (`day`, `present`: Teilnehmer-IDs). Gespeichert in `Participant.attended` (Liste von Daten,
  Migration `registrations 0015`). Nur Kurstage bis heute.
- **Teilnahmebescheinigung**: nennt „an n von m Kurstagen“, sobald Anwesenheit erfasst ist;
  eine eingetragene Qualifikation bekommt das Datum des letzten Kurstags.
- **Löschfristen**: Gastdaten werden erst nach dem letzten Kurstag (Ende der Serie) gelöscht, nicht
  nach dem ersten Termin.
- **Auskunft**: Teilnehmer erhalten die erfassten Kurstage in der Datenauskunft.
