---
key: page.teams
titel: Mannschaften
modul: teams
rechte: [teams.view, teams.edit]
routen: [/mannschaften]
stichworte:
  [
    Mannschaft,
    Kader,
    Saison,
    Trainer,
    Spieler,
    Spiel,
    Zusage,
    Aufstellung,
    Spielplan,
    Verband,
    Heimspiel,
    Halle,
    Verfügbarkeit,
    Abfrage,
    Turnier,
  ]
---

Unter **Mannschaften** führst du die Mannschaften des Vereins je Saison, etwa „1. Herren“ oder
„D-Jugend“. Zu jeder Mannschaft gehören ein Kader mit Spielern, Trainern, Co-Trainern und
Betreuern sowie die Trainingszeiten.

## Mannschaft anlegen

Mit **Neue Mannschaft** gibst du Bezeichnung, Sportart, Liga oder Spielklasse, Altersklasse und
die Saison an. Für Jugendmannschaften trägst du die Jahrgänge ein, zum Beispiel 2014 bis 2015.
Ist das Modul „Übungsbetrieb“ an, wählst du die Trainingsgruppen, in denen die
Mannschaft trainiert. Anwesenheit und Übungsleiterstunden laufen dort weiter.

## Kader

Ein Klick auf den Namen der Mannschaft öffnet sie. Unter **Kader** suchst du ein Mitglied nach
Name oder Mitgliedsnummer, wählst die Rolle und klickst auf **In den Kader**. Mit **Bearbeiten**
änderst du Rolle, Rückennummer und Position, mit **Austragen** nimmst du jemanden aus dem Kader.
Ein Mitglied kann in mehreren Mannschaften stehen.

Trainer, Co-Trainer und Betreuer pflegen den Kader ihrer Mannschaft auch selbst unter „Mein
Bereich › Mannschaften“, ohne dafür ein Recht in der Verwaltung zu brauchen. Spieler sehen dort
ihre Mannschaft, die Trainingszeiten und die Namen im Kader.

Mit dem Modul Mitarbeitende zeigt die Suche auch Beschäftigte ohne Mitgliedschaft. Sie können
Trainer, Co-Trainer oder Betreuer sein, aber nicht Spieler, und finden die Mannschaft unter Meine
Leitung.

## Spiele

Unter **Spiele** stehen die kommenden und die gespielten Spiele der Mannschaft. Mit
**Neues Spiel** trägst du Gegner, Anpfiff, Heim oder auswärts, Spielort und Treffpunkt ein. Mit
**Spiele aus Tabelle** übernimmst du einen Spielplan als Tabelle (CSV) mit den Spalten Datum,
Uhrzeit, Gegner, Heim/Auswärts, Ort, Anschrift, Art und Spielnummer; nötig sind Datum und Gegner.

Jedes Spiel steht als Termin im Kalender. Den Termin sehen nur der Kader, die
Erziehungsberechtigten der Kinder im Kader und wer Mannschaften sehen darf; mit „Spiele für alle
Mitglieder sichtbar“ an der Mannschaft sehen ihn alle Mitglieder. Ändern lässt sich der Termin
nur am Spiel, nicht im Kalender. Ein verlegtes oder abgesagtes Spiel meldet HUBIplan dem Kader.

## Halle oder Platz für Heimspiele

Mit dem Modul Belegung wählst du unter **Bearbeiten** eine „Heimspielstätte“, also die Halle oder
den Platz der Heimspiele. Zur Auswahl stehen Anlagen, bei denen der Buchungskalender eingeschaltet
ist. Jedes kommende Heimspiel bucht diese Anlage dann für die Spielzeit, auch Spiele aus dem
Spielplan des Verbands. Ist am Spiel kein Ort eingetragen, steht dort die Heimspielstätte.

Wird das Spiel verlegt, zieht die Buchung mit. Wird es abgesagt, gelöscht oder zum
Auswärtsspiel, wird die Buchung storniert. Ist die Anlage zur Spielzeit schon belegt oder braucht
sie eine Freigabe, steht am Spiel „Buchung noch nicht bestätigt“; geklärt wird das unter
**Belegung**. Andere Buchungen am selben Termin, etwa das Vereinsheim für die Feier danach,
bleiben unberührt.

## Spielplan vom Verband

Viele Verbandsportale bieten je Mannschaft einen Kalender zum Abonnieren an, etwa fussball.de,
handball.net oder nuLiga. Trag den Link unter **Bearbeiten** bei „Kalenderlink des Verbands“ ein.
HUBIplan ruft den Spielplan alle sechs Stunden ab; mit **Spielplan abrufen** geht es sofort.

Aus jedem Kalendereintrag mit Uhrzeit wird ein Spiel. Gegner, Heim oder auswärts, Pokal oder
Turnier und die Spielnummer liest HUBIplan aus dem Eintrag. Erkennt es den eigenen Verein nicht,
steht der ganze Titel als Gegner da; dann einmal von Hand berichtigen. Bei späteren Abrufen
übernimmt HUBIplan nur Anpfiff, Ort und Absage vom Verband; Treffpunkt und Hinweise bleiben.
Verlegungen und Absagen meldet HUBIplan dem Kader und zeigt sie am Spiel unter „Änderungen durch
den Verband“. Fehlt ein Spiel später im Spielplan, bleibt es stehen und bekommt den Hinweis
„nicht mehr im Spielplan“.

