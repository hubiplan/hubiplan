"""Gemeinsame Testvoraussetzungen, vorher in test_verbund_termine.py."""

from peering import services
from tests.verbund_netz import release
from tests.vorrat.verbund_kopplung import VERBAND, VEREIN, net, world  # noqa: F401


def enable(net, world, lower, upper, packets_lower=None, packets_upper=None):
    if packets_lower is not None:
        with net.on(VEREIN):
            release(lower, packets_lower)
    if packets_upper is not None:
        with net.on(VERBAND):
            release(upper, packets_upper)


def sync(net, lower, upper):
    with net.on(VEREIN):
        services.sync(lower)
    with net.on(VERBAND):
        services.sync(upper)
