"""Die Antworten für den Feldabgleich mit der Web-Oberfläche sind aktuell.

Schlägt ``test_antworten_sind_aktuell`` fehl, liefert der Server in diesem Bereich ein Feld
neu, nicht mehr oder in anderer Art. Dann die Antworten neu schreiben, daraus die Konstanten der
Oberfläche erzeugen und deren Typen anpassen, bis ``npm run typecheck`` wieder grün ist::

    FELDABGLEICH_SCHREIBEN=1 pytest tests/test_feldabgleich.py      (im Ordner backend)
    node scripts/feldabgleich.mjs && npm run typecheck              (im Ordner frontend)

Die Bereiche laufen in Gruppen, die sich einen Demoverein teilen; ``-k <bereich>`` wählt die
Gruppe, in der er steht.

Dass die Konstanten der Oberfläche zu den Antworten passen, prüft dort
``src/test/Feldabgleich.test.ts``.
"""

import os

import pytest

from . import feldabgleich as fa

pytestmark = [pytest.mark.django_db, pytest.mark.langsam]


def _gruppen(anzahl: int = 10) -> list[list[str]]:
    """Bereiche in Gruppen, die je einen Demoverein teilen (``fa.gruppe``): eine für die, die ihn
    ungefüllt lesen, die übrigen reihum. Der langsamste Bereich (Rundschreiben, gut eine
    Viertelstunde) bleibt allein, damit die Gruppen etwa gleich lange brauchen."""
    allein = ["rundschreiben"]
    rest = [b for b in sorted(fa.BEREICHE) if b not in fa.NUR_DEMOVEREIN and b not in allein]
    gruppen = [sorted(fa.NUR_DEMOVEREIN), *([b] for b in allein if b in fa.BEREICHE)]
    reihum = [rest[i::anzahl] for i in range(anzahl)]
    return [g for g in gruppen + reihum if g]


@pytest.mark.parametrize("bereiche", _gruppen(), ids="+".join)
def test_antworten_sind_aktuell(bereiche):
    veraltet = []
    with fa.gruppe(bereiche):
        for bereich in bereiche:
            try:
                with fa.zuruecknehmen():
                    daten = fa.BEREICHE[bereich][1]()
            except Exception as fehler:
                fehler.add_note(f"im Bereich {bereich}")
                raise
            datei = fa.ZIEL / f"{bereich}.json"
            if os.environ.get("FELDABGLEICH_SCHREIBEN"):
                fa.ZIEL.mkdir(parents=True, exist_ok=True)
                datei.write_text(fa.als_json(bereich, daten), encoding="utf-8")
            alt = fa.aus_json(datei.read_text(encoding="utf-8"))
            if fa.formen(alt) != fa.formen(daten):
                veraltet.append(f"backend/config/feldabgleich/{bereich}.json")
    assert not veraltet, f"veraltet (siehe Kopf dieses Tests): {', '.join(veraltet)}"


def test_jeder_bereich_in_genau_einer_gruppe():
    alle = [b for g in _gruppen() for b in g]
    assert sorted(alle) == sorted(fa.BEREICHE)


@pytest.mark.parametrize("bereich", sorted(fa.BEREICHE))
def test_kein_feld_ohne_beispiel(bereich):
    """Ein Feld, das immer leer bleibt, prüft die Oberfläche nicht: Beispiel ergänzen
    (``tests/feldabgleich_<bereich>.py``) oder mit Grund in ``OHNE_BEISPIEL`` eintragen."""
    daten = fa.aus_json((fa.ZIEL / f"{bereich}.json").read_text(encoding="utf-8"))
    assert set(fa.luecken(daten)) == set(fa.OHNE_BEISPIEL[bereich])
