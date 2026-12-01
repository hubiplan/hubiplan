"""Notenbestand, Dokumentenrechte, Programm und Vorbereitung."""

from collections import Counter

from django.db.models import F, Sum
from django.utils.translation import gettext
from rest_framework import serializers

from documents import services as documents
from documents.models import Document
from documents.notation import find_part

from .instrument_list import InstrumentField, key
from .models import Arrangement, Piece, ProgramEntry, ScoreDocument, ScorePart
from .serializers import ScopedSerializer


def visible_documents(view):
    if "docs.view" not in view.org_permissions:
        return Document.objects.none()
    folders = documents.org_viewer(view.org, view.org_permissions).all_folders()
    return Document.objects.filter(organization=view.org, folder__in=folders, deleted_at=None)


class MusicPieceSerializer(ScopedSerializer):
    class Meta:
        model = Piece
        fields = ["id", "title", "composer", "on_website"]


class MusicArrangementSerializer(ScopedSerializer):
    duration_seconds = serializers.IntegerField(min_value=0, max_value=86400)

    class Meta:
        model = Arrangement
        fields = [
            "id",
            "piece",
            "name",
            "arranger",
            "publisher",
            "duration_seconds",
            "difficulty",
            "ensemble",
            "license_note",
            "active",
        ]


class MusicScorePartSerializer(ScopedSerializer):
    kind = serializers.ChoiceField(choices=["part", "score"])
    paper_format = serializers.ChoiceField(choices=["concert", "march"])
    required_players = serializers.IntegerField(min_value=0, max_value=500)
    copies = serializers.IntegerField(min_value=0, max_value=10000)
    instrument = InstrumentField()

    class Meta:
        model = ScorePart
        fields = [
            "id",
            "arrangement",
            "instrument",
            "register",
            "kind",
            "paper_format",
            "required_players",
            "copies",
            "location",
        ]

    def validate(self, attrs):
        attrs = super().validate(attrs)
        if self.instance:
            outstanding = (
                self.instance.loans.aggregate(n=Sum(F("quantity") - F("returned")))["n"] or 0
            )
            if attrs.get("copies", self.instance.copies) < outstanding or (
                outstanding
                and any(
                    k in attrs and attrs[k] != getattr(self.instance, k)
                    for k in ("arrangement", "instrument", "register", "kind", "paper_format")
                )
            ):
                raise serializers.ValidationError(
                    gettext(
                        "Bitte zuerst ausgegebene Noten zurücknehmen; der Bestand darf "
                        "ausstehende Ausgaben nicht unterschreiten."
                    )
                )
        return attrs


class MusicScoreDocumentSerializer(ScopedSerializer):
    title = serializers.CharField(source="document.title", read_only=True)

    class Meta:
        model = ScoreDocument
        fields = [
            "id",
            "arrangement",
            "part",
            "document",
            "title",
            "usage_note",
            "position",
            "notation_part",
        ]

    def get_fields(self):
        fields = super().get_fields()
        view = self.context.get("view")
        fields["document"].queryset = (
            visible_documents(view) if getattr(view, "org", None) else Document.objects.none()
        )
        return fields

    def validate(self, attrs):
        attrs = super().validate(attrs)
        arrangement = attrs.get("arrangement", getattr(self.instance, "arrangement", None))
        part = attrs.get("part", getattr(self.instance, "part", None))
        if part and part.arrangement_id != arrangement.pk:
            raise serializers.ValidationError(
                gettext("Die Stimme gehört zu einem anderen Arrangement.")
            )
        document = attrs.get("document", getattr(self.instance, "document", None))
        if document is None:
            raise serializers.ValidationError(
                gettext("Bitte eine zugängliche Notenunterlage wählen.")
            )
        wanted = attrs.get("notation_part", getattr(self.instance, "notation_part", "")).strip()
        attrs["notation_part"] = wanted
        info = notation_info(document)
        if wanted and info is not None and not find_part(info["parts"], wanted):
            raise serializers.ValidationError(
                {
                    "notation_part": gettext(
                        "Diese Stimme gibt es in der Notendatei nicht. Vorhanden: {parts}"
                    ).format(parts=", ".join(p["name"] or p["id"] for p in info["parts"]))
                }
            )
        return attrs


def notation_info(document):
    """Titel, Komponist und Stimmen der neuesten Fassung, wenn sie MusicXML ist."""
    from django.core.exceptions import ValidationError as DjangoValidationError

    from documents import notation

    version = document.versions.order_by("-uploaded_at", "-pk").first()
    if version is None or version.content_type not in (notation.MUSICXML, notation.MXL):
        return None
    from core import virenscan

    try:
        virenscan.ensure_released(version.file)
        with version.file.open("rb") as fh:
            return notation.musicxml_info(notation.text_of(fh.read(), version.content_type))
    except (DjangoValidationError, virenscan.Quarantined, virenscan.Infected):
        return None


