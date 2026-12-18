# Architektur: Aufbau und Regeln

HUBIplan ist ein Server mit Schnittstelle (API) und mehrere eigenständige Oberflächen, die nur
über diese Schnittstelle mit ihm sprechen: die Web-Oberfläche (`frontend/`), die Apps für
Android und iOS und die Vereinswebseite. Dieses Dokument beschreibt den Aufbau von Server und
Web-Oberfläche und die Regeln, die für neuen Code gelten.

```mermaid
flowchart TB
    subgraph aussen [Oberflächen und Partner]
        web["Web-Oberfläche<br/>React, TypeScript"]
        android["Android-App<br/>Kotlin, Jetpack Compose"]
        ios["iOS-App<br/>SwiftUI, Paket HubiplanKern"]
        site["Vereinswebseite<br/>Django, ohne eigene Datenbank"]
        ki["KI-Assistenten, Fremdprogramme"]
    end
    subgraph server [HUBIplan-Server]
        caddy["Caddy<br/>HTTPS, liefert die Web-Oberfläche aus"]
        backend["Backend<br/>Django, REST Framework"]
        redis[("Redis<br/>Warteschlange")]
        worker["Worker und Zeitplan<br/>Celery"]
        db[("PostgreSQL<br/>Zeilenschutz je Einheit")]
    end
    web -- "/api/…, Sitzung" --> caddy
    android -- "/api/app/v1/, /api/portal/" --> caddy
    ios -- "/api/app/v1/, /api/portal/" --> caddy
    site -- "/api/public/site/v1/, nur lesend" --> caddy
    ki -- "/api/mcp/, /api/partner/v1/" --> caddy
    caddy --> backend
    backend --> db
    backend -- Aufträge --> redis --> worker --> db
    worker -- "SMTP, IMAP" --> mail["E-Mail"]
    worker -- "Umsätze, wahlweise" --> bank["Bank (FinTS)"]
    worker -- "verschlüsseltes Wecksignal" --> push["Push-Dienste"]
    nextcloud["Nextcloud"] -- "OpenID Connect" --> backend
    backend <-- "verschlüsselte Pakete" --> peer["andere Instanz (Verbund)"]
    db -. "tägliche Sicherung" .-> backup["Sicherung an zweitem Ort"]
```

Pfeile zeigen, wer die Verbindung aufbaut. Keine Oberfläche greift auf die Datenbank zu; jede hat
ihren eigenen Teil der Schnittstelle mit eigener Anmeldung. Alle Dienste des Servers laufen als
Container.

## Server (`backend/`)

Django mit Django REST Framework. Jeder Fachbereich ist eine eigene Django-App.

### Aufgaben der Dateien eines Bereichs

| Datei | Aufgabe |
| --- | --- |
| `models.py` | Daten und ihre festen Regeln (Pflichtfelder, Eindeutigkeit) |
| `serializers.py` | Eingaben prüfen, Daten in JSON wandeln |
| `views.py`, `*_views.py` | Rechte prüfen, Eingaben lesen, einen Dienst aufrufen, antworten |
| `services.py`, Fachmodule | Fachlogik: Abläufe, Berechnungen, alles mit eigener Transaktion |
| `tasks.py` | Hintergrundaufgaben; rufen dieselben Dienste auf wie die Views |
| `urls.py` | Adressen des Bereichs, eingebunden in `config/api_urls.py` |

**Regel:** Fachlogik steht nicht in Views. Abläufe, die mehrere Objekte zusammen ändern,
Berechnungen und alles, was auch eine Hintergrundaufgabe, die App-Schnittstelle oder die
MCP-Schnittstelle braucht, gehören in `services.py` oder ein Fachmodul des Bereichs. So lässt
es sich ohne HTTP testen und wiederverwenden.

**Fachmodule importieren nicht aus Dateien mit Views.** Braucht ein Fachmodul, eine
Hintergrundaufgabe oder ein anderer Bereich eine Funktion, die in einer View-Datei steht, zieht
sie in ein Fachmodul um (`customfields/definitions.py`, `website/public_data.py`). Enthält ein
Fachmodul eine einzelne View, bekommt die View eine eigene Datei daneben
(`organizations/addresses.py` und `addresses_views.py`, `music/scores.py` und `score_views.py`).
Als View-Datei zählt jede Datei mit einer View-Klasse, gleich wie sie heißt. Ausgenommen sind
nur die Adressdateien (`urls.py`, `*_urls.py`), die Views einbinden, und die KI-Schnittstelle
(`mcpserver`), die Views aufruft wie eine Anfrage von außen, damit dieselben Rechte gelten.

