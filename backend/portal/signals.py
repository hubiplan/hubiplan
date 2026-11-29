"""Offene Anmeldelinks entwerten, wenn sich am Konto etwas Sicherheitsrelevantes ändert."""


def _on_links_revoked(sender, user, now, **kwargs):
    from .models import LoginLink

    LoginLink.objects.filter(user=user, used_at__isnull=True).update(used_at=now)


def connect() -> None:
    from accounts.signals import links_revoked

    links_revoked.connect(_on_links_revoked, dispatch_uid="portal-links-revoked")


def access_org_ids(user):
    """Einheiten, in denen das Konto einen Zugang zum Mitgliederbereich hat."""
    from .models import PortalAccess

    return PortalAccess.objects.filter(user=user).values_list("organization_id", flat=True)


def access_user_ids():
    """Konten mit Zugang zum Mitgliederbereich (Abfrage für ``pk__in``)."""
    from .models import PortalAccess

    return PortalAccess.objects.values("user_id")


def access_unit(access_id):
    """Einheit eines Zugangs zum Mitgliederbereich (für die Modulsperre der Pfade)."""
    from .models import PortalAccess

    access = PortalAccess.objects.select_related("organization").filter(pk=access_id).first()
    return access.organization if access else None


def office_clubs(user, rights_only):
    """Vereine, in denen das Konto über ein Amt in einer Untereinheit arbeitet."""
    from .services import department_contexts

    return [
        ctx.club for ctx in department_contexts(user).values() if ctx.permissions or not rights_only
    ]
