# users/urls.py  (සම්පුර්ණ ගොනුව)
from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import UserViewSet, UserPreferenceViewSet, login_view   # ➜  මෙම 3ක් පමණක්

router = DefaultRouter()
router.register(r'users', UserViewSet)
router.register(r'preferences', UserPreferenceViewSet)

urlpatterns = [
    path('', include(router.urls)),
    path('login/', login_view, name='login'),
]
