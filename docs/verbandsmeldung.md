# Bestandsmeldung an den Landessportbund

Unter Mitglieder › Entwicklung › Stichtag erstellt HUBIplan die Datei für die jährliche
Bestandserhebung nach der DOSB-Schnittstelle „SV-LSB“ (DOSB-Bestandsdaten, XML-Schnittstelle
Version 1.2). Mehrere Landessportbünde nehmen sie in ihren Portalen an (z. B. LSB NRW neben dem
eigenen LSB-Format); andere verlangen eigene Formate, dafür bleiben PDF, Excel und CSV der
Stichtagsstatistik.

- Inhalt: `Mitglieder` mit `Software/Schluessel` (`HUBIplan`), `Verein` (`Nummer` = Vereinsnummer
  beim LSB, `Bezeichnung`, `Ansprechpartner`) und je Geburtsjahrgang ein `Zahlen` mit `Typ`
  (`A` insgesamt, `B` je Fachverband), `Fachverband` (Code nach DOSB, bei `A` leer),
  `Jahrgang`, `AnzahlM`, `AnzahlW`, `AnzahlD`. UTF-8.
- Gezählt wird wie in der Stichtagsstatistik (`members/census.py`), Umsetzung in
  `members/verbandsmeldung.py`. Wer in zwei Abteilungen mit verschiedenem Fachverband ist, zählt
  in beiden B-Zeilen, in A einmal. Mitglieder in keiner Abteilung zählen beim Fachverband des
  Vereins, wenn einer eingetragen ist.
- Nicht in der Datei: Mitglieder ohne Geburtsdatum oder Geschlecht (die Auswertung nennt sie als
  Hinweis) und Organisationen als Mitglied.
- Schalter `Organization.lsb_report_enabled` (Zusatz des Moduls Mitglieder, Einstellungen › Module, von Haus aus aus); ohne ihn antworten die Schnittstellen mit 404 und die Karte fehlt.
- Angaben: `Organization.lsb_number`, `lsb_contact`, `sport_code` (auch an Untereinheiten),
  Migration organizations 0082.
- Schnittstelle: `GET /api/orgs/<id>/members/statistics/verbandsmeldung/?stichtag=&arten=`
  (JSON, mit `als=xml` die Datei; members.view), `GET/POST …/verbandsmeldung/angaben/`
  (members.edit, Protokoll).
- Die Codes der Fachverbände stehen nicht in HUBIplan, weil die Landessportbünde sie selbst
  nennen; der Verein trägt sie ein.
