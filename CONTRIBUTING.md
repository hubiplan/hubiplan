# Mitwirken an HUBIplan

Danke für dein Interesse! Fehlermeldungen, Verbesserungsvorschläge und Pull Requests sind
willkommen. Contributions in English are welcome as well.

## Bevor du loslegst

- **Fehler und Ideen** als [Issue](https://github.com/hubiplan/hubiplan/issues) melden. Für
  größere Änderungen bitte zuerst ein Issue eröffnen und den Weg absprechen, damit keine
  Arbeit umsonst ist.
- **Sicherheitslücken** nie öffentlich, sondern wie in [SECURITY.md](SECURITY.md) beschrieben.
- **Nur erfundene Daten**: in Code, Tests, Beispielen, Bildschirmfotos und Fehlerberichten
  nie echte Namen, Anschriften, Bankverbindungen oder Fotos von Vereinsmitgliedern.
- **Keine Geheimnisse**: keine Passwörter, Schlüssel oder `.env`-Dateien einchecken.
- **Öffentliche Unterlagen neutral halten**: Serverziele, persönliche Rechnerpfade, konkrete
  Betriebs-/Kundenplanung und interne Chat-/Projektlinks bleiben privat. Das gilt auch für PR-Texte.
- **Git-Metadaten prüfen**: Wer keine persönliche E-Mail-Adresse veröffentlichen möchte, setzt
  vor dem ersten Commit lokal `git config user.email "ID+NAME@users.noreply.github.com"`
  mit der eigenen Adresse aus den GitHub-E-Mail-Einstellungen. Bereits veröffentlichte
  Commit-Metadaten ändern sich dadurch nicht.

## Pull Requests

1. Repository forken, einen Branch anlegen, Änderung mit Tests umsetzen.
2. Prüfen:
   ```bash
   cd backend && ruff check . && ruff format --check .
   cd frontend && npm run typecheck && npm run lint && npm run format:check
   scripts/test.sh HEAD     # vollständiger Test in Wegwerf-Containern (Linux/WSL mit Docker)
   ```
3. Pull Request gegen `main` öffnen und kurz beschreiben, was sich ändert und warum.
   Den Abschnitt „Für die Änderungshinweise“ der Vorlage auf Deutsch und Englisch ausfüllen;
   daraus entsteht das Changelog des nächsten Releases ([docs/releases.md](docs/releases.md)).

Hinweise zum Stil:

- Oberfläche, Dokumentation und Commit-Nachrichten sind **deutsch**, in einfacher Sprache.
- Namen im Code: **Fachbegriffe deutsch**, wie Vereine sie sagen (`auskunft`, `beitragslauf`,
  `ueberweisung`), **technische Begriffe englisch** (`view`, `serializer`, `cache`, `retry`).
  Das gilt für neue Namen; bestehende werden nicht eigens umbenannt, nur wenn ohnehin an der
  Stelle gearbeitet wird.
- Neue Funktionen allgemein halten: HUBIplan soll für Vereine jeder Art passen, nicht nur
  für eine Vereinsform. Besonderheiten gehören hinter Schalter oder Einstellungen.
- Fachlogik gehört im Backend in `services.py` oder ein Fachmodul, nicht in Views; Bereiche
  importieren nur gleiche und tiefere Schichten. `backend/tests/test_architektur.py` prüft das
  ([docs/architektur.md](docs/architektur.md)).
- Neue, umbenannte oder entfernte Adressen im Server: `backend/config/api_routen.json` mit
  `python manage.py api_routen config/api_routen.json` neu erzeugen; die Web-Oberfläche prüft
  ihre Aufrufe dagegen ([docs/architektur.md](docs/architektur.md)).
- Geänderte Antworten in einem Bereich mit Feldabgleich (Mitglieder, Termine, Finanzen,
  Versammlungen, Auslagen, Rechnungen): Antworten neu schreiben
  (`FELDABGLEICH_SCHREIBEN=1 pytest tests/test_feldabgleich.py`, dann im Ordner `frontend`
  `node scripts/feldabgleich.mjs`) und die Typen der Oberfläche anpassen ([docs/architektur.md](docs/architektur.md)).
- Geänderte Antworten für die Apps (`/api/app/v1/`, `/api/portal/…`): mit
  `APP_SCHNITTSTELLE_SCHREIBEN=1 pytest tests/test_app_form.py` neu aufzeichnen und die Kopien
  in beiden Apps nachziehen ([docs/architektur.md](docs/architektur.md)).
- Geänderte Antworten unter `/api/public/site/v1/`: neue Felder im Prüfverein belegen
  (`backend/tests/webseite_pruefverein.py`), `backend/config/webseite_schnittstelle.json` und
  `webseite_antworten.json` neu schreiben und die Kopien in `hubiplan-website` nachziehen
  ([docs/architektur.md](docs/architektur.md)).
- Neue Abhängigkeiten müssen mit der AGPL-3.0 verträglich sein (z. B. MIT, BSD, Apache-2.0,
  LGPL, MPL-2.0). Nicht möglich: GPL-2.0-only, SSPL, „nur nicht-kommerziell“, proprietär.
  Siehe [docs/lizenzen.md](docs/lizenzen.md).
- Fremde Dateien (Schriften, Bilder, übernommener Code) mit Rechteinhaber und Lizenz in
  `REUSE.toml` eintragen; `reuse lint` prüft das ([docs/lizenzen.md](docs/lizenzen.md)).
- Python-Pakete stehen mit Prüfsummen fest: neue oder geänderte Pakete in `backend/requirements.in`
  bzw. `backend/requirements-dev.in` eintragen und `scripts/pakete-sperren.sh` laufen lassen;
  `scripts/test.sh` prüft die Pakete zusätzlich mit `pip-audit`.
- Jeder neue Text der Oberfläche und des Backends gleich auch auf Englisch (`t()` und
  `frontend/src/i18n/en.json`, Backend `gettext` und `backend/locale/en`), siehe
  [docs/uebersetzung.md](docs/uebersetzung.md).
- Wer eine Seite oder einen Ablauf ändert, passt die Hilfe in `frontend/src/help/` (Deutsch und
  Englisch) im selben Pull Request an ([docs/hilfe.md](docs/hilfe.md)).
- Änderungen an der Schnittstelle für die Apps (`/api/app/v1/`, [docs/app.md](docs/app.md))
  ziehen beide Apps nach: [hubiplan-android](https://github.com/hubiplan/hubiplan-android) und
  [hubiplan-ios](https://github.com/hubiplan/hubiplan-ios).
- Änderungen an der API für andere Programme (`/api/partner/v1/`, [docs/api.md](docs/api.md))
  bleiben innerhalb von `v1` abwärtsverträglich; die OpenAPI-Kopie
  `backend/partnerapi/openapi.json` wird mit
  `python manage.py api_openapi partnerapi/openapi.json` neu erzeugt (die Produktwebseite
  zeigt eine Kopie davon unter `technik/api/`).
- GitHub Actions laufen nur von Hand; vor dem Merge testet der Betreuer jeden Pull Request
  lokal über den Merge-Zug (`scripts/zug.sh <PR>`), der ihn auf dem neuesten `main` prüft.

## Beitragsbedingungen

HUBIplan steht unter der AGPL-3.0-or-later. Damit das Projekt auch künftig auf veränderte
Anforderungen reagieren kann (z. B. Zusatzerlaubnisse nach AGPL § 7 wie für die
Google-Bibliotheken der Android-App, oder eine spätere Lizenzanpassung), gelten für jeden
Beitrag diese Bedingungen. Mit dem Einreichen eines Pull Requests stimmst du ihnen zu:

1. **Eigene Arbeit.** Der Beitrag stammt von dir, oder du bist berechtigt, ihn unter diesen
   Bedingungen einzureichen. Enthält er fremden Code, nennst du Herkunft und Lizenz. Gehört
   dein Beitrag rechtlich deinem Arbeitgeber oder Auftraggeber, hat dieser zugestimmt.
2. **Lizenz.** Du stellst den Beitrag unter die AGPL-3.0-or-later, wie das übrige Projekt.
3. **Zusätzliches Nutzungsrecht.** Du räumst Ralf Philipsen (Philipsen EDV) als Herausgeber
   zusätzlich ein einfaches, zeitlich und räumlich unbeschränktes, unentgeltliches und
   unwiderrufliches Recht ein, deinen Beitrag auch unter anderen Lizenzbedingungen zu nutzen,
   zu bearbeiten und weiterzugeben, einschließlich Zusatzerlaubnissen nach AGPL § 7. Dieses
   Recht darf er an Nachfolger in der Herausgeberschaft übertragen. Im Gegenzug sagt der
   Herausgeber zu, deinen Beitrag stets auch unter einer von der Free Software Foundation
   oder der Open Source Initiative anerkannten freien Lizenz zugänglich zu halten.
4. **Deine Rechte bleiben.** Du behältst dein Urheberrecht und darfst deinen Beitrag
   weiterhin beliebig selbst nutzen.
5. **Nennung.** Du wirst über die Git-Historie als Urheber genannt.
6. **Keine Gewährleistung.** Du gibst den Beitrag ohne Gewährleistung, soweit das Gesetz
   dies zulässt.

Die Pull-Request-Vorlage fragt die Zustimmung mit einem Häkchen ab.

> **English summary:** By submitting a pull request you confirm that you have the right to
> contribute it, you license it under AGPL-3.0-or-later, and you additionally grant Ralf
> Philipsen (Philipsen EDV) a non-exclusive, perpetual, irrevocable, royalty-free right to
> use and distribute your contribution under other license terms as well (including
> additional permissions under AGPL section 7); in return your contribution always stays
> available under a free software license. You keep your copyright. The German text above is
> binding.
