"""Anmeldung der Belegung am Material (``materials.anschluesse``)."""

from __future__ import annotations


def validate_rules(data: dict) -> dict:
    from .rules import RulesInput

    form = RulesInput(data=data)
    form.is_valid(raise_exception=True)
    return dict(form.validated_data)


def register() -> None:
    from materials import anschluesse

    from .services import rebuild_for_item

    anschluesse.register_belegung(anschluesse.Belegung(validate_rules, rebuild_for_item))
