from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status
from .serializers import TryOnRequestSerializer
from .ml.inference import run
from django.views.decorators.csrf import csrf_exempt
import base64
from django.conf import settings
import os


@csrf_exempt
@api_view(['POST'])
def tryon_view(request):
    serializer = TryOnRequestSerializer(data=request.data)
    
    if not serializer.is_valid():
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    
    instance = serializer.save()
    
    try:
        result_path = run(
            person_path=instance.person_image.path,
            clothing_path=instance.clothing_image.path,
            category=request.data.get('category', 'tops')
        )
        instance.result_image = result_path
        instance.status = 'done'
        instance.save()

        # читаем файл и конвертируем в base64
        full_path = os.path.join(settings.MEDIA_ROOT, result_path)
        with open(full_path, 'rb') as f:
            image_base64 = f"data:image/png;base64,{base64.b64encode(f.read()).decode()}"

        return Response({
            'id': instance.id,
            'image_base64': image_base64,
            'status': instance.status
        })

    except Exception as e:
        instance.status = 'error'
        instance.save()
        return Response({'error': str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)