**View-Methoden bleiben kurz: höchstens 60 Zeilen.** Die View liest die Eingabe, prüft Rechte,
Sperren und den Versionsstand und baut die Antwort. Den Ablauf dazwischen ruft sie in einem
Fachmodul auf (`todos/changes.py`, `music/settlement_actions.py`, `expenses/transfer_runs.py`).
Länger sein darf eine Methode nur, wenn sie keinen Fachablauf schreibt: Sie bereitet eine Ausgabe
auf, prüft eine Eingabe, spricht ein Anmelde- oder Signaturprotokoll oder verteilt nur an
vorhandene Fachfunktionen. Diese Ausnahmen stehen mit Grund in `LANGE_VIEW_METHODEN`
(`backend/tests/architektur.py`).

**Eine View-Methode schreibt höchstens eine Sorte von Objekten selbst.** Ein einzelnes Objekt
speichern oder löschen darf die View (das ist die Eingabe selbst, meist über einen Serializer).
Schreibt ein Vorgang mehrere Sorten, etwa eine Rechnung, ihre Posten und den Vermerk an der
Buchung, ist das ein Fachablauf: Er steht als Funktion im Fachmodul (`bookings/services.py`
`invoice_for`, `meetings/changes.py` `save_minutes`), ist dort ohne HTTP prüfbar und für
Oberfläche, App, Portal und KI-Schnittstelle derselbe. Dateien im Ablagespeicher zählen nicht
mit. Der Wächter `mehrere_schreibziele()` misst das am Quelltext; Ausnahmen bräuchten einen
Grund in `MEHRERE_SCHREIBZIELE`, bisher gibt es keine.

**Eine View-Datei, ein Thema.** Views zu einem eigenen Gegenstand stehen in einer eigenen Datei
`<thema>_views.py` neben dem Fachmodul: `finance/receipt_views.py` (Belege), `report_views.py`
(Auswertungen), `settings_views.py`, `project_views.py`; `billing/rate_views.py`,
`feerun_views.py`, `dunning_views.py`, `sepa_views.py`, `received_views.py`;
`organizations/department_views.py`, `platform_views.py`; `members/type_views.py`,
`record_views.py`, `erasure_views.py`; `portal/department_views.py`, `member_views.py`,
`login_views.py`; `events/response_views.py`, `attachment_views.py`, `external_views.py`,
`feed_views.py`, `sharing_views.py`, `category_views.py`, `public_views.py`. In `views.py`
bleiben der Zugang (Mixin) und der Kern des Bereichs. Unteraktionen eines Gegenstands (Umfrage
starten, schließen, kopieren) gehören zu dessen Datei. Was ein Thema ist, lässt sich am Quelltext
nicht verlässlich messen; dafür gibt es bewusst keinen Wächter, sondern diese Regel.

Die View bleibt der Ort für die Klammer um den ganzen Vorgang: Eine ändernde View-Methode
läuft in einer Transaktion (`@transaction.atomic`), damit Fachänderung und Protokolleintrag
gemeinsam gespeichert werden oder gar nicht. Dienste prüfen keine Rechte; sie bekommen die
Organisation übergeben und werden nur von Stellen aufgerufen, die Rechte und Zeilenschutz
schon geprüft haben.

Jede Anfrage innerhalb einer Organisation läuft über einen von zwei Einstiegen mit derselben
Reihenfolge: Einheit laden, fremde Einheit 404, abgeschaltetes Modul 404, fehlendes Recht 403,
erst dann den Zeilenschutz der Datenbank setzen.

- `access/api_base.py` (`OrgScopedMixin`): Angaben `read_permission`, `write_permission` und
  `module` an der View.
- `memberaccess/bereich.py` (`zugang()`): für Bereiche mit eigener `access.py`, die Verein und
  Untereinheit gleich behandeln (Pinnwand, Training, Versammlungen …). Eine `access.py` lädt
  Einheit und Rechte nicht selbst (Wächter `test_bereichszugang_nur_ueber_zugang`).

Der Weg einer Anfrage durch einen Bereich:

```mermaid
flowchart LR
    einstieg["Einstieg<br/>Einheit laden, Rechte prüfen,<br/>Zeilenschutz setzen"] --> view["View<br/>Eingabe lesen, antworten,<br/>Transaktion um den Vorgang"]
    view --> dienst["Fachmodul<br/>Abläufe und Berechnungen,<br/>ohne HTTP"]
    dienst --> model["Model<br/>Daten und feste Regeln"]
    model --> db[("PostgreSQL<br/>nur Zeilen der Einheit")]
    andere["Hintergrundaufgaben,<br/>App-, MCP- und Partner-Schnittstelle"] --> dienst
```

### Schichten

