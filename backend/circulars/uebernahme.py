"""Vereinsübernahme: Besonderheiten der Rundschreiben (core/uebernahme.py)."""

from django.core.exceptions import ValidationError
from django.utils.translation import gettext
from rest_framework import serializers

from core import uebernahme

from . import inbound
from .models import LOCAL_PART_MAX


def fix_mailing_list(obj) -> None:
    """Adressen von Verteilern sind auf der ganzen Instanz eindeutig. Ist eine am Ziel schon
    vergeben oder ungültig, bekommt der Verteiler eine freie und bleibt aus, bis jemand
    die Adresse geprüft hat."""

    def free(value) -> str | None:
        try:
            return inbound.clean_local_part(value) if isinstance(value, str) else None
        except serializers.ValidationError:
            return None

    wanted = free(obj.local_part)
    if wanted is None:
        base = inbound.plain_local(obj.local_part if isinstance(obj.local_part, str) else "")
        if not inbound.LOCAL_RE.match(base) or ".." in base or base in inbound.RESERVED:
            base = "verteiler"
        base = base[: LOCAL_PART_MAX - 4].rstrip("._-") or "verteiler"
        wanted = next((c for n in range(2, 1000) if (c := free(f"{base}-{n}"))), None)
        if wanted is None:
            raise ValidationError(
                gettext("Für den Verteiler „{name}“ ist keine Adresse frei.").format(name=obj.name)
            )
        obj.is_active = False
    obj.local_part = wanted
    aliases = []
    for value in obj.aliases if isinstance(obj.aliases, list) else []:
        local = free(value)
        if local and local != wanted and local not in aliases:
            aliases.append(local)
    obj.aliases = aliases[: inbound.MAX_ALIASES]


def register() -> None:
    uebernahme.register(
        "circulars.mailinglist", nachbearbeiten=lambda obj, user: fix_mailing_list(obj)
    )
