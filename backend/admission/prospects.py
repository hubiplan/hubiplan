"""Interessenten und Probetraining (Lückenliste 09.12.2026, Punkt 4; docs/interessenten.md).

Wer zum Schnuppern kommt, trägt der Verein mit Einwilligung als Interessent ein: Kontakt,
Interesse, Probetermine. Am Vortag eines Probetermins erinnert eine Mail (wenn gewünscht). Wer
bleiben will, bekommt per Mail den Link zum Online-Antrag; ohne Online-Antrag nimmt der Verein ihn
wie gewohnt unter „Mitglied aufnehmen“ auf. Ohne Kontakt werden die Angaben nach
``PURGE_MONTHS`` gelöscht, mit Status „Mitglied geworden“ oder „kein Interesse mehr“ nach
``DONE_DAYS``.
"""

from __future__ import annotations

import datetime
import re

from dateutil.relativedelta import relativedelta
from django.db import transaction
from django.utils import timezone, translation
from django.utils.translation import gettext
from rest_framework.exceptions import ValidationError

from core.tenancy import rls_bypass, tenant_context
from organizations.addresses import base_url
from organizations.models import Department
from outbox.mail import send

from .models import ApplicationForm, Prospect

KIND = "interessent"
PURGE_MONTHS = 6
DONE_DAYS = 30
MAX_TRIALS = 20
LIST_LIMIT = 500
S = Prospect.Status
OPEN = (S.NEW, S.TRIAL, S.INVITED)
EMAIL = re.compile(r"^[^@\s]+@[^@\s]+\.[^@\s]+$")


def consent_text(org) -> str:
    """Wortlaut der Einwilligung, den der Verein der Person vorliest oder zeigt."""
    return gettext(
        "Ich bin einverstanden, dass {org} meine Angaben speichert, um mich zum Probetraining "
        "einzuladen, daran zu erinnern und mir die Mitgliedschaft anzubieten. Ohne Kontakt werden "
        "sie nach {months} Monaten gelöscht. Ich kann jederzeit widersprechen."
    ).format(org=org.name, months=PURGE_MONTHS)


def _today() -> datetime.date:
    return timezone.localdate()


def _text(value, limit: int) -> str:
    return " ".join(str(value or "").split())[:limit]


def _touch(p: Prospect) -> None:
    p.last_contact = _today()
    keep = DONE_DAYS if p.status in (S.JOINED, S.CLOSED) else None
    p.purge_after = (
        p.last_contact + datetime.timedelta(days=keep)
        if keep
        else p.last_contact + relativedelta(months=PURGE_MONTHS)
    )


def clean_data(data: dict, old: dict | None = None) -> dict:
    out = dict(old or {})
    for key, limit in (("first_name", 100), ("last_name", 100), ("phone", 50), ("note", 1000)):
        if key in data:
            out[key] = (
                str(data[key] or "").strip()[:limit] if key == "note" else _text(data[key], limit)
            )
    if "email" in data:
        email = _text(data["email"], 254).lower()
        if email and not EMAIL.match(email):
            raise ValidationError({"email": gettext("Bitte eine gültige E-Mail-Adresse angeben.")})
        out["email"] = email
    if "birth_year" in data:
        raw = str(data["birth_year"] or "").strip()
        year = int(raw) if raw.isdigit() else None
        if raw and (year is None or not 1900 <= year <= _today().year):
            raise ValidationError({"birth_year": gettext("Bitte ein Geburtsjahr angeben.")})
        out["birth_year"] = year
    if not (out.get("first_name") or out.get("last_name")):
        raise ValidationError({"last_name": gettext("Bitte einen Namen angeben.")})
    if not (out.get("email") or out.get("phone")):
        raise ValidationError({"email": gettext("Bitte eine E-Mail-Adresse oder Telefonnummer.")})
    return out


def _unit(org, value):
    if value in (None, "", "null"):
        return None
    try:
        return Department.objects.get(organization=org, pk=int(value))
    except (TypeError, ValueError, Department.DoesNotExist):
        raise ValidationError({"unit": gettext("Unbekannte Untereinheit.")}) from None