def voice(instrument, register):
    # Instrument wie in der Instrumentenliste verglichen („Saxophon“ = „Saxofon“)
    return key(instrument), register.strip().casefold()


def program_data(performance, loan_balances=None):
    positions = performance.positions.all()
    planned = Counter()
    accepted = Counter()
    for p in positions:
        planned[voice(p.instrument, p.register)] += p.required
    assignments = (
        performance._prefetched_objects_cache.get("assignments")
        if hasattr(performance, "_prefetched_objects_cache")
        else None
    )
    if assignments is None:
        assignments = list(performance.assignments.select_related("musician", "position"))
    held_by = {
        a.musician_id
        for a in assignments
        if a.status in ["pending", "accepted"] and a.musician.active
    }
    for a in assignments:
        if a.status == "accepted" and a.musician.active:
            accepted[voice(a.position.instrument, a.position.register)] += 1
    entries, preparation = [], []
    seen = set()
    program_entries = (
        performance._prefetched_objects_cache.get("program_entries")
        if hasattr(performance, "_prefetched_objects_cache")
        else None
    )
    if program_entries is None:
        program_entries = performance.program_entries.select_related("arrangement__piece")
    for entry in program_entries:
        arrangement = entry.arrangement
        duration = (
            entry.duration_seconds
            if entry.duration_seconds is not None
            else arrangement.duration_seconds
            if arrangement
            else 0
        )
        entries.append(
            {
                "id": entry.pk,
                "position": entry.position,
                "kind": entry.kind,
                "arrangement": entry.arrangement_id,
                "title": arrangement.piece.title if arrangement else gettext("Pause"),
                "arrangement_name": arrangement.name if arrangement else "",
                "duration_seconds": entry.duration_seconds,
                "effective_seconds": duration,
                "paper_format": entry.paper_format,
                "note": entry.note,
            }
        )
        if not arrangement or (arrangement.pk, entry.paper_format) in seen:
            continue
        seen.add((arrangement.pk, entry.paper_format))
        groups = {}
        for part in arrangement.parts.all():
            key = (*voice(part.instrument, part.register), part.kind)
            row = groups.setdefault(
                key,
                {
                    "instrument": part.instrument,
                    "register": part.register,
                    "kind": part.kind,
                    "required": 0,
                    "copies": 0,
                    "locations": [],
                },
            )
            row["required"] = max(
                row["required"], part.required_players if part.kind == "part" else 1
            )
            if part.paper_format == entry.paper_format:
                loaned = (
                    sum(loan_balances.get(part.pk, {}).values())
                    if loan_balances is not None
                    else part.loans.aggregate(n=Sum(F("quantity") - F("returned")))["n"] or 0
                )
                held = (
                    sum(
                        quantity
                        for musician, quantity in loan_balances.get(part.pk, {}).items()
                        if musician in held_by
                    )
                    if loan_balances is not None
                    else (
                        part.loans.filter(
                            musician__assignment__performance=performance,
                            musician__assignment__status__in=["pending", "accepted"],
                            musician__active=True,
                        ).aggregate(n=Sum(F("quantity") - F("returned")))["n"]
                        or 0
                    )
                )
                row.setdefault("loaned", 0)
                row.setdefault("held", 0)
                row["loaned"] += loaned
                row["held"] += held
                row["copies"] += part.copies
                if part.location:
                    row["locations"].append(part.location)
        checks = []
        for key, row in groups.items():
            count = accepted[key[:2]] if row["kind"] == "part" else 0
            plan = planned[key[:2]] if row["kind"] == "part" else 0
            need = max(row["required"], plan, count)
            checks.append(
                {
                    **row,
                    "planned": plan,
                    "accepted": count,
                    "missing_players": max(0, row["required"] - count)
                    if row["kind"] == "part"
                    else 0,
                    "missing_planned": max(0, row["required"] - plan)
                    if row["kind"] == "part"
                    else 0,
                    "needed_copies": need,
                    "loaned": row.get("loaned", 0),
                    "available": row["copies"] - row.get("loaned", 0),
                    "held": row.get("held", 0),
                    "missing_copies": max(
                        0, need - row["copies"] + row.get("loaned", 0) - row.get("held", 0)
                    ),
                }
            )
        preparation.append(
            {
                "arrangement": arrangement.pk,
                "name": arrangement.name,
                "title": arrangement.piece.title,
                "paper_format": entry.paper_format,
                "active": arrangement.active,
                "license_note": arrangement.license_note,
                "missing_specification": not any(
                    r["kind"] == "part" and r["required"] for r in checks
                ),
                "voices": checks,
            }
        )
    return {
        "entries": entries,
        "preparation": preparation,
        "total_seconds": sum(e["effective_seconds"] for e in entries),
        "regular_seconds": sum(e["effective_seconds"] for e in entries if e["kind"] != "encore"),
        "encore_seconds": sum(e["effective_seconds"] for e in entries if e["kind"] == "encore"),
    }