```mermaid
flowchart TB
    z["<b>Zusammenführung</b><br/>config · datakeys · datatransfer · demodaten · mcpserver · partnerapi"]
    subgraph fach [Fachmodule]
        f3["<b>Zugänge</b><br/>Startseite, Webseite, Mitgliederbereich, Verbund, App, Datenschutz …"]
        f2["<b>Vorgänge</b><br/>Termine, Kasse, Rechnungen, Versammlungen, Musik, Wettbewerbe, Training …"]
        f1["<b>Stammdaten</b><br/>Satzungen, Zusatzfelder, Mitglieder, Mitgliederzugang, Ehrungen …"]
    end
    g["<b>Grundlagen</b><br/>organizations · accounts · access · audit · outbox"]
    k["<b>Kern</b><br/>core"]
    z -- importiert --> f3 -- importiert --> f2 -- importiert --> f1 -- importiert --> g -- importiert --> k
```

Die Pfeile zeigen die einzige erlaubte Importrichtung; innerhalb einer Stufe gilt die
Reihenfolge in `FACHMODULE`. In die Gegenrichtung gibt es keine Importe, nur Anmeldungen (siehe
unten).

Von unten nach oben; eine Schicht importiert nur gleiche und tiefere:

| Schicht | Bereiche | Inhalt |
| --- | --- | --- |
| Kern | `core` | Mandantentrennung, Verschlüsselung, Dateien, gemeinsame Bausteine |
| Grundlagen | `organizations`, `accounts`, `access`, `audit`, `outbox` | Einheiten, Konten, Rechte, Protokoll, Postausgang |
| Fachmodule | alle übrigen | Mitglieder, Kasse, Termine … |
| Zusammenführung | `config`, `datakeys`, `datatransfer`, `demodaten`, `mcpserver`, `partnerapi` | Adressen, Schnittstellen nach außen, Datenübernahme, Schlüsselwechsel, Demovereine |

Braucht eine tiefere Schicht etwas aus einer höheren, meldet sich die höhere bei ihr an
(Verzeichnis, Signal, Rückruf), statt dass die tiefere sie importiert. Beispiel:
`accounts/signals.py` sendet „Konto wird gelöscht“, „Links entwerten“ und „Geräte abmelden“;
Aufgaben, Geräte, Mitgliederbereich, Verbund und die Anmeldung für andere Dienste hängen sich in
ihrer `signals.py` an. Ebenso melden die Fachmodule ihre Einrichtungspunkte in ihrer `apps.py`
bei `organizations/setup_status.py` an (`setup.py` je Modul), und die Rundschreiben melden dem
Postausgang ihre zugesagten Mails für die Stundengrenze (`outbox/rate.py`). Push an die App schicken die
Fachmodule ebenfalls über den Postausgang (`outbox/push.py`); den Versand meldet der Bereich
`devices` dort an, so hängt kein Fachmodul an den Geräten. Zugänge außerhalb der
Rollen (Mitgliederbereich, Anmeldung für andere Dienste, KI-Assistenten) melden ihre Bereiche bei
`access/elsewhere.py` an, der Mitgliederbereich seine Zugänge bei den Konten
(`accounts/member_access.py`) und die Datenübernahme den Export für die Ausgliederung beim Verbund. Die Modulverwaltung
(`access/modules.py`) erfährt von den Fachmodulen, ob eine Anbindung eingerichtet ist und wo ein
Schalter liegt. Was Impressum, Datenschutztext und Eingabeprüfungen der Einheiten von den
Fachmodulen wissen müssen, steht als benannte Auskunft in `organizations/facts.py`. Fehlt eine Anmeldung, fiele eine Prüfung still weg; deshalb hält
`backend/tests/test_schicht_anmeldungen.py` fest, wer sich wo anmeldet.

Der Kern selbst importiert keine Rechte, kein Protokoll und keinen Postausgang: Die Bausteine für
Anfragen (`access/api_base.py`, `access/reorder.py`) liegen bei den Rechten, und der Postausgang
meldet den Versand der Alarm-Mails bei `core/alarm.py` an.

Was zu einem Fachmodul gehört, liegt auch dort, selbst wenn es Rollen oder Konten berührt: der
Ämter-Import bei den Mitgliedern (`members/office_import.py`), die Kontenliste beim
Mitgliederbereich (`portal/accounts_view.py`).

Die Einheiten fragen Fachmodule über `organizations/facts.py` (Auskünfte) und
`organizations/steps.py` (Abläufe, etwa beim Löschen einer Einheit); der Kern fragt den Baum der
Einheiten über `core/orgtree.py`. Abläufe, die durch die Daten aller Bereiche gehen, liegen in
der Zusammenführung: der Schlüsselwechsel im Bereich `datakeys`.

Was alle Schichten brauchen, liegt im Kern: der Kontext der Änderungsverfolgung
(`core/change_context.py`; das Mitschreiben selbst bleibt im Bereich `changes`), der Schutz
gegen doppeltes Absenden (`core/idempotency.py`, Modell `RequestKey`, Tabelle weiter
`changes_requestkey`) und der private Speicher für Dateien (`core/privatefiles.py`).

### Reihenfolge der Fachmodule

