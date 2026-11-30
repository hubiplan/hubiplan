"""„Mein Konto“: Name, Passwort und Anmelde-E-Mail selbst ändern.

Gilt für alle angemeldeten Benutzer – Vorstände, Abteilungsrollen und Mitglieder.
Eine neue E-Mail-Adresse wird erst wirksam, wenn der Link an sie bestätigt ist.
"""

from __future__ import annotations

import datetime
import hashlib
import secrets

from allauth.account.models import EmailAddress
from django.conf import settings
from django.contrib.auth import password_validation
from django.core.exceptions import ValidationError as DjangoValidationError
from django.db import transaction
from django.db.models import Q
from django.utils import timezone
from django.utils.crypto import constant_time_compare
from django.utils.translation import gettext
from rest_framework import serializers, status
from rest_framework.exceptions import NotAuthenticated, PermissionDenied
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework.views import APIView

from core.i18n import language_of, user_language
from core.ratelimit import TooMany, too_many
from organizations.platform_public import instance_name
from outbox import mail

from .deletion import blockers as deletion_blockers
from .deletion import delete_account
from .models import EmailChange, User
from .security import secure_account

EMAIL_CHANGE_DAYS = 2


def _hash(token: str) -> str:
    return hashlib.sha256(token.encode()).hexdigest()


def account_data(user: User) -> dict:
    pending = (
        user.email_changes.filter(used_at__isnull=True, expires_at__gt=timezone.now())
        .order_by("-created_at")
        .first()
    )
    return {
        "email": user.email,
        "first_name": user.first_name,
        "last_name": user.last_name,
        "has_password": user.has_usable_password(),
        "pending_email": pending.new_email if pending else None,
        # Selbst löschen (Gesamtaudit 15.11., PF-02): nicht mit laufenden Ämtern
        "delete_blockers": deletion_blockers(user),
    }


def _limit(user_id: int, kind: str, limit: int = 10) -> None:
    """Je Konto und Stunde höchstens ``limit`` Versuche; sonst 429 mit Wartezeit."""
    key = f"konto:{kind}:{user_id}"
    if too_many(key, limit, 3600):
        raise TooMany(key)


class NameSerializer(serializers.Serializer):
    first_name = serializers.CharField(max_length=150, allow_blank=True, required=False)
    last_name = serializers.CharField(max_length=150, allow_blank=True, required=False)


class AccountView(APIView):
    """GET: eigene Kontodaten · PATCH: Vor- und Nachname."""

    def get(self, request):
        return Response(account_data(request.user))

    def patch(self, request):
        data = NameSerializer(data=request.data)
        data.is_valid(raise_exception=True)
        user = request.user
        for key, value in data.validated_data.items():
            setattr(user, key, value.strip())
        user.save(update_fields=list(data.validated_data))
        return Response(account_data(user))


def confirm_fresh(request, user, link_hint: str) -> None:
    """Heikle Aktion am eigenen Konto frisch bestätigen lassen.

    Mit Passwort oder Zwei-Faktor wie üblich (``step_up``). Konten nur mit Anmeldelink
    gelten bis 10 Minuten nach der Anmeldung als bestätigt; danach ``link_hint``."""
    from . import step_up

    if user.has_usable_password() or step_up.has_mfa(user):
        step_up.require(request)
    elif getattr(settings, "MFA_STEP_UP", True) and not step_up.is_fresh(
        getattr(request, "_request", request), user
    ):
        raise PermissionDenied(link_hint)


class PasswordSerializer(serializers.Serializer):
    # Passwörter unverändert prüfen und speichern, auch mit Leerzeichen am Rand (AT-F02)
    current_password = serializers.CharField(
        required=False, allow_blank=True, trim_whitespace=False
    )
    new_password = serializers.CharField(trim_whitespace=False)


