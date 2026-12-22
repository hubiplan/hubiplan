# Schnittstelle für die HUBIplan-App

Die Android-App (Repository `hubiplan-android`) spricht nur mit der HUBIplan-Instanz
des Mitglieds. Die öffentliche Schnittstellenbeschreibung steht in diesem Dokument.
Aufbau, Werte und Symbole beider Apps beschreibt [app-gestaltung.md](app-gestaltung.md).

## Anmelden (Schritt A1)

Die App bekommt einen **Geräteschlüssel** (`hpd_…`) und schickt ihn als
`Authorization: Bearer hpd_…`. In der Datenbank steht nur die SHA-256-Prüfsumme.

Wege zum Schlüssel:

| Weg | Ablauf |
|---|---|
| QR-Code | Im Browser unter „Mein Konto › App & andere Instanzen › App auf dem Telefon“ `POST /api/app/v1/pairing/` (nur mit Sitzung). Der QR-Code enthält `https://<Instanz>/app/verbinden#code=<Code>`, 10 Minuten gültig, einmal nutzbar. Die App schickt `POST /api/app/v1/pair/` mit `{"code", "name", "platform", "app_version"}`. Der Browser fragt `GET /api/app/v1/pairing/<id>/` alle 3 Sekunden ab und zeigt nach dem Scannen „Verbunden: <Gerät>“. Die App zeigt vor dem Verbinden die Adresse der Instanz und fragt nach. |
| Anmeldelink | Wie oben, aber `{"login_link": "<Token aus /anmelden/link/<Token>>"}`. Nicht für Vorstände und Konten mit 2FA (wie im Browser). |
| Passkey | `POST /api/app/v1/passkey/begin/` (ohne Anmeldung) liefert `challenge_id`, `options` (WebAuthn-JSON wie `publicKey` für `navigator.credentials.get`, `userVerification` immer `required`) und `expires_in` (300 s). Die App lässt das Telefon einen Passkey für `options.rpId` (Adresse der Instanz) wählen und schickt `POST /api/app/v1/passkey/` mit `{"challenge_id", "credential", "name", "platform", "app_version", "device_key"}`; `credential` wie im Browser (`id`, `rawId`, `type`, `response` mit `clientDataJSON`, `authenticatorData`, `signature`, `userHandle`). Jede Aufgabe gilt einmal. Fehler: 400 (`passkey_expired`, `passkey_failed`), 403 ohne Mitgliederbereich und ohne Rolle, 404 wenn Passkeys aus sind. |
| Passwort (+2FA) | allauth headless, Client `app`: `POST /_allauth/app/v1/auth/login`, ggf. `/auth/2fa/authenticate`; mit dem `session_token` dann `POST /api/app/v1/devices/` (Kopfzeile `X-Session-Token`). Die Sitzung wird danach gelöscht. |

Antwort jeweils `201` mit `token`, `device`, `user`.

### Passkeys: Android und iOS

**Android** bietet der App einen Passkey nur an, wenn die Adresse die App unter
`GET /.well-known/assetlinks.json` bestätigt (Beziehung `delegate_permission/common.get_login_creds`,
Paket `de.hubiplan.app`, SHA-256-Fingerabdrücke der Signaturzertifikate). Die App unterschreibt
mit der Herkunft `android:apk-key-hash:<base64url des Fingerabdrucks>`; HUBIplan lässt genau
diese Herkünfte zu. Ohne bestätigte App antwortet der Pfad mit 404. Die offiziellen Werte stehen
in `backend/devices/passkey.py`; eigene Builds ergänzen `HUBIPLAN_APP_ANDROID_FINGERPRINTS`
(siehe [betrieb.md](betrieb.md)).

**iOS** gibt Passkeys nur für Adressen heraus, die beim Bauen der App fest eingetragen sind
(Associated Domains). Selbst betriebene Instanzen mit eigener Adresse gehen so nicht. Die
iOS-App öffnet deshalb `https://<Instanz>/app/anmelden` in einem eingebetteten Browserfenster
(`ASWebAuthenticationSession`, Rückruf-Schema `hubiplan`). Dort meldet sich die Person wie auf
der Webseite an, auf Wunsch mit Passkey, und tippt auf „Verbinden“. Die Seite erzeugt einen
Einmalcode (`POST /api/app/v1/pairing/`) und ruft `hubiplan://verbinden?server=…&code=…` auf;
die App verbindet sich damit wie beim QR-Code.

**Code an die App gebunden (Gesamtaudit 15.11., APP-01):** Eigene URL-Schemata wie `hubiplan`
gehören keiner App allein; eine fremde App mit demselben Schema könnte den Rückruf abfangen.
Deshalb erzeugt die App vor dem Öffnen ein Zufallsgeheimnis `verifier` (43–128 Zeichen aus
`A–Z a–z 0–9 - . _ ~`, wie PKCE, RFC 7636) und öffnet
`/app/anmelden?challenge=<base64url(SHA-256(verifier))>`. Die Seite gibt den Prüfwert beim
Erzeugen des Codes mit (`POST pairing/` `{"challenge"}`); die App löst mit
`POST pair/` `{"code", "verifier", …}` ein. Fehlt der `verifier` oder passt er nicht, antwortet
der Server 404 wie bei einem ungültigen Code; ein falscher Wert verbraucht den Code. Der
Vergleich ist zeitkonstant, die Ratenbegrenzung der Kopplung gilt weiter.

**Übergang:** Codes ohne Prüfwert (QR-Code aus „Mein Konto“, der Knopf „In der HUBIplan-App
öffnen“ und ältere Apps) gelten vorerst weiter. Solange das so ist, schützt der Prüfwert nur
Verbindungen, die eine neue App selbst über `/app/anmelden` anfordert. Später folgen: der Knopf
öffnet die App ohne Code (`hubiplan://anmelden?server=…`, die App fordert dann selbst an), und
Codes ohne Prüfwert gelten nur noch für den QR-Weg; ältere Apps werden über `min_app_version`
ausgeschlossen. Die Instanz meldet die Funktion als `app-pruefwert` in `features`.

`GET /api/app/v1/instance/` nennt in `passkey` die Wege: `android` (App bestätigt) und
`browser` (Anmeldung im eingebetteten Browser, solange Passkeys eingeschaltet sind).

Die Verwaltung (`POST /api/app/v1/admin/unlock/`) lässt sich statt mit `password` und `code`
auch mit `passkey_challenge_id` und `passkey_credential` freischalten (Aufgabe ebenfalls aus
`passkey/begin/`, der Passkey muss zum Konto des Geräts gehören). Eine eingerichtete
Authenticator-App ist dafür nicht nötig.

Die iOS-App schaltet über den eingebetteten Browser frei (`devices/browser_unlock.py`):
`POST admin/unlock/` mit `{"browser": true, "admin_key"}` liefert 202 mit `ticket` (10 Minuten,
an Gerät, Konto und `admin_key` gebunden) und `path` (`/app/freischalten`). Die App öffnet
`https://<Instanz>/app/freischalten#t=<ticket>`; nach dem Anmelden bestätigt die Seite mit
`POST /api/app/v1/admin/unlock/browser/confirm/` (`{"ticket", "confirm": true}`, nur mit
Browser-Sitzung, verlangt eingerichtete 2FA und frische Bestätigung, Passkey zählt) und ruft
`hubiplan://freischalten?ticket=<ticket>` auf. Die App löst mit `POST admin/unlock/`
`{"browser_ticket", "admin_key"}` (derselbe Schlüssel) ein; das Ticket gilt einmal. `GET /api/app/v1/admin/` nennt in `passkey`, ob für
diese Adresse ein Passkey eingerichtet ist (`two_factor`: Authenticator-App).

## Was der Geräteschlüssel darf

Nur `/api/app/v1/…`, den Mitgliederbereich `/api/portal/<Zugang>/…` und `/api/me/contexts/`.
Auf allen anderen Pfaden antwortet HUBIplan mit `401`. Ein `401` mit
`code = device_not_authenticated` heißt: Gerät neu verbinden.

Jeder Zugang zum Mitgliederbereich (in `/api/me/contexts/` und `/api/app/v1/me/`) und jede
Untereinheit nennt in `modules` die eingeschalteten Module (für Untereinheiten die dort
wirksamen). Was ein Zugang davon zeigen darf, steht in `kann` (z. B. `events`, `results`,
`invoices`, `training`, `shooting_log`, `scores`, `company`): Der Server rechnet Modul,
Einstellungen und Art des Zugangs (etwa Ansprechperson einer Firma) schon ein. Die App zeigt
einen Bereich nur, wenn er in `kann` steht. Die einzelnen Schalter (`events_enabled`,
`helpers_enabled` …) bleiben für ältere App-Stände und entfallen mit der übernächsten Fassung.

