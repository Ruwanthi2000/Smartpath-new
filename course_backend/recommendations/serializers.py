from rest_framework import serializers
from .models import (
    UserAssessment, AssessmentQuestion, AssessmentOption,
    UserAssessmentResponse, RecommendationHistory, CourseRecommendation
)
from courses.models import Course

class AssessmentOptionSerializer(serializers.ModelSerializer):
    class Meta:
        model = AssessmentOption
        fields = ['id', 'option_text', 'value']

class AssessmentQuestionSerializer(serializers.ModelSerializer):
    options = AssessmentOptionSerializer(many=True, read_only=True)
    
    class Meta:
        model = AssessmentQuestion
        fields = ['id', 'question_text', 'question_type', 'order', 'options']

class UserAssessmentResponseSerializer(serializers.ModelSerializer):
    class Meta:
        model = UserAssessmentResponse
        fields = ['question', 'selected_option', 'text_response', 'rating_value']

class UserAssessmentSerializer(serializers.ModelSerializer):
    responses = UserAssessmentResponseSerializer(many=True, read_only=True)
    
    class Meta:
        model = UserAssessment
        fields = ['id', 'completed_at', 'score', 'responses']

class CourseRecommendationSerializer(serializers.ModelSerializer):
    course_title = serializers.CharField(source='course.title', read_only=True)
    course_platform = serializers.CharField(source='course.platform', read_only=True)
    
    class Meta:
        model = CourseRecommendation
        fields = [
            'id', 'course', 'course_title', 'course_platform', 
            'score', 'reason', 'algorithm_used', 'created_at',
            'is_viewed', 'is_dismissed'
        ]

class RecommendationHistorySerializer(serializers.ModelSerializer):
    recommended_courses_count = serializers.SerializerMethodField()
    
    class Meta:
        model = RecommendationHistory
        fields = [
            'id', 'query', 'algorithm_used', 'confidence_score',
            'user_feedback', 'created_at', 'recommended_courses_count'
        ]
    
    def get_recommended_courses_count(self, obj):
        return obj.recommended_courses.count()