Auch innerhalb der Fachmodule fließt Wissen nur in eine Richtung: Ein Fachmodul importiert nur
Module, auf denen es fachlich aufbaut. Die Reihenfolge steht in `FACHMODULE`
(`backend/tests/architektur.py`) in drei Stufen, jeweils von unten nach oben: Stammdaten
(Personen, Mitgliedschaften und ihre Merkmale), Vorgänge (was ein Verein tut) und Zugänge
(Sichten über viele Bereiche wie Startseite, Webseite, Mitgliederbereich, Verbund und App).
Paare, deren Richtung fachlich feststeht, stehen mit Grund in `FACHMODULE_BAUT_AUF`, etwa
„`billing` baut auf `finance` auf, weil Rechnungen in die Kasse buchen“. Braucht ein tieferes
Modul etwas von einem höheren, meldet sich das höhere an, genau wie zwischen den Schichten.

Der Zugang eines Mitglieds (`PortalAccess`) und die Frage, in welchen Untereinheiten ein Konto
ein Amt hat (`department_contexts`, dazu die Grundlage für Ansichten in einer Untereinheit,
`DepartmentScopedMixin`), liegen deshalb in einem eigenen Bereich `memberaccess` bei
den Stammdaten: Fast jedes Fachmodul braucht sie, der Mitgliederbereich (`portal`) baut nur
darauf auf. Die Tabelle heißt weiter `portal_portalaccess`.

Seit Stufe 3 des Umbaus importiert kein Fachmodul mehr ein höheres, auch nicht in einer
Funktion; der Wächter lässt keine Ausnahme zu.
Eingefroren ist die Zahl der Importe zwischen Bereichen, die innerhalb einer Funktion stehen
(`backend/tests/data/importe_in_funktionen.txt`), weil sie meist nur einen Kreis umgehen und
die Abhängigkeit verstecken. Ein Import gehört an den Anfang der Datei. In einer Funktion bleibt
er nur mit Grund: Ein Test ersetzt die Funktion an ihrem Ursprungsort, ein Kreis innerhalb der
Grundlagen, oder der Import muss spät stehen (Anmeldungen in `apps.py`, Modelle beim Laden).

Sammelstellen über alle Bereiche nutzen Anmeldungen: Für die Auskunft nach Art. 15 DSGVO
liefert jedes Fachmodul in `<bereich>/auskunft.py` seinen Teil und meldet ihn in seiner `apps.py`
bei `members/auskunft.py` an (`register_part`, für Angaben zum Konto `register_account_part`);
Ebenso das Löschen einer Mitgliedschaft: `members/loeschung.py` nimmt Löschschritte (vor dem
Speichern als gelöscht), Spuren (danach) und Schritte für die Vereinsgeschichte an, die die
Fachmodule in `<bereich>/loeschung.py` anmelden.
Die offenen Aufgaben unter „Zu erledigen“ melden die Fachmodule in `<bereich>/open_tasks.py` bei
`members/open_tasks.py` an (Platz in der Liste, Bereich, Ladefunktion).
Für Aufbewahrung und Prüfexport bestimmt die Kasse Fristen und Ablauf (`finance/retention.py`,
`finance/gobd_export.py`); Rechnungen, Auslagen und Musik melden ihre Bestände (`Holding`) und
Tabellen dort an.
`backend/tests/test_schicht_anmeldungen.py` führt die erwarteten Teile, Schritte und Quellen auf.

Die Mitgliederverwaltung (`members`) importiert kein höheres Fachmodul. Was sie dort braucht,
kommt über Anmeldungen: Der Verbund meldet in `members/verbund.py` an, wie er bei fernen
Dachverbänden nachfragt und Wechselanfragen weitergibt; Import- und Exportvorlagen melden in
`members/type_usage.py`, wo sie eine Mitgliedsart nennen. Bausteine, die viele Bereiche nutzen,
liegen im Kern: Excel und CSV einlesen (`core/tabellen.py`), Berichte als PDF und Excel
(`core/berichte.py`), geschützte Dateiablage (`core/privatefiles.py`). Ansichten des
Mitgliederbereichs und der Abteilungen liegen in `portal`, auch wenn sie Daten der Mitglieder
zeigen (eigenes Foto, Mitgliederentwicklung der Abteilung).

