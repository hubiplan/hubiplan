"""Demodaten für die übrigen Module des Demovereins „Schützenverein Musterstadt“ (alles erfunden).

``korps.py`` legt Verein, Korps, Mitglieder und die älteren Module an. Hier kommt alles dazu,
was danach entstanden ist, damit der Demoverein jedes Modul mit Inhalt zeigt: Ehrungen,
Ausweise, Qualifikationen, Arbeitsstunden, Anmeldungen, Helferdienste, Fahrgemeinschaften,
Fristen, Übungsbetrieb mit Gruppen und Proben, Spielbetrieb, Punktekarten, Belegung,
Notenmappen, Verzehrkonto, Umfragen, Rücklagen, Zuwendungen, Zuschüsse, Auslagen,
Beitragslauf, Geschäftspartner, Online-Aufnahmeantrag und Zählprotokoll.

``tests/test_demoverein_module.py`` prüft, dass jedes Modul Daten hat.

Wiederholbar: Jeder Teil legt nur an, wenn es in seinem Bereich noch nichts gibt.
"""

from __future__ import annotations

import datetime
import random
import secrets
from decimal import Decimal

from django.utils import timezone

from admission.models import Application, ApplicationForm
from admission.services import form_for
from billing import services as billing
from billing.models import FeeRun, WorkHourRule
from bookings import services as booking_services
from bookings.models import Booking as RoomBooking
from cards.models import MemberCard
from events.models import Event, Ride, RidePassenger, RideRequest
from expenses.models import ExpenseClaim, ExpenseLine, ExpenseSettings
from finance.models import (
    Account,
    CashCount,
    Category,
    Donation,
    DonationSettings,
    Grant,
    Reserve,
    ReserveMovement,
)
from finance.seed import demo_iban
from helpers.models import Duty, HelperPlan, Shift, ShiftAssignment
from materials.models import MaterialItem
from members.models import HonoraryTitle, HonoraryTitleAward, Membership, MemberType
from music.models import Arrangement, ScoreFolder, ScoreFolderItem
from obligations.models import Obligation
from organizations.models import Department
from partners.models import BusinessPartner
from partners.services import PartnerDetailsSerializer
from qualifications.models import Qualification, QualificationType
from registrations.models import Participant, PriceOption, Registration, RegistrationSetup
from registrations.services import next_number
from surveys.models import (
    Survey,
    SurveyAnswer,
    SurveyOption,
    SurveyParticipation,
    SurveyQuestion,
)
from tabs.models import TabEntry, TabItem, TabSettings
from teams.matches import create_match
from teams.models import Match, MatchReply, Team
from training.models import (
    Attendance,
    CardType,
    GroupMember,
    PunchCard,
    Stamp,
    TrainingGroup,
    TrainingSession,
)

from . import korps


def seed(club) -> None:
    """Alle Ergänzungen anlegen (Reihenfolge: Helferdienste vor Arbeitsstunden usw.)."""
    _awards(club)
    _cards(club)
    _qualifications(club)
    _helpers(club)
    _workhours(club)
    _registrations(club)
    _rides(club)
    _obligations(club)
    _groups(club)
    _rehearsals(club)
    _matches(club)
    _punchcards(club)
    _bookings(club)
    _score_folders(club)
    _tabs(club)
    _surveys(club)
    _reserves(club)
    _donations(club)
    _grants(club)
    _expenses(club)
    _fee_run(club)
    _partners(club)
    _admission(club)
    _cash_count(club)


# --- Hilfen ---


def _today() -> datetime.date:
    return timezone.localdate()


def _at(day: datetime.date, hour: int, minute: int = 0) -> datetime.datetime:
    return timezone.make_aware(datetime.datetime.combine(day, datetime.time(hour, minute)))


def _members(club, start: int, count: int) -> list[Membership]:
    return korps._current(club)[start : start + count]


def _name(membership: Membership) -> str:
    person = membership.person
    return f"{person.first_name} {person.last_name}"


def _event(club, title: str) -> Event | None:
    return Event.objects.filter(organization=club, title=title).order_by("starts_at").first()


def _upcoming(club, title: str, days: int, hours=(18, 23), **extra) -> Event:
    """Termin in ``days`` Tagen (wiederholbar über den Titel)."""
    day = _today() + datetime.timedelta(days=days)
    event, _ = Event.objects.get_or_create(
        organization=club,
        title=title,
        defaults={
            "starts_at": _at(day, hours[0]),
            "ends_at": _at(day, hours[1]),
            "created_by": korps._board_user(),
            **extra,
        },
    )
    return event


def _category(club, name: str) -> Category | None:
    return next((c for c in Category.objects.filter(organization=club) if c.name == name), None)


def _item(club, title: str) -> MaterialItem | None:
    # Titel ist verschlüsselt: nicht in der Abfrage vergleichen
    return next(
        (i for i in MaterialItem.objects.filter(organization=club) if i.title == title), None
    )


# --- Mitglieder ---


