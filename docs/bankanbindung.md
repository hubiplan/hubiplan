# Bankanbindung (FinTS)

Mit der Bankanbindung holt HUBIplan die Umsätze direkt bei der Bank, statt dass die Kasse einen
Kontoauszug als Datei hochlädt ([kontoauszug.md](kontoauszug.md)). Der Weg heißt FinTS (früher
HBCI, „HBCI mit PIN/TAN“) und wird von fast allen deutschen Banken und Sparkassen angeboten.
Dieser Stand umfasst **Bankzugang einrichten, Umsätze abrufen, Lastschriftläufe und
Sammelüberweisungen der Auslagen einreichen** (Überweisungen mit Empfängerüberprüfung).
Auszahlungen der Musikervergütungen gehen weiter über die SEPA-Datei.

Die Bankanbindung ist auf einem neuen Server **aus**. Sie braucht zwei Dinge: die Einstellung
des Betreibers auf dem Server und den Schalter des Vereins.

## Für Betreiber: einschalten

1. **Produkt registrieren.** Die Deutsche Kreditwirtschaft (DK) verlangt, dass jedes Programm,
   das über FinTS mit Banken spricht, registriert ist. Die Registrierung ist kostenlos, das
   Formular steht auf der Seite der DK zu FinTS (Produktregistrierung); die Bearbeitung dauert
   nach Angabe der DK zwei bis drei Wochen. Als Produktkategorie passt „Web-Server“.
2. **Nummer auf dem Server eintragen**, in der `.env`:

   ```sh
   HUBIPLAN_FINTS=1
   HUBIPLAN_FINTS_PRODUKT_ID=<Registrierungsnummer des Betreibers>
   ```

   Danach die Dienste neu erstellen (wie nach jeder Änderung der `.env`). Ohne Nummer bleibt
   die Bankanbindung aus, auch wenn `HUBIPLAN_FINTS=1` gesetzt ist.
3. **Verein schaltet ein:** Einstellungen › Module › Finanzen › „Bankanbindung: Umsätze direkt
   bei der Bank abrufen“. Der Schalter erscheint nur, wenn Schritt 2 erledigt ist.

**Die Registrierungsnummer gehört dem, der sie beantragt hat.** Sie steht deshalb nicht im
Quellcode, in keinem Image und in keiner Beispieldatei, und sie gehört nicht in Issues, Pull
Requests oder Chats. Wer HUBIplan selbst betreibt, registriert sich selbst; die Nummer eines
anderen Betreibers zu verwenden ist nicht erlaubt und kann dazu führen, dass Banken sie
sperren. So hat es die Registrierungsstelle gegenüber anderen quelloffenen Projekten
beschrieben.

### Bankenliste für den Adressvorschlag (freiwillig)

Mit der Registrierung schickt die DK eine **Bankenliste** (ZIP mit CSV- und Excel-Datei): alle
Banken mit Bankleitzahl und FinTS-Adresse. Liegt sie auf dem Server, schlägt HUBIplan beim
Anlegen eines Bankzugangs die FinTS-Adresse zur eingegebenen Bankleitzahl vor; das Feld bleibt
änderbar. Ohne Liste trägt der Verein die Adresse wie bisher selbst ein.

**Die Liste ist nur für den registrierten Betreiber bestimmt.** Sie gehört nicht ins Repository,
in kein Image, in keine Beispieldatei und wird nicht weitergegeben. Jeder Betreiber verwendet
seine eigene Fassung. HUBIplan liefert sie nicht aus, sondern beantwortet nur die Frage nach
einer einzelnen Bankleitzahl (Name und Adresse), und nur für Rollen mit Schreibrecht in der Kasse.

**Einspielen über die Oberfläche (Hauptweg):** Plattform › Einstellungen › „Bankenliste für die
Bankanbindung“ (nur sichtbar, wenn die Bankanbindung eingerichtet ist). Dort die ZIP der DK oder
die CSV daraus hochladen; aus der ZIP liest HUBIplan nur die eine CSV-Datei (Excel und PDF werden
übergangen), im Speicher und mit Größengrenzen. Die Datei wird vor dem Speichern geprüft; ist sie
unbrauchbar, bleibt die bisherige Liste. Hochladen und Löschen verlangen einen frischen zweiten
Faktor und stehen im Protokoll der Plattform (ohne Inhalte). Gespeichert wird im privaten
Datenordner des Backends.

