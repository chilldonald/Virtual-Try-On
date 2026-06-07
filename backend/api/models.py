from django.db import models

class TryOnRequest(models.Model):
    STATUS_CHOICES = [
        ('pending', 'Pending'),
        ('done', 'Done'),
        ('error', 'Error'),
    ]

    person_image = models.ImageField(upload_to='persons/')
    clothing_image = models.ImageField(upload_to='clothing/')
    result_image = models.ImageField(upload_to='results/', null=True, blank=True)
    status = models.CharField(max_length=10, choices=STATUS_CHOICES, default='pending')
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"TryOnRequest #{self.id} — {self.status}"