class PasswordView(APIView):
    """Passwort ändern – oder erstmals festlegen (Konten mit Anmeldelink)."""

    @transaction.atomic
    def post(self, request):
        data = PasswordSerializer(data=request.data)
        data.is_valid(raise_exception=True)
        authenticated = request.user
        _limit(authenticated.pk, "passwort")
        user = User.objects.select_for_update().filter(pk=authenticated.pk, is_active=True).first()
        if user is None or not constant_time_compare(
            user.get_session_auth_hash(), authenticated.get_session_auth_hash()
        ):
            raise NotAuthenticated(
                gettext("Die Anmeldung ist nicht mehr aktuell. Bitte erneut anmelden.")
            )
        had_password = user.has_usable_password()
        if had_password and not user.check_password(data.validated_data.get("current_password")):
            raise serializers.ValidationError(
                {"current_password": gettext("Das bisherige Passwort stimmt nicht.")}
            )
        # Ein erstes Passwort hebt den Schutz über die bisherige Adresse beim E-Mail-Wechsel
        # auf; mit Zwei-Faktor zählt das Passwort allein nicht. Deshalb nur mit frischer
        # Bestätigung bzw. frischer Anmeldung (Sicherheitsprüfung 29.11.2026, H-01).
        if not had_password:
            confirm_fresh(
                request,
                user,
                gettext(
                    "Bitte melde dich mit einem neuen Anmeldelink an und lege das Passwort "
                    "dann innerhalb von 10 Minuten fest."
                ),
            )
        else:
            from . import step_up

            if step_up.has_mfa(user):
                step_up.require(request)
        new = data.validated_data["new_password"]
        try:
            password_validation.validate_password(new, user)
        except DjangoValidationError as exc:
            raise serializers.ValidationError({"new_password": list(exc.messages)}) from exc
        user.set_password(new)
        user.save(update_fields=["password"])
        # Vorher verschickte Links und QR-Codes gelten nicht mehr. Beim Wechsel eines
        # bestehenden Passworts werden auch alle App-Geräte abgemeldet (wie beim Reset);
        # beim erstmaligen Festlegen bleiben sie, denn es gab kein altes Passwort.
        secure_account(user, devices=had_password, request=request)
        with language_of(user):
            if had_password:
                subject = gettext("Ihr Passwort wurde geändert")
                intro = gettext(
                    "für Ihr Konto {email} bei {instanz} wurde soeben das Passwort geändert."
                )
            else:
                subject = gettext("Ihr Passwort wurde festgelegt")
                intro = gettext(
                    "für Ihr Konto {email} bei {instanz} wurde soeben das Passwort festgelegt."
                )
            body = (
                gettext("Guten Tag,")
                + "\n\n"
                + intro.format(email=user.email, instanz=instance_name())
                + "\n\n"
                + gettext(
                    "Waren Sie das nicht? Dann setzen Sie es bitte sofort über „Passwort "
                    "vergessen“ auf der Anmeldeseite zurück und informieren Sie den Vorstand."
                )
                + "\n"
            )
        mail.send(
            user.email,
            subject,
            body,
            kind="konto",
            fail_silently=True,
            language=user_language(user),
        )
        return Response(account_data(user))


class EmailSerializer(serializers.Serializer):
    email = serializers.EmailField()
    password = serializers.CharField(required=False, allow_blank=True, trim_whitespace=False)


class EmailChangeView(APIView):
    """POST: neue Anmelde-E-Mail anfordern (Bestätigungslink an die neue Adresse).
    DELETE: offene Änderung verwerfen."""

    @transaction.atomic
    def post(self, request):
        data = EmailSerializer(data=request.data)
        data.is_valid(raise_exception=True)
        user = request.user
        _limit(user.pk, "email", limit=5)
        from . import step_up

        # Mit Zwei-Faktor gehört zum Umlenken des Kontos ein frischer zweiter Faktor (H-01)
        if step_up.has_mfa(user):
            step_up.require(request)
        if user.has_usable_password() and not user.check_password(
            data.validated_data.get("password")
        ):
            # Häufige Verwechslung: das Passwort des Postfachs statt des Anmeldepassworts
            raise serializers.ValidationError(
                {
                    "password": gettext(
                        "Das Passwort stimmt nicht. Gemeint ist dein Passwort für {instanz}, "
                        "nicht das Passwort deines E-Mail-Postfachs."
                    ).format(instanz=instance_name())
                }
            )
        new = User.objects.normalize_email(data.validated_data["email"]).lower()
        if new == user.email:
            raise serializers.ValidationError(
                {"email": gettext("Das ist schon deine Anmelde-E-Mail.")}
            )
        if User.objects.filter(email__iexact=new).exists():
            raise serializers.ValidationError(
                {"email": gettext("Diese E-Mail-Adresse gehört schon zu einem anderen Konto.")}
            )
        # Ohne Passwort bestätigt auch die bisherige Adresse: Eine übernommene Sitzung
        # allein reicht so nicht, um das Konto umzulenken (Gesamtaudit 05.11. GA-10).
        request_email_change(user, new, confirm_old=not user.has_usable_password())
        return Response(account_data(user), status=status.HTTP_201_CREATED)

    def delete(self, request):
        request.user.email_changes.filter(used_at__isnull=True).delete()
        return Response(account_data(request.user))


