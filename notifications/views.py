from rest_framework.decorators import api_view, permission_classes
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def notification_list(request):
    return Response([])

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def notification_stats(request):
    return Response({
        'total': 0,
        'unread': 0,
        'today': 0,
        'readRate': 92
    })

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def mark_as_read(request, pk):
    return Response({'message': 'Marqué comme lu'})

@api_view(['DELETE'])
@permission_classes([IsAuthenticated])
def notification_delete(request, pk):
    return Response({'message': 'Notification supprimée'})

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def mark_all_read(request):
    return Response({'message': 'Tout marqué comme lu'})