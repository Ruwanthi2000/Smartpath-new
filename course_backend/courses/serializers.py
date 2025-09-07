from rest_framework import serializers
from .models import Course, Category, UserCourseInteraction, CourseReview

class CategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = Category
        fields = ['id', 'name', 'description', 'created_at']

class CourseSerializer(serializers.ModelSerializer):
    categories = CategorySerializer(many=True, read_only=True)
    is_free = serializers.ReadOnlyField()
    discount_percentage = serializers.ReadOnlyField()
    
    class Meta:
        model = Course
        fields = [
            'id', 'title', 'description', 'instructor', 'platform',
            'external_url', 'external_id', 'duration', 'difficulty_level',
            'learning_style', 'language', 'price', 'original_price',
            'rating', 'review_count', 'enrollment_count', 'categories',
            'skills_taught', 'prerequisites', 'is_active', 'last_updated',
            'created_at', 'updated_at', 'is_free', 'discount_percentage'
        ]

class UserCourseInteractionSerializer(serializers.ModelSerializer):
    course_title = serializers.CharField(source='course.title', read_only=True)
    course_platform = serializers.CharField(source='course.platform', read_only=True)
    
    class Meta:
        model = UserCourseInteraction
        fields = [
            'id', 'course', 'course_title', 'course_platform',
            'interaction_type', 'rating', 'review_text',
            'progress_percentage', 'timestamp'
        ]

class CourseReviewSerializer(serializers.ModelSerializer):
    user_username = serializers.CharField(source='user.username', read_only=True)
    
    class Meta:
        model = CourseReview
        fields = [
            'id', 'user_username', 'rating', 'review_text',
            'is_verified', 'helpful_count', 'created_at'
        ]
