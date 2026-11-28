"""Wiederherstellung eines Kontos durch die Verwaltung: eingehende Anmeldeverknüpfungen
anderer Instanzen entfernen."""


def _on_links_revoked(sender, user, recovery=False, **kwargs):
    if not recovery:
        return
    from .models import LoginLink

    LoginLink.objects.filter(user=user).delete()


def connect() -> None:
    from accounts.signals import links_revoked

    links_revoked.connect(_on_links_revoked, dispatch_uid="peering-links-revoked")
