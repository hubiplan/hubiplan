"""Die Serienvorlage gilt, bis ein Einzeltermin ein eigenes Programm erhält."""


def with_programs(queryset):
    return queryset.prefetch_related(
        "items__arrangement__piece", "programs__items__arrangement__piece"
    )


def content(source):
    return {
        "focus": source.focus,
        "items": [
            {
                "arrangement": item.arrangement_id,
                "title": item.arrangement.piece.title,
                "focus": item.focus,
            }
            for item in sorted(
                source.items.all(), key=lambda i: (getattr(i, "position", i.pk), i.pk)
            )
        ],
    }


def program_for(rehearsal, original_start):
    override = next(
        (p for p in rehearsal.programs.all() if p.original_start == original_start), None
    )
    return {
        **content(override if override is not None else rehearsal),
        "overridden": override is not None,
    }


def set_program(org, user, rehearsal, original, scope: str, values: dict | None) -> None:
    """Probenprogramm speichern: für die Serie, für einen Termin oder zurück zur Vorlage.

    ``values`` (Schwerpunkt und Stücke) sind bereits geprüft; bei ``inherit`` entfallen sie."""
    from rest_framework.exceptions import NotFound

    from audit.log import record

    from .models import (
        Arrangement,
        RehearsalItem,
        RehearsalProgram,
        RehearsalProgramItem,
    )

    if scope == "inherit":
        RehearsalProgram.objects.filter(rehearsal=rehearsal, original_start=original).delete()
    else:
        # Alle Verweise vor dem ersten Schreiben im eigenen Mandanten auflösen.
        arrangements = {
            a.pk: a
            for a in Arrangement.objects.filter(
                organization=org,
                pk__in=[i["arrangement"] for i in values["items"]],
            )
        }
        if any(i["arrangement"] not in arrangements for i in values["items"]):
            raise NotFound()
        if scope == "series":
            rehearsal.focus = values["focus"]
            rehearsal.save(update_fields=["focus"])
            rehearsal.items.all().delete()
            for item in values["items"]:
                RehearsalItem.objects.create(
                    organization=org,
                    rehearsal=rehearsal,
                    arrangement=arrangements[item["arrangement"]],
                    focus=item["focus"],
                )
        else:
            program, _ = RehearsalProgram.objects.update_or_create(
                organization=org,
                rehearsal=rehearsal,
                original_start=original,
                defaults={"focus": values["focus"]},
            )
            program.items.all().delete()
            for position, item in enumerate(values["items"], 1):
                RehearsalProgramItem.objects.create(
                    organization=org,
                    program=program,
                    position=position,
                    arrangement=arrangements[item["arrangement"]],
                    focus=item["focus"],
                )
    record(
        org,
        user,
        "update",
        rehearsal,
        {"Probenprogramm": [None, {"original_start": original.isoformat(), "scope": scope}]},
    )
