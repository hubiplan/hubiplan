# Module

Einzige Quelle: `backend/access/modules.py` (Modulverzeichnis). Die Oberfläche liest es über
`GET /api/modules/`; der Rechtekatalog (`access/catalog.py`) leitet daraus ab, welche Module
abschaltbar sind und welche eine neue Einheit bekommt.

- **Freigegeben** (Plattform, Obergrenze) steht in `Organization.released_modules`, gepflegt unter
  Plattform › Module (je Einheit, `PATCH /api/platform/orgs/<id>/`; `apply_release`: neu Freigegebenes wird eingeschaltet, Entzogenes
  aus). Leer heißt für eine Fassung: wie eingeschaltet (`released_of`).
- Die Einheit schaltet unter Einstellungen › Module (`/api/orgs/<id>/modules/`, Recht
  `settings.*`, `apply_enabled`) innerhalb der Freigabe ein und aus; `dry_run` zeigt vorher,
  was mit ein- oder ausgeschaltet wird, und in `kept` je ausgeschaltetem Modul die Zahl der
  Einträge, die erhalten bleiben (`module_counts`: Tabellen der Code-Bereiche mit Feld
  `organization`, ohne Einstellungen).
- **Zusatzfunktionen** (`EXTRAS`: Schalter eines Moduls ohne eigene Seiten, etwa Zählprotokoll,
  DATEV, Rücklagen, SEPA, Umsatzsteuer, Wallet, Bankanbindung, Kündigung im Mitgliederbereich,
  Fahrtkosten, Vorschüsse, persönlicher Auslagenlink) stehen in derselben Antwort unter `extras` und werden mit
  `PATCH {extras: {id: bool}}` geschaltet, nur bei eingeschaltetem Modul. Es sind dieselben
  Felder wie in den Einrichtungsseiten der Module. Jeder Schalter, der für die ganze Einheit
  gilt, gehört hierher; bewusst nicht: Zu- und Absagen (je Termin) und Online-Bezahlung (braucht
  einen eingerichteten Anbieter).
- **Eingeschaltet** steht in `Organization.enabled_modules`. Abfragen im Code nutzen die
  Kennung aus dem Verzeichnis, für Untereinheiten `module_on(org, id)` (sie erben die Module
  ihres Vereins; Kasse, Rechnungen und Webseite führen sie selbst).
- **Untereinheiten** mit eigenem Arbeitsbereich: Der Verein blendet Module, die dort auf den
  eigenen aufbauen (Steuern, Zuwendungen, Social Media), je Einheit aus
  (`Organization.unit_hidden_modules`, leer = alle). `module_on` beachtet das auch für die
  Einheiten darunter (`unit_hidden`).
- **Gruppen** folgen den Bereichen des Menüs (Mitglieder, Planung, Vereinsleben, Kommunikation,
  Webseite, Finanzen, Anbindungen). In einer Gruppe steht ein Modul vor denen, die darauf
  aufbauen; die Oberfläche rückt diese darunter ein (`moduleTree` in `frontend/src/api/modules.ts`).
- **Weitergabe:** Mit `modules_pass_down` (Schalter der Plattform unter Plattform › Module) gibt ein Dachverband seinen
  Vereinen unter Untereinheiten selbst Module frei (`released_modules` am Vereins-Endpunkt
  `/api/orgs/<id>/clubs/<club>/`, `apply_release`).
- **Vorlagen** (`TEMPLATES`, `GET /api/modules/templates/`): schlagen beim Anlegen unter
  Plattform › Einheiten Module und die Bezeichnung der Untereinheiten vor; gespeichert wird
  nur das Ergebnis.
- **Rechte** eines abgeschalteten Moduls wirken nicht (`Area.module`), bleiben aber an der
  Rolle gespeichert.
- **Pfade ohne eigenes Rollenrecht** (Mitgliederbereich, Ehrungen, Würden, Social Media) bindet
  `access/module_gate.py` (`gate`, `gate_names`, `needs_module`) an das Modul; sonst 404.
- **Mitgliederbereich:** Es entscheidet nur das Modul `portal` (`module_on(org, "portal")`).
  `member_portal_enabled` ist ein Spiegel, den `Organization.save` gleich hält (Exportdateien,
  Rückweg); `tests/test_modulnamen.py` lässt ihn nur dort lesen.
- **Code-Bereiche** (`apps` je Modul, `MODULE_OF_APP`): Ein Django-Bereich, der ganz einem
  Modul gehört, steht dort. `tests/test_modul_bereiche.py` prüft: Bereiche gibt es und gehören
  nur einem Modul; wer im Code auf einem Bereich aufbaut (`FACHMODULE_BAUT_AUF`), setzt dessen
  Modul voraus (Ausnahmen mit Grund in `OHNE_VORAUSSETZUNG`). `tests/test_modul_aus_routen.py`
  prüft, dass die GET-Pfade eines Moduls ohne das Modul nicht antworten. Ohne `apps` bleiben
  Module, deren Code in einem gemeinsamen Bereich liegt.
- **Kennungen, die leicht verwechselt werden:** `awards` ist „Ehrungen & Jubiläen“ (Code in
  `members`, Ehrungen am Mitglied), nicht die Wanderpokale und Auszeichnungen im Wettbewerb
  (`competitions/awards.py`, Modul `competitions`). `docs` liegt im Bereich `documents`,
  `material` und `infrastructure` im Bereich `materials`, `mcp` in `mcpserver`, `api` in
  `partnerapi`.