Der Schlüssel verfällt
- beim Abmelden des Geräts (`DELETE /api/app/v1/devices/<id>/`, auch im Browser),
- nach 180 Tagen ohne Nutzung,
- bei Passwortänderung oder -rücksetzung,
- wenn der letzte Zugang zum Mitgliederbereich entfernt wird oder die letzte Rolle endet und
  danach weder ein Zugang noch etwas zu verwalten übrig ist.

### Konten ohne Mitgliederbereich (Funktion `app-nur-verwaltung`)

Verbinden darf ein Konto mit Zugang zum Mitgliederbereich oder mit etwas zu verwalten
(`units` oder `departments` in `GET /api/app/v1/admin/` nicht leer), also auch ein Kassierer ohne
eigene Mitgliedschaft oder ein Konto in einer Einheit, die nur das Kassenbuch nutzt. Reine
Plattformkonten ohne Rolle in einer Einheit nicht. `GET /api/app/v1/me/` meldet dazu `admin`
(wahr: etwas zu verwalten); `portal` darf dann leer sein, und die App zeigt nur die Verwaltung.
`/api/me/contexts/` nennt in `app`, ob das Konto die App verbinden darf. Mit dem
Geräteschlüssel allein liest ein solches Konto nichts aus der Einheit; die Verwaltung verlangt
wie immer den Vorstandsschlüssel. Ältere Apps zeigen solchen Konten nach dem Verbinden nur den
Hinweis auf den fehlenden Mitgliederbereich.

### Leitung und Mitarbeitende (Funktion `app-leitung`)

Auch Mitarbeitende mit laufender Beschäftigung ([mitarbeitende.md](mitarbeitende.md)) dürfen die App
verbinden, selbst ohne Rolle und ohne Mitgliedschaft. `GET /api/app/v1/me/` nennt in `leading` je
Beschäftigung und je Mitgliedschaft mit Leitung eine Zeile: `kind` (`staff` oder `member`), `id`,
`org_id`, `org_name`, `activity`, `base` und `areas` (`training`, `courses`, `teams`, `helpers`;
unbekannte überspringt die App). `base` ist der Anfang aller Adressen, `/api/leading/<id>/` oder
`/api/portal/<id>/`; darunter liegen, mit dem Geräteschlüssel:

- `training/manage/…`: Trainings leiten, dieselben Wege und Antworten wie im Mitgliederbereich
- `courses/` (`event`, `title`, `location`, `next_day`, `days`) und `courses/<event>/` (`days`,
  `today`, `date_today`, `participants` mit `id`, `name`, `attended`, `count`); `PUT` mit `day` und
  `present` setzt die Anwesenheit eines Kurstags
- `teams/…`: wie im Mitgliederbereich. Mitarbeitende stehen im Kader mit `membership` 0 und
  `employment`; für sich selbst antworten sie nicht
- `helpers/`: `mine`, die eigenen Dienste (nur Mitarbeitende)

Höchstens 10 aktive Geräte je Konto; beim elften fällt das am längsten ungenutzte weg.

## Schlüsselpaare, Erneuerung und Kopien (Härtung H7)

Ein Geräteschlüssel allein ist ein Inhabermerkmal. Damit ein abgegriffener Schlüssel nur kurz
wirkt, hält die App zwei Schlüsselpaare im Android-Keystore (P-256, nicht exportierbar).
Öffentliche Schlüssel als unkomprimierter Punkt (65 Byte), Unterschriften als DER, beides base64url.

- **Geräteschlüsselpaar:** Die App schickt beim Verbinden `device_key` mit (`pair/` und
  `devices/`). Ältere Verbindungen melden ihn einmal nach: `PUT /api/app/v1/devices/current/key/`
  mit `{"device_key"}` (ein anderer Schlüssel als der gemeldete: 409). `device` nennt `key`
  (gemeldet) und `renew_due`.
- **Erneuern alle 7 Tage:** `POST /api/app/v1/devices/current/renew/` ohne Inhalt liefert
  `challenge` (5 Minuten, einmal nutzbar). Die App unterschreibt
  `hubiplan-renew\n<Geräte-Nr.>\n<challenge>` und schickt `{"challenge", "signature"}` an
  denselben Pfad; Antwort 201 mit neuem `token`. Der alte Schlüssel gilt weiter, bis der neue
  zum ersten Mal benutzt wird, danach noch 5 Minuten. Kam die Antwort nicht an, erneuert die
  App mit dem alten Schlüssel noch einmal.
- **Nach 14 Tagen ohne Erneuerung** antwortet jeder Pfad außer `renew/` mit 401 und
  `code = device_renew`; die App erneuert und wiederholt die Anfrage. Geräte ohne
  Schlüsselpaar (Apps vor 0.15) erneuern nicht, gelten aber höchstens 60 Tage ab dem
  Verbinden; danach verbindet sich die App neu (Fachfrage 3, 31.10.b).
- **Kopie erkannt:** Wird ein Vorgänger nach seiner Frist oder ein noch älterer Schlüssel
  benutzt, gibt es den Schlüssel zweimal. HUBIplan meldet das Gerät ab
  (`revoked_reason`), schickt dem Konto eine Mail und dem Betreiber einen Alarm.
- **Vorstands-Schlüsselpaar:** nur kurz nach Fingerabdruck oder PIN nutzbar. Die App schickt
  beim Freischalten `admin_key` mit; ohne `admin_key` oder ohne Geräteschlüsselpaar wird die
  Verwaltung nicht freigeschaltet (400, „App aktualisieren“), und Freischaltungen ohne
  Schlüsselpaar gelten nicht mehr (Fachfrage 3, 31.10.b); die Antwort nennt dann `signed: true`. Ab dann trägt jede
  Anfrage unter `/api/app/v1/admin/u|d/…` die Köpfe `X-Hubiplan-Time` (Unix-Sekunden, höchstens
  5 Minuten Abweichung) und `X-Hubiplan-Signature`, die Unterschrift über
  `hubiplan-admin\n<METHODE>\n<Pfad mit Abfrage, percent-kodiert>\n<Zeit>\n<SHA-256 des Inhalts, hex>`.
  Jede Unterschrift gilt nur einmal. Fehlt sie oder stimmt sie nicht: 401 mit
  `code = admin_signature`. Sperren der Verwaltung löscht den Schlüssel. Ohne das Telefon und
  dessen Entsperren ist ein abgegriffener `hpa_…` damit wertlos.
- **Post-Quanten-Anteil (ML-DSA-65):** Kann der Schlüsselspeicher des Telefons ML-DSA-65
  (Android 17 Keystore, iOS 26 Secure Enclave), legt die App zu jedem Schlüsselpaar ein
  ML-DSA-65-Paar an und meldet dessen öffentlichen Teil (roh, 1952 Byte, base64url) mit:
  `device_pq_key` neben `device_key` (`pair/`, `devices/`, `passkey/`,
  `devices/current/key/`) und `admin_pq_key` neben `admin_key` (`admin/unlock/`, auch beim
  Weg über den Browser, dort an das Ticket gebunden). Ist ein ML-DSA-Schlüssel gemeldet, gilt
  eine Unterschrift nur mit beiden Teilen: beim Erneuern zusätzlich `signature_pq` im Inhalt,
  bei Vorstandsanfragen zusätzlich der Kopf `X-Hubiplan-Signature-PQ`; jeweils ML-DSA-65
  (FIPS 204, ohne Kontext) über dieselbe Nachricht, base64url (3309 Byte). Fehlt der Teil oder
  stimmt er nicht, ist die Unterschrift ungültig. Telefone ohne ML-DSA melden nichts und
  bleiben bei P-256.

## Endpunkte

