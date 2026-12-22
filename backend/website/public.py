"""Öffentliche Sicht einer Webseite: berechnet aus den HUBIplan-Daten genau das,
was veröffentlicht werden darf. Die Datenschutzregeln stehen nur hier.

Keine internen Nummern nach außen: Personen, Rollen und Untereinheiten haben
Kennungen, die aus dem Schlüssel der Webseite abgeleitet sind (HMAC).
"""

from __future__ import annotations

import datetime
import hashlib
import hmac
from functools import cached_property

from django.conf import settings
from django.db.models import Count, Q, QuerySet
from django.utils import timezone
from django.utils.text import slugify

from access.models import Role, RoleAssignment
from access.modules import module_on
from events.models import Event
from events.recurrence import occurrences
from honors.models import Dignity
from honors.numbering import ordinals, roman, split_name
from members.models import (
    DepartmentRoleHolder,
    ExitReason,
    HonoraryTitle,
    HonoraryTitleAward,
    Membership,
    MembershipPeriod,
    MemberType,
    MemberTypeAssignment,
    Person,
)
from members.photo_models import MemberPhoto
from members.services import contact_for, shared_contacts
from music.models import Piece, Skill
from organizations.models import Department, DepartmentRole, Organization, SocialLink
from organizations.serializers import effective_contact
from organizations.tree import UnitTree, subtree_ids

from . import content, office, services
from .content_models import GALLERY_INTERVAL, TIMELINE_SLUG, WebsiteImage, WebsiteText
from .models import PublicationConsent, Website, header_ids

Category = PublicationConsent.Category


def unit_slug(name: str) -> str:
    base = name.lower()
    for a, b in (("ä", "ae"), ("ö", "oe"), ("ü", "ue"), ("ß", "ss")):
        base = base.replace(a, b)
    return slugify(base) or "einheit"


def _initials(first: str) -> str:
    """„Hans-Peter Josef“ → „H.-P. J.“ (Issue #709, Namensform „V. Nachname“)."""
    parts = []
    for word in first.split():
        parts.append("-".join(f"{p[0]}." for p in word.split("-") if p))
    return " ".join(p for p in parts if p)


def format_name(first: str, last: str, fmt: str, title: str = "", ordinal: str = "") -> str:
    """„Max Muster“, „M. Muster“ oder „Max M.“; mit Titel davor („Dr. Max Muster“), wenn die
    Webseite Titel nennt (Website.show_titles) und die Person einen hat. ``ordinal``
    (z. B. „II.“) steht hinter dem Vornamen bzw. seinem Anfangsbuchstaben."""
    first, last = (first or "").strip(), (last or "").strip()
    if fmt == Website.NameFormat.SHORT and last:
        first = _initials(first)
    if ordinal:
        first = f"{first} {ordinal}".strip()
    if fmt == Website.NameFormat.INITIAL and last:
        name = f"{first} {last[0]}.".strip()
    else:
        name = f"{first} {last}".strip()
    title = (title or "").strip()
    return f"{title} {name}" if title and name else name


class _People:
    """Mitgliedschaften, Einwilligungen und freigegebene Fotos der gezeigten Personen.

    Geladen wird nur, wer gebraucht wird: Die Seite „Vorstand“ zeigt eine Handvoll
    Personen, früher kamen dafür alle Mitgliedschaften und Einwilligungen des Vereins aus
    der Datenbank (Gesamtaudit 11.11. P-01: 2,4 s bei 10.000 Mitgliedern). Listen laden
    ihre Personen vorab in einem Zug (``load``). Wer das nicht tut und viele Personen
    einzeln nachfragt (lange Chronik), bekommt ab ``ALL_AFTER`` alle auf einmal.
    """

    ALL_AFTER = 40

    def __init__(self, area):
        self.area = area
        self.photos: set[int] = set()
        self._by_person: dict[int, Membership] = {}
        self._entries: dict[int, set[str]] = {}
        self._asked: set[int] = set()
        self._chosen: set[int] = set()
        self._others: set[int] = set()
        self._single = 0
        self._all = False

    def load(self, person_ids) -> None:
        """Diese Personen in einem Zug laden (vor einer Liste)."""
        if self._all:
            return
        missing = {pk for pk in person_ids if pk is not None} - self._asked
        if missing:
            self._fill(missing)

    def get(self, person_id: int | None, default=None):
        if person_id is None:
            return default
        if not self._all and person_id not in self._asked:
            self._single += 1
            self._fill(None if self._single > self.ALL_AFTER else {person_id})
        return self._by_person.get(person_id, default)

    def active(self, membership_id: int) -> set[str] | None:
        """Aktive Einträge der Mitgliedschaft; None, wenn sie für ihre Person nicht zählt
        (fremde Einheit)."""
        known = membership_id in self._chosen or membership_id in self._others
        if not self._all and not known:
            person_id = (
                Membership.objects.filter(pk=membership_id, organization=self.area)
                .values_list("person_id", flat=True)
                .first()
            )
            self._others.add(membership_id)
            if person_id is not None:
                self.get(person_id)
        return self._entries.get(membership_id)

    def _fill(self, person_ids: set[int] | None) -> None:
        rows = Membership.objects.filter(organization=self.area)
        if person_ids is not None:
            rows = rows.filter(person_id__in=person_ids)
        found: dict[int, Membership] = {}
        for m in sorted(rows, key=lambda m: m.purged_at is None):
            found[m.person_id] = m
        entries = services.active_entries(m.pk for m in found.values())
        # Bereinigte Mitgliedschaft: Widersprüche gelten weiter, Einwilligungen nicht mehr
        for m in found.values():
            if m.purged_at and m.pk in entries:
                entries[m.pk] &= set(PublicationConsent.OBJECTION_CATEGORIES) | {Category.MEMORIAL}
        self.photos.update(
            MemberPhoto.objects.filter(
                membership__in=[m.pk for m in found.values()],
                status=MemberPhoto.Status.APPROVED,
                membership__photo_consent_at__isnull=False,
            ).values_list("membership_id", flat=True)
        )
        self._by_person.update(found)
        self._entries.update(entries)
        self._chosen.update(m.pk for m in found.values())
        if person_ids is None:
            self._all = True
        else:
            self._asked |= person_ids


class _Consents:
    """Aktive Einträge je Mitgliedschaft, wie ein Wörterbuch gelesen."""

    def __init__(self, people: _People):
        self.people = people

    def get(self, membership_id: int, default=None):
        active = self.people.active(membership_id)
        return default if active is None else active


# Bildnachweis im Impressum: so viele Bilder mit Urheber/in werden höchstens geprüft
CREDITS_MAX = 300
# Symbol der Hinweisleiste bei „passend zum Stil“ (Ralf 16.11.2026); schlicht ohne Symbol
NOTICE_ICON_FOR_STYLE = {"accent": "megaphone", "alert": "alert", "festive": "star", "quiet": ""}

DRAFT_TEXT_FIELDS = (
    "title",
    "body",
    "image",
    "gallery",
    "gallery_interval",
    "gallery_random",
    "show_captions",
    "timeline",
    "timeline_newest_first",
    "sections",
)


def show_draft(text: WebsiteText) -> WebsiteText:
    """Entwurf eines Textes nur im Speicher über die veröffentlichte Fassung legen
    (Vorschau, wie ``Website.apply_draft``); nie danach speichern."""
    for field in DRAFT_TEXT_FIELDS:
        setattr(text, f"published_{field}", getattr(text, field))
    text.published_at = text.published_at or text.updated_at
    return text


class DraftTexts(QuerySet):
    """Texte der Vorschau: jeder geladene Text zeigt seinen Entwurf, auch ein noch nie
    veröffentlichter. Sortiert und gefiltert wird weiter in der Datenbank."""

    def _fetch_all(self):
        fresh = self._result_cache is None
        super()._fetch_all()
        if fresh:
            for text in self._result_cache:
                if isinstance(text, WebsiteText):
                    show_draft(text)


