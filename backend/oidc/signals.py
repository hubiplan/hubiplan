"""Ändern sich Rollen, Ämter, Mitgliederzugang oder Konto, die Nextcloud-Konten abgleichen.

Nur wenn der Benutzer ein über HUBIplan angemeldetes Konto bei einem Dienst mit „Konten
automatisch deaktivieren“ oder „Gruppen laufend abgleichen“ hat; sonst passiert nichts. Der
Abgleich läuft nach dem Speichern als Hintergrundauftrag.
"""

from __future__ import annotations

from django.db import transaction
from django.db.models import Q
from django.db.models.signals import post_delete, post_save
from django.dispatch import receiver

from access.models import RoleAssignment
from accounts.models import User
from accounts.signals import account_deleting
from core.tenancy import rls_bypass
from memberaccess.models import PortalAccess
from members.models import DepartmentMembership, DepartmentRoleHolder, MembershipPeriod

from .models import Account


def _queue(user_ids: set[int]) -> None:
    user_ids.discard(None)
    if not user_ids:
        return
    with rls_bypass():
        known = set(
            Account.objects.filter(user_id__in=user_ids)
            .filter(Q(client__manage_accounts=True) | Q(client__sync_groups=True))
            .values_list("user_id", flat=True)
        )
    for user_id in known:
        from .tasks import sync_user

        transaction.on_commit(lambda uid=user_id: sync_user.delay(uid))


def _users_of_membership(membership_id) -> set[int]:
    if not membership_id:
        return set()
    with rls_bypass():
        return set(
            PortalAccess.objects.filter(membership_id=membership_id).values_list(
                "user_id", flat=True
            )
        )


@receiver([post_save, post_delete], sender=RoleAssignment)
@receiver([post_save, post_delete], sender=DepartmentRoleHolder)
def _role_changed(sender, instance, **kwargs):
    users = {instance.user_id} | _users_of_membership(instance.membership_id)
    _queue(users)


@receiver([post_save, post_delete], sender=PortalAccess)
def _access_changed(sender, instance, **kwargs):
    _queue({instance.user_id})


@receiver([post_save, post_delete], sender=MembershipPeriod)
@receiver([post_save, post_delete], sender=DepartmentMembership)
def _period_changed(sender, instance, **kwargs):
    _queue(_users_of_membership(instance.membership_id))


@receiver(post_save, sender=User)
def _user_changed(sender, instance, update_fields=None, **kwargs):
    if update_fields is not None and "is_active" not in update_fields:
        return
    _queue({instance.pk})


def _disable_after_account_deleted(sender, user, **kwargs):
    """Konto wird gelöscht: seine Nextcloud-Konten danach deaktivieren, wo der Dienst das darf
    („Konten automatisch deaktivieren“); sonst bleibt es Sache der Nextcloud-Verwaltung."""
    import logging

    pending = list(
        Account.objects.filter(
            user=user, client__manage_accounts=True, client__is_active=True
        ).values_list("client_id", "nc_user")
    )
    if not pending:
        return

    def start():
        from .tasks import disable_deleted

        for client_id, nc_user in pending:
            try:
                disable_deleted.delay(client_id, nc_user)
            except Exception:  # noqa: BLE001 – das Löschen ist geschehen
                logging.getLogger(__name__).exception(
                    "Deaktivieren in Nextcloud nicht angestoßen (Dienst %s)", client_id
                )

    transaction.on_commit(start)


account_deleting.connect(_disable_after_account_deleted, dispatch_uid="oidc_account_deleting")


def access_org_ids(user):
    """Einheiten, bei deren Diensten das Konto angemeldet ist."""
    from .models import Account

    return Account.objects.filter(user=user).values_list("client__organization_id", flat=True)