| Methode und Pfad | Zweck |
|---|---|
| `GET /api/app/v1/instance/` | Selbstauskunft ohne Anmeldung: `version` (Programmversion, nur zur Anzeige, siehe [releases.md](releases.md)), `api_version`, `min_app_version` (Android, für ältere Fassungen), `min_app_versions` (je Plattform: `android` = versionCode, `ios` = Buildnummer; Gesamtaudit 15.11., APP-11), `url`, `push`. Beim Verbinden (`pair/`) antwortet der Server einer zu alten App mit 426 `app_too_old`, ohne den Code zu verbrauchen |
| `GET /api/app/v1/me/` | Konto, dieses Gerät, Zugänge (`portal`, je mit `theme`: Farben und Wappen der Einheit; `member_kind` `person`/`organization` und `member_name`: bei Ansprechpartnern einer Organisation steht deren Name dort, `first_name`/`last_name` sind die des Ansprechpartners) |
| `GET /api/app/v1/devices/` | eigene Geräte (`current` = dieses Gerät) |
| `GET /api/portal/<Zugang>/events/?from=&to=` | Termine (wie Mitgliederbereich); je Termin `video` (`url`, `password`) oder `null`: Videoraum in Talk, in der App als Link anzeigen |
| `PUT/DELETE /api/portal/<Zugang>/events/<id>/response/` | Zu-/Absage |
| `GET/POST/DELETE /api/portal/<Zugang>/events/<id>/rides/?date=` | Fahrgemeinschaften des Termintags (Modul `rides`, sonst 404): anbieten, zurückziehen; `…/rides/<Fahrt>/seat/` (POST) mitfahren, `…/rides/seat/` (DELETE) aussteigen, `…/rides/search/` (POST/DELETE) Mitfahrt suchen; Antwortformat in [fahrgemeinschaften.md](fahrgemeinschaften.md) |
| `GET /api/portal/<Zugang>/events/<id>/registration/` | Verbindliche Anmeldung (Modul Anmeldungen): `offer` mit Tarifen und aktueller Preisstufe, `persons` (selbst und Familie), `mine` (eigene Anmeldungen mit Rechnung, Zahlungsstand, `status` `registered`/`waiting`/`cancelled`, `waitlist_position`, `free_cancel_until`, `cancel_fee`, `fee_invoice`, `can_cancel`, `can_substitute`), `can_cancel`; im `offer` außerdem `waitlist`, `waiting`, `cancel_rules`, `cancel_fee_fixed`, `catering`, `minors`, `health_allowed`, `addons` (Zusatzleistungen mit `per` `person`/`registration`, `required`, `choices` mit `amount`, `free`) und `questions` (`kind` `text`/`yesno`/`choice`/`health`, `per`, `required`); in `persons` `minor` (unter 18 bei „Minderjährige möglich“); in `mine` je Person `bookings`, `answers`, `guardians` und je Anmeldung `bookings`, `answers`; der Termin selbst trägt `registration` (`enabled`, `state`, `can_register`) |
| `POST /api/portal/<Zugang>/events/<id>/registration/` | Anmelden: `persons` (je `membership_id` oder `name`, `price_id`, bei Altersstufen `birth_date`), `note`, `terms_accepted`; je Person und je Anmeldung `addons` (Zusatzleistungs-ID → Auswahl-ID) und `answers` (Frage-ID → Text, Ja/Nein als Boolean oder Auswahl), je Person `health` (nur bei einer Frage `health`, dann mit `health_consent: true`) und unter 18 `guardians` (Liste mit `name`, `phone`, `email`, optional `address`); bei `minors` immer `birth_date`, wenn das Mitglied keins hat. Rechnung und Bestätigung kommen per Mail |
| `GET /api/portal/<Zugang>/events/<id>/registration/<Anmeldung>/cancel/?participants=1,2` | Vorschau der Stornogebühr: `base`, `percent`, `fee`, `free_reason` (`waitlist`, `moved_up`, `event_cancelled` oder leer) |
| `POST /api/portal/<Zugang>/events/<id>/registration/<Anmeldung>/cancel/` | Abmelden (storniert die Rechnung); optional `participants` (Liste von Teilnehmer-IDs) für einzelne Personen, dann neue Rechnung über den Rest. Erlaubt, solange die Anmeldung `can_cancel` hat (Warteliste bis zum Beginn, Nachgerückte 48 Stunden, sonst bis zum Anmeldeschluss) |
| `POST /api/portal/<Zugang>/events/<id>/registration/<Anmeldung>/participants/<Teilnehmer>/` | Ersatzperson zum selben Tarif: `membership_id` (Familie) oder `name`, bei Altersstufen `birth_date`; erlaubt bei `can_substitute` |
| `GET /api/portal/<Zugang>/registrations/` | Eigene Anmeldungen über alle Termine |
| `GET /api/portal/<Zugang>/circulars/` | Rundschreiben (`read_at`: zuerst geöffnet, sonst `null`) |
| `POST /api/portal/<Zugang>/circulars/<id>/read/` | Lesebestätigung beim Öffnen: setzt `read_at` einmal, Antwort `id`, `read_at` |
| `GET /api/portal/<Zugang>/results/` | Meine Ergebnisse: Starts mit Platz, Wert und Einheit des Werts (`unit_label`, z. B. „Ringe“), Titel und Auszeichnungen (Wettbewerbe; leer ohne Modul, `competitions_enabled` im Zugang) |
| `GET /api/portal/<Zugang>/` | eigenes Profil (`kind`, `display_name`; Organisationen ohne Vorname, Geburtsdatum und Geschlecht) |
| `GET /api/app/v1/send/` | Einheiten, an deren Mitglieder dieses Konto Kurzmitteilungen senden darf (`circulars.edit` im Verein oder im Zug); nur die Liste, mit dem Geräteschlüssel |
| `GET /api/app/v1/admin/send/` | Dieselbe Liste mit dem Vorstandsschlüssel |
| `POST /api/app/v1/admin/send/<org|dept>/<id>/` | Kurzmitteilung an alle Mitglieder der Einheit: `subject`, `body`, `confirm` (false: nur Empfängerzahl, true: senden). Nur mit dem Vorstandsschlüssel (freigeschaltete Verwaltung, unterschriebene Anfrage). Der frühere Pfad `POST /api/app/v1/send/…` mit dem Geräteschlüssel antwortet mit 403 |
| `PUT /api/app/v1/devices/current/key/` | Geräteschlüsselpaar nachmelden (H7) |
| `POST /api/app/v1/devices/current/renew/` | Geräteschlüssel erneuern (H7) |
| `PUT/DELETE /api/app/v1/devices/current/push/` | Push-Endpunkt dieses Geräts melden bzw. abmelden (`kind`, `endpoint`, `p256dh`, `auth`) |
| `GET /api/portal/<Zugang>/card/` | eigener Mitgliedsausweis: `state`, `url` (Inhalt des QR-Codes), bei gültigem Ausweis `display` (Name, Status, Mitgliedsart, Einheit, Untereinheiten, Mitgliedsnummer, `photo_url`, Farben; `kind`: bei Organisationen leerer Vorname, ganzer Name in `last_name`, `photo_url` ist das Logo); die App speichert ihn und zeigt ihn auch ohne Netz |
| `GET /api/portal/<Zugang>/photo/` | eigenes Foto: Stand (`approved`, `pending`, Einwilligung) |
| `POST /api/portal/<Zugang>/photo/` | Foto hochladen (multipart `file`, `consent=true`); wartet immer auf Freigabe durch den Vorstand |
| `DELETE /api/portal/<Zugang>/photo/` | Einwilligung widerrufen, alle Fotos löschen |
| `GET /api/portal/<Zugang>/photo/image/?status=&size=thumb` | eigenes Foto als Bild |
| `POST /api/portal/<Zugang>/change-requests/` | Änderung melden (wie im Browser) |
| `GET /api/portal/<Zugang>/music/folders/` | Notenmappen des Musikers: feste Mappen (Marschbuch, Repertoire) und Mappen je Auftritt/Probe in Programmreihenfolge mit den Noten der eigenen Stimme (`musician` im Zugang; siehe [musik.md](musik.md)) |
| `GET /api/portal/<Zugang>/music/files/<id>/?format=&transpose=&layout=` | Notendatei (eigene Stimme aus Partituren); `format` leer, `musicxml`, `pdf` oder `midi`; `layout=<Höhe je 1000 Breite>x<Notengröße>` (z. B. `1778x60`, 800–3000 und 25–120) setzt das PDF für den Bildschirm der App neu um; `ETag` mit Fassungsnummer, `If-None-Match` → 304 |
| `GET/POST /api/portal/<Zugang>/music/live/<Ziel>/` | Live-Vorgabe der Leitung (Stück an alle Geräte); die App fragt bei offenem Notenpult alle `poll_seconds` nach |
| `GET /api/portal/<Zugang>/meetings/` | Versammlungen mit Einladung (`checkin_open`, `remote`: Anmeldung offen, Teilnahme aus der Ferne) |
| `GET /api/portal/<Zugang>/meetings/<id>/live/` | Stand in der Versammlung: eigene Anmeldung, Stimmen, Abstimmungen (die App fragt bei offener Ansicht alle 4 Sekunden) |
| `POST /api/portal/<Zugang>/meetings/<id>/live/checkin/` | „Ich bin da“: `code` aus dem QR-Code der Leitung (`…/mein-bereich/versammlungen/da/<id>?v=<Verein>&c=<Code>`) oder `remote: true` |
| `POST /api/portal/<Zugang>/meetings/<id>/live/leave/` | „Ich gehe“ |
| `POST /api/portal/<Zugang>/meetings/<id>/polls/<Abstimmung>/vote/` | Stimmen abgeben: `votes` mit `attendance` und `option` je Stimme ([versammlungen.md](versammlungen.md)) |

Bescheid per Push (`{"t":"info","access":…,"title":…,"text":…}`), wenn der Vorstand ein Foto
freigibt oder ablehnt und wenn er über eine Änderungsmeldung entscheidet.

## Push (Schritt A4)

- Web-Push nach RFC 8030, Inhalt verschlüsselt nach RFC 8291 (`aes128gcm`), Absender per VAPID
  (RFC 8292). Der Push-Dienst (UnifiedPush-Verteiler wie ntfy oder das Push-Gateway der
  Play-Variante) sieht nur Gerät, Zeit und Größe.
