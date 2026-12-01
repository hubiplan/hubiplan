"""Einen Wettbewerb mit Programmen, Wertungen, Preisen, Mannschaften und Auszeichnungen kopieren."""

from __future__ import annotations

from .models import Award, Competition, Prize, Team


def copy_competition(org, src: Competition, date, title: str) -> Competition:
    """Kopie von ``src`` mit neuem Datum und Titel, ohne Starter und Ergebnisse."""
    comp = Competition.objects.create(
        organization=org,
        title=title,
        form=src.form,
        own=src.own,
        organizer=src.organizer,
        drop_out=src.drop_out,
        fixed_order=src.fixed_order,
        lots=src.lots,
        occasion=src.occasion,
        discipline=src.discipline,
        location=src.location,
        date=date,
        description=src.description,
        details=src.details,
        website=src.website,
        website_depth=src.website_depth,
        share_ranking=src.share_ranking,
        certificate_template=src.certificate_template,
        series=src.series,
    )
    program_mapping = {}
    for program in src.programs.all():
        old_id = program.pk
        program.pk = None
        program._state.adding = True
        program.competition = comp
        program.save()
        program_mapping[old_id] = program.pk
    mapping = {}
    for sc in src.scorings.order_by("sort_order", "pk"):
        old_pk, source_id = sc.pk, sc.source_id
        sc.pk = None
        sc.id = None
        sc._state.adding = True
        sc.competition = comp
        sc.program_id = program_mapping.get(sc.program_id)
        sc.source_id = mapping.get(source_id)
        sc.save()
        mapping[old_pk] = sc.pk
    for p in src.prizes.all():
        Prize.objects.create(
            organization=org,
            competition=comp,
            name=p.name,
            sort_order=p.sort_order,
            award=p.award,
        )
    for t in src.teams.all():
        Team.objects.create(
            organization=org, competition=comp, name=t.name, sort_order=t.sort_order
        )
    prize_map = {
        old.pk: new.pk for old, new in zip(src.prizes.all(), comp.prizes.all(), strict=False)
    }
    for a in src.awards.all():
        Award.objects.create(
            organization=org,
            competition=comp,
            scoring_id=mapping.get(a.scoring_id),
            prize_id=prize_map.get(a.prize_id),
            place_from=a.place_from,
            place_to=a.place_to,
            title=a.title,
            item=a.item,
            dignity_id=a.dignity_id,
            trophy_id=a.trophy_id,
            sort_order=a.sort_order,
        )
    return comp