**Ausweg ohne Oberfläche:** die CSV-Datei (Semikolon, Windows-1252 oder UTF-8; HUBIplan sucht die
Spalten „BLZ“ und „PIN/TAN-Zugang URL“ über die Überschrift) direkt in den Datenordner kopieren:

```sh
docker compose -f docker-compose.server.yml exec -T backend mkdir -p /app/private/fints
docker compose -f docker-compose.server.yml cp <Bankenliste>.csv backend:/app/private/fints/bankenliste.csv
```

Ein anderer Ort lässt sich mit `HUBIPLAN_FINTS_BANKENLISTE=<Pfad im Container>` in der `.env`
einstellen. Ein Neustart ist nicht nötig: HUBIplan liest die Datei neu, sobald sie sich ändert.
**Erneuern:** Die DK schickt neue Fassungen per E-Mail; dann mit „Bankenliste ersetzen“ hochladen
(oder die Datei auf dieselbe Weise ersetzen). Eine unlesbare Datei stört den Bankzugang nicht, es gibt dann nur keinen Vorschlag
(Hinweis im Protokoll des Backends). Zeilen ohne Bankleitzahl oder ohne PIN/TAN-Adresse werden
übersprungen, vorgeschlagen werden nur `https://`-Adressen.

Der Server braucht ausgehende HTTPS-Verbindungen zu den Banken (Port 443). HUBIplan spricht
nur `https://`-Adressen an, folgt keinen Weiterleitungen und verbindet sich nicht mit
internen Adressen.

## Rechtliche Einordnung (keine Rechtsberatung)

Wer für andere auf deren Konten zugreift, kann einen Kontoinformationsdienst im Sinne des
Zahlungsdiensteaufsichtsgesetzes (ZAG) erbringen. Das braucht eine Registrierung bei der BaFin
(§ 34 ZAG), das Auslösen von Zahlungen sogar eine Erlaubnis (§ 10 ZAG). Nach unserer Prüfung
gilt, ohne Gewähr:

| Wer betreibt die Instanz | Einordnung |
| --- | --- |
| Der Verein selbst, für die eigenen Konten | kein Zahlungsdienst: der Verein nutzt ein Programm für sich |
| Ein Ehrenamtlicher für den eigenen Verein, unentgeltlich | wohl kein Zahlungsdienst; am saubersten ist der Verein der formale Betreiber |
| Ein Verband oder jemand für mehrere fremde Vereine | Grauzone, vorher bei der BaFin anfragen |
| Ein gewerblicher Hoster für Kunden | Kontoinformationsdienst, Registrierung nötig; die Bankanbindung nicht einschalten oder einen lizenzierten Anbieter nutzen |

Wer HUBIplan gewerblich für andere betreibt, lässt die Bankanbindung aus oder klärt das vorher
mit der BaFin. Der Abruf ist als austauschbare Schicht gebaut (`finance/bankweg.py`), sodass
später weitere Wege dazukommen können, etwa EBICS oder ein lizenzierter
Kontoinformationsdienst.

## Ablauf für die Kasse

Unter **Finanzen › Kontoauszüge** steht die Karte „Umsätze bei der Bank abrufen“ (Recht
`finance.edit`; lesen mit `finance.view`).

1. **Bankzugang hinzufügen:** Bezeichnung, Bankleitzahl, FinTS-Adresse der Bank, Anmeldename
   (und Kunden-ID, falls die Bank eine nennt). Anlegen, Ändern und Löschen eines Zugangs
   verlangen einen frischen zweiten Faktor.
2. **Einrichten:** Mit der PIN meldet sich HUBIplan bei der Bank an, fragt das Freigabeverfahren
   (TAN-Verfahren, bei Bedarf das Gerät) ab und holt die Liste der Konten. Verbunden werden
   die Konten, deren IBAN unter Finanzen › Konten eingetragen ist.
3. **Umsätze abrufen:** PIN eingeben; verlangt die Bank eine Freigabe, TAN eintippen oder in
   der App der Bank bestätigen (HUBIplan fragt dann alle drei Sekunden nach). Abgerufen wird
   seit dem letzten Abruf mit sieben Tagen Überlappung, beim ersten Mal 90 Tage zurück.

