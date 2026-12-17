# Begriffe in Oberfläche, App und Hilfe

Ein Begriff, eine Bezeichnung: Web-Oberfläche, Android-App und Hilfe verwenden dieselben Wörter
für dieselbe Sache. Die englischen Entsprechungen stehen in [glossar-en.md](glossar-en.md).

## Regeln

- **Menüpunkt = Überschrift.** Ein Unterpunkt im Menü heißt genauso wie die
  Überschrift der Seite. Die Überschrift nennt die Unterseite, darüber steht der Pfad aus dem
  Menü (`PageHeader` in `frontend/src/components/PageHeader.tsx`); der Browser-Tab heißt
  „Unterseite · Bereich“. Steht ein Menüpunkt nicht selbst im Menü, sondern nur seine
  Unterpunkte (Mitglieder, Finanzen), nennt der Unterpunkt mit demselben Pfad die Seite
  („Mitgliederliste“). Ausnahme „Übersicht“: Sie ist die Seite des Bereichs und trägt dessen Namen.
  Reiter im Inhalt sind Unterseiten: Die Überschrift nennt den Reiter, der Menüpunkt steht
  darüber im Pfad. `frontend/src/test/UiUxAudit1217.test.ts` und `SeitenkopfRundgang.test.tsx`
  prüfen das.
- **Menüpfade in Texten** schreiben wir als „Bereich › Punkt“ mit den Wörtern aus dem Menü.
  `frontend/src/test/Hilfe.test.tsx` prüft das für die Hilfe.
- **Eigene Bezeichnungen des Vereins** (z. B. Korps, Zug, Sparte) ersetzen „Untereinheit“ überall.
  Hat ein Verein mehrere Ebenen, nennt jede Ebene ihre eigene Bezeichnung; gezählt wird je Ebene
  („7 Korps · 15 Züge“).
- **Modul-Einstellungen** heißen in jedem Bereich „Einrichtung“ und stehen als letzter Unterpunkt.
  „Einstellungen“ ist nur der Bereich für die ganze Einheit.
- Links werden nie unterstrichen; sie sind an Farbe und Schriftstärke erkennbar.
- **Anrede:** Web-Oberfläche, Apps und Hilfe duzen („Du meldest dich an …“), wie im Verein
  üblich. Die Produktseite siezt („So fangen Sie an“), weil sie sich an Vorstände richtet, die
  HUBIplan noch nicht kennen. Die Vereinswebseite spricht Besucher so an, wie der Verein es in
  seinen Texten wählt. Gruß auf der Startseite in Verwaltung und Mitgliederbereich gleich:
  „Guten Morgen, Malte“ (UI-/UX-Audit 17.12.2026, X-02).
- **Kurzdatum:** Wochentag ohne Punkt, dann Tag und Monat: „So 27.12.“, mit Uhrzeit
  „So 27.12. 09:58“ (`shortDay` in `frontend/src/components/calendar/time.ts`; englisch
  „Sun 27/12“). Ganze Daten bleiben „27.12.2026“.
- **Ruhende Rechte:** Fehlt die Zwei-Faktor-Anmeldung, „ruht“ ein Recht (nicht „fehlt“): Der
  Menüpunkt bleibt mit dem Kennzeichen „ruht“, die Seite nennt den Grund und führt zur Einrichtung.

## Verbindliche Begriffe

