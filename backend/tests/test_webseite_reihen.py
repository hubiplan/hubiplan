"""Abschnitte nebeneinander (Konzept webseite-individueller W11, Ralf 04.12.2026).
Alle Daten erfunden."""

from website import home
from website.models import DEFAULT_HOME_OFF, HOME_SECTIONS


def _norm(items):
    return {s["key"]: s for s in home.normalize(items, HOME_SECTIONS, DEFAULT_HOME_OFF)}


def text(key, **more):
    return {"key": key, "kind": "text", "on": True, "data": {"title": key}, **more}


def test_zwei_und_drei_nebeneinander():
    s = _norm([text("c:a", split="wide_first"), text("c:b", beside=True)])
    assert s["c:b"]["beside"] is True and s["c:a"]["split"] == "wide_first"
    assert "beside" not in s["c:a"]
    s = _norm([text("c:a", split="wide_first"), text("c:b", beside=True), text("c:c", beside=True)])
    # drei nebeneinander teilen sich gleich
    assert s["c:c"]["beside"] and "split" not in s["c:a"]


def test_hoechstens_drei():
    s = _norm([text("c:a"), *(text(f"c:{n}", beside=True) for n in "bcd")])
    assert [s[k].get("beside", False) for k in ("c:b", "c:c", "c:d")] == [True, True, False]


def test_nicht_jede_art_darf_in_eine_reihe():
    banner = {"key": "c:x", "kind": "banner", "on": True, "data": {}}
    s = _norm([banner, text("c:b", beside=True)])
    assert "beside" not in s["c:b"]
    s = _norm([text("c:a"), {**banner, "beside": True}])
    assert "beside" not in s["c:x"]
    # der erste Abschnitt steht immer allein am Anfang
    assert "beside" not in _norm([text("c:a", beside=True)])["c:a"]


def test_nur_in_derselben_spalte():
    s = _norm([text("c:a", column="side"), text("c:b", beside=True, column="main")])
    assert "beside" not in s["c:b"]


def test_reihe_gehoert_zum_geruest():
    plain = [text("c:a"), text("c:b")]
    assert home.skeleton(plain) != home.skeleton([plain[0], {**plain[1], "beside": True}])
