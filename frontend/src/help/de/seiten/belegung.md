---
key: page.bookings
titel: Belegung und Buchungskalender
rechte: [bookings.view, bookings.edit, infrastructure.view, material.view]
routen: [/belegung]
stichworte: [Buchung, Buchungskalender, Reservierung, Anfrage, Freigabe, Rüstzeit, Serie, Saal]
---

Unter {bereich:belegung} › **Belegung** siehst du, wann Infrastruktur und Material mit Buchungskalender belegt
sind. Je Objekt gibt es eine Zeile. Oben schaltest du zwischen **Woche**, **Monat** und **Jahr**
um und blätterst mit den Knöpfen daneben. Die Monatsansicht zeigt alle Tage des Monats
nebeneinander (der volle Text steht im Hinweis beim Darüberfahren), die Jahresansicht je Monat die
Zahl der belegten Tage; ein Klick darauf öffnet den Monat.

Buchungskalender einschalten: Auf der Detailseite einer Infrastruktur oder eines Materials
schaltet die Verwaltung unter **Buchungskalender** das Buchen ein. Dort legst du auch fest, ob
Buchungen eine Freigabe brauchen, wie lange vorher und nachher eine Rüstzeit frei
bleiben soll und wie weit im Voraus gebucht werden darf.

## Im Einzelnen

Buchen: Wähle **Buchen**, dann Objekt, Zweck und Zeit. Eine Buchung kann sich wöchentlich,
monatlich oder jährlich wiederholen. Statt einer Zeit kannst du einen Termin oder
Wettbewerb wählen; die Buchung folgt ihm dann, wenn er verschoben oder abgesagt wird.
Wer ein ganzes Gebäude bucht, belegt auch alle seine Bereiche.

## Für Mitglieder und Gäste

Für ein Mitglied buchen: Unter **Für ein Mitglied (optional)** suchst du ein Mitglied heraus
(braucht das Recht, Mitglieder zu sehen). Kontaktdaten trägst du dann nicht noch einmal ein, sie
stehen in der Akte. Die Buchung erscheint mit dem Namen in der Belegung, in der Mitgliedsakte unter
**Belegungen** und im Mitgliederbereich des Mitglieds. Für Gäste ohne Mitgliedschaft gibt es
weiter **Externe Buchung (optional)** mit Name, E-Mail und Telefon.

Miete abrechnen: Im Buchungskalender eines Objekts trägst du einen Mietpreis ein, je Buchung, je
angefangenen Tag oder je Stunde. An einer bestätigten, einmaligen Buchung für ein Mitglied legt
**Rechnung anlegen** einen Rechnungsentwurf an das Mitglied an, mit dem Mietpreis als Vorschlag.
Das gilt auch, wenn der Beitrag des Mitglieds sonst über die Sammelrechnung einer Untereinheit
läuft. Den Entwurf schreibst du unter Finanzen › Rechnungen fest und verschickst ihn wie jede
Rechnung; die Buchung zeigt dann die Rechnungsnummer. Dafür brauchst du das Recht, Rechnungen zu
bearbeiten.

Stornierst du eine Buchung mit Rechnung, bleibt die Rechnung bestehen; HUBIplan weist
vorher und an der Buchung darauf hin. Einen Entwurf löschst du unter Finanzen › Rechnungen, eine
gestellte Rechnung stornierst du dort.

## Überschneidungen und Freigabe

Überschneidungen: Ist das Objekt einschließlich Rüstzeit schon belegt, lehnt HUBIplan die
Buchung ab und nennt die belegte Zeit. Verschiebt sich später ein verknüpfter Termin auf eine
belegte Zeit, wird die Buchung mit **prüfen** markiert.

Anfragen und Freigabe: Braucht ein Objekt eine Freigabe, ist deine Buchung zunächst eine
Anfrage und blockiert noch nichts. Personen mit dem Recht „Buchungen für andere eintragen und freigeben“ oder mit
Bearbeitungsrecht auf das Objekt sehen **Offene Anfragen** und geben frei oder lehnen ab. Deine
eigene Anfrage oder Buchung kannst du selbst stornieren.

Sichtbarkeit: Bei **Nur die Verwaltung sieht den Zweck** sehen andere Mitglieder nur
„Belegt“. Einzelne Termine einer Serie sagst du mit **Nur diesen Termin absagen** ab.

Ausleihe von Material: Bei einmaligen Buchungen von Material bestätigt die Verwaltung in der
Buchung **Ausgabe bestätigen** und später **Rückgabe bestätigen**. Nur wenn du dabei
**Zustand des Materials bei der Rückgabe übernehmen** ankreuzt, ändert HUBIplan Zustand und
Hinweis des Materials; die Änderung steht dann im Verlauf des Materials.

Aus dem Bedarf buchen: Ist ein Material mit Buchungskalender einem Termin zugeordnet, steht
auf seiner Detailseite **Verbindlich buchen**. Das öffnet die Buchung mit diesem Termin; bei
„Nur dieser Termin“ wird genau dieses Vorkommen gebucht.

Auf der Webseite: Unter **Buchungskalender** wählst du je Objekt, ob die Webseite im Bereich „Belegung“ nichts, nur belegte Zeiten oder bei öffentlichen Buchungen auch den Zweck zeigt. Den Bereich schaltest du unter Webseite › Menü und Seiten ein.

## Buchen im Mitgliederbereich

Anfragen aus dem Mitgliederbereich: Mit **Mitglieder dürfen im Mitgliederbereich anfragen**
erscheint ein Objekt in Mein Bereich auf der Kachel Belegung. Solche Anfragen brauchen eine Freigabe.

Sofort buchen: Mit **Mitglieder buchen freie Zeiten sofort, ohne Freigabe** belegen Mitglieder
eine freie Zeit gleich selbst, etwa einen Tennisplatz, eine Bahn oder den Schießstand. Ist die
Zeit schon belegt, lehnt HUBIplan die Buchung ab. Damit niemand ein Objekt für sich reserviert,
legst du fest, wie viele Stunden eine Buchung höchstens dauert (0 = ohne Grenze) und wie viele
kommende Buchungen ein Mitglied je Objekt höchstens hat. Wie weit im Voraus gebucht werden
kann, steht unter **Buchbar bis (Tage im Voraus)**.
Wer eine Anfrage oder Buchung gestellt hat, bekommt eine E-Mail, wenn jemand anderes sie
bestätigt, ablehnt oder storniert.