@transaction.atomic
def create(org, user, data: dict) -> Prospect:
    if data.get("consent") is not True:
        raise ValidationError(
            {"consent": gettext("Ohne Einwilligung darf der Verein die Angaben nicht speichern.")}
        )
    p = Prospect(
        organization=org,
        data=clean_data(data),
        interest=_text(data.get("interest"), 200),
        unit=_unit(org, data.get("unit")),
        remind=data.get("remind", True) is not False,
        consent={
            "text": consent_text(org),
            "at": timezone.now().isoformat(),
            "by": getattr(user, "email", ""),
        },
        created_by=user,
    )
    _touch(p)
    p.save()
    return p


@transaction.atomic
def update(p: Prospect, data: dict) -> Prospect:
    if "version" in data and str(data["version"]) != str(p.version):
        raise ValidationError(gettext("Jemand anderes hat den Eintrag inzwischen geändert."))
    p.data = clean_data(data, p.data)
    if "interest" in data:
        p.interest = _text(data["interest"], 200)
    if "unit" in data:
        p.unit = _unit(p.organization, data["unit"])
    if "remind" in data:
        p.remind = data["remind"] is True
    if "status" in data:
        if data["status"] not in S.values:
            raise ValidationError({"status": gettext("Unbekannter Stand.")})
        p.status = data["status"]
    _touch(p)
    p.version += 1
    p.save()
    return p


def _clean_trial(data: dict) -> dict:
    try:
        day = datetime.date.fromisoformat(str(data.get("date") or ""))
    except ValueError:
        raise ValidationError({"date": gettext("Bitte ein Datum angeben.")}) from None
    time = _text(data.get("time"), 5)
    if time and not re.match(r"^\d{1,2}:\d{2}$", time):
        raise ValidationError({"time": gettext("Bitte die Uhrzeit als 18:30 angeben.")})
    return {
        "date": day.isoformat(),
        "time": time,
        "note": _text(data.get("note"), 200),
        "done": False,
        "reminded": False,
    }


@transaction.atomic
def add_trial(p: Prospect, data: dict) -> Prospect:
    if len(p.trials) >= MAX_TRIALS:
        raise ValidationError(gettext("Höchstens 20 Probetermine."))
    p.trials = sorted([*p.trials, _clean_trial(data)], key=lambda t: (t["date"], t["time"]))
    if p.status == S.NEW:
        p.status = S.TRIAL
    _touch(p)
    p.version += 1
    p.save()
    return p


@transaction.atomic
def set_trial(p: Prospect, index, *, done: bool | None = None, remove: bool = False) -> Prospect:
    try:
        i = int(index)
        trial = p.trials[i]
    except (TypeError, ValueError, IndexError):
        raise ValidationError({"trial": gettext("Unbekannter Probetermin.")}) from None
    trials = list(p.trials)
    if remove:
        trials.pop(i)
    elif done is not None:
        trials[i] = {**trial, "done": done}
    p.trials = trials
    _touch(p)
    p.version += 1
    p.save()
    return p


def join_url(org) -> str:
    """Adresse des Online-Antrags; leer, wenn er nicht eingeschaltet ist."""
    form = ApplicationForm.objects.filter(organization=org, enabled=True).first()
    return f"{base_url(org)}/mitglied-werden/{form.public_key}" if form else ""