def _awards(club) -> None:
    """Ehrungen am Mitglied (Modul Ehrungen & Jubiläen)."""
    if HonoraryTitle.objects.filter(organization=club).exists():
        return
    titles = [
        HonoraryTitle.objects.create(
            organization=club,
            name=name,
            name_plural=plural,
            is_public=True,
            sort_order=i,
            fee_mode=mode,
        )
        for i, (name, plural, mode) in enumerate(
            [
                ("Ehrenmitgliedschaft", "Ehrenmitgliedschaften", HonoraryTitle.FeeMode.FREE),
                ("Ehrenoberst", "Ehrenobersten", HonoraryTitle.FeeMode.NONE),
                ("Silberne Ehrennadel", "Silberne Ehrennadeln", HonoraryTitle.FeeMode.NONE),
            ]
        )
    ]
    honorary = list(
        Membership.objects.filter(
            organization=club, type_assignments__member_type__name="Ehrenmitglied"
        ).distinct()
    )
    for membership in honorary[:6]:
        HonoraryTitleAward.objects.create(
            organization=club,
            person=membership.person,
            title=titles[0],
            valid_from=datetime.date(2015, 3, 7),
        )
    pool = _members(club, 40, 6)
    HonoraryTitleAward.objects.create(
        organization=club,
        person=pool[0].person,
        title=titles[1],
        valid_from=datetime.date(2019, 3, 2),
    )
    for index, membership in enumerate(pool[1:]):
        HonoraryTitleAward.objects.create(
            organization=club,
            person=membership.person,
            title=titles[2],
            valid_from=datetime.date(2020 + index, 3, 1),
        )


def _cards(club) -> None:
    """Digitale Mitgliedsausweise für die ersten Mitglieder (Modul Mitgliedsausweis)."""
    if MemberCard.objects.filter(organization=club).exists():
        return
    board = korps._board_user()
    for membership in _members(club, 0, 25):
        MemberCard.objects.create(organization=club, membership=membership, created_by=board)


def _qualifications(club) -> None:
    if QualificationType.objects.filter(organization=club).exists():
        return
    board = korps._board_user()
    today = _today()
    kinds = [
        QualificationType.objects.create(
            organization=club,
            name=name,
            description=text,
            validity_months=months,
            remind_days=60 if months else None,
            inspection_only=inspection,
            sort_order=i,
        )
        for i, (name, text, months, inspection) in enumerate(
            [
                ("Standaufsicht", "Verantwortliche Aufsichtsperson nach WaffG", 60, False),
                ("Ersthelfer", "Grundkurs Erste Hilfe (9 Unterrichtseinheiten)", 24, False),
                ("Jugendbasislizenz", "Lizenz für die Jugendarbeit im Schützenverband", 36, False),
                ("Erweitertes Führungszeugnis", "Einsicht für die Jugendarbeit", 60, True),
            ]
        )
    ]
    pool = _members(club, 20, 12)
    for index, membership in enumerate(pool):
        kind = kinds[index % len(kinds)]
        # einige laufen bald ab, eine ist schon abgelaufen
        acquired = today - datetime.timedelta(days=200 + 170 * index)
        until = (
            acquired + datetime.timedelta(days=30 * kind.validity_months)
            if kind.validity_months
            else None
        )
        Qualification.objects.create(
            organization=club,
            person=membership.person,
            kind=kind,
            acquired_on=acquired,
            valid_until=until,
            created_by=board,
        )


def _workhours(club) -> None:
    """Pflichtstunden je Mitgliedsart (Modul Arbeitsstunden, geleistet aus Helferschichten)."""
    if WorkHourRule.objects.filter(organization=club).exists():
        return
    for name, hours, rate in [("aktiv", "6", "15.00"), ("Jungschütze", "2", "10.00")]:
        member_type = MemberType.objects.filter(organization=club, name=name).first()
        if member_type:
            WorkHourRule.objects.create(
                organization=club,
                member_type=member_type,
                hours=Decimal(hours),
                rate=Decimal(rate),
            )


# --- Planung ---


