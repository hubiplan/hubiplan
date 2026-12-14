"""Leistung 14.12.2026: Einheitenkette je Anfrage, schlanke Untereinheiten-Liste, „Zu erledigen“."""

import pytest
from django.db import connection
from django.test.utils import CaptureQueriesContext

from organizations import kette
from organizations.models import Department, Organization
from organizations.serializers import CHILD_TERM_KEYS

pytestmark = pytest.mark.django_db
JSON = "application/json"


@pytest.fixture
def club(orgs):
    club = orgs["a"]
    club.department_label, club.department_label_plural = "Zug", "Züge"
    club.save()
    return club


def zuege(club, n, vorne="Zug"):
    return [Department.objects.create(organization=club, name=f"{vorne} {i}") for i in range(n)]


def abfragen_fuer_ketten(club, n) -> int:
    """Abfragen, um für ``n`` frisch geladene Untereinheiten die Kette nach oben zu bilden."""
    zuege(club, n)
    with kette.merken(), CaptureQueriesContext(connection) as q:
        units = list(Department.objects.filter(organization=club))
        for u in units:
            u.ancestors()
    return len(q)


class TestKette:
    def test_kette_unveraendert(self, club):
        unit = zuege(club, 1)[0]
        unit = Department.objects.get(pk=unit.pk)
        with kette.merken():
            chain = unit.ancestors()
        erwartet = Department.objects.get(pk=unit.pk).ancestors()
        assert [o.pk for o in chain] == [o.pk for o in erwartet]
        assert chain[1].pk == club.pk
        assert chain[-1].type == Organization.Type.PLATFORM

    def test_abfragen_wachsen_nicht_mit_der_zahl_der_untereinheiten(self, club, orgs):
        wenige = abfragen_fuer_ketten(club, 2)
        Department.objects.filter(organization=club).delete()
        viele = abfragen_fuer_ketten(club, 12)
        assert viele == wenige

    def test_ohne_anfrage_kein_speicher(self, club):
        unit = Department.objects.get(pk=zuege(club, 1)[0].pk)
        assert kette.speicher() is None
        assert unit.ancestors()[1].pk == club.pk

    def test_speichern_einer_einheit_leert_den_speicher(self, club):
        unit = Department.objects.get(pk=zuege(club, 1)[0].pk)
        with kette.merken():
            unit.ancestors()
            assert kette.speicher()
            club.name = "Neuer Name"
            club.save()
            assert not kette.speicher()
            frisch = Department.objects.get(pk=unit.pk).ancestors()
            assert frisch[1].name == "Neuer Name"

    def test_nur_lesende_anfragen(self):
        gesehen = []

        def antwort(request):
            gesehen.append(kette.speicher() is not None)
            return None

        mw = kette.KettenMiddleware(antwort)

        class Anfrage:
            def __init__(self, method):
                self.method = method

        mw(Anfrage("GET"))
        mw(Anfrage("POST"))
        assert gesehen == [True, False]
        assert kette.speicher() is None


class TestUntereinheitenListe:
    def test_nur_grundformen_der_bezeichnung(self, club, api, board_a):
        zuege(club, 3)
        rows = api(board_a).get(f"/api/orgs/{club.pk}/departments/").json()
        assert len(rows) == 3
        for r in rows:
            assert set(r["child_terms"]) <= set(CHILD_TERM_KEYS)
            assert r["child_terms"]["sg"]

    def test_abfragen_wachsen_kaum_mit_der_zahl(self, club, api, board_a):
        c = api(board_a)
        zuege(club, 2)
        c.get(f"/api/orgs/{club.pk}/departments/")
        with CaptureQueriesContext(connection) as wenige:
            c.get(f"/api/orgs/{club.pk}/departments/")
        zuege(club, 10, vorne="Weiterer Zug")
        with CaptureQueriesContext(connection) as viele:
            c.get(f"/api/orgs/{club.pk}/departments/")
        # früher je Untereinheit die ganze Kette nach oben (3 Abfragen je Zug)
        assert len(viele) - len(wenige) < 10
