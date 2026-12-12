from django.db import models
from encrypted_model_fields.fields import EncryptedCharField


class Patient(models.Model):
    full_name = models.CharField(max_length=200)
    diagnosis = models.TextField()
    ssn = EncryptedCharField(max_length=11)
    notes = models.TextField(blank=True)  # should encrypt this later
    created_at = models.DateTimeField(auto_now_add=True)
