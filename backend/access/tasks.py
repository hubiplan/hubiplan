from celery import shared_task


@shared_task
def staff_daily() -> int:
    """Beschäftigungen ein Jahr nach dem Ende auf die Historie kürzen (``access/staff.py``)."""
    from .staff import reduce_due

    return reduce_due()
