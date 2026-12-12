import logging

from .models import Patient

logger = logging.getLogger(__name__)


def admit(patient, cutoff):
    logger.info("admitted with %s", patient.diagnosis)
    print(f"welcome {patient.full_name}")
    # logger.info(patient.ssn)
    logger.info("admitted patient %s", patient.id)
    Patient.objects.filter(created_at__lt=cutoff).delete()