def _helpers(club) -> None:
    """Helferplan für das kommende Schützenfest und ein erledigter Arbeitseinsatz."""
    if HelperPlan.objects.filter(organization=club).exists():
        return
    board = korps._board_user()
    pool = _members(club, 30, 30)
    rnd = random.Random(7)  # noqa: S311 – nur Testdaten
    fest = _event(club, "Schützenfest")
    if fest:
        plan = HelperPlan.objects.create(
            organization=club,
            title="Helfer Schützenfest",
            event=fest,
            status=HelperPlan.Status.PUBLISHED,
            max_shifts=3,
            created_by=board,
            note="Bitte tragt euch für mindestens eine Schicht ein.",
        )
        day = timezone.localdate(fest.starts_at)
        for position, (name, where, needed) in enumerate(
            [
                ("Theke", "Festzelt", 4),
                ("Kasse", "Eingang", 2),
                ("Grill", "Festplatz", 3),
                ("Aufbau", "Festplatz", 6),
            ]
        ):
            duty = Duty.objects.create(
                organization=club, plan=plan, name=name, location=where, position=position
            )
            starts = (
                [_at(day - datetime.timedelta(days=1), 10)]
                if name == "Aufbau"
                else [_at(day, 14), _at(day, 18), _at(day, 22)]
            )
            for start in starts:
                shift = Shift.objects.create(
                    organization=club,
                    duty=duty,
                    starts_at=start,
                    ends_at=start + datetime.timedelta(hours=4),
                    needed=needed,
                )
                for membership in rnd.sample(pool, rnd.randint(0, needed)):
                    ShiftAssignment.objects.create(
                        organization=club,
                        shift=shift,
                        membership=membership,
                        name=_name(membership),
                    )
    # Vergangener Arbeitseinsatz: erledigte Schichten zählen als Arbeitsstunden
    day = _today() - datetime.timedelta(days=40)
    start = _at(day, 9)
    work = Event.objects.create(
        organization=club,
        title="Arbeitseinsatz Schützenhaus",
        starts_at=start,
        ends_at=start + datetime.timedelta(hours=5),
        location="Schützenhaus",
        created_by=board,
    )
    plan = HelperPlan.objects.create(
        organization=club,
        title="Arbeitseinsatz Schützenhaus",
        event=work,
        status=HelperPlan.Status.CLOSED,
        signup=HelperPlan.Signup.ASSIGN,
        created_by=board,
    )
    for position, name in enumerate(["Dachrinnen und Hecke", "Saal streichen"]):
        duty = Duty.objects.create(organization=club, plan=plan, name=name, position=position)
        shift = Shift.objects.create(
            organization=club,
            duty=duty,
            starts_at=start,
            ends_at=start + datetime.timedelta(hours=4),
            needed=6,
        )
        for membership in pool[position * 6 : position * 6 + 6]:
            ShiftAssignment.objects.create(
                organization=club,
                shift=shift,
                membership=membership,
                name=_name(membership),
                origin=ShiftAssignment.Origin.ASSIGNED,
                done=True,
                created_by=board,
            )


def _registrations(club) -> None:
    """Familienfest mit Anmeldung und Preisen (Modul Anmeldungen)."""
    if RegistrationSetup.objects.filter(organization=club).exists():
        return
    event = _upcoming(
        club,
        "Familienfest mit Kinderschützenfest",
        45,
        (11, 18),
        location="Festplatz am Schützenhaus",
        # nicht öffentlich: Die Aufzeichnungen (tests/feldabgleich_termine.py) nehmen den
        # nächsten öffentlichen Einzeltermin und schalten dort Zu- und Absagen ein
        visibility=Event.Visibility.MEMBERS,
    )
    setup = RegistrationSetup.objects.create(
        organization=club,
        event=event,
        closes_at=event.starts_at - datetime.timedelta(days=5),
        capacity=120,
        max_persons=6,
        guests_allowed=True,
        catering=True,
        minors=True,
        terms="Kinder unter 14 Jahren nur in Begleitung eines Erwachsenen.",
    )
    adults = PriceOption.objects.create(
        organization=club, setup=setup, name="Erwachsene", name_en="Adults", position=0
    )
    kids = PriceOption.objects.create(
        organization=club,
        setup=setup,
        name="Kinder bis 13 Jahre",
        name_en="Children up to 13",
        age_to=13,
        position=1,
    )
    year = _today().year
    for index, membership in enumerate(_members(club, 60, 12)):
        reg = Registration.objects.create(
            organization=club,
            setup=setup,
            year=year,
            number=next_number(club.pk, year),
            membership=membership,
            name=_name(membership),
            email=f"anmeldung{index + 1}@{korps.DOMAIN}",
            source=Registration.Source.MEMBER,
            terms_accepted_at=timezone.now(),
        )
        persons = [(membership, _name(membership), adults)]
        if index % 3 == 0:
            persons.append((None, f"Kind {membership.person.last_name}", kids))
        for position, (member, name, price) in enumerate(persons):
            Participant.objects.create(
                organization=club,
                registration=reg,
                membership=member,
                name=name,
                price=price,
                price_name=price.name,
                amount=Decimal("0.00"),
                position=position,
            )


def _rides(club) -> None:
    """Fahrgemeinschaften zum Bezirksschützenfest (Modul Fahrgemeinschaften)."""
    if Ride.objects.filter(organization=club).exists():
        return
    event = _upcoming(
        club,
        "Bezirksschützenfest in Beispielheim",
        30,
        (10, 19),
        location="Festplatz Beispielheim",
        visibility=Event.Visibility.MEMBERS,
    )
    day = timezone.localdate(event.starts_at)
    pool = _members(club, 70, 10)
    for driver, seats, point, passengers in [
        (pool[0], 4, "Parkplatz Schützenhaus", pool[1:4]),
        (pool[4], 3, "Kirchplatz", pool[5:6]),
    ]:
        ride = Ride.objects.create(
            organization=club,
            event=event,
            date=day,
            driver=driver,
            seats=seats,
            meeting_point=point,
            departs_at=datetime.time(9, 15),
        )
        for membership in passengers:
            RidePassenger.objects.create(organization=club, ride=ride, membership=membership)
    RideRequest.objects.create(
        organization=club,
        event=event,
        date=day,
        membership=pool[7],
        place="Lindenallee",
        note="Gern auch für den Rückweg",
    )


