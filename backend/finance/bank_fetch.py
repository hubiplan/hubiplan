"""Bankzugänge: einrichten, Umsätze direkt bei der Bank abrufen (FT1) und Zahlungsaufträge
einreichen (FT2, ``begin_order``).

Ablauf eines Vorgangs: ``begin`` startet ihn mit der PIN des Nutzers. Verlangt die Bank eine
Freigabe, entsteht ein ``BankTask`` im Zustand „wartet auf Freigabe“; ``proceed`` setzt ihn
mit PIN und TAN fort (bei Freigabe in der App ohne TAN, bis die Bank bestätigt). Die PIN
wird nie gespeichert. Ein angehaltener Dialog verfällt nach ``DIALOG_MINUTES``.

Schutz vor einer Sperre bei der Bank: Nach einer abgelehnten PIN braucht der nächste Versuch
eine ausdrückliche Bestätigung, nach der zweiten ruht der Zugang ``LOCK_HOURS`` Stunden.
"""

from __future__ import annotations

import base64
import datetime
import io
import secrets
import zipfile
from decimal import Decimal, InvalidOperation

from django.core.cache import cache
from django.core.exceptions import ValidationError
from django.db import transaction
from django.utils import timezone
from django.utils.translation import gettext

from audit.log import record

from . import bank_import, bankweg, camt, mt940
from .bankweg import BankError
from .models import Account, BankAccess, BankTask

DIALOG_MINUTES = 5
LOCK_HOURS = 24
FIRST_DAYS = 90
OVERLAP_DAYS = 7
BUSY_SECONDS = 150


# Zahlungsaufträge (FT2): Wer einen Auftrag einreicht (z. B. billing für Lastschriftläufe),
# meldet hier eine Funktion für das Ergebnis an. Schlüssel ist der Teil des Gegenstands vor
# dem Doppelpunkt („debitrun:12“ → „debitrun“). Sie bekommt (org, task, user, orders, error):
# die von der Bank angenommenen Aufträge und, falls der Vorgang danach scheiterte, den Fehler.
# Ihr Rückgabewert (dict) ergänzt die Antwort.
ORDER_HANDLERS: dict = {}


def register_order(prefix: str, handler) -> None:
    ORDER_HANDLERS[prefix] = handler


def _order_handler(task: BankTask):
    return ORDER_HANDLERS[task.subject.split(":", 1)[0]]


def available() -> bool:
    return bankweg.fints_available()


def enabled(org) -> bool:
    return available() and bool(org.bank_access_enabled)


def linked_accounts(access: BankAccess) -> list[Account]:
    return list(
        Account.objects.filter(
            organization_id=access.organization_id, bank_access=access, is_active=True
        ).order_by("position", "name")
    )


def expire_tasks(access: BankAccess) -> None:
    """Abgelaufene oder liegen gebliebene Dialoge leeren."""
    now = timezone.now()
    for task in BankTask.objects.filter(access=access, status=BankTask.Status.TAN):
        if task.expires_at is None or task.expires_at <= now:
            message = gettext("Die Freigabe kam nicht rechtzeitig.")
            accepted = _accepted_orders(task)
            _finish(task, BankTask.Status.EXPIRED, message)
            _settle(task, accepted, BankError("expired", message))


def _accepted_orders(task: BankTask) -> list[dict]:
    """Aufträge, die die Bank in einem angehaltenen Vorgang schon angenommen hat."""
    if task.kind != BankTask.Kind.ORDER:
        return []
    return list(((task.dialog or {}).get("ctx") or {}).get("out", {}).get("orders", []))


def _settle(task: BankTask, accepted: list[dict], error: BankError) -> None:
    if task.kind == BankTask.Kind.ORDER:
        _order_handler(task)(task.organization, task, task.user, accepted, error)


def _finish(task: BankTask, status: str, message: str = "") -> None:
    task.status = status
    task.dialog = {}
    task.message = message[:300]
    task.finished_at = timezone.now()
    task.save(update_fields=["status", "dialog", "message", "finished_at"])