Das Ergebnis ist ein Kontoauszug wie aus einer Datei, mit dem Vermerk „Abruf“: dieselben
Vorschläge, derselbe Saldo-Abgleich. Die Antwort der Bank wird unverändert als ZIP mit
Prüfsumme aufbewahrt (GoBD) und liegt dem Datenexport bei. Geliefert wird CAMT (camt.052/053),
wenn die Bank es anbietet, sonst MT940.

**Keine Dubletten:** Jeder Umsatz wird nur einmal gespeichert. Das gilt auch, wenn derselbe
Umsatz schon aus einer hochgeladenen Datei stammt und der Abruf ihn in einem anderen Format
liefert: Gleich ist dann ein Umsatz mit gleichem Tag, Betrag und gleicher Richtung, wenn die
End-to-End-Referenz übereinstimmt oder, ohne Referenz, der Verwendungszweck.

**Erinnerung:** Weil HUBIplan ohne PIN nicht selbst abruft, lässt sich je Zugang unter
„Bearbeiten“ eine Erinnerung nach 7, 14 oder 30 Tagen ohne Abruf einstellen (Feld
`remind_days`, 0 = aus, Vorgabe aus; ändern verlangt wie jede Änderung am Zugang den zweiten
Faktor). Maßgeblich ist der älteste Stand „abgerufen bis“ der verbundenen Konten. Fällige
Erinnerungen stehen unter „Zu erledigen“ (`finance/open_tasks.py`, Art `bank_fetch_due`, Recht
`finance.edit`). HUBIplan merkt sich außerdem, wann Einrichten oder Abruf zuletzt eine
Freigabe brauchten (`tan_at`). Banken verlangen sie für den Abruf nach PSD2 meist alle 90 Tage;
ab dem 83. Tag nennt die Erinnerung das, damit das TAN-Gerät bereitliegt. Hat die Bank eine
Anmeldung abgelehnt, erscheint unabhängig davon „Bankzugang prüfen“ (`bank_login_refused`).

## Lastschriftlauf einreichen

Unter **Finanzen › Lastschriften** steht an einem offenen Lauf **Bei der Bank einreichen**, wenn
das Einzugskonto an einem eingerichteten Bankzugang hängt (Rechte `billing.edit` und
`finance.edit`, frischer zweiter Faktor).

- Eingereicht wird genau die Datei des Laufs (pain.008.001.08), die auch zum Herunterladen
  bereitsteht. FinTS nimmt je Sammelauftrag (HKDME) nur einen Block an; jeder Block der Datei
  (Verfahren und Sequenz, also Erst- und Folgelastschriften) geht deshalb als eigener Auftrag mit
  eigenem Kopf und eigener Freigabe an die Bank.
- Die Bank muss das Format laut ihren Parametern (HISPAS) annehmen, sonst kommt der Hinweis auf
  den Datei-Upload. Firmenlastschriften (B2B) gehen als Firmensammellastschrift (HKBME1, Parameter
  HIBMES1, Bestätigung HIBME1) an die Bank. python-fints kennt den Geschäftsvorfall nicht; er hat
  denselben Aufbau wie HKDME1 und steht in `finance/fints_b2b.py`. Bietet die Bank ihn nicht an,
  bleibt für diesen Block der Datei-Upload.
- Angenommene Blöcke stehen mit der Auftragsnummer der Bank am Lauf (`bank_orders`), auch wenn
  ein späterer Block scheitert, die Freigabe abläuft oder abgebrochen wird. Ein zweites
  Einreichen schickt nur die fehlenden Blöcke; ist alles eingereicht, sind Einreichen und
  Herunterladen gesperrt. Während eine Freigabe für einen Lauf aussteht, beginnt kein zweiter
  Vorgang für ihn.
- Wurde die Datei schon heruntergeladen, verlangt das Einreichen eine Bestätigung, dass sie nicht
  im Online-Banking hochgeladen ist (Code `downloaded`).
- Das Einzugsdatum muss mindestens einen Bankarbeitstag nach dem Einreichen liegen.
- **Vier-Augen-Prinzip** (Schalter je Bankzugang, Ändern mit zweitem Faktor): Den Lauf reicht
  eine andere Person ein als die, die ihn erstellt hat.
