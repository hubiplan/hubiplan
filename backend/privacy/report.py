"""Verzeichnis der Verarbeitungstätigkeiten und Protokoll einer Datenpanne als PDF."""

from __future__ import annotations

import datetime
from xml.sax.saxutils import escape

from django.utils import timezone
from django.utils.translation import gettext as _
from reportlab.lib import colors
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.units import mm
from reportlab.platypus import KeepTogether, Paragraph, Spacer, Table

from core import berichte, datenschutz
from organizations.theme import effective_theme

from . import dsfa, konzept, services


def _styles() -> dict:
    st = berichte.styles()
    st["h3"] = ParagraphStyle("h3", parent=st["normal"], fontSize=10, leading=13, spaceBefore=6)
    return st


def _text(value: str) -> str:
    return escape(value or "–").replace("\n", "<br/>")


def _fields(rows, st, primary):
    data = [
        [Paragraph(f"<b>{escape(label)}</b>", st["normal"]), Paragraph(_text(value), st["normal"])]
        for label, value in rows
    ]
    return Table(
        data,
        colWidths=[45 * mm, 125 * mm],
        style=[
            ("VALIGN", (0, 0), (-1, -1), "TOP"),
            ("LINEBELOW", (0, 0), (-1, -1), 0.3, colors.lightgrey),
            ("LINEABOVE", (0, 0), (-1, 0), 0.8, primary),
        ],
        hAlign="LEFT",
    )


def _when(value) -> str:
    return f"{timezone.localtime(value):%d.%m.%Y %H:%M}" if value else ""


def _h2(text: str, st) -> Paragraph:
    return Paragraph(f"<b>{escape(text)}</b>", st["h2"])


def _controller(org, settings, st, primary) -> list:
    c = services.controller(org)
    return [
        _h2(_("Verantwortlicher"), st),
        _fields(
            [
                (_("Name"), c["name"]),
                (_("Anschrift"), c["address"]),
                (_("Vertreten durch"), c["representatives"]),
                (_("Kontakt"), c["contact"]),
                (
                    _("Datenschutzbeauftragte/r"),
                    " · ".join(p for p in (settings.dpo_name, settings.dpo_contact) if p)
                    or _("nicht benannt"),
                ),
            ],
            st,
            primary,
        ),
    ]


def _activities(rows, st, primary, prefix: str = "") -> list:
    story = []
    for i, a in enumerate(rows, start=1):
        story.append(
            KeepTogether(
                [
                    Paragraph(f"<b>{prefix}{i}. {escape(a['title'])}</b>", st["h3"]),
                    _fields(
                        [
                            (_("Zweck"), a["purpose"]),
                            (_("Rechtsgrundlage"), a["legal_basis"]),
                            (_("Betroffene"), a["subjects"]),
                            (_("Datenkategorien"), a["categories"]),
                            (_("Empfänger"), a["recipients"]),
                            (_("Übermittlung in Drittländer"), a["third_country"]),
                            (_("Löschfrist"), a["retention"]),
                        ],
                        st,
                        primary,
                    ),
                ]
            )
        )
    return story


def _processor_lines(org, settings) -> list[str]:
    lines = [settings.hoster] if settings.hoster else []
    for p in services.processors(org):
        a = p["agreement"]
        lines.append(
            p["name"]
            + " – "
            + (
                _("Vertrag zur Auftragsverarbeitung seit {date}").format(
                    date=a["start"][8:10] + "." + a["start"][5:7] + "." + a["start"][:4]
                )
                if a
                else _("kein Vertrag zur Auftragsverarbeitung hinterlegt")
            )
        )
    return lines


def register_pdf(org, settings) -> bytes:
    st = _styles()
    primary = colors.HexColor(effective_theme(org.ancestors())["primary"])
    title = _("Verzeichnis von Verarbeitungstätigkeiten")
    story: list = [
        Paragraph(f"<b>{escape(title)}</b>", st["title"]),
        Paragraph(
            escape(_("nach Art. 30 Abs. 1 DSGVO"))
            + " · "
            + escape(_("Stand {date}").format(date=f"{timezone.localdate():%d.%m.%Y}")),
            st["small"],
        ),
        Spacer(1, 4 * mm),
        *_controller(org, settings, st, primary),
        *_activities(services.activities(org, settings, with_hidden=False), st, primary),
        _h2(_("Auftragsverarbeiter"), st),
        Paragraph(_text("\n".join(_processor_lines(org, settings)) or _("keine")), st["normal"]),
        _h2(_("Technische und organisatorische Maßnahmen (Art. 32 DSGVO)"), st),
        Paragraph(_text(settings.toms), st["normal"]),
    ]
    return berichte.build_pdf(org, title, story)


