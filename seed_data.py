# backend/seed_data.py
import os
import django
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'backend.settings')
django.setup()

from django.contrib.auth import get_user_model
from offres.models import Offre
from evenements.models import Evenement
from formations.models import Formation
from candidatures.models import Candidature
from datetime import datetime, timedelta

User = get_user_model()

def create_offres():
    offres = [
        {
            'titre': 'Vendeur Polyvalent',
            'description': 'Recherche vendeur pour boutique en centre commercial. Horaires flexibles.',
            'entreprise_id': 2,  # ID d'une entreprise existante
            'lieu': 'Casablanca',
            'salaire': '2500 DH/mois',
            'type_emploi': 'Temps partiel',
            'date_limite': datetime.now() + timedelta(days=30),
        },
        {
            'titre': 'Agent de Support',
            'description': 'Support client par téléphone et email. Formation assurée.',
            'entreprise_id': 2,
            'lieu': 'Rabat',
            'salaire': '4000 DH/mois',
            'type_emploi': 'Soir',
            'date_limite': datetime.now() + timedelta(days=15),
        },
        {
            'titre': 'Traducteur Freelance',
            'description': 'Traduction de documents anglais-français. Travail à distance.',
            'entreprise_id': 2,
            'lieu': 'Télétravail',
            'salaire': '200 DH/article',
            'type_emploi': 'Flexible',
            'date_limite': datetime.now() + timedelta(days=45),
        },
        {
            'titre': 'Hôte d\'accueil',
            'description': 'Accueil des visiteurs lors d\'événements professionnels.',
            'entreprise_id': 2,
            'lieu': 'Casablanca',
            'salaire': '1800 DH/jour',
            'type_emploi': 'Événementiel',
            'date_limite': datetime.now() + timedelta(days=10),
        },
        {
            'titre': 'Tuteur Mathématiques',
            'description': 'Cours particuliers en mathématiques niveau lycée.',
            'entreprise_id': 2,
            'lieu': 'Rabat',
            'salaire': '150 DH/heure',
            'type_emploi': 'Flexible',
            'date_limite': datetime.now() + timedelta(days=20),
        },
    ]
    
    for offre_data in offres:
        offre, created = Offre.objects.get_or_create(
            titre=offre_data['titre'],
            defaults=offre_data
        )
        if created:
            print(f"✅ Offre créée: {offre.titre}")
        else:
            print(f"⚠️ Offre existe déjà: {offre.titre}")

def create_evenements():
    evenements = [
        {
            'titre': 'Forum National des Ingénieurs',
            'description': 'Le plus grand rassemblement d\'ingénieurs au Maroc.',
            'date': datetime(2024, 10, 15, 9, 0),
            'lieu': 'Palais des Congrès, Casablanca',
            'max_participants': 300,
            'type': 'forum',
        },
        {
            'titre': 'Atelier : Optimiser son profil LinkedIn',
            'description': 'Apprenez à valoriser votre profil professionnel.',
            'date': datetime(2024, 10, 18, 14, 0),
            'lieu': 'En ligne via Zoom',
            'max_participants': 200,
            'type': 'atelier',
        },
        {
            'titre': 'Afterwork : Meet the Recruiters',
            'description': 'Rencontrez les recruteurs dans une ambiance conviviale.',
            'date': datetime(2024, 10, 22, 18, 0),
            'lieu': 'Technopark, Rabat',
            'max_participants': 100,
            'type': 'networking',
        },
        {
            'titre': 'Maroc Tech Challenge 2024',
            'description': 'Compétition de startups innovantes.',
            'date': datetime(2024, 11, 5, 9, 0),
            'lieu': 'ENSIAS, Rabat',
            'max_participants': 50,
            'type': 'forum',
        },
        {
            'titre': 'Webinaire : Carrières dans la Data',
            'description': 'Découvrez les métiers de la data.',
            'date': datetime(2024, 10, 25, 11, 0),
            'lieu': 'En ligne',
            'max_participants': 500,
            'type': 'atelier',
        },
        {
            'titre': 'Job Fair : Startups Marocaines',
            'description': 'Rencontrez les startups qui recrutent.',
            'date': datetime(2024, 11, 10, 10, 0),
            'lieu': 'Casablanca Finance City',
            'max_participants': 250,
            'type': 'forum',
        },
    ]
    
    for event_data in evenements:
        event, created = Evenement.objects.get_or_create(
            titre=event_data['titre'],
            defaults=event_data
        )
        if created:
            print(f"✅ Événement créé: {event.titre}")
        else:
            print(f"⚠️ Événement existe déjà: {event.titre}")

def create_formations():
    formations = [
        {
            'titre': 'Certification React.js',
            'description': 'Devenez expert React.js avec certification officielle.',
            'duree': '3 mois',
            'prix': '2500 DH',
            'niveau': 'Intermédiaire',
        },
        {
            'titre': 'Formation Python pour Data Science',
            'description': 'Apprenez Python et ses bibliothèques de data science.',
            'duree': '4 mois',
            'prix': '3000 DH',
            'niveau': 'Débutant',
        },
        {
            'titre': 'Masterclass UI/UX Design',
            'description': 'Créez des interfaces utilisateur exceptionnelles.',
            'duree': '2 mois',
            'prix': '2000 DH',
            'niveau': 'Débutant',
        },
    ]
    
    for formation_data in formations:
        formation, created = Formation.objects.get_or_create(
            titre=formation_data['titre'],
            defaults=formation_data
        )
        if created:
            print(f"✅ Formation créée: {formation.titre}")
        else:
            print(f"⚠️ Formation existe déjà: {formation.titre}")

if __name__ == '__main__':
    print("🚀 Début du seeding...")
    create_offres()
    create_evenements()
    create_formations()
    print("🎉 Seeding terminé !")