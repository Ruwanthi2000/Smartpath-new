from django.urls import path, include
from rest_framework.routers import DefaultRouter
from . import views

router = DefaultRouter()
router.register(r'', views.CourseViewSet, basename='courses')
router.register(r'categories', views.CategoryViewSet, basename='categories')

urlpatterns = [
    path('', include(router.urls)),
    path('interactions/', views.get_user_interactions, name='user_interactions'),
    path('<int:course_id>/interact/', views.interact_with_course, name='interact_with_course'),
    path('external/', views.external_courses, name='external_courses'),
    path('search/', views.course_search, name='course_search'),
    path('test/', views.test_endpoint, name='test_endpoint'),
    path('skill-assessment/', views.skill_assessment, name='skill_assessment'),
    path('get-skill-assessment/', views.get_skill_assessment, name='get_skill_assessment'),
    path('ai-recommendations/', views.ai_recommendations, name='ai_recommendations'),
]
