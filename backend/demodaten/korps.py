"""Zusätzlicher Demoverein für den Testserver: Schützenverein mit Korps (alles erfunden).

Aufbau: Verein → Korps → Züge (das Tambourkorps ohne Züge). Alle schaltbaren Module und
Zusatzfunktionen sind an. Angelegt werden Mitglieder, Ämter in Verein, Korps und Zügen,
Zugänge, Kasse, Beiträge, Satzung, Dokumente, Termine, Würden, Wettbewerbe, Meldungen,
Rundschreiben-Entwurf, Webseite mit Chronik, Impressum, Briefbogen, Musik (Tambourkorps mit
Auftritt und Notenbestand), Aufgaben, Material, Pinnwand, Sammelbestellungen, Training mit
Schießnachweis, Versammlungen und Haushaltsplan.

Wiederholbar: Vorhandenes bleibt, wie es ist. Andere Organisationen (z. B. die
Pilotorganisationen aus ``seed_testdata``) fasst der Befehl nicht an.
"""

from __future__ import annotations

import datetime
import random
from decimal import Decimal

from django.core.files.base import ContentFile
from django.db import models
from django.utils import timezone

from access import staff
from access.catalog import (
    AUDIT_VIEW,
    BILLING_EDIT,
    BILLING_VIEW,
    CIRCULARS_EDIT,
    DOCS_EDIT,
    DOCS_VIEW,
    ENTRIES_EDIT,
    EVENTS_EDIT,
    EXPORT_LISTS,
    FINANCE_EDIT,
    FINANCE_VIEW,
    MEMBERS_EDIT,
    MEMBERS_VIEW,
    SWITCHABLE_MODULES,
    codes_for,
)
from access.models import Employment, Role, RoleAssignment
from accounts.models import User
from billing.models import FeeRate
from billing.services import settings_for
from circulars.models import Circular, CircularTemplate
from competitions.models import Competition, Score, Scoring, Series, Starter
from customfields.models import FieldDefinition, FieldValue
from documents.models import Document, DocumentVersion, Folder
from entries import services as es
from entries.models import Call, CallBlock, Entry, EntryAnswer, EntryVersion
from events.models import Event
from events.seed import _at, _cat, _event, _next
from events.services import ensure_categories
from finance import budget as fb
from finance import seed as fs
from finance.models import Account, Budget, BudgetLine, Category
from finance.seed import seed_projects
from honors.models import Companion, Dignity, Reign
from letterhead.seed import ROLE_MAILS
from materials.models import MaterialEventLink, MaterialItem, MaterialTodoLink
from meetings import services as ms
from meetings.access import Scope
from meetings.models import AgendaItem, Meeting, MeetingKind, Resolution, agenda_numbers
from memberaccess.models import PortalAccess
from members import services as member_services
from members.models import DepartmentRoleHolder, ExitReason, Gender, Membership, MemberType
from music.models import (
    Arrangement,
    Assignment,
    EnsembleTemplate,
    EnsembleTemplatePosition,
    Equipment,
    Musician,
    Performance,
    Piece,
    Position,
    ProgramEntry,
    Skill,
)
from orders.models import MemberOrder, MemberOrderLine, OrderArticle, OrderCampaign
from organizations.imprint import ensure
from organizations.imprint_generator import privacy_for
from organizations.imprint_seed import _untouched
from organizations.models import Department, DepartmentRole, Imprint, Organization, SocialLink
from pinboard.models import Notice
from pinboard.services import author_name
from places.models import Place
from statutes.models import Kind, StatutePublication, StatuteVersion
from statutes.seed import demo_pdf
from teams.models import Team, TeamMember
from todos.models import Todo, TodoShare
from training import services as ts
from training.models import Attendance, TrainingSession
from website import privacy
from website.content_models import WebsiteText
from website.models import Website, WebsiteDomain
from website.seed import _social_posts

CLUB_NAME = "Schützenverein Musterstadt 1823 e.V."
SLUG = "sv-musterstadt"
DOMAIN = f"{SLUG}.test"
WEB_DOMAIN = f"www.{DOMAIN}"
POSTAL_CODE, CITY = "12345", "Musterstadt"

CLUB = {
    "short_name": "SV Musterstadt",
    "founding_year": 1823,
    "street": "Am Schützenplatz 3",
    "postal_code": POSTAL_CODE,
    "city": CITY,
    "contact_email": f"vorstand@{DOMAIN}",
    "primary_color": "#14365d",
    "accent_color": "#c8a13a",
    "department_label": "Korps",
    "department_label_plural": "Korps",
    "department_label_gender": "n",
    "department_label_genitive": "des Korps",
    "department_label_en": "Corps",
    "department_label_plural_en": "Corps",
    "allow_multiple_departments": False,
    # Alle Zusatzfunktionen an
    "member_portal_enabled": True,
    "department_access_enabled": True,
    "tax_areas_enabled": True,
    "cash_counts_enabled": True,
    "reserves_enabled": True,
    "datev_enabled": True,
    "datev_consultant": "1234567",
    "datev_client": "12345",
}

# Korps mit Gründungsjahr und Zügen (alle Namen erfunden); ohne Züge: Mitglieder direkt im Korps
KORPS = [
    (
        "Grenadierkorps",
        "Gren",
        1823,
        ["Grenadierzug Eichenlaub", "Grenadierzug Treue Kameraden", "Grenadierzug Frohsinn"],
    ),
    (
        "Jägerkorps",
        "Jäger",
        1850,
        [
            "Jägerzug Grünröcke",
            "Jägerzug Waldeslust",
            "Jägerzug Hörnerklang",
            "Jägerzug Edelweiß",
        ],
    ),
    ("Schützenlust", "Lust", 1902, ["Zug Fröhliche Runde", "Zug Gut Schuss"]),
    ("Artilleriekorps", "Art", 1927, ["Batterie Donnerhall", "Batterie Pulverdampf"]),
    ("Reiterkorps", "Reiter", 1955, ["Reiterzug Steigbügel", "Reiterzug Hufeisen"]),
    ("Scheibenschützen", "Scheibe", 1978, ["Zug Ins Schwarze", "Zug Zehner"]),
    ("Tambourkorps Musterstadt", "Tambour", 1888, []),
]
KORPS_ROLES = [
    # (Name, Rechte im Korps)
    (
        "Major",
        [
            MEMBERS_VIEW,
            MEMBERS_EDIT,
            EXPORT_LISTS,
            BILLING_VIEW,
            EVENTS_EDIT,
            DOCS_EDIT,
            CIRCULARS_EDIT,
            ENTRIES_EDIT,
        ],
    ),
    ("Adjutant", [MEMBERS_VIEW, EVENTS_EDIT, ENTRIES_EDIT]),
    ("Fahnenträger", []),
]
ZUG_ROLES = ["Oberleutnant", "Leutnant", "Spieß", "Kassierer"]

CLUB_ROLES = {
    "Vorstand": None,  # alle Rechte
    "Kassierer": [
        MEMBERS_VIEW,
        EXPORT_LISTS,
        FINANCE_VIEW,
        FINANCE_EDIT,
        BILLING_VIEW,
        BILLING_EDIT,
    ],
    "Schriftführer": [
        MEMBERS_VIEW,
        MEMBERS_EDIT,
        AUDIT_VIEW,
        EVENTS_EDIT,
        DOCS_VIEW,
        DOCS_EDIT,
        CIRCULARS_EDIT,
    ],
}
# Ämter für Webseite und Chronik (ohne Rechte)
BOARD_POSITIONS = ["Präsident", "Vizepräsident", "Oberst", "Geschäftsführer", "Schatzmeister"]

TYPES = [
    # (Name, gemeldet, aktiv, zählt für Dauer, Jahresbeitrag)
    ("aktiv", True, True, True, "60.00"),
    ("passiv", True, False, True, "30.00"),
    ("Ehrenmitglied", True, False, True, "0.00"),
    ("Jungschütze", True, True, True, "20.00"),
]

