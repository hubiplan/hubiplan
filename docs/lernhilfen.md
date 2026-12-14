# Lernhilfen

Lernhilfen erklären an der Stelle, an der man etwas entscheidet oder einen Fachbegriff
liest, worum es geht. Sie sind für Vorstände, Kassierer und Schriftführer gedacht, die
das Thema zum ersten Mal übernehmen. Die Hilfen erscheinen nur in der Oberfläche für
angemeldete Bearbeitende, nicht im Mitgliederbereich und nicht auf öffentlichen Seiten.

## Bausteine

| Baustein | Wo | Wann sichtbar |
| --- | --- | --- |
| **Warum?** (Abwägung) | an Entscheidungen, z. B. Zahlungsziel, Mahnstufen, Steuerbereiche | immer; einzeln mit „Nicht mehr zeigen“ ausblendbar |
| **Warum?** (Grundlage) | an Entscheidungen mit Basiswissen, z. B. Belege, Kassenprüfung | nur mit eingeschalteten Lernhilfen |
| **?** an Begriffen | an Fachwörtern in Überschriften, Tabellenköpfen und Texten | nur mit eingeschalteten Lernhilfen; einfache Begriffe nur beim ersten Vorkommen pro Seite |
| **Wie gerechnet?** / **So funktioniert es:** | an berechneten Werten und Abläufen | immer |
| **Prüfliste** | vor dem Beitragslauf, dem Lastschriftlauf, dem Jahresabschluss, den Jahresbestätigungen für Zuwendungen, dem endgültigen Abschluss eines Wettbewerbs, der Einladung zu einer Versammlung, dem Abschluss der Kassenprüfung und dem Versenden eines Rundschreibens | immer; blockiert nie |
| **Glossar** | Reiter „Begriffe“ der Hilfe (`/hilfe/begriffe`, [hilfe.md](hilfe.md); `/glossar` leitet weiter), verlinkt aus „Mein Konto“, aus jeder „?“-Box und aus der Seitenhilfe | immer |

Hilfen zu Funktionen, die eine Einheit nicht freigeschaltet hat (Beiträge, Finanzen,
Steuern & Gemeinnützigkeit, Termine, Versammlungen, Helferdienste, Material, Belegung,
Webseite, Wettbewerbe, Rundschreiben, Musik, Dokumente, Training, Bestellungen, Pinnwand,
API für andere Programme), erscheinen weder an der Stelle noch im Glossar.

## Schalter und Ausblenden

- **Mein Konto › Profil › Lernhilfen**: Hauptschalter. Neue Konten starten mit EIN, Konten, die es
  vor der Einführung schon gab, mit AUS.
- „Nicht mehr zeigen“ blendet genau diese Erklärung für das eigene Konto überall aus.
  Für einige Sekunden steht „Rückgängig“ bereit. Unter „Mein Konto“ holt „Ausgeblendete
  Erklärungen wieder zeigen“ alle zurück.
- Gespeichert wird nur am Konto (`learning_aids`, `learning_hidden`); nichts wird
  ausgewertet. Die Datenschutzhinweise der Plattform nennen das (Abschnitt 5).

API (angemeldet, mit CSRF-Token):

| Aufruf | Wirkung |
| --- | --- |
| `GET /api/me/learning/` | Schalter und ausgeblendete Schlüssel |
| `PATCH /api/me/learning/` | `{"learning_aids": bool}` oder `{"learning_hidden": []}` (alle wieder zeigen) |
| `POST /api/me/learning/<schluessel>/hide/` | eine Erklärung ausblenden |
| `POST /api/me/learning/<schluessel>/show/` | eine Erklärung wieder zeigen |

Ein unbekannter Schlüssel gibt 404.

## Inhalte pflegen

Alle Texte stehen in `frontend/src/learning/content.ts`. Die Datei gehört nicht ins Startpaket:
Felder und Tabellen nutzen `Term` aus `learning/Term.tsx`, das die Box aus `Aids.tsx` erst lädt,
wenn Lernhilfen an sind. Dateien, die beim Start geladen werden (Layout, `ui.tsx`, Kontexte),
importieren aus `content.ts` nur Typen.

