import datetime

from celery import shared_task
from django.db import transaction
from django.utils import timezone

from core.tenancy import rls_bypass

from . import anschluesse
from .models import MaterialItem, MaterialPhoto, MaterialRevision
from .services import delete_photo_files


@shared_task
def purge_deleted():
    cutoff = timezone.now() - datetime.timedelta(days=30)
    with transaction.atomic(), rls_bypass():
        items = MaterialItem.objects.filter(deleted_at__lt=cutoff)
        # Noch Ausgeliehenes bleibt liegen, bis es zurück ist
        items = anschluesse.without_lent(items)
        photos = MaterialPhoto.objects.filter(item__in=items) | MaterialPhoto.objects.filter(
            deleted_at__lt=cutoff
        )
        delete_photo_files(list(photos))
        photos.delete()
        items.delete()
        MaterialRevision.objects.filter(created_at__lt=cutoff).delete()
