"""Gemeinsame Testvoraussetzungen, vorher in test_anmeldehinweis.py."""

import pytest
from django.core import mail
from django.test import Client
from django.utils import timezone

from accounts.models import User
from tests.factories import PASSWORD, make_user

JSON = "application/json"


LOGIN = "/_allauth/browser/v1/auth/login"


EMAIL = "schriftfuehrung@example.org"


FIREFOX = "Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:140.0) Gecko/20100101 Firefox/140.0"


BETREFF = "Neue Anmeldung bei HUBIplan"


@pytest.fixture(autouse=True)
def _hinweis_an(settings):
    settings.LOGIN_NOTICE = True


def anmelden(client: Client, agent: str = FIREFOX, email: str = EMAIL):
    return client.post(
        LOGIN, {"email": email, "password": PASSWORD}, content_type=JSON, HTTP_USER_AGENT=agent
    )


def hinweise() -> list:
    return [m for m in mail.outbox if m.subject == BETREFF]


@pytest.fixture
def konto() -> User:
    """Konto, das sich früher schon einmal angemeldet hat (irgendwo anders)."""
    user = make_user(EMAIL, first_name="Erika", last_name="Muster")
    User.objects.filter(pk=user.pk).update(last_login=timezone.now())
    mail.outbox.clear()
    return user
