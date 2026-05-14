from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from .models import Evenement
from .serializers import EvenementSerializer

class EvenementListView(APIView):
    permission_classes = [IsAuthenticated]
    
    def get(self, request):
        user = request.user
        evenements = Evenement.objects.all()
        
        # Filtrer selon le niveau d'études
        if user.user_type == 'etudiant' and user.niveau_etudes:
            niv_map = {'Bac': 1, 'Bac+2': 2, 'Bac+3': 3, 'Bac+5': 5, 'Bac+8': 8}
            user_niveau = niv_map.get(user.niveau_etudes, 0)
            evenements = evenements.filter(niveau_min__lte=user_niveau)
        
        # Filtrer selon la ville
        if user.user_type == 'etudiant' and user.ville:
            evenements = evenements.filter(ville__icontains=user.ville)
        
        serializer = EvenementSerializer(evenements, many=True)
        return Response(serializer.data)

class EvenementUpcomingView(APIView):
    permission_classes = [IsAuthenticated]
    
    def get(self, request):
        user = request.user
        evenements = Evenement.objects.all()
        
        # Filtrer selon le niveau d'études
        if user.user_type == 'etudiant' and user.niveau_etudes:
            niv_map = {'Bac': 1, 'Bac+2': 2, 'Bac+3': 3, 'Bac+5': 5, 'Bac+8': 8}
            user_niveau = niv_map.get(user.niveau_etudes, 0)
            evenements = evenements.filter(niveau_min__lte=user_niveau)
        
        evenements = evenements[:2]
        serializer = EvenementSerializer(evenements, many=True)
        return Response(serializer.data)

class EvenementStatsView(APIView):
    permission_classes = [IsAuthenticated]
    
    def get(self, request):
        return Response({
            'total': Evenement.objects.count(),
            'participants': 2400,
            'note': 4.8,
            'satisfaction': 92,
        })

class InscrireEvenementView(APIView):
    permission_classes = [IsAuthenticated]
    
    def post(self, request, pk):
        try:
            evenement = Evenement.objects.get(pk=pk)
            evenement.participants += 1
            evenement.save()
            return Response({'message': 'Inscription confirmée'})
        except Evenement.DoesNotExist:
            return Response({'error': 'Événement non trouvé'}, status=404)