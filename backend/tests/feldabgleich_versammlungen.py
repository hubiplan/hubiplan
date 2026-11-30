"""Füllt den Demoverein für den Feldabgleich der Versammlungen (tests/feldabgleich.py).

Vorher hat ``app_pruefmitglied`` schon eine kommende Versammlung mit Antrag und eine vergangene
mit freigegebenem Protokoll angelegt. Hier kommt dazu, was sonst kein Beispiel zeigt: eine Art
mit Beschlussfähigkeit, Stimmrecht nach Mitgliedsart und Alter und Vollmachten, eine Einladung,
ein angenommener Antrag, Vertretung mit Vollmacht und durch einen Vertreter einer Organisation,
eine Online-Abstimmung, eine Wahl mit gewähltem Mitglied und ein Beschluss mit Aufgabe. Alles
geht über die Schnittstelle, wie es Vorstand und Mitglied täten.
"""

from __future__ import annotations

import datetime

from django.test import Client
from django.utils import timezone

JSON = "application/json"


def fuelle(vorstand: Client, mitglied: Client, club, access) -> None:
    b = f"/api/orgs/{club.pk}/"
    m = f"{b}meetings/"
    p = f"/api/portal/{access.pk}/"
    heute = timezone.localdate()
    fehler: list[str] = []

    def sende(client, methode, pfad, daten=None, erwartet=(200, 201, 204)):
        art = {} if methode == "get" else {"content_type": JSON}
        antwort = getattr(client, methode)(pfad, daten, **art)
        if antwort.status_code not in erwartet:
            fehler.append(f"{methode} {pfad}: {antwort.status_code} {antwort.content[:300]!r}")
            return None
        return antwort.json() if antwort.content else None

    def in_tagen(tage: int, stunde: int = 19) -> str:
        tag = heute + datetime.timedelta(days=tage)
        return timezone.make_aware(
            datetime.datetime.combine(tag, datetime.time(stunde))
        ).isoformat()

    arten = sende(vorstand, "get", f"{b}member-types/") or []
    # Organisation als Mitglied, die ein Ansprechpartner in Versammlungen vertritt
    firma = sende(
        vorstand,
        "post",
        f"{b}members/admit/",
        {
            "kind": "organization",
            "last_name": "Gärtnerei Beispiel GmbH",
            "legal_form": "gmbh",
            "entry_date": (heute - datetime.timedelta(days=400)).isoformat(),
            "member_type": arten[0]["id"] if arten else None,
            "street": "Musterweg 5",
            "postal_code": "12345",
            "city": "Musterstadt",
        },
    )
    if firma:
        sende(
            vorstand,
            "post",
            f"{b}members/{firma['id']}/contacts/",
            {
                "member": access.membership_id,
                "function": "Inhaber",
                "is_primary": True,
                "represents": True,
            },
        )
    # Art mit Stimmrecht nach Mitgliedsart und Alter, Beschlussfähigkeit und Vollmachten
    art = sende(
        vorstand,
        "post",
        f"{m}kinds/",
        {
            "name": "Delegiertenversammlung",
            "voter_types": [a["id"] for a in arten],
            "voter_min_age": 16,
            "quorum_percent": 10,
            "quorum_count": 3,
            "proxies_allowed": True,
            "motion_days": 7,
            "online_voting": True,
            "remote_allowed": True,
        },
    )
    if not art:
        assert not fehler, "\n".join(fehler)
        return

    # Kommende Versammlung: Tagesordnung, Einladung, angenommener Antrag
    kommend = sende(
        vorstand,
        "post",
        m,
        {
            "kind": art["id"],
            "starts_at": in_tagen(21),
            "ends_at": in_tagen(21, 22),
            "location": "Vereinsheim",
        },
    )
    if kommend:
        kommend = sende(
            vorstand,
            "put",
            f"{m}{kommend['id']}/agenda/",
            {
                "version": kommend["version"],
                "items": [
                    {"title": "Begrüßung", "type": "other"},
                    {"title": "Satzungsänderung", "type": "resolution"},
                    {"title": "Wahl der Kassenprüfung", "type": "election"},
                ],
            },
        )
    if kommend:
        kommend = sende(vorstand, "post", f"{m}{kommend['id']}/invitation/")
    if kommend and kommend.get("circular"):
        # Erst der Versand des Rundschreibens macht die Versammlung „eingeladen“
        sende(vorstand, "post", f"{b}circulars/{kommend['circular']}/send/")
        kommend = sende(vorstand, "get", f"{m}{kommend['id']}/")
    if kommend:
        sende(
            mitglied,
            "post",
            f"{p}meetings/{kommend['id']}/motions/",
            {"title": "Neues Vereinsheim", "text": "Wir brauchen mehr Platz."},
        )
        kommend = sende(vorstand, "get", f"{m}{kommend['id']}/") or kommend
        offen = [a for a in kommend.get("motions", []) if a["status"] == "submitted"]
        if offen:
            sende(
                vorstand,
                "post",
                f"{m}{kommend['id']}/motions/{offen[0]['id']}/",
                {"decision": "accept", "reply": "Kommt auf die Tagesordnung."},
            )
        else:
            fehler.append("Versammlung: Antrag des Mitglieds fehlt")

    # Anwesenheit: Vollmacht und Vertreter der Organisation
    if kommend:
        liste = sende(vorstand, "get", f"{m}{kommend['id']}/attendance/") or {"rows": []}
        personen = [r for r in liste["rows"] if r["voter"] and r["kind"] != "organization"]
        if len(personen) >= 2:
            da = sende(
                vorstand,
                "post",
                f"{m}{kommend['id']}/attendance/",
                {"membership": personen[0]["membership"], "status": "present"},
            )
            halter = next(
                (
                    r["id"]
                    for r in (da or {"rows": []})["rows"]
                    if r["membership"] == personen[0]["membership"]
                ),
                None,
            )
            sende(
                vorstand,
                "post",
                f"{m}{kommend['id']}/attendance/",
                {
                    "membership": personen[1]["membership"],
                    "status": "represented",
                    "represented_by": halter,
                },
            )
        if firma:
            vertreter = next(
                (r for r in liste["rows"] if r["membership"] == firma["id"] and r["delegates"]),
                None,
            )
            if vertreter:
                sende(
                    vorstand,
                    "post",
                    f"{m}{kommend['id']}/attendance/",
                    {
                        "membership": firma["id"],
                        "status": "delegate",
                        "delegate": vertreter["delegates"][0]["id"],
                    },
                )
            else:
                fehler.append("Versammlung: Organisation ohne Vertreter in der Anwesenheit")
        # Online-Abstimmung zum Beschluss
        punkt = next((a for a in (kommend.get("agenda") or []) if a["type"] == "resolution"), None)
        if punkt:
            sende(
                vorstand,
                "post",
                f"{m}{kommend['id']}/polls/",
                {"agenda_item": punkt["id"], "question": "Stimmen Sie der Änderung zu?"},
            )
        # Eine zweite Abstimmung läuft durch: geöffnet, geschlossen, ins Protokoll übernommen
        wahl = next((a for a in (kommend.get("agenda") or []) if a["type"] == "election"), None)
        if wahl:
            stand = sende(
                vorstand,
                "post",
                f"{m}{kommend['id']}/polls/",
                {
                    "agenda_item": wahl["id"],
                    "office": "Kassenprüfung",
                    "candidates": [{"name": "Erika Muster", "membership": access.membership_id}],
                },
            )
            neu = [x for x in (stand or {"polls": []})["polls"] if x["agenda_item"] == wahl["id"]]
            if neu:
                umfrage = f"{m}{kommend['id']}/polls/{neu[0]['id']}/"
                # Anmeldung offen, das Mitglied ist aus der Ferne dabei und stimmt offen ab
                sende(vorstand, "post", f"{m}{kommend['id']}/live/", {"open": True, "remote": True})
                sende(
                    mitglied,
                    "post",
                    f"{p}meetings/{kommend['id']}/live/checkin/",
                    {"remote": True},
                )
                sende(vorstand, "post", umfrage, {"action": "open"})
                live = sende(mitglied, "get", f"{p}meetings/{kommend['id']}/live/") or {}
                frage = next((x for x in live.get("polls", []) if x["id"] == neu[0]["id"]), None)
                if frage and frage.get("votes") and frage["options"]:
                    sende(
                        mitglied,
                        "post",
                        f"{p}meetings/{kommend['id']}/polls/{frage['id']}/vote/",
                        {
                            "votes": [
                                {"attendance": v["attendance"], "option": frage["options"][0]["id"]}
                                for v in frage["votes"]
                            ]
                        },
                    )
                else:
                    fehler.append("Abstimmung: Mitglied darf nicht abstimmen")
                sende(vorstand, "post", umfrage, {"action": "close"})
                sende(vorstand, "post", umfrage, {"action": "apply"})

    # Vergangene Versammlung mit Wahl eines Mitglieds, Protokoll freigegeben, Beschluss mit Aufgabe
    alt = sende(
        vorstand,
        "post",
        m,
        {"kind": art["id"], "starts_at": in_tagen(-40), "ends_at": in_tagen(-40, 22)},
    )
    if alt:
        alt = sende(
            vorstand,
            "put",
            f"{m}{alt['id']}/agenda/",
            {
                "version": alt["version"],
                "items": [
                    {"title": "Beschluss über den Haushalt", "type": "resolution"},
                    {"title": "Wahl des Vorsitzes", "type": "election"},
                ],
            },
        )
    if alt:
        alt = sende(
            vorstand,
            "patch",
            f"{m}{alt['id']}/",
            {
                "version": alt["version"],
                "status": "held",
                "chair": "Erika Vorsitz",
                "minute_taker": "Max Schrift",
            },
        )
    if alt:
        beschluss, wahl = alt["agenda"][0], alt["agenda"][1]
        alt = sende(
            vorstand,
            "put",
            f"{m}{alt['id']}/minutes/",
            {
                "version": alt["version"],
                "items": [
                    {
                        "id": beschluss["id"],
                        "minutes": "Der Haushalt wurde vorgestellt.",
                        "resolutions": [
                            {
                                "text": "Der Haushalt wird beschlossen.",
                                "votes_yes": 20,
                                "votes_no": 2,
                                "votes_abstain": 1,
                            }
                        ],
                    },
                    {
                        "id": wahl["id"],
                        "resolutions": [
                            {
                                "kind": "election",
                                "office": "Vorsitz",
                                "elected": access.membership_id,
                                "unanimous": True,
                            }
                        ],
                    },
                ],
            },
        )
        for rolle in ("chair", "taker"):
            alt = alt and sende(
                vorstand,
                "post",
                f"{m}{alt['id']}/minutes/confirm/",
                {"version": alt["version"], "role": rolle},
            )
    buch = sende(vorstand, "get", f"{m}resolutions/") or {"rows": []}
    ohne = next(
        (r for r in buch["rows"] if r.get("todo") is None and r["kind"] != "election"), None
    )
    if ohne:
        sende(
            vorstand,
            "post",
            f"{m}resolutions/{ohne['id']}/todo/",
            {"due_date": (heute + datetime.timedelta(days=30)).isoformat()},
        )
    else:
        fehler.append("Beschlussbuch: kein Beschluss für eine Aufgabe")
    assert not fehler, "\n".join(fehler)