FIRST_M = [
    "Albert", "Bruno", "Carsten", "Dennis", "Emil", "Felix", "Gregor", "Hannes", "Ingo",
    "Jakob", "Kurt", "Ludwig", "Malte", "Nils", "Oskar", "Paul", "Robert", "Sven", "Timo",
    "Ulrich", "Viktor", "Walter", "Yannick",
]  # fmt: skip
FIRST_F = [
    "Anke", "Britta", "Carla", "Dana", "Eva", "Frieda", "Greta", "Hanna", "Ida", "Julia",
    "Klara", "Luise", "Mia", "Nora", "Paula", "Rita", "Svenja", "Theresa",
]  # fmt: skip
LAST = [
    "Musterfeld", "Beispielhoff", "Probst-Erfunden", "Testermann", "Ausdenk", "Annahmer",
    "Platzhalter-Berg", "Fiktiwski", "Vorlagenberg", "Entwurfner", "Schablonenkamp",
    "Modellhaus", "Exemplarius", "Simulanski", "Musterkötter", "Probandt", "Skizzenbach",
    "Erdachtberg", "Ausgedachtler", "Pseudonymer",
]  # fmt: skip
STREETS = ["Schützenstraße", "Am Marktplatz", "Lindenallee", "Mühlenweg", "Kirchstraße", "Am Bach"]

USERS = [
    # (E-Mail, Vorname, Nachname, Vereinsrolle)
    (f"vorstand@{DOMAIN}", "Vera", "Vorstand", "Vorstand"),
    (f"kasse@{DOMAIN}", "Karl", "Kassenprüfer", "Kassierer"),
    (f"schriftfuehrer@{DOMAIN}", "Sonja", "Schreiber", "Schriftführer"),
]
# Zugänge über den Mitgliederbereich (Inhaber von Korpsämtern und ein einfaches Mitglied)
MAJOR_EMAIL = f"major.jaeger@{DOMAIN}"
MEMBER_EMAIL = f"mitglied@{DOMAIN}"
# Mitarbeiterin der Geschäftsstelle ohne Mitgliedschaft (Modul Mitarbeitende)
STAFF_EMAIL = f"geschaeftsstelle@{DOMAIN}"


def all_emails() -> list[str]:
    return [u[0] for u in USERS] + [MAJOR_EMAIL, MEMBER_EMAIL, STAFF_EMAIL]


def seed(password: str, reset: bool = False) -> dict:
    """Legt den Demoverein an. Zurück: {"club": …, "created": Anzahl neuer Zugänge}."""
    rnd = random.Random(1823)  # noqa: S311 – nur Testdaten
    club = _organization()
    korps = _units(club)
    _roles(club)
    types = _member_types(club)
    _members(club, korps, types, rnd)
    created = _users(club, password, reset)
    _unit_roles(club)
    _portal(club, password, reset, created)
    _staff(club, password, reset, created)
    _fields(club, rnd)
    orgs = {"club": club}
    _finance(club)

    seed_projects(orgs)
    _billing(club, types)
    _statutes(club)
    _documents(club)
    _events(club)
    _honors(club)
    _competitions(club)
    _entries(club)
    _circulars(club)
    _imprint(club)
    _letterhead(club)
    _website(club)
    _music(club)
    todos = _todos(club)
    _material(club, todos)
    _infrastructure(club)
    _pinboard(club)
    _orders(club)
    _training(club)
    _teams(club)
    _meetings(club)
    _budget(club)
    # Alle später entstandenen Module (eigene Datei, damit diese nicht weiter wächst)
    from demodaten import module

    module.seed(club)
    return {"club": club, "created": created["count"]}


# --- Aufbau ---


def _organization() -> Organization:
    platform = Organization.platform()
    club, created = Organization.objects.get_or_create(
        type=Organization.Type.CLUB,
        name=CLUB_NAME,
        defaults={**CLUB, "parent": platform, "enabled_modules": list(SWITCHABLE_MODULES)},
    )
    if not created and not set(SWITCHABLE_MODULES) <= set(club.enabled_modules or []):
        club.enabled_modules = sorted({*(club.enabled_modules or []), *SWITCHABLE_MODULES})
        club.save(update_fields=["enabled_modules"])
    return club


def _units(club) -> dict[str, Department]:
    korps = {}
    for order, (name, short, year, zuege) in enumerate(KORPS, start=1):
        unit, created = Department.objects.get_or_create(
            organization=club,
            parent=club,
            name=name,
            defaults={
                "short_name": short,
                "founding_year": year,
                "sort_order": order,
                "self_managed": True,
                "department_label": "Zug",
                "department_label_plural": "Züge",
                "department_label_gender": "m",
                "department_label_en": "Platoon",
                "department_label_plural_en": "Platoons",
            },
        )
        # Ältere Demostände ohne englische Bezeichnung nachziehen (UX-Audit 16.11., VW-46)
        if not unit.department_label_en:
            unit.department_label_en, unit.department_label_plural_en = "Platoon", "Platoons"
            unit.save(update_fields=["department_label_en", "department_label_plural_en"])
        korps[name] = unit
        for position, (role, perms) in enumerate(KORPS_ROLES, start=1):
            DepartmentRole.objects.get_or_create(
                organization=club,
                department=unit,
                name=role,
                defaults={"position": position, "permissions": perms},
            )
        for z_order, zug_name in enumerate(zuege, start=1):
            zug, _ = Department.objects.get_or_create(
                organization=club,
                parent=unit,
                name=zug_name,
                defaults={
                    "founding_year": year + 10 * z_order,
                    "sort_order": z_order,
                    "label": "Zug",
                    "label_plural": "Züge",
                    "label_gender": "m",
                    "label_en": "Platoon",
                    "label_plural_en": "Platoons",
                },
            )
            if not zug.label_en:
                zug.label_en, zug.label_plural_en = "Platoon", "Platoons"
                zug.save(update_fields=["label_en", "label_plural_en"])
            for position, role in enumerate(ZUG_ROLES, start=1):
                DepartmentRole.objects.get_or_create(
                    organization=club, department=zug, name=role, defaults={"position": position}
                )
    return korps


def _roles(club) -> None:
    for name, perms in CLUB_ROLES.items():
        perms = codes_for("club") if perms is None else perms
        Role.objects.get_or_create(
            organization=club,
            name=name,
            defaults={"permissions": perms, "represents": name == "Vorstand"},
        )


def _member_types(club) -> list[MemberType]:
    types = []
    for order, (name, reported, active, counts, _fee) in enumerate(TYPES):
        obj, _ = MemberType.objects.get_or_create(
            organization=club,
            name=name,
            defaults={
                "reported": reported,
                "active": active,
                "counts_for_duration": counts,
                "sort_order": order,
            },
        )
        types.append(obj)
    return types


def _leaves(club) -> list[Department]:
    """Einheiten, in die Mitglieder kommen: Züge, bei Korps ohne Züge das Korps."""
    units = list(Department.objects.filter(organization=club).order_by("pk"))
    parents = {u.parent_id for u in units}
    return [u for u in units if u.pk not in parents]


def _members(club, korps, types, rnd) -> None:
    if Membership.objects.filter(organization=club).exists():
        return
    number = 2000
    for unit in _leaves(club):
        size = (18, 30) if unit.parent_id == club.pk else (7, 14)
        for _ in range(rnd.randint(*size)):
            number += 1
            _admit(club, unit, types, rnd, number)
    for _ in range(15):
        number += 1
        _admit(club, None, types[1:3], rnd, number)


def _admit(club, unit, types, rnd, number) -> Membership | None:
    female = rnd.random() < 0.3
    first = rnd.choice(FIRST_F if female else FIRST_M)
    last = rnd.choice(LAST)
    birth = datetime.date(rnd.randint(1944, 2010), rnd.randint(1, 12), rnd.randint(1, 28))
    entry = datetime.date(rnd.randint(max(1965, birth.year + 14), 2025), rnd.randint(1, 12), 1)
    if unit is not None:
        young = birth.year >= 2005
        member_type = types[3] if young else (types[0] if rnd.random() < 0.8 else types[1])
    else:
        member_type = rnd.choice(types)
    slug = last.lower().replace("ö", "oe").replace("-", "")
    try:
        membership = member_services.admit(
            club,
            {
                "last_name": last,
                "first_name": first,
                "birth_date": birth,
                "gender": Gender.FEMALE if female else Gender.MALE,
                "member_type": member_type,
                "entry_date": entry,
                "club_number": str(number),
                "email": f"{first.lower()}.{slug}{number}@{DOMAIN}",
                "phone": f"01234 {rnd.randint(100000, 999999)}" if rnd.random() < 0.6 else "",
                "street": f"{rnd.choice(STREETS)} {rnd.randint(1, 80)}",
                "postal_code": POSTAL_CODE,
                "city": CITY,
                "departments": [unit] if unit else [],
            },
        )
    except Exception:  # noqa: BLE001 – Zufallsdaten: Konflikte überspringen
        return None
    # Etwa jedes fünfzehnte Mitglied ist schon ausgetreten (Archiv)
    if rnd.random() < 1 / 15:
        period = membership.periods.first()
        exit_date = min(
            entry + datetime.timedelta(days=rnd.randint(400, 6000)), datetime.date(2025, 12, 31)
        )
        if exit_date > period.entry_date:
            period.exit_date = exit_date
            period.exit_reason = rnd.choice([ExitReason.EXIT, ExitReason.STRIKE_OFF])
            period.save()
            membership.type_assignments.update(valid_until=exit_date)
            membership.department_memberships.update(valid_until=exit_date)
    return membership


