"""Gemeinsame Testvoraussetzungen, vorher in test_fachfragen_3110b.py."""


def _totp(user):
    from allauth.mfa.models import Authenticator

    return Authenticator.objects.create(user=user, type=Authenticator.Type.TOTP, data={})
