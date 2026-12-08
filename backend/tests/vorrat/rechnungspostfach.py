"""Gemeinsame Testvoraussetzungen, vorher in test_rechnungspostfach.py."""

from email.message import EmailMessage
from pathlib import Path

import pytest

from core.tenancy import tenant_context
from finance import einvoice_validator
from incoming import mail as incoming_mail
from incoming.models import IncomingInvoice, IncomingMail
from tests.vorrat.m9_billing import club  # noqa: F401

XML = (Path(__file__).parent.parent / "data" / "einvoice-en16931.xml").read_bytes()


@pytest.fixture(autouse=True)
def postfach(settings, tmp_path):
    settings.PRIVATE_ROOT = tmp_path / "private"
    settings.EINVOICE_IMAP_HOST = "imap.example.org"
    settings.EINVOICE_IMAP_USER = "rechnung@example.org"
    settings.EINVOICE_IMAP_ADDRESS = ""
    settings.EINVOICE_IMAP_DONE_FOLDER = "INBOX.Verarbeitet"


@pytest.fixture(autouse=True)
def checks(monkeypatch):
    monkeypatch.setattr(
        einvoice_validator,
        "validate",
        lambda xml, timeout=None: ({"status": "valid", "validator": "Test", "messages": []}, b""),
    )


def address(club) -> str:
    with tenant_context(club.pk):
        return incoming_mail.address_for(club)


def mail(to, attachments=(), sender="buchhaltung@lieferant.example.com", **headers) -> bytes:
    msg = EmailMessage()
    msg["From"] = f"Lieferant <{sender}>"
    msg["To"] = to
    msg["Subject"] = "Ihre Rechnung"
    msg["Message-ID"] = headers.pop("message_id", "<r1@lieferant.example.com>")
    for key, value in headers.items():
        msg[key.replace("_", "-")] = value
    msg.set_content("Anbei die Rechnung.")
    for name, data, maintype, subtype in attachments:
        msg.add_attachment(data, maintype=maintype, subtype=subtype, filename=name)
    return msg.as_bytes()


def xml_part(data=XML, name="rechnung.xml"):
    return (name, data, "application", "xml")


def invoices(club):
    with tenant_context(club.pk):
        return list(IncomingInvoice.objects.filter(organization=club).select_related("mail"))


def mails(club):
    with tenant_context(club.pk):
        return list(IncomingMail.objects.filter(organization=club))
