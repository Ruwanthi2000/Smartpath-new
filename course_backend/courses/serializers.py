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