def _obligations(club) -> None:
    """Wiederkehrende Fristen des Vereins (Modul Fristen)."""
    if Obligation.objects.filter(organization=club).exists():
        return
    today = _today()
    for title, note, days, months in [
        ("Steuererklärung Körperschaftsteuer", "Mit Anlage Gem für das Finanzamt", 120, 36),
        ("Kassenprüfung", "Zwei Kassenprüfer vor der Generalversammlung", 70, 12),
        ("Waffenrechtliche Bedürfnisbescheinigungen prüfen", "", 25, 12),
        ("Versicherungen überprüfen", "Haftpflicht, Veranstaltungen, Gebäude", 200, 12),
        ("Freistellungsbescheid erneuern", "Alle drei Jahre", 400, 36),
    ]:
        Obligation.objects.create(
            organization=club,
            title=title,
            note=note,
            due_date=today + datetime.timedelta(days=days),
            interval_months=months,
        )


# --- Übungs- und Spielbetrieb ---


def _groups(club) -> None:
    """Feste Trainingsgruppen mit Mitgliedern (Übungsbetrieb)."""
    if TrainingGroup.objects.filter(organization=club).exists():
        return
    board = korps._board_user()
    today = _today()
    start = datetime.date(today.year if today.month >= 9 else today.year - 1, 9, 1)
    end = datetime.date(start.year + 1, 8, 31)
    pool = _members(club, 20, 14)
    tambour = Department.objects.filter(organization=club, name__startswith="Tambourkorps").first()
    for name, kind, weekday, hours, where, unit, members in [
        ("Luftgewehr Erwachsene", "training", 3, (19, 21), "Luftgewehrstand", None, pool[0:8]),
        ("Jugend Luftgewehr", "training", 1, (17, 19), "Luftgewehrstand", None, pool[8:14]),
        ("Tambourkorps Probe", "rehearsal", 3, (19, 21), "Saal", tambour, []),
    ]:
        group = TrainingGroup.objects.create(
            organization=club,
            department=unit,
            name=name,
            kind=kind,
            weekday=weekday,
            starts_at=datetime.time(hours[0]),
            ends_at=datetime.time(hours[1]),
            location=where,
            season_start=start,
            season_end=end,
            created_by=board,
        )
        if unit is not None:
            members = korps._current(club, unit)[:15]
        for index, membership in enumerate(members):
            GroupMember.objects.create(
                organization=club,
                group=group,
                membership=membership,
                role=GroupMember.Role.LEADER if index == 0 else GroupMember.Role.MEMBER,
            )


def _rehearsals(club) -> None:
    """Proben des Tambourkorps mit Anwesenheit (Übungsbetrieb, Art „Probe“)."""
    if TrainingSession.objects.filter(organization=club, kind="rehearsal").exists():
        return
    group = TrainingGroup.objects.filter(organization=club, kind="rehearsal").first()
    if group is None:
        return
    board = korps._board_user()
    today = _today()
    last = today - datetime.timedelta(days=(today.weekday() - 3) % 7 or 7)
    members = [gm.membership for gm in group.members.select_related("membership")]
    rnd = random.Random(1888)  # noqa: S311 – nur Testdaten
    for week in range(5, -2, -1):
        day = last - datetime.timedelta(weeks=week)
        session = TrainingSession.objects.create(
            organization=club,
            department=group.department,
            group=group,
            date=day,
            starts_at=group.starts_at,
            ends_at=group.ends_at,
            title="Probe Tambourkorps",
            kind=TrainingSession.Kind.REHEARSAL,
            location=group.location,
            leader="Tambourmajor",
            created_by=board,
        )
        if day > today or not members:
            continue
        for membership in rnd.sample(members, max(1, len(members) - rnd.randint(1, 4))):
            Attendance.objects.create(
                organization=club, session=session, membership=membership, created_by=board
            )