def _current(club, unit=None) -> list[Membership]:
    qs = Membership.objects.filter(organization=club, purged_at__isnull=True)
    if unit is not None:
        units = [unit.pk, *Department.objects.filter(parent=unit).values_list("pk", flat=True)]
        qs = qs.filter(
            department_memberships__department__in=units,
            department_memberships__valid_until__isnull=True,
        )
    return [m for m in qs.select_related("person").order_by("pk").distinct() if m.current_period()]


def _users(club, password: str, reset: bool) -> dict:
    count = 0
    first_unit = Department.objects.get(organization=club, name="Grenadierzug Eichenlaub")
    for email, first, last, role_name in USERS:
        user, created = User.objects.get_or_create(
            email=email, defaults={"first_name": first, "last_name": last}
        )
        if created or reset:
            user.set_password(password)
            user.save()
            count += int(created)
        role = Role.objects.get(organization=club, name=role_name)
        assignment, _ = RoleAssignment.objects.get_or_create(
            organization=club, role=role, user=user, defaults={"valid_from": "2020-01-01"}
        )
        if assignment.person_id:
            continue
        # Zugänge des Vorstands haben auch eine Mitgliedsakte
        membership = member_services.admit(
            club,
            {
                "last_name": last,
                "first_name": first,
                "birth_date": datetime.date(1970 + len(role_name), 3, 14),
                "member_type": MemberType.objects.get(organization=club, name="aktiv"),
                "entry_date": datetime.date(1990, 5, 1),
                "email": email,
                "street": "Am Schützenplatz 3",
                "postal_code": POSTAL_CODE,
                "city": CITY,
                "departments": [first_unit],
            },
        )
        assignment.person = membership.person
        assignment.save()
        if role_name == "Vorstand" and club.contact_source != Organization.ContactSource.ROLE:
            club.contact_source = Organization.ContactSource.ROLE
            club.contact_role = role
            club.save()
    return {"count": count}


def _staff(club, password: str, reset: bool, created: dict) -> None:
    """Geschäftsstelle: angestellt, keine Mitgliedschaft, Tätigkeitsrolle aus der Vorlage."""
    user, new = User.objects.get_or_create(
        email=STAFF_EMAIL, defaults={"first_name": "Petra", "last_name": "Beispiel"}
    )
    if new or reset:
        user.set_password(password)
        user.save()
        created["count"] += int(new)
    if Employment.objects.filter(organization=club, user=user).exists():
        return
    template = staff.TEMPLATE_BY_ID["office"]
    role, _ = Role.objects.get_or_create(
        organization=club,
        department=None,
        name="Geschäftsstelle",
        defaults={
            "kind": Role.Kind.ACTIVITY,
            "is_board": False,
            "description": "Mitglieder, Termine, Anmeldungen, Belegung, Rundschreiben",
            "permissions": staff.template_permissions(club, template),
        },
    )
    employment = Employment.objects.create(
        organization=club,
        user=user,
        first_name="Petra",
        last_name="Beispiel",
        activity="Leitung der Geschäftsstelle",
        kind=Employment.Kind.EMPLOYED,
        phone="0123 456789-0",
        valid_from=datetime.date(2024, 4, 1),
    )
    RoleAssignment.objects.create(
        role=role, user=user, employment=employment, valid_from=employment.valid_from
    )


def _unit_roles(club) -> None:
    """Ämter in Korps und Zügen besetzen (wiederholbar, besetzte bleiben)."""
    on = timezone.localdate()
    taken: set[int] = set(
        DepartmentRoleHolder.objects.filter(organization=club).values_list(
            "membership_id", flat=True
        )
    )
    for index, unit in enumerate(Department.objects.filter(organization=club).order_by("pk")):
        members = [m for m in _current(club, unit) if m.pk not in taken]
        for role in DepartmentRole.objects.filter(department=unit).order_by("position"):
            if (
                role.holders.filter(valid_from__lte=on)
                .filter(models.Q(valid_until__isnull=True) | models.Q(valid_until__gte=on))
                .exists()
            ):
                continue
            if role.name == "Kassierer" and index % 3 == 0:
                continue  # bleibt in manchen Zügen frei
            holder = next((m for m in members if m.pk not in taken), None)
            if holder is None:
                continue
            taken.add(holder.pk)
            DepartmentRoleHolder.objects.create(
                organization=club,
                membership=holder,
                role=role,
                valid_from=max(holder.current_period().entry_date, datetime.date(2016, 1, 1)),
            )
    # Majore und Oberleutnants erscheinen auf der Webseite
    DepartmentRole.objects.filter(organization=club, name__in=["Major", "Oberleutnant"]).update(
        on_website=True
    )


def _portal(club, password: str, reset: bool, created: dict) -> None:
    """Zugang für den Major des Jägerkorps und für ein einfaches Mitglied."""

    jaeger = Department.objects.get(organization=club, name="Jägerkorps")
    major = DepartmentRoleHolder.objects.filter(role__department=jaeger, role__name="Major").first()
    simple = next(
        (
            m
            for m in _current(
                club, Department.objects.get(organization=club, name="Zug Gut Schuss")
            )
            if not DepartmentRoleHolder.objects.filter(membership=m).exists()
        ),
        None,
    )
    for email, membership in ((MAJOR_EMAIL, major and major.membership), (MEMBER_EMAIL, simple)):
        if membership is None or PortalAccess.objects.filter(membership=membership).exists():
            continue
        if PortalAccess.objects.filter(user__email=email).exists():
            continue
        person = membership.person
        user, new = User.objects.get_or_create(
            email=email, defaults={"first_name": person.first_name, "last_name": person.last_name}
        )
        if new or reset:
            user.set_password(password)
            user.save()
            created["count"] += int(new)
        PortalAccess.objects.create(organization=club, membership=membership, user=user)


def _fields(club, rnd) -> None:

    awards, _ = FieldDefinition.objects.get_or_create(
        organization=club,
        key="auszeichnung",
        defaults={
            "label": "Auszeichnung",
            "repeatable": True,
            "subfields": [
                {"key": "bezeichnung", "label": "Bezeichnung", "type": "text", "choices": []},
                {"key": "datum", "label": "Datum", "type": "date", "choices": []},
            ],
        },
    )
    FieldDefinition.objects.get_or_create(
        organization=club,
        key="uniformgroesse",
        defaults={
            "label": "Uniformgröße",
            "field_type": "choice",
            "choices": ["46", "48", "50", "52", "54", "56", "58"],
        },
    )
    if FieldValue.objects.filter(definition=awards).exists():
        return
    current = _current(club)
    for m in rnd.sample(current, min(30, len(current))):
        FieldValue.objects.create(
            organization=club,
            definition=awards,
            person=m.person,
            value=[
                {
                    "bezeichnung": rnd.choice(["Verdienstorden", "Korpsorden", "Treuenadel"]),
                    "datum": f"{rnd.randint(1995, 2025)}-07-{rnd.randint(10, 28)}",
                }
            ],
        )


# --- Kasse und Beiträge ---


