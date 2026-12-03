"""Gemeinsame Testvoraussetzungen, vorher in test_versammlung_live.py."""

import pytest

from access.models import Role
from meetings.models import Meeting
from memberaccess.models import PortalAccess
from members.models import MemberType
from tests.factories import make_member, make_user
from tests.vorrat.versammlungen import JSON, kind_named, new_meeting, ok, setup  # noqa: F401


@pytest.fixture
def world(setup, api):  # noqa: F811
    s = setup
    org = s["org"]
    org.member_portal_enabled = True
    org.save(update_fields=["member_portal_enabled"])
    Role.objects.filter(organization=org, name="Vorsitz").update(
        permissions=["meetings.edit", "members.view"]
    )
    aktiv, _ = MemberType.objects.get_or_create(organization=org, name="aktiv")
    passiv = MemberType.objects.create(organization=org, name="passiv")
    kind = kind_named(s["chef"], s["url"], "Jahreshauptversammlung")
    ok(
        s["chef"].patch(
            f"{s['url']}kinds/{kind['id']}/",
            {"voter_types": [aktiv.pk], "proxies_allowed": True, "online_voting": True},
            content_type=JSON,
        )
    )
    people = {}
    for first, last, mtype in (
        ("Anna", "Muster", aktiv),
        ("Bernd", "Beispiel", aktiv),
        ("Carla", "Probe", aktiv),
        ("Dora", "Passiv", passiv),
    ):
        email = f"{first.lower()}@example.org"
        member = make_member(org, first, last, member_type=mtype, email=email)
        user = make_user(email)
        access = PortalAccess.objects.create(organization=org, membership=member, user=user)
        people[first] = {
            "member": member,
            "client": api(user),
            "url": f"/api/portal/{access.pk}/meetings/",
        }
    meeting = new_meeting(s)
    Meeting.objects.filter(pk=meeting["id"]).update(status="invited")
    item = next(a for a in meeting["agenda"] if a["type"] == "resolution")
    election = next(a for a in meeting["agenda"] if a["type"] == "election")
    return {
        **s,
        "kind": kind,
        "people": people,
        "meeting": meeting,
        "item": item,
        "election": election,
        "live": f"{s['url']}{meeting['id']}/live/",
        "polls": f"{s['url']}{meeting['id']}/polls/",
    }


def checkin(w, who, **body):
    p = w["people"][who]
    return p["client"].post(
        f"{p['url']}{w['meeting']['id']}/live/checkin/", body, content_type=JSON
    )


def member_live(w, who):
    p = w["people"][who]
    return p["client"].get(f"{p['url']}{w['meeting']['id']}/live/")


def start_poll(w, item, **body):
    data = ok(w["chef"].post(w["polls"], {"agenda_item": item["id"], **body}, content_type=JSON))
    poll = next(p for p in data["polls"] if p["status"] == "draft")
    ok(w["chef"].post(f"{w['polls']}{poll['id']}/", {"action": "open"}, content_type=JSON))
    return poll


def vote(w, who, poll, choices):
    """choices: Liste von Antworten (Beschriftung) je Stimme in der Reihenfolge der App."""
    p = w["people"][who]
    state = ok(member_live(w, who))
    row = next(x for x in state["polls"] if x["id"] == poll["id"])
    by_label = {o["label"]: o["id"] for o in row["options"]}
    votes = [
        {"attendance": v["attendance"], "option": by_label[c]}
        for v, c in zip(row["votes"], choices, strict=True)
    ]
    return p["client"].post(
        f"{p['url']}{w['meeting']['id']}/polls/{poll['id']}/vote/",
        {"votes": votes},
        content_type=JSON,
    )
