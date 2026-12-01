"""Rundschreiben aus einem Termin: Berechtigung, Text und Anhänge übernehmen."""

from __future__ import annotations

from django.utils import timezone

from core.tenancy import rls_bypass
from organizations.models import Organization

from .models import MAX_ATTACHMENT_BYTES, MAX_ATTACHMENTS, Circular, CircularAttachment


def event_text(event, reminder: bool = False) -> tuple[str, str]:
    """Betreff und Text für ein Rundschreiben zu einem Termin (Vereinssprache).

    ``reminder``: Erinnerung an alle, die noch nicht (sicher) geantwortet haben."""
    from events import maps
    from events.notify import when

    start = timezone.localtime(event.starts_at)
    subject = f"{event.title} am {start:%d.%m.%Y}"
    intro = f"wir laden dich herzlich ein: **{event.title}**"
    if reminder:
        subject = f"Erinnerung: {subject}"
        intro = f"von dir fehlt uns noch eine Rückmeldung zu **{event.title}**."
    subject = subject[:200]
    lines = ["Hallo {Vorname},", "", intro, ""]
    lines.append(f"- Wann: {when(event)}")
    if event.location or event.address:
        lines.append(f"- Wo: {', '.join(x for x in (event.location, event.address) if x)}")
    if event.directions.strip():
        lines.append(f"- Anfahrt: {event.directions.strip()}")
    found = maps.for_event(event)
    if found:
        lines.append(f"- Route: [OpenStreetMap]({found['osm']}) · [Google Maps]({found['google']})")
    if event.description.strip():
        lines += ["", event.description.strip()[:5000]]
    if event.programme.strip():
        lines += ["", "**Ablauf**", event.programme.strip()[:5000]]
    if event.rsvp_enabled:
        lines.append("")
        if event.rsvp_deadline:
            deadline = timezone.localtime(event.rsvp_deadline)
            lines.append(f"Bitte gib bis {deadline:%d.%m.%Y} Bescheid, ob du kommst.")
        else:
            lines.append("Bitte gib Bescheid, ob du kommst.")
    return subject, "\n".join(lines)


def copy_event_attachments(event, circular: Circular) -> list[str]:
    """PDF-Anhänge des Termins übernehmen; gibt die nicht übernommenen Namen zurück."""
    from django.core.files.base import ContentFile

    skipped: list[str] = []
    total = 0
    count = 0
    from events import attachments as event_attachments

    for src in event.attachments.all():
        found = event_attachments.file_of(src)
        if found is None:  # verknüpftes Dokument nicht mehr in der Ablage
            continue
        file, name, content_type, size = found
        is_pdf = content_type == "application/pdf"
        fits = (
            count < MAX_ATTACHMENTS
            and size <= MAX_ATTACHMENT_BYTES
            and total + size <= 2 * MAX_ATTACHMENT_BYTES
        )
        if not (is_pdf and fits):
            skipped.append(name)
            continue
        with rls_bypass(), file.open("rb") as handle:
            content = handle.read()
        att = CircularAttachment(circular=circular, name=name[:200], size=len(content))
        att.file.save(_safe_name(name), ContentFile(content), save=False)
        att.save()
        from core import virenscan

        with rls_bypass():
            held = virenscan.scan_state(file)
        if held:
            # Original noch gesperrt: die Kopie auch (Gesamtaudit 10.11., Fachfrage 2)
            virenscan.hold(att.file.name, circular.organization_id, name)
        total += size
        count += 1
    return skipped


def can_circulate(event) -> bool:
    """Ein Rundschreiben an die Eingeladenen gibt es bei Terminen eines Vereins."""
    from events.models import Event

    return (
        event.organization.type == Organization.Type.CLUB
        and event.visibility != Event.Visibility.BOARD
        and not event.remote_uid
    )


def _safe_name(name: str) -> str:
    name = name.rsplit("/", 1)[-1].rsplit("\\", 1)[-1]
    keep = "".join(c if c.isalnum() or c in ".-_" else "_" for c in name)
    return keep[-80:] or "anhang.pdf"
