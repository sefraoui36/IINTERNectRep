from django.db import models
from users.models import User
from offres.models import Offre

class Candidature(models.Model):
    STATUS_CHOICES = (
        ('pending', 'En attente'),
        ('review', 'En revue'),
        ('accepted', 'Acceptée'),
        ('rejected', 'Refusée'),
    )
    
    etudiant = models.ForeignKey(User, on_delete=models.CASCADE, limit_choices_to={'user_type': 'etudiant'})
    offre = models.ForeignKey(Offre, on_delete=models.CASCADE)
    date_candidature = models.DateTimeField(auto_now_add=True)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='pending')
    message = models.TextField(blank=True)
    
    class Meta:
        unique_together = ('etudiant', 'offre')
    
    def __str__(self):
        return f"{self.etudiant.username} - {self.offre.titre}"