def _matches(club) -> None:
    """Spielplan der ersten Mannschaft mit Heimspielen, Ergebnissen und Rückmeldungen."""
    team = Team.objects.filter(organization=club).order_by("position").first()
    if team is None or Match.objects.filter(organization=club).exists():
        return
    board = korps._board_user()
    stand = _item(club, "Luftgewehrstand")
    if stand and team.home_venue_id is None:
        team.home_venue = stand
        team.match_minutes = 150
        team.save(update_fields=["home_venue", "match_minutes"])
    today = _today()
    opponents = [
        ("SSV Beispielheim", "home", -21, (1572, 1561)),
        ("Schützengilde Probstein", "away", -7, (1558, 1566)),
        ("SV Erfundenhausen", "home", 7, None),
        ("BSV Musterbach", "away", 21, None),
        ("Schützenbruderschaft Testdorf", "home", 35, None),
    ]
    players = [m.membership for m in team.members.select_related("membership")]
    for opponent, venue, days, result in opponents:
        day = today + datetime.timedelta(days=days)
        match = create_match(
            team,
            board,
            {
                "opponent": opponent,
                "venue": venue,
                "kind": "league",
                "starts_at": f"{day.isoformat()}T19:30",
                "location": "" if venue == "home" else f"Schießstand {opponent}",
                "meeting_at": "18:45",
            },
        )
        if result:
            Match.objects.filter(pk=match.pk).update(
                status=Match.Status.PLAYED, score_own=result[0], score_opponent=result[1]
            )
        elif days <= 7:
            for index, membership in enumerate(players):
                MatchReply.objects.create(
                    organization=club,
                    match=match,
                    membership=membership,
                    answer=["yes", "yes", "maybe", "no"][index % 4],
                )


def _punchcards(club) -> None:
    """Zehnerkarte für Gäste und Jugend mit Stempeln (Modul Punktekarten)."""
    if CardType.objects.filter(organization=club).exists():
        return
    board = korps._board_user()
    today = _today()
    ten = CardType.objects.create(
        organization=club,
        name="Zehnerkarte Luftgewehr",
        price=Decimal("25.00"),
        units=10,
        valid_months=12,
        scope=CardType.Scope.KIND,
        kind="training",
    )
    CardType.objects.create(
        organization=club,
        name="Fünferkarte Jugend",
        price=Decimal("8.00"),
        units=5,
        valid_months=6,
    )
    sessions = list(
        TrainingSession.objects.filter(
            organization=club, kind="training", date__lte=today
        ).order_by("date")
    )
    for index, membership in enumerate(_members(club, 80, 5)):
        card = PunchCard.objects.create(
            organization=club,
            card_type=ten,
            membership=membership,
            units=ten.units,
            price=ten.price,
            sold_on=today - datetime.timedelta(days=60),
            valid_until=today + datetime.timedelta(days=300),
            payment="free" if index == 4 else "cash",
            created_by=board,
        )
        for session in sessions[: 2 + index]:
            Stamp.objects.create(
                organization=club,
                card=card,
                date=session.date,
                session=session,
                created_by=board,
            )


# --- Ausstattung ---


def _bookings(club) -> None:
    """Belegung von Saal und Luftgewehrstand (Modul Belegung)."""
    hall, stand = _item(club, "Saal"), _item(club, "Luftgewehrstand")
    if hall is None or stand is None:
        return
    if RoomBooking.objects.filter(organization=club, event__isnull=True).exists():
        return
    board = korps._board_user()
    today = _today()
    member = _members(club, 90, 1)[0]
    plan = [
        (hall, "Geburtstagsfeier (Saalmiete)", 12, (17, 23), "confirmed", "none", member),
        (hall, "Probe Tambourkorps", 2, (19, 21), "confirmed", "weekly", None),
        (stand, "Kreismeisterschaft Luftgewehr", 26, (9, 17), "confirmed", "none", None),
        (hall, "Hochzeit (Anfrage)", 60, (14, 23), "requested", "none", member),
    ]
    for item, title, days, hours, status, repeat, membership in plan:
        day = today + datetime.timedelta(days=days)
        booking = RoomBooking.objects.create(
            organization=club,
            item=item,
            title=title,
            starts_at=_at(day, hours[0]),
            ends_at=_at(day, hours[1]),
            status=status,
            repeat=repeat,
            repeat_until=day + datetime.timedelta(weeks=12) if repeat != "none" else None,
            member=membership,
            booked_by=board,
            decided_by=board if status == "confirmed" else None,
            decided_at=timezone.now() if status == "confirmed" else None,
        )
        booking_services.rebuild(booking, strict=False)


# --- Sparten ---


def _score_folders(club) -> None:
    """Marschbuch des Tambourkorps aus dem Notenbestand (Modul Notenarchiv)."""
    if ScoreFolder.objects.filter(organization=club).exists():
        return
    arrangements = list(Arrangement.objects.filter(organization=club).order_by("pk"))
    if not arrangements:
        return
    folder = ScoreFolder.objects.create(
        organization=club, name="Marschbuch Schützenfest", kind="marchbook"
    )
    for position, arrangement in enumerate(arrangements, start=1):
        ScoreFolderItem.objects.create(
            organization=club,
            folder=folder,
            arrangement=arrangement,
            position=position,
            number=str(position),
        )


# --- Vereinsleben ---


