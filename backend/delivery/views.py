from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from .models import Delivery
from .serializers import DeliverySerializer

class DeliveryViewSet(viewsets.ModelViewSet):
    serializer_class = DeliverySerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        user = self.request.user
        if user.role == 'rider':
            return Delivery.objects.filter(rider=user)
        return Delivery.objects.all()

    @action(detail=True, methods=['post'])
    def update_location(self, request, pk=None):
        delivery = self.get_object()
        delivery.current_lat = request.data.get('latitude')
        delivery.current_lng = request.data.get('longitude')
        delivery.save()
        return Response(DeliverySerializer(delivery).data)

    @action(detail=True, methods=['post'])
    def update_status(self, request, pk=None):
        delivery = self.get_object()
        new_status = request.data.get('status')
        if new_status in dict(Delivery.STATUS_CHOICES):
            delivery.status = new_status
            if new_status == 'delivered':
                delivery.order.status = 'delivered'
                delivery.order.save()
            delivery.save()
            return Response(DeliverySerializer(delivery).data)
        return Response({'error': 'Invalid status'}, status=400)
