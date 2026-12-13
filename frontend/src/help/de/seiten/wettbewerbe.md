---
key: page.competitions
titel: Wettbewerbe
modul: competitions
rechte: [competitions.edit, results.edit]
routen: [/wettbewerbe, /wettbewerbe/statistik]
stichworte: [Schießen, Vogelschießen, Rangliste, Stechen, Ergebnis]
---

Hier richtest du eigene Schießen mit Einzel- und Zugwertung ein, erfasst Ergebnisse und entscheidest Gleichstände im Stechen. Auch Vogelschießen mit Pfändern und fremde Wettbewerbe, bei denen du nur eure Plätze einträgst, gehören hierher. Vorläufige Ergebnisse werden erst mit „endgültig“ fest. Ist das Modul Schießsport nicht eingeschaltet, spricht die Seite neutral von Teilnehmenden, Wertungen, Entscheidungsrunde und Erfassung vor Ort statt von Schützen, Schüssen, Stechen und Standmodus; die Abläufe sind dieselben.

## Standmodus und Kamera

Der Standmodus speichert private Daten nur für das bestätigte Konto beziehungsweise den vollständigen Standzugang, höchstens zwölf Stunden und niemals über das Ablaufdatum des Zugangs hinaus. Ohne Empfang lässt sich derselbe Stand im selben Browser-Tab weiterverwenden. Eine ausdrückliche Zugriffsablehnung durch den Server beendet diesen Offlinezugang. Beim Abmelden und Kontowechsel wird der Stand-Speicher dieses Browsers entfernt. Noch nicht übertragene Eingaben vor dem Abmelden zuerst abgleichen; die Abmeldung fragt vor dem Verwerfen nach. Bei einem Rechteentzug oder abgelaufenen Zugang werden auch unübertragene Eingaben entfernt. Der alte, nicht kontogebundene Speicher wird beim ersten Start dieser Version entfernt; bei offenen Eingaben erscheint ein Hinweis. Browser-Speicher ersetzt keine Datensicherung.

Beim Standzugang über Link oder QR-Code nimmt die Seite den Schlüssel gleich nach dem Öffnen aus Adresse und Verlauf und merkt ihn sich nur im geöffneten Tab. Neuladen geht weiter, auch ohne Netz; nach dem Schließen des Browsers braucht das Gerät den QR-Code erneut. Mit **Standzugang beenden** oben im Standmodus entfernst du Schlüssel und Stand-Speicher von diesem Gerät, etwa bevor du ein geliehenes Tablet zurückgibst. Für alle Geräte sperrst du einen Zugang in der Einrichtung des Wettbewerbs.

In der Live-Kamera zeigt der gestrichelte Kreis, wo der äußerste Ring der Scheibe liegen soll; hat die Scheibe einen schwarzen Spiegel, zeigt ein durchgezogener Kreis zusätzlich, wo das Schwarze liegen soll. Bei der Karte mit fünf Spiegeln (vier Ecken und Mitte) sucht die Kamera alle fünf Spiegel und zeichnet die Kreise um die gefundenen; sie löst aus, sobald alle fünf gerade, ruhig und ganz im Bild sind. Feste Kartenmaße braucht sie dafür nicht. Das gilt im Browser und in der App gleich.

## Einrichtung

Unter **Einrichten** sind **Grunddaten**, **Schießbedingungen**, **Wertungen** und **Ausgabe & Freigabe** getrennt. Die Scheibe wird mit Bild einmal pro Schießdurchgang gewählt. Einzel- und Teilerwertungen können dieselben Treffer verwenden; eine Zugwertung berechnet sich aus einer Einzelwertung. Die Schießinfrastruktur unter [Wettbewerbe › Einrichtung](/wettbewerbe/einrichtung) filtert die angebotenen Scheiben, ohne vorhandene Auswahlen zu entfernen. Scheiben mit Trefferbild, die Fotoauswertung und das Vogelschießen gehören zum Modul „Schießsport“; ohne dieses Modul trägst du Ergebnisse als Werte ein.

Unter **Grunddaten** › **Termin im Kalender** verknüpfst du den Wettbewerb mit einem Termin. Der Wettbewerb übernimmt dann das Datum des Termins, leere Angaben zu Ort und Beschreibung ebenfalls. Wird der Termin später verschoben, zieht der Wettbewerb mit; endgültig abgeschlossene Wettbewerbe behalten ihr Datum. Weicht das Datum doch einmal ab, erscheint ein Hinweis mit **Datum des Termins übernehmen**. Hat der Termin eine verbindliche Anmeldung, übernimmt **Angemeldete als Starter übernehmen** alle angemeldeten Personen: eigene Mitglieder als Mitglied, alle anderen als Gast mit ihrem Verein; „volljährig“ ergibt sich aus dem Geburtsdatum. Wer schon in der Starterliste steht, kommt nicht doppelt hinein.

Bei vorhandenen Ergebnissen müssen Änderungen an Bedingungen oder Berechnung bestätigt werden. Berechnete Ergebnisse werden neu ermittelt, manuelle Summen bleiben erhalten und sind zu prüfen. Nach geänderten Bedingungen verlangt der Standmodus die aktuelle Einrichtung; alte Offline-Eingaben werden verworfen. Abschließen und Wiederöffnen stehen unter **Auswertung** → **Wettbewerb und Abschluss**.

## Namen auf der Webseite