| Sache | Begriff (Web, App, Hilfe) | Englisch | Nicht verwenden |
|---|---|---|---|
| Nachrichten des Vereins an Mitglieder | **Mitteilungen** (Mitgliedersicht) | Messages | „Schreiben“ |
| Verfassen und Versenden im Vorstand | **Rundschreiben** (Verwaltung) | Circulars | – |
| Eigenes Benutzerkonto | **Mein Konto** | My account | „Konto“ allein |
| Bereich des Mitglieds (auch in der Einheitenwahl) | **Mein Bereich** | My area | „Meine Daten“ als Bereichsname |
| Gespeicherte eigene Angaben | **Meine Daten** (Unterpunkt) | My data | „Profil“ für Vereinsdaten |
| Anmeldedaten und Name der Person | **Profil** (Mein Konto) | Profile | – |
| Mitgliedsausweis | **Ausweis**, Aktion „Ausweis zeigen“ | Card, “Show ID card” | „Mitgliedskarte“ |
| App koppeln | **Mein Konto › App & andere Instanzen** | My account › App & other instances | „App auf dem Telefon“ als Pfad |
| Anmeldung, 2FA, Passwort | **Mein Konto › Anmeldung & Sicherheit** | My account › Sign-in & security | – |
| Einrichtung eines Moduls | **Einrichtung** | Setup | „Einstellungen“ im Modul |
| Kasse und Buchungen | **Finanzen › Kassenbuch** | Finances › Cash book | „Kasse“ als Bereichsname |
| Rechnungen an Mitglieder | **Finanzen › Rechnungen** | Finances › Invoices | „Beiträge“ als Menüpunkt |
| Wechsel zwischen Untereinheiten | **Wechselanfragen** | Transfer requests | „Anfragen“ allein in Überschriften |
| Von Mitgliedern gemeldete Änderungen ihrer Daten | **Datenänderungen** | Data changes | „Änderungsmeldung“ („Meldungen“ sind Wettbewerbsmeldungen) |
| Material, Infrastruktur und Belegung zusammen (Seitenleiste) | **Material & Räume** mit **Material**, **Räume und Anlagen**, **Belegung** | Equipment & rooms with Equipment, Rooms and facilities, Bookings | drei eigene Hauptpunkte |
| Wettbewerbstitel und ihre Träger (Wettbewerbe) | **Titel und Sieger** | Titles and winners | „Titel und Würden“ als Menüpunkt |
| König, Prinz und andere Würden (Mitglieder) | **Würdenträger** | Title holders | Würden an zwei Stellen pflegen |
| Wechselanfragen und Datenänderungen zusammen | **Mitglieder › Änderungen und Wechsel** | Members › Changes and transfers | „Anfragen“ als Menüpunkt |
| Blättern in Listen | **Vorherige Seite / Nächste Seite** | Previous page / Next page | „Zurück / Weiter“ |
| Aufgabe für Mitglieder | **Aufgabe** | Task | „To-do“ |
| Online-Antrag auf Mitgliedschaft (Web und App-Verwaltung) | **Mitgliedsantrag**, **Mitgliedsanträge**; in der App steht die Handlung als Untertitel („prüfen, zustimmen, aufnehmen“) | Membership application(s) | „Beitrittsantrag“ |
| Bereiche der App-Verwaltung, die es auch im Browser gibt | Name des Menüpunkts: **Belegung**, **Versammlungen**, **Fristenkalender**; die Handlung steht als Untertitel | Bookings, Meetings, Deadline calendar | „Belegung freigeben“, „Versammlung leiten“, „Fristen“ als Bereichsname |
| Aufgaben anlegen und verteilen (App-Bereich Verwaltung) | **Aufgaben verteilen** | Assign tasks | „Aufgaben“ allein (so heißt der Reiter mit den eigenen) |
| Funktion in einer Einheit (Kassierer, Zugführer), mit oder ohne Rechte | **Rolle** | Role | „Funktion“ in der Oberfläche |
| Was eine Rolle darf; Seite in den Einstellungen | **Rechte**, **Einstellungen › Rollen und Rechte** | Permissions, Settings › Roles and permissions | „Rechte für Zugänge“, „Rollen & Benutzer“ |
| Person hat eine Rolle von … bis … | **Amtszeit**; Handlungen **besetzen** und **beenden** | Term of office; assign, end | „Zuordnung“, „zuordnen“, „vergeben“ |
| Anmeldung einer Person (E-Mail, Passwort, Zwei-Faktor) | **Konto** | Account | „Benutzer“, „Benutzerkonto“ |
| Konto darf in den Mitgliederbereich | **Mitgliederbereich freigeschaltet**; **freischalten**, **sperren** | Member area enabled; enable, block | „Zugang“ allein |
| Rolle mit allen Rechten in einer Untereinheit | **Leitung**, Handlung **Leitung besetzen** | Head, Assign head | „Verwalter“ |
| Was auf eine Entscheidung oder Handlung wartet (Startseite, App) | **Zu erledigen** | To do | „Offene Punkte“, „Offene Aufgaben“ dafür |
| Die Teile des Menüs der Web-Oberfläche (vorgegeben: Start, Mitglieder, Untereinheiten, Planung, Kommunikation, Webseite, Vereinsleben, Finanzen, Einstellungen; anpassbar unter Einstellungen › Menü, dort auch **Hauptmenüpunkt** genannt) | **Bereich**; die Leiste links heißt **Bereichsleiste**, das Menü daneben **Bereichsmenü**, die Seite mit allen Seiten eines Bereichs **Bereichsübersicht** | Area, area bar, area menu, area overview | „Seitenleiste“, „Gruppe“ dafür |
| Wechsel zwischen dem, was man als Mitglied sieht, und der Mitarbeit im Verein | **Sicht**: **Mein Verein** und **Verwaltung** | View mode: My club, Administration | „Modus“, „Ansicht“ dafür |
| Unterseiten einer Seite oben im Inhalt | **Reiter** | Tabs | „Tabs“, „Register“ |
| Engere Darstellung für große Bildschirme | **Dichte**: **Bequem**, **Kompakt** | Density: Comfortable, Compact | „Zoom“ |
| Rechnungen im App-Bereich Verwaltung | **Rechnungen** | Invoices | „Beiträge“ |
| Buchungen im App-Bereich Verwaltung | **Kassenbuch** | Cash book | „Kasse“ |
| Geburtstage und Jubiläen der nächsten Wochen | **Jubiläen und Geburtstage** | Anniversaries and birthdays | „Anlässe“ |
| Verein, Verband oder Gruppe, in der man gerade arbeitet (Auswahl oben) | **Einheit**, Handlung **Einheit wechseln**; wo es geht, der Name der Einheit | Unit, Switch unit | „Organisation“ (nur für Organisationsmitglieder und Einstellungen › Organisation), „Arbeitsbereich“, „Instanz“ (nur Technik) |
| Untereinheit mit eigener Kasse und eigenen Rollen | **Eigener Arbeitsbereich** | Own workspace | „Arbeitsbereich“ für die gewählte Einheit |
| Kopplung mehrerer HUBIplan-Instanzen | **Verbund** | Network | “Federation” |
| Verband über dem Verein | **Dachverband** | Umbrella association | “Federation” |
| Bank- und Barkonten der Kasse | **Bankkonten und Kassen** | Bank accounts and cash | „Konten“ allein (das sind die Anmeldekonten) |
| Verzeichnis der Anlagegüter mit Abschreibung | **Anlagegüter** | Fixed assets | „Anlagen“ allein (so heißen Räume und Anlagen) |
| Zahlen über die Jahre (Mitglieder, Finanzen) | **Entwicklung** | Trends | “Development” |
| Rückmeldung zu einem Termin | Knöpfe **Zusagen** und **Absagen**; Zustand **Zugesagt** und **Nicht dabei** | Accept, Decline; Attending, Not attending | “Accepted”/“Declined” als Knopf, „Abgelehnt“ |
| Termin findet nicht statt | **Abgesagt** (nur für den Termin) | Cancelled | „Abgesagt“ für die eigene Absage |
| App von der Einheit trennen | **Auf diesem Gerät abmelden** | Sign out on this device | „Verbindung trennen“, „Konto vom Gerät abmelden“ |
| Daten neu holen | **Aktualisieren**; Zeitpunkt als „Stand: …“ | Refresh; As of … | in der App „Jetzt abgleichen“, „Erneut laden“ als Dauerknopf |
| Handy oder Tablet mit der App | **Gerät** | Device | „Telefon“ |
| Baustein einer Seite im Baukasten der Webseite | **Abschnitt** | Section | „Baustein“, „Block“ |

