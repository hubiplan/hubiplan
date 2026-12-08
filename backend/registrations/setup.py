"""Anmeldung zu einem Termin einrichten oder ändern, ohne HTTP.

``save_setup`` übernimmt die geprüften Angaben (Zeitraum, Plätze, Tarife, Zusatzleistungen,
Fragen), wahrt gebuchte Tarife und lässt Wartende nachrücken. Rechte am Termin, die Sperre gegen
gleichzeitiges Bearbeiten, die Transaktion und das Protokoll bleiben in der View
(``views.SetupView``).
"""

from __future__ import annotations

from django.utils import timezone
from django.utils.translation import gettext
from rest_framework import serializers
from rest_framework.exceptions import PermissionDenied

from access.catalog import BILLING_EDIT
from access.modules import module_on
from events.models import Event
from organizations.models import Organization

from . import extras as ex
from . import public, services
from .models import (
    AddOn,
    AddOnChoice,
    Booking,
    Participant,
    PriceOption,
    PriceStep,
    Question,
    RegistrationSetup,
)


def save_setup(org, perms, user, event, setup, v: dict):
    """Rückgabe: die Einrichtung und ob sie neu angelegt wurde."""
    paid = any(s["amount"] > 0 for p in v["prices"] for s in p["steps"])
    old_paid = (
        setup is not None and PriceStep.objects.filter(price__setup=setup, amount__gt=0).exists()
    )
    if (paid or old_paid) and BILLING_EDIT not in perms:
        raise PermissionDenied(
            gettext(
                "Preise legt fest, wer Rechnungen bearbeiten darf. Ohne dieses Recht sind nur "
                "kostenlose Tarife möglich."
            )
        )
    category = None
    if v["category"] is not None:
        from finance.models import Category

        category = Category.objects.filter(
            organization=org, pk=v["category"], kind="income"
        ).first()
        if category is None:
            raise serializers.ValidationError(
                {"category": gettext("Bitte eine Einnahme-Kategorie wählen.")}
            )
    created = setup is None
    if created:
        setup = RegistrationSetup(event=event)
    for field in (
        "opens_at",
        "closes_at",
        "is_open",
        "capacity",
        "max_persons",
        "guests_allowed",
        "due_days",
        "terms",
        "waitlist",
        "substitute_allowed",
        "cancel_fee_fixed",
        "expire_unpaid_days",
    ):
        setattr(setup, field, v[field])
    setup.cancel_rules = [dict(r) for r in v["cancel_rules"]]
    setup.category = category
    for field in ("catering", "minors"):
        if v[field] is not None:
            setattr(setup, field, v[field])
    if v["public"] is not None:
        if v["public"] and event.visibility != Event.Visibility.PUBLIC:
            raise serializers.ValidationError(
                {
                    "public": gettext(
                        "Eine öffentliche Anmeldung gibt es nur bei Terminen mit der "
                        "Sichtbarkeit „nach außen öffentlich“."
                    )
                }
            )
        setup.public = v["public"]
        public.ensure_key(setup)
    if v["club_registration"] is not None:
        if v["club_registration"] and org.type != Organization.Type.FEDERATION:
            raise serializers.ValidationError(
                {
                    "club_registration": gettext(
                        "Sammelanmeldungen durch Vereine gibt es nur beim Dachverband."
                    )
                }
            )
        setup.club_registration = v["club_registration"]
    setup.save()
    if paid and services.payment_category(setup) is None:
        raise serializers.ValidationError(
            {
                "category": gettext(
                    "Bitte eine Kategorie für die Kasse wählen (oder unter Finanzen › "
                    "Einrichtung eine Kategorie für Zahlungen)."
                )
            }
        )
    save_prices(setup, v["prices"])
    paid_extras = v["addons"] is not None and any(
        c["amount"] > 0 for a in v["addons"] for c in a["choices"]
    )
    if paid_extras and BILLING_EDIT not in perms:
        raise PermissionDenied(
            gettext(
                "Preise legt fest, wer Rechnungen bearbeiten darf. Ohne dieses Recht sind nur "
                "kostenlose Tarife möglich."
            )
        )
    if v["addons"] is not None:
        save_addons(setup, v["addons"])
    if v["questions"] is not None:
        if any(q["kind"] == Question.Kind.HEALTH for q in v["questions"]) and not (
            ex.health_allowed(setup)
        ):
            raise serializers.ValidationError(
                {
                    "questions": gettext(
                        "Nach Allergien und Unverträglichkeiten darf nur gefragt werden, wenn "
                        "es bei der Veranstaltung Essen gibt (mit Verpflegung oder einer "
                        "Zusatzleistung der Art Essen)."
                    )
                }
            )
        save_questions(setup, v["questions"])
    if not ex.health_allowed(setup):
        # Kein Essen mehr: Frage abschalten, schon erfasste Angaben löschen (F11)
        setup.questions.filter(kind=Question.Kind.HEALTH).update(is_active=False)
        ex.wipe_health(setup)
    # Mehr Plätze oder Warteliste: wer wartet, rückt nach
    services.move_up(setup, user)
    if created and event.project_id is None and module_on(org, "finance"):
        # Finanz-Veranstaltung vorschlagen: Einnahmen landen in der Auswertung
        from finance.models import Project

        project = Project.objects.create(
            organization=org,
            name=event.title[:200],
            starts_on=timezone.localtime(event.starts_at).date(),
            ends_on=timezone.localtime(event.ends_at).date(),
            created_by=user,
        )
        event.project = project
        event.save(update_fields=["project"])
    return setup, created


