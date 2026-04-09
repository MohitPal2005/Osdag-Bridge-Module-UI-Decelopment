from django.urls import path
from .views import LocationDataList, ValidateGeometryView

urlpatterns = [
    path('locations/', LocationDataList.as_view(), name='location-list'),
    path('validate-geometry/', ValidateGeometryView.as_view(), name='validate-geometry'),
]