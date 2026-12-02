"""Beitrag des Verbunds zur Auskunft nach Art. 15 DSGVO (``members/auskunft.py``)."""

from __future__ import annotations

from django.db.models import Q

from members import auskunft
from members.auskunft import Anfrage, dump, rows
from members.models import TransferRequest

from .models import RemoteAccount, RemoteMember, RemoteTransfer


def konto(user, org_ids: list[int]) -> list[dict]:
    """Anmeldungen über andere HUBIplan-Instanzen."""
    return [
        {"instanz": r.peer.base_url, "angelegt": r.created_at, "zuletzt": r.last_used_at}
        for r in RemoteAccount.objects.filter(user=user).select_related("peer")
    ]


def teil(anfrage: Anfrage) -> dict[str, str | bytes]:
    files: dict[str, str | bytes] = {}
    membership = anfrage.membership
    mine = anfrage.mine
    person = anfrage.person
    org_ids = anfrage.org_ids
    files["verbund.json"] = dump(
        [
            {
                "gegenstelle": rm.coupling.peer.base_url,
                "einheit": str(rm.coupling.remote_uuid),
                "verbandsnummer": rm.number,
                "status": rm.get_status_display(),
                "stand": rm.updated_at,
            }
            for rm in RemoteMember.objects.filter(membership=membership).select_related(
                "coupling__peer"
            )
        ]
    )

    files["wechsel.json"] = dump(
        {
            "anfragen": rows(
                TransferRequest.objects.filter(person=person).filter(
                    Q(from_org_id__in=org_ids) | Q(to_org_id__in=org_ids)
                )
            ),
            "verbund": rows(RemoteTransfer.objects.filter(**mine), {"coupling", "transfer"}),
        }
    )
    return files


def register() -> None:
    auskunft.register_part("peering", teil)
    auskunft.register_account_part("andere_instanzen", konto)
