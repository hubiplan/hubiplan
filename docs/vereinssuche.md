# Vereinssuche

Jede HUBIplan-Instanz hat eine öffentliche Vereinssuche unter `/vereine`. Darin stehen nur
Einheiten (Vereine, Verbände, Untereinheiten), die sich selbst eingetragen haben:
Webseite › Übersicht › **Vereinssuche** (Recht „Webseite einrichten“, Modul Webseite).

Gespeichert wird an der Webseite der Einheit (`Website.directory_listed`, `directory_text`
höchstens 500 Zeichen, `directory_offers` durch Komma getrennt, höchstens 300 Zeichen). Die
Webseite muss dafür nicht veröffentlicht sein.

Die Plattform kann die Vereinssuche als Ganzes abschalten: Plattform › Einstellungen ›
**Vereinssuche anbieten** (`PlatformSettings.directory_enabled`, Standard an). Ausgeschaltet
nennen Seite und Schnittstelle keine Einheit mehr; die Einträge der Einheiten bleiben gespeichert.

## Schnittstelle

`GET /api/public/vereine/?q=<Suchwort>&ort=<PLZ oder Ort>` ohne Anmeldung, offen für fremde
Seiten (`Access-Control-Allow-Origin: *`), fünf Minuten zwischenspeicherbar. Antwort
`{"clubs": [...], "enabled": true}` (`enabled` false und leere Liste, wenn die Plattform die
Vereinssuche abgeschaltet hat; höchstens 60 Abrufe je Adresse und Minute, sonst 429) je Einheit mit `id` (feste Kennung), `name`, `type`, `postal_code`, `city`,
`text`, `offers` (Liste, höchstens zwölf), `website` (veröffentlichte Webseite, sonst die
Website aus den Vereinsdaten, sonst leer) und `join_url` (Online-Antrag, leer ohne). `q` sucht
wortweise (höchstens fünf Wörter) in Name, Text, Angeboten und Ort, `ort` nach dem Anfang der Postleitzahl oder im Ort.

Keine Personen, keine Kontaktdaten. Eine zentrale Stelle über alle Instanzen gibt es bewusst
nicht (Selbstbetrieb); Verbände oder Portale können die Listen mehrerer Instanzen über die
Schnittstelle zusammenführen.
