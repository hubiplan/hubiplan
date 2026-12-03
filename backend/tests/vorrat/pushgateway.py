"""Gemeinsame Testvoraussetzungen, vorher in test_pushgateway.py."""

import pytest

from devices import webpush

GATEWAY = "https://push.hubiplan.example"


TOKEN = "fcm-token_" + "x" * 40


ENDPOINT = f"{GATEWAY}/fcm/{TOKEN}"


@pytest.fixture
def vapid(settings, tmp_path):
    settings.PUSH_VAPID_KEY_FILE = str(tmp_path / "vapid.json")
    webpush.reset_cache()
    return webpush
