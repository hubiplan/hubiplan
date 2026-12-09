from celery import shared_task


@shared_task
def purge_concept_versions() -> int:
    """Freigegebene Fassungen des Datenschutzkonzepts nach drei Jahren löschen (täglich)."""
    from .fassungen import purge_old

    return purge_old()
