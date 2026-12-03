"""Gemeinsame Testvoraussetzungen, vorher in test_mailverteiler.py."""

from email.message import EmailMessage

import pytest

from tests.factories import make_member
from tests.vorrat.m12_events import JSON, cal, private_root, zug, zug2  # noqa: F401

DOMAIN = "verein.example.org"


PDF = b"%PDF-1.4\n%test\n"


@pytest.fixture(autouse=True)
def verteiler_settings(settings, private_root):
    settings.INBOUND_DOMAINS = [DOMAIN]
    settings.INBOUND_SIMULATION = True
    settings.INBOUND_IMAP_HOST = ""
    settings.MAIL_RATE_PER_HOUR = 0
    settings.CELERY_TASK_ALWAYS_EAGER = True
    settings.EMAIL_BACKEND = "outbox.backend.OutboxBackend"


def base(org) -> str:
    return f"/api/orgs/{org.pk}/circulars/"


@pytest.fixture
def members(cal, zug, zug2):
    club = cal["a"]
    return {
        "anna": make_member(club, "Anna", "Adler", departments=[zug]),
        "bernd": make_member(club, "Bernd", "Berg", departments=[zug2]),
    }


def create_list(client, url, **data) -> dict:
    resp = client.post(
        f"{url}lists/", {"name": "Alle", "local_part": "alle", **data}, content_type=JSON
    )
    assert resp.status_code == 201, resp.json()
    return resp.json()


def mail_bytes(
    sender: str,
    to: str = f"alle@{DOMAIN}",
    subject: str = "Einladung",
    body: str = "Hallo {Vorname},\n\nbis bald!",
    pdf: bytes | None = None,
    **headers,
) -> bytes:
    msg = EmailMessage()
    msg["From"] = f"Vorstand <{sender}>"
    msg["To"] = to
    msg["Subject"] = subject
    msg["Message-ID"] = f"<{abs(hash((sender, to, subject, body)))}@example.org>"
    for name, value in headers.items():
        msg[name.replace("_", "-")] = value
    msg.set_content(body)
    if pdf is not None:
        msg.add_attachment(pdf, maintype="application", subtype="pdf", filename="Plan.pdf")
        msg.add_attachment(b"PK..", maintype="application", subtype="zip", filename="x.zip")
    return msg.as_bytes()