- Der VAPID-Schlüssel der Instanz liegt in `PRIVATE_ROOT/push/vapid.json` (Einstellung
  `PUSH_VAPID_KEY_FILE`) und wird beim ersten Gebrauch erzeugt; er ist Teil der Sicherung des
  privaten Speichers. Den öffentlichen Teil nennt `instance/` unter `push`.
- Endpunkte nur über https und nie an interne Adressen; keine Weiterleitungen. Antwortet der
  Dienst mit 404/410, fällt das Gerät auf Abruf zurück, bis die App den Endpunkt neu meldet.
- Nutzlast (JSON, höchstens 3000 Bytes, sonst nur `{"v":1,"t":"sync"}`):
  `{"v":1,"t":"circular","access":<Zugang>,"id":<Rundschreiben>,"kind":…,"title":…,"text":…,"from":…}`.
  Rundschreiben zu einem Termin tragen zusätzlich `"event":<Termin>`, bei offener Rückmeldung
  `"rsvp":true` und, wenn erlaubt, `"maybe":true`.
  Einladung und Erinnerung zu einem Termin: `{"v":1,"t":"event","access":…,"id":<Termin>,"kind":"invite"|"remind","title":…,"text":…,"from":…,"rsvp":true,"maybe":true}`
  (ältere App-Versionen gleichen bei unbekanntem `t` nur ab).
  Hinweise an das Mitglied (Foto freigegeben, Änderung übernommen): `{"t":"info","access":…,"title":…,"text":…}`.
  Neue Umfrage und Erinnerung: `{"v":1,"t":"survey","access":…,"id":<Umfrage>,"kind":"start"|"remind","title":…,"text":…,"from":…}`
  (Umfrage unter `GET /api/portal/<Zugang>/surveys/<id>/` öffnen).
  Neuer Beitrag an der Pinnwand (nur mit „Push an die App senden“):
  `{"v":1,"t":"pinboard","access":…,"id":<Beitrag>,"title":…,"text":<Anfang des Texts>,"from":…}`
  (Pinnwand unter `GET /api/portal/<Zugang>/pinboard/` öffnen).
  Neue Sammelbestellung (nur mit „Push an die App senden“):
  `{"v":1,"t":"order","access":…,"id":<Sammelbestellung>,"title":…,"text":<Frist>,"from":…}`
  (Bestellungen unter `GET /api/portal/<Zugang>/orders/` öffnen).

### Push für die Verwaltung (Funktion `app-push-verwaltung`)

Wartet in einer Einheit etwas Neues unter „Zu erledigen“, bekommen die Konten mit dem passenden
Recht dort einen Hinweis, auch ohne Mitgliederbereich:
`{"v":1,"t":"admin","unit":<Einheit>,"kind":…,"title":…,"text":<Name der Einheit>}`.
`kind` heißt wie die Art unter „Zu erledigen“: `incoming_review` (Rechnungseingang, Recht
`finance.edit`), `change_request`, `cancellation`, `application` (`members.edit`), `photo`
(`photos.edit`), `booking` (`bookings.edit`). Der Hinweis nennt keine Namen und keine Beträge;
gelesen wird in der freigeschalteten Verwaltung. Je Konto und Einheit höchstens ein Hinweis in
zwei Minuten; wer den Eintrag selbst angelegt hat, bekommt keinen. Die Rechte werden beim Senden
geprüft. Schalter je Gerät: `PUT /api/app/v1/devices/current/push/admin/` mit `{"enabled": bool}`
(Geräteschlüssel), Stand in `device.admin_push` (Vorgabe an). `GET admin/u/<Einheit>/tasks/` nennt
neu auch `incoming_review`.

## Google-Push über das Push-Gateway (Schritt A6)

Die Play-Fassung der App nutzt Firebase Cloud Messaging (FCM), wenn keine UnifiedPush-App
installiert ist. FCM nimmt Nachrichten nur mit dem Schlüssel des App-Herausgebers an. Deshalb
schicken die Instanzen ihre Web-Pushes an ein gemeinsames **Push-Gateway**, das sie an FCM
weiterreicht. Das Gateway sieht keinen Inhalt (der Web-Push bleibt für das Gerät verschlüsselt;
FCM bekommt ihn base64-kodiert im Feld `b`) und speichert nichts.

- Instanz: `PUSH_GATEWAY_URL=https://push.example.org` (leer: kein Google-Push). `instance/`
  nennt dann `{"kind":"fcm","gateway":…}`; die App meldet `kind=fcm` mit dem Endpunkt
  `<Gateway>/fcm/<FCM-Token>`. Andere Gateways nimmt die Instanz nicht an.
- Nutzlast über das Gateway höchstens 2600 Bytes (FCM erlaubt 4 KB), sonst nur `sync`.
- Gateway: dasselbe Backend-Abbild, Start mit
  `gunicorn pushgateway.app:application --bind 0.0.0.0:8000 --workers 2` (ohne Datenbank).
  Einstellungen: `PUSH_GATEWAY_PUBLIC_URL` (eigene https-Adresse, für die VAPID-Prüfung),
  `PUSH_GATEWAY_FCM_CREDENTIALS` (Datei mit dem Dienstkonto-Schlüssel des Firebase-Projekts,
  nur auf dem Server, nie im Repo), `PUSH_GATEWAY_RATE` (Nachrichten je Minute und Absender,
  Standard 600).
- Prüft je Nachricht: Größe (höchstens 2800 Bytes), `Content-Encoding: aes128gcm`, gültiges
  VAPID-Token für die eigene Adresse (höchstens 24 Stunden gültig). `Urgency: high` wird zu
  FCM-Priorität HIGH, sonst NORMAL. Antwort 201; unbekanntes Gerät 410; `GET /health`.

### Härtung H5

- **Bindung an die Instanz:** `instance/` nennt beim Weg `fcm` auch `vapid_public_key`. Die App
  meldet den Endpunkt `<Gateway>/fcm/<FCM-Token>/<Kennung>`; die Kennung sind die ersten 16
  Hex-Zeichen von SHA-256 über den rohen VAPID-Schlüssel. Das Gateway leitet nur weiter, wenn das
  VAPID-Token mit genau diesem Schlüssel signiert ist (sonst 403 „anderer Absender“). Das schützt
  einen unveränderten Endpunkt. Wer das FCM-Token kennt, kann aber einen eigenen VAPID-Schlüssel
  erzeugen und dessen Kennung in den Pfad setzen (Audit 02.11., PG-S01). Lesbare Nachrichten kann
  er so nicht schicken, das Gerät verwirft fremd verschlüsselte; wecken und Kontingente belegen
  kann er es aber. Abhilfe: `PUSH_GATEWAY_ALLOWED_KEYS` mit den Kennungen der bekannten
  Instanzen (durch Komma getrennt); dann reicht das Gateway nur deren Nachrichten weiter (sonst
  403 „Absender nicht freigegeben“). Die Angabe ist Pflicht: Wer jede Instanz zulassen will,
  setzt ausdrücklich `PUSH_GATEWAY_ALLOWED_KEYS=offen`; ohne Angabe startet das Gateway nicht. Ältere Endpunkte ohne Kennung nimmt das
  Gateway weiter an, solange `PUSH_GATEWAY_ALLOW_UNBOUND=1` (Standard); nach dem Umstieg aller
  Apps auf 0 stellen.
- **Weitere Grenzen am Gateway:** `PUSH_GATEWAY_RATE_TOKEN` (je Minute und Gerät, Standard 30)
  und `PUSH_GATEWAY_RATE_IP` (je Minute und IP, Standard 1200). Hinter einem Proxy
  `PUSH_GATEWAY_TRUST_PROXY=1`, dann zählt die letzte Adresse aus `X-Forwarded-For` (die der Proxy selbst einträgt).
- **Füllbytes:** Jede Nachricht wird vor dem Verschlüsseln auf eine feste Größe gebracht
  (1024 Bytes oder die größte erlaubte Nutzlast). Der Push-Dienst kann an der Größe nicht mehr
  ablesen, was für eine Nachricht es ist.

## Apple-Push über das Push-Gateway (iOS-App, Stufe I3)

Die iOS-App bekommt Push nur über Apple (APNs). Wie bei Google nimmt Apple Nachrichten nur mit
dem Schlüssel des App-Herausgebers an; deshalb reicht dasselbe Push-Gateway sie weiter. Apple
sieht keinen Inhalt: Der Web-Push bleibt verschlüsselt (base64 im Feld `b`), sichtbar ist nur ein
Platzhalter (`loc-key` `PUSH_PLATZHALTER`, Text aus der App). Mit `mutable-content` entschlüsselt
die Erweiterung der App die Nachricht auf dem Gerät und setzt Titel und Text.