def _measures(items: list[dict], st, primary) -> Table:
    return _fields(
        [
            (
                m["label"],
                m["value"] + (" – " + _("bitte prüfen") if m["state"] == konzept.HINT else ""),
            )
            for m in items
        ],
        st,
        primary,
    )


def _deletion_text(row: dict) -> str:
    if not row["automatic"]:
        return _("von Hand")
    parts = []
    for j in row["jobs"]:
        if j["last_success_at"]:
            when = timezone.localtime(datetime.datetime.fromisoformat(j["last_success_at"]))
            parts.append(_("automatisch, zuletzt {date}").format(date=f"{when:%d.%m.%Y}"))
        else:
            parts.append(_("automatisch, noch nicht gelaufen"))
    return "\n".join(dict.fromkeys(parts))


def concept_pdf(org, approval: dict | None = None) -> bytes:
    """Gesamt-PDF des Datenschutzkonzepts: Verantwortlicher, Verzeichnis, Maßnahmen,
    Löschkonzept, Empfänger und Auftragsverarbeiter, Berechtigungen und Freigabe.
    ``approval`` (``number``, ``at``, ``by``) bei einer Freigabe, sonst ein Entwurf."""

    st = _styles()
    primary = colors.HexColor(effective_theme(org.ancestors())["primary"])
    settings = services.settings_for(org)
    rows = services.activities(org, settings, with_hidden=False)
    jobs = konzept.jobs_status()
    title = _("Datenschutzkonzept")
    if approval:
        state = _("Fassung {number}, freigegeben am {date} von {name}").format(
            number=approval["number"],
            date=f"{timezone.localtime(approval['at']):%d.%m.%Y}",
            name=approval["by"],
        )
    else:
        state = _("Entwurf, nicht freigegeben")
    story: list = [
        Paragraph(f"<b>{escape(title)}</b>", st["title"]),
        Paragraph(
            escape(org.name)
            + " · "
            + escape(_("Stand {date}").format(date=f"{timezone.localdate():%d.%m.%Y}"))
            + " · "
            + escape(state),
            st["small"],
        ),
        Paragraph(
            escape(
                _(
                    "Erstellt von HUBIplan aus den Einstellungen und dem gemessenen Stand des "
                    "Vereins. Eine Arbeitshilfe, keine Rechtsberatung: Der Verein prüft die "
                    "Angaben und ergänzt, was HUBIplan nicht kennen kann."
                )
            ),
            st["small"],
        ),
        Spacer(1, 4 * mm),
        *_controller(org, settings, st, primary),
        _h2(_("1. Verzeichnis von Verarbeitungstätigkeiten (Art. 30 DSGVO)"), st),
        *_activities(rows, st, primary, prefix="1."),
        _h2(_("2. Technische und organisatorische Maßnahmen (Art. 32 DSGVO)"), st),
        Paragraph(f"<b>{escape(_('Betrieb der Plattform'))}</b>", st["h3"]),
        _measures(konzept.operator_measures(jobs), st, primary),
        Paragraph(f"<b>{escape(_('Im Verein'))}</b>", st["h3"]),
        _measures(konzept.club_measures(org), st, primary),
        Paragraph(f"<b>{escape(_('Ergänzt vom Verein'))}</b>", st["h3"]),
        Paragraph(_text(settings.toms), st["normal"]),
        _h2(_("3. Löschkonzept"), st),
        _fields(
            [
                (r["title"], r["retention"] + "\n" + _deletion_text(r))
                for r in konzept.deletion_plan(rows, _activities_by_key(), jobs)
            ],
            st,
            primary,
        ),
        _h2(_("4. Auftragsverarbeiter (Art. 28 DSGVO)"), st),
        Paragraph(_text("\n".join(_processor_lines(org, settings)) or _("keine")), st["normal"]),
        _h2(_("5. Berechtigungen je Rolle"), st),
        _rights(konzept.rights_matrix(org), st, primary),
        _h2(_("6. Hinweise"), st),
        *_checks(org, settings, st, primary),
    ]
    return berichte.build_pdf(org, title, story)


