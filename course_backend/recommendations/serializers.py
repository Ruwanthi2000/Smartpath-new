from rest_framework import serializers
from .models import AssessmentQuestion, AssessmentOption, UserAssessmentResponse, CourseRecommendation
from courses.serializers import CourseSerializer

class AssessmentOptionSerializer(serializers.ModelSerializer):
    class Meta:
        model = AssessmentOption
        fields = ['id', 'text']
        read_only_fields = ['id']

class AssessmentQuestionSerializer(serializers.ModelSerializer):
    options = AssessmentOptionSerializer(many=True, read_only=True)
    
    class Meta:
        model = AssessmentQuestion
        fields = ['id', 'text', 'order', 'options']
        read_only_fields = ['id']

class UserAssessmentResponseSerializer(serializers.ModelSerializer):
    question_text = serializers.CharField(source='question.text', read_only=True)
    selected_option_text = serializers.CharField(source='selected_option.text', read_only=True)
    
    class Meta:
        model = UserAssessmentResponse
        fields = [
            'id', 'user', 'question', 'question_text', 
            'selected_option', 'selected_option_text', 
            'created_at'
        ]
        read_only_fields = ['id', 'created_at', 'question_text', 'selected_option_text']

class CourseRecommendationSerializer(serializers.ModelSerializer):
    course = CourseSerializer(read_only=True)
    
    class Meta:
        model = CourseRecommendation
        fields = ['id', 'user', 'course', 'score', 'reason', 'created_at']
        read_only_fields = ['id', 'created_at']
