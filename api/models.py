from django.db import models

class LocationData(models.Model):
    state = models.CharField(max_length=100)
    district = models.CharField(max_length=100)
    basic_wind_speed = models.FloatField(help_text="Basic Wind Speed (m/s)")
    seismic_zone = models.CharField(max_length=10, help_text="e.g., II, III, IV, V")
    seismic_zone_factor = models.FloatField(help_text="e.g., 0.10, 0.16")
    max_shade_air_temp = models.FloatField(help_text="Maximum shade air temperature (°C)")
    min_shade_air_temp = models.FloatField(help_text="Minimum shade air temperature (°C)")

    def __str__(self):
        return f"{self.district}, {self.state}"
    
    class Meta:
        ordering = ['state', 'district']
        unique_together = ['state', 'district']