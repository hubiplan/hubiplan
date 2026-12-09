"""Die eingecheckte Form der Antworten, die die Apps lesen, passt zum Code.

Schlägt ``test_form_ist_aktuell`` fehl, hat sich eine Antwort unter ``/api/app/v1/`` oder
``/api/portal/`` geändert (Feld neu, entfernt oder von anderer Art). Dann beide Dateien neu
schreiben und in den Apps die Kopie nachziehen (dort ``scripts/schnittstelle.sh``)::

    APP_SCHNITTSTELLE_SCHREIBEN=1 pytest tests/test_app_form.py

Schlägt ``test_unbelegte_felder`` fehl, belegt ein Beispiel ein Feld neu (dann aus
``config/app_ohne_beispiel.txt`` streichen) oder ein neues Feld hat noch kein Beispiel
(dann im Prüfmitglied ``tests/app_pruefmitglied.py`` ergänzen).
"""

import datetime
import json
import os
import time

import pytest
from django.utils import timezone

from . import app_form as af

pytestmark = [pytest.mark.django_db, pytest.mark.langsam]
OHNE_BEISPIEL = af.CONFIG / "app_ohne_beispiel.txt"


@pytest.fixture
def abrufe(monkeypatch):
    """Die Uhr steht für die Abrufe auf heute 12 Uhr (Ortszeit) und läuft von dort weiter.
    Sonst hängt die Form an der Tageszeit: Endet der letzte Demotermin des Tages, fällt etwa
    ``next_event`` am späten Abend auf einen anderen Termin oder ganz weg.

    ``APP_FORM_STICHTAG=JJJJ-MM-TT`` stellt die Uhr auf einen anderen Tag; so lässt sich prüfen,
    dass die Form nicht vom Datum abhängt."""
    stichtag = os.environ.get("APP_FORM_STICHTAG")
    tag = datetime.date.fromisoformat(stichtag) if stichtag else timezone.localdate()
    mittag = timezone.make_aware(datetime.datetime.combine(tag, datetime.time(12)))
    start = time.monotonic()
    monkeypatch.setattr(
        timezone, "now", lambda: mittag + datetime.timedelta(seconds=time.monotonic() - start)
    )
    return af.alle_abrufe()


def test_form_ist_aktuell(abrufe):
    daten = af.formen(abrufe)
    if os.environ.get("APP_SCHNITTSTELLE_SCHREIBEN"):
        af.DATEI.write_text(af.text(daten), encoding="utf-8")
        af.ANTWORTEN.write_text(af.text(af.aufzeichnung(abrufe)), encoding="utf-8")
        OHNE_BEISPIEL.write_text("\n".join(af.unbelegt(daten)) + "\n", encoding="utf-8")
    assert json.loads(af.DATEI.read_text(encoding="utf-8")) == daten, (
        "config/app_schnittstelle.json ist veraltet (siehe Kopf dieses Tests)"
    )


def test_unbelegte_felder(abrufe):
    erwartet = OHNE_BEISPIEL.read_text(encoding="utf-8").split()
    assert af.unbelegt(af.formen(abrufe)) == erwartet


def test_eingecheckte_antworten_haben_die_eingecheckte_form():
    """Die Aufzeichnung für die Apps ist so aktuell wie die Form."""
    aufzeichnung = json.loads(af.ANTWORTEN.read_text(encoding="utf-8"))["antworten"]
    abrufe = [(e["beispiel"], e["adresse"], e["pfad"], e["antwort"]) for e in aufzeichnung]
    assert af.formen(abrufe) == json.loads(af.DATEI.read_text(encoding="utf-8"))


def test_jede_gelesene_adresse_antwortet(abrufe):
    """Jede Liste, die die Apps lesen, kommt in mindestens einem Beispiel vor."""
    gefunden = {name for _b, name, _p, _a in abrufe}
    erwartet = {*af.ALLGEMEIN, *(f"/api/portal/<zugang>/{pfad}" for pfad in af.LISTEN)}
    fehlt = {name.removeprefix("/api/portal/<zugang>/") for name in erwartet - gefunden}
    assert fehlt == set(af.OHNE_ZUGANG)


def test_jede_liste_der_untereinheit_antwortet(abrufe):
    """Die Verwaltung der Untereinheit zeigt jede Liste, die die Apps dort lesen: Fehlt dem
    Major ein Recht oder dem Verein ein Modul, fiele die Aufzeichnung sonst still weg."""
    gefunden = {name for beispiel, name, _p, _a in abrufe if beispiel == "demoverein-untereinheit"}
    muster = f"{af.VERWALTUNG}d/<untereinheit>/"
    erwartet = {muster + pfad.split("?")[0] for pfad in af.UNTEREINHEIT_LISTEN}
    erwartet |= {muster + e for _l, _s, adressen in af.UNTEREINHEIT_EINZELN for e in adressen}
    assert erwartet - gefunden == set()