- `DECISIONS`: Entscheidungen („Warum?“), mit `basic: true` als Grundlage, mit `once: true`
  nur einmal pro Seite.
- `TERMS`: Begriffe („?“), mit `simple: true` nur beim ersten Vorkommen pro Seite.
- `HOWTOS`: „Wie gerechnet?“ und „So funktioniert es:“.
- `SOURCES`: Quellen. Jede Erklärung zu Recht oder Steuern nennt mindestens eine echte
  Quelle mit Fundstelle (z. B. § 64 Abs. 3 AO). Nichts erfinden; bei Zahlen und Fristen
  den aktuellen Stand prüfen (z. B. Freigrenze § 64 Abs. 3 AO: 50.000 € ab 2026,
  Aufbewahrung von Buchungsbelegen: 8 Jahre seit 2025).
- Jeder Text höchstens drei Sätze, jeder Satz höchstens 30 Wörter (Fundstellen in Klammern
  zählen nicht mit); jeder Begriff mit einem Beispiel mit Zahlen.
- Einträge, die nur Bedienung oder Rechnung erklären oder auf die Satzung verweisen, bleiben
  ohne Quelle (`sources: []`) und nennen dann auch keinen Paragrafen. Lieber kein Beleg als
  einer, der die Aussage nicht trägt.
- Anrede: „du“ für die Person am Bildschirm, „der Verein“ für die Sache; kein „ihr“.
- Texte haben eine Fassung je Sprache (`LANGUAGES`, zurzeit nur Deutsch).

Wer eine Entscheidung hinzufügt oder entfernt, muss die Schlüsselliste
`backend/accounts/learning_keys.json` mitpflegen (sortiert). Der Frontend-Test
`src/test/Lernhilfen.test.tsx` vergleicht beide und prüft außerdem, dass jeder Schlüssel
an einer Stelle verwendet wird, jeder Tabellenkopf mit einem Glossarbegriff das „?“
trägt und die Texte die Regeln oben einhalten.

Im Code:

```tsx
import { HowTo, Term, Why } from '../../learning/Aids.tsx'
import { Checklist } from '../../learning/Checklist.tsx'

<th><Term k="mandate">Mandat</Term></th>
<Why k="due_days" />
<HowTo k="calc_fee" />
<Checklist title="Vor dem Beitragslauf" items={feeRunChecks(...)} />
```

Die Prüfpunkte und ihre Schwellen stehen in `frontend/src/learning/checks.ts`; die
Zahlen dafür liefern die Vorschau des Beitragslaufs (`checks`), die Lastschrift-Vorschläge
(`creditor_valid`, `expiring_soon`, `has_email`) und die Abschlussübersicht (`checks`). Die Prüflisten vor der Einladung und vor dem Abschluss der Kassenprüfung rechnen nur mit den Daten, die die Seite ohnehin lädt (Frist und Tagesordnung bzw. Prüfpunkte, Stichproben und Kontenabgleich).

## Stand der Beträge und „Zur Stelle“

- Nennt eine Erklärung oder ein Begriff mit Quelle einen Geldbetrag (Freigrenze, Pauschale …),
  braucht der Eintrag `asOf: <Jahr>`: das Jahr, in dem der Betrag am Gesetz geprüft wurde. Das
  Glossar zeigt „(Beträge: Stand 2026)“. Der Test verlangt das Feld und gibt im Testlauf eine
  Warnung aus, sobald das Jahr zurückliegt; dann die Beträge am Gesetz prüfen und `asOf` anheben.
- Das Glossar bietet bei Erklärungen „Zur Stelle“ an. Die Zuordnung Erklärung → Seite steht in
  `src/learning/places.json` und entsteht mit `node scripts/lernhilfen-stellen.mjs` (Ordner
  `frontend`) aus den Routen der Oberfläche; nach neuen Erklärungen oder verschobenen Seiten
  neu erzeugen und einchecken. Verlinkt werden nur Seiten mit eigener Seitenhilfe.

## Bedienung und Barrierefreiheit

- Tab erreicht jedes „?“ und jedes „Warum?“; Enter oder Leertaste öffnet, Esc schließt,
  der Fokus kehrt zurück. Immer ist höchstens eine Hilfe offen.
