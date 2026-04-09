from rest_framework import generics, status
from rest_framework.response import Response
from rest_framework.views import APIView
from .models import LocationData
from .serializers import LocationDataSerializer

class LocationDataList(generics.ListAPIView):
    queryset = LocationData.objects.all()
    serializer_class = LocationDataSerializer

class ValidateGeometryView(APIView):
    def post(self, request):
        data = request.data
        span = float(data.get('span', 0))
        
        if span < 20 or span > 45:
            return Response(
                {"error": "Outside the software range."}, 
                status=status.HTTP_400_BAD_REQUEST
            )
            
        return Response({"status": "success"}, status=status.HTTP_200_OK)