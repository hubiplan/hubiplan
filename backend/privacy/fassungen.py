"""Freigabe und Fassungen des Datenschutzkonzepts (Datenschutzkonzept Stufe 4).

Freigeben dürfen nur Personen, die den Verein nach § 26 BGB vertreten (Rolle mit „vertritt die
Einheit“), mit eingerichteter Zwei-Faktor-Anmeldung und frischer Bestätigung. Bei der Freigabe
entsteht das Gesamt-PDF, das unverändert mit Prüfsumme aufbewahrt wird (drei Jahre, die jüngste
Fassung immer).

Der Fingerabdruck fasst zusammen, woraus das Konzept besteht: Verantwortlicher, Verzeichnis mit
Empfängern und Fristen, Auftragsverarbeiter, Maßnahmen-Freitext und Rechte je Rolle. Gemessene
Werte, die sich täglich ändern (letzte Sicherung, letzter Löschlauf), gehören nicht dazu.
"""

from __future__ import annotations

import datetime
import hashlib
import json

from django.core.cache import cache
from django.db import transaction
from django.utils import timezone, translation

from access.models import RoleAssignment
from accounts.mfa_policy import has_mfa
from core.tenancy import rls_bypass

from . import konzept, services
from .models import ConceptVersion
from .report import concept_pdf

KEEP_YEARS = 3
CACHE_SECONDS = 10 * 60
_ROW_FIELDS = (
    "key",
    "title",
    "purpose",
    "legal_basis",
    "subjects",
    "categories",
    "recipients",
    "third_country",
    "retention",
)


def _cache_key(org) -> str:
    return f"privacy:fingerprint:{org.pk}"


def facts(org) -> dict:
    """Die Angaben, aus denen der Fingerabdruck entsteht (immer auf Deutsch, damit die
    Sprache der Anfrage ihn nicht ändert)."""

    with translation.override("de"):
        settings = services.settings_for(org)
        rows = services.activities(org, settings, with_hidden=False)
        rights = konzept.rights_matrix(org)
        return {
            "controller": services.controller(org),
            "dpo": [settings.dpo_name, settings.dpo_contact],
            "hoster": settings.hoster,
            "toms": settings.toms,
            "activities": [[r.get(f) or "" for f in _ROW_FIELDS] for r in rows],
            "processors": [
                [p["name"], (p["agreement"] or {}).get("start") or ""]
                for p in services.processors(org)
            ],
            "rights": [[r["name"], sorted(r["levels"].items())] for r in rights["roles"]],
        }


def fingerprint(org, *, fresh: bool = False) -> str:
    key = _cache_key(org)
    if not fresh:
        hit = cache.get(key)
        if hit:
            return hit
    text = json.dumps(facts(org), ensure_ascii=False, sort_keys=True, default=str)
    value = hashlib.sha256(text.encode()).hexdigest()
    cache.set(key, value, CACHE_SECONDS)
    return value


def latest(org) -> ConceptVersion | None:
    return ConceptVersion.objects.filter(organization=org).defer("pdf").first()


def represents(user, org) -> bool:
    return (
        RoleAssignment.objects.active()
        .filter(organization=org, user=user, role__represents=True)
        .exists()
    )


def can_approve(user, org) -> bool:
    return represents(user, org) and has_mfa(user)


def version_data(v: ConceptVersion) -> dict:
    return {
        "id": v.pk,
        "number": v.number,
        "approved_at": v.approved_at.isoformat(),
        "approved_by": v.approved_by_name,
        "checksum": v.checksum,
    }


@transaction.atomic
def approve(org, user) -> ConceptVersion:
    """Neue Fassung freigeben: PDF erzeugen und mit Prüfsumme ablegen."""

    last = ConceptVersion.objects.select_for_update().filter(organization=org).first()
    number = (last.number if last else 0) + 1
    now = timezone.now()
    name = user.get_full_name() or user.email
    pdf = concept_pdf(org, approval={"number": number, "at": now, "by": name})
    version = ConceptVersion.objects.create(
        organization=org,
        number=number,
        fingerprint=fingerprint(org, fresh=True),
        approved_at=now,
        approved_by=user,
        approved_by_name=name,
        pdf=pdf,
        checksum=hashlib.sha256(pdf).hexdigest(),
    )
    return version


def purge_old(now: datetime.datetime | None = None) -> int:
    """Fassungen älter als drei Jahre löschen; die jüngste je Einheit bleibt."""

    now = now or timezone.now()
    cut = now - datetime.timedelta(days=365 * KEEP_YEARS + 1)
    removed = 0
    with rls_bypass():
        newest = {}
        for org_id, number in ConceptVersion.objects.order_by().values_list(
            "organization_id", "number"
        ):
            newest[org_id] = max(number, newest.get(org_id, 0))
        for v in ConceptVersion.objects.filter(approved_at__lt=cut).only(
            "pk", "organization_id", "number"
        ):
            if v.number != newest.get(v.organization_id):
                v.delete()
                removed += 1
    return removed
