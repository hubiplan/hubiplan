---
key: page.finance_invoice_settings
titel: Finanzen › Einrichtung › Rechnung & Zahlung
modul: billing
rechte: [billing.edit]
routen: [/finanzen/einrichtung/rechnung]
siehe: [guide.invoice_single, guide.invoice_cancel]
stichworte:
  [
    Rechnung,
    Zahlungsziel,
    Gläubiger-ID,
    E-Rechnung,
    Online-Bezahlung,
    Mollie,
    Stripe,
    PayPal,
    Kreditkarte,
    Online-Spende,
    Spendenseite,
  ]
---

Hier stehen die Angaben, die auf jeder Rechnung erscheinen: Zahlungsziel, Bankverbindung, Gläubiger-ID für Lastschriften und Nummernkreis.

Unter **E-Rechnung für Behörden** schaltest du ein, dass Rechnungen an Mitglieder mit Leitweg-ID (z. B. eine Stadt oder ein Kreis als Mitglied) als XRechnung entstehen. Die Leitweg-ID trägst du in der Rechnungsanschrift des Mitglieds ein. Beim Festschreiben prüft HUBIplan die XRechnung; fehlt etwas, etwa Anschrift des Vereins, Ansprechpartner, Telefon oder Konto mit IBAN, bleibt die Rechnung ein Entwurf und die Meldung nennt, was fehlt. Mitgliedsbeiträge erscheinen darin als nicht steuerbar. Die Rechnungsmail trägt die XRechnung als Anhang.

## Online-Bezahlung

Unter **Online-Bezahlung** wählt ihr einen Anbieter (Mollie, Stripe oder PayPal) und tragt die Zugangsdaten eures eigenen Kontos dort ein: bei Mollie den API-Schlüssel, bei Stripe den geheimen Schlüssel, bei PayPal Client-ID und Secret einer eigenen App. Das Geld geht vom Anbieter direkt an euch. HUBIplan speichert die Zugangsdaten verschlüsselt und zeigt sie nie wieder an; zum Ändern tragt ihr sie neu ein.

Dazu wählt ihr das **Konto in der Kasse**, auf dem die Zahlungen eingehen, am besten ein eigenes Konto für den Anbieter ohne IBAN. **Zugangsdaten hinterlegen und prüfen** fragt beim Anbieter nach und sagt, ob es ein Test- oder ein Echtkonto ist. Erst danach lässt sich **Online-Bezahlung im Mitgliederbereich anbieten** einschalten.

Mitglieder sehen dann bei offenen Rechnungen den Knopf **Jetzt online bezahlen**. Ist die Zahlung beim Anbieter angekommen, setzt HUBIplan die Rechnung auf bezahlt und bucht den Betrag auf das gewählte Konto. Nennt der Anbieter die Gebühr gleich mit (Stripe, PayPal), wird sie mit der gewählten Kategorie als eigene Ausgabe gebucht. Die Auszahlung vom Anbieter auf euer Bankkonto bucht ihr als Umbuchung.

Unter **Online-Zahlungen** stehen die letzten Vorgänge mit ihrem Stand. **Offene jetzt abgleichen** fragt sofort beim Anbieter nach; sonst geschieht das alle 15 Minuten. Kommt eine Zahlung für eine schon bezahlte Rechnung an, steht ein Hinweis dabei; den Betrag erstattet ihr dann beim Anbieter.

## Spenden über die Webseite

Unter **Spenden über die Webseite** wählt ihr eine **Kategorie für Spenden** (eine Einnahme-Kategorie) und schaltet **Spenden über die Webseite annehmen** ein. HUBIplan stellt dann eine eigene Spendenseite bereit; ihre Adresse steht darunter. Der Baustein **Spendenaufruf** auf eurer Webseite zeigt von selbst den Knopf „Online spenden“, der dorthin führt.

Auf der Spendenseite wählen Spender einen Betrag (1 € bis 10.000 €), nennen ihren Namen und bezahlen beim Anbieter. Ist die Spende angekommen, bucht HUBIplan sie als Einnahme mit der gewählten Kategorie auf das Konto des Anbieters. Ist das Modul **Zuwendungsbestätigungen** eingeschaltet, steht die Spende auch dort; habt ihr einen Freistellungsbescheid eingetragen, können Spender eine Zuwendungsbestätigung anfordern und müssen dann ihre Anschrift angeben. Die Bestätigung stellt ihr wie gewohnt unter Zuwendungen aus. In der Liste **Online-Zahlungen** stehen Spenden mit „Spende“ statt Rechnungsnummer.

Buchungen mit Belegen nur stornieren. Importierte Kontoauszüge bleiben erhalten; unbenötigte Umsätze ignorieren. Gebuchte Kategorien für neue Zuordnungen archivieren und eine neue Kategorie anlegen. Mahnungen behalten ihre archivierte Fassung.
