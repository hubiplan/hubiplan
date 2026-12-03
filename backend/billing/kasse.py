"""Anmeldung der Rechnungen bei der Kasse (``finance.rechnungen``)."""

from __future__ import annotations

from finance import rechnungen

from . import advances, sepa, services, units


def register() -> None:
    rechnungen.register(
        rechnungen.Rechnungen(
            add_payment=services.add_payment,
            book_run=sepa.book_run,
            lock_invoice=services.lock_invoice,
            update_paid=services._update_paid,
            ensure_unallocated=advances.ensure_unallocated,
            settings_for=services.settings_for,
            member_recipient=services.member_recipient,
            visible_membership=units.visible_membership,
        )
    )
