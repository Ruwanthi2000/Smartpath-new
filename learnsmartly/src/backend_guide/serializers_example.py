
# users/serializers.py
from rest_framework import serializers
from django.contrib.auth import get_user_model
from .models import UserPreference

User = get_user_model()

class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ['id', 'username', 'email', 'first_name', 'last_name', 'profile_picture', 'bio']
        read_only_fields = ['id']
        extra_kwargs = {
            'password': {'write_only': True}
        }
    
    def create(self, validated_data):
        password = validated_data.pop('password', None)
        user = User.objects.create(**validated_data)
        if password:
            user.set_password(password)
            user.save()
        return user

class UserPreferenceSerializer(serializers.ModelSerializer):
    class Meta:
        model = UserPreference
        fields = ['id', 'user', 'learning_style', 'time_availability', 'difficulty_preference']
        read_only_fields = ['id']

# courses/serializers.py
from rest_framework import serializers
from .models import Category, Course, UserCourseInteraction

class CategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = Category
        fields = ['id', 'name', 'description']
        read_only_fields = ['id']

class CourseSerializer(serializers.ModelSerializer):
    categories = CategorySerializer(many=True, read_only=True)
    category_ids = serializers.PrimaryKeyRelatedField(
        many=True, 
        write_only=True,
        queryset=Category.objects.all(),
        source='categories'
    )
    
    class Meta:
        model = Course
        fields = [
            'id', 'title', 'description', 'image', 'instructor', 
            'duration', 'categories', 'category_ids', 'difficulty_level', 
            'learning_style', 'created_at', 'updated_at'
        ]
        read_only_fields = ['id', 'created_at', 'updated_at']

class UserCourseInteractionSerializer(serializers.ModelSerializer):
    course_title = serializers.CharField(source='course.title', read_only=True)
    
    class Meta:
        model = UserCourseInteraction
        fields = [
            'id', 'user', 'course', 'course_title', 'rating', 
            'is_bookmarked', 'is_enrolled', 'progress', 
            'created_at', 'updated_at'
        ]
        read_only_fields = ['id', 'created_at', 'updated_at', 'course_title']

# recommendations/serializers.py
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