def save_prices(setup: RegistrationSetup, prices: list[dict]) -> None:
    existing = {p.pk: p for p in setup.prices.all()}
    keep: set[int] = set()
    for index, item in enumerate(prices):
        price = existing.get(item.get("id") or 0)
        if price is None:
            price = PriceOption(setup=setup)
        used = price.pk is not None and Participant.objects.filter(price=price).exists()
        for field in ("name", "name_en", "applies", "age_from", "age_to", "capacity"):
            setattr(price, field, item[field])
        price.vat_rate = item["vat_rate"]
        price.is_active = item["is_active"]
        price.position = index
        price.save()
        keep.add(price.pk)
        # Gebuchte Stufen bleiben erhalten (die Anmeldungen verweisen darauf); geändert
        # wird, was neu kommt. Die Preise der Anmeldungen sind ohnehin festgehalten.
        old_steps = list(price.steps.all())
        for pos, step_in in enumerate(item["steps"]):
            step = old_steps[pos] if pos < len(old_steps) else PriceStep(price=price)
            step.name = step_in["name"].strip()
            step.amount = step_in["amount"]
            step.until_date = step_in["until_date"]
            step.until_count = step_in["until_count"]
            step.position = pos
            step.save()
        for step in old_steps[len(item["steps"]) :]:
            if used and Participant.objects.filter(step=step).exists():
                # gebuchte Stufe: ans Ende, nicht mehr gültig
                step.until_date = timezone.localdate().replace(year=2000)
                step.position = 99
                step.save()
            else:
                step.delete()
    for pk, price in existing.items():
        if pk in keep:
            continue
        if Participant.objects.filter(price=price).exists():
            price.is_active = False
            price.save(update_fields=["is_active"])
        else:
            price.delete()


def save_addons(setup: RegistrationSetup, items: list[dict]) -> None:
    existing = {a.pk: a for a in setup.addons.all()}
    keep: set[int] = set()
    for index, item in enumerate(items):
        addon = existing.get(item.get("id") or 0) or AddOn(setup=setup)
        for name in ("name", "name_en", "kind", "per", "required", "is_active"):
            setattr(addon, name, item[name])
        addon.position = index
        addon.save()
        keep.add(addon.pk)
        choices = {c.pk: c for c in addon.choices.all()}
        kept: set[int] = set()
        for pos, c_in in enumerate(item["choices"]):
            choice = choices.get(c_in.get("id") or 0) or AddOnChoice(addon=addon)
            choice.name = c_in["name"].strip()[:100]
            choice.name_en = c_in["name_en"].strip()[:100]
            # Gebuchte Preise sind festgehalten; ein neuer Preis gilt für neue Buchungen
            choice.amount = c_in["amount"]
            choice.vat_rate = c_in["vat_rate"]
            choice.capacity = c_in["capacity"]
            choice.is_active = c_in["is_active"]
            choice.position = pos
            choice.save()
            kept.add(choice.pk)
        for pk, choice in choices.items():
            if pk in kept:
                continue
            if Booking.objects.filter(choice=choice).exists():
                choice.is_active = False
                choice.save(update_fields=["is_active"])
            else:
                choice.delete()
    for pk, addon in existing.items():
        if pk in keep:
            continue
        if Booking.objects.filter(choice__addon=addon).exists():
            addon.is_active = False
            addon.save(update_fields=["is_active"])
        else:
            addon.delete()


def save_questions(setup: RegistrationSetup, items: list[dict]) -> None:
    existing = {q.pk: q for q in setup.questions.all()}
    keep: set[int] = set()
    for index, item in enumerate(items):
        q = existing.get(item.get("id") or 0) or Question(setup=setup)
        for name in ("text", "text_en", "kind", "choices", "required", "per", "is_active"):
            setattr(q, name, item[name])
        q.position = index
        q.save()
        keep.add(q.pk)
    # Antworten bleiben an den Anmeldungen; entfernte Fragen werden nur ausgeblendet
    for pk, q in existing.items():
        if pk not in keep:
            q.is_active = False
            q.position = 99
            q.save(update_fields=["is_active", "position"])