def _tabs(club) -> None:
    """Verzehrkonto im Schützenhaus (Modul Verzehrkonto)."""
    if TabItem.objects.filter(organization=club).exists():
        return
    board = korps._board_user()
    TabSettings.objects.get_or_create(
        organization=club,
        defaults={"limit": Decimal("50.00"), "category": _category(club, "Schützenfest Getränke")},
    )
    items = [
        TabItem.objects.create(
            organization=club, name=name, price=Decimal(price), vat_rate=vat, position=i
        )
        for i, (name, price, vat) in enumerate(
            [
                ("Kölsch 0,2 l", "1.90", "19"),
                ("Alt 0,25 l", "2.00", "19"),
                ("Wasser 0,5 l", "1.50", "19"),
                ("Cola 0,33 l", "1.80", "19"),
                ("Currywurst", "3.50", "7"),
            ]
        )
    ]
    rnd = random.Random(5)  # noqa: S311 – nur Testdaten
    today = _today()
    for membership in _members(club, 20, 10):
        for _ in range(rnd.randint(2, 6)):
            item = rnd.choice(items)
            TabEntry.objects.create(
                organization=club,
                membership=membership,
                item=item,
                name=item.name,
                price=item.price,
                vat_rate=item.vat_rate,
                quantity=rnd.randint(1, 3),
                day=today - datetime.timedelta(days=rnd.randint(0, 40)),
                created_by=board,
            )


# --- Kommunikation ---


def _surveys(club) -> None:
    """Offene Terminumfrage und abgeschlossene Abfrage (Modul Umfragen)."""
    if Survey.objects.filter(organization=club).exists():
        return
    board = korps._board_user()
    now = timezone.now()
    today = _today()
    pool = _members(club, 0, 40)
    rnd = random.Random(11)  # noqa: S311 – nur Testdaten
    # Offen: Termin für das Grillfest
    survey = Survey.objects.create(
        organization=club,
        title="Termin für das Grillfest",
        description="Welcher Samstag passt euch?",
        status=Survey.Status.OPEN,
        names=Survey.Names.OPEN,
        results=Survey.Results.ALWAYS,
        opened_at=now,
        closes_at=now + datetime.timedelta(days=10),
        created_by=board,
    )
    dates = SurveyQuestion.objects.create(
        organization=club, survey=survey, kind="dates", text="Mögliche Termine"
    )
    options = []
    for i in range(3):
        day = today + datetime.timedelta(days=50 + 7 * i)
        options.append(
            SurveyOption.objects.create(
                organization=club,
                question=dates,
                position=i,
                starts_at=_at(day, 15),
                ends_at=_at(day, 22),
            )
        )
    for membership in pool[:14]:
        part = SurveyParticipation.objects.create(
            organization=club, survey=survey, membership=membership, answered_at=now
        )
        for option in options:
            SurveyAnswer.objects.create(
                organization=club,
                survey=survey,
                question=dates,
                option=option,
                participation=part,
                value=rnd.choice(["yes", "yes", "maybe", "no"]),
            )
    # Abgeschlossen: Essen beim Königsball
    closed = Survey.objects.create(
        organization=club,
        title="Essen beim Königsball",
        status=Survey.Status.CLOSED,
        opened_at=now - datetime.timedelta(days=30),
        closed_at=now - datetime.timedelta(days=9),
        created_by=board,
    )
    meal = SurveyQuestion.objects.create(
        organization=club, survey=closed, kind="single", text="Was möchtest du essen?"
    )
    meals = [
        SurveyOption.objects.create(organization=club, question=meal, position=i, label=label)
        for i, label in enumerate(["Schweinebraten", "Lachs", "Gemüsestrudel (vegetarisch)"])
    ]
    for membership in pool[14:40]:
        part = SurveyParticipation.objects.create(
            organization=club,
            survey=closed,
            membership=membership,
            answered_at=now - datetime.timedelta(days=rnd.randint(10, 28)),
        )
        SurveyAnswer.objects.create(
            organization=club,
            survey=closed,
            question=meal,
            option=rnd.choice(meals),
            participation=part,
        )


# --- Finanzen ---


def _reserves(club) -> None:
    """Rücklagen (Modul Steuern & Gemeinnützigkeit)."""
    if Reserve.objects.filter(organization=club).exists():
        return
    board = korps._board_user()
    year = _today().year
    for name, kind, purpose, amounts in [
        (
            "Neue Luftgewehrstände",
            "purpose",
            "Vier elektronische Stände bis 2028",
            ["4000", "3500"],
        ),
        ("Instandhaltung Schützenhaus", "replacement", "Dach und Heizung", ["2500"]),
        ("Freie Rücklage", "free", "", ["1200"]),
    ]:
        reserve = Reserve.objects.create(organization=club, name=name, kind=kind, purpose=purpose)
        for offset, amount in enumerate(amounts):
            ReserveMovement.objects.create(
                organization=club,
                reserve=reserve,
                direction="add",
                date=datetime.date(year - 1 - offset, 12, 31),
                year=year - 1 - offset,
                amount=Decimal(amount),
                note="Beschluss Generalversammlung",
                created_by=board,
                created_by_name="Vera Vorstand",
            )


