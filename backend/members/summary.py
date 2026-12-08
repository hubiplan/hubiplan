"""Kurzüberblick „Auf einen Blick“ in der Mitgliedsakte (Konzept S-03, Schritt A3).

Jeder Teil steht nur drin, wenn das Modul an ist und die Person das Recht für den
zugehörigen Reiter hat; sonst ist er ``None``. So verrät die Akte nichts, was der
Reiter selbst nicht zeigen würde.
"""

from __future__ import annotations

from decimal import Decimal

from django.db.models import F, Sum
from django.db.models.functions import Greatest
from django.utils import timezone

from access.catalog import BILLING_VIEW, LOGINS_VIEW
from access.modules import module_on
from accounts.mfa_policy import has_mfa

from .models import Membership


def member_summary(membership: Membership, org, permissions: set[str]) -> dict:
    return {
        "invoices": _invoices(membership, org, permissions),
        "account": _account(membership, permissions),
    }


def _invoices(membership: Membership, org, permissions: set[str]) -> dict | None:
    if not module_on(org, "billing") or BILLING_VIEW not in permissions:
        return None
    # Nur Rechnungen an das Mitglied selbst; Sammelrechnungen einer Untereinheit zahlt diese.
    # Über die Rückrichtung, damit die Mitgliederverwaltung ``billing`` nicht importiert.
    invoices = membership.invoices
    open_qs = invoices.filter(organization=org, status=invoices.model.Status.OPEN)
    rest = Greatest(F("total") - F("paid") - F("prepaid"), Decimal("0.00"))
    total = open_qs.aggregate(s=Sum(rest))["s"] or Decimal("0.00")
    return {
        "open": open_qs.count(),
        "open_amount": f"{total:.2f}",
        "overdue": open_qs.filter(due_date__lt=timezone.localdate()).count(),
    }


def _account(membership: Membership, permissions: set[str]) -> dict | None:
    # Organisationen haben Zugänge je Ansprechpartner; die stehen im Reiter selbst
    if LOGINS_VIEW not in permissions or membership.person.is_organization:
        return None

    access = membership.portal_accesses.filter(contact_person=None).select_related("user").first()
    if access is None:
        return {"has_access": False, "last_login": None, "mfa": False, "app": False}
    user = access.user
    return {
        "has_access": True,
        "last_login": user.last_login,
        "mfa": has_mfa(user),
        "app": user.devices.filter(revoked_at__isnull=True).exists(),
    }