Termine sind die Grundlage für Anmeldungen, Versammlungen, Dienstpläne, Wettbewerbe und Umfragen.
Was diese am Termin zeigen oder bei einer Änderung anstoßen (Stand der Anmeldung, Sperren für
Zusagen und Löschen, Folgen einer Verschiebung oder Absage), melden sie in
`<bereich>/termin.py` bei `events/anschluesse.py` an. Wer Beginn oder Absage eines Termins
ändert (Terminansicht, Partner-Schnittstelle, Spielplan und Verbandsabgleich, Termine aus dem
Mailprogramm, Versammlungen), merkt sich vorher den Stand (`events.aenderung.merke`) und ruft
nach dem Speichern `events.aenderung.geaendert` auf: Dort wird erkannt, ob verschoben oder
abgesagt wurde, die Erinnerung geht noch einmal, und die angemeldeten Bereiche erfahren es.
Den Videoraum am Termin liefert ein
angemeldeter Anbieter (`events/video.py`, heute Nextcloud Talk in `oidc/nc_talk.py`).
Qualifikationen gehören zu den Stammdaten nach den Mitgliedern und melden sich wie die
Fachmodule an.

Weitere Anmeldestellen nach demselben Muster: Die Ablage zählt Speicherplatz und hält Dateien
für Rückgängig zurück (`documents/speicher.py`), Aufgaben hängen an Material und verlinken zur
Notenausgabe (`todos/bezuege.py`) und teilen über den Verbund (`todos/verbund.py`), Material
kennt Ausleihen und Belegung (`materials/anschluesse.py`), Wettbewerbe zeigen ihre Herkunft aus
einer Ausschreibung (`competitions/angaben.py`), Rundschreiben hängen sich an Termine
(`events/anschluesse.py`, `events/imip.py`), Anmeldungen stoßen Infoschreiben an
(`registrations/services.py`). Termine aus dem Mailprogramm gehören zum Sammelpostfach der
Verteiler (`circulars/termin_eingang.py`); den Kalenderteil der Einladungen bauen die Termine
selbst (`events/kalenderteil.py`). Die Kasse erreicht die Rechnungen über `finance/rechnungen.py`;
die Quittung als PDF und Beträge liegen bei der Kasse (`finance/quittung_pdf.py`,
`finance/betraege.py`). Ausnahmen, die auch tiefere Bereiche auslösen, liegen im Kern
(`core/verbund.py`).

Braucht ein tieferes Modul ein Modell eines höheren, auf das eines seiner eigenen Modelle (oder
Einheit und Mitgliedschaft) schon verweist, holt es das Modell über diesen Verweis
(`Model._meta.get_field("feld").related_model` oder den Rückverweis wie
`membership.portal_accesses`) statt es zu importieren. Der Verweis ist die fachliche
Abhängigkeit, die schon in den Migrationen steht; ein Import käme nur hinzu. Abläufe des höheren
Moduls (etwas buchen, versenden, prüfen) kommen dagegen immer über eine Anmeldung.

Django-Signale (`post_save`, `post_delete` …) nur für Technisches, das bei *jedem* Speichern
gelten muss, auch nach „Rückgängig“ oder einer Übernahme: Dateien löschen, Zwischenspeicher
leeren, Webhooks der Partner-Schnittstelle, Werte vereinheitlichen, Belegungen als Spiegel der
Zeiten ihres Termins (`bookings/signals.py`). Fachliche Folgen mit einer handelnden Person
(stornieren, gutschreiben, benachrichtigen) laufen über Anmeldungen und werden ausdrücklich
aufgerufen.

Mails gehen nur über `outbox.mail.send`: Nur dort bekommen sie Einheit, Art, Sprache der
Fußzeile und Absendernamen und erscheinen im Postausgang der Einheit.

Zustandswechsel mit Vorbedingung („nur eine abgegebene Meldung lässt sich bestätigen“) stehen
einmal im Fachmodul, lesen die Zeile unter Sperre frisch und prüfen dann (Beispiel
`entries/zustand.py` mit einer Tabelle der erlaubten Wechsel); Ansichten rufen sie nur auf.

### Wächter

`backend/tests/test_architektur.py` schlägt bei jedem Import gegen die Schichtrichtung fehl; es
gibt keine Ausnahmen. Derselbe Test schlägt fehl, wenn eine Datei ohne Views aus einer Datei mit
Views importiert, wenn eine View-Methode länger als 60 Zeilen ist und nicht in der Liste der
begründeten Ausnahmen steht, oder wenn eine Ausnahme nicht mehr nötig ist. Er schlägt auch
fehl, wenn ein Fachmodul keinen Platz in `FACHMODULE` hat, wenn ein Import gegen die Reihenfolge
der Fachmodule dazukommt, wenn mehr Importe zwischen Bereichen in Funktionen stehen als im
Bestand, oder wenn der Bestand kleiner geworden ist und die Datei noch nicht nachgezogen wurde
(Ratsche: Der Bestand darf nur schrumpfen). Er schlägt außerdem fehl, wenn außerhalb von
`outbox` eine Mail gebaut oder gesendet wird oder wenn eine Datei Beginn oder Absage eines
Termins setzt, ohne `events.aenderung.geaendert` aufzurufen.
`backend/tests/test_schicht_anmeldungen.py` hält fest, dass jede Anmeldung
einer höheren Schicht bei einer tieferen vorhanden ist: Fehlte eine, fiele eine Prüfung still weg.

