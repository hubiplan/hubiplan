"""Gemeinsame Testvoraussetzungen, vorher in test_organisationsmitglieder.py."""

JSON = "application/json"


def admit_org(client, org, member_type, **extra):
    data = {
        "kind": "organization",
        "last_name": "Musterbau GmbH",
        "name_suffix": "Niederlassung Musterstadt",
        "legal_form": "gmbh",
        "register": "Amtsgericht Musterstadt HRB 12345",
        "vat_id": "DE123456789",
        "website": "https://musterbau.example",
        "email": "info@musterbau.example",
        "street": "Musterstraße 1",
        "postal_code": "12345",
        "city": "Musterstadt",
        "member_type": member_type.pk,
        "entry_date": "2020-01-01",
    }
    data.update(extra)
    return client.post(f"/api/orgs/{org.pk}/members/admit/", data, content_type=JSON)
