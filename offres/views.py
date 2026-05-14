from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from .models import Offre
from .serializers import OffreSerializer

class OffreListView(APIView):
    permission_classes = [IsAuthenticated]
    
    def get(self, request):
        user = request.user
        offres = Offre.objects.filter(actif=True)
        
        # Filtrer selon le niveau d'études de l'étudiant
        if user.user_type == 'etudiant' and user.niveau_etudes:
            niv_map = {'Bac': 1, 'Bac+2': 2, 'Bac+3': 3, 'Bac+5': 5, 'Bac+8': 8}
            user_niveau = niv_map.get(user.niveau_etudes, 0)
            offres = offres.filter(niveau_min__lte=user_niveau)
        
        # Filtrer selon la ville si disponible
        if user.user_type == 'etudiant' and user.ville:
            offres = offres.filter(ville__icontains=user.ville)
        
        serializer = OffreSerializer(offres, many=True)
        return Response(serializer.data)

class OffreRecommendedView(APIView):
    permission_classes = [IsAuthenticated]
    
    def get(self, request):
        user = request.user
        offres = Offre.objects.filter(actif=True)
        
        # Filtrer pour les recommandations
        if user.user_type == 'etudiant' and user.niveau_etudes:
            niv_map = {'Bac': 1, 'Bac+2': 2, 'Bac+3': 3, 'Bac+5': 5, 'Bac+8': 8}
            user_niveau = niv_map.get(user.niveau_etudes, 0)
            offres = offres.filter(niveau_min__lte=user_niveau)
        
        offres = offres[:3]
        serializer = OffreSerializer(offres, many=True)
        return Response(serializer.data)

class OffreStatsView(APIView):
    permission_classes = [IsAuthenticated]
    
    def get(self, request):
        return Response({
            'postules': 12,
            'note': 4.8,
            'tauxReponse': 92,
        })