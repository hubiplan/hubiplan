"""Gemeinsame Testvoraussetzungen, vorher in test_music_score_folders.py."""

import pytest
from django.core.files.base import ContentFile

from core.tenancy import tenant_context
from documents.models import Document, DocumentVersion, Folder
from memberaccess.models import PortalAccess
from music.models import (
    Arrangement,
    Musician,
    Piece,
    ScoreDocument,
    ScoreFolder,
    ScoreFolderItem,
    ScorePart,
    Skill,
)
from tests.factories import make_member, make_user
from tests.vorrat.music import club, music  # noqa: F401

PDF = b"%PDF-1.4\n%Musterseite\n"


def _arrangement(club, title, composer=""):
    piece = Piece.objects.create(organization=club, title=title, composer=composer)
    return Arrangement.objects.create(
        organization=club, piece=piece, name=f"{title} (Blasorchester)"
    )


def _score(club, folder, arrangement, instrument, title):
    part = ScorePart.objects.create(
        organization=club, arrangement=arrangement, instrument=instrument, paper_format="march"
    )
    document = Document.objects.create(organization=club, folder=folder, title=title)
    version = DocumentVersion.objects.create(
        organization=club,
        document=document,
        name=f"{title}.pdf",
        size=len(PDF),
        content_type="application/pdf",
        file=ContentFile(PDF, name=f"{title}.pdf"),
    )
    link = ScoreDocument.objects.create(
        organization=club, arrangement=arrangement, part=part, document=document
    )
    return link, version


@pytest.fixture
def setup(club, music):
    user = make_user("tenorhorn@example.org")
    member = make_member(club, "Toni", "Beispiel")
    with tenant_context(club.pk):
        access = PortalAccess.objects.create(organization=club, membership=member, user=user)
        musician = Musician.objects.create(organization=club, membership=member)
        Skill.objects.create(organization=club, musician=musician, instrument="Tenorhorn")
        docs = Folder.objects.create(
            organization=club, name="Noten", visibility="members", public_key=Folder.new_key()
        )
        alte = _arrangement(club, "Alte Kameraden", "Carl Teike")
        florentiner = _arrangement(club, "Florentiner Marsch", "Julius Fučík")
        own, version = _score(club, docs, alte, "Tenorhorn", "Alte Kameraden Tenorhorn")
        _score(club, docs, alte, "Flöte", "Alte Kameraden Flöte")
        own2, _ = _score(club, docs, florentiner, "Tenorhorn", "Florentiner Tenorhorn")
        book = ScoreFolder.objects.create(organization=club, name="Marschbuch", kind="marchbook")
        ScoreFolderItem.objects.create(
            organization=club, folder=book, arrangement=florentiner, position=1, number="12"
        )
        ScoreFolderItem.objects.create(
            organization=club, folder=book, arrangement=alte, position=2, number="27"
        )
    return {
        "user": user,
        "access": access,
        "musician": musician,
        "book": book,
        "own": own,
        "own2": own2,
        "version": version,
        "alte": alte,
        "member": member,
    }
