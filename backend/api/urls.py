from django.urls import path
from api.views import tryon_view
 
urlpatterns = [
    path("tryon/", tryon_view, name="try-on"),
]