def _finance(club) -> None:

    rename = {
        "Musik und Fanfaren-Corps": "Musik und Tambourkorps",
        "Notenmaterial Fanfaren-Corps": "Notenmaterial Tambourkorps",
        "Reparatur Fanfaren": "Reparatur Trommeln",
        "Zugzuschüsse": "Zuschüsse Korps und Züge",
    }
    units = {
        "Hubertus Fanfaren-Corps": "Tambourkorps Musterstadt",
        "Herolde": "Grenadierkorps",
        "Dicke Fründe": "Jägerkorps",
        "Jot drop": "Reiterkorps",
    }
    categories = [
        (rename.get(name, name), kind, area)
        for name, kind, area in fs.CLUB_CATEGORIES
        if name != "Verbandsbeitrag"
    ]
    plan = []
    for entry in fs._club_plan(random.Random(1823)):  # noqa: S311 – nur Testdaten
        if entry["text"].startswith("Verbandsbeitrag"):
            continue
        entry = {**entry}
        entry["text"] = rename.get(entry["text"], entry["text"])
        if "category" in entry:
            entry["category"] = rename.get(entry["category"], entry["category"])
        if entry.get("department"):
            dept = units.get(entry["department"], entry["department"])
            entry["text"] = entry["text"].replace(entry["department"], dept)
            entry["department"] = dept
        entry.setdefault("partner", fs.DEMO_PARTNERS.get(entry["text"], ""))
        plan.append(entry)
    fs._seed_org(
        club, fs.CLUB_ACCOUNTS, categories, plan, timezone.localdate(), "Musterbank (erfunden)"
    )


def _billing(club, types) -> None:

    settings = settings_for(club)
    if not settings.creditor_id:
        settings.account = Account.objects.filter(organization=club, name="Girokonto").first()
        settings.category = Category.objects.filter(
            organization=club, name="Mitgliedsbeiträge"
        ).first()
        settings.sepa_enabled = True
        # Gläubiger-ID aus den Beispielen der Bundesbank (keine echte)
        settings.creditor_id = "DE98ZZZ09999999999"
        settings.save()
    for member_type, (_n, _r, _a, _c, fee) in zip(types, TYPES, strict=True):
        FeeRate.objects.get_or_create(
            organization=club, member_type=member_type, defaults={"amount": Decimal(fee)}
        )


# --- Satzung und Dokumente ---


def _statutes(club) -> None:

    if StatuteVersion.objects.filter(
        organization=club, department=None, kind=Kind.STATUTE
    ).exists():
        return
    for valid_from, note in (
        (datetime.date(2001, 3, 9), "Neufassung"),
        (datetime.date(2022, 2, 18), "Änderung § 5 (Korps und Züge)"),
    ):
        label = f"Fassung vom {valid_from:%d.%m.%Y} ({note})"
        content = demo_pdf(club.name, label)
        version = StatuteVersion(
            organization=club,
            valid_from=valid_from,
            note=note,
            name=f"Satzung-{valid_from:%Y-%m-%d}.pdf",
            size=len(content),
        )
        version.file.save(version.name, ContentFile(content), save=False)
        version.save()
    StatutePublication.objects.get_or_create(
        organization=club,
        department=None,
        kind=Kind.STATUTE,
        defaults={"is_public": True, "public_key": StatutePublication.new_key()},
    )


def _documents(club) -> None:
    from documents.seed import demo_pdf

    if Folder.objects.filter(organization=club).exists():
        return
    year = timezone.localdate().year
    v = Folder.Visibility
    plan = [
        (
            "Protokolle",
            v.BOARD,
            [
                ("Protokoll Generalversammlung", f"{year}-03-06"),
                ("Protokoll Sitzung der Korpsführer", f"{year}-05-12"),
            ],
        ),
        (
            "Festordnung",
            v.MEMBERS,
            [("Aufstellung Festzug", f"{year}-07-01"), ("Antreteplan Parade", f"{year}-07-01")],
        ),
        ("Aufnahme", v.PUBLIC, [("Aufnahmeantrag", "2024-01-15")]),
    ]
    for name, visibility, docs in plan:
        folder = Folder.objects.create(
            organization=club, name=name, visibility=visibility, public_key=Folder.new_key()
        )
        for title, day in docs:
            doc = Document.objects.create(
                organization=club, folder=folder, title=title, date=datetime.date.fromisoformat(day)
            )
            content = demo_pdf(title, club.name)
            version = DocumentVersion(
                organization=club,
                document=doc,
                name=f"{title.replace(' ', '-')}.pdf",
                size=len(content),
                content_type="application/pdf",
            )
            version.file.save(version.name, ContentFile(content), save=False)
            version.save()


# --- Termine ---


def _events(club) -> None:

    ensure_categories(club)
    if Event.objects.filter(organization=club).exists():
        return
    year = timezone.localdate().year
    d = datetime.date
    fest = _next(7, 11)
    _event(
        club,
        "Schützenfest",
        _at(fest),
        _at(fest + datetime.timedelta(days=3)),
        all_day=True,
        visibility="public",
        location="Festplatz Musterstadt",
        category=_cat(club, "Fest"),
        description="Schützenfest mit Parade aller Korps, Königsehrung und Festball.",
    )
    _event(
        club,
        "Generalversammlung",
        _at(_next(3, 6), 19),
        _at(_next(3, 6), 22),
        visibility="members",
        location="Schützenhaus",
        address=f"Am Schützenplatz 3, {POSTAL_CODE} {CITY}",
        category=_cat(club, "Versammlung"),
        rsvp_enabled=True,
        remind_days=2,
    )
    _event(
        club,
        "Königsschießen",
        _at(_next(6, 20), 14),
        _at(_next(6, 20), 19),
        visibility="public",
        location="Schießstand am Schützenhaus",
        category=_cat(club, "Schießen"),
        rsvp_enabled=True,
        rsvp_guests=True,
    )
    _event(
        club,
        "Sitzung der Korpsführer",
        _at(d(year, 1, 8), 19, 30),
        _at(d(year, 1, 8), 21, 30),
        visibility="board",
        repeat="monthly",
        category=_cat(club, "Versammlung"),
    )
    _event(
        club,
        "Biwak",
        _at(_next(5, 23), 11),
        _at(_next(5, 23), 18),
        visibility="public",
        location="Festwiese",
        category=_cat(club, "Geselliges"),
    )
    for i, unit in enumerate(
        Department.objects.filter(organization=club, parent=club).order_by("sort_order")
    ):
        _event(
            club,
            f"Korpsversammlung {unit.name}",
            _at(d(year, 2, 2 + i * 3), 20),
            _at(d(year, 2, 2 + i * 3), 22),
            department=unit,
            visibility="members",
            category=_cat(club, "Versammlung"),
        )
    for zug in Department.objects.filter(organization=club, name__startswith="Jägerzug")[:2]:
        _event(
            club,
            "Zugabend",
            _at(d(year, 1, 20), 20),
            _at(d(year, 1, 20), 23),
            department=zug,
            visibility="members",
            repeat="monthly",
            category=_cat(club, "Geselliges"),
        )
    _event(
        club,
        "Übungsabend Tambourkorps",
        _at(_next(1, 14), 19),
        _at(_next(1, 14), 21),
        department=Department.objects.get(organization=club, name="Tambourkorps Musterstadt"),
        visibility="members",
        repeat="weekly",
        category=_cat(club, "Geselliges"),
    )


# --- Würden ---

OLD_KINGS = [
    "Gustav Vorjahr", "Ernst Einstmals", "Alfons Damalig", "Hubert Längstvergangen",
    "Wilhelm Vormalig", "Konrad Ehedem", "Fritz Seinerzeit", "Anton Früherer",
]  # fmt: skip
QUEENS = ["Margot", "Irmgard", "Liesel", "Gisela", "Erna", "Ursula", "Hedwig", "Christa"]


