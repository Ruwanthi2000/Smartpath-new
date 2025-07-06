from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import CourseViewSet, CategoryViewSet, UserCourseInteractionViewSet

router = DefaultRouter()
router.register(r'', CourseViewSet)
router.register(r'categories', CategoryViewSet)
router.register(r'interactions', UserCourseInteractionViewSet)

urlpatterns = [
    path('', include(router.urls)),
]