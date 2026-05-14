from rest_framework.decorators import api_view, permission_classes
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from offres.models import Offre
from evenements.models import Evenement
from candidatures.models import Candidature

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def dashboard_stats(request):
    candidatures_count = Candidature.objects.filter(etudiant=request.user).count()
    evenements_count = Evenement.objects.count()
    offres_count = Offre.objects.filter(actif=True).count()
    
    return Response({
        'candidatures': candidatures_count,
        'evenements': evenements_count,
        'offres': offres_count,
        'profilCompletion': 68,
        'certifications': 3,
    })

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def dashboard_activity(request):
    return Response([
        {'text': 'Candidature envoyée', 'time': 'Il y a 2h', 'color': '#9B59E6'},
        {'text': 'Inscription confirmée', 'time': 'Hier', 'color': '#59A8E6'},
        {'text': 'Profil mis à jour', 'time': 'Il y a 2 jours', 'color': '#34D399'},
    ])