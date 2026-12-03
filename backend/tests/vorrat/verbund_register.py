"""Gemeinsame Testvoraussetzungen, vorher in test_verbund_register.py."""

from peering import services
from tests.verbund_netz import release
from tests.vorrat.verbund_kopplung import VEREIN, couple, net, world  # noqa: F401


def named(net, world, level="b"):
    lower, upper = couple(net, world)
    with net.on(VEREIN):
        release(lower, {"unit": "on", "events": "on", "members": level})
    lower.refresh_from_db()
    upper.refresh_from_db()
    return lower, upper


def sync(net, lower):
    with net.on(VEREIN):
        services.sync(lower)
