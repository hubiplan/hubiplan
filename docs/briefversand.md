# Briefversand über einen Dienstleister

Rundschreiben an Mitglieder ohne E-Mail ergeben Briefe. Die Einheit druckt sie als PDF selbst
oder lässt sie von LetterXpress drucken und verschicken (Schnittstelle v3,
`https://api.letterxpress.de/v3`).

## Zugang

Jede Einheit (Verein oder Dachverband) hinterlegt unter Rundschreiben › Brief ihren eigenen
Zugang: Benutzername und API-Schlüssel aus dem Kundenbereich des Anbieters, dazu Farbdruck,
beidseitiger Druck und Echtbetrieb. Der Schlüssel liegt verschlüsselt in
`circulars.LetterService.api_key` und geht nie wieder an die Oberfläche (`has_key`).
Gezahlt wird direkt beim Anbieter; die Instanz hat keinen eigenen Vertrag.

- `GET/PUT/DELETE /api/orgs/<id>/circulars/lettershop/` (lesen: Rundschreiben ansehen,
  ändern: Rundschreiben versenden). Leerer Schlüssel beim Speichern behält den alten.

## Einreichen

- `GET …/circulars/<id>/lettershop/`: offene und eingereichte Briefe, Seitenzahl des ersten
  Briefs und Preis je Brief laut Anbieter (`GET /price`).
- `POST …/circulars/<id>/lettershop/` mit `{"confirm": true}`: je offenem Brief ein Auftrag
  (`POST /printjobs`, ein PDF mit genau diesem Brief, Prüfsumme MD5 über die Base64-Zeichen).
  Der Anbieter liest die Anschrift aus dem Fenster. Steht in der letzten Zeile der Anschrift
  ein Land außer Deutschland, geht der Auftrag als „international“.

Jeder eingereichte Brief steht als `circulars.LetterJob` am Empfänger (eindeutig), ein zweites
Einreichen schickt nur die fehlenden. Scheitert gleich der erste Auftrag (Zugang, Guthaben),
bricht der Lauf ab; spätere Fehler stehen in `failed`. Höchstens 500 Briefe je Lauf.

Ohne Echtbetrieb (`mode: test`) landen die Aufträge im Warenkorb des Anbieters und werden
nicht gedruckt. Fehlermeldungen enthalten nie Zugangsdaten.

## Datenschutz

Der Anbieter erhält Name, Anschrift und Brieftext der Empfänger; er steht im Verzeichnis der
Verarbeitungstätigkeiten bei „Rundschreiben und Glückwünsche“ als Empfänger. Den Vertrag zur
Auftragsverarbeitung schließt die Einheit mit dem Anbieter.
