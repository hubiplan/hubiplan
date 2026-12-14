---
key: page.circulars
titel: Rundschreiben
modul: circulars
routen: [/rundschreiben, /rundschreiben/brief, /rundschreiben/empfangen]
stichworte:
  [
    Rundmail,
    Brief,
    Briefversand,
    LetterXpress,
    Newsletter,
    Verteiler,
    Einladung,
    Lesebestätigung,
    gelesen,
  ]
---

Rundschreiben gehen per E-Mail, als Brief oder in die App an Mitglieder, Vorstände oder die Inhaber bestimmter Rollen. Du wählst die Art: Offizielle Mitteilungen wie Einladungen bekommt jeder, von „Information“ können sich Mitglieder abmelden. Versandte Rundschreiben bleiben nachlesbar.

## Organisationen und Haushalte

Bei Organisationen als Mitglied geht das Rundschreiben an jeden Ansprechpartner mit „erhält Rundschreiben“. Ohne solche Adresse geht es an die E-Mail-Adresse der Organisation oder als Brief mit „z. Hd.“ des Hauptansprechpartners. Der Platzhalter {Organisation} setzt den Namen der Organisation ein, die Anrede richtet sich an den Ansprechpartner.

Gehören Mitglieder zu einem **Haushalt** mit gleicher Anschrift, geht an sie ein gemeinsamer Brief, und Mails an dieselbe Adresse werden eine Mail. Die Vorschau zeigt die übrigen mit „im gemeinsamen Schreiben an den Haushalt“. Unter **Empfänger** schaltest du das mit **Briefe je Haushalt zusammenfassen** ab. Der Platzhalter {Haushalt} setzt den Namen des Haushalts ein. Haushalte legst du unter [Mitglieder › Haushalte und Firmen](/mitglieder/haushalte) an.

## Brief

Für einen einzelnen Brief erzeugst du unter Rundschreiben › Brief eine Word-Vorlage mit dem Briefbogen des Vereins und deinem Absender. Den Briefbogen gestaltet der Vorstand unter Einstellungen › Briefbogen, deine Unterschrift hinterlegst du unter Mein Konto.

## Briefe drucken lassen

Briefe an Mitglieder ohne E-Mail druckst du als PDF selbst oder lässt sie von LetterXpress drucken und verschicken. Dafür legst du dort ein Kundenkonto an und trägst unter Rundschreiben › Brief bei **Briefversand** Benutzername und API-Schlüssel ein. Der Schlüssel wird verschlüsselt gespeichert und nie wieder angezeigt. Am versendeten Rundschreiben steht dann neben dem PDF ein Knopf zum Verschicken; vorher nennt HUBIplan die Zahl der Briefe und den Preis laut Anbieter.

Solange **Echtbetrieb** aus ist, landen die Briefe nur im Warenkorb des Anbieters und werden nicht gedruckt. Gezahlt wird direkt bei LetterXpress. Jeder Brief wird nur einmal eingereicht; ein zweiter Klick schickt nur die fehlenden.

## Mailverteiler

Über einen Mailverteiler wird eine Mail an eine Vereinsadresse zum Rundschreiben. Bei einem offenen Verteiler darf jeder schreiben. Damit Fremde nicht ungeprüft viele Mitglieder erreichen, gehen ihre Mails nur bis zu einer einstellbaren Empfängerzahl (Standard 50) und nur bis zu einer Zahl am Tag direkt hinaus. Alles darüber bleibt als Entwurf liegen. Wer an den Verteiler schreiben darf, bekommt einen Hinweis und gibt die Mail frei oder löscht sie.

## Termine aus dem Mailprogramm

Lädt jemand mit Terminrecht einen Verteiler im Mailprogramm zu einem Termin ein, etwa `vorstand@…` in Outlook, Thunderbird, im Nextcloud-Kalender oder am Handy, legt HUBIplan daraus einen Termin an. Wie beim Rundschreiben kommt zuerst ein Bestätigungslink; erst **Übernehmen und informieren** legt den Termin an und schickt den Empfängern des Verteilers eine Einladung mit Wann, Wo und Videolink. Im Kalender des Absenders steht der Verteiler danach auf „angenommen“.

Der Termin ist bei Verteilern an Rolleninhaber „nur Vorstand“, sonst für Mitglieder sichtbar, nie öffentlich. Zu- und Absagen gibt es nur bei Mitgliederterminen. Ein Videolink aus der Einladung (Talk, Teams, Zoom, Jitsi) wird übernommen; steht keiner drin und ist **Videoraum anlegen, wenn die Einladung keinen Videolink hat** eingeschaltet, legt HUBIplan einen neuen Raum in Nextcloud Talk an. Änderungen und Absagen aus dem Mailprogramm kommen ebenso an. Mitgliederversammlungen mit Einberufung legst du weiter in HUBIplan an.

## Listen

Namenslisten verwenden eine feste alphabetische Reihenfolge: Umlaute stehen bei ihrem Grundbuchstaben. Gleiche Namen bleiben auch beim Blättern in derselben Reihenfolge.

Bearbeiten zwei Personen denselben Entwurf oder Verteiler, gilt die zuerst gespeicherte Änderung. Die zweite Person sieht „Das Rundschreiben wurde inzwischen geändert. Bitte neu laden.“ und lädt die Seite neu. Auch versendet wird nur der Stand, den du gerade siehst.

## Gelesen

Öffnet ein Mitglied das Rundschreiben im Mitgliederbereich oder in der App, zählt HUBIplan das
als gelesen. Das **Versandprotokoll** zeigt, wie viele es so gelesen haben, und bei jeder Person
„gelesen am“ mit Datum und Uhrzeit. Ob jemand eine E-Mail oder einen Brief gelesen hat, erfährt
HUBIplan nicht; E-Mails enthalten dafür bewusst keine unsichtbaren Zählbilder.

## Rundschreiben zu einem Termin

Ein Rundschreiben zu einem Termin legst du im geöffneten Termin mit **Rundschreiben dazu schreiben** in der Knopfleiste an; danach steht es dort unter **Zu diesem Termin**. Es geht an die Eingeladenen des Termins, auf Wunsch nur an die mit einer bestimmten Rückmeldung. Bei einem Termin mit Anmeldung geht ein Infoschreiben an die Angemeldeten, auch an Gäste (siehe Termine).

## Empfangen

Gehört der Verein zu einem Dachverband, zeigt der Reiter **Empfangen** dessen Rundschreiben an die Vorstände. Ohne Dachverband gibt es diesen Reiter nicht.

Empfangene Schreiben und ihre Anhänge findest du auch im Mitgliederbereich unter **Rundschreiben**. Die Android-App nennt diesen gemeinsamen Eingang „Mitteilungen“. Die Einstellung für Informations-E-Mails bestätigt Änderungen und behält beim Speichern den Tastaturfokus. Weitere Änderungen sind währenddessen gesperrt; offizielle Mitteilungen bleiben davon unberührt.
