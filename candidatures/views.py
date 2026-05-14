from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from .models import Candidature
from offres.models import Offre
from .serializers import CandidatureSerializer

class MesCandidaturesView(APIView):
    permission_classes = [IsAuthenticated]
    
    def get(self, request):
        candidatures = Candidature.objects.filter(etudiant=request.user)
        serializer = CandidatureSerializer(candidatures, many=True)
        return Response(serializer.data)

class PostulerView(APIView):
    permission_classes = [IsAuthenticated]
    
    def post(self, request, offre_id):
        offre = Offre.objects.get(id=offre_id)
        candidature = Candidature.objects.create(
            etudiant=request.user,
            offre=offre,
            status='pending'
        )
        return Response({'message': 'Candidature envoyée'})

class CandidatureDetailView(APIView):
    permission_classes = [IsAuthenticated]
    
    def delete(self, request, pk):
        candidature = Candidature.objects.get(id=pk, etudiant=request.user)
        candidature.delete()
        return Response({'message': 'Candidature annulée'})