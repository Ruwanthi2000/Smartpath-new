from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import AssessmentQuestionViewSet, UserAssessmentResponseViewSet, CourseRecommendationViewSet

router = DefaultRouter()
router.register(r'questions', AssessmentQuestionViewSet)
router.register(r'responses', UserAssessmentResponseViewSet)  # queryset තියෙන නිසා basename නොදෙන්න
router.register(r'courses', CourseRecommendationViewSet, basename='recommendation')

urlpatterns = [
    path('', include(router.urls)),
]
