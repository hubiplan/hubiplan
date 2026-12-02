"""Beitrag der Beitragsnachweise zur Auskunft nach Art. 15 DSGVO (``members/auskunft.py``)."""

from __future__ import annotations

from members import auskunft
from members.auskunft import Anfrage, dump, row

from .models import DiscountAssignment, FeeProof, ProofLink, ProofNotice


def teil(anfrage: Anfrage) -> dict[str, str | bytes]:
    files: dict[str, str | bytes] = {}
    membership = anfrage.membership
    files["beitragsnachweise.json"] = dump(
        {
            "ermaessigungen": [
                {
                    "ermaessigung": a.discount.name,
                    **row(a, {"discount", "organization", "membership", "created_by"}),
                }
                for a in DiscountAssignment.objects.filter(membership=membership).select_related(
                    "discount"
                )
            ],
            "nachweise": [
                {
                    "ermaessigung": q.discount.name,
                    **row(
                        q,
                        {"discount", "organization", "membership", "created_by", "reviewed_by"},
                    ),
                }
                for q in FeeProof.objects.filter(membership=membership).select_related("discount")
            ],
            "erinnerungen": [
                {"jahr": n.year, "art": n.kind, "verschickt": n.sent_at}
                for n in ProofNotice.objects.filter(membership=membership)
            ],
            "links": [
                {"jahr": link.year, "gueltig_bis": link.valid_until, "erstellt": link.created_at}
                for link in ProofLink.objects.filter(membership=membership)
            ],
        }
    )

    return files


def register() -> None:
    auskunft.register_part("feeproofs", teil)
