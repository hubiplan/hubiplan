"""Offene Anmeldelinks entwerten, wenn sich am Konto etwas Sicherheitsrelevantes ändert."""


def _on_links_revoked(sender, user, now, **kwargs):
    from .models import LoginLink

    LoginLink.objects.filter(user=user, used_at__isnull=True).update(used_at=now)


def connect() -> None:
    from accounts.signals import links_revoked

    links_revoked.connect(_on_links_revoked, dispatch_uid="portal-links-revoked")
