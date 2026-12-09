"""Rechnungen und Rechnungseingang verweisen auf Geschäftspartner (``partners``)."""

from incoming.models import IncomingInvoice
from partners import services as partners

from .models import Invoice


def register() -> None:
    # Wandern beim Zusammenführen von Geschäftspartnern mit
    partners.register_references((Invoice, "partner"), (IncomingInvoice, "partner"))