### Gemeinsames der Tests

Eine Testdatei importiert nie aus einer anderen Testdatei. Fixtures und Helfer, die mehrere
Testdateien brauchen, stehen in `backend/tests/vorrat/` (eine Datei je Thema, benannt nach der
Testdatei, aus der sie kamen), allgemeine Testdaten in `factories.py` und `conftest.py`. Eine
Testdatei importiert die Fixtures, die sie braucht, und fordert sie als gleichnamige Parameter an
(dafür ist F811 in `tests/` ausgeschaltet). `test_architektur.py` schlägt fehl, wenn wieder eine
Testdatei aus einer anderen importiert.

## Web-Oberfläche (`frontend/src/`)

React mit TypeScript. Jede Seite hält ihren Zustand selbst; es gibt keine Zustandsbibliothek.

| Ordner | Aufgabe |
| --- | --- |
| `api/` | je Fachbereich Typen und Aufrufe der Schnittstelle, darunter `client.ts` |
| `pages/` | Seiten, nach Fachbereich geordnet; ein Ordner je Fachbereich, benannt wie die zugehörige Django-App (z. B. `finance/`) |
| `components/` | gemeinsame Bausteine und Hooks (`useLoad`, `useForm`, `useUndo` …) |
| `auth/`, `org/`, `help/`, `learning/` | die vier globalen Zustände (React-Kontexte) |

Seiten rufen die Schnittstelle nur über `api/` auf, nie mit `fetch` direkt. Rechte prüfen sie
über die Konstanten `PERM` aus `api/orgs.ts`, nicht über Text wie `'finance.view'`: Ein
Tippfehler wäre sonst still „kein Zugriff“. `api/` selbst bindet nur `api/` und die Übersetzung
ein, nie Bausteine, Seiten oder Lernhilfen; Formen, die auch die Oberfläche braucht (Datumsgenauigkeit,
Menüanordnung, Bildausschnitt …), stehen in `api/typen.ts`. Alles drei hält
`src/test/Schichten.test.ts` fest.

### Dateigröße

Dateien unter `pages/` und `components/` haben höchstens 800 Zeilen
(`src/test/Dateigroesse.test.ts`, ohne Ausnahmen). Geteilt wird nach Zugehörigkeit: Eine
Komponente, die andere Dateien benutzen, steht in einer Datei mit ihrem Namen und nimmt mit, was
nur sie braucht. Was mehrere Dateien eines Bereichs brauchen, steht bei Komponenten in einer
eigenen Datei, bei Funktionen, Typen und Konstanten in `<bereich>Helpers.ts`. Wird eine einzelne
Komponente zu groß, kommen Zustand und Abläufe in einen Hook (`use<Name>.ts`) und große Teile der
Darstellung in eigene Komponenten.

### Stammdaten gemeinsam laden

Einstellungen und Auswahllisten, die viele Seiten brauchen (Kasseneinstellungen, Konten,
Kategorien, Mitgliedsarten, Untereinheiten), lädt `components/masterData.ts` über den
gemeinsamen Zwischenspeicher `useShared` (`components/shared.ts`): Beim Seitenwechsel sind sie
sofort da, mehrere Bausteine laden sie nur einmal. Der Speicher ist bewusst eng gehalten:

- nur im Arbeitsspeicher der Seite, nie im Browserspeicher;
- nach jeder erfolgreichen ändernden Anfrage, beim Abmelden und beim Kontowechsel leer;
- nach einer Minute wird neu geladen;
- nur für Listen und Einstellungen zum Auswählen, nicht für Personen- oder Finanzdaten.

Alles andere lädt weiter `useLoad` je Seite. Der Server prüft jede Eingabe unabhängig davon.

### Adressen der Schnittstelle

`backend/config/api_routen.json` listet alle Adressen des Servers unter `api/` und `_allauth/`.
Ein Backend-Test hält die Liste aktuell, und `frontend/src/test/ApiAdressen.test.ts` prüft, dass
es jede Adresse gibt, die die API-Schicht aufruft. Wer im Server eine Adresse ergänzt, umbenennt
oder entfernt, erzeugt die Liste neu:

```bash
cd backend && python manage.py api_routen config/api_routen.json
```

### Felder der Antworten

Wie Server und Oberflächen beieinander bleiben (Einzelheiten hier und in den folgenden
Abschnitten):