- Instanz: zusätzlich zu `PUSH_GATEWAY_URL` die Einstellung `PUSH_GATEWAY_APNS=1` (Standard aus;
  nur einschalten, wenn das Gateway einen Apple-Schlüssel hat). `instance/` nennt dann
  `{"kind":"apns","gateway":…,"vapid_public_key":…}`. Die App meldet `kind=apns` mit dem Endpunkt
  `<Gateway>/apns/<Geräte-Token>/<Kennung>`; die Kennung (wie bei Härtung H5) ist hier Pflicht,
  und die Instanz nimmt nur ihre eigene an.
- Nutzlast wie bei Google höchstens 2600 Bytes (Apple erlaubt 4 KB), sonst nur `sync`.
- Gateway: `PUSH_GATEWAY_APNS_KEY` (Datei mit dem `.p8`-Schlüssel des Apple-Entwicklerkontos, nur
  auf dem Server, nie im Repo), `PUSH_GATEWAY_APNS_KEY_ID`, `PUSH_GATEWAY_APNS_TEAM`,
  `PUSH_GATEWAY_APNS_TOPIC` (Paketname, Standard `de.hubiplan.app`) und für Entwicklungsfassungen
  `PUSH_GATEWAY_APNS_SANDBOX=1`. Ohne Schlüssel antwortet `/apns/…` mit 503; `GET /health` nennt
  `"apns": true|false`.
- Anmeldung bei Apple mit einem kurzlebigen Token (ES256), das das Gateway alle 45 Minuten neu
  ausstellt. `Urgency: high` wird zu `apns-priority` 10, sonst 5; `TTL` zu `apns-expiration`.
  Antwort 201; abgemeldetes Gerät 410, ungültiges Geräte-Token 404 (die Instanz entfernt den
  Endpunkt dann).
- Apple spricht nur HTTP/2. Dafür bringt das Backend-Abbild `httpx` mit `h2` mit; geladen wird es
  nur im Gateway beim ersten Apple-Versand.

## Rundschreiben per App

- Schalter „Per App, wo möglich“ (`via_app`, Standard an): Mitglieder, deren Zugang ein Gerät mit
  Push hat, bekommen das Rundschreiben als Push (Weg `app`); kommt bei keinem Gerät etwas an, geht
  es ersatzweise per Mail.
- Neue Art **Kurzmitteilung** (`short`): bis 500 Zeichen, keine Anhänge, nie als Brief. Wer weder
  App noch Mail hat, sieht sie nur im Mitgliederbereich (Weg `portal`). Höchstens 10
  Kurzmitteilungen je Einheit und Tag.
- Abbestellte Informationen gehen weiterhin weder per Mail noch per App hinaus.

## Verwaltung in der App (Schritt A8)

Konzept: `konzepte/android-verwaltung.md` im Projektordner. Wer in einer Einheit
Verwaltungsrechte hat, sieht in der App den Reiter „Verwaltung“.

- `GET /api/app/v1/admin/` (Geräteschlüssel): Einheiten mit Verwaltungsrechten
  (`members.*`, `photos.edit`, `cards.edit`, `events.edit`, `finance.*`, `billing.*`,
  `competitions.edit`, `results.edit`), seit 08.11.2026 mit `modules` je Einheit,
  ob 2FA eingerichtet ist und ob die Verwaltung freigeschaltet ist. Keine Daten.
- `POST /api/app/v1/admin/unlock/` mit `password` und `code` (TOTP): nur mit eingerichteter
  2FA, höchstens 5 Versuche je Gerät in 15 Minuten. Antwort 201 mit dem
  **Vorstandsschlüssel** `hpa_…` und `until`. `DELETE` sperrt wieder.
- Der Vorstandsschlüssel gilt nur unter `/api/app/v1/admin/u/<Einheit>/…`, der Geräteschlüssel
  dort nie. Er gilt 30 Tage und verfällt nach 14 Tagen ohne Nutzung; abgelaufen oder gesperrt:
  401 mit Hinweis zum Freischalten. Rechte und Datenbereich prüft jede Anfrage live wie im
  Browser (Rolle entzogen: sofort kein Zugriff). Höchstens 600 Anfragen je Stunde.
- Seit Härtung H3 gilt der Vorstandsschlüssel nur zusammen mit dem Geräteschlüssel desselben
  Geräts im Kopf `X-Hubiplan-Device: hpd_…`; fehlt er oder gehört er zu einem anderen Gerät: 401.
  Ein kopierter Vorstandsschlüssel allein reicht also nicht.
- Hinweise per Mail (Art „Sicherheit“, nicht abbestellbar): neues Gerät verbunden, Verwaltung in
  der App freigeschaltet, ab 3 Fehlversuchen beim Freischalten in einer Stunde (dann auch Alarm an
  den Betreiber).
- `GET /api/app/v1/admin/u/<Einheit>/tasks/`: offene Aufgaben wie auf der Startseite.
- `GET /api/app/v1/admin/u/<Einheit>/today/`: Anlasskarten oben in „Zu tun“ (höchstens 3): Termine
  der Einheit, die heute noch laufen oder beginnen (`event_id`, `original_start` bei Serien,
  `starts_at`, `ends_at`, `all_day`, `running`) mit den erlaubten Schritten: `meeting_id`
  (Versammlung leiten, `kind` `meeting`), `checkin` (Einlass bei Anmeldung) und `till` (Kasse:
  Kassenbuch bearbeiten und Anmeldung oder öffentlicher Termin). Ohne Terminrechte leer.
- Mein Konto › App & andere Instanzen › App auf dem Telefon zeigt „Verwaltung freigeschaltet bis …“ mit
  „Verwaltung sperren“ (`DELETE /api/app/v1/devices/<id>/admin/`); das Gerät bleibt angemeldet.

### Wettbewerbe und Standmodus

Konzept: `konzepte/schiessen-android.md` im Projektordner. Mit „Ergebnisse erfassen“ oder
„Wettbewerbe verwalten“ (und Modul `competitions`) zeigt die App den Bereich „Wettbewerbe“.

- `GET competitions/` und `GET competitions/<id>/` (nur lesen, wie im Browser; die Einzelansicht
  hat `can_stand_access`).
- `POST competitions/<id>/stand-access/` mit `label`: Standzugang bis Ende des Wettbewerbstags;
  die Antwort enthält einmalig `token`. `GET` listet, `DELETE stand-access/<id>/` beendet.
- Die App öffnet `https://<Instanz>/stand/zugang/<token>` in einer eingebetteten Ansicht, die
  nur Adressen der eigenen Instanz lädt, und gibt ihr die Kamera frei. Der Standmodus meldet über
  `window.hubiplanStand.pending()` die Zahl noch nicht übertragener Eingaben; die App fragt
  damit vor dem Verlassen nach. Gearbeitet wird mit dem Standzugang, nicht mit dem
  Vorstandsschlüssel (der sperrt nach 5 Minuten Pause).

Ranglisten für Mitglieder (Geräteschlüssel, wie im Mitgliederbereich):

- `GET /api/portal/<Zugang>/rankings/`: veröffentlichte Wettbewerbe des Vereins (`id` ist eine
  Kennung, kein Datenbankschlüssel), `poll_seconds`.
- `GET /api/portal/<Zugang>/rankings/<id>/`: Rangliste genau wie auf der Webseite
  (Umfang, Einwilligungen, Namensformat); `?version=1` nur der kleine Stand zum Nachfragen.
  Gilt auch, wenn die Webseite noch auf der Wartungsseite steht; Baustein „Ergebnisse“ aus oder
  keine Webseite: leere Liste.

### Mitglieder und Freigaben (Schritt B2)

Unter `/api/app/v1/admin/u/<Einheit>/` liegen dieselben Ansichten wie im Browser unter
`/api/orgs/<Einheit>/`, nur mit dem Vorstandsschlüssel (`devices/admin_urls.py`). Gleiche
Prüfungen, gleiches Änderungsprotokoll, gleiches Rückgängig. **Diese Antworten sind damit Teil
der App-Schnittstelle:** Felder nur abwärtskompatibel ändern (neue Felder ja, umbenennen oder
entfernen nein), sonst brechen ältere Apps.

- Mitglieder: `members/` (Suche, seitenweise), `members/duplicates/`, `members/admit/` (mit
  `Idempotency-Key`), `members/<id>/` (GET/PATCH; die Antwort trägt `version`, die App schickt
  sie beim PATCH mit und bekommt 409, wenn inzwischen jemand anderes gespeichert hat, siehe
  [rueckgaengig.md](rueckgaengig.md), „Gleichzeitiges Bearbeiten“),
  `history/`, `change-type/`, `exit/`, `reentry/`, `fields/`, `photo/` (+ `approve/`,
  `rotate/`, `consent/`), `card/`, Unterobjekte `members/<id>/periods|departments|
  department-roles|honorary-titles/`. Organisationsmitglieder: Liste mit `typ=person|organisation`
  und je Zeile `kind`, `name_suffix`; die Akte nennt `kind`, `organization` (Zusatz, Rechtsform,
  Register, USt-IdNr., Webseite, Größe), `contact_persons`, `contact_for` und `billing_address`.
  Die App nimmt Organisationen mit `kind=organization` auf (Dublettenprüfung über
  `members/duplicates/?typ=organisation&name=…`); Ansprechpartner pflegen geht im Browser.
