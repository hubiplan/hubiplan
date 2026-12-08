"""Modulverzeichnis und Code passen zusammen (Prüfung der Modularisierung 08.12.2026, T5).

Ein Modul nennt die Django-Bereiche, die ganz zu ihm gehören (``Module.apps``). Baut ein
solcher Bereich im Code fest auf einen anderen auf (``FACHMODULE_BAUT_AUF`` im
Architekturwächter), muss das Modul das andere voraussetzen. Sonst muss der Bereich ohne das
andere Modul arbeiten können; dann steht hier, wie.
"""

from django.apps import apps as django_apps

from access.modules import MODULE_BY_ID, MODULES, with_requirements

from .architektur import FACHMODULE, FACHMODULE_BAUT_AUF

# (Bereich, Bereich, auf den er aufbaut) → wie er ohne das zweite Modul arbeitet
OHNE_VORAUSSETZUNG = {
    ("teams", "training"): "Trainingszeiten des Kaders gibt es nur, wenn Training an ist",
    ("circulars", "events"): "die Einladung zu einem Termin gibt es nur, wenn Termine an sind",
}


def _modul_von(bereich: str) -> str | None:
    for m in MODULES:
        if bereich in m.apps:
            return m.id
    return None


def test_bereiche_gibt_es_und_gehoeren_nur_einem_modul():
    gesehen: dict[str, str] = {}
    for m in MODULES:
        for app in m.apps:
            assert django_apps.is_installed(app), f"{m.id}: Bereich {app} gibt es nicht"
            assert app not in gesehen, f"{app} gehört zu {gesehen[app]} und {m.id}"
            gesehen[app] = m.id


def test_bereiche_der_module_stehen_in_der_reihenfolge():
    reihe = {b for _, bereiche in FACHMODULE for b in bereiche}
    fehlt = [app for m in MODULES for app in m.apps if app not in reihe]
    # Anbindungen (KI, API) sind keine Fachmodule
    assert set(fehlt) <= {"mcpserver", "partnerapi"}, fehlt


def test_aufbauen_heisst_voraussetzen():
    fehlt = []
    for von, nach in FACHMODULE_BAUT_AUF:
        a, b = _modul_von(von), _modul_von(nach)
        if not a or not b or a == b:
            continue
        if b in with_requirements([a]) or (von, nach) in OHNE_VORAUSSETZUNG:
            continue
        fehlt.append(f"{von} -> {nach}: Modul {a} setzt {b} nicht voraus")
    assert not fehlt, fehlt


def test_ausnahmen_gelten_noch():
    for von, nach in OHNE_VORAUSSETZUNG:
        assert (von, nach) in FACHMODULE_BAUT_AUF, (von, nach)
        a, b = _modul_von(von), _modul_von(nach)
        assert a and b and b not in with_requirements([a]), (von, nach)
        assert MODULE_BY_ID[a] and MODULE_BY_ID[b]
