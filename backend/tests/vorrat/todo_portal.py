"""Gemeinsame Testvoraussetzungen, vorher in test_todo_portal.py."""

from core.tenancy import tenant_context
from memberaccess.models import PortalAccess
from tests.factories import make_member, make_user


def member(org, suffix="eins"):
    org.member_portal_enabled = True
    org.save(update_fields=["member_portal_enabled"])
    user = make_user(f"mitglied-{suffix}@example.org")
    membership = make_member(org, "Erika", suffix, user.email)
    with tenant_context(org.pk):
        access = PortalAccess.objects.create(organization=org, membership=membership, user=user)
    return user, access


def portal_url(access, pk=None):
    return f"/api/portal/{access.pk}/todos/" + (f"{pk}/" if pk else "")