- Auswahllisten nur lesen: `member-types/`, `fields/`, `departments/`, `honorary-titles/`.
- Freigaben: `change-requests/`, `change-requests/<id>/decide/`; offene Aufgaben enthalten
  dafür `ref` und `membership`.
- Rückgängig: `changes/<Paket>/undo/` mit dem Paket aus `X-Change-Set` der Antwort.
- Geburtstage und Jubiläen: `birthdays/`, `jubilees/`.
- Nur in der App:
  - `POST members/<id>/preview/` mit `action` (`change_type`, `exit`, `move`, `fee_self`,
    `bank`):
    Folgen als Sätze für die Bestätigungsseite, ändert nichts.
  - `POST members/<id>/move/` (`department`, `valid_from`): Untereinheit wechseln in einem
    Schritt (bisherige endet am Vortag), also ein Rückgängig.
  - `POST cards/check/` (`code`: gescannte Adresse `…/ausweis/<Schlüssel>` oder Schlüssel):
    Angaben wie auf der Prüfseite, dazu `membership`, wenn der Ausweis zu dieser Einheit gehört.
  - `billing/mandates/`: IBAN nur gekürzt (`iban_masked`), ganz nur mit `?voll=1` (die App
    fragt vorher die Gerätesperre ab).
- Das Änderungsprotokoll nennt bei Änderungen aus der App die Herkunft („über App (Pixel 8)“).

### Termine (Schritt B3)

Ebenfalls wie im Browser unter `/api/orgs/<Einheit>/events/…`, Lesen für alle mit
Vorstandsschlüssel, Ändern nur mit `events.edit`:

- `events/` (GET mit `from`/`to` oder `upcoming=1`; POST legt an, `notify` lädt per Mail ein),
  `events/<id>/` (GET/PATCH/DELETE; Absagen mit `is_cancelled` und `cancel_note`; `version`
  aus der Antwort geht bei PATCH und DELETE mit, 409 bei veraltetem Stand),
  `events/<id>/occurrence/` (einzelnen Serientermin absagen oder zurücksetzen),
  `events/<id>/notify/` (Mail über Änderung oder Absage).
- Rückmeldungen: `events/<id>/responses/` (GET: `summary` mit Zusagen, Absagen, Begleitung,
  Personen, offen; `items`, `open`; PUT `membership_id`, `status`, `guests`, `note` trägt
  für ein Mitglied ein, auch nach Anmeldeschluss und über die Höchstzahl hinaus),
  `events/<id>/responses/<Mitglied>/` (DELETE entfernt).
- Einlass bei verbindlicher Anmeldung (Modul Anmeldungen, `registrations.view` lesen,
  `registrations.edit` einlassen): `events/<id>/registration/checkin/` (GET: `participants`
  mit `id`, `name`, `price_name`, `number`, `contact`, `paid_state`, `invoice_id`,
  `invoice_number`, `outstanding`, `checked_in_at`, `minor`; dazu `count`, `checked_in`,
  `can_edit`, `can_cash`; POST `code` (gescannter QR-Code der Eintrittskarte) oder
  `participant`, mit `undo: true` zurücknehmen; Antwort `result` `ok`/`already`/`undone`/
  `unknown`/`other`/`cancelled`, `message`, `participant`). Die Liste reicht für den Einlass
  ohne Netz; abgehakt wird beim nächsten Kontakt. Abendkasse über die Barzahlung zur Rechnung
  (`billing/invoices/<invoice_id>/cash/`, Schritt B5), wenn `can_cash`.
- Offene Aufgaben „Rückmeldungen“ enthalten den Termin in `ref`.
- Alles mit Änderungsprotokoll und Rückgängig.

### Kasse und Untereinheiten (Schritt B4)

Kasse unter `/api/app/v1/admin/u/<Einheit>/finance/…`, Rechte wie im Browser
(`finance.view` lesen, `finance.edit` buchen):

- Nur lesen: `accounts/`, `categories/`, `bookings/` (Filter wie im Browser, z. B.
  `?ohne_beleg=1`), `overview/`, `receipts/<id>/` (Beleg ansehen).
- `POST finance/app-booking/` (multipart): Buchung mit Beleg in einem Schritt, Felder wie
  `finance/bookings/`, dazu `file` (Pflicht). Kopfzeile `Idempotency-Key` ist Pflicht: Die App
  sendet Entwürfe, die ohne Netz auf dem Telefon lagen, später mit demselben Schlüssel, und
  gebucht wird nur einmal. Wie im Browser kein „Rückgängig“ (Belege sind Dateien).
- `POST finance/bookings/<id>/receipts/`: Beleg nachreichen. Ändern, Storno, Abschlüsse und
  Berichte nur im Browser.

Untereinheiten für Rollen nur dort (z. B. Zugführung): `GET /api/app/v1/admin/` nennt sie in
`departments` (`id`, `name`, `club_id`, `club_name`, `events`, `permissions` mit `dept.*`);
freischalten wie oben. Pfade unter `/api/app/v1/admin/d/<Untereinheit>/` wie im Browser unter
`/api/depts/<Untereinheit>/`: `""` (Angaben), `members/`, `members/<id>/` (GET/PATCH),
`changes/<Paket>/undo/`, `events/…` wie in B3.

Rechte in `units` und `departments` (seit November 2026, `docs/berechtigungen.md`): `stufen: true`
heißt, `permissions` enthält die neuen Codes `<bereich>.view`/`.edit` (z. B. `events.view`,
`photos.edit`, im Zug `members.edit`). Die früheren Codes (`events.manage`, `dept.*`)
schickt der Server seit 2026.12 nicht mehr. Wer nur
„Termine lesen“ hat, bekommt keine Einheit zum Verwalten.

`units[].menu_groups` (neu, Menü frei anordnen): die Hauptmenüpunkte der Einheit in
Leistenreihenfolge, je `id`, `label` (in der Sprache des Kontos) und `items` (Kennungen der
Menüpunkte der Web-Oberfläche, z. B. `termine`, `finanzen`, `geschaeftspartner`). Die Apps
gruppieren ihre Verwaltungsbereiche danach; ohne das Feld (älterer Server) bleiben ihre festen
Gruppen. Leere Gruppen zeigen die Apps nicht.

### Barzahlung und Quittung (Schritt B5)

Unter `/api/app/v1/admin/u/<Einheit>/billing/…`, Rechte wie im Browser (`billing.view` lesen,
`billing.edit` kassieren):

- Nur lesen: `invoices/` (Filter wie im Browser, z. B. `?offen=1&suche=Muster`),
  `invoices/<id>/`, `settings/` (darin `accounts` mit `kind`, für die Auswahl der Barkasse).
- `POST invoices/<id>/cash/` mit `account` (eine Barkasse, Pflicht), `amount` (ohne: der offene
  Rest) und `date` (ohne: heute). Kopfzeile `Idempotency-Key` ist Pflicht; doppelt gesendet wird
  nur einmal gebucht. Antwort: `invoice` (wie `invoices/<id>/`) und `payment`.
- `GET payments/<id>/receipt/`: Quittung als PDF (im Browser ebenso unter
  `/api/orgs/<Einheit>/billing/payments/<id>/receipt/`, Link „Quittung“ bei der Zahlung).

Beitragsläufe, Mahnungen, Storno, Zahlungen entfernen und SEPA bleiben im Browser.

### Geschäftspartner nachschlagen

Unter `/api/app/v1/admin/u/<Einheit>/billing/partners/` (nur lesen): aktive Geschäftspartner mit
Ansprechpartnern, Felder wie im Browser; `?suche=` findet Name, Nummer, Ort und Ansprechpartner,
höchstens 200 Treffer. Rechte wie im Browser (`partners.view`, `finance.view` oder
`billing.view`); Bankdaten nur mit Kassen- oder Beitragsrecht. Gepflegt wird im Browser.

Die Einheit nennt `partners.*` und `obligations.*` in `permissions`; danach zeigen die Apps
„Geschäftspartner“ und „Fristenkalender“. Diese Rechte allein öffnen in der App noch keine
Verwaltung, sie ergänzen eine vorhandene.

### Haushalte, Qualifikationen und Fristen

- Haushalte und Firmen stehen in der Akte (`members/<id>/`) unter `households`: je Eintrag `id`,
  `name`, `kind` (`family`/`company`), `role`, `since` und `others` (übrige Mitglieder mit
  `member_id`, `name`, `role`). Gepflegt wird im Browser.