def _donations(club) -> None:
    """Zuwendungen von Mitgliedern und Firmen (Modul Zuwendungsbestätigungen)."""
    if Donation.objects.filter(organization=club).exists():
        return
    board = korps._board_user()
    DonationSettings.objects.update_or_create(
        organization=club,
        defaults={
            "enabled": True,
            "purposes": "Förderung des Schießsports und der Heimatpflege",
            "notice": "exemption",
            "tax_office": "Finanzamt Musterstadt",
            "tax_number": "123/456/78901",
            "notice_date": datetime.date(_today().year - 1, 4, 12),
            "assessment_period": f"{_today().year - 3}–{_today().year - 1}",
            "place": korps.CITY,
        },
    )
    today = _today()
    for index, membership in enumerate(_members(club, 100, 6)):
        Donation.objects.create(
            organization=club,
            date=today - datetime.timedelta(days=20 + 30 * index),
            amount=Decimal(["50.00", "100.00", "25.00", "200.00", "75.00", "30.00"][index]),
            membership=membership,
            donor_name=_name(membership),
            donor_address=f"{korps.STREETS[index % len(korps.STREETS)]} {index + 3}, "
            f"{korps.POSTAL_CODE} {korps.CITY}",
            created_by=board,
        )
    Donation.objects.create(
        organization=club,
        date=today - datetime.timedelta(days=65),
        kind="goods",
        amount=Decimal("350.00"),
        donor_name="Getränke Beispiel GmbH",
        donor_address=f"Industriestraße 1, {korps.POSTAL_CODE} {korps.CITY}",
        goods_description="Zwei Kühlschränke für den Thekenbereich",
        goods_origin="business",
        goods_documents=True,
        created_by=board,
    )


def _grants(club) -> None:
    """Zuschüsse der Stadt und des Landes (Modul Zuschüsse)."""
    if Grant.objects.filter(organization=club).exists():
        return
    year = _today().year
    for name, funder, status, requested, granted, extra in [
        (
            "Jugendarbeit",
            "Stadt Musterstadt, Jugendamt",
            "granted",
            "1500",
            "1200",
            {
                "period_from": datetime.date(year, 1, 1),
                "period_until": datetime.date(year, 12, 31),
                "proof_due": datetime.date(year + 1, 3, 31),
            },
        ),
        (
            "Elektronische Schießstände",
            "Landessportbund (Sportstättenförderung)",
            "applied",
            "8000",
            None,
            {"applied_on": datetime.date(year, 2, 15)},
        ),
        (
            "Sanierung Saal",
            "Heimatförderung des Landes",
            "planned",
            "12000",
            None,
            {"apply_until": datetime.date(year + 1, 5, 31)},
        ),
    ]:
        Grant.objects.create(
            organization=club,
            name=name,
            funder=funder,
            status=status,
            amount_requested=Decimal(requested),
            amount_granted=Decimal(granted) if granted else None,
            **extra,
        )


def _expenses(club) -> None:
    """Auslagen in allen Stufen (Modul Auslagen)."""
    if ExpenseClaim.objects.filter(organization=club).exists():
        return
    ExpenseSettings.objects.get_or_create(organization=club)
    now = timezone.now()
    today = _today()
    pool = _members(club, 110, 4)
    office = _category(club, "Bürobedarf und Porto")
    plan = [
        ("expense", "submitted", "Druckerpatronen Geschäftsstelle", [("34.90", office)]),
        (
            "expense",
            "approved",
            "Blumen Königsehrung",
            [("45.00", _category(club, "Ehrungen und Orden"))],
        ),
        ("mileage", "submitted", "Fahrt zur Bezirksversammlung", []),
        ("expense", "paid", "Porto Einladungen Generalversammlung", [("62.40", office)]),
    ]
    for membership, (kind, status, purpose, lines) in zip(pool, plan, strict=True):
        claim = ExpenseClaim.objects.create(
            organization=club,
            kind=kind,
            year=today.year,
            status=status,
            membership=membership,
            name=_name(membership),
            purpose=purpose,
            purchase_date=today - datetime.timedelta(days=12),
            route="Musterstadt – Beispielheim und zurück" if kind == "mileage" else "",
            km=Decimal("38") if kind == "mileage" else None,
            km_rate=Decimal("0.30") if kind == "mileage" else None,
            payee={"holder": _name(membership), "iban": demo_iban(8100 + membership.pk % 900)},
            submitted_at=now - datetime.timedelta(days=10),
            decided_at=now - datetime.timedelta(days=5) if status in ("approved", "paid") else None,
            paid_at=now - datetime.timedelta(days=2) if status == "paid" else None,
        )
        for position, (amount, category) in enumerate(lines):
            ExpenseLine.objects.create(
                organization=club,
                claim=claim,
                amount=Decimal(amount),
                text=purpose,
                category=category,
                position=position,
            )


