# AuraFit — AI Virtual Try-On

Браузерное расширение + Django бэкенд для примерки одежды с помощью ИИ. Загружаешь своё фото, нажимаешь на товар в интернет-магазине — получаешь результат.

## Стек

- **Extension**: Chrome Extension (Manifest V3), vanilla JS
- **Backend**: Django 5.2 + Django REST Framework
- **ML**: IDM-VTON через Google Colab (ngrok туннель)

## Структура

```
├── backend/          # Django проект
│   ├── api/
│   │   ├── ml/
│   │   │   └── inference.py   # запрос на Colab
│   │   ├── models.py
│   │   ├── serializers.py
│   │   ├── views.py
│   │   └── urls.py
│   └── AuraFit/
│       └── settings.py
├── extension/        # Chrome расширение
│   ├── content.js    # UI на странице товара
│   ├── content.css
│   └── manifest.json
└── colab/            # Jupyter ноутбук с ML моделью
```

## Запуск

### 1. Colab (ML модель)

Открой `colab/*.ipynb` в Google Colab, запусти все ячейки. Colab поднимет сервер через ngrok и выдаст URL вида `https://xxxx.ngrok.io`.

### 2. Backend

```bash
cd backend
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
```

Создай `.env` в корне проекта:
```env
SECRET_KEY=your-secret-key
DEBUG=True
ALLOWED_HOSTS=localhost,127.0.0.1
COLAB_URL=https://xxxx.ngrok.io  # URL из Colab
```

```bash
python manage.py migrate
python manage.py runserver
```

### 3. Расширение

1. Открой `chrome://extensions/`
2. Включи **Режим разработчика**
3. Нажми **Загрузить распакованное** → выбери папку `extension/`

Теперь на любой странице с товаром появится кнопка **AI примерка**.

## Как работает

```
Пользователь → content.js → Django /api/tryon/ → Colab (IDM-VTON) → результат
```

1. Content script находит фото товара на странице
2. Пользователь загружает своё фото
3. Оба фото отправляются на Django
4. Django проксирует запрос на Colab с запущенной ML моделью
5. Результат возвращается как base64 и отображается в оверлее

## Требования

- Python 3.12+
- Google аккаунт с доступом к Colab (GPU runtime)
- Chrome / Chromium браузер
