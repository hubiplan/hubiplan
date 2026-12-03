"""Gemeinsame Testvoraussetzungen, vorher in test_verbund_rundschreiben.py."""

import pytest

from tests.factories import make_member, make_org
from tests.vorrat.verbund_kopplung import VERBAND, VEREIN, couple, net, world  # noqa: F401


@pytest.fixture
def setup(net, world, settings):
    settings.CELERY_TASK_ALWAYS_EAGER = True
    club, fed = world["club"], world["fed"]
    with net.on(VEREIN):
        make_member(club, "Anna", "Aktiv", email="anna@verein.example")
        make_member(club, "Bert", "Aktiv", email="bert@verein.example")
    with net.on(VERBAND):
        fed.federation_member_access = "read"
        fed.contact_email = "info@verband.example"
        fed.save()
        nachbar = make_org("Nachbarverein Musterstadt", parent=fed)
        make_member(nachbar, "Gerd", "Gewechselt", email="gerd@nachbar.example")
    lower, upper = couple(net, world)
    return {"lower": lower, "upper": upper, "nachbar": nachbar}