- Qualifikationen (Modul `qualifications`, Recht `members.view`), nur lesen:
  `qualifications/` (Übersicht wie im Browser, `?stand=bald` nur bald ablaufende oder
  abgelaufene, `?art=<id>`) und `members/<id>/qualifications/` (Nachweise eines Mitglieds).
- Fristenkalender (Modul `obligations`, Recht `obligations.view`), nur lesen: `obligations/`
  mit `items` (je Pflicht `title`, `due_date`, `status` `overdue|soon|planned|election|done|
  inactive`, `role_name`, `history`). Anlegen und Erledigen gehen im Browser.
- Umfragen (Modul `surveys`, siehe [umfragen.md](umfragen.md)) im Mitgliederbereich, auch mit
  dem Geräteschlüssel: `GET /api/portal/<Zugang>/surveys/` (`surveys`, offene zuerst),
  `GET …/surveys/<id>/`, `POST …/surveys/<id>/answer/` mit `answers` (Antwort je Frage),
  `DELETE …/surveys/<id>/answer/` (zurückziehen, nicht bei anonymen Umfragen) und
  `POST …/surveys/<id>/follow/` (Zusage zum Termin aus der Terminfindung übernehmen).
  `surveys_enabled` und `surveys_open` (Zahl unbeantworteter Umfragen) stehen in `portal`.
- Pinnwand (Modul `pinboard`) im Mitgliederbereich, auch mit dem Geräteschlüssel:
  `GET /api/portal/<Zugang>/pinboard/` (`notices`, angeheftete zuerst, je Beitrag `new` seit dem
  letzten Lesen; `targets`: wohin dieses Konto schreiben darf; `?seen=0` lässt den Lesestand
  stehen), `GET …/pinboard/<id>/photos/<Foto>/` (JPEG). Mit Recht `pinboard.edit` im Verein oder
  in der Untereinheit: `POST …/pinboard/` mehrteilig mit `Idempotency-Key` (`text`, `department`
  leer für den Verein, `pinned`, `push`, `visible_until`, Fotos als `photos`), `PATCH …/<id>/`
  (`text`, `pinned`, `visible_until`, `version`), `DELETE …/<id>/`. `pinboard_enabled` und
  `pinboard_new` stehen in `portal`.
- Training (Modul `training`, siehe [training.md](training.md)) im Mitgliederbereich, auch mit
  dem Geräteschlüssel: `GET /api/portal/<Zugang>/training/` (`attendance`, `count_year`,
  `count_12`, `checkin`: Trainings mit offenem Einchecken samt `present`, `shooting_enabled`,
  mit Schießsport `shooting` mit `entries`, `evaluation` nach § 14 WaffG und `disciplines`,
  `punch_cards`: eigene Zehner- und Punktekarten mit `type_name`, `units`, `used`, `remaining`,
  `valid_until`, `state`, `state_label` und `stamps` (`date`, `session_title`, `source_label`);
  leer ohne Modul Punktekarten),
  `POST …/training/<id>/checkin/` mit `code` aus dem QR-Code der Leitung
  (`…/mein-bereich/training/da/<id>?v=<Verein>&c=<Code>`), `POST …/training/shooting/` mit
  `Idempotency-Key` (Schießtermin melden: `date`, `discipline`, `weapon_class` `short`/`long`,
  `caliber`, `permit_required`, `own_weapon`, `competition`, `place`, `external`, `note`) und
  `DELETE …/training/shooting/<id>/` (gemeldeten Termin zurückziehen); Antwort jeweils wie GET.
  `groups`: Trainingsgruppen, die die Person als Übungsleiter leitet (`id`, `name`,
  `department_name`, `weekday` 0 = Montag, `starts_at`, `ends_at`, `location`, `next_date`),
  `leads`: ob sie Trainings leitet (Gruppe oder als Leitung eingetragen).
  Mit Recht `training.edit` im Verein oder in der Untereinheit: `GET/POST …/training/manage/`
  (Trainings von 60 Tagen zurück bis 30 Tage voraus, `targets`, `groups`, `kinds`, `disciplines`; Anlegen
  mit `Idempotency-Key`, `department` leer für den Verein), `GET/PATCH …/manage/<id>/`
  (`version`), `POST …/manage/<id>/attendance/` (`membership`, `present`) und
  `GET/POST …/manage/<id>/checkin/` (aktueller Code mit `refresh_in` und `count`; `open`).
  Ohne dieses Recht, aber mit `leads`: dieselben Wege für die eigenen Trainings (aus den
  geleiteten Gruppen und wo die Person als Leitung steht); Anlegen und `PATCH` geben 403.
  `training_enabled`, `shooting_log_enabled` und `training_checkin` (Zahl offener Einchecken)
  stehen in `portal`.
- Startseite der Apps in einem Abruf: `GET /api/portal/<Zugang>/start/` liefert `next_event`
  (der nächste Termin, der stattfindet, im Format der Terminliste mit `my_response`, sonst
  `null`), `todo` (was gerade wartet, je Zeile `key`, `title`, `count`, `target`; nur Zeilen mit
  Zahl über null; `target` ist `events`, `surveys`, `orders`, `fee_proofs`, `expenses`,
  `training` oder `pinboard`, unbekannte überspringt die App) und `tiles` (wie `home-tiles`).
  Ältere HUBIplan-Stände antworten mit 404; die App baut die Seite dann aus Terminliste und
  Kacheln selbst.
- Kacheln der Übersicht (siehe [startseite-kacheln.md](startseite-kacheln.md)), auch mit dem
  Geräteschlüssel: `GET /api/portal/<Zugang>/home-tiles/` für Mitglieder und
  `GET /api/app/v1/admin/u/<Einheit>/home-tiles/` für die Verwaltung (nicht in Untereinheiten).
  Antwort `scope` und `tiles`, je Kachel `key`, `title`, `description`, `state`
  (`auto`/`on`/`off`), `urgent` (gerade ein Anlass), `default_on`, `shown` und `content` (`figures`, `rows`,
  `text`, `link`, `link_label`, `reason`; `null` bei `off`). `PUT` mit `key` und `state`
  speichert die Wahl, die auch für die Startseite im Browser gilt, und antwortet wie GET.
- Sammelbestellungen (Modul `orders`) im Mitgliederbereich, auch mit dem Geräteschlüssel:
  `GET /api/portal/<Zugang>/orders/` (`campaigns`, offene zuerst, je Eintrag `order` mit
  `lines`, `total`, `invoice`, `handed_out`), `GET …/orders/<id>/` (dazu `text` und `articles`
  mit `price`, `variants`, `variant_label`, `max_per_member`, `left`), `PUT …/orders/<id>/order/`
  mit `lines` (`article`, `variant`, `quantity`) und `note`, `DELETE …/orders/<id>/order/`
  (zurückziehen). Bestellen und ändern nur bis zur Frist und solange keine Rechnung besteht;
  `can_order` sagt es. Zahlt der Verein, fehlen alle Preise. `orders_enabled` und `orders_open`
  (offene Sammelbestellungen ohne eigene Bestellung) stehen in `portal`.
- Verzehrkonto (Modul `tabs`, siehe [verzehrkonto.md](verzehrkonto.md)) im Mitgliederbereich,
  auch mit dem Geräteschlüssel, nur lesen: `GET /api/portal/<Zugang>/tabs/` (`balance`,
  `limit` oder `null`, `open` mit den offenen Strichen `day`, `name`, `price`, `quantity`,
  `total`, `event_title`, und `invoices` mit `number`, `date`, `subject`, `total`).
  `tabs_enabled` und `tabs_balance` (offener Betrag) stehen in `portal`.
- Mannschaften (Modul `teams`, siehe [mannschaften.md](mannschaften.md)) im Mitgliederbereich,
  auch mit dem Geräteschlüssel und für Erziehungsberechtigte über den Zugang des Kindes:
  `GET /api/portal/<Zugang>/teams/` (`teams` mit Kader, Trainingszeiten, `can_manage` und
  `next_matches`, dazu `guardian` und die Auswahllisten `venues`, `kinds`, `statuses`,
  `answers`, `squad_statuses`), `GET …/teams/<id>/matches/` (`?vergangen=1` gespielte),
  `GET …/teams/matches/<Spiel>/` (Anpfiff, Ort, Treffpunkt, `summary` mit Ampel `light`,
  `replies`, `squad` erst nach der Bekanntgabe, `my_reply`, `open`), `POST …/reply/` mit
  `answer` (`yes`, `no`, `maybe` oder leer zum Zurücknehmen) und `note`. Trainer
  (`can_manage`) legen Spiele an (`POST …/teams/<id>/matches/`), ändern sie (`PATCH`), tragen
  mit `membership` Antworten für andere ein, setzen die Aufstellung (`PUT …/squad/` mit `squad`)
  und geben sie bekannt (`POST …/squad/publish/`); sie sehen `pass_missing`. `teams_enabled`
  und `teams_open` (Spiele mit laufender Abfrage ohne eigene Antwort) stehen in `portal`.
  Verfügbarkeitsabfragen: jede Mannschaft trägt `polls` (laufende Abfragen mit `options`
  je `id`, `starts_at`, `label`, `yes`, `maybe`, `no` und `my_answers` Termin-ID → Antwort);
  `GET …/teams/<id>/polls/`, `POST …/teams/polls/<Abfrage>/answers/` mit `answers` (Termin-ID →
  `yes`, `maybe`, `no` oder leer). Trainer legen Abfragen an (`POST …/teams/<id>/polls/`),
  erinnern (`POST …/remind/`) und machen aus einem Termin das Spiel (`POST …/match/` mit
  `option`). `teams_open` zählt offene Abfragen ohne eigene Antwort mit.
  Spieler des Spiels: Jedes Spiel trägt `vote` (null ohne Abstimmung; sonst `open`, `until`,
  `closed`, `votes`, `can_vote`, `my_choice`, `candidates`, `winners`); abgestimmt wird mit
  `POST …/teams/matches/<id>/vote/` und `player` (leer nimmt die Stimme zurück). Beendete
  Spiele mit laufender oder eben beendeter Wahl stehen in `teams/` unter `vote_matches`; die
  Apps zeigen dort Wahl und Ergebnis. Die Statistik trägt `player_of_match`.
  Abfrage, Erinnerung, Aufstellung und Verlegung kommen als Push vom Typ `info`.