Den Link zeigt HUBIplan nach dem Speichern nicht mehr an, weil er einen Zugang enthalten kann.

## Zu- und Absagen

Zu „Abfrage Tage vorher“ fragt HUBIplan den Kader per App oder E-Mail, ob er kommt. Für Kinder
antworten die Erziehungsberechtigten mit ihrem Zugang. Zwei Tage vor dem Spiel erinnert HUBIplan
alle Spieler, die noch nicht geantwortet haben. Im Spiel siehst du die Antworten mit Bemerkung
und kannst eine Antwort selbst eintragen, etwa nach einem Anruf. Mit einer „Mindestzahl
Spieler“ zeigt eine Ampel, ob die Zusagen reichen.

## Verfügbarkeit abfragen

Steht der Termin noch nicht fest, etwa für ein Turnier oder ein Freundschaftsspiel, fragst du
unter **Verfügbarkeit** mit **Verfügbarkeit abfragen** bis zu zehn mögliche Termine ab, auf Wunsch
mit Frist. Der Kader bekommt die Abfrage per App oder E-Mail und antwortet je Termin mit „kann“,
„vielleicht“ oder „kann nicht“; für Kinder antworten die Erziehungsberechtigten. Je Termin siehst
du, wie viele können, und unter **Antworten im Einzelnen** jede Antwort. Mit **Erinnern** geht
eine Nachricht an alle Spieler ohne Antwort, höchstens alle zwölf Stunden.

Mit **Spiel zu diesem Termin anlegen** wird aus dem besten Termin ein Spiel. Die Antworten werden
dabei zu Zu- und Absagen, und die Abfrage ist abgeschlossen. Abfragen löscht HUBIplan 90 Tage nach
dem letzten Termin.

## Nominierung und Aufstellung

Im Spiel wählst du unter **Nominierung und Aufstellung** die Spieler, je als nominiert oder
Ersatz, die Startaufstellung, Rückennummer und Position, und klickst auf
**Aufstellung übernehmen**. Erst mit **Aufstellung bekanntgeben** sieht der Kader sie und bekommt
eine Nachricht. Ist an der Mannschaft eine Spielberechtigung gewählt, etwa die Qualifikation
„Spielerpass“, steht bei Spielern ohne gültigen Eintrag ein Hinweis. Nominieren lassen sie sich
trotzdem.

## Ergebnisse und Statistik

Nach dem Anpfiff trägst du im Spiel mit **Ergebnis eintragen** das Ergebnis ein, die eigene
Mannschaft zuerst. Wie gezählt wird, legt **Ergebnisse** an der Mannschaft fest. „nach Sportart“
heißt: Sätze bei Volleyball, Tischtennis, Badminton und Tennis, Tore oder Punkte bei Fußball,
Handball, Hockey und Basketball, sonst nur der Endstand. Bei Sätzen gibst du je Satz die Punkte
ein, die Zahl der gewonnenen Sätze rechnet HUBIplan selbst. Bei Toren oder Punkten wählst du auf
Wunsch die **Torschützen** aus dem Kader. Ein Zusatz wie „n. V.“ steht hinter dem Ergebnis.

Unter **Gespielte Spiele** zeigt die **Saisonstatistik** Siege, Unentschieden, Niederlagen, das
Torverhältnis und je Spieler Einsätze und Tore. Als Einsatz zählt die Nominierung.

## Spieler des Spiels

Mit **Spieler des Spiels wählen** an der Mannschaft stimmen nach jedem Spiel die Beteiligten ab,
wer am besten gespielt hat: ab Anpfiff drei Tage lang im Mitgliederbereich und in der App.
Abstimmen dürfen die Spieler, die dabei waren, Erziehungsberechtigte für ihr Kind sowie Trainer
und Betreuer. Wählbar sind die nominierten Spieler, wenn eine Aufstellung bekanntgegeben ist,
sonst die mit Zusage, sonst der ganze Kader. Sich selbst wählt niemand. Bis zum Ende sieht jede
Person nur ihre eigene Stimme und wie viele abgestimmt haben, danach alle das Ergebnis. Wer wen
gewählt hat, zeigt HUBIplan nie. Die Saisonstatistik zählt, wie oft jemand Spieler des Spiels
war. Nach Saisonende löscht HUBIplan die Stimmen.

## Auf der Webseite

Mit **Auf der Webseite zeigen** an der Mannschaft kommt sie für die Abschnitte **Mannschaft** und
**Spiele am Wochenende** der Webseite in Frage. Dort stehen Liga, Trainingszeiten, Spiele und
Ergebnisse, aber keine Namen von Spielern, Trainern oder Torschützen.

## Nächste Saison vorbereiten

Mit **Nächste Saison vorbereiten** entstehen aus den gewählten Mannschaften die der nächsten
Saison, mit Trainern, Betreuern und Trainingsgruppen. Für die Spieler wählst du:

- **Kader übernehmen**: alle bleiben in ihrer Mannschaft.
- **nach Jahrgängen aufrücken**: Die Jahrgänge jeder Mannschaft rücken um ein Jahr weiter, und
  jeder Spieler kommt in die Mannschaft, zu der sein Jahrgang dann passt. Mannschaften ohne
  Jahrgänge behalten ihren Kader.
- **ohne Spieler beginnen**: Der Kader ist leer bis auf Trainer und Betreuer.

Die Mannschaften der laufenden Saison bleiben unverändert. Über **Saison** wechselst du zwischen
den Saisons.