@transaction.atomic
def invite(p: Prospect, text: str = "") -> Prospect:
    """Link zum Online-Antrag per Mail an die Person."""
    email = (p.data or {}).get("email", "")
    if not email:
        raise ValidationError(gettext("Für die Einladung fehlt eine E-Mail-Adresse."))
    url = join_url(p.organization)
    if not url:
        raise ValidationError(
            gettext(
                "Der Online-Antrag ist nicht eingeschaltet. Nimm die Person unter "
                "„Mitglied aufnehmen“ auf."
            )
        )
    org = p.organization
    own = (text or "").strip()[:2000]
    body = (
        gettext("Guten Tag {name},").format(name=p.display_name)
        + "\n\n"
        + (
            own
            or gettext(
                "schön, dass du bei {org} hereingeschaut hast. Wenn du Mitglied werden möchtest, "
                "geht das hier online:"
            ).format(org=org.name)
        )
        + f"\n\n{url}\n"
    )
    send(
        [email],
        gettext("Mitglied werden bei {org}").format(org=org.name),
        body,
        organization=org,
        kind=KIND,
        fail_silently=False,
    )
    p.status = S.INVITED
    p.invited_at = timezone.now()
    _touch(p)
    p.version += 1
    p.save()
    return p


def row(p: Prospect) -> dict:
    d = p.data or {}
    upcoming = [t for t in p.trials if t["date"] >= _today().isoformat() and not t.get("done")]
    return {
        "id": p.pk,
        "name": p.display_name,
        "first_name": d.get("first_name", ""),
        "last_name": d.get("last_name", ""),
        "email": d.get("email", ""),
        "phone": d.get("phone", ""),
        "birth_year": d.get("birth_year"),
        "note": d.get("note", ""),
        "interest": p.interest,
        "unit": p.unit_id,
        "unit_name": p.unit.name if p.unit_id else "",
        "status": p.status,
        "status_label": p.get_status_display(),
        "trials": p.trials,
        "next_trial": upcoming[0]["date"] if upcoming else None,
        "remind": p.remind,
        "consent": p.consent,
        "invited_at": p.invited_at,
        "last_contact": p.last_contact,
        "purge_after": p.purge_after,
        "created_at": p.created_at,
        "version": p.version,
    }


def _reminder(p: Prospect, trial: dict) -> None:
    org = p.organization
    time = f" {gettext('um {time} Uhr').format(time=trial['time'])}" if trial["time"] else ""
    day = datetime.date.fromisoformat(trial["date"]).strftime("%d.%m.%Y")
    body = (
        gettext("Guten Tag {name},").format(name=p.display_name)
        + "\n\n"
        + gettext(
            "wir freuen uns auf dich: Dein Probetraining bei {org} ist am {day}{time}."
        ).format(org=org.name, day=day, time=time)
        + (f"\n{trial['note']}" if trial["note"] else "")
        + "\n\n"
        + gettext("Kannst du nicht kommen? Dann antworte einfach auf diese Mail.")
        + "\n"
    )
    send(
        [p.data["email"]],
        gettext("Erinnerung: Probetraining bei {org}").format(org=org.name),
        body,
        organization=org,
        kind=KIND,
        fail_silently=True,
    )


def remind(today: datetime.date | None = None) -> int:
    """Täglich: Erinnerung am Vortag eines Probetermins (einmal je Termin)."""
    tomorrow = ((today or _today()) + datetime.timedelta(days=1)).isoformat()
    sent = 0
    with rls_bypass():
        orgs = set(
            Prospect.objects.filter(status__in=OPEN, remind=True).values_list(
                "organization_id", flat=True
            )
        )
    for org_id in orgs:
        with tenant_context(org_id), transaction.atomic():
            rows = Prospect.objects.select_for_update().filter(
                organization_id=org_id, status__in=OPEN, remind=True
            )
            for p in rows.select_related("organization"):
                if not (p.data or {}).get("email"):
                    continue
                trials = list(p.trials)
                changed = False
                for i, trial in enumerate(trials):
                    if trial["date"] == tomorrow and not trial.get("reminded"):
                        with translation.override("de"):
                            _reminder(p, trial)
                        trials[i] = {**trial, "reminded": True}
                        changed = True
                        sent += 1
                if changed:
                    p.trials = trials
                    p.save(update_fields=["trials", "updated_at"])
    return sent


def purge(today: datetime.date | None = None) -> int:
    """Angaben nach der Frist ohne Kontakt löschen."""
    with rls_bypass():
        n, _ = Prospect.objects.filter(purge_after__lt=today or _today()).delete()
    return n
