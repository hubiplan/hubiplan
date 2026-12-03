"""Die Zeitgrenze je Test (tests/conftest.py) bricht hängende Tests ab."""

import time

import pytest

from tests import conftest


def test_haengender_test_schlaegt_fehl():
    class Item:
        def get_closest_marker(self, name):
            return None

    alt_grenze = conftest.ZEITGRENZE
    conftest.ZEITGRENZE = 1
    try:
        alt = conftest._mit_zeitgrenze(Item())
        try:
            with pytest.raises(pytest.fail.Exception, match="Zeitgrenze von 1 s"):
                time.sleep(5)
        finally:
            conftest._zeitgrenze_aus(alt)
    finally:
        conftest.ZEITGRENZE = alt_grenze


def test_migrationstests_bekommen_mehr_zeit():
    assert conftest.ZEITGRENZE_MIGRATION > conftest.ZEITGRENZE > 0