class ProgramInput(serializers.Serializer):
    id = serializers.IntegerField(min_value=1, required=False)
    arrangement = serializers.IntegerField(min_value=1, allow_null=True)
    kind = serializers.ChoiceField(choices=["piece", "pause", "encore"])
    duration_seconds = serializers.IntegerField(min_value=0, max_value=86400, allow_null=True)
    paper_format = serializers.ChoiceField(choices=["concert", "march"])
    note = serializers.CharField(max_length=500, allow_blank=True, default="")


def change_program(org, user, performance, action: str, data) -> None:
    """Programm eines Auftritts ändern: Punkt speichern, löschen oder alle neu ordnen."""
    from django.shortcuts import get_object_or_404

    from audit.log import record

    entries = performance.program_entries
    if action == "reorder":
        ids = serializers.ListField(
            child=serializers.IntegerField(min_value=1), max_length=1000
        ).run_validation(data.get("ids"))
        if len(set(ids)) != len(ids) or set(ids) != set(entries.values_list("pk", flat=True)):
            raise serializers.ValidationError(
                gettext("Bitte alle Programmpunkte genau einmal anordnen.")
            )
        for index, entry_id in enumerate(ids, 1):
            entries.filter(pk=entry_id).update(position=index)
        record(org, user, "update", performance, {"Programmreihenfolge": [None, ids]})
    elif action == "delete":
        entry_id = serializers.IntegerField(min_value=1).run_validation(data.get("id"))
        entry = get_object_or_404(entries, pk=entry_id)
        record(org, user, "delete", entry, {"Programmpunkt": [entry.pk, None]})
        entry.delete()
    elif action == "save":
        serializer = ProgramInput(data=data)
        serializer.is_valid(raise_exception=True)
        values = dict(serializer.validated_data)
        entry_id = values.pop("id", None)
        arrangement_id = values.pop("arrangement")
        if (values["kind"] == "pause") != (arrangement_id is None) or (
            values["kind"] == "pause" and values["duration_seconds"] is None
        ):
            raise serializers.ValidationError(
                gettext("Stücke benötigen ein Arrangement, Pausen eine Dauer.")
            )
        arrangement = (
            get_object_or_404(Arrangement, organization=org, pk=arrangement_id)
            if arrangement_id
            else None
        )
        if arrangement and not arrangement.active:
            raise serializers.ValidationError(gettext("Dieses Arrangement ist archiviert."))
        entry = (
            get_object_or_404(entries, pk=entry_id)
            if entry_id
            else ProgramEntry(
                organization=org, performance=performance, position=entries.count() + 1
            )
        )
        for key, value in values.items():
            setattr(entry, key, value)
        entry.arrangement = arrangement
        entry.save()
        record(
            org,
            user,
            "update" if entry_id else "create",
            entry,
            {"Programmpunkt": [None, {**values, "arrangement": arrangement_id}]},
        )
    else:
        raise serializers.ValidationError(gettext("Unbekannte Programmänderung."))
    for index, entry in enumerate(entries.all(), 1):
        if entry.position != index:
            entries.filter(pk=entry.pk).update(position=index)


def issue(org, user, part, musician, quantity: int, due):
    """Notenexemplare an eine Musikerin oder einen Musiker ausgeben."""
    from audit.log import record

    from .models import ScoreLoan

    row = ScoreLoan.objects.create(
        organization=org, part=part, musician=musician, quantity=quantity, due_on=due
    )
    record(org, user, "create", row, {"Notenausgabe": [None, quantity]})
    return row


def take_back(org, user, row, quantity: int) -> None:
    """Rückgabe von Notenexemplaren buchen."""
    from audit.log import record

    from .models import ScoreReturn

    ScoreReturn.objects.create(organization=org, loan=row, quantity=quantity)
    row.returned += quantity
    row.save(update_fields=["returned"])
    record(org, user, "update", row, {"Notenrückgabe": [None, quantity]})