## Symbole in der App

Die Android-App zeigt für dieselbe Sache immer dasselbe Symbol (Material-Symbole; was das
Kernpaket nicht hat, steht in `hubiplan-android` unter `ui/Symbole.kt`).

| Sache | Symbol | Nicht verwenden |
|---|---|---|
| Termine | Kalender | – |
| Aufgaben (eigene und „Aufgaben verteilen“) | Haken im Kreis | – |
| Mitteilungen | Briefumschlag | – |
| Ausweis | Ausweiskarte | – |
| Verwaltung | Schild | Schraubenschlüssel |
| Zu erledigen | Eingangsfach | Glocke (sieht nach Benachrichtigungen aus) |
| Kassenbuch | Buch | Einkaufswagen |
| Rechnungen | Beleg | Liste |
| Mitglieder | Person | – |
| Jubiläen und Geburtstage | Stern | – |
| Wettbewerbe | Ortsmarke | – |
| Offline | durchgestrichene Wolke | Fehlerrot |

## Pflege

- Neue Begriffe hier eintragen, bevor sie in Web, App und Hilfe auftauchen.
- Die Liste bindet alle fünf Teile: Verwaltung, Vereinswebseite, Produktwebseite, Android und iOS.
- Tests melden Wörter aus „Nicht verwenden“ in neuen Texten: `frontend/src/test/Begriffe.test.ts`
  (Verwaltung) und `BegriffeTest` in `hubiplan-android`. Die Zahl je Wort ist der Bestand und
  darf nur sinken.
- Die App folgt dieser Liste (`hubiplan-android`, `app/src/main/assets/texte/`).