def _checks(org, settings, st, primary) -> list:
    pre = dsfa.precheck(org)
    rows = [
        (
            i["label"],
            (_("trifft zu") if i["found"] else _("nicht erkannt")) + " – " + i["note"],
        )
        for i in pre["items"]
    ]
    dpo = dsfa.dpo_hint(org, settings)
    return [
        Paragraph(
            f"<b>{escape(_('Vorprüfung zur Datenschutz-Folgenabschätzung (Art. 35 DSGVO)'))}</b>",
            st["h3"],
        ),
        Paragraph(
            escape(
                _(
                    "Anzeichen für ein hohes Risiko, die HUBIplan erkennt. Ob eine "
                    "Folgenabschätzung nötig ist, entscheidet der Verein."
                )
            ),
            st["small"],
        ),
        _fields(rows, st, primary) if rows else Paragraph(escape(_("keine")), st["normal"]),
        Paragraph(f"<b>{escape(dpo['label'])}</b>", st["h3"]),
        Paragraph(escape(dpo["value"]), st["normal"]),
    ]


def _activities_by_key() -> dict:
    return {a.key: a for a in datenschutz.activities()}


def _rights(matrix: dict, st, primary):
    labels = {a["id"]: a["label"] for a in matrix["areas"]}
    rows = []
    for role in matrix["roles"]:
        edit = [labels[k] for k, v in role["levels"].items() if v == "edit" and k in labels]
        view = [labels[k] for k, v in role["levels"].items() if v == "view" and k in labels]
        parts = []
        if edit:
            parts.append(_("bearbeiten: {areas}").format(areas=", ".join(edit)))
        if view:
            parts.append(_("lesen: {areas}").format(areas=", ".join(view)))
        rows.append(
            (
                role["name"] + " (" + _("{n} Inhaber").format(n=role["holders"]) + ")",
                "\n".join(parts) or _("keine Bereiche"),
            )
        )
    if not rows:
        return Paragraph(escape(_("Noch keine Rollen angelegt.")), st["normal"])
    return _fields(rows, st, primary)


def breach_pdf(org, b) -> bytes:
    st = _styles()
    primary = colors.HexColor(effective_theme(org.ancestors())["primary"])
    title = _("Datenpanne: {title}").format(title=b.title)
    if b.reported_at:
        report = _("am {date}").format(date=_when(b.reported_at))
        if b.report_reference:
            report += f" ({b.report_reference})"
    else:
        report = _("nicht gemeldet")
    story: list = [
        Paragraph(f"<b>{escape(title)}</b>", st["title"]),
        Paragraph(
            escape(_("Dokumentation nach Art. 33 Abs. 5 DSGVO")) + " · " + escape(org.name),
            st["small"],
        ),
        Spacer(1, 4 * mm),
        _fields(
            [
                (_("Bekannt geworden"), _when(b.discovered_at)),
                (_("Zeitpunkt der Panne"), b.occurred),
                (_("Was ist passiert?"), b.description),
                (_("Betroffene Daten"), b.categories),
                (_("Betroffene Personen"), b.affected),
                (_("Wahrscheinliche Folgen"), b.consequences),
                (_("Einschätzung"), str(b.get_risk_display())),
                (_("Ergriffene Maßnahmen"), b.measures),
                (_("Frist für die Meldung"), _when(b.report_deadline)),
                (_("Meldung an die Aufsichtsbehörde"), report),
                (_("Begründung"), b.no_report_reason),
                (_("Betroffene benachrichtigt"), _when(b.notified_at) or _("nein")),
                (_("Abgeschlossen"), _when(b.closed_at) or _("offen")),
            ],
            st,
            primary,
        ),
    ]
    return berichte.build_pdf(org, title, story)