class _Busy:
    """Höchstens ein Vorgang je Zugang gleichzeitig (auch über mehrere Worker).

    Jede Sperre trägt ein eigenes Zeichen: Läuft ein Vorgang länger als die Sperre gilt, gibt
    er am Ende nicht die Sperre eines anderen frei (Sicherheitsprüfung 26.11.2026, B-M06).
    """

    def __init__(self, access: BankAccess):
        self.key = f"bankweg:{access.pk}"
        self.token = secrets.token_hex(16)
        self.held = False

    def __enter__(self):
        self.held = cache.add(self.key, self.token, BUSY_SECONDS)
        if not self.held:
            raise BankError(
                "busy", gettext("Für diesen Bankzugang läuft gerade ein anderer Vorgang.")
            )
        return self

    def __exit__(self, *exc):
        if self.held and cache.get(self.key) == self.token:
            cache.delete(self.key)


def _check_lock(access: BankAccess, confirm_retry: bool) -> None:
    access.refresh_from_db(fields=["failures", "locked_until"])
    now = timezone.now()
    if access.locked_until and access.locked_until > now:
        raise BankError(
            "paused",
            gettext(
                "Nach zwei abgelehnten Anmeldungen ruht dieser Bankzugang bis {time}, damit die "
                "Bank ihn nicht sperrt. Bitte PIN im Online-Banking der Bank prüfen."
            ).format(time=timezone.localtime(access.locked_until).strftime("%d.%m.%Y %H:%M")),
        )
    if access.failures and not confirm_retry:
        raise BankError(
            "pin_retry",
            gettext(
                "Die letzte Anmeldung hat die Bank abgelehnt. Viele Banken sperren den Zugang "
                "nach drei falschen PINs. Bitte die PIN genau prüfen und den Versuch bestätigen."
            ),
        )


def _note_failure(access: BankAccess, exc: BankError) -> None:
    if exc.code != "pin":
        return
    # In der Datenbank zählen: zwei gleichzeitige Fehlversuche zählen beide (B-M06)
    with transaction.atomic():
        fresh = BankAccess.objects.select_for_update().get(pk=access.pk)
        fresh.failures += 1
        fields = ["failures"]
        if fresh.failures >= 2:
            fresh.locked_until = timezone.now() + datetime.timedelta(hours=LOCK_HOURS)
            fields.append("locked_until")
        fresh.save(update_fields=fields)
    access.failures, access.locked_until = fresh.failures, fresh.locked_until


def _note_success(access: BankAccess, state: str | None, *, released: bool = False) -> None:
    """Erfolg bei der Bank. ``released``: Einrichten oder Abruf ging erst nach einer Freigabe
    (TAN) durch; daran misst die Erinnerung, wann die Bank wieder eine verlangt."""
    access.failures = 0
    access.locked_until = None
    access.last_success = timezone.now()
    fields = ["failures", "locked_until", "last_success", "state"]
    if state:
        access.state = state
    if released:
        access.tan_at = access.last_success
        fields.append("tan_at")
    access.save(update_fields=fields)


def fetch_job(access: BankAccess, today: datetime.date | None = None) -> dict:
    today = today or timezone.localdate()
    accounts = []
    for account in linked_accounts(access):
        iban = account.iban.replace(" ", "").upper()
        if not iban:
            continue
        if account.bank_fetched_until:
            start = account.bank_fetched_until - datetime.timedelta(days=OVERLAP_DAYS)
        else:
            start = today - datetime.timedelta(days=FIRST_DAYS)
        accounts.append(
            {"iban": iban, "from": min(start, today).isoformat(), "to": today.isoformat()}
        )
    if not accounts:
        raise BankError(
            "unsupported",
            gettext(
                "Zu diesem Bankzugang gehört noch kein Konto. Bitte beim Konto die IBAN "
                "eintragen und den Zugang neu einrichten."
            ),
        )
    return {"kind": "fetch", "accounts": accounts}


def begin(
    org, access: BankAccess, user, pin: str, kind: str, *, options=None, confirm_retry=False
) -> dict:
    """Vorgang starten. Liefert das Ergebnis für die API (siehe ``_answer``)."""
    if not enabled(org):
        raise BankError("unsupported", gettext("Die Bankanbindung ist nicht eingeschaltet."))
    if kind != BankTask.Kind.SETUP and not access.ready:
        raise BankError("unsupported", gettext("Bitte den Bankzugang zuerst fertig einrichten."))
    _check_lock(access, confirm_retry)
    with _Busy(access):
        expire_tasks(access)
        subject = ""
        if kind == BankTask.Kind.SETUP:
            job = {"kind": "setup", **(options or {})}
        elif kind == BankTask.Kind.ORDER:
            subject = options["subject"]
            _no_waiting_order(org, subject)
            job = {"kind": "order", "iban": options["iban"], "orders": options["orders"]}
        else:
            job = fetch_job(access)
        task = BankTask(organization=org, access=access, kind=kind, user=user, subject=subject)
        way = bankweg.get(access.way)
        try:
            step = way.start(access, pin, job)
        except BankError as exc:
            _note_failure(access, exc)
            task.status = BankTask.Status.FAILED
            task.message = exc.message[:300]
            task.finished_at = timezone.now()
            task.save()
            _order_failed(org, task, user, exc)
            raise
        return _after_step(org, access, task, user, step)