class SiteView:
    """``org`` ist die Einheit mit der Webseite (Verein, Dachverband oder eine
    Untereinheit mit eigenem Arbeitsbereich), ``area`` die Einheit mit ihrem
    Datenbereich (Mitglieder, Termine, Untereinheiten)."""

    def __init__(self, website: Website, base_url: str = ""):
        self.site = website
        self.org = website.organization
        self.area = services.data_area(self.org)
        self.is_unit = self.area.pk != self.org.pk
        self.today = timezone.localdate()
        self.base = base_url.rstrip("/")

    # --- Kennungen ---

    def token(self, kind: str, pk: int) -> str:
        msg = f"{self.site.public_key}:{kind}:{pk}".encode()
        return hmac.new(settings.SECRET_KEY.encode(), msg, hashlib.sha256).hexdigest()[:20]

    def url(self, path: str) -> str:
        return f"{self.base}/api/public/site/v1/{self.site.public_key}/{path}"

    # --- Personen ---

    @cached_property
    def people(self) -> _People:
        return _People(self.area)

    @property
    def memberships(self) -> _People:
        """Mitgliedschaft der Einheit je Person (``.get(person_id)``), für Einwilligungen.

        Auch bereinigte: Deren Widersprüche gelten weiter, denn Chronik und frühere
        Rollen nennen die Person noch (Audit 29.10. W-S02). Eine laufende
        Mitgliedschaft geht einer bereinigten vor."""
        return self.people

    @property
    def consents(self) -> _Consents:
        """Aktive Einträge je Mitgliedschaft (``.get(membership_id, set())``)."""
        return _Consents(self.people)

    @cached_property
    def photos(self) -> set[int]:
        """Mitgliedschaften mit freigegebenem Foto; wächst mit den geladenen Personen."""
        return self.people.photos

    def allowed(self, membership: Membership | None, category: str) -> bool:
        active = self.consents.get(membership.pk, set()) if membership else set()
        return services.allowed(category, active)

    def person(
        self,
        person: Person | None,
        fallback_name: str = "",
        *,
        category: str = Category.NAME,
        details: bool = False,
        ordinal: int | None = None,
        area: str = "",
        member_type_id: int | None = None,
    ) -> dict | None:
        """Angaben zu einer Person oder None, wenn sie nicht erscheinen darf.

        ``ordinal``: Ordnungszahl eines Würdenträgers, steht hinter dem Vornamen.
        ``area``/``member_type_id``: Bereich für die Namensform (Issue #709).
        """
        membership = self.memberships.get(person.pk) if person else None
        if not self.allowed(membership, category):
            if (
                self.site.missing_consent == Website.MissingConsent.NN
                and category == Category.HONORS
            ):
                return {"name": "N. N.", "photo_url": None}
            return None

        first, last = split_name(person, fallback_name)
        suffix = f"{roman(ordinal)}." if ordinal else ""
        title = person.title if person is not None and self.site.show_titles else ""
        fmt = self.site.name_format_for(area, member_type_id)
        if last:
            name = format_name(first, last, fmt, title, suffix)
        else:
            name = f"{first} {suffix}".strip()
        if not name:
            return None
        data = {"name": name, "photo_url": None}
        if membership and membership.pk in self.photos and self.allowed(membership, Category.PHOTO):
            data["photo_url"] = self.url(f"photos/{self.token('photo', membership.pk)}/")
        # Hauptinstrument aus dem Musikmodul (Ralf 05.11.): gehört zu „Name mit Funktion“
        if membership is not None and self.site.show_instrument:
            instrument = self.instruments.get(membership.pk)
            if instrument:
                data["instrument"] = instrument
        if details and membership is not None:
            contact = self.contact(person)
            if contact and contact.email and self.allowed(membership, Category.EMAIL):
                data["email"] = contact.email
            if contact and contact.phone and self.allowed(membership, Category.PHONE):
                data["phone"] = contact.phone
            # Anschrift nur mit Schalter der Webseite und Einwilligung der Person (Ralf 05.11.)
            if (
                contact
                and self.site.show_address
                and contact.street
                and self.allowed(membership, Category.ADDRESS)
            ):
                data["address"] = {
                    "street": contact.street,
                    "postal_code": contact.postal_code,
                    "city": contact.city,
                }
        return data

    @cached_property
    def instruments(self) -> dict[int, str]:
        """Hauptinstrument je Mitgliedschaft (Musikmodul, Fähigkeit „Hauptinstrument“)."""

        result: dict[int, str] = {}
        # Ohne Musikmodul kein Instrument, auch wenn der Schalter noch an ist
        if not module_on(self.site.organization, "music"):
            return result
        rows = (
            Skill.objects.filter(
                organization=self.area, primary=True, musician__membership__isnull=False
            )
            .order_by("pk")
            .values_list("musician__membership_id", "instrument")
        )
        for membership_id, instrument in rows:
            result.setdefault(membership_id, instrument)
        return result

    # --- Mitgliederlisten und Gedenken (Ralf 05.11., Kapelle) ---

    @cached_property
    def _member_types(self) -> dict[MemberType, str]:
        result: dict[MemberType, str] = {}
        used: set[str] = set()
        for mt in MemberType.objects.filter(organization=self.area, is_archived=False):
            base = unit_slug(self.site.block_name(f"membertype:{mt.pk}") or mt.name)
            slug, n = base, 2
            while slug in used:
                slug, n = f"{base}-{n}", n + 1
            used.add(slug)
            result[mt] = slug
        return result

    def member_type_slugs(self) -> dict[MemberType, str]:
        """Mitgliedsarten der Einheit mit Adresse auf der Webseite."""
        return self._member_types

    def member_type_by_slug(self, slug: str) -> MemberType | None:
        return next((mt for mt, s in self._member_types.items() if s == slug), None)

    def member_type_on(self, mt: MemberType) -> bool:
        return self.site.block_on("members") and self.site.block_on(f"membertype:{mt.pk}")

    def member_type_label(self, mt: MemberType) -> str:
        return self.site.block_name(f"membertype:{mt.pk}") or mt.name

    @staticmethod
    def _sort_key(person: Person):

        first, last = split_name(person, "")
        return (last.casefold(), first.casefold())

    def member_list(self, mt: MemberType) -> list[dict]:
        """Heutige Mitglieder einer Mitgliedsart, nach Nachnamen; ``since`` = Jahr des
        Eintritts (laufender Zeitraum). Name wie überall nur ohne Widerspruch."""
        if mt.pk not in self._member_lists:
            self._member_lists[mt.pk] = self._member_list(mt)
        return self._member_lists[mt.pk]

    @cached_property
    def _member_lists(self) -> dict[int, list[dict]]:
        return {}

    def _member_list(self, mt: MemberType) -> list[dict]:
        today = self.today
        ids = set(
            MemberTypeAssignment.objects.filter(
                member_type=mt,
                membership__organization=self.area,
                membership__purged_at__isnull=True,
                valid_from__lte=today,
            )
            .filter(Q(valid_until__isnull=True) | Q(valid_until__gte=today))
            .values_list("membership_id", flat=True)
        )
        since: dict[int, datetime.date] = {}
        for p in (
            MembershipPeriod.objects.filter(membership_id__in=ids, entry_date__lte=today)
            .filter(Q(exit_date__isnull=True) | Q(exit_date__gte=today))
            .order_by("entry_date")
        ):
            since.setdefault(p.membership_id, p.entry_date)
        rows = list(Membership.objects.filter(pk__in=list(since)).select_related("person"))
        self.people.load(m.person_id for m in rows)
        result = []
        for m in sorted(rows, key=lambda m: self._sort_key(m.person)):
            # Nur mit Einwilligung (Gesamtaudit 05.11. F-01), Widerspruch beim Namen gilt weiter
            if not self.allowed(m, Category.MEMBER_LIST):
                continue
            entry = self.person(m.person, area="members", member_type_id=mt.pk)
            if entry is None:
                continue
            if self.site.show_member_since:
                entry["since"] = since[m.pk].year
            result.append(entry)
        return result

    def repertoire(self) -> list[dict]:
        """Stücke aus dem Notenarchiv mit „im Repertoire auf der Webseite“, nach Titel."""
        return self._repertoire

    @cached_property
    def _repertoire(self) -> list[dict]:

        # Stücke kommen aus dem Notenarchiv (Modul scores, das auch ohne Musik geht)
        if not module_on(self.site.organization, "scores"):
            return []
        rows = Piece.objects.filter(organization=self.area, on_website=True)
        items = [{"title": p.title, "composer": p.composer} for p in rows]
        return sorted(items, key=lambda p: (p["title"].casefold(), p["composer"].casefold()))

    def memorial(self) -> list[dict]:
        """Verstorbene Mitglieder (Austrittsgrund „Tod“), zuletzt Verstorbene zuerst;
        ``died`` = Todesjahr, ``since`` = Jahr des ersten Eintritts."""
        return self._memorial

    @cached_property
    def _memorial(self) -> list[dict]:
        deaths = (
            MembershipPeriod.objects.filter(
                membership__organization=self.area, exit_reason=ExitReason.DEATH
            )
            .select_related("membership__person")
            .order_by("-exit_date", "pk")
        )
        first = dict(
            MembershipPeriod.objects.filter(membership__organization=self.area)
            .order_by("-entry_date")
            .values_list("membership_id", "entry_date")
        )
        deaths = list(deaths)
        self.people.load(p.membership.person_id for p in deaths)
        result, seen = [], set()
        for p in deaths:
            person = p.membership.person
            if person.pk in seen:
                continue
            seen.add(person.pk)
            # Je Person vom Vorstand freigegeben (Gesamtaudit 05.11. F-01)
            if not self.allowed(self.memberships.get(person.pk), Category.MEMORIAL):
                continue
            entry = self.person(person, area="memorial")
            if entry is None:
                continue
            entry["died"] = p.exit_date.year if p.exit_date else None
            entry["since"] = first[p.membership_id].year if p.membership_id in first else None
            result.append(entry)
        return result

    def photo_membership(self, token: str) -> Membership | None:
        """Mitgliedschaft zum Foto-Kennzeichen, ohne alle Mitglieder zu laden (GA-P02).

        Kandidaten sind nur Mitgliedschaften mit freigegebenem Foto; für den Treffer
        gelten dieselben Regeln wie bei ``memberships``/``consents``."""
        candidates = (
            Membership.objects.filter(
                organization=self.area,
                photo_consent_at__isnull=False,
                photos__status=MemberPhoto.Status.APPROVED,
            )
            .order_by()
            .values_list("pk", flat=True)
            .distinct()
        )
        hit = next(
            (pk for pk in candidates if hmac.compare_digest(self.token("photo", pk), token)),
            None,
        )
        if hit is None:
            return None
        m = Membership.objects.get(pk=hit)
        if m.purged_at and (
            Membership.objects.filter(
                organization=self.area, person_id=m.person_id, purged_at__isnull=True
            ).exists()
        ):
            return None  # die laufende Mitgliedschaft der Person gilt
        active = services.active_entries([m.pk]).get(m.pk, set())
        if m.purged_at:
            active &= set(PublicationConsent.OBJECTION_CATEGORIES)
        if services.allowed(Category.PHOTO, active) and services.allowed(Category.NAME, active):
            return m
        return None

    # --- Vorstand ---

    @cached_property
    def shared_contacts(self) -> bool:

        return shared_contacts()

    def contact(self, person: Person | None):

        return contact_for(person, self.area, self.shared_contacts) if person else None

    def own_roles(self):
        """Rollen der Einheit selbst: Zugänge und bei einer Untereinheit auch die
        Rollen, die sie im Datenbereich darüber hat (Inhaber aus der Mitgliederliste)."""
        q = Q(organization=self.org, department__isnull=True)
        if self.is_unit:
            q |= Q(department=self.org)
        return Role.all_objects.filter(q).order_by("position", "name")

    @staticmethod
    def holder_person(a: RoleAssignment) -> tuple[Person | None, str]:
        """Person einer Zuordnung und Ersatzname (Benutzerkonto ohne Akte)."""
        if a.membership_id:
            return a.membership.person, ""
        return a.person, a.user.get_full_name() if a.user_id else a.name

    def _load_holders(self, assignments) -> None:
        """Personen dieser Zuordnungen in einem Zug laden (statt einzeln in ``person``)."""
        people = (self.holder_person(a)[0] for a in assignments)
        self.people.load(p.pk for p in people if p is not None)

    @cached_property
    def role_assignments(self) -> dict[int, list[RoleAssignment]]:
        """Heute aktive Inhaber der Rollen auf der Webseite, in einer Abfrage (W-P01)."""
        result: dict[int, list[RoleAssignment]] = {}
        rows = (
            RoleAssignment.all_objects.active(self.today)
            .filter(role__in=self.own_roles().filter(on_website=True))
            .select_related("person", "user", "membership__person")
            .prefetch_related("person__contacts", "membership__person__contacts")
            .order_by("valid_from", "pk")
        )
        for a in rows:
            result.setdefault(a.role_id, []).append(a)
        return result

    @cached_property
    def unit_role_holders(self) -> dict[int, list[DepartmentRoleHolder]]:
        """Heute aktive Inhaber der Untereinheiten-Rollen auf der Webseite."""
        result: dict[int, list[DepartmentRoleHolder]] = {}
        rows = (
            DepartmentRoleHolder.objects.filter(role__on_website=True, valid_from__lte=self.today)
            .filter(Q(valid_until__isnull=True) | Q(valid_until__gte=self.today))
            .filter(role__department__in=[u.pk for u in self.units])
            .select_related("membership__person")
            .prefetch_related("membership__person__contacts")
            .order_by("valid_from", "pk")
        )
        for h in rows:
            result.setdefault(h.role_id, []).append(h)
        return result

    def _role_entry(self, kind: str, role, holders: list[dict], email: str) -> dict | None:
        if not holders and not self.site.show_vacant:
            return None
        contactable = self.site.block_on("contact") and bool(self.recipient_emails(kind, role))
        return {
            "id": self.token(kind, role.pk),
            "name": role.name,
            "holders": holders,
            "vacant": not holders,
            "email": email or None,
            "contact_form": contactable,
        }

    @staticmethod
    def join_names(names: list[str]) -> str:
        """„A“, „A & B“, „A, B & C“."""
        return names[0] if len(names) == 1 else f"{', '.join(names[:-1])} & {names[-1]}"

    def _grouped(self, rows: list[tuple[frozenset, dict]]) -> list[dict]:
        """Rollen mit denselben Inhabern zu einem Eintrag „Rolle 1, Rolle 2 & Rolle 3“.

        Reihenfolge nach der ersten Rolle; unbesetzte Rollen bleiben einzeln.
        """
        groups: dict[frozenset, list[dict]] = {}
        order: list[list[dict]] = []
        for key, item in rows:
            if not key:
                order.append([item])
                continue
            if key not in groups:
                groups[key] = []
                order.append(groups[key])
            groups[key].append(item)
        result = []
        for items in order:
            first = dict(items[0])
            first["id"] = self.recipient_id(first["id"])
            if len(items) > 1:
                first["name"] = self.join_names([i["name"] for i in items])
                first["email"] = next((i["email"] for i in items if i["email"]), None)
                target = next((i for i in items if i["contact_form"]), None)
                first["contact_form"] = target is not None
                if target:
                    first["id"] = self.recipient_id(target["id"])
            result.append(first)
        return result

    @staticmethod
    def _holder_key(person: Person | None, fallback: str):
        return ("p", person.pk) if person else ("n", fallback)

    def board(self) -> list[dict]:
        self._load_holders(a for rows in self.role_assignments.values() for a in rows)
        rows = []
        for role in self.own_roles().filter(on_website=True):
            holders, keys = [], set()
            for a in self.role_assignments.get(role.pk, []):
                person, fallback = self.holder_person(a)
                entry = self.person(person, fallback, details=True, area="board")
                if entry:
                    holders.append(entry)
                    keys.add(self._holder_key(person, fallback))
            item = self._role_entry("role", role, holders, role.contact_email)
            if item:
                rows.append((frozenset(keys), item))
        return self._grouped(rows)

    def role_cards(self, ids: list[int]) -> list[dict]:
        """Abschnitt „Ansprechpartner“ der Startseite (G3): gewählte Rollen in dieser
        Reihenfolge, nur „auf der Webseite“ und mit Einwilligung wie beim Vorstand."""
        roles = {r.pk: r for r in self.own_roles().filter(on_website=True, pk__in=ids)}
        self._load_holders(a for pk in roles for a in self.role_assignments.get(pk, []))
        result = []
        for pk in ids:
            role = roles.get(pk)
            if role is None:
                continue
            holders = []
            for a in self.role_assignments.get(role.pk, []):
                person, fallback = self.holder_person(a)
                entry = self.person(person, fallback, details=True, area="board")
                if entry:
                    holders.append(entry)
            item = self._role_entry("role", role, holders, role.contact_email)
            if item:
                item["id"] = self.recipient_id(item["id"])
                result.append(item)
        return result

    def chairs(self) -> list[dict]:
        """Ämter: Rollen mit „unter Ämter zeigen“ und alle ihre Inhaber, auch frühere."""
        return self._chairs

    def has_chairs(self) -> bool:
        """Gibt es etwas unter „Ämter“? Für Menü und Grunddaten reicht der erste sichtbare
        Inhaber; die ganze Liste kostete in jeder Vorschau-Seite spürbar Zeit (08.11.2026)."""
        if "_chairs" in self.__dict__:
            return bool(self._chairs)
        return self._has_chairs

    @cached_property
    def _has_chairs(self) -> bool:
        # Die Bedingungen sind dieselben wie in person() für die Kategorie „Name“
        holders = [
            self.holder_person(a)
            for _role, assignments in self._chair_assignments
            for a in assignments
            if not a.needs_name_consent
        ]
        if not holders:
            return False
        self.people.load(p.pk for p, _ in holders if p is not None)
        memberships, consents = self.memberships, self.consents

        for person, fallback in holders:
            membership = memberships.get(person.pk) if person else None
            active = consents.get(membership.pk, set()) if membership else set()
            if services.allowed(Category.NAME, active) and any(split_name(person, fallback)):
                return True
        return False

    @cached_property
    def _chair_assignments(self) -> list[tuple[Role, list[RoleAssignment]]]:
        # Alle Zuordnungen in einer Abfrage (03.11.2026: N+1 je Rolle kostete 0,45 s)
        roles = list(self.own_roles().filter(in_chronicle=True))
        by_role: dict[int, list[RoleAssignment]] = {r.pk: [] for r in roles}
        for a in (
            RoleAssignment.all_objects.filter(role__in=[r.pk for r in roles])
            .select_related("person", "user", "membership__person")
            .order_by("valid_from", "pk")
        ):
            by_role[a.role_id].append(a)
        return [(role, by_role[role.pk]) for role in roles]

    @cached_property
    def _chairs(self) -> list[dict]:
        # Einmal je Antwort: Seite „Ämter“ und Chronik brauchen die ganze Liste
        self._load_holders(a for _role, assignments in self._chair_assignments for a in assignments)
        result = []
        for role, assignments in self._chair_assignments:
            entries = []
            for a in assignments:
                if a.needs_name_consent:
                    continue
                person, fallback = self.holder_person(a)
                entry = self.person(person, fallback, area="offices")
                if entry:
                    entries.append(
                        {
                            **entry,
                            "from": a.valid_from,
                            "until": a.valid_until,
                            "current": a.valid_until is None or a.valid_until >= self.today,
                        }
                    )
            if entries:
                result.append({"role": role.name, "holders": entries})
        return result

    def honorary(self) -> list[dict]:
        """Ehrungen mit „auf der Webseite zeigen“ und ihre aktuellen Inhaber."""
        result = []
        if self.is_unit:
            return result  # Ehrungen vergibt die Einheit mit dem Datenbereich
        for title in HonoraryTitle.objects.filter(
            organization=self.org, is_public=True, is_archived=False
        ):
            people = []
            awards = (
                HonoraryTitleAward.objects.filter(title=title, valid_from__lte=self.today)
                .filter(Q(valid_until__isnull=True) | Q(valid_until__gte=self.today))
                .select_related("person")
            )
            # Ohne Datum der Verleihung: auf der Webseite zählt nur, wer die Ehrung trägt
            awards = list(awards)
            self.people.load(a.person_id for a in awards)
            for award in awards:
                entry = self.person(award.person, category=Category.HONORS, area="honors")
                if entry:
                    # Besonderer Titel des Trägers (#518); nicht bei „N. N.“ ohne Einwilligung
                    if award.display_title and self.allowed(
                        self.memberships.get(award.person_id), Category.HONORS
                    ):
                        entry["title"] = award.display_title
                    people.append(entry)
            if people:
                # Überschrift: bei mehreren Trägern in der Mehrzahl (Ralf 2026-10-31)
                heading = title.plural if len(people) > 1 else title.name
                result.append({"title": title.name, "heading": heading, "holders": people})
        return result

    # --- Würden und Chronik ---

    def _photo_ok(self, reign) -> bool:
        """Foto einer Regentschaft: alle verknüpften Mitglieder haben eingewilligt, und für
        nur mit Namen Abgebildete ist die Einwilligung bestätigt (Gesamtaudit 15.11., PF-21)."""
        companions = list(reign.companions.all())
        unlinked = (reign.person is None and (reign.name or "").strip()) or any(
            c.person is None and (c.name or "").strip() for c in companions
        )
        photo = getattr(reign, "photo", None)
        if unlinked and not (photo is not None and photo.consent_confirmed):
            return False
        people = [reign.person] + [c.person for c in companions]
        for person in people:
            if person is None:
                continue
            membership = self.memberships.get(person.pk)
            if membership is None or not self.allowed(membership, Category.PHOTO):
                return False
        return True

    def _view_for(self, area) -> SiteView:
        """Sicht mit den Einwilligungen einer anderen Einheit (z. B. des Dachverbands,
        der Würden weitergibt); Kennungen und Fotos laufen über diese Webseite."""
        if area.pk == self.area.pk:
            return self
        view = SiteView(self.site, self.base)
        view.area = area
        view.is_unit = False
        view.__dict__["reign_photos"] = self.reign_photos
        # Mitgliederfotos liefert nur die eigene Sicht aus (photo_membership)
        view.__dict__["photos"] = set()
        return view

    def dignity_sources(self, unit: Department | None = None) -> list[tuple]:
        """(Abfrage der Würden, Sicht für die Einwilligungen, Name der vergebenden Einheit
        oder leer, Herkünfte oder None). Dazu, wenn eingeschaltet, die nach unten
        weitergegebenen Würden der Einheiten darüber (nur auf der Hauptseite, nicht auf
        Unterseiten); von ihnen nur die Träger, die aus dieser Einheit (oder einer
        Einheit darunter) kamen (Ralf 2026-10-31)."""

        main = unit is None
        if unit is None and self.is_unit:
            unit = self.org  # Webseite einer Untereinheit: ihre eigenen Würden
        public = Dignity.objects.filter(is_public=True)
        sources = [(public.filter(organization=self.area, unit=unit), self, "", None)]
        if not (main and self.site.include_parent_honors):
            return sources
        shared = public.filter(share_down=True, is_archived=False)
        if self.is_unit:
            above = UnitTree.of(self.area.pk).ancestors(self.org.pk)[1:]
            q = Q(unit__isnull=True) | Q(unit_id__in=above)
            mine = list(subtree_ids(self.org))
            sources.append((shared.filter(q, organization=self.area), self, self.area.name, mine))
        # Einheiten darüber sehen nur den Verein selbst als Herkunft, nicht seine Züge
        for parent in self.area.ancestors()[1:]:
            if parent.type == Organization.Type.PLATFORM or not parent.is_active:
                continue
            sources.append(
                (
                    shared.filter(organization=parent, unit=None),
                    self._view_for(parent),
                    parent.name,
                    [self.area.pk],
                )
            )
        return sources

    @staticmethod
    def _with_reigns(qs, origins):
        """Würden mit mindestens einer (passenden) Regentschaft, Anzahl in reign_count."""
        q = Q(reigns__origin_id__in=origins) if origins is not None else Q()
        return qs.annotate(reign_count=Count("reigns", filter=q)).filter(reign_count__gt=0)

    def dignity_on(self, dignity) -> bool:
        """Würde auf dieser Webseite eingeschaltet (Häkchen im Menü, Ralf 2026-10-31)?"""
        return self.site.block_on(f"dignity:{dignity.pk}")

    @cached_property
    def dignity_slugs(self) -> dict[int, dict]:
        """Lesbare Adressen der Würden dieser Webseite (Webseite #149): eigene vor
        weitergegebenen; trifft eine weitergegebene auf eine schon vergebene Adresse, bekommt
        sie einen Zusatz. Frühere Adressen leiten weiter, solange keine andere sie trägt."""
        result: dict[int, dict] = {}
        used: set[str] = set()
        for qs, _view, _owner, _origins in self.dignity_sources():
            for d in qs.order_by("pk"):
                base = d.web_slug or unit_slug(d.plural or d.name)
                slug, n = base, 2
                while slug in used:
                    slug, n = f"{base}-{n}", n + 1
                used.add(slug)
                result[d.pk] = {"slug": slug, "aliases": list(d.web_slug_history or [])}
        for item in result.values():
            item["aliases"] = [a for a in item["aliases"] if a not in used]
        return result

    def honors(self, unit: Department | None = None) -> list[dict]:
        """Öffentliche Würden mit aktuellen Trägern und Chronik (neueste zuerst);
        im Menü ausgeschaltete Würden fehlen."""
        result = []
        for dignities, view, owner, origins in self.dignity_sources(unit):
            for dignity in dignities:
                if not self.dignity_on(dignity):
                    continue
                item = view._dignity_entry(dignity, self, origins)
                if item:
                    if owner:
                        item["owner"] = owner
                    if unit is None:
                        item.update(self.dignity_slugs.get(dignity.pk, {}))
                    result.append(item)
        return result

    def _dignity_entry(self, dignity, site: SiteView, origins=None) -> dict | None:
        """Eine Würde mit ihren Regentschaften; Einwilligungen aus dieser Sicht, Kennungen
        und Foto-Adressen von der Webseite ``site``. ``origins``: nur Träger aus diesen
        Einheiten (weitergegebene Würde); die Ordnungszahl zählt trotzdem über alle."""

        reigns = list(
            dignity.reigns.select_related("person", "photo").prefetch_related("companions__person")
        )
        reigns.sort(key=lambda r: (r.sort_year, r.valid_from or datetime.date.min))
        numbers = ordinals(reigns, per_reign=dignity.count_each_reign) if dignity.numbered else {}
        if origins is not None:
            reigns = [r for r in reigns if r.origin_id in origins]
        self.people.load(
            pk for r in reigns for pk in (r.person_id, *(c.person_id for c in r.companions.all()))
        )
        seen: dict[str, int] = {}
        entries = []
        for reign in reigns:
            who = f"p{reign.person_id}" if reign.person_id else f"n{reign.name.strip().lower()}"
            seen[who] = seen.get(who, 0) + 1
            holder = self.person(
                reign.person,
                reign.name,
                category=Category.HONORS,
                ordinal=numbers.get(reign.pk),
                area="honors",
            )
            if holder is None:
                continue
            companions = []
            for c in reign.companions.all():
                entry = self.person(c.person, c.name, category=Category.HONORS, area="honors")
                if entry:
                    companions.append({"label": c.label, **entry})
            photo = getattr(reign, "photo", None)
            photo_url = None
            if photo is not None and holder["name"] != "N. N." and self._photo_ok(reign):
                token = site.token("reignphoto", reign.pk)
                site.reign_photos[token] = photo
                photo_url = site.url(f"honors/photos/{token}/")
            entries.append(
                {
                    "year": reign.year,
                    "from": reign.valid_from,
                    "until": reign.valid_until,
                    "period": reign.period_text,
                    "holder": holder,
                    "companions": companions,
                    "note": reign.note,
                    "photo_url": photo_url,
                    "times": seen[who],
                    "_sort": reign.sort_year,
                    "_end": reign.end_year,
                    # Genauer Zeitraum, der heute gilt, auch mit Enddatum (Audit 31.10.
                    # M31-05); vorher zählte nur ein offenes Ende
                    "_open": reign.valid_from is not None
                    and reign.valid_from <= self.today
                    and (reign.valid_until is None or reign.valid_until >= self.today),
                }
            )
        if not entries:
            return None
        # Jahresangaben: der letzte bekannte Träger bis heute; ein schon für die Zukunft
        # eingetragenes Jahr verdrängt den laufenden nicht
        known = [e["_sort"] for e in entries if e["_sort"] <= self.today.year]
        latest = max(known) if known else None
        current = [e for e in entries if e["_open"] or (e["year"] and e["_sort"] == latest)]
        # Gibt es einen Träger im laufenden Jahr? Sonst zeigt die Webseite gleich
        # alle Träger statt des letzten und einer zugeklappten Chronik (Ralf 31.10.)
        this_year = self.today.year
        current_year = any(
            e["_open"] or (e["year"] and e["year"] <= this_year <= (e["_end"] or e["year"]))
            for e in current
        )
        for e in entries:
            e.pop("_sort")
            e.pop("_open")
            e.pop("_end")
        entries.reverse()
        return {
            "id": site.token("dignity", dignity.pk),
            "name": dignity.name,
            "name_plural": dignity.plural,
            "current": current,
            "current_year": current_year,
            "reigns": entries,
        }

    def honors_label(self) -> str:
        """Menü und Überschrift der Majestäten: bei nur einer Würde ihr Name
        (Mehrzahl, sobald es mehr als eine Regentschaft gibt), sonst „Majestäten“;
        ein eigener Name für „Würdenträger“ geht vor."""
        if self.site.block_name("honors"):
            return self.site.block_name("honors")
        dignities = []
        for qs, _view, _owner, origins in self.dignity_sources():
            dignities += [
                d for d in self._with_reigns(qs, origins).order_by("pk") if self.dignity_on(d)
            ]
        if len(dignities) != 1:
            # Vereinsneutral, außer mit Schießsport (UX-Audit WS-12)
            return "Majestäten" if module_on(self.site.organization, "shooting") else "Würdenträger"
        dignity = dignities[0]
        return dignity.plural if dignity.reign_count > 1 else dignity.name

    def honors_menu(self) -> dict:
        """Unterpunkte des Menüs „Würdenträger“: je Würde mit Regentschaften ihr Name
        (Mehrzahl ab zwei Regentschaften), dazu „Ehrungen“, wenn es Träger gibt."""
        dignities = []
        if self.site.block_on("honors"):
            for qs, _view, _owner, origins in self.dignity_sources():
                for d in self._with_reigns(qs, origins):
                    if not self.dignity_on(d):
                        continue
                    label = d.plural if d.reign_count > 1 else d.name
                    dignities.append(
                        {
                            "id": self.token("dignity", d.pk),
                            "label": label,
                            "slug": self.dignity_slugs.get(d.pk, {}).get("slug"),
                        }
                    )
        honorary = self.honorary() if self.site.block_on("honorary") else []
        return {
            "label": self.site.block_name("honors") or "Würdenträger",
            "dignities": dignities,
            "honorary": bool(honorary),
            "honorary_label": (
                self.site.block_name("honorary")
                or (honorary[0]["heading"] if len(honorary) == 1 else "Ehrungen")
            )
            if honorary
            else None,
        }

    @cached_property
    def reign_photos(self) -> dict:
        return {}

    def reign_photo(self, token: str):
        if not self.reign_photos:
            self.honors()
            for u in self.units:
                self.honors(u)
        for known, photo in self.reign_photos.items():
            if hmac.compare_digest(known, token):
                return photo
        return None

    # --- Untereinheiten ---

    @cached_property
    def units(self) -> list[Department]:
        mode = self.site.units_mode
        if mode == Website.Units.NONE or not self.site.block_on("units"):
            return []
        qs = services.units_below(self.org).filter(is_active=True)
        if mode == Website.Units.SELECTED:
            qs = qs.filter(pk__in=self.site.unit_ids or [])
        return services.in_tree_order(qs)

    @cached_property
    def unit_roles(self) -> dict[int, list[DepartmentRole]]:
        """Rollen der Untereinheiten auf der Webseite je Untereinheit, in einer Abfrage
        (vorher je Untereinheit eine; bei 17 Zügen 17 Abfragen je Vorstandsseite)."""
        result: dict[int, list[DepartmentRole]] = {u.pk: [] for u in self.units}
        rows = DepartmentRole.objects.filter(
            department__in=[u.pk for u in self.units], on_website=True
        ).order_by("position", "name")
        for role in rows:
            result[role.department_id].append(role)
        return result

    def roles_of_unit(self, u: Department) -> list[DepartmentRole]:
        if u.pk in self.unit_roles:
            return self.unit_roles[u.pk]
        rows = DepartmentRole.objects.filter(department=u, on_website=True)
        return list(rows.order_by("position", "name"))

    @cached_property
    def unit_slugs(self) -> dict[int, str]:
        seen: dict[str, int] = {}
        result = {}
        for u in self.units:
            slug = unit_slug(u.short_name or u.name)
            n = seen.get(slug, 0) + 1
            seen[slug] = n
            result[u.pk] = slug if n == 1 else f"{slug}-{n}"
        return result

    def unit_by_slug(self, slug: str) -> Department | None:
        return next((u for u in self.units if self.unit_slugs[u.pk] == slug), None)

    @cached_property
    def units_with_events(self) -> set[int]:
        """Untereinheiten mit anstehenden öffentlichen Terminen (Auswahl „Termine für“)."""
        if not self.site.block_on("events") or not self.units:
            return set()

        now = timezone.now()
        qs = Event.objects.filter(
            organization=self.area,
            department__in=self.units,
            visibility=Event.Visibility.PUBLIC,
            source_stale=False,
        )
        return {
            o.event.department_id for o in occurrences(qs, now, now + datetime.timedelta(days=400))
        }

    def unit_summary(self, u: Department) -> dict:
        text = self.unit_text(u)
        parent = self.unit_slugs.get(u.parent_id) if u.parent_id != self.org.pk else None
        return {
            "slug": self.unit_slugs[u.pk],
            "name": u.name,
            "short_name": u.short_name,
            "founding_year": u.founding_year,
            "parent": parent,
            "has_events": u.pk in self.units_with_events,
            "logo_url": self.abs(u.logo.url) if u.logo else None,
            "image": self.image(text.published_image) if text else None,
        }

    @cached_property
    def unit_texts(self) -> dict[int, WebsiteText]:
        """Veröffentlichte Texte aller Untereinheiten mit einer Abfrage (GA-P01)."""
        result: dict[int, WebsiteText] = {}
        for text in (
            self.published_texts()
            .filter(kind=WebsiteText.Kind.UNIT)
            .exclude(department=None)
            .select_related("published_image")
            .order_by("pk")
        ):
            result.setdefault(text.department_id, text)
        return result

    def unit_text(self, u: Department) -> WebsiteText | None:
        return self.unit_texts.get(u.pk)

    def unit_detail(self, u: Department) -> dict:
        text = self.unit_text(u)
        rows = []
        if self.site.block_on("board"):
            for role in self.roles_of_unit(u):
                holders, keys = [], set()
                for h in self.unit_role_holders.get(role.pk, []):
                    entry = self.person(h.membership.person, details=True, area="board")
                    if entry:
                        holders.append(entry)
                        keys.add(self._holder_key(h.membership.person, ""))
                item = self._role_entry("unitrole", role, holders, role.contact_email)
                if item:
                    rows.append((frozenset(keys), item))
        roles = self._grouped(rows)
        return {
            **self.unit_summary(u),
            "title": text.published_title if text else u.name,
            "text": content.public_body(text.published_body, self.site) if text else "",
            "image": self.shown_image(text) if text else None,
            "gallery": self.gallery(text) if text else [],
            "gallery_interval": text.published_gallery_interval if text else GALLERY_INTERVAL,
            "gallery_random": text.published_gallery_random if text else False,
            "show_captions": text.published_show_captions if text else False,
            "roles": roles,
            "social": self.social(u) if self.site.block_on("social") else [],
            # Eigene Homepage der Untereinheit, nur wenn dort freigegeben
            "homepage": u.website if u.website and u.website_on_site else None,
            "homepage_image": self.abs(u.website_image.url)
            if u.website and u.website_on_site and u.website_image
            else None,
            "posts": self.posts_available(u.pk)
            if self.site.block_on("posts")
            else {"instagram": False, "facebook": False, "own": False},
            "honors": self.honors(u) if self.site.block_on("honors") else [],
            "events_url": self.url(f"events/?einheit={self.unit_slugs[u.pk]}")
            if self.site.block_on("events")
            else None,
            # Abschnitte der Seite (#491): feste Blöcke (Text der Seite, Kontakt, Homepage,
            # Majestäten, Termine, Beiträge, Folgt …) und eigene, in Reihenfolge
            "sections": self.unit_sections(text),
        }

    def unit_sections(self, text: WebsiteText | None) -> list[dict]:
        from .home import UNIT_BUILTINS, normalize_unit, resolve
        from .public_data import event_entry

        sections = normalize_unit(text.published_sections if text else [])
        return resolve(self, sections, UNIT_BUILTINS, event_entry, builtin_on=True)

    # --- Sonstiges ---

    def abs(self, url: str) -> str:
        return url if url.startswith("http") else f"{self.base}{url}"

    def social(self, owner) -> list[dict]:
        return [
            {"kind": s.kind, "label": s.get_kind_display(), "url": s.url, "display": s.display}
            for s in SocialLink.objects.filter(organization=owner)
        ]

    def image(self, image: WebsiteImage | None) -> dict | None:
        if image is None:
            return None
        # Immer mit Fassung (auch „-v0“): Die Webseite darf solche Adressen einen Tag im
        # Browser behalten, weil ein neuer Ausschnitt eine neue Adresse bekommt (Ladezeiten
        # der Vereinswebseite 14.11.)
        versioned = f"{image.key}-v{image.version}"
        return {
            "key": image.key,
            "url": self.url(f"images/{versioned}/"),
            "small_url": self.url(f"images/{versioned}/?size=small"),
            "width": image.width,
            "height": image.height,
            "caption": image.caption,
            # Ohne Alternativtext trägt die Bildunterschrift die Beschreibung, außer
            # das Bild ist ausdrücklich nur Schmuck (Barrierefreiheit W-06)
            "alt": image.alt_text or ("" if image.decorative else image.caption),
            # Urheber/in (Ralf 15.11.): auch ohne Bildunterschrift, die Webseite zeigt
            # „Foto: …“ (Namensnennung, § 13 UrhG)
            "credit": image.credit,
        }

    # --- Social-Media-Beiträge (lokal gespeichert, nie von Meta ausgeliefert) ---

    @cached_property
    def social_feeds(self) -> list:
        from .social_models import SocialFeed

        if not module_on(self.site.organization, "social"):
            return []
        return [
            f
            for f in SocialFeed.objects.filter(website=self.site)
            if f.department_id is None or f.department_id in self.unit_slugs
        ]

    def posts_available(self, department_id: int | None = None) -> dict[str, bool]:
        """Welche Kanäle Beiträge haben (Info für Menü und Startseiten-Bausteine); „own“ sind
        eigene Beiträge (#707)."""
        from .social_models import SocialPost

        result = {}
        for kind in ("instagram", "facebook"):
            feeds = [
                f for f in self.social_feeds if f.kind == kind and f.department_id == department_id
            ]
            result[kind] = SocialPost.objects.filter(
                feed__in=feeds, state=SocialPost.State.VISIBLE
            ).exists()
        result["own"] = self.news_posts(department_id).exists()
        return result

    def news_posts(self, department_id: int | None = None, all_units: bool = False):
        """Eigene Beiträge, die die Webseite zeigt (in der Vorschau auch Entwürfe)."""
        from .news_models import NewsPost

        qs = NewsPost.objects.filter(website=self.site)
        if not all_units:
            qs = qs.filter(department_id=department_id)
        if getattr(self.site, "draft_shown", False):
            return qs
        return qs.exclude(published_at=None)

    def posts(
        self,
        kind: str | None,
        department_id: int | None,
        limit: int,
        days: int | None = None,
        offset: int = 0,
    ) -> list[dict]:
        """Neueste sichtbare Beiträge; mit ``days`` nur die der letzten so vielen Tage.
        Eigene Beiträge (``kind`` „own“ oder alle) stehen nach Datum zwischen denen aus
        Instagram und Facebook; ``offset`` überspringt so viele (Seiten im Archiv)."""
        import datetime

        from django.utils import timezone

        from .social_models import SocialPost

        since = timezone.now() - datetime.timedelta(days=days) if days is not None else None
        want = offset + limit
        entries: list[tuple] = []
        if kind != "own":
            feeds = [
                f
                for f in self.social_feeds
                if f.department_id == department_id and (kind is None or f.kind == kind)
            ]
            qs = (
                SocialPost.objects.filter(feed__in=feeds, state=SocialPost.State.VISIBLE)
                .select_related("feed")
                .prefetch_related("images", "comments")
                .order_by("-published_at", "-pk")
            )
            if since is not None:
                qs = qs.filter(published_at__gte=since)
            entries += [(p.published_at, p) for p in qs[:want]]
        if kind in (None, "own"):
            draft = getattr(self.site, "draft_shown", False)
            field = "date" if draft else "published_date"
            qs = self.news_posts(department_id).order_by(f"-{field}", "-pk")
            if since is not None:
                qs = qs.filter(**{f"{field}__gte": timezone.localtime(since).date()})
            entries += [(self._news_moment(p), p) for p in qs[:want]]
        entries.sort(key=lambda e: e[0], reverse=True)
        return [
            self.post_entry(p) if isinstance(p, SocialPost) else self.news_entry(p)
            for _, p in entries[offset:want]
        ]

    def _news_values(self, post) -> dict:
        """Entwurf (Vorschau) oder veröffentlichte Fassung eines eigenen Beitrags."""
        if getattr(self.site, "draft_shown", False):
            return {
                "title": post.title,
                "date": post.date,
                "body": post.body,
                "images": post.images,
                "videos": post.videos,
            }
        return {
            "title": post.published_title,
            "date": post.published_date or post.date,
            "body": post.published_body,
            "images": post.published_images,
            "videos": post.published_videos,
        }

    def _news_moment(self, post):
        """Zeitpunkt zum Einsortieren: Mittag des Tages (Ortszeit)."""
        import datetime

        from django.utils import timezone

        day = self._news_values(post)["date"]
        return timezone.make_aware(datetime.datetime.combine(day, datetime.time(12, 0)))

    def news_entry(self, post, full: bool = False) -> dict:
        """Eigener Beitrag (#707): Titel, Datum, Text (Markdown), Bilder und Videos als Link."""
        from . import news
        from .content import public_body

        v = self._news_values(post)
        ids = list(v["images"] or [])
        ids += [x["image"] for x in v["videos"] or [] if isinstance(x, dict) and x.get("image")]
        known = {i.pk: i for i in WebsiteImage.objects.filter(website=self.site, pk__in=ids)}
        teaser, more = news.excerpt(v["body"])
        entry = {
            "id": self.token("news", post.pk),
            "kind": "own",
            "kind_label": "",
            "account": "",
            "media_type": "text",
            "slug": post.slug,
            "title": v["title"],
            "date": v["date"].isoformat(),
            "published_at": self._news_moment(post).isoformat(),
            "excerpt": teaser,
            "has_more": more or len(ids) > 1,
            "text": public_body(v["body"], self.site),
            "permalink": None,
            "images": [self.image(known[i]) for i in v["images"] or [] if i in known],
            "videos": [
                {
                    "url": x.get("url", ""),
                    "title": x.get("title", ""),
                    "image": self.image(known.get(x.get("image"))),
                }
                for x in v["videos"] or []
                if isinstance(x, dict) and x.get("url")
            ],
            "unit": self.unit_slugs.get(post.department_id) if post.department_id else None,
        }
        if not full:
            # In Listen nur der Anriss; der ganze Text steht auf der Seite des Beitrags
            entry["text"] = ""
        return entry

    def news_post(self, slug: str) -> dict | None:
        post = self.news_posts(all_units=True).filter(slug=slug).first()
        if post is None or (post.department_id and post.department_id not in self.unit_slugs):
            return None
        return self.news_entry(post, full=True)

    def post_entry(self, post) -> dict:
        return {
            "id": self.token("post", post.pk),
            "kind": post.feed.kind,
            "kind_label": "Instagram" if post.feed.kind == "instagram" else "Facebook",
            "account": post.feed.account_name,
            "media_type": post.media_type,
            "text": post.text,
            "published_at": post.published_at.isoformat(),
            "permalink": post.permalink if post.feed.show_link else None,
            # Likes bzw. Reaktionen und Kommentarzahl nur, wenn der Kanal sie zeigt
            "likes": post.like_count if post.feed.show_counts else None,
            "comment_count": post.comment_count if post.feed.show_counts else None,
            "comments": [
                {
                    "author": c.author,
                    "text": c.text,
                    "published_at": c.published_at.isoformat(),
                }
                for c in post.comments.all()
                if c.state == "visible"
            ]
            if post.feed.comments != "off"
            else [],
            "images": [
                {
                    "url": self.url(f"posts/images/{i.key}/"),
                    "small_url": self.url(f"posts/images/{i.key}/?size=small"),
                    "width": i.width,
                    "height": i.height,
                    "alt": i.alt_text,
                    "is_video": i.is_video,
                }
                for i in post.images.all()
            ],
        }

    def public_post_image(self, key: str):
        from .social_models import SocialPost, SocialPostImage

        image = (
            SocialPostImage.objects.filter(key=key, post__state=SocialPost.State.VISIBLE)
            .select_related("post")
            .first()
        )
        if image is None or image.post.feed_id not in {f.pk for f in self.social_feeds}:
            return None
        return image

    def published_texts(self):
        if getattr(self.site, "draft_shown", False):
            # Vorschau (Website.apply_draft): Entwürfe der Texte samt Abschnitten
            return DraftTexts(WebsiteText).filter(website=self.site)
        return WebsiteText.objects.filter(website=self.site).exclude(published_at=None)

    def public_image(self, key: str) -> WebsiteImage | None:
        image = WebsiteImage.objects.filter(website=self.site, key=key).first()
        if image is None and "-v" in key:
            # Adresse mit Fassung (``<key>-v3``); ältere Fassungen zeigen das aktuelle Bild
            base, _, version = key.rpartition("-v")
            if version.isdigit():
                image = WebsiteImage.objects.filter(website=self.site, key=base).first()
        if image is None:
            return None
        marker = f"bild:{key}"
        for t in self.published_texts():
            if (
                t.published_image_id == image.pk
                or marker in t.published_body
                or image.pk in (t.published_gallery or [])
                or image.pk in content.timeline_images(t.published_timeline)
                or image.pk in content._section_images(t.published_sections)
                or image.key in self.section_text_keys(t.published_sections)
            ):
                if t.kind != WebsiteText.Kind.UNIT or t.department_id in self.unit_slugs:
                    return image
        if self.header_image_pks and (
            image.pk in self.header_image_pks or image.pk in self.header_image_narrow_pks
        ):
            # Kopfbild der Webseite (Ralf 05.11.) und seine Fassung für schmale Bildschirme
            # (#73), in der Vorschau auch die des Entwurfs
            return image
        if image.pk in self.home_image_ids or image.key in self.home_text_image_keys:
            # Bilder eingeschalteter Abschnitte der Startseite (G3), in der Vorschau des Entwurfs,
            # auch als ``bild:`` im Text eines Abschnitts (#415)
            return image
        # Galerie (Ralf 05.11.): Bilder und Titelbilder sichtbarer Alben
        from . import gallery

        if image.pk in gallery.visible_image_ids(self.site):
            return image
        # Eigene Beiträge unter „Aktuelles“ (#707): Bilder, Vorschaubilder der Videos und
        # Bilder im Text (in der Vorschau die des Entwurfs)
        if image.pk in self.news_image_ids or image.key in self.news_image_keys:
            return image
        return None

    @cached_property
    def _news_shown(self) -> list:
        if not self.site.block_on("posts"):
            return []
        return [
            p
            for p in self.news_posts(all_units=True)
            if p.department_id is None or p.department_id in self.unit_slugs
        ]

    @cached_property
    def news_image_ids(self) -> set[int]:
        ids: set[int] = set()
        for p in self._news_shown:
            v = self._news_values(p)
            ids.update(i for i in v["images"] or [] if isinstance(i, int))
            ids.update(
                x["image"]
                for x in v["videos"] or []
                if isinstance(x, dict) and isinstance(x.get("image"), int)
            )
        return ids

    @cached_property
    def news_image_keys(self) -> set[str]:
        from .content import _IMAGE_KEY

        keys: set[str] = set()
        for p in self._news_shown:
            keys.update(_IMAGE_KEY.findall(self._news_values(p)["body"] or ""))
        return keys

    def image_credits(self) -> list[str]:
        """Bildnachweis fürs Impressum (Ralf 15.11.): Urheber/innen aller Bilder, die auf
        der Webseite zu sehen sind, ohne Doppelte, alphabetisch."""
        names: dict[str, str] = {}
        candidates = (
            WebsiteImage.objects.filter(website=self.site)
            .exclude(credit="")
            .only("pk", "key", "credit")
            .order_by("pk")[:CREDITS_MAX]
        )
        for image in candidates:
            if image.credit.casefold() in names:
                continue
            if self.public_image(image.key) is not None:
                names[image.credit.casefold()] = image.credit
        return sorted(names.values(), key=str.casefold)

    @cached_property
    def home_image_ids(self) -> set[int]:
        from .home import image_ids
        from .models import normalize_home_sections

        return image_ids(normalize_home_sections(self.site.home_sections))

    @cached_property
    def home_text_image_keys(self) -> set[str]:
        from .home import text_image_keys
        from .models import normalize_home_sections

        return text_image_keys(normalize_home_sections(self.site.home_sections))

    @staticmethod
    def section_text_keys(sections) -> set[str]:
        from .home import normalize_page, text_image_keys

        return text_image_keys(normalize_page(sections)) if sections else set()

    def _header_pks(self, key: str, flag: str) -> list[int]:
        # Vorschau mit Entwurf (Website.apply_draft): die Kopfbilder des Entwurfs
        if hasattr(self.site, f"draft_{key}"):
            return header_ids(getattr(self.site, f"draft_{key}"))
        return header_ids(
            list(
                WebsiteImage.objects.filter(website=self.site, **{flag: True}).values_list(
                    "pk", flat=True
                )
            )
        )

    @cached_property
    def header_image_pks(self) -> list[int]:
        return self._header_pks("header_image", "header")

    @cached_property
    def header_image_narrow_pks(self) -> list[int]:
        return self._header_pks("header_image_narrow", "header_narrow")

    @property
    def header_image_pk(self) -> int | None:
        return self.header_image_pks[0] if self.header_image_pks else None

    def header_images(self, narrow: bool = False) -> list[dict]:
        """Kopfbilder statt Wappen und Vereinsname (Ralf 05.11., mehrere seit #480): die
        Webseite zeigt bei jedem Aufruf eines davon.

        ``narrow``: Fassungen für schmale Bildschirme (Webseite #73), nur zusammen mit einem
        Kopfbild; ohne sie bleibt es beim Kopfbild."""
        if narrow and not self.header_image_pks:
            return []
        pks = self.header_image_narrow_pks if narrow else self.header_image_pks
        if not pks:
            return []
        images = {i.pk: i for i in WebsiteImage.objects.filter(website=self.site, pk__in=pks)}
        result = []
        for pk in pks:
            image = images.get(pk)
            data = self.image(image)
            if data is not None:
                # Das Bild ersetzt den Vereinsnamen: ohne eigenen Alternativtext steht er dort
                data["alt"] = image.alt_text or self.org.name
                result.append(data)
        return result

    def header_image(self, narrow: bool = False) -> dict | None:
        """Erstes Kopfbild (für Webseiten vor #480, die nur eines kennen)."""
        images = self.header_images(narrow)
        return images[0] if images else None

    def menu(self) -> list[dict]:
        from . import event_page

        return [
            {"slug": t.slug, "title": t.published_title}
            for t in self.published_texts()
            .filter(kind=WebsiteText.Kind.PAGE, show_in_menu=True)
            .select_related("event")
            .order_by("menu_position", "published_title")
            if event_page.in_menu(t, self.today)
        ]

    def page(self, slug: str) -> dict | None:
        from . import event_page

        t = (
            self.published_texts()
            .filter(kind=WebsiteText.Kind.PAGE, slug=slug)
            .select_related("published_image", "event")
            .first()
        )
        if t is None or event_page.hidden(t, self.today):
            return None
        return {
            "slug": t.slug,
            "title": t.published_title,
            "text": content.public_body(t.published_body, self.site),
            "image": self.shown_image(t),
            "show_captions": t.published_show_captions,
            "timeline": self.timeline(t) if t.slug == TIMELINE_SLUG and self.chronicle_on else [],
            # Reihenfolge auf der Webseite; „timeline“ bleibt aufsteigend sortiert, damit
            # die Webseite Kapitel und ihre Ereignisse zusammenhalten kann
            "timeline_newest_first": t.published_timeline_newest_first
            if t.slug == TIMELINE_SLUG
            else False,
            "updated_at": t.published_at,
            # Abschnitte (G4); ohne eigene Abschnitte nur der feste „body“
            "sections": self.page_sections(t),
            # Veranstaltungsseite (A4): Eckdaten, Preise, Anmeldung aus dem Termin
            "event": event_page.public_data(self, t.event) if t.event_id else None,
        }

    def notice(self) -> dict | None:
        """Hinweisleiste (G6) mit Ziel, nur im Zeitraum; sonst None. Hat die gerade gezeigte
        Festzeit einen Hinweis (W8), steht er, solange die Hinweisleiste selbst nichts zeigt."""
        if not self.site.notice_active():
            from .seasons import notice as season_notice

            return season_notice(self.site)
        from . import menu
        from .home import _public_target

        target = self.site.notice_target or None
        known = menu.items(self.site, public_site=self) if target else None
        style = self.site.notice_style or Website.NoticeStyle.ACCENT
        icon = self.site.notice_icon or Website.NoticeIcon.AUTO
        if icon == Website.NoticeIcon.AUTO:
            icon = NOTICE_ICON_FOR_STYLE.get(style, "")
        elif icon == Website.NoticeIcon.NONE:
            icon = ""
        public_target = _public_target(self, target, known, None) if target else None
        return {
            "text": self.site.notice_text.strip(),
            "target": public_target,
            # Aussehen (Ralf 16.11.2026); ältere Webseiten lesen nur text und target
            "style": style,
            "place": self.site.notice_place or Website.NoticePlace.BELOW,
            "icon": icon,
            "button": self.site.notice_button.strip() if public_target else "",
            "date": self._notice_date(target),
        }

    def _notice_date(self, target) -> str | None:
        """Tag für den Countdown: eingetragen, sonst der nächste Einzeltermin des Ziels."""
        if self.site.notice_date:
            return self.site.notice_date.isoformat()
        if isinstance(target, dict) and target.get("event") and self.site.block_on("events"):
            from .home import next_occurrence

            occurrence = next_occurrence(self, target["event"])
            if occurrence is not None and not occurrence.is_cancelled:
                return timezone.localdate(occurrence.starts_at).isoformat()
        return None

    def intros(self) -> dict[str, dict]:
        """Einleitungen der festen Bereiche (G5): Bereich → Text und Bild, nur veröffentlichte."""
        from .variants import INTRO_AREAS

        result = {}
        for t in (
            self.published_texts()
            .filter(kind=WebsiteText.Kind.INTRO, slug__in=INTRO_AREAS)
            .select_related("published_image")
        ):
            text = content.public_body(t.published_body, self.site)
            image = self.shown_image(t)
            if text or image:
                result[t.slug] = {"title": t.published_title, "text": text, "image": image}
        return result

    def page_sections(self, t: WebsiteText) -> list[dict]:
        from .home import PAGE_BUILTINS, normalize_page, resolve
        from .public_data import event_entry

        return resolve(self, normalize_page(t.published_sections), PAGE_BUILTINS, event_entry)

    @cached_property
    def chronicle_on(self) -> bool:
        """Zeitleiste nur mit dem Modul „Chronik“ (der Text der Seite bleibt)."""
        return module_on(self.site.organization, "chronicle")

    def timeline(self, t: WebsiteText) -> list[dict]:
        """Zeitleiste der Chronik nach Jahren; ``until`` = Zeitraum (z. B. 1939–1948),
        ``kind`` = ``chapter`` für eine Zwischenüberschrift (Kapitel)."""
        from .timeline import entry_images, sorted_timeline

        entries = sorted_timeline(t.published_timeline)
        ids = content.timeline_images(entries)
        by_id = (
            {i.pk: i for i in WebsiteImage.objects.filter(website=self.site, pk__in=ids)}
            if ids
            else {}
        )
        result = []
        for e in entries:
            images = [self.image(by_id[pk]) for pk in entry_images(e) if pk in by_id]
            result.append(
                {
                    "kind": e.get("kind") or "event",
                    "year": e["year"],
                    "until": e.get("until"),
                    "title": e.get("title") or "",
                    "text": e.get("text") or "",
                    # bis zu sechs Bilder; „image“ = erstes Bild für ältere Webseiten
                    "images": images,
                    "image": images[0] if images else None,
                    "image_position": e.get("image_position") or "auto",
                }
            )
        return result

    def greeting(self) -> dict | None:
        t = (
            self.published_texts()
            .filter(kind=WebsiteText.Kind.GREETING)
            .select_related("published_image")
            .first()
        )
        if t is None:
            return None
        return {
            "title": t.published_title,
            "text": content.public_body(t.published_body, self.site),
            "image": self.shown_image(t),
            # Bilderkarussell (leer: nur das einzelne Bild wie bisher)
            "gallery": self.gallery(t),
            "gallery_interval": t.published_gallery_interval,
            "gallery_random": t.published_gallery_random,
            "show_captions": t.published_show_captions,
        }

    def gallery(self, t: WebsiteText) -> list[dict]:
        """Bilderkarussell eines veröffentlichten Textes, in seiner Reihenfolge."""
        ids = list(t.published_gallery or [])
        if not ids:
            return []
        by_id = {i.pk: i for i in WebsiteImage.objects.filter(website=self.site, pk__in=ids)}
        return [self.captioned(self.image(by_id[pk]), t) for pk in ids if pk in by_id]

    def shown_image(self, t: WebsiteText) -> dict | None:
        """Bild oben auf der Seite, mit Bildunterschrift nur wenn gewünscht."""
        return self.captioned(self.image(t.published_image), t)

    @staticmethod
    def captioned(image: dict | None, t: WebsiteText) -> dict | None:
        """Bildunterschrift nur liefern, wenn der Text sie zeigen soll (Ralf 02.11.,
        Standard aus). Der Alternativtext bleibt, auch wenn er aus der Unterschrift stammt."""
        if image is not None and not t.published_show_captions:
            image["caption"] = ""
        return image

    # --- Kontakt ---

    def recipient_emails(self, kind: str, role) -> list[str]:
        """Adressen, an die eine Formularnachricht für die Rolle geht."""
        if role.contact_email:
            return [role.contact_email]
        emails = []
        if kind == "role":
            for a in self.role_assignments.get(role.pk, []):
                contact = self.contact(self.holder_person(a)[0])
                email = (contact.email if contact else "") or (a.user.email if a.user_id else "")
                if email:
                    emails.append(email)
        else:
            for h in self.unit_role_holders.get(role.pk, []):
                contact = self.contact(h.membership.person)
                if contact and contact.email:
                    emails.append(contact.email)
        return sorted(set(emails))

    def general_email(self) -> str:

        return effective_contact(self.org).get("email") or ""

    def office(self) -> dict | None:
        """Geschäftsstelle für die Kontaktseite oder ``None`` (``office.py``)."""
        if not office.shown(self.site):
            return None
        name_format = self.site.name_format_for("board")
        return {
            "name": office.name(),
            "email": self.site.office_email or None,
            "phone": self.site.office_phone.strip() or None,
            "hours": self.site.office_hours.strip() or None,
            "recipient": office.RECIPIENT if self.site.office_email else None,
            "people": [
                {
                    "name": format_name(e.first_name, e.last_name, name_format),
                    "activity": e.activity,
                }
                for e in office.staff(self.site, self.today)
            ],
        }

    def recipients(self) -> list[dict]:
        """Wählbare Empfänger im Kontaktformular."""
        result = []
        if self.general_email():
            result.append({"id": "allgemein", "name": f"{self.org.name} (allgemein)"})
        if office.email(self.site):
            result.append({"id": office.RECIPIENT, "name": office.name()})
        # Mehrere Rollen derselben Person(en) erscheinen als ein Empfänger
        found: list[tuple[str, tuple, str, str]] = []
        for role in self.own_roles().filter(on_website=True):
            emails = self.recipient_emails("role", role)
            if emails:
                found.append(("", tuple(emails), self.token("role", role.pk), role.name))
        for u in self.units:
            for role in self.roles_of_unit(u):
                emails = self.recipient_emails("unitrole", role)
                if emails:
                    found.append(
                        (u.name, tuple(emails), self.token("unitrole", role.pk), role.name)
                    )
        groups: dict[tuple, list] = {}
        for unit_name, emails, rid, name in found:
            groups.setdefault((unit_name, emails), [rid, []])[1].append(name)
        for (unit_name, _), (rid, names) in groups.items():
            label = self.join_names(names)
            result.append({"id": rid, "name": f"{label} ({unit_name})" if unit_name else label})
        self._recipient_alias = {
            r: groups[(unit_name, emails)][0] for unit_name, emails, r, _ in found
        }
        return result

    def recipient_id(self, rid: str) -> str:
        """Id des Empfängers im Kontaktformular, unter der die Rolle dort steht
        (zusammengefasste Rollen teilen sich die Id der ersten)."""
        if not hasattr(self, "_recipient_alias"):
            self.recipients()
        return self._recipient_alias.get(rid, rid)

    def resolve_recipient(self, rid: str) -> tuple[str, list[str]] | None:
        if rid == "allgemein":
            email = self.general_email()
            return (f"{self.org.name}", [email]) if email else None
        if rid == office.RECIPIENT:
            email = office.email(self.site)
            return (office.name(), [email]) if email else None
        for role in self.own_roles().filter(on_website=True):
            if hmac.compare_digest(self.token("role", role.pk), rid):
                emails = self.recipient_emails("role", role)
                return (role.name, emails) if emails else None
        for u in self.units:
            for role in self.roles_of_unit(u):
                if hmac.compare_digest(self.token("unitrole", role.pk), rid):
                    emails = self.recipient_emails("unitrole", role)
                    return (f"{role.name} ({u.name})", emails) if emails else None
        return None