- **Voraussetzungen** (`requires`, `requires_any`) nimmt das Backend beim Speichern mit
  (`with_requirements`).
- **Chronik:** eigener Menüpunkt „Chronik“ (`/chronik`, Recht `chronicle.*`). Gespeichert wird
  wie bisher als Textseite „geschichte“ der Webseite (Entwurf, Fassungen, Bilder, öffentliche
  Schnittstelle unverändert); ohne Webseite legt `GET /api/orgs/<id>/chronicle/` eine
  ausgeschaltete Webseite als Ablage an. Inhalte-Ansichten mit `chronicle_ok` lassen
  Chronik-Rechte nur an diese Seite und die Bilder.
- **Steuern & Gemeinnützigkeit:** Die Schalter „steuerliche Bereiche“ und „Rücklagen führen“
  bleiben gespeichert, wirken aber nur mit dem Modul (`Organization.tax_areas_on`,
  `reserves_on`). **Zuwendungsbestätigungen:** `finance.donations.available` fragt das Modul ab.
  Beide gelten für eine Untereinheit mit eigener Kasse, wenn ihr Verein sie eingeschaltet hat.
- **Notenarchiv:** Notenbestand und Katalogimport (`music/scores.py`, Recht `scores.*`). Lesen
  dürfen auch Musik-Rollen (Programme, Proben). Ohne Musik eigener Menüpunkt „Noten“ (`/noten`).
- **Schießsport:** Scheibenkatalog, Treffer, Fotoauswertung und Vogelschießen
  (`competitions/urls.py`, `SHOOTING`); neue Scheiben und Vogelschießen nur mit Modul,
  gespeicherte Scheiben bleiben.
- `tests/test_modulnamen.py` prüft, dass jede im Code und in der Hilfe (`modul:`) abgefragte
  Kennung im Verzeichnis steht.
- Exportdateien tragen `modules_schema`; ältere Dateien ergänzt `upgrade_modules`, damit nichts
  verschwindet.

| Gruppe | Modul | Kennung | Vorgabe | Setzt voraus |
|---|---|---|---|---|
| Mitglieder | Mitglieder | `members` | an | – |
| | Mitgliederbereich | `portal` | an | Mitglieder |
| | Mitgliedsausweise | `cards` | aus | Mitglieder |
| | Ehrungen & Jubiläen | `awards` | an | Mitglieder |
| | Qualifikationen | `qualifications` | an | Mitglieder |
| | Würden | `honors` | aus | – |
| Planung | Termine | `events` | an | – |
| | Anmeldungen | `registrations` | aus | Termine, Beiträge und Rechnungen |
| | Versammlungen | `meetings` | aus | Termine |
| | Helferdienste | `helpers` | aus | Termine |
| | Fahrgemeinschaften ([fahrgemeinschaften.md](fahrgemeinschaften.md)) | `rides` | aus | Termine, Mitgliederbereich |
| | Training und Anwesenheit | `training` | aus | Mitglieder |
| | Mannschaften ([mannschaften.md](mannschaften.md)) | `teams` | aus | Mitglieder, Termine |
| | Punktekarten | `punchcards` | aus | Training, Beiträge und Rechnungen |
| | Aufgaben | `todos` | an | – |
| | Fristenkalender | `obligations` | an | – |
| | Material | `material` | aus | – |
| | Räume und Anlagen | `infrastructure` | aus | – |
| | Belegung | `bookings` | aus | Material oder Räume |
| Vereinsleben | Wettbewerbe | `competitions` | aus | – |
| | Schießsport | `shooting` | aus | Wettbewerbe |
| | Meldungen | `entries` | aus | – |
| | Ausschreibungen | `calls` | aus | – |
| | Notenarchiv | `scores` | aus | – |
| | Musik | `music` | aus | Termine, Notenarchiv |
| | Chronik | `chronicle` | aus | – |
| | Bestellungen | `orders` | an | – |
| | Verzehrkonto | `tabs` | aus | Mitglieder, Beiträge und Rechnungen |
| Kommunikation | Rundschreiben | `circulars` | an | – |
| | Pinnwand | `pinboard` | an | – |
| | Umfragen | `surveys` | an | – |
| | Dokumente | `docs` | an | – |
| Webseite | Webseite | `website` | aus | – |
| | Social Media | `social` | aus | Webseite |
| Finanzen | Kasse | `finance` | an | – |
| | Steuern & Gemeinnützigkeit | `tax` | aus | Kasse |
| | Zuwendungsbestätigungen | `donations` | aus | Kasse |
| | Zuschüsse und Fördermittel ([zuschuesse.md](zuschuesse.md)) | `grants` | aus | Kasse |
| | Auslagen erstatten | `expenses` | aus | Kasse, Mitgliederbereich |
| | Beiträge und Rechnungen | `billing` | an | – |
| Anbindungen | KI-Assistenten | `mcp` | aus | Webseite |
| | API für andere Programme ([api.md](api.md)) | `api` | aus | – |

Konzept und weitere Schritte: Projektunterlage „Module neu ordnen“.
