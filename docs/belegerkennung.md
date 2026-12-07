# Belegerkennung

HUBIplan schlägt aus einem Foto oder einer PDF ohne E-Rechnung Betrag, Datum, Lieferant und
Rechnungsnummer vor. E-Rechnungen (XRechnung, ZUGFeRD/Factur-X) werden weiter genau ausgelesen
(`finance/einvoice.py`); die Belegerkennung greift nur, wenn keine E-Rechnung in der Datei steckt.

## Wo sie greift

| Stelle | Was passiert |
|---|---|
| Kassenbuch › Neue Ausgabe › **Beleg einlesen (Foto, PDF oder E-Rechnung)** | `POST …/finance/einvoice/` liefert `recognized` und `suggestion`; das Formular füllt nur erkannte Felder, die Datei wird beim Buchen als Beleg angehängt. Nichts wird beim Lesen gespeichert. |
| Rechnungseingang, gewöhnliche Rechnung (Foto, PDF) | `billing/incoming_import.py` legt den Vorschlag als `data["recognized"]` ab; „Angaben zur Rechnung“ ist damit vorbelegt. Beim Speichern der Angaben entfällt der Vorschlag. |
| Auslagen (Web und Apps), Beleg hochladen | `expenses/services.add_file` speichert den Vorschlag wie die Angaben einer E-Rechnung in `ExpenseFile.einvoice` mit `recognized: true`. Die Kasse sieht „erkannt: …“ am Beleg und einen Prüfhinweis, wenn bei genau einem Beleg der erkannte Betrag von der Summe abweicht. Am Buchungsbeleg landet der Vorschlag nicht. |

## Ablauf und Grenzen

- `finance/beleg_text.py` läuft als eigener Prozess mit Speicher- (1,5 GB) und Zeitgrenze (60 s),
  wie die PDF-Vorprüfung der Beitragsnachweise. Eine präparierte Datei beendet höchstens diesen
  Prozess.
- PDF: zuerst die Textebene der ersten zwei Seiten (pypdfium2). Hat sie kaum Text (Scan), wird
  die erste Seite mit 200 dpi gerendert und erkannt.
- Foto: Pillow mit Grenze für die Bildpunktzahl, Drehung aus den EXIF-Angaben, Graustufen, höchstens
  2400 Bildpunkte an der langen Seite. HEIC liest Pillow ohne Zusatzpaket nicht; dann gibt es
  keinen Vorschlag.
- Texterkennung: Tesseract mit Deutsch und Englisch (`tesseract-ocr`, `tesseract-ocr-deu` im
  Backend-Image), Bild über stdin, ohne Dateien und ohne Netz. Fehlt Tesseract, werden nur PDFs
  mit Textebene gelesen.
- Auswertung (`finance/belegerkennung.py`): Endbetrag aus Zeilen wie „Zu zahlen“, „Summe“,
  „Gesamt“ (nie Netto, Steuer, Rückgeld, Zwischensumme), sonst der größte Betrag; Rechnungs- oder
  Belegdatum, sonst das erste Datum (nicht in der Zukunft, höchstens drei Jahre alt); Lieferant
  aus den ersten Zeilen (Rechtsform bevorzugt); Rechnungs-/Bon-Nummer; IBAN nur mit gültiger
  Prüfziffer.
- Ohne Betrag und ohne Datum gibt es keinen Vorschlag.

Das Ergebnis ist immer nur ein Vorschlag. Die Oberfläche sagt das dazu; gebucht, freigegeben
oder eingereicht wird erst nach Prüfung durch einen Menschen.

## Datenschutz

Keine Datei und kein erkannter Text verlässt den Server. Der erkannte Text selbst wird nicht
gespeichert, nur die vorgeschlagenen Felder (bei Auslagen verschlüsselt wie die Angaben einer
E-Rechnung).
