from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from .models import AssessmentQuestion, UserAssessmentResponse, CourseRecommendation
from .serializers import (
    AssessmentQuestionSerializer, 
    UserAssessmentResponseSerializer, 
    CourseRecommendationSerializer
)
from .algorithms import generate_recommendations

class AssessmentQuestionViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = AssessmentQuestion.objects.all().order_by('order')
    serializer_class = AssessmentQuestionSerializer
    permission_classes = [IsAuthenticated]

class UserAssessmentResponseViewSet(viewsets.ModelViewSet):
    queryset = UserAssessmentResponse.objects.all()   # මෙහෙ add කරන්න
    serializer_class = UserAssessmentResponseSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        # Return only responses of the logged-in user
        return UserAssessmentResponse.objects.filter(user=self.request.user)

    def create(self, request, *args, **kwargs):
        responses_data = request.data
        if not isinstance(responses_data, list):
            responses_data = [responses_data]

        created_responses = []
        for response_data in responses_data:
            response_data['user'] = request.user.pk
            serializer = self.get_serializer(data=response_data)
            serializer.is_valid(raise_exception=True)
            self.perform_create(serializer)
            created_responses.append(serializer.data)

        generate_recommendations(request.user)

        return Response(created_responses, status=status.HTTP_201_CREATED)

class CourseRecommendationViewSet(viewsets.ReadOnlyModelViewSet):
    serializer_class = CourseRecommendationSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return CourseRecommendation.objects.filter(user=self.request.user).order_by('-score')
