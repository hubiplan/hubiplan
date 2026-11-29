"""Gleichzeitiges Bearbeiten, Runde 6: Abschnitte der Startseite werden je Abschnitt
abgeglichen statt als ganze Liste überschrieben. Alle Daten erfunden."""

import pytest

from website import home

from .factories import give_role, make_user, make_website

pytestmark = pytest.mark.django_db(transaction=True)
JSON = "application/json"


@pytest.fixture
def club(orgs):
    org = orgs["a"]
    org.enabled_modules = ["members", "events", "website"]
    org.save()
    return org


@pytest.fixture
def site(club):
    return make_website(club, public_key="runde6-a", state="off")


def person(club, api, mail, permission):
    user = make_user(mail)
    give_role(user, club, permissions=[permission], name=mail)
    return api(user)


@pytest.fixture
def anna(club, api):
    return person(club, api, "anna.r6@example.org", "website.manage")


@pytest.fixture
def bernd(club, api):
    return person(club, api, "bernd.r6@example.org", "website.manage")


@pytest.fixture
def clara(club, api):
    return person(club, api, "clara.r6@example.org", "website.content")


def url(club):
    return f"/api/orgs/{club.pk}/website/"


def sections(client, club):
    site = client.get(url(club)).json()["website"]
    return (site.get("draft") or {}).get("home_sections") or site["home_sections"]


def text(key, title, body="Text"):
    return {"key": f"c:{key}", "kind": "text", "on": True, "data": {"title": title, "text": body}}


def save(client, club, mine, base=None):
    data = {"draft": {"home_sections": mine}}
    if base is not None:
        data["draft_base"] = {"home_sections": base}
    return client.put(url(club), data, JSON)


def by_key(items):
    return {s["key"]: s for s in items}


def test_zwei_personen_verschiedene_abschnitte(club, site, anna, bernd):
    loaded = sections(anna, club)
    assert save(anna, club, [*loaded, text("a", "Von Anna")], loaded).status_code == 200
    # Bernd hat noch den alten Stand offen und ergänzt einen eigenen Abschnitt
    resp = save(bernd, club, [text("b", "Von Bernd"), *loaded], loaded)
    assert resp.status_code == 200, resp.json()
    now = sections(bernd, club)
    keys = [s["key"] for s in now]
    assert "c:a" in keys and "c:b" in keys
    assert keys[0] == "c:b"  # Bernds Reihenfolge gilt, Annas Abschnitt kommt dazu
    assert by_key(now)["c:a"]["data"]["title"] == "Von Anna"


def test_derselbe_abschnitt_wird_abgelehnt(club, site, anna, bernd):
    start = sections(anna, club)
    assert save(anna, club, [*start, text("a", "Gruß")], start).status_code == 200
    loaded = sections(anna, club)
    mine = [text("a", "Gruß von Anna") if s["key"] == "c:a" else s for s in loaded]
    assert save(anna, club, mine, loaded).status_code == 200
    other = [text("a", "Gruß von Bernd") if s["key"] == "c:a" else s for s in loaded]
    resp = save(bernd, club, other, loaded)
    assert resp.status_code == 409
    assert "Gruß" in resp.json()["detail"]
    assert by_key(sections(anna, club))["c:a"]["data"]["title"] == "Gruß von Anna"


def test_gleiche_aenderung_von_beiden_ist_kein_widerspruch(club, site, anna, bernd):
    loaded = sections(anna, club)
    mine = [*loaded, text("a", "Gleich")]
    assert save(anna, club, mine, loaded).status_code == 200
    assert save(bernd, club, mine, loaded).status_code == 200


def test_ohne_geladenen_stand_wie_bisher(club, site, anna, bernd):
    loaded = sections(anna, club)
    assert save(anna, club, [*loaded, text("a", "Von Anna")]).status_code == 200
    assert save(bernd, club, [*loaded, text("b", "Von Bernd")]).status_code == 200
    keys = [s["key"] for s in sections(anna, club)]
    assert "c:b" in keys and "c:a" not in keys


def test_inhalte_und_aufbau_gleichzeitig(club, site, anna, clara):
    start = sections(anna, club)
    assert save(anna, club, [*start, text("a", "Gruß")], start).status_code == 200
    loaded = sections(clara, club)
    # Anna baut um, während Clara den Text ändert
    assert save(anna, club, [text("neu", "Neu"), *loaded], loaded).status_code == 200
    mine = [text("a", "Gruß", "Neuer Text") if s["key"] == "c:a" else s for s in loaded]
    resp = clara.put(
        f"{url(club)}home-content/", {"home_sections": mine, "home_sections_base": loaded}, JSON
    )
    assert resp.status_code == 200, resp.json()
    now = sections(anna, club)
    assert [s["key"] for s in now][0] == "c:neu"
    assert "Neuer Text" in by_key(now)["c:a"]["data"]["text"]
    # Aufbau ändern darf Clara weiterhin nicht
    resp = clara.put(
        f"{url(club)}home-content/",
        {"home_sections": [*now, text("c", "Von Clara")], "home_sections_base": now},
        JSON,
    )
    assert resp.status_code == 400


def s(key, value="x"):
    return {"key": key, "v": value}


def test_abgleich_reihenfolge_und_entfernen():
    base = [s("a"), s("b"), s("c")]
    # nur Inhalt geändert: Reihenfolge der anderen Person bleibt
    assert home.merge(base, [s("c"), s("a"), s("b")], [s("a"), s("b", "y"), s("c")]) == [
        s("c"),
        s("a"),
        s("b", "y"),
    ]
    # selbst entfernt, andere Person hat woanders geändert
    assert home.merge(base, [s("a", "y"), s("b"), s("c")], [s("a"), s("c")]) == [
        s("a", "y"),
        s("c"),
    ]
    # entfernt, was die andere Person geändert hat
    with pytest.raises(home.Clash) as info:
        home.merge(base, [s("a"), s("b", "y"), s("c")], [s("a"), s("c")])
    assert info.value.key == "b"
    # geändert, was die andere Person entfernt hat
    with pytest.raises(home.Clash):
        home.merge(base, [s("a"), s("c")], [s("a"), s("b", "y"), s("c")])
    # beide entfernen dasselbe
    assert home.merge(base, [s("a"), s("c")], [s("a"), s("c")]) == [s("a"), s("c")]
