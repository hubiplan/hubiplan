# Gestaltung der Vereinswebseite: Regeln für neue Regler und Designs

Die Gestaltung der Webseite soll sich weiter anpassen lassen, ohne dass Bearbeiter mehr suchen
müssen. Diese Regeln gelten für jede Änderung an Feinabstimmung, Designs und Abschnitten.

## Regler-Budget

- Die Grundansicht der Feinabstimmung zeigt höchstens so viele Regler wie heute (41, Ziel 30).
  Insgesamt gibt es höchstens 76 Regler.
- Ein neuer Regler ersetzt einen alten, fasst mehrere zusammen oder kommt unter „Weitere
  Einstellungen“.
- Der Wächtertest `frontend/src/test/ReglerBudget.test.ts` prüft beide Grenzen. Wer die Grenze
  anheben will, braucht eine Entscheidung der Projektverantwortlichen, nicht nur eine Teständerung.

## Weitere Grundsätze

- Bearbeiter schreiben nie CSS. Was sich einstellen lässt, ist eine Stufe eines Reglers, eine
  Farbrolle oder ein Feld am Abschnitt.
- Ein neues Standarddesign bringt keinen neuen Regler mit. Es besteht aus wenig eigenem CSS
  (`design-<name>.css` in hubiplan-website) und Stufen vorhandener Regler als Vorgabe
  (`DESIGN_STYLE` in `backend/website/style.py`, gleiche Liste in `seite/stil.py` der Webseite).
  Dazu gehören eine Skizze (`DesignChooser.tsx`), Farbrollen (`website/designs.py`), Hilfe und Tests.
- Was nur einen Abschnitt oder eine Seite betrifft, gehört an den Abschnitt (Feld „Aussehen“)
  oder an die Seite („Aussehen der Seite“), nicht in die Feinabstimmung.
- Kopf, Menü und Fuß bleiben auf allen Seiten gleich.
- Farben bleiben lesbar: Die Webseite dunkelt Überschriften, Knöpfe und Muster ab, bis der
  Kontrast reicht (4,5 : 1, bei „Kontrast erhöht“ 7 : 1).