```mermaid
flowchart LR
    tests["Server-Tests<br/>Demoverein, Prüfverein,<br/>Vorstand und Prüfmitglied"]
    tests -- "FELDABGLEICH_SCHREIBEN" --> fa["config/feldabgleich/&lt;bereich&gt;.json"]
    tests -- "WEBSEITE_SCHNITTSTELLE_SCHREIBEN" --> ws["config/webseite_schnittstelle.json<br/>config/webseite_antworten.json"]
    tests -- "APP_SCHNITTSTELLE_SCHREIBEN" --> app["config/app_schnittstelle.json<br/>config/app_antworten.json"]
    fa -- "scripts/feldabgleich.mjs" --> web["Web-Oberfläche<br/>Typen in api/ geprüft"]
    ws -- "Kopie, scripts/schnittstelle.sh" --> site["Vereinswebseite<br/>Nachbildung geprüft"]
    app -- "Kopie, scripts/schnittstelle.sh" --> apps["Android und iOS<br/>jedes gelesene Feld geprüft"]
```

Ändert sich eine Antwort, schlägt der Server-Test fehl, bis die Aufzeichnung bewusst neu
geschrieben ist; danach prüft jede Oberfläche ihre eigenen Typen gegen den neuen Stand.

Die Typen der Antworten schreibt die Web-Oberfläche von Hand (`frontend/src/api/*.ts`). Für
Bereiche mit Feldabgleich ruft `backend/tests/feldabgleich.py` die Adressen für den Demoverein
ab und hält echte Antworten in `backend/config/feldabgleich/<bereich>.json` aktuell (dort, weil die
Testumgebung des Servers den Ordner `frontend` nicht sieht). Daraus erzeugt
`frontend/scripts/feldabgleich.mjs` Daten mit Typangabe in
`frontend/src/test/feldabgleich/<bereich>.ts`; `src/test/Feldabgleich.test.ts` prüft, dass sie zu
den Antworten passen. Die Typprüfung der Oberfläche meldet dann jedes
Feld, das der Server liefert und der Typ nicht kennt, jedes Pflichtfeld, das fehlt, und jede
falsche Art. Damit die Antworten jedes Feld zeigen, füllt `backend/tests/feldabgleich_<bereich>.py`
den Demoverein über die Schnittstelle; Felder ohne Beispiel stehen mit Grund in `OHNE_BEISPIEL`.
Bisher abgeglichen: Mitglieder (Arten, Liste, Akte, Ansprechpartner), Termine (Kategorien,
Liste, Termin, Rückmeldungen, fremde Kalender, Veröffentlichung, Weitergabe), Finanzen
(Einstellungen, Kassenbuch, Konten, Kategorien, Haushalt, Auswertungen, Anlagen, Kassenprüfung,
Veranstaltungen, Quittungen, Rücklagen), Versammlungen (Arten, Liste, Versammlung, Anwesenheit,
Leitung, Beschlussbuch), Auslagen (Listen, Auslage, Einstellungen, Sammelüberweisungen) und
Rechnungen (Überblick, Einstellungen, Beiträge, Altersstufen, Beitragsläufe, Rechnungen,
Mahnstufen, Mandate, Arbeitsstunden). Dazu kommen aus `backend/tests/feldabgleich_weitere.py`
Ehrungen, Umfragen, Bestellungen, Belegung, Training, Meldungen, Rundschreiben, Aufgaben,
Dokumente, Material, Orte, Pflichten, Pinnwand, Satzung und Glückwünsche, aus
`backend/tests/feldabgleich_rest.py` (gefüllt von `feldabgleich_rest_fuelle.py`) API-Zugänge,
Darstellung, Ausweise, Urkunden, Datenschutz, eigene Felder, Hilfe, Dienstpläne, Startseite,
Haushalte, Wettbewerbe samt Geschichte und Statistik, Einheit (Einstellungen, Rechte, Menü,
Protokoll), Mitgliederbereich und Aufnahme und aus `backend/tests/feldabgleich_uebrige.py`
(gefüllt von `feldabgleich_uebrige_fuelle.py`) die übrigen: Webseite, Anmeldungen, Spenden,
Geschäftspartner, Bank, E-Rechnungen, Export und Import, Beitragsnachweise, Impressum,
Briefbogen, Module, Konto, Sitzung, Sprache, Lernen, KI-Verbindungen, Ämter, Konten,
Befähigungen, Statistik, Fotos, Datenübernahme, Geräte, Verbund, Nextcloud, Meldeergebnisse,
Anmeldung, Rückmeldung per Link aus der Einladung und Plattform › Sicherheit. Damit hat jede
Datei unter `frontend/src/api/` mit Antworten vom Server ihren Abgleich. Ein Bereich gehört zu
genau einer Datei unter `frontend/src/api/`; der Typ einer Antwort ist dort ein benannter,
exportierter Typ. Nach einer Änderung an diesen Antworten:

```bash
cd backend && FELDABGLEICH_SCHREIBEN=1 pytest tests/test_feldabgleich.py
cd ../frontend && node scripts/feldabgleich.mjs && npm run typecheck
```

### Öffentliche Schnittstelle der Vereinswebseite