def _honors(club) -> None:

    if Dignity.objects.filter(organization=club).exists():
        return
    king = Dignity.objects.create(organization=club, name="Schützenkönig", sort_order=1)
    youth = Dignity.objects.create(organization=club, name="Jungschützenkönig", sort_order=2)
    pupil = Dignity.objects.create(organization=club, name="Schülerprinz", sort_order=3)
    members = _current(club)
    year = timezone.localdate().year
    for i, name in enumerate(OLD_KINGS):
        reign = Reign.objects.create(organization=club, dignity=king, year=1970 + i * 5, name=name)
        Companion.objects.create(
            organization=club, reign=reign, label="Königin", name=f"{QUEENS[i]} {name.split()[-1]}"
        )
    for offset in range(1, 7):
        holder = members[20 + offset * 7].person
        reign = Reign.objects.create(
            organization=club,
            dignity=king,
            year=year - offset,
            person=holder,
            name=f"{holder.first_name} {holder.last_name}",
        )
        Companion.objects.create(
            organization=club,
            reign=reign,
            label="Königin",
            name=f"{QUEENS[offset]} {holder.last_name}",
        )
    young = [m for m in members if m.person.birth_date.year >= 2003]
    for offset, m in enumerate(young[:4], start=1):
        Reign.objects.create(
            organization=club,
            dignity=youth,
            year=year - offset,
            person=m.person,
            name=f"{m.person.first_name} {m.person.last_name}",
        )
    Reign.objects.create(organization=club, dignity=pupil, year=year - 1, name="Leon Kinderling")
    # Jedes Korps hat seinen eigenen König
    for i, unit in enumerate(
        Department.objects.filter(organization=club, parent=club).order_by("sort_order")
    ):
        dignity = Dignity.objects.create(
            organization=club, unit=unit, name="Korpskönig", sort_order=10 + i
        )
        unit_members = _current(club, unit)
        for offset in range(1, 3):
            if len(unit_members) <= offset * 3:
                break
            p = unit_members[offset * 3].person
            Reign.objects.create(
                organization=club,
                dignity=dignity,
                year=year - offset,
                person=p,
                name=f"{p.first_name} {p.last_name}",
            )


# --- Wettbewerbe und Meldungen ---


def _competitions(club) -> None:

    if Competition.objects.filter(organization=club).exists():
        return
    rnd = random.Random(4711)  # noqa: S311 – nur Testdaten
    year = timezone.localdate().year
    series = Series.objects.create(organization=club, name="Korpspokal")
    for title_year, status in ((year - 1, "endgueltig"), (year, "endgueltig")):
        comp = Competition.objects.create(
            organization=club,
            title=f"Korpspokalschießen {title_year}",
            date=datetime.date(title_year, 5, 16),
            discipline="Luftgewehr",
            location="Schießstand am Schützenhaus",
            status=status,
            website="abschluss",
            website_depth="alle",
            series=series,
        )
        single = Scoring.objects.create(
            organization=club,
            competition=comp,
            name="Einzelwertung",
            shots=10,
            unit_label="Ringe",
        )
        Scoring.objects.create(
            organization=club,
            competition=comp,
            name="Korpswertung",
            kind="einheit",
            source=single,
            team_size=3,
            sort_order=1,
        )
        for unit in Department.objects.filter(organization=club, parent=club).order_by(
            "sort_order"
        ):
            for m in rnd.sample(_current(club, unit), 4):
                starter = Starter.objects.create(
                    organization=club,
                    competition=comp,
                    membership=m,
                    name=f"{m.person.first_name} {m.person.last_name}",
                    unit=unit,
                )
                Score.objects.create(
                    organization=club,
                    scoring=single,
                    starter=starter,
                    value=Decimal(rnd.randint(68, 99)),
                )
    # Ein Wettbewerb in Vorbereitung
    Competition.objects.create(
        organization=club,
        title=f"Vereinsmeisterschaft {year + 1}",
        date=datetime.date(year + 1, 4, 18),
        discipline="Luftgewehr",
        location="Schießstand am Schützenhaus",
    )


def _entries(club) -> None:

    if Call.objects.filter(organization=club).exists():
        return
    year = timezone.localdate().year
    korps = list(Department.objects.filter(organization=club, parent=club).order_by("sort_order"))
    call = Call.objects.create(
        organization=club,
        title=f"Meldung zum Schützenfest {year + 1}",
        organizer=club.name,
        description="Bitte meldet, mit wie vielen Schützen und welcher Musik ihr antretet.",
        date=datetime.date(year + 1, 7, 11),
        location="Festplatz Musterstadt",
        deadline=datetime.date(year + 1, 6, 1),
        internal=True,
    )
    count = CallBlock.objects.create(
        organization=club,
        call=call,
        kind=CallBlock.Kind.NUMBER,
        label="Schützen im Festzug",
        required=True,
        settings={"min": 0, "max": 500},
    )
    music = CallBlock.objects.create(
        organization=club,
        call=call,
        kind=CallBlock.Kind.CHOICE,
        label="Musik",
        settings={"options": ["eigene Musik", "Musik vom Verein", "ohne Musik"], "multiple": False},
        sort_order=1,
    )
    rnd = random.Random(1888)  # noqa: S311 – nur Testdaten
    for i, unit in enumerate(korps[:4]):
        entry = Entry.objects.create(organization=club, call=call, department=unit)
        EntryAnswer.objects.create(
            organization=club, entry=entry, block=count, value=rnd.randint(25, 80)
        )
        EntryAnswer.objects.create(
            organization=club, entry=entry, block=music, value=rnd.choice(music.settings["options"])
        )
        if i < 3:
            es.record_version(entry, None, EntryVersion.Channel.HUBIPLAN)
        if i == 0:
            Entry.objects.filter(pk=entry.pk).update(
                status=Entry.Status.CONFIRMED, confirmed_note="Danke, so eingeplant."
            )


def _circulars(club) -> None:

    if Circular.objects.filter(organization=club).exists():
        return
    author = User.objects.filter(email=f"schriftfuehrer@{DOMAIN}").first()
    CircularTemplate.objects.create(
        organization=club,
        name="Einladung Generalversammlung",
        subject="Einladung zur Generalversammlung",
        body="Liebe Schützenschwestern und Schützenbrüder,\n\nwir laden herzlich ein …",
    )
    Circular.objects.create(
        organization=club,
        kind=Circular.Kind.NOTICE,
        audience=Circular.Audience.MEMBERS,
        subject="Antreten zum Schützenfest",
        body=(
            "Liebe Schützenschwestern und Schützenbrüder,\n\n"
            "die Korps treten am Samstag um 14 Uhr am Marktplatz an. "
            "Die Aufstellung findet ihr im Dokument „Aufstellung Festzug“.\n\n"
            "Der Vorstand (erfundener Beispieltext)"
        ),
        created_by=author,
    )


# --- Impressum, Briefbogen, Webseite ---


def _imprint(club) -> None:

    imprint = ensure(club)
    if not _untouched(imprint):
        return
    imprint.legal_form = "eingetragener Verein"
    imprint.phone = "01234 000003"
    imprint.registered = True
    imprint.register_court = "Amtsgericht Musterstadt (erfunden)"
    imprint.register_number = "VR 0003"
    imprint.mode = Imprint.Mode.OWN
    imprint.save()
    imprint.privacy_text = privacy_for(club)
    imprint.privacy_published_text = imprint.privacy_text
    imprint.privacy_published_at = timezone.now()
    imprint.save(
        update_fields=[
            "privacy_text",
            "privacy_published_text",
            "privacy_published_at",
            "updated_at",
        ]
    )


def _letterhead(club) -> None:
    from letterhead.data import ensure

    letterhead = ensure(club)
    if not letterhead.show_social:
        letterhead.show_social = True
        letterhead.save(update_fields=["show_social", "updated_at"])
    for role in Role.objects.filter(organization=club, name__in=ROLE_MAILS):
        if not role.contact_email:
            role.contact_email = ROLE_MAILS[role.name].format(slug=SLUG)
            role.save(update_fields=["contact_email"])
    Role.objects.filter(organization=club, name="Schriftführer").update(on_letterhead=True)
    if not club.social_links.exists():
        for position, kind in enumerate(
            [SocialLink.Kind.INSTAGRAM, SocialLink.Kind.FACEBOOK, SocialLink.Kind.TIKTOK]
        ):
            SocialLink.objects.create(
                organization=club,
                kind=kind,
                url=f"https://{kind}.example.test/{SLUG}",
                position=position,
            )