def order_access(org, account):
    """Bankzugang des Kontos, über den Aufträge gehen können; sonst None."""
    access = account.bank_access if account is not None else None
    if access is None or not access.ready or not enabled(org):
        return None
    return access


def order_obstacle(access, created_by_id: int | None, user) -> str:
    """Gemeinsame Hürden vor jedem Zahlungsauftrag (Lastschrift, Überweisung): ein
    eingerichteter Bankzugang und das Vier-Augen-Prinzip. Leer, wenn nichts im Weg steht."""
    if access is None:
        return gettext(
            "Das Konto ist mit keinem eingerichteten Bankzugang verbunden "
            "(Finanzen › Kontoauszüge › Bankzugang)."
        )
    if access.four_eyes and user is not None and created_by_id == user.pk:
        return gettext(
            "Vier-Augen-Prinzip: Den Lauf reicht eine andere Person ein als die, die ihn "
            "angelegt hat."
        )
    return ""


def begin_order(
    org,
    access: BankAccess,
    user,
    pin: str,
    *,
    subject: str,
    iban: str,
    orders: list[dict],
    confirm_retry=False,
) -> dict:
    """Zahlungsaufträge einreichen (FT2). ``orders``: je Auftrag ``block`` (Kennung),
    ``type`` („debit“), ``format`` (z. B. „pain.008.001.08“), ``xml``, ``count`` und
    ``sum``. Das Ergebnis meldet die mit ``register_order`` angemeldete Funktion."""
    return begin(
        org,
        access,
        user,
        pin,
        BankTask.Kind.ORDER,
        options={"subject": subject, "iban": iban, "orders": orders},
        confirm_retry=confirm_retry,
    )


def _no_waiting_order(org, subject: str) -> None:
    """Für denselben Gegenstand wartet schon eine Freigabe (auch über einen anderen Zugang)."""
    waiting = BankTask.objects.filter(
        organization=org,
        kind=BankTask.Kind.ORDER,
        subject=subject,
        status=BankTask.Status.TAN,
        expires_at__gt=timezone.now(),
    )
    if waiting.exists():
        raise BankError(
            "busy",
            gettext(
                "Für diesen Auftrag wartet schon eine Freigabe bei der Bank. Bitte erst "
                "freigeben oder abbrechen."
            ),
        )


def _order_failed(org, task: BankTask, user, exc: BankError) -> None:
    """Scheitert ein Vorgang, nachdem die Bank schon Aufträge angenommen hat, gilt das
    Angenommene trotzdem."""
    if task.kind != BankTask.Kind.ORDER:
        return
    partial = getattr(exc, "partial", None) or {}
    _order_handler(task)(org, task, user, partial.get("orders", []), exc)


def proceed(org, task: BankTask, user, pin: str, tan: str, *, confirm_vop=False) -> dict:
    """Vorgang nach der Freigabe fortsetzen. Wartet er auf die Bestätigung der
    Empfängerüberprüfung, geht es nur mit ``confirm_vop`` weiter (sonst: abbrechen)."""
    access = task.access
    if not enabled(org):
        raise BankError("unsupported", gettext("Die Bankanbindung ist nicht eingeschaltet."))
    with _Busy(access):
        expire_tasks(access)
        task.refresh_from_db()
        if task.status != BankTask.Status.TAN:
            raise BankError(
                "expired",
                gettext("Der Vorgang ist abgelaufen oder beendet. Bitte neu beginnen."),
            )
        # Ruht der Zugang inzwischen (Fehlversuche in einem anderen Vorgang), geht auch die
        # Fortsetzung nicht mehr an die Bank (Sicherheitsprüfung 04.12.2026, BE-L1)
        _check_lock(access, confirm_retry=True)
        way = bankweg.get(access.way)
        if way.needs_confirmation(task.dialog or {}) and not confirm_vop:
            raise BankError(
                "vop",
                gettext(
                    "Bitte das Ergebnis der Empfängerüberprüfung bestätigen oder den Vorgang "
                    "abbrechen."
                ),
            )
        try:
            step = way.resume(access, pin, task.dialog, tan)
        except BankError as exc:
            _note_failure(access, exc)
            _finish(task, BankTask.Status.FAILED, exc.message)
            _order_failed(org, task, user, exc)
            raise
        return _after_step(org, access, task, user, step)


