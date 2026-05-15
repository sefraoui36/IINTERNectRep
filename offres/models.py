from django.db import models
from users.models import User

class Offre(models.Model):
    TYPE_CHOICES = (
        ('stage', 'Stage'),
        ('emploi', 'Emploi'),
        ('alternance', 'Alternance'),
        ('job_etudiant', 'Job Étudiant'),
    )
    
    titre = models.CharField(max_length=200)
    description = models.TextField()
    type = models.CharField(max_length=20, choices=TYPE_CHOICES, default='job_etudiant')
    
    # ✅ CORRECTION : Permettre entreprise ET université
    createur = models.ForeignKey(
        User, 
        on_delete=models.CASCADE, 
        related_name='offres',
        limit_choices_to={'user_type__in': ['entreprise', 'universite']}  # ← AJOUTÉ universite
    )
    
    lieu = models.CharField(max_length=200)
    salaire = models.CharField(max_length=100, blank=True)
    type_emploi = models.CharField(max_length=50, blank=True)  # Temps partiel, Soir, Flexible
    date_publication = models.DateTimeField(auto_now_add=True)
    date_limite = models.DateTimeField()
    actif = models.BooleanField(default=True)
    niveau_min = models.CharField(max_length=50, default='Bac')
    ville = models.CharField(max_length=100, blank=True, null=True)
    
    # Ajoute ce champ pour les vues (statistiques)
    vues = models.IntegerField(default=0)
    
    def __str__(self):
        return self.titre