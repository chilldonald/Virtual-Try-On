# test_colab_direct.py
import requests
import sys

COLAB_URL = "https://aims-ball-locks-clinics.trycloudflare.com"

def test_health():
    """Проверяем, жив ли сервер"""
    try:
        resp = requests.get(f"{COLAB_URL}/health", timeout=10)
        print(f"Health check: {resp.status_code} - {resp.json()}")
        return resp.status_code == 200
    except Exception as e:
        print(f"Health check failed: {e}")
        return False

def test_tryon_small():
    """Тестируем с маленькими изображениями"""
    # Создайте маленькие тестовые изображения или укажите пути к вашим
    person_path = "person.jpg"  # ваш путь
    clothing_path = "clothing.jpg"  # ваш путь
    
    with open(person_path, 'rb') as p, open(clothing_path, 'rb') as c:
        files = {
            'person_image': ('person.jpg', p, 'image/jpeg'),
            'clothing_image': ('clothing.jpg', c, 'image/jpeg'),
        }
        data = {'category': 'tops'}
        
        print("Отправляем запрос...")
        resp = requests.post(
            f"{COLAB_URL}/tryon",
            files=files,
            data=data,
            timeout=120,
            headers={'User-Agent': 'Mozilla/5.0'}
        )
        
        print(f"Status: {resp.status_code}")
        print(f"Headers: {dict(resp.headers)}")
        print(f"Content length: {len(resp.content)}")
        
        if resp.status_code == 200:
            with open("test_result.png", "wb") as f:
                f.write(resp.content)
            print("Результат сохранен в test_result.png")
            return True
        else:
            print(f"Error: {resp.text[:500]}")
            return False

if __name__ == "__main__":
    print("=== Тест 1: Health check ===")
    if test_health():
        print("✅ Сервер доступен")
    else:
        print("❌ Сервер недоступен")
        sys.exit(1)
    
    print("\n=== Тест 2: Тест try-on ===")
    test_tryon_small()