def cancel(task: BankTask) -> None:
    # Wie beim Fortsetzen unter der Sperre des Zugangs und mit frischem Stand: Sonst liefe das
    # Abbrechen gegen ein gleichzeitiges Fortsetzen (Sicherheitsprüfung 13.12.2026, L-3)
    with _Busy(task.access):
        task.refresh_from_db()
        if task.status == BankTask.Status.TAN:
            accepted = _accepted_orders(task)
            _finish(task, BankTask.Status.FAILED, gettext("Abgebrochen."))
            _settle(task, accepted, BankError("cancelled", gettext("Abgebrochen.")))


def _after_step(org, access: BankAccess, task: BankTask, user, step) -> dict:
    if not step.done:
        task.status = BankTask.Status.TAN
        task.dialog = step.dialog
        task.decoupled = step.decoupled
        task.expires_at = task.expires_at or (
            timezone.now() + datetime.timedelta(minutes=DIALOG_MINUTES)
        )
        task.save()
        return {
            "status": "tan",
            "task": task.pk,
            "challenge": step.challenge,
            "decoupled": step.decoupled,
            "image": step.image,
            "vop": step.vop,
            "expires_at": task.expires_at.isoformat(),
        }
    result = step.result
    if result.get("need"):
        # Der Nutzer wählt TAN-Verfahren oder Gerät; es ist noch nichts gespeichert außer
        # dem Sitzungsstand
        if step.state:
            access.state = step.state
            access.save(update_fields=["state"])
        if task.pk:
            _finish(task, BankTask.Status.DONE)
        return {
            "status": "choose",
            "need": result["need"],
            "mechanisms": result.get("mechanisms", []),
            "media": result.get("media", []),
            "mechanism": result.get("mechanism", ""),
        }
    released = task.status == BankTask.Status.TAN and task.kind != BankTask.Kind.ORDER
    _note_success(access, step.state, released=released)
    if task.kind == BankTask.Kind.SETUP:
        answer = _setup_done(org, access, user, result)
    elif task.kind == BankTask.Kind.ORDER:
        task.save()  # Der Vorgang braucht eine Nummer, bevor das Ergebnis auf ihn verweist
        orders = result.get("orders", [])
        answer = {
            "status": "done",
            "kind": "order",
            "orders": orders,
            **_order_handler(task)(org, task, user, orders, None),
            "_message": f"{len(orders)} Aufträge eingereicht",
        }
    else:
        try:
            answer = _fetch_done(org, access, user, result)
        except (ValidationError, camt.CamtError) as exc:
            text = "; ".join(exc.messages) if isinstance(exc, ValidationError) else str(exc)
            task.status = BankTask.Status.FAILED
            task.dialog = {}
            task.message = text[:300]
            task.finished_at = timezone.now()
            task.save()
            raise BankError("import", text) from exc
    task.status = BankTask.Status.DONE
    task.dialog = {}
    task.message = answer.pop("_message", "")[:300]
    task.finished_at = timezone.now()
    task.save()
    return answer


def _setup_done(org, access: BankAccess, user, result: dict) -> dict:
    ibans = [a["iban"].replace(" ", "").upper() for a in result.get("accounts", []) if a["iban"]]
    access.ibans = ibans
    access.tan_mechanism = result.get("mechanism", "")[:10]
    access.tan_mechanism_name = result.get("mechanism_name", "")[:100]
    access.tan_medium = result.get("medium", "")[:100]
    access.ready = True
    access.save(
        update_fields=["ibans", "tan_mechanism", "tan_mechanism_name", "tan_medium", "ready"]
    )
    linked = []
    for account in Account.objects.filter(organization=org, is_active=True):
        iban = account.iban.replace(" ", "").upper()
        if iban and iban in ibans:
            if account.bank_access_id != access.pk:
                account.bank_access = access
                account.save(update_fields=["bank_access"])
            linked.append(iban)
        elif account.bank_access_id == access.pk:
            account.bank_access = None
            account.save(update_fields=["bank_access"])
    record(
        org,
        user,
        "update",
        access,
        {"Bankzugang eingerichtet": [None, f"{len(linked)} Konten verbunden"]},
    )
    return {
        "status": "done",
        "kind": "setup",
        "linked": linked,
        "unlinked": [iban for iban in ibans if iban not in linked],
        "_message": f"{len(linked)} Konten verbunden",
    }


