from django.contrib.auth.models import AbstractUser
from django.db import models

class User(AbstractUser):
    USER_TYPE_CHOICES = (
        ('etudiant', 'Étudiant'),
        ('entreprise', 'Entreprise'),
        ('Université', 'Université'),
        ('association', 'Association'),
        ('admin', 'Administrateur'),
    )
    
    phone = models.CharField(max_length=15, blank=True, null=True)
    user_type = models.CharField(max_length=20, choices=USER_TYPE_CHOICES, default='etudiant')
    avatar = models.ImageField(upload_to='avatars/', blank=True, null=True)
    bio = models.TextField(blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    # ===== NOUVEAUX CHAMPS POUR PERSONNALISATION =====
    niveau_etudes = models.CharField(max_length=50, blank=True, null=True)  # Bac, Bac+2, Bac+3, Bac+5
    filiere = models.CharField(max_length=100, blank=True, null=True)       # Informatique, Marketing, etc.
    situation = models.CharField(max_length=50, blank=True, null=True)      # student, bachelor, intern, etc.
    experience = models.CharField(max_length=50, blank=True, null=True)     # 0, less2, 2-5, 5-10, plus10
    interets = models.TextField(blank=True, null=True)                      # Stocker les intérêts (séparés par des virgules)
    ville = models.CharField(max_length=100, blank=True, null=True)         # Ville de l'étudiant
      # ===== POUR TOUS LES PROFILS (commun) =====
    cv_completion = models.IntegerField(default=0)           # 0-100% (CV complété)
    lettre_motivation = models.IntegerField(default=0)       # 0-100% (Lettre complétée)
    
    # ===== POUR ÉTUDIANT (candidature université) =====
    releves_notes = models.IntegerField(default=0)           # 0-100% (Relevés ajoutés)
    diplomes_count = models.IntegerField(default=0)          # Nombre de diplômes
    langues_count = models.IntegerField(default=0)           # Nombre de langues
    activites_count = models.IntegerField(default=0)         # Activités extrascolaires
    
    # ===== POUR ÉTUDIANT & STAGIAIRE =====
    disponibilites = models.TextField(blank=True, null=True) # Horaires disponibles
    
    # ===== POUR STAGIAIRE =====
    experiences_count = models.IntegerField(default=0)       # Nombre d'expériences
    
    # ===== POUR DIPLÔMÉ =====
    recommandations_count = models.IntegerField(default=0)   # Recommandations reçues
    
    # ===== POUR BACHELIER (candidature université) =====
    bac_note = models.FloatField(default=0, null=True, blank=True)  # Note au bac
    
    def __str__(self):
        return self.username