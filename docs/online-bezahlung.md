# Online-Bezahlung

App `onlinepay` (gehört zum Modul Beiträge und Rechnungen). Mitglieder bezahlen offene Rechnungen
im Mitgliederbereich bei einem Anbieter, den der ausstellende Verein selbst wählt. Das Geld geht
vom Anbieter direkt an den Verein; HUBIplan nimmt nie Geld an und braucht daher keine Erlaubnis
als Zahlungsdienst.

## Anbieter

| Anbieter | Zugangsdaten | Bezahlseite | Gebühr bekannt |
| --- | --- | --- | --- |
| Mollie | API-Schlüssel (`live_…`/`test_…`) | Payments API, `_links.checkout` | nein (erst mit der Abrechnung) |
| Stripe | geheimer Schlüssel (`sk_…`/`rk_…`) | Checkout Session | ja (`balance_transaction.fee`) |
| PayPal | Client-ID, Secret, Umgebung | Orders v2, `payer-action` | ja (`paypal_fee`) |

Ein Baustein ist eine Unterklasse von `onlinepay.providers.Gateway` mit `fields`, `check`,
`create` und `state`; dazu ein Eintrag in `PROVIDERS` und `models.Provider`. Verbindungen gehen nur
an die festen Hosts in `providers.HOSTS`; Fehlermeldungen enthalten nie Zugangsdaten.

## Einrichtung

`GET/PUT /api/orgs/<id>/billing/online-payment/` (Recht `billing.edit`, frischer zweiter Faktor
zum Ändern). Zugangsdaten liegen verschlüsselt in `ProviderConfig.credentials` (JSON) und werden
nie ausgegeben, nur `stored` je Feld; nicht geheime Felder (Client-ID, Umgebung) stehen in
`values`. Neue Zugangsdaten werden sofort beim Anbieter geprüft (`run_check`); einschalten geht nur
mit erfolgreicher Prüfung und gewähltem Konto der Kasse. `…/check/` prüft erneut, `…/payments/`
listet die letzten Vorgänge (POST gleicht offene ab).

## Bezahlen

- `GET /api/portal/<Zugang>/invoices/<Rechnung>/pay/`: ob und bei wem bezahlt werden kann
  (Rechnung offen, Rest offen, nicht in einem offenen Lastschriftlauf, Anbieter des Ausstellers
  eingeschaltet).
- `POST …/pay/`: legt einen Vorgang über den offenen Rest an und gibt die Adresse der Bezahlseite
  zurück (höchstens 10 je Konto und Stunde). Vorher werden offene Vorgänge der Rechnung
  abgeglichen.
- Rückkehr nach `/mein-bereich/rechnungen?bezahlt=<Rechnung>&zugang=<Zugang>`; die Oberfläche
  ruft `POST …/pay/check/`.

## Abgleich und Buchung

Den Stand fragt HUBIplan immer selbst beim Anbieter ab (`services.sync`); Rückmeldungen werden
nicht ausgewertet. Anstöße kommen von der Rückkehr, vom Webhook
`POST /api/public/pay/hook/<Kennung>/` (Kennung je Einheit, gleicht höchstens 20 offene Vorgänge
ab) und von der Aufgabe `online-zahlungen` (alle 15 Minuten; nach 7 Tagen offen: abgelaufen).
PayPal-Bestellungen im Stand `APPROVED` werden dabei eingezogen (capture).

Bezahlt: `billing.services.add_payment` mit Zahlungsweg `online` auf dem gewählten Konto, Betrag
höchstens der offene Rest. Mehr erhalten oder Rechnung schon bezahlt: Hinweis am Vorgang (Kasse
erstattet beim Anbieter). Nennt der Anbieter die Gebühr und ist eine Kategorie gewählt, entsteht
eine eigene Ausgabe auf demselben Konto. Die Auszahlung des Anbieters ans Bankkonto ist eine
Umbuchung.

## Datenschutz und Übernahme

Vorgänge enthalten keine Personendaten außer dem Verweis auf die Rechnung. Zeilenschutz je Einheit;
ein Trigger prüft, dass die Rechnung zur selben Einheit gehört. Bei der Übernahme in eine andere
Instanz kommen Anbieter und Vorgänge nicht mit (Zugangsdaten neu einrichten; Zahlungen stehen an
der Rechnung).

## Apps

Android und iOS zeigen bei offenen Rechnungen denselben Knopf und öffnen die Bezahlseite im
Browser des Telefons; nach der Rückkehr in die App wird die Liste neu geladen.