GREETING = (
    "Herzlich willkommen beim Schützenverein Musterstadt! Sieben Korps mit ihren Zügen "
    "tragen unser Schützenfest, vom Grenadierkorps bis zum Tambourkorps.\n\n"
    "Hier findet ihr Termine, Vorstand, Korps und Züge, unsere Majestäten und die "
    "Ergebnisse des Korpspokals. *Alle Angaben auf dieser Testseite sind erfunden.*"
)
HISTORY = (
    "## Aus der Geschichte\n\n"
    "Der Verein wurde 1823 gegründet. Nach und nach entstanden die heutigen Korps.\n\n"
    "Diese Chronik ist ein **erfundener Beispieltext** für den Testserver."
)
TIMELINE = [
    ("chapter", 1823, 1887, "Die ersten Jahrzehnte", ""),
    ("event", 1823, None, "Gründung", "Bürger der Stadt gründen den Schützenverein."),
    ("event", 1850, None, "Jägerkorps", "Zu den Grenadieren kommt das Jägerkorps hinzu."),
    ("chapter", 1888, 1949, "Wachsen und Bewahren", ""),
    ("event", 1888, None, "Eigene Musik", "Das Tambourkorps spielt zum ersten Mal beim Fest."),
    ("event", 1927, None, "Artilleriekorps", "Ein neues Korps mit eigener Kanone aus Holz."),
    ("chapter", 1950, None, "Bis heute", ""),
    ("event", 1955, None, "Reiterkorps", "Zum ersten Mal reiten Schützen in der Parade mit."),
    ("event", 1978, None, "Scheibenschützen", "Die Sportschützen bilden ein eigenes Korps."),
    ("event", 2023, None, "200 Jahre", "Großes Jubiläumsfest mit allen Korps."),
]


def _website(club) -> None:

    website = Website.objects.filter(organization=club).first()
    if website is None:
        website = Website.objects.create(organization=club, public_key=Website.new_key())
    if not WebsiteDomain.objects.filter(hostname=WEB_DOMAIN).exists():
        WebsiteDomain.objects.create(
            organization=club, website=website, hostname=WEB_DOMAIN, is_primary=True
        )
    now = timezone.now()
    timeline = [
        {
            "kind": kind,
            "year": year,
            "until": until,
            "title": title,
            "text": text,
            "images": [],
            "image_position": "auto",
        }
        for kind, year, until, title, text in TIMELINE
    ]
    for kind, slug, title, body, position, entries in (
        (WebsiteText.Kind.GREETING, "", "Willkommen", GREETING, 0, []),
        (WebsiteText.Kind.PAGE, "chronik", "Chronik", HISTORY, 1, timeline),
    ):
        if WebsiteText.objects.filter(website=website, kind=kind, slug=slug).exists():
            continue
        WebsiteText.objects.create(
            organization=club,
            website=website,
            kind=kind,
            slug=slug,
            menu_position=position,
            title=title,
            body=body,
            published_title=title,
            published_body=body,
            published_at=now,
            timeline=entries,
            published_timeline=entries,
        )
    _social_posts(website)
    _board(club)
    if not website.privacy_text:
        privacy.generate(website)
        website.privacy_published_text = website.privacy_text
        website.privacy_published_at = now
        website.save()


def _board(club) -> None:
    if Role.objects.filter(organization=club, name=BOARD_POSITIONS[0]).exists():
        return
    members = [
        m for m in _current(club) if not DepartmentRoleHolder.objects.filter(membership=m).exists()
    ]
    for index, name in enumerate(BOARD_POSITIONS, start=1):
        role = Role.objects.create(
            organization=club,
            name=name,
            on_website=True,
            website_position=index,
            in_chronicle=index <= 3,
        )
        RoleAssignment.objects.create(
            organization=club,
            role=role,
            person=members[index].person,
            valid_from=datetime.date(2019, 3, 1),
        )
    # Frühere Präsidenten für die Chronik (nur Historie, ohne Zugang)
    chair = Role.objects.get(organization=club, name=BOARD_POSITIONS[0])
    for i, (start, end) in enumerate(((2003, 2011), (2011, 2019)), start=10):
        RoleAssignment.objects.create(
            organization=club,
            role=chair,
            person=members[i].person,
            valid_from=datetime.date(start, 3, 1),
            valid_until=datetime.date(end, 2, 28),
        )


# --- Musik, Aufgaben, Material (für Bildschirmfotos der Produktwebseite) ---

# Instrument, Stimme, Sollzahl beim Auftritt
TAMBOUR_STIMMEN = [
    ("Kleine Trommel", "", 4),
    ("Flöte", "1. Stimme", 3),
    ("Flöte", "2. Stimme", 3),
    ("Lyra", "", 2),
    ("Große Trommel", "", 1),
    ("Becken", "", 1),
]
# Titel, Komponist (erfunden), Dauer in Sekunden
STUECKE = [
    ("Musterstädter Schützenmarsch", "Heinrich Erfunden", 190),
    ("Gruß an das Königspaar", "Anna Beispiel", 150),
    ("Festplatz-Fanfare", "Heinrich Erfunden", 75),
    ("Parademarsch Nr. 3", "Otto Vorlage", 210),
    ("Biwak-Polka", "Anna Beispiel", 165),
]


def _music(club) -> None:

    if Musician.objects.filter(organization=club).exists():
        return
    rnd = random.Random(1888)  # noqa: S311 – nur Testdaten
    tambour = Department.objects.get(organization=club, name="Tambourkorps Musterstadt")
    slots = [(i, r) for i, r, n in TAMBOUR_STIMMEN for _ in range(n)]
    musicians = []
    for membership, (instrument, register) in zip(_current(club, tambour), slots, strict=False):
        musician = Musician.objects.create(organization=club, membership=membership)
        Skill.objects.create(
            organization=club,
            musician=musician,
            instrument=instrument,
            register=register,
            primary=True,
        )
        musicians.append((musician, instrument, register))
    guest = Musician.objects.create(
        organization=club, name="Gerd Gastflöter", contact="Musikzug Nachbarstadt (erfunden)"
    )
    Skill.objects.create(
        organization=club, musician=guest, instrument="Flöte", register="1. Stimme", primary=True
    )
    musicians.append((guest, "Flöte", "1. Stimme"))

    template = EnsembleTemplate.objects.create(organization=club, name="Marschbesetzung")
    for instrument, register, required in TAMBOUR_STIMMEN:
        EnsembleTemplatePosition.objects.create(
            organization=club,
            template=template,
            instrument=instrument,
            register=register,
            required=required,
        )

    arrangements = []
    for title, composer, seconds in STUECKE:
        piece = Piece.objects.create(organization=club, title=title, composer=composer)
        arrangements.append(
            Arrangement.objects.create(
                organization=club,
                piece=piece,
                name=f"{title} (Tambourkorps)",
                ensemble="Tambourkorps",
                duration_seconds=seconds,
                difficulty="mittel",
            )
        )

    day = _next(7, 10)
    _event(
        club,
        "Ständchen für das Königspaar",
        _at(day, 18),
        _at(day, 19),
        department=tambour,
        visibility="members",
        location="Vor dem Haus des Königspaars",
        category=_cat(club, "Fest"),
    )
    event = Event.objects.get(
        organization=club, department=tambour, title="Ständchen für das Königspaar"
    )
    performance = Performance.objects.create(
        organization=club,
        event=event,
        meeting_at=_at(day, 17, 30),
        meeting_place="Schützenhaus, Am Schützenplatz 3",
        uniform="Ausgehuniform mit Tschako",
        formation="march",
        notes="Anschließend Umtrunk mit dem Königspaar.",
    )
    positions = {
        (i, r): Position.objects.create(
            organization=club, performance=performance, instrument=i, register=r, required=n
        )
        for i, r, n in TAMBOUR_STIMMEN
    }
    for musician, instrument, register in musicians:
        Assignment.objects.create(
            organization=club,
            performance=performance,
            position=positions[(instrument, register)],
            musician=musician,
            status=rnd.choice(["accepted", "accepted", "accepted", "pending", "declined"]),
        )
    for position, arrangement in enumerate(arrangements[:4], start=1):
        ProgramEntry.objects.create(
            organization=club,
            performance=performance,
            arrangement=arrangement,
            position=position,
            duration_seconds=arrangement.duration_seconds,
        )


