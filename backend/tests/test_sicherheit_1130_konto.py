"""Sicherheitsprüfung 29.11.2026, L-05: Das bekannte Gerät gilt nach Passwort-Reset oder
„Konto absichern“ (``auth_version``) nicht mehr als bekannt. Erfundene Daten."""

import pytest
from django.core import signing
from django.core.cache import cache
from django.db.models import F
from django.test import Client

from accounts import known_device
from accounts.models import User
from tests.vorrat.anmeldehinweis import _hinweis_an, anmelden, hinweise, konto  # noqa: F401

pytestmark = pytest.mark.django_db(transaction=True)


def _erneut(client):
    client.cookies.pop("sessionid", None)
    cache.clear()  # die Tagespause je Programm soll hier nicht mitspielen


def test_nach_absichern_meldet_sich_der_alte_browser_wieder(konto):  # noqa: F811
    client = Client()
    assert anmelden(client).status_code == 200
    _erneut(client)
    from django.core import mail

    mail.outbox.clear()
    assert anmelden(client).status_code == 200
    assert hinweise() == []
    # Passwort zurückgesetzt oder Konto abgesichert: Fassung steigt
    User.objects.filter(pk=konto.pk).update(auth_version=F("auth_version") + 1)
    _erneut(client)
    assert anmelden(client).status_code == 200
    assert len(hinweise()) == 1
    # Danach ist das Gerät mit der neuen Fassung wieder bekannt
    mail.outbox.clear()
    _erneut(client)
    assert anmelden(client).status_code == 200
    assert hinweise() == []


def _altes_cookie(email):
    data = {"i": "erfundenes-geraet", "a": [known_device._account(email)]}
    return signing.dumps(data, salt=known_device._SALT, compress=True)


def test_cookie_von_vorher_gilt_nur_ohne_sicherheitsaenderung(konto):  # noqa: F811
    from django.core import mail

    client = Client()
    client.cookies[known_device.COOKIE] = _altes_cookie(konto.email)
    assert anmelden(client).status_code == 200
    assert hinweise() == []
    User.objects.filter(pk=konto.pk).update(auth_version=3)
    other = Client()
    other.cookies[known_device.COOKIE] = _altes_cookie(konto.email)
    mail.outbox.clear()
    cache.clear()
    assert anmelden(other).status_code == 200
    assert len(hinweise()) == 1