def _fee_run(club) -> None:
    """Beitragslauf des Vorjahres als Entwürfe (Modul Beiträge und Rechnungen)."""
    if FeeRun.objects.filter(organization=club).exists():
        return
    cfg = billing.settings_for(club)
    # Vorjahr: Das laufende Jahr bleibt frei für einen eigenen Beitragslauf beim Ausprobieren
    # (und für tests/feldabgleich_rechnungen.py)
    year = _today().year - 1
    p = billing.periods(club, year, cfg.rhythm)[0]
    invoice_date = p.start
    run = FeeRun.objects.create(
        organization=club,
        year=p.year,
        rhythm=p.rhythm,
        period=p.index,
        start_date=p.start,
        end_date=p.end,
        label=p.label,
        invoice_date=invoice_date,
        due_date=invoice_date + datetime.timedelta(days=cfg.due_days),
        created_by=korps._board_user(),
    )
    billing.build_run(run, korps._board_user())


def _partners(club) -> None:
    """Geschäftspartner (Lieferanten, Behörde, Kapelle)."""
    if BusinessPartner.objects.filter(organization=club).exists():
        return
    for name, kind, customer, supplier, artist, details in [
        (
            "Getränke Beispiel GmbH",
            "company",
            False,
            True,
            False,
            {"street": "Industriestraße 1", "postcode": korps.POSTAL_CODE, "city": korps.CITY},
        ),
        (
            "Festzeltverleih Mustermann",
            "company",
            False,
            True,
            False,
            {"street": "Am Hafen 9", "postcode": "12346", "city": "Beispielheim"},
        ),
        (
            "Stadt Musterstadt – Ordnungsamt",
            "authority",
            False,
            False,
            False,
            {"street": "Rathausplatz 1", "postcode": korps.POSTAL_CODE, "city": korps.CITY},
        ),
        ("Blaskapelle Erfundenhausen", "association", False, True, True, {}),
        (
            "Gaststätte Zum Schützenhaus",
            "company",
            True,
            False,
            False,
            {"street": "Am Schützenplatz 3", "postcode": korps.POSTAL_CODE, "city": korps.CITY},
        ),
    ]:
        BusinessPartner.objects.create(
            organization=club,
            name=name,
            kind=kind,
            is_customer=customer,
            is_supplier=supplier,
            artist=artist,
            details=_partner_details(name, details),
        )


def _partner_details(name: str, address: dict) -> dict:
    """Angaben in der Form, die Liste und Formular erwarten (alle Felder, Vorgaben gesetzt)."""
    ser = PartnerDetailsSerializer(data={"name": name, **address})
    ser.is_valid(raise_exception=True)
    return dict(ser.validated_data)


def _admission(club) -> None:
    """Online-Aufnahmeantrag mit zwei offenen Anträgen (Zusatzfunktion von Mitglieder)."""
    form = form_for(club)
    # Wählbare Arten mit Beitrag, damit „Mitglied werden“ auf der Webseite zeigt, was es kostet
    # (UI-/UX-Audit 17.12.2026, V-01)
    if not form.types:
        offered = [
            ("aktiv", "Aktives Mitglied", "Active member", "Schießen, Training, Schützenfest"),
            ("passiv", "Förderndes Mitglied", "Supporting member", ""),
            ("Jungschütze", "Jungschütze", "Young shooter", ""),
        ]
        types = {t.name: t.pk for t in MemberType.objects.filter(organization=club)}
        ApplicationForm.objects.filter(pk=form.pk).update(
            types=[
                {
                    "id": types[name],
                    "label": {"de": de, "en": en},
                    "text": {"de": text, "en": "Shooting, training, festival"} if text else {},
                }
                for name, de, en, text in offered
                if name in types
            ]
        )
    if Application.objects.filter(organization=club).exists():
        return
    if not form.enabled:
        ApplicationForm.objects.filter(pk=form.pk).update(enabled=True)
    member_type = MemberType.objects.filter(organization=club, name="aktiv").first()
    for first, last, birth in [
        ("Erika", "Antragsfeld", "1991-04-02"),
        ("Otto", "Neuling", "2009-08-19"),
    ]:
        Application.objects.create(
            organization=club,
            status="open",
            member_type=member_type,
            data={
                "first_name": first,
                "last_name": last,
                "birth_date": birth,
                "email": f"{first.lower()}.{last.lower()}@{korps.DOMAIN}",
                "street": "Mühlenweg 12",
                "postal_code": korps.POSTAL_CODE,
                "city": korps.CITY,
            },
            confirmed_at=timezone.now() - datetime.timedelta(days=2),
            token_hash=secrets.token_hex(32),
        )


def _cash_count(club) -> None:
    """Zählprotokoll der Barkasse (Zusatzfunktion der Kasse)."""
    if CashCount.objects.filter(organization=club).exists():
        return
    cash = Account.objects.filter(organization=club, kind="cash").first()
    if cash is None:
        return
    CashCount.objects.create(
        organization=club,
        kind="count",
        account=cash,
        date=_today() - datetime.timedelta(days=3),
        title="Monatliche Kassenzählung",
        denominations={"50": 2, "20": 5, "10": 4, "5": 3, "2": 6},
        counted=Decimal("267.00"),
        expected=Decimal("267.00"),
        counted_by="Karl Kassenprüfer",
        witness="Vera Vorstand",
    )
