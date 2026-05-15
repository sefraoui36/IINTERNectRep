from django.db import models
from users.models import User

class Candidature(models.Model):
    STATUS_CHOICES = (
        ('pending', 'En attente'),
        ('review', 'En revue'),
        ('accepted', 'Acceptée'),
        ('rejected', 'Refusée'),
    )
    
    etudiant = models.ForeignKey(
        User, 
        on_delete=models.CASCADE, 
        limit_choices_to={'user_type': 'etudiant'},
        related_name='candidatures'
    )
    
    # ✅ UTILISE UNE CHAÎNE POUR ÉVITER L'IMPORT CIRCULAIRE
    offre = models.ForeignKey('offres.Offre', on_delete=models.CASCADE, related_name='candidatures')
    
    date_candidature = models.DateTimeField(auto_now_add=True)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='pending')
    message = models.TextField(blank=True)
    
    # ✅ AJOUTE LA DATE DE MISE À JOUR (optionnel)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        unique_together = ('etudiant', 'offre')
        ordering = ['-date_candidature']
    
    def __str__(self):
        return f"{self.etudiant.username} - {self.offre.titre}"