"""Sofortbuchung im Mitgliederbereich: freie Zeiten ohne Freigabe belegen."""

import pytest

from bookings.models import Booking
from tests.vorrat.buchungen import (
    JSON,
    at,
    book,
    setup,  # noqa: F401
)

from .factories import make_member, make_user

pytestmark = pytest.mark.django_db


def _portal(s, api, rules, email="erika@example.org"):
    from memberaccess.models import PortalAccess

    org = s["org"]
    org.member_portal_enabled = True
    org.save(update_fields=["member_portal_enabled"])
    s["hall"].booking_rules = {"enabled": True, "portal": True, **rules}
    s["hall"].save()
    membership = make_member(org, "Erika", "Beispiel", email=email)
    user = make_user(email)
    access = PortalAccess.objects.create(organization=org, membership=membership, user=user)
    return api(user), f"/api/portal/{access.pk}/bookings/"


def _post(client, url, item, start, end, title="Training"):
    return client.post(
        url,
        {"item": item.pk, "title": title, "starts_at": start, "ends_at": end},
        content_type=JSON,
    )


def test_sofort_buchen_belegt_gleich(setup, api):
    s = setup
    portal, url = _portal(s, api, {"portal_instant": True, "portal_max_hours": 3})
    item = portal.get(url).json()["items"][0]
    assert item["instant"] is True
    assert item["max_hours"] == 3
    response = _post(portal, url, s["hall"], at(3, 10), at(3, 12))
    assert response.status_code == 201, response.content
    assert response.json()["status"] == "confirmed"
    # Die Zeit ist jetzt für alle belegt, auch für die Verwaltung
    assert book(s["admin"], s["url"], s["hall"], at(3, 11), at(3, 13)).status_code == 409


def test_sofort_buchen_weist_belegte_zeit_ab(setup, api):
    s = setup
    portal, url = _portal(s, api, {"portal_instant": True})
    assert book(s["admin"], s["url"], s["hall"], at(4, 10), at(4, 12)).status_code == 201
    count = Booking.objects.count()
    response = _post(portal, url, s["hall"], at(4, 11), at(4, 13))
    assert response.status_code == 409
    # Keine Angaben zur fremden Buchung, und nichts gespeichert
    assert "conflicts" not in response.json()
    assert Booking.objects.count() == count


def test_sofort_buchen_grenzen(setup, api):
    s = setup
    rules = {"portal_instant": True, "portal_max_hours": 2, "portal_max_open": 1}
    portal, url = _portal(s, api, rules)
    too_long = _post(portal, url, s["hall"], at(5, 10), at(5, 13))
    assert too_long.status_code == 400
    assert _post(portal, url, s["hall"], at(5, 10), at(5, 12)).status_code == 201
    # Nur eine kommende Buchung je Objekt
    second = _post(portal, url, s["hall"], at(6, 10), at(6, 12))
    assert second.status_code == 400
    # Nach dem Stornieren geht die nächste
    own = portal.get(url).json()["own"][0]
    portal.post(f"{url}{own['id']}/cancel/", {"version": own["version"]}, content_type=JSON)
    assert _post(portal, url, s["hall"], at(6, 10), at(6, 12)).status_code == 201


def test_ohne_sofort_bleibt_es_eine_anfrage(setup, api):
    s = setup
    portal, url = _portal(s, api, {})
    assert portal.get(url).json()["items"][0]["instant"] is False
    response = _post(portal, url, s["hall"], at(3, 10), at(3, 12))
    assert response.json()["status"] == "requested"


def test_sofort_nur_mit_portal(setup):
    from bookings.rules import RulesInput

    form = RulesInput(data={"enabled": True, "portal": False, "portal_instant": True})
    assert form.is_valid(), form.errors
    assert form.validated_data["portal_instant"] is False
