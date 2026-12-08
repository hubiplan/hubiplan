"""Rechnungen und Rechnungseingang verweisen auf Geschäftspartner (``partners``)."""

from partners import services as partners

from .models import IncomingInvoice, Invoice


def register() -> None:
    # Wandern beim Zusammenführen von Geschäftspartnern mit
    partners.register_references((Invoice, "partner"), (IncomingInvoice, "partner"))