- Breite Fenster zeigen die Hilfe neben oder unter der Stelle, schmale als Blatt von unten.
- Klickflächen mindestens 24 × 24 px; der Test prüft die Seiten mit axe-core.
- Beim Drucken werden alle Hilfen ausgeschrieben.

## Bereiche

Lernhilfen gibt es bei Mitgliedern, Beiträgen und Rechnungen, SEPA-Lastschrift, Kasse und
Abschluss (auch Kassenzählung und Kassenbericht Fest, Abschluss aufheben, Aufbewahrungsende,
Rücklagen, DATEV-Konten und E-Rechnung), Zuwendungsbestätigungen, Quittungen und Kontoauszug (camt.053), Webseite (Namen,
Fotos, Einwilligung, Suchmaschinen, Social Media, Alternativtext, Impressum), Verbund,
Untereinheiten, App-Geräten, dem verketteten Änderungsprotokoll, Würden (Ordnungszahlen) sowie
Wettbewerben (eigener oder fremder Wettbewerb, Wertung, Zugwertung, Preisplätze, Stechen,
vorläufig und endgültig, Zurücksetzen, Standzugang, Vogelschießen, Webseite; Schießscheiben:
Gleichstandsregeln, Foto nur als Vorschlag, Summe gegen Foto, Spiegelausschnitte sammeln, die
Begriffe Zehntelwertung, Innenzehner, Teiler, Spiegel und Loch in Loch und der Rechenweg vom
Trefferpunkt zu Ring, Zehntel und Teiler; Quellen BGB,
DSGVO, KUG und DSB-Sportordnung). Die Prüfliste der Webseite
behält ihre eigene Form, weil dort offene Pflichtpunkte das Veröffentlichen sperren; sie
trägt aber das „?“ an Impressum und „Verantwortlich“.

Seit November 2026 gibt es außerdem Hilfen zu Rundschreiben (Art, Form der Einladung, Briefe je
Haushalt, Prüfliste vor dem Versenden), Musik (Programm und GEMA, Noten freigeben, Arrangement,
Schutzfrist), Bildern und Abschnitten der Webseite (Urheber/in, Video als Link, Logos von
Partnern, Würdenträger in der Chronik), Zusatzfeldern, Zahler im Haushalt, Familienbeitrag,
Privatpersonen als Geschäftspartner, Zwei-Faktor-Anmeldung und Passkey, Material bei einem
Mitglied, Registerangaben auf dem Briefbogen und zum Papierkorb der Dokumente (Quellen BGB, AO,
UStG, DSGVO, KUG, TDDDG, UWG, UrhG, VGG, MarkenG und EPC-Regelwerk).

Dazu kommen Online-Mitgliedsantrag (Beitragsordnung, freiwillige Einwilligungen, Minderjährige),
Kündigung durch das Mitglied (Frist nach § 39 BGB, Ablauf beim Bestätigen), Versammlungen online
(Teilnahme aus der Ferne, geheime Abstimmung), Umfragen (kein Beschluss, anonym), Haushaltsplan,
Umsatzsteuer-Voranmeldung und Vorsteuerpauschale, Sponsoring und Vertragsverlängerung,
Fristenkalender und Qualifikationen (Einsichtsvermerk beim Führungszeugnis).

Seit November 2026 stehen Lernhilfen auch bei Auslagen (zwei Freigaben, eigene Auslage, Rechnung
auf den Verein, fehlender Beleg, Fahrtkosten; Prüfliste vor dem Auszahlen), bei Amtszeiten,
Vorstandswechsel und Konten, beim Import (Prüfliste vor „Jetzt importieren“) und beim
vollständigen Export, bei der Ermäßigung mit Nachweis, bei KI-Assistenten, Nextcloud, fremden
Kalendern, Musikervergütungen, Mitgliedsanträgen und Meldungen (Quellen zusätzlich BRKG).
Begriffe an Feldern hängen über `term="…"` an `Field` und `SelectField`; das „?“ steht dann
hinter der Beschriftung und gehört nicht zum Namen des Feldes.