Die Vereinswebseite (`hubiplan-website`) liest nur `/api/public/site/v1/…` und testet gegen eine
nachgebildete Schnittstelle. Damit beide zusammenpassen, hält der Server zwei Dateien fest:

- `backend/config/webseite_schnittstelle.json`: welche Felder jede dieser Antworten hat
  (Feldnamen und Arten der Werte, keine Inhalte). Die Webseite prüft ihre Nachbildung dagegen.
- `backend/config/webseite_antworten.json`: die echten Antworten aller Adressen für fünf
  Beispiele (Demoverein, Prüfverein, dessen Vorschau, Demokapelle, leerer Verein). Die Webseite
  zeichnet daraus in ihren Tests jede Seite.

Der Prüfverein (`backend/tests/webseite_pruefverein.py`) ist der Demoverein, in dem jedes Feld
belegt ist und jede Art von Abschnitt vorkommt. `backend/tests/test_webseite_form.py` hält die
Dateien aktuell und schlägt fehl, wenn die Schnittstelle ein Feld liefert, das kein Beispiel
belegt: Ein neues Feld braucht also gleich ein Beispiel im Prüfverein. Wer eine Antwort ändert,
schreibt beide Dateien neu und zieht die Kopien in `hubiplan-website` nach (dort
`scripts/schnittstelle.sh`):

```bash
cd backend && WEBSEITE_SCHNITTSTELLE_SCHREIBEN=1 pytest tests/test_webseite_form.py
```

### Abschnittsarten der Startseite und Textseiten

Jede Art ist an einer Stelle je Teil beschrieben, nicht in vielen Fallunterscheidungen:

- Server: `ARTEN` in `backend/website/home.py` (Name, Hinweis, nötiger Bereich, Felder für das
  MCP-Werkzeug). Prüfen und Anzeigen gehen über `_pruefe_<art>` und `_zeige_<art>`;
  `tests/test_abschnittsarten.py` prüft, dass es beide für jede Art gibt.
- Web: `ARTEN` in `frontend/src/pages/website/abschnittsarten.ts` (Name, Hinweis, Inhalt eines
  neuen Abschnitts, Formular), dazu die Skizze in `Sketch.tsx`. Beide Tabellen sind
  `Record<HomeKind, …>`, eine fehlende Art fällt also schon bei `tsc` auf.
- Vereinswebseite: Zuordnung Art → Vorlage in `seite/views/aufbau.py` (`hubiplan-website`).

Eine neue Art braucht damit einen Eintrag an jeder dieser Stellen und ein Beispiel im Prüfverein.

### Antworten für die Apps

Die Apps für Android und iOS (`hubiplan-android`, `hubiplan-ios`) schreiben die Typen der
Antworten von Hand. Damit sie zum Server passen, hält der Server fest, was die Apps im
Mitgliederbereich und in der Verwaltung lesen (`/api/app/v1/…`, `/api/portal/<Zugang>/…`,
`/api/app/v1/admin/u/<Einheit>/…`, `/api/app/v1/admin/d/<Untereinheit>/…`):

- `backend/config/app_schnittstelle.json`: welche Felder jede dieser Antworten hat (Feldnamen
  und Arten der Werte, keine Inhalte).
- `backend/config/app_antworten.json`: die echten Antworten für die Zugänge des Demovereins,
  abgerufen mit dem Geräteschlüssel wie von der App, und die Antworten der Verwaltung für den
  Vorstand des Demovereins, abgerufen mit dem Vorstandsschlüssel nach dem Freischalten, ebenso
  die Antworten der Verwaltung einer Untereinheit für den Major des Jägerkorps. Die Apps lesen
  daraus in ihren Tests jede Antwort mit ihren Typen.
- `backend/config/app_ohne_beispiel.txt`: Felder, die noch kein Beispiel belegt (leere Listen,
  Werte, die immer leer sind). Die Liste soll kürzer werden.

`backend/tests/app_pruefmitglied.py` füllt den Demoverein vorher über die Schnittstelle
(Rückmeldung, Umfrage, Versammlung mit Antrag, Aushang, Aufgabe, Rechnung, Mandat, Auslage,
Dienstplan, Rundschreiben, Beitragsnachweis, abgegebene Meldung zu einer fremden Ausschreibung,
Start mit Titel und Pfand in veröffentlichten Wettbewerben, Notenmappe mit Auftritt und
Abwesenheit) und die Untereinheit des Majors (Aufgabe, Termin mit Rückmeldung, Versammlung,
Training mit offenem Einchecken; die Rolle bekommt dafür die Rechte für Aufgaben, Belegung,
Versammlungen und Training).
`backend/tests/test_app_form.py` hält die Dateien aktuell. Wer eine
dieser Antworten ändert, schreibt sie neu und zieht die Kopien in den Apps nach:

```bash
cd backend && APP_SCHNITTSTELLE_SCHREIBEN=1 pytest tests/test_app_form.py
```
