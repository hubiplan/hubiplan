# Umsatzsteuer-Voranmeldung an ELSTER

## Stufe 1: Datei für Mein ELSTER (umgesetzt)

Unter Finanzen › Steuern › Umsatzsteuer erstellt HUBIplan für einen Monat oder ein Quartal eine
Datei mit dem Nutzdatenteil `Anmeldungssteuern` (Schema `elsteranmeldung/ustva/v<Jahr>`,
Zeichensatz ISO-8859-15). Mein ELSTER übernimmt sie im Formular „Umsatzsteuer-Voranmeldung“; der
Verein prüft die Werte dort und sendet selbst mit seinem eigenen ELSTER-Zugang.

- HUBIplan sendet nichts, braucht keine Hersteller-ID und speichert kein Zertifikat und keine PIN.
- Dafür braucht die Einheit, bei der das Finanzamt zusammenrechnet (`finance.tax.tax_root`), die
  Steuernummer wie im Bescheid und das Land des Finanzamts (`Organization.vat_tax_number`,
  `vat_state`). `finance/elster.py` rechnet sie ins 13-stellige Bundesschema um.
- Inhalt: Erstellungsdatum, DatenLieferant (Name und Anschrift der Einheit), Jahr, Zeitraum
  (Monat `01`–`12`, Quartal `41`–`44`), Steuernummer, Kz09 (verlangt das Schema, Mein ELSTER
  übernimmt sie nicht; Platzhalter `00000`), Kennzahlen 81, 86, 48 (ganze Euro), 63 oder 66 und
  83 (mit Cent). Kennzahlen mit 0 fallen weg, 83 steht immer. Werte aus `finance/vat.py`.
- Jährlich gibt es keine Voranmeldung, Kleinunternehmer (§ 19 UStG) geben keine ab: dann
  antwortet die Schnittstelle mit 400.
- Schnittstelle: `GET /api/orgs/<id>/finance/vat/elster/?jahr=&art=month|quarter&zeitraum=`
  (Modul Steuern, Recht Finanzen ansehen). Jeder Abruf steht im Protokoll.
- Nicht enthalten: Berichtigte Anmeldung (Kz10), Dauerfristverlängerung, Sondervorauszahlung,
  innergemeinschaftliche Umsätze und § 13b. Wer sie braucht, ergänzt sie in Mein ELSTER.

## Stufe 2: Senden über ERiC (offen)

Direkt senden ginge über die ERiC-Bibliothek der Steuerverwaltung. Dafür muss sich der
Betreiber als Hersteller registrieren; die Hersteller-ID und die Bibliothek gehören nicht ins
Repository, sondern auf den Server des Betreibers. Gesendet würde mit dem Zertifikat des Vereins,
die PIN nur beim Senden eingegeben und nie gespeichert.