Mitglieder unter 18 und Mitglieder ohne Geburtsdatum erscheinen nur mit der Einwilligung „Wettbewerbsergebnisse unter 18“ mit Namen. Gäste haben kein Geburtsdatum: Kreuze beim Erfassen eines neuen Gastes „volljährig“ an, sonst steht auf der Webseite „ohne Namen“. Nachtragen kannst du das unter **Auswertung** im Abschnitt **Gäste auf der Webseite**, auch bei abgeschlossenen Wettbewerben; dort stehen auch frei eingetragene Pfandgewinner (etwa nach dem Entfernen eines Starters), und **Alle als volljährig angeben** erledigt einen ganzen Wettbewerb auf einmal.

Unter **Einrichten** → **Ausgabe & Freigabe** → **Öffentlich sichtbar** veröffentlicht **Preisplätze mit Namen**
die Einzelplatzierungen bis zur Anzahl der **Preisplätze** der jeweiligen Wertung.
Bei zwei Preisplätzen erscheinen Platz 1 und 2, bei fünf Preisplätzen Platz 1 bis 5.
Das gilt auch für den Ergebnisblock auf der Startseite und für fremde Wettbewerbe.
Auf der Ergebnisseite wird das neueste veröffentlichte Schießen direkt angezeigt;
ältere Schießen sind über Links erreichbar.
Bei null Preisplätzen erscheinen keine Einzelplatzierungen. Geteilte Preisplätze
werden vollständig gezeigt; vorhandene Einwilligungen und Widersprüche gelten weiterhin.
Auch Zug- und Mannschaftswertungen zeigen nur ihre Preisplätze, ebenso bei
**nur Wertung der Untereinheiten und Mannschaften**. Alle Plätze erscheinen nur mit
**ganze Rangliste**.

## Adresse auf der Webseite

Ergebnisse stehen unter einer lesbaren Adresse aus Titel und Jahr, etwa `/ergebnisse/vereinsmeisterschaft-2027/`. Unter **Adresse auf der Webseite** lässt sie sich selbst wählen; leer folgt sie wieder dem Titel. Frühere Adressen leiten weiter.

Ändern zwei Personen gleichzeitig dieselbe Wertung, denselben Durchgang oder Wanderpokal, gilt die zuerst gespeicherte Änderung; die zweite Person sieht „Der Eintrag wurde inzwischen geändert. Bitte neu laden.“

## Persönliche Ergebnisse an gekoppelte Vereine

Unter **Auswertung** → **Ergebnisfreigabe an gekoppelte Vereine** können Verwalter
mit den Rechten für Wettbewerbe und Verbund unzugeordnete Gaststarter ausdrücklich
einer aktiven Kopplung nach unten zuordnen. Die Auswahl wird protokolliert und ist
auch nach dem Abschluss möglich; sie ändert keine Punkte oder Plätze. Eine leere
Auswahl widerruft die lokale Zuordnung. Bereits über eine Untereinheit zugeordnete
Starter verwenden diese feste Zuordnung. Vereinsnamen allein reichen nicht aus.
Zusätzlich muss das Verbundpaket „eigene Starter“ freigegeben sein. Änderungen
werden beim nächsten Verbundabgleich übermittelt; bereits empfangene Kopien bei
Partnern lassen sich nicht aus der Ferne zuverlässig zurückrufen.

## Listen und Live-Tabellen

Namenslisten verwenden eine feste alphabetische Reihenfolge: Umlaute stehen bei ihrem Grundbuchstaben. Gleiche Namen bleiben auch beim Blättern in derselben Reihenfolge.

Auf breiten Bildschirmen stehen die Live-Tabellen der Wertungen (z. B. Einzel- und Zugwertung) nebeneinander, auf schmalen untereinander. Live-Tabellen zeigen auch bei einem fehlgeschlagenen ersten Abruf einen Fehler und **Erneut laden**. Bereits geladene Ranglisten bleiben mit dem Hinweis auf den bisherigen Stand sichtbar, bis die Aktualisierung gelingt.

## Statistik

Unter **Wettbewerbe** › **Statistik** siehst du Teilnahmen, Erfolge und Leistungsentwicklung
aller Mitglieder. Wähle ein Mitglied für dessen persönliche Auswertung. Dieselbe Statistik
findest du in der Mitgliedsakte unter **Wettbewerbe**, eigene Meldungen und Ergebnisse unter
Mein Bereich › Wettbewerbe.

Mit Jahr, Wettbewerbsart und Wertungsbedingungen grenzt du die Auswertung ein. Der
Ringdurchschnitt, Ringe pro gewertetem Schuss und die Bestleistung beziehen sich auf
dieselben hinterlegten Bedingungen. Bei mehreren Bedingungen werden Mittelwerte getrennt
angezeigt; wähle eine Zeile für die zugehörige Entwicklung. Die Ergebnisanzahl steht beim
Durchschnitt. Die Gesamtsicht zeigt zusätzlich den gleich gewichteten Durchschnitt der
persönlichen Mitgliederdurchschnitte.

Nur endgültige Ergebnisse zählen. Fehlende Werte zählen nicht als null. Eine Person zählt
je Wettbewerb einmal. **Teilnahmen** zählt alle gewerteten Starts einschließlich Gästen und
nennt, wie viele Gäste dabei sind; **Teilnehmende Mitglieder** zählt nur Mitglieder. Starts
außer Konkurrenz und fehlende Starter zählen nicht als Teilnahme; bei **Teilnahmen** steht, wie
viele davon nicht gezählt wurden. Deshalb kann die Starterzahl in der Wettbewerbsliste größer sein. Siege und Podestplätze zählen je Einzelwertung. Mannschaftserfolge
werden nicht als persönliche Siege gezählt. Diagrammwerte lassen sich als Tabelle öffnen.
Unter **Alle Starts und Auszeichnungen** findest du auch laufende Wettbewerbe.
