"""Offene Aufgaben der Rechnungen unter „Zu erledigen“ (``members/open_tasks.py``)."""

from __future__ import annotations

from django.utils import timezone
from django.utils.formats import date_format
from django.utils.translation import gettext, ngettext

from access.catalog import (
    BILLING_EDIT,
    BILLING_VIEW,
    FINANCE_EDIT,
)
from access.modules import module_on
from members import open_tasks
from organizations.models import Organization


def billing_tasks(org: Organization, perms: set[str]) -> list[dict]:
    """Rechnungen und Lastschriften unter „Zu erledigen“ (UX-Audit 10.6, Menüprüfung 2 N-03).

    Dieselben Einträge zeigt die Finanzen-Übersicht (``area`` = ``finance``)."""
    from billing import sepa, services
    from billing.models import DebitRun, Invoice

    if BILLING_VIEW not in perms or not module_on(org, "billing"):
        return []
    today = timezone.localdate()
    short = lambda day: date_format(day, "SHORT_DATE_FORMAT", use_l10n=True)  # noqa: E731
    items: list[dict] = []
    overdue = Invoice.objects.filter(
        organization=org, status=Invoice.Status.OPEN, due_date__lt=today
    )
    n = overdue.count()
    if n:
        first = overdue.order_by("due_date").values_list("due_date", flat=True).first()
        items.append(
            {
                "kind": "invoices_overdue",
                "area": "finance",
                "kind_label": gettext("Rechnungen"),
                "title": ngettext("{n} Rechnung überfällig", "{n} Rechnungen überfällig", n).format(
                    n=n
                ),
                "detail": gettext("älteste fällig seit {date}").format(date=short(first)),
                "created_at": first,
                "link": "/finanzen/rechnungen?status=open&ueberfaellig=1",
                "highlight": True,
            }
        )
    if BILLING_EDIT not in perms:
        return items
    drafts = Invoice.objects.filter(organization=org, status=Invoice.Status.DRAFT)
    n = drafts.count()
    if n:
        items.append(
            {
                "kind": "invoices_draft",
                "area": "finance",
                "kind_label": gettext("Rechnungen"),
                "title": ngettext(
                    "{n} Entwurf noch nicht festgeschrieben",
                    "{n} Entwürfe noch nicht festgeschrieben",
                    n,
                ).format(n=n),
                "detail": gettext("prüfen und festschreiben"),
                "created_at": None,
                "link": "/finanzen/rechnungen?status=draft",
            }
        )
    n = len(services.dunning_proposals(org, today))
    if n:
        items.append(
            {
                "kind": "dunnings_due",
                "area": "finance",
                "kind_label": gettext("Mahnungen"),
                "title": ngettext(
                    "{n} Rechnung ist zu mahnen", "{n} Rechnungen sind zu mahnen", n
                ).format(n=n),
                "detail": gettext("Mahnstufe erreicht"),
                "created_at": today,
                "link": "/finanzen/rechnungen/mahnungen",
            }
        )
    sepa_on = services.settings_for(org).sepa_enabled and org.type != Organization.Type.UNIT
    if sepa_on:
        n = len(sepa.proposals(org, today))
        if n:
            items.append(
                {
                    "kind": "debits_ready",
                    "area": "finance",
                    "kind_label": gettext("Lastschriften"),
                    "title": ngettext(
                        "{n} Rechnung kann per Lastschrift eingezogen werden",
                        "{n} Rechnungen können per Lastschrift eingezogen werden",
                        n,
                    ).format(n=n),
                    "detail": gettext("Lastschriftlauf anlegen"),
                    "created_at": today,
                    "link": "/finanzen/lastschrift",
                }
            )
        for run in DebitRun.objects.filter(
            organization=org, status=DebitRun.Status.CREATED
        ).order_by("collection_date"):
            items.append(
                {
                    "kind": "debit_pending",
                    "area": "finance",
                    "kind_label": gettext("Lastschriften"),
                    "title": gettext(
                        "Lastschrift zum {date} noch nicht als bezahlt gebucht"
                    ).format(date=short(run.collection_date)),
                    "detail": gettext("über {amount} €").format(amount=f"{run.total:.2f}"),
                    "created_at": run.collection_date,
                    "link": "/finanzen/lastschrift",
                    "ref": run.pk,
                }
            )
    return items


def incoming_tasks(org: Organization, perms: set[str]) -> list[dict]:
    """Eingegangene Rechnungen, die noch geprüft werden müssen (Menüprüfung 2, N-03)."""
    from billing.models import IncomingInvoice

    if FINANCE_EDIT not in perms or not module_on(org, "finance"):
        return []
    pending = IncomingInvoice.objects.filter(organization=org, status="review")
    n = pending.count()
    if not n:
        return []
    first = pending.order_by("created_at").values_list("created_at", flat=True).first()
    return [
        {
            "kind": "incoming_review",
            "area": "finance",
            "kind_label": gettext("Rechnungseingang"),
            "title": ngettext(
                "{n} eingegangene Rechnung zu prüfen", "{n} eingegangene Rechnungen zu prüfen", n
            ).format(n=n),
            "detail": gettext("älteste vom {date}").format(
                date=date_format(
                    timezone.localtime(first).date(), "SHORT_DATE_FORMAT", use_l10n=True
                )
            ),
            "created_at": first,
            "link": "/finanzen/rechnungen/eingang",
        }
    ]


def register() -> None:
    open_tasks.register("billing", 60, "finance", billing_tasks)
    open_tasks.register("billing.incoming", 61, "finance", incoming_tasks)