def _todos(club) -> dict:
    """Aufgaben des Vorstands; zurück: Titel → Aufgabe (Titel sind verschlüsselt)."""

    if Todo.objects.filter(organization=club).exists():
        return {}
    created = {}
    board = User.objects.get(email=USERS[0][0])
    writer = Role.objects.get(organization=club, name="Schriftführer")
    treasurer = Role.objects.get(organization=club, name="Kassierer")
    fest = Event.objects.filter(organization=club, title="Schützenfest").first()
    assembly = Event.objects.filter(organization=club, title="Generalversammlung").first()
    today = timezone.localdate()
    plan = [
        # Titel, Frist in Tagen, Termin, geteilt mit (Rolle, Stufe, zuständig), erledigt
        ("Festzelt für das Schützenfest bestellen", 14, fest, (writer, "edit", True), False),
        ("Königssilber zur Reinigung bringen", 30, fest, None, False),
        ("Einladung zur Generalversammlung versenden", -10, assembly, (writer, "edit", True), True),
        ("Kassenprüfung terminieren", 21, assembly, (treasurer, "edit", True), False),
        ("Jahresprogramm drucken lassen", 45, None, None, False),
    ]
    for title, days, event, share, done in plan:
        todo = Todo.objects.create(
            organization=club,
            title=title,
            event=event,
            due_date=today + datetime.timedelta(days=days),
            status="done" if done else "open",
            done_at=timezone.now() if done else None,
            done_by=board if done else None,
            created_by=board,
            owner=board,
            shared=share is not None,
        )
        created[title] = todo
        if share:
            role, level, responsible = share
            TodoShare.objects.create(
                organization=club,
                todo=todo,
                role=role,
                target_org=club,
                level=level,
                responsible=responsible,
            )
    return created


def _infrastructure(club) -> None:
    """Demo-Infrastruktur: Schützenhaus mit Saal und Luftgewehrstand, Schlüssel dazu."""

    if MaterialItem.objects.filter(organization=club, kind="facility").exists():
        return
    address = {"name": "Schützenhaus", "street": "Am Schützenplatz 3", "postal_code": POSTAL_CODE,
               "city": CITY, "country": "DE"}  # fmt: skip
    common = {"organization": club, "kind": "facility"}
    # Ein Ortsbegriff: Anlage und Bereiche zeigen auf den Ort und seine Räume
    building, _ = Place.objects.get_or_create(
        organization=club,
        parent=None,
        name="Schützenhaus",
        defaults={"address": f"Am Schützenplatz 3, {POSTAL_CODE} {CITY}"},
    )
    house = MaterialItem.objects.create(
        **common,
        place=building,
        title="Schützenhaus",
        description="Vereinsheim mit Saal, Küche und Luftgewehrstand",
        location_kind="address",
        address=address,
        facility_type="building",
        ownership="own",
        capacity=120,
        access_note="Schlüsselkasten am Seiteneingang",
    )
    for title, description, kind, capacity, lanes in (
        ("Saal", "Saal mit Theke und Bühne", "room", 120, []),
        ("Luftgewehrstand", "Zehn Stände mit elektronischer Anzeige", "range", 10,
         [{"facility": "lg10", "count": 10}, {"facility": "lp10", "count": 4}]),
    ):  # fmt: skip
        MaterialItem.objects.create(
            **common,
            title=title,
            description=description,
            location_kind="facility",
            facility=house,
            place=Place.objects.get_or_create(organization=club, parent=building, name=title)[0],
            facility_type=kind,
            capacity=capacity,
            lanes=lanes,
        )
    MaterialItem.objects.create(
        organization=club,
        title="Schlüssel Haupteingang",
        description="Sicherheitsschlüssel mit rotem Anhänger",
        purpose="Zugang zum Schützenhaus",
        location_kind="address",
        address=address,
        location_note="Schlüsselkasten",
        belongs_to=house,
    )


def _material(club, todos: dict) -> None:

    if MaterialItem.objects.filter(organization=club).exists():
        return
    house = {"name": "Schützenhaus", "street": "Am Schützenplatz 3", "postal_code": POSTAL_CODE,
             "city": CITY, "country": "DE"}  # fmt: skip
    tambour = Department.objects.get(organization=club, name="Tambourkorps Musterstadt")
    keeper = _current(club, tambour)[0]
    plan = [
        # Titel, Beschreibung, Zweck, Standort (Mitglied oder Adresse), Zustand
        ("Vereinsfahne von 1923", "Seidenfahne mit Stickerei, Fahnenstange und Schärpe",
         "Festzug, Parade, Beerdigungen von Ehrenmitgliedern", house, "ready"),
        ("Festzelt 10 × 20 m", "Zelt mit Seitenwänden, Boden und Beleuchtung",
         "Schützenfest und Biwak", house, "ready"),
        ("Bierzeltgarnituren (25 Stück)", "Tische und Bänke, klappbar",
         "Biwak, Sommerfest, Generalversammlung", house, "limited"),
        ("Königssilber", "Königskette mit Plaketten, Zepter und Brosche",
         "Königsehrung und Festzug", house, "ready"),
        ("Lyra Nr. 2", "Glockenspiel in Lyraform mit Tragegurt",
         "Auftritte des Tambourkorps", keeper, "ready"),
    ]  # fmt: skip
    fest = Event.objects.filter(organization=club, title="Schützenfest").first()
    items = {}
    for title, description, purpose, place, condition in plan:
        is_member = isinstance(place, Membership)
        items[title] = MaterialItem.objects.create(
            organization=club,
            title=title,
            description=description,
            purpose=purpose,
            location_kind="member" if is_member else "address",
            member=place if is_member else None,
            address={} if is_member else place,
            condition=condition,
        )
    Equipment.objects.create(
        organization=club, item=items["Lyra Nr. 2"], kind="instrument", instrument="Lyra"
    )
    if fest:
        for title in ("Vereinsfahne von 1923", "Festzelt 10 × 20 m", "Königssilber"):
            MaterialEventLink.objects.create(
                organization=club, item=items[title], event=fest, kind="event"
            )
    for title, todo_title in (
        ("Festzelt 10 × 20 m", "Festzelt für das Schützenfest bestellen"),
        ("Königssilber", "Königssilber zur Reinigung bringen"),
    ):
        todo = todos.get(todo_title)
        if todo:
            MaterialTodoLink.objects.create(organization=club, item=items[title], todo=todo)


# --- Pinnwand, Bestellungen, Training, Versammlungen, Haushalt (Produktwebseite) ---


def _board_user():
    return User.objects.get(email=USERS[0][0])


def _pinboard(club) -> None:

    if Notice.objects.filter(organization=club).exists():
        return
    board = _board_user()
    author = author_name(board, club)
    now = timezone.now()
    plan = [
        # Text, vor Tagen, angeheftet, Untereinheit
        ("Arbeitseinsatz am Schützenhaus am Samstag ab 9 Uhr: Dachrinnen, Hecke und "
         "Festplatz. Für Brötchen und Kaffee ist gesorgt. Bitte kurz zurückmelden, wer kommt.",
         1, True, None),
        ("Die Sammelbestellung für Vereinsjacken und Poloshirts läuft. Größen und Mengen "
         "bitte im Mitgliederbereich unter „Bestellungen“ eintragen.", 3, False, None),
        ("Herzlichen Glückwunsch an unsere Jugendmannschaft zum zweiten Platz beim "
         "Kreisjugendpokal!", 6, False, None),
        ("Der Saal im Schützenhaus ist frisch gestrichen. Danke an alle Helferinnen und "
         "Helfer vom letzten Wochenende.", 12, False, None),
        ("Probe am Donnerstag fällt aus, dafür treffen wir uns Freitag um 19 Uhr.", 2, False,
         Department.objects.filter(organization=club, name="Tambourkorps Musterstadt").first()),
    ]  # fmt: skip
    for text, days, pinned, unit in plan:
        notice = Notice.objects.create(
            organization=club,
            department=unit,
            text=text,
            pinned=pinned,
            author=author,
            created_by=board,
        )
        Notice.objects.filter(pk=notice.pk).update(
            created_at=now - datetime.timedelta(days=days, hours=days % 5)
        )


