from rest_framework import serializers
from django.contrib.auth import get_user_model
from .models import UserPreference, SkillAssessment

User = get_user_model()

class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = [
            'id', 'username', 'email', 'first_name', 'last_name',
            'bio', 'date_of_birth', 'phone_number', 'profile_picture',
            'current_skill_level', 'preferred_languages',
            'date_joined', 'last_login'
        ]
        read_only_fields = ['id', 'username', 'date_joined', 'last_login']

class UserPreferenceSerializer(serializers.ModelSerializer):
    class Meta:
        model = UserPreference
        fields = [
            'id', 'preferred_difficulty', 'learning_style', 'time_availability',
            'budget_range', 'preferred_duration', 'primary_goal', 'career_goals',
            'interests', 'preferred_platforms', 'email_notifications',
            'course_recommendations', 'progress_reminders', 'created_at', 'updated_at'
        ]
        read_only_fields = ['id', 'created_at', 'updated_at']

class SkillAssessmentSerializer(serializers.ModelSerializer):
    overall_skill_level = serializers.ReadOnlyField(source='get_overall_skill_level')
    
    class Meta:
        model = SkillAssessment
        fields = [
            'id', 'programming_skills', 'data_analysis', 'web_development',
            'mobile_development', 'machine_learning', 'project_management',
            'digital_marketing', 'business_analysis', 'graphic_design',
            'video_editing', 'english_proficiency', 'assessment_date',
            'overall_skill_level'
        ]
        read_only_fields = ['id', 'assessment_date', 'overall_skill_level']
