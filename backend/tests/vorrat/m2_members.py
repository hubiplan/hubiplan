"""Gemeinsame Testvoraussetzungen, vorher in test_m2_members.py."""

from core.tenancy import rls_bypass
from members.models import MemberType

JSON = "application/json"


# Testvorbereitung unter rls_bypass (Gesamtaudit 15.11., AZ-04)
@rls_bypass()
def make_types(org):
    return {
        "aktiv": MemberType.objects.create(organization=org, name="aktiv", active=True),
        "passiv": MemberType.objects.create(organization=org, name="passiv"),
        "foerder": MemberType.objects.create(
            organization=org, name="Fördermitglied", reported=False, counts_for_duration=False
        ),
    }


def person_data(**extra):
    data = {
        "last_name": "Muster",
        "first_name": "Erika",
        "birth_date": "1980-05-17",
        "email": "erika@example.org",
        "phone": "0123 456",
        "street": "Lindenweg 4",
        "postal_code": "12345",
        "city": "Musterstadt",
        "entry_date": "2015-03-01",
    }
    data.update(extra)
    return data


def admit(client, org, member_type, **extra):
    return client.post(
        f"/api/orgs/{org.pk}/members/admit/",
        person_data(member_type=member_type.pk, **extra),
        content_type=JSON,
    )