- **Gebucht wird beim Einzug, nicht beim Einreichen** („Als eingezogen buchen“ bzw. Abgleich
  der abgerufenen Umsätze).

Technisch meldet `billing/sepa_bank.py` den Gegenstand `debitrun` bei
`finance.bank_fetch.register_order` an; der Bankvorgang (Art `order`, Gegenstand
`debitrun:<id>`) läuft wie Einrichten und Abruf über `…/finance/bank-tasks/<id>/continue/`.

## Sammelüberweisung einreichen (Empfängerüberprüfung)

Unter **Finanzen › Auslagen › Sammelüberweisung** steht an einem Lauf **Bei der Bank
einreichen**, wenn das Konto des Laufs an einem eingerichteten Bankzugang hängt (Rechte
`expenses.edit` und `finance.edit`, frischer zweiter Faktor).

- Eingereicht wird die Datei des Laufs (pain.001.001.09) als ein Sammelauftrag (HKCCM). Die
  Bank muss das Format laut HISPAS annehmen, sonst kommt der Hinweis auf den Datei-Upload.
- **Empfängerüberprüfung** (Verification of Payee, Pflicht seit 9. Oktober 2025, Verordnung
  (EU) 2024/886): Verlangt die Bank sie für HKCCM (HIVPPS), geht zuerst ein Prüfauftrag (HKVPP)
  mit dem Auftrag an die Bank. Ihr Bericht (pain.002) liefert je Posten „passt“ (RCVC), „passt
  fast“ mit dem bei der Bank geführten Namen (RVMC), „passt nicht“ (RVNM) oder „nicht prüfbar“
  (RVNA). Meldet die Bank „noch in Prüfung“, fragt HUBIplan wenige Male mit ihrer
  Abfragekennung nach; danach kommt der Hinweis, später erneut einzureichen (Code `vop`).
- Das Ergebnis sieht der Nutzer vor der Freigabe. Passt nicht alles, bestätigt er ausdrücklich,
  dass er trotzdem überweisen will (die Bank haftet dann nicht für eine Fehlleitung). Erst dann
  geht der Auftrag mit der Prüfkennung (HKVPA) an die Bank, die die TAN verlangt. Ohne
  Bestätigung antwortet `…/bank-tasks/<id>/continue/` mit Code `vop`; „Abbrechen“ beendet den
  Vorgang, ohne dass etwas überwiesen wird.
- python-fints 5.0.1 wertet nur das Ergebnis einer Einzelüberweisung aus; den Ablauf für
  Sammelüberweisungen übernimmt `backend/finance/payee_check.py`. Ob eine Bank beim Nachfragen
  den Auftrag erneut erwartet, ist nur gegen die nachgebaute Bank geprüft.
- Nimmt die Bank den Auftrag an, steht er mit dem bestätigten Ergebnis (Name und Code, ohne
  IBAN) am Lauf (`bank_orders`), und HUBIplan bucht jede Auslage am Ausführungstag wie beim
  Herunterladen der Datei. Danach sind Datei und erneutes Einreichen gesperrt. Wurde die Datei
  schon heruntergeladen, verlangt das Einreichen eine Bestätigung (Code `downloaded`).
- Vier-Augen-Prinzip wie bei Lastschriften: Den Lauf reicht eine andere Person ein als die, die
  ihn angelegt hat. Der Ausführungstag darf nicht in der Vergangenheit liegen.
- **Echtzeitüberweisung** (`instant: true` beim Einreichen): Die Datei trägt im
  `PmtTpInf` zusätzlich `LclInstrm/Cd = INST` (DK-Anlage 3) und geht als Echtzeit-Sammelauftrag
  (HKIPM) an die Bank; die Empfängerüberprüfung läuft wie oben, sofern die Bank sie für HKIPM
  verlangt. Der Ausführungstag des Laufs wird vorher auf heute gesetzt, gebucht wird also heute.
  Bietet die Bank HKIPM nicht an (kein HIIPMS in den Bankparametern), kommt Code `unsupported`
  mit dem Hinweis, normal zu überweisen. Am Lauf steht `bank_orders[].instant`. Betragsgrenzen
  setzt die Bank; lehnt sie ab, erscheint ihre Meldung.

