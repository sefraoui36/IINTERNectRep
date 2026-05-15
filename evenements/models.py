from django.db import models
from users.models import User

class Evenement(models.Model):
    TYPE_CHOICES = (
        ('forum', 'Forum / Salon'),
        ('atelier', 'Atelier / Workshop'),
        ('networking', 'Networking / Afterwork'),
    )
    
    titre = models.CharField(max_length=200)
    description = models.TextField()
    date = models.DateTimeField()
    lieu = models.CharField(max_length=200)
    max_participants = models.IntegerField(default=100)
    participants = models.IntegerField(default=0)
    type = models.CharField(max_length=20, choices=TYPE_CHOICES, default='atelier')
    featured = models.BooleanField(default=False)
    niveau_min = models.CharField(max_length=50, default='Bac', blank=True, null=True)
    ville = models.CharField(max_length=100, blank=True, null=True)
    categorie = models.CharField(max_length=50, blank=True, null=True)
    
    # ✅ AJOUTE CE CHAMP
    createur = models.ForeignKey(
        User, 
        on_delete=models.CASCADE, 
        related_name='evenements',
        limit_choices_to={'user_type__in': ['universite', 'entreprise']}
    )
    
    # ✅ AJOUTE CE CHAMP POUR LE STATUT
    actif = models.BooleanField(default=True)
    
    def __str__(self):
        return self.titre