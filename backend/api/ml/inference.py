import requests
import uuid
import os
from django.conf import settings

COLAB_URL = "https://revolution-dynamic-pit-satisfactory.trycloudflare.com"  # ваш URL

def run(person_path, clothing_path, category='tops'):
    import shutil
    filename = f"{uuid.uuid4()}.png"
    output_path = os.path.join(settings.MEDIA_ROOT, 'results', filename)
    os.makedirs(os.path.dirname(output_path), exist_ok=True)
    shutil.copy(clothing_path, output_path)  # просто копируем одежду
    return f"results/{filename}"