"""Geprüftes Designpaket einspielen: anlegen oder ersetzen, ohne HTTP."""

from __future__ import annotations

from collections.abc import Iterator
from contextlib import contextmanager

from core.tenancy import rls_bypass


@contextmanager
def installation_write(needed: bool) -> Iterator[None]:
    """Paket der Installation schreiben; nur nach ``require_admin`` aufrufen."""
    if not needed:
        yield
        return
    with rls_bypass():
        yield


def summary(package, existing, for_unit: bool) -> dict:
    """Was das Paket enthält, für die Vorschau vor dem Einspielen."""
    return {
        "key": package.key,
        "label": package.label,
        "label_en": package.label_en,
        "hint": package.hint,
        "sketch": package.sketch_like,
        "roles": sorted(package.roles),
        "templates": sorted(package.templates),
        "css_bytes": len(package.css.encode()),
        "warnings": package.warnings,
        "source": package.source,
        "exists": existing is not None,
        "scope": "unit" if for_unit else "installation",
    }


def install(org, user, website, package, existing, owner, for_unit: bool):
    """Paket speichern, der Webseite freigeben und die Farbzuordnung der Quelle übernehmen.

    Rückgabe: das Paket und ``"create"`` oder ``"update"``."""
    from audit.log import record

    from .models import DesignPackage

    fields = {
        "label": package.label,
        "label_en": package.label_en,
        "hint": package.hint,
        "hint_en": package.hint_en,
        "roles": package.roles,
        "sketch_like": package.sketch_like,
        "css": package.css,
        "templates": package.templates,
        "content_hash": package.content_hash,
    }
    # Pakete der Installation (ohne Einheit) schreibt die Datenbank nur am Zeilenschutz
    # vorbei; hier dürfen das nur Plattformverwalter (Sicherheitsprüfung 29.11.2026, M-10)
    with installation_write(owner is None):
        if existing is None:
            obj = DesignPackage.objects.create(
                key=package.key, organization=owner, created_by=user, **fields
            )
            action = "create"
        else:
            obj = existing
            for k, v in fields.items():
                setattr(obj, k, v)
            obj.save()
            action = "update"
    obj.websites.add(website)
    # Aus einem Standarddesign exportiert: dessen Farbzuordnung dieser Webseite übernehmen
    # (das alte Klassisch sieht als „Hubertus“ genauso aus)
    roles = dict(website.color_roles or {})
    if package.source and package.source in roles and obj.key not in roles:
        roles[obj.key] = roles[package.source]
        website.color_roles = roles
        website.save(update_fields=["color_roles"])
    record(
        org,
        user,
        action,
        obj,
        {
            "Designpaket": [
                None,
                f"{obj.label} ({obj.key}), "
                + ("nur für diese Einheit" if for_unit else "freigegeben für diese Webseite"),
            ]
        },
    )
    return obj, action
