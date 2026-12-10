---
key: guide.expense_review
titel: Auslage prüfen und auszahlen
modul: expenses
rechte: [expenses.edit]
routen: [/finanzen/auslagen]
reihe: 10
stichworte:
  [Auslage, freigeben, auszahlen, Kategorie, Buchung, Sammelüberweisung, Empfängerüberprüfung]
---

1. Öffne [Finanzen › Auslagen](/finanzen/auslagen) und wähle unter **Zu prüfen** eine Auslage.
2. Sieh dir Beleg und Hinweise an und wähle für jede Position die Kategorie.
3. Klicke auf **Freigeben**, oder wähle **Rückfrage stellen**, wenn etwas fehlt.
4. Unter **Freigegeben** wählst du Konto oder Kasse und Datum und klickst auf **Ausgezahlt: buchen**.

Mehrere Überweisungen auf einmal: unter **Sammelüberweisung** eine SEPA-Datei für das Onlinebanking erstellen.

## Sammelüberweisung direkt bei der Bank einreichen

Hängt das Konto an einem eingerichteten Bankzugang (siehe „Umsätze direkt bei der Bank abrufen“), steht beim Lauf **Bei der Bank einreichen**:

1. PIN für das Online-Banking eingeben und **Einreichen** klicken.
2. Die Bank prüft, ob Name und IBAN jedes Empfängers zusammenpassen (Empfängerüberprüfung). Du siehst je Empfänger „Name passt“, „Name passt fast“ (mit dem Namen, den die Bank kennt), „Name passt nicht“ oder „nicht prüfbar“.
3. Passt nicht alles, prüfe die Angaben. Willst du trotzdem überweisen, hake die Bestätigung an; geht das Geld dann an das falsche Konto, haftet die Bank nicht. Sonst **Abbrechen**, die Bankverbindung in der Auslage berichtigen und den Lauf neu anlegen.
4. **Weiter zur Freigabe** und den Auftrag mit TAN oder in der App der Bank freigeben.

Nimmt die Bank den Auftrag an, bucht HUBIplan jede Auslage am Ausführungstag. Die Datei lässt sich danach nicht mehr herunterladen, damit nichts doppelt überwiesen wird.

Soll das Geld sofort ankommen, hake vor dem Einreichen **Als Echtzeitüberweisung einreichen** an. Die Bank führt dann gleich aus, auch abends und am Wochenende; der Ausführungstag wird heute. Bietet die Bank das über den Bankzugang nicht an, sagt HUBIplan das, und du reichst als normale Überweisung ein.