def _orders(club) -> None:

    if OrderCampaign.objects.filter(organization=club).exists():
        return
    board = _board_user()
    today = timezone.localdate()
    now = timezone.now()
    sizes = ["S", "M", "L", "XL", "XXL"]
    jacket = OrderCampaign.objects.create(
        organization=club,
        title="Vereinsjacke und Poloshirt",
        text="Softshelljacke und Poloshirt in Vereinsblau mit gesticktem Wappen. "
        "Die Rechnung kommt mit der Ausgabe.",
        deadline=today + datetime.timedelta(days=18),
        published_at=now - datetime.timedelta(days=5),
        created_by=board,
    )
    articles = [
        OrderArticle.objects.create(
            organization=club, campaign=jacket, name=name, text=text, price=Decimal(price),
            variants=variants, variant_label="Größe" if variants else "", position=i,
        )
        for i, (name, text, price, variants) in enumerate([
            ("Softshelljacke", "Wappen links auf der Brust", "59.00", sizes),
            ("Poloshirt", "Baumwolle, Wappen gestickt", "24.50", sizes),
            ("Anstecknadel", "Vereinswappen, emailliert", "4.00", []),
        ])
    ]  # fmt: skip
    rnd = random.Random(23)  # noqa: S311 – nur Testdaten
    for membership in _current(club)[:16]:
        order = MemberOrder.objects.create(
            organization=club, campaign=jacket, membership=membership
        )
        for article in rnd.sample(articles, rnd.randint(1, 3)):
            MemberOrderLine.objects.create(
                organization=club,
                order=order,
                article=article,
                variant=rnd.choice(article.variants) if article.variants else "",
                quantity=1 if article.variants else rnd.randint(1, 2),
            )
    shirts = OrderCampaign.objects.create(
        organization=club,
        title="Größenabfrage Schützenhemden",
        text="Der Verein übernimmt die Kosten der neuen Hemden für den Festzug.",
        deadline=today - datetime.timedelta(days=20),
        club_pays=True,
        published_at=now - datetime.timedelta(days=45),
        closed_at=now - datetime.timedelta(days=19),
        created_by=board,
    )
    OrderArticle.objects.create(
        organization=club, campaign=shirts, name="Schützenhemd", variants=sizes,
        variant_label="Größe",
    )  # fmt: skip


def _training(club) -> None:

    if TrainingSession.objects.filter(organization=club).exists():
        return
    board = _board_user()
    today = timezone.localdate()
    # Letzter Donnerstag vor heute, dann acht Wochen zurück
    last = today - datetime.timedelta(days=(today.weekday() - 3) % 7 or 7)
    pool = _current(club)[20:34]
    rnd = random.Random(14)  # noqa: S311 – nur Testdaten
    kinds = [
        ("Luftgewehr-Training", "Luftgewehrstand", "Luftgewehr 10 m", "4,5 mm", False),
        ("Kleinkaliber 50 m", "Schießstand am Schützenhaus", "KK-Gewehr 50 m", ".22 lr", True),
    ]
    for week in range(8, -2, -1):
        day = last - datetime.timedelta(weeks=week)
        title, place, discipline, caliber, permit = kinds[week % 2]
        session = TrainingSession.objects.create(
            organization=club,
            date=day,
            starts_at=datetime.time(19),
            ends_at=datetime.time(21),
            title=title,
            kind=TrainingSession.Kind.TRAINING,
            location=place,
            leader="Vera Vorstand",
            shooting=True,
            discipline=discipline,
            weapon_class="long",
            caliber=caliber,
            permit_required=permit,
            created_by=board,
        )
        if day > today:
            continue
        for membership in rnd.sample(pool, rnd.randint(6, 11)):
            attendance = Attendance.objects.create(
                organization=club, session=session, membership=membership, created_by=board
            )
            ts._shooting_from(session, attendance, board)


def _teams(club) -> None:
    """Zwei Mannschaften im Rundenwettkampf mit Kader (Modul Mannschaften)."""
    if Team.objects.filter(organization=club).exists():
        return
    today = timezone.localdate()
    year = today.year if today.month >= 9 else today.year - 1
    pool = _current(club)[20:34]
    for position, (name, short, league, players) in enumerate(
        [
            ("Luftgewehr 1", "LG 1", "Kreisoberliga", pool[0:5]),
            ("Luftgewehr 2", "LG 2", "Kreisliga", pool[5:10]),
        ]
    ):
        team = Team.objects.create(
            organization=club,
            name=name,
            short_name=short,
            sport="Sportschießen",
            age_group="Schützenklasse",
            gender=Team.Gender.MIXED,
            league=league,
            season_start=datetime.date(year, 9, 1),
            season_end=datetime.date(year + 1, 8, 31),
            position=position,
            # die erste Mannschaft steht auf der Webseite (Abschnitt „Mannschaft“)
            website=position == 0,
            created_by=_board_user(),
        )
        for index, membership in enumerate(players):
            TeamMember.objects.create(
                organization=club,
                team=team,
                membership=membership,
                role=TeamMember.Role.COACH if index == 0 else TeamMember.Role.PLAYER,
            )


def _meetings(club) -> None:

    if Meeting.objects.filter(organization=club).exists():
        return
    board = _board_user()
    kinds = ms.kinds(Scope(club, None, set()))
    general = kinds.filter(base=MeetingKind.Base.GENERAL).first()
    board_kind = kinds.filter(base=MeetingKind.Base.BOARD).first()

    def agenda(meeting, items):
        numbers = agenda_numbers([0] * len(items))
        return [
            AgendaItem.objects.create(
                organization=club, meeting=meeting, position=i, level=level, number=number,
                title=str(title), type=type_,
            )
            for i, ((title, type_), (level, number)) in enumerate(
                zip(items, numbers, strict=True), start=1
            )
        ]  # fmt: skip

    if general is None or board_kind is None:
        return
    event = Event.objects.filter(organization=club, title="Generalversammlung").first()
    if event:
        meeting = Meeting.objects.create(
            organization=club, kind=general, event=event, created_by=board,
            chair="Vera Vorstand", minute_taker="Sonja Schreiber",
        )  # fmt: skip
        agenda(meeting, ms.default_agenda(general))
    # Vergangene Vorstandssitzung mit freigegebenem Protokoll und Beschlüssen
    day = timezone.localdate() - datetime.timedelta(days=24)
    start = timezone.make_aware(datetime.datetime.combine(day, datetime.time(19, 30)))
    past = Event.objects.create(
        organization=club,
        title="Vorstandssitzung",
        starts_at=start,
        ends_at=start + datetime.timedelta(hours=2),
        location="Schützenhaus",
        visibility=Event.Visibility.BOARD,
        created_by=board,
    )
    meeting = Meeting.objects.create(
        organization=club, kind=board_kind, event=past, status=Meeting.Status.DONE,
        created_by=board, chair="Vera Vorstand", minute_taker="Sonja Schreiber",
    )  # fmt: skip
    items = agenda(meeting, [
        ("Begrüßung", AgendaItem.Type.OTHER),
        ("Genehmigung des letzten Protokolls", AgendaItem.Type.RESOLUTION),
        ("Planung Schützenfest", AgendaItem.Type.RESOLUTION),
        ("Verschiedenes", AgendaItem.Type.OTHER),
    ])  # fmt: skip
    for position, (item, text, yes, status) in enumerate([
        (items[1], "Das Protokoll der letzten Sitzung wird genehmigt.", 7, "done"),
        (items[2], "Das Festzelt wird wie im Vorjahr beim bisherigen Verleih bestellt.", 6, "open"),
    ]):  # fmt: skip
        Resolution.objects.create(
            organization=club, meeting=meeting, agenda_item=item, position=position,
            text=text, votes_yes=yes, votes_no=0, votes_abstain=7 - yes,
            number=f"{day.year}/{position + 1:02d}", status=status,
        )  # fmt: skip


def _budget(club) -> None:

    year = timezone.localdate().year
    if Budget.objects.filter(organization=club, year=year).exists():
        return
    start, last = club.fiscal_range(year)
    sums = fb.actuals(club, start, last + datetime.timedelta(days=1))
    if not sums:
        return
    adopted = min(datetime.date(year, 3, 6), timezone.localdate())
    budget = Budget.objects.create(
        organization=club,
        year=year,
        status=Budget.Status.ADOPTED,
        adopted_on=adopted,
        adopted_by="Generalversammlung",
        created_by=_board_user(),
    )
    rnd = random.Random(year)  # noqa: S311 – nur Testdaten
    lines = sorted(sums.items(), key=lambda kv: (kv[0][1] != "income", -kv[1]))
    for position, ((category, kind, department), value) in enumerate(lines):
        if value <= 0:
            continue
        planned = (value * Decimal(rnd.choice(["0.9", "1.0", "1.05", "1.15"])) / 50).quantize(
            Decimal("1")
        ) * 50
        BudgetLine.objects.create(
            organization=club,
            budget=budget,
            kind=kind,
            category_id=category,
            department_id=department,
            amount=max(planned, Decimal(50)),
            position=position,
        )