def apply_email(user: User, new: str) -> None:
    """Anmelde-E-Mail setzen; alte allauth-Adressen dürfen nicht mehr anmelden."""
    user.email = new
    user.save(update_fields=["email"])
    EmailAddress.objects.filter(user=user).delete()


def request_email_change(
    user: User, new: str, org_name: str = "", *, confirm_old: bool = False
) -> None:
    """Neue Anmelde-E-Mail anfordern: Sie gilt erst, wenn der Link an die neue
    Adresse bestätigt ist; die alte Adresse erfährt davon. ``org_name``: Die Einheit hat
    die Adresse aus einer Datenänderung übernommen (Mitgliederbereich).
    ``confirm_old``: Auch die bisherige Adresse muss den Wechsel per Link bestätigen."""
    user.email_changes.filter(used_at__isnull=True).delete()
    token = secrets.token_urlsafe(32)
    old_token = secrets.token_urlsafe(32) if confirm_old else ""
    EmailChange.objects.create(
        user=user,
        new_email=new,
        token_hash=_hash(token),
        old_token_hash=_hash(old_token) if old_token else "",
        expires_at=timezone.now() + datetime.timedelta(days=EMAIL_CHANGE_DAYS),
    )
    url = f"{settings.FRONTEND_URL}/konto/email/{token}"
    old_url = f"{settings.FRONTEND_URL}/konto/email/{old_token}" if old_token else ""
    language = user_language(user)
    with language_of(user):
        if org_name:
            reason = gettext(
                "{org} hat Ihre neue E-Mail-Adresse {new} übernommen. Möchten Sie sich bei "
                "{instanz} künftig auch damit anmelden (bisher {old})?"
            ).format(org=org_name, new=new, old=user.email, instanz=instance_name())
        else:
            reason = gettext(
                "Sie möchten sich bei {instanz} künftig mit {new} anmelden (bisher {old})."
            ).format(new=new, old=user.email, instanz=instance_name())
        confirm_subject = gettext("Bitte bestätigen Sie Ihre neue E-Mail-Adresse")
        confirm_body = (
            gettext("Guten Tag,")
            + "\n\n"
            + reason
            + "\n\n"
            + gettext(
                "Bitte bestätigen Sie die Adresse mit diesem Link (gültig {days} Tage):"
            ).format(days=EMAIL_CHANGE_DAYS)
            + f"\n\n{url}\n\n"
            + gettext("Haben Sie das nicht veranlasst, ignorieren Sie diese Mail einfach.")
            + "\n"
        )
        notice_subject = gettext("Änderung Ihrer Anmelde-E-Mail angefordert")
        if old_url:
            notice_body = (
                gettext("Guten Tag,")
                + "\n\n"
                + gettext(
                    "für Ihr Konto bei {instanz} wurde die neue Anmelde-E-Mail {new} angefordert. "
                    "Sie wird erst wirksam, wenn Sie den Wechsel auch hier bestätigen "
                    "(Link gültig {days} Tage):"
                ).format(instanz=instance_name(), new=new, days=EMAIL_CHANGE_DAYS)
                + f"\n\n{old_url}\n\n"
                + gettext(
                    "Waren Sie das nicht? Dann ignorieren Sie diese Mail; die Adresse bleibt, "
                    "wie sie ist."
                )
                + "\n"
            )
        else:
            notice_body = (
                gettext("Guten Tag,")
                + "\n\n"
                + gettext(
                    "für Ihr Konto bei {instanz} wurde die neue Anmelde-E-Mail {new} angefordert. "
                    "Sie wird erst wirksam, wenn sie über den Link an die neue Adresse "
                    "bestätigt ist."
                ).format(instanz=instance_name(), new=new)
                + "\n\n"
                + gettext("Waren Sie das nicht? Dann ändern Sie bitte Ihr Passwort.")
                + "\n"
            )
    mail.send(new, confirm_subject, confirm_body, kind="konto", language=language)
    mail.send(
        user.email,
        notice_subject,
        notice_body,
        kind="konto",
        # Muss die alte Adresse bestätigen, darf die Mail nicht still verloren gehen
        fail_silently=not old_url,
        language=language,
    )


