from django.db import models
from users.models import User
from evenements.models import Evenement

class Inscription(models.Model):
    STATUS_CHOICES = (
        ('pending', 'En attente'),
        ('confirmed', 'Confirmée'),
        ('cancelled', 'Annulée'),
    )
    
    etudiant = models.ForeignKey(User, on_delete=models.CASCADE, limit_choices_to={'user_type': 'etudiant'})
    event = models.ForeignKey(Evenement, on_delete=models.CASCADE, related_name='inscriptions_list')
    date_inscription = models.DateTimeField(auto_now_add=True)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='pending')
    present = models.BooleanField(default=False)
    
    class Meta:
        unique_together = ('etudiant', 'event')
    
    def __str__(self):
        return f"{self.etudiant.username} - {self.event.titre}"