- Auslagen (Modul `expenses`, siehe [auslagen.md](auslagen.md)) im Mitgliederbereich, auch mit
  dem Geräteschlüssel: `GET /api/portal/<Zugang>/expenses/` (`claims`, `options` mit
  vorbelegter Bankverbindung), `POST …/expenses/` mehrteilig mit `Idempotency-Key` (Felder,
  `lines` und `payee` als JSON-Text, Fotos als `file`, `source=app`), `GET/DELETE
  …/expenses/<id>/`, `POST …/expenses/<id>/files/` (Foto ergänzen) und
  `POST …/expenses/<id>/<submit|answer|withdraw>/`. `expenses_enabled` und
  `expenses_questions` (offene Rückfragen der Kasse) stehen in `portal`.
- Beitragsnachweise (Ermäßigung mit Nachweis, siehe [beitragsnachweise.md](beitragsnachweise.md))
  im Mitgliederbereich, auch mit dem Geräteschlüssel: `GET /api/portal/<Zugang>/fee-proofs/`
  (`states`: je offenes Beitragsjahr Ermäßigung, Arten, Frist `due`/`final`, Stand
  `accepted|pending|question|open|missing`; `proofs`: eigene Nachweise) und
  `POST …/fee-proofs/` mehrteilig (`discount`, `year`, `file`, `kind`, `note`), Antwort wie GET.
  `fee_proofs_enabled` und `fee_proofs_due` (Jahre, für die noch etwas fehlt) stehen in `portal`.
- Firmen im Mitgliederbereich: `GET /api/portal/<Zugang>/company/` (Mitarbeiter, die die Firma
  bezahlt) und `POST …/company/<Haushalt>/report/` (Mitarbeiter melden) gelten auch für die App
  mit dem Geräteschlüssel; `company: true` in `portal` zeigt, wer das darf.

### Vorstandsaufgaben: Beitrittsanträge, Belegung, Versammlung leiten

Seit 21.11.2026; dieselben Ansichten und Rechte wie im Browser, nur mit dem Vorstandsschlüssel.
`bookings.edit` und `meetings.edit` zählen jetzt auch als Verwaltungsrechte (Reiter
„Verwaltung“); Untereinheiten in `GET /api/app/v1/admin/` haben dazu `modules`. Offene Aufgaben
(`tasks/`) enthalten Beitrittsanträge (`kind` `application`, `ref` Antrag) und
Belegungsanfragen (`booking`, `ref` Buchung).

- **Beitrittsanträge** (Modul `members`, Rechte `members.view`, Entscheiden `members.edit`,
  Zustimmen nach der Regel des Formulars) unter `admission/`: `GET ""` (`?status=offen` oder
  ein Stand, `results`, `counts`, `may_approve`), `GET <id>/` (Angaben, `summary`, `matches`,
  `approvals`, `may_decide`, `own_decision`, `entry_date`) und `POST <id>/<Aktion>/` mit
  `approve` (`decision` `approve|reject`, `note`), `accept` (`entry_date`, `member_type`,
  `club_number`, `person`, `note`, `welcome`, `invite`), `reject` (`note`, `send_mail`, `text`),
  `ask` (`text`), `resume`, `signed`. Korrigieren, Formular und Sammelannahme bleiben im Browser.
- **Belegung** (Modul `bookings`, Freigeben mit `bookings.edit` oder Bearbeitungsrecht auf das
  Objekt), unter `/u/<Einheit>/` und `/d/<Untereinheit>/`: `GET bookings/` (`start`, `end`,
  `item`; `occurrences` und `requests` = offene Anfragen zum Freigeben), `GET bookings/<id>/`,
  `POST bookings/<id>/decision/` mit `action` (`confirm|reject|cancel`) und `version`
  (409 bei veraltetem Stand). Neue Buchungen und Änderungen bleiben im Browser.
- **Versammlung leiten** (Modul `meetings`, Rechte `meetings.edit`, Anwesenheit zusätzlich
  `members.view`), unter `/u/<Einheit>/` und `/d/<Untereinheit>/`: `GET meetings/`,
  `GET meetings/<id>/` (mit Tagesordnung), `GET/POST meetings/<id>/attendance/` (`membership`
  oder `name`, `status` `present|excused|represented|delegate|left`, `represented_by`,
  `delegate`, `delegate_name`), `DELETE meetings/<id>/attendance/<Eintrag>/`,
  `GET/POST meetings/<id>/live/` (`open`, `remote`; offen mit `code` und `refresh_in` für den
  QR-Code), `POST meetings/<id>/polls/` (`agenda_item`, `question`, `secret`, `office`,
  `candidates`), `POST meetings/<id>/polls/<Abstimmung>/` mit `action` `open|close|apply`,
  `DELETE` (nur Entwurf). Einlass am Eingang: Ausweis mit `cards/check/` scannen, dann die
  zurückgegebene `membership` als anwesend eintragen. Vorbereiten, Einladung und Protokoll
  bleiben im Browser.

### Quittung mit Unterschrift

Konzept `konzepte/digitale-quittung.md`, Ablauf und Prüfung in
[verfahrensdokumentation-kasse.md](verfahrensdokumentation-kasse.md). Unter
`/api/app/v1/admin/u/<Einheit>/finance/cash-receipts/`, gleich wie im Browser unter
`/api/orgs/<Einheit>/finance/cash-receipts/`, Rechte `finance.view` (lesen) und `finance.edit`:

- `GET ""` (seitenweise, `?status=draft|final|cancelled`, `?suche=`), `GET <id>/`.
- `POST ""` Entwurf: `direction` (`in` Verein erhält, `out` Verein zahlt), `counterparty_name`,
  `counterparty_address`, `membership` (übernimmt Anschrift und E-Mail), `email`, `amount`,
  `purpose`, `vat_rate` (nur bei Bedarf), `account` (eine Barkasse), `category`, `project`.
  `PATCH <id>/` ändert den Entwurf; ändern sich Richtung, Name, Betrag, Zweck oder Steuersatz,
  werden beide Unterschriften geleert. `DELETE <id>/` verwirft den Entwurf.
- `POST from-invoice/<Rechnung>/` mit `account`, `amount` (ohne: offener Rest): Entwurf zur
  Barzahlung einer Rechnung; der Abschluss bucht dann die Zahlung zur Rechnung.
- `PUT <id>/signatures/treasurer/` und `…/counterparty/` mit
  `{"width", "height", "strokes": [[[x, y], …], …], "signed_at"?}`: nur Linienzüge in
  Bildschirmpunkten, keine Zeit- oder Druckwerte. Kassierer auch `{"use_stored": true}`,
  Gegenseite beim Eingang auch `{"declined": "Grund"}`. `signed_at` (ISO, höchstens 30 Tage
  alt) für offline geleistete Unterschriften. `DELETE` entfernt die Unterschrift.
- `POST <id>/finalize/` mit `{"confirmed": true, "send"?: true}` und Kopfzeile
  `Idempotency-Key` (Pflicht): Buchung, Belegnummer (= Buchungsnummer), PDF. Nur wer als
  Kassierer unterschrieben hat. Die Barkasse darf dabei nicht unter null fallen.
- `GET <id>/pdf/` (Entwurf: Vorschau), `POST <id>/send/` (`email` optional),
  `POST <id>/cancel/` mit `reason` (Storno mit Gegenbuchung).
- Hinterlegte eigene Unterschrift: `GET/PUT/DELETE /api/app/v1/admin/signature/` (nur mit
  Vorstandsschlüssel; im Browser `/api/me/signature/`).