class EmailConfirmView(APIView):
    """Bestätigungslink einlösen (ohne Anmeldung erreichbar)."""

    permission_classes = [AllowAny]
    authentication_classes: list = []

    @transaction.atomic
    def post(self, request, token: str):
        digest = _hash(token)
        change = (
            EmailChange.objects.select_for_update()
            .select_related("user")
            .filter(Q(token_hash=digest) | (Q(old_token_hash=digest) & ~Q(old_token_hash="")))
            .filter(used_at__isnull=True, expires_at__gt=timezone.now())
            .first()
        )
        if change is None:
            return Response(
                {"detail": gettext("Der Link ist ungültig, abgelaufen oder schon benutzt.")},
                status=404,
            )
        if User.objects.filter(email__iexact=change.new_email).exclude(pk=change.user_id).exists():
            return Response(
                {
                    "detail": gettext(
                        "Diese E-Mail-Adresse gehört inzwischen zu einem anderen Konto."
                    )
                },
                status=409,
            )
        now = timezone.now()
        if change.token_hash == digest:
            change.new_confirmed_at = change.new_confirmed_at or now
        else:
            change.old_confirmed_at = change.old_confirmed_at or now
        if change.old_token_hash and not (change.new_confirmed_at and change.old_confirmed_at):
            # Noch eine Bestätigung offen: Adresse bleibt vorerst die alte
            change.save(update_fields=["new_confirmed_at", "old_confirmed_at"])
            waiting = "old" if change.new_confirmed_at else "new"
            return Response({"email": change.new_email, "waiting_for": waiting})
        change.used_at = now
        change.save(update_fields=["used_at", "new_confirmed_at", "old_confirmed_at"])
        old_email = change.user.email
        apply_email(change.user, change.new_email)
        # Gesamtaudit 15.11., AUTH-09: Hinweis an die alte und die neue Adresse
        from .hinweismail import EMAIL_CHANGED, notify

        notify(change.user, EMAIL_CHANGED, [old_email, change.new_email], new=change.new_email)
        # Andere Sitzungen und Zugänge abmelden, Anmeldelinks an die alte Adresse
        # gelten nicht mehr (Gesamtaudit 05.11. GA-10). App-Geräte bleiben gekoppelt.
        secure_account(change.user, devices=False)
        return Response({"email": change.new_email})


class DeleteAccountSerializer(serializers.Serializer):
    email = serializers.CharField()


class DeleteAccountView(APIView):
    """POST ``{"email": …}``: eigenes Konto endgültig löschen (Gesamtaudit 15.11., PF-02).

    Bestätigt wird mit der eigenen Anmelde-E-Mail und, wie bei anderen heiklen Aktionen,
    frisch mit Passkey, Code oder Passwort. Konten ohne Passwort und ohne Zwei-Faktor
    (Anmeldung nur per Link) gelten bis 10 Minuten nach der Anmeldung als bestätigt.
    Mit laufenden oder künftigen Ämtern geht es nicht: Die Ämter gehören dem Verein."""

    def post(self, request):
        from django.contrib.auth import logout

        user = request.user
        _limit(user.pk, "loeschen", 5)
        data = DeleteAccountSerializer(data=request.data)
        data.is_valid(raise_exception=True)
        if data.validated_data["email"].strip().lower() != user.email.lower():
            raise serializers.ValidationError(
                {"email": gettext("Bitte gib zur Bestätigung deine Anmelde-E-Mail ein.")}
            )
        names = deletion_blockers(user)
        if names:
            raise PermissionDenied(
                gettext("Du hast noch Ämter in: {names}. Bitte lass sie zuerst beenden.").format(
                    names=", ".join(names)
                )
            )
        confirm_fresh(
            request,
            user,
            gettext(
                "Bitte melde dich mit einem neuen Anmeldelink an und lösche das Konto "
                "dann innerhalb von 10 Minuten."
            ),
        )
        delete_account(user, reason="selbst gelöscht")
        logout(request._request)
        return Response(status=status.HTTP_204_NO_CONTENT)
