from django.urls import path, include
from rest_framework.routers import DefaultRouter
from . import views

router = DefaultRouter()
router.register(r'history', views.RecommendationHistoryViewSet, basename='history')

urlpatterns = [
    path('', include(router.urls)),
    path('get-recommendations/', views.get_recommendations, name='get_recommendations'),
    path('personalized/', views.personalized_recommendations, name='personalized_recommendations'),
    path('get-learning-path/', views.get_learning_path, name='get_learning_path'),
    path('popular-courses/', views.get_popular_courses, name='popular_courses'),
    path('assessment-questions/', views.get_assessment_questions, name='assessment_questions'),
    path('initialize-rag/', views.initialize_rag, name='initialize_rag'),
    # Chatbot endpoints
    path('chatbot/', views.chatbot_message, name='chatbot_message'),
    path('ai-learning-path/', views.get_ai_learning_path, name='ai_learning_path'),
    path('compare-courses/', views.compare_courses, name='compare_courses'),
]
