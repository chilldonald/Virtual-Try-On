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


#import requests
#import uuid
#import os
#from django.conf import settings
#from dotenv import load_dotenv
#
#load_dotenv()
#
#COLAB_URL = os.getenv("COLAB_URL")
#
#def run(person_path: str, clothing_path: str, category: str = "tops") -> str:
#    print(f"Отправляем запрос на {COLAB_URL}/tryon")
#    
#    with open(person_path, 'rb') as person_file, open(clothing_path, 'rb') as clothing_file:
#        response = requests.post(
#            f"{COLAB_URL}/tryon",
#            files={
#                'person_image': person_file,
#                'clothing_image': clothing_file,
#            },
#            data={'category': category},
#            timeout=300,
#            proxies={"http": None, "https": None}
#        )
#
#    print(f"Ответ: {response.status_code}")
#
#    if response.status_code != 200:
#        raise Exception(f"Colab вернул ошибку: {response.status_code} {response.text}")
#
#    filename = f"{uuid.uuid4()}.png"
#    output_path = os.path.join(settings.MEDIA_ROOT, 'results', filename)
#    os.makedirs(os.path.dirname(output_path), exist_ok=True)
#
#    with open(output_path, 'wb') as f:
#        f.write(response.content)
#
#    return f"results/{filename}"