Technisch meldet `backend/expenses/sepa_bank.py` den Gegenstand `transferrun` bei
`finance.bank_fetch.register_order` an.

## PIN, TAN und was gespeichert wird

- **Die PIN wird nie gespeichert**, nicht protokolliert und nicht zurückgegeben. Sie kommt mit
  jedem Schritt neu aus dem Browser und lebt nur für die Dauer der Anfrage im Speicher des
  Servers. Einen Abruf ohne anwesende Person (etwa nachts) gibt es deshalb nicht.
- Gespeichert werden je Zugang: Bezeichnung, Bankleitzahl, Adresse, Anmeldename und Kunden-ID
  (verschlüsselt), das gewählte Freigabeverfahren und der Sitzungsstand der Bank (Kennung des
  Kundensystems und Bankparameter, verschlüsselt). Angezeigt werden vom Anmeldenamen nur die
  letzten zwei Zeichen.
- Wartet die Bank auf eine Freigabe, liegt der angehaltene Dialog höchstens fünf Minuten
  verschlüsselt in der Datenbank (Kennung des Dialogs und Zähler, keine PIN). Nach Ende,
  Abbruch oder Ablauf wird er geleert. Fortsetzen darf nur, wer den Vorgang begonnen hat.
- **Schutz vor einer Sperre:** Banken sperren einen Zugang meist nach drei falschen PINs.
  Lehnt die Bank eine Anmeldung ab, verlangt HUBIplan vor dem nächsten Versuch eine
  ausdrückliche Bestätigung; nach der zweiten Ablehnung ruht der Zugang 24 Stunden. Eine
  erfolgreiche Anmeldung setzt den Zähler zurück.
- Je Zugang läuft höchstens ein Vorgang gleichzeitig. Jeder Vorgang steht mit Art, Ergebnis,
  Person und Zeit in der Liste der Bankvorgänge (`/api/orgs/<id>/finance/bank-tasks/`),
  Einrichten und Abruf außerdem im Protokoll.
- Beim Umzug eines Vereins auf eine andere Instanz kommen Bankzugänge nicht mit; sie werden
  am Ziel neu eingerichtet.

## Technik

| Baustein | Ort |
| --- | --- |
| Austauschbare Schicht (Schritte, Fehlerarten) | `backend/finance/bankweg.py` |
| FinTS mit python-fints (LGPL-3.0-or-later) | `backend/finance/fints_weg.py` |
| Ablauf, Sperrschutz, Einlesen | `backend/finance/bank_fetch.py` |
| MT940 lesen | `backend/finance/mt940.py` |
| API | `backend/finance/bank_access_views.py` (`…/finance/bank-access/`, `…/finance/bank-tasks/`) |
| Lastschriftlauf einreichen | `backend/billing/sepa_bank.py`, API `…/billing/debits/<id>/bank/` |
| Sammelüberweisung einreichen | `backend/expenses/sepa_bank.py`, `backend/finance/payee_check.py`, API `…/expenses/transfers/<id>/bank/` |
| Oberfläche | `frontend/src/pages/finance/BankAccess.tsx`, `frontend/src/pages/billing/DebitsPage.tsx`, `frontend/src/pages/expenses/ExpensesArea.tsx` |
| Nachgebaute Bank für Tests | `backend/tests/fints_server.py`, Tests in `backend/tests/test_bankanbindung.py` und `backend/tests/test_lastschrift_bei_der_bank.py`, `backend/tests/test_ueberweisung_bei_der_bank.py` |

Fehler der Bank kommen als HTTP 409 mit `code`: `pin` (Anmeldung abgelehnt), `pin_retry`
(Bestätigung nötig), `paused` (Zugang ruht), `locked` (bei der Bank gesperrt), `tan` (Freigabe
abgelehnt), `expired`, `busy`, `connection`, `unsupported`, `bank`, `import`; beim Einreichen
außerdem `order` (Lauf lässt sich gerade nicht einreichen), `downloaded` und bei Überweisungen
`vop` (Empfängerüberprüfung noch offen oder nicht bestätigt).

Getestet ist gegen die nachgebaute Bank. Der Betrieb gegen eine echte Bank setzt die
Registrierungsnummer voraus; Besonderheiten einzelner Banken zeigen sich erst dort.