def _decimal(raw) -> Decimal | None:
    try:
        return Decimal(str(raw)).quantize(Decimal("0.01")) if raw not in (None, "") else None
    except (InvalidOperation, ValueError):
        return None


def _merge(parts: list, iban: str, start: datetime.date, end: datetime.date) -> camt.Statement:
    """Alle Antworten der Bank zu einem Konto als ein Auszug über den Abrufzeitraum."""
    merged = camt.Statement(iban=iban)
    for part in parts:
        merged.lines += part.lines
    days = [line.date for line in merged.lines]
    merged.date_from = min([start, *days])
    merged.date_to = max([end, *days])
    dated = [p for p in parts if p.opening is not None and p.date_from is not None]
    if dated:
        merged.opening = min(dated, key=lambda p: p.date_from).opening
    merged.number_occurrences()
    return merged


def _fetch_done(org, access: BankAccess, user, result: dict) -> dict:
    today = timezone.localdate()
    accounts = {a.iban.replace(" ", "").upper(): a for a in linked_accounts(access)}
    job = {a["iban"]: a for a in fetch_job(access, today)["accounts"]}
    raw_files: list[tuple[str, bytes]] = []
    parsed = []
    for entry in result.get("statements", []):
        iban = entry["iban"]
        account = accounts.get(iban)
        if account is None:
            continue
        parts = []
        for number, blob in enumerate(entry.get("camt") or [], start=1):
            data = base64.b64decode(blob)
            raw_files.append((f"{iban}-{number}.xml", data))
            for st in camt.parse_fetched(data):
                if st.iban and st.iban != iban:
                    raise camt.CamtError(
                        gettext(
                            "Die Bank hat Umsätze eines anderen Kontos geliefert ({iban})."
                        ).format(iban=st.iban)
                    )
                parts.append(st)
        if entry.get("mt940"):
            data = base64.b64decode(entry["mt940"])
            raw_files.append((f"{iban}.mt940", data))
            parts.append(mt940.parse(data, iban))
        spec = job.get(iban) or {"from": today.isoformat(), "to": today.isoformat()}
        merged = _merge(
            parts,
            iban,
            datetime.date.fromisoformat(spec["from"]),
            datetime.date.fromisoformat(spec["to"]),
        )
        # Der Saldo der Bank gilt für heute; nur dann taugt er als Endsaldo des Abrufs
        balance = _decimal(entry.get("balance"))
        if balance is not None and merged.date_to == today:
            merged.closing = balance
        parsed.append((merged, account))
    if not parsed:
        return {"status": "done", "kind": "fetch", "lines": 0, "duplicates": 0, "statements": []}
    archive = io.BytesIO()
    with zipfile.ZipFile(archive, "w", zipfile.ZIP_DEFLATED) as zf:
        for name, data in raw_files:
            zf.writestr(name, data)
    stamp = timezone.localtime().strftime("%Y%m%d-%H%M%S")
    label = gettext("Abruf vom {date}").format(date=timezone.localtime().strftime("%d.%m.%Y %H:%M"))
    outcome = bank_import.import_file(
        org,
        archive.getvalue(),
        f"{label} ({stamp}).zip" if raw_files else label,
        user,
        parsed=parsed,
        channel=access.way,
    )
    for _statement, account in parsed:
        account.bank_fetched_until = today
        account.save(update_fields=["bank_fetched_until"])
    for st in outcome["statements"]:
        record(
            org,
            user,
            "create",
            st,
            {"Kontoauszug": [None, f"Abruf bei der Bank: {st.line_count} Umsätze eingelesen"]},
        )
    return {
        "status": "done",
        "kind": "fetch",
        "lines": outcome["lines"],
        "duplicates": outcome["duplicates"],
        "statements": [st.pk for st in outcome["statements"]],
        "_message": f"{outcome['lines']} Umsätze eingelesen, {outcome['duplicates']} schon bekannt",
    }
