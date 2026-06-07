from rest_framework import serializers
from .models import TryOnRequest

class TryOnRequestSerializer(serializers.ModelSerializer):
    class Meta:
        model = TryOnRequest
        fields = ['id', 'person_image', 'clothing_image', 'result_image', 'status']
        read_only_fields = ['result_image', 'status']