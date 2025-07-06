# Register your models here.
from django.contrib import admin
from .models import Category, Course, UserCourseInteraction

# Category admin
@admin.register(Category)
class CategoryAdmin(admin.ModelAdmin):
    list_display = ('name', 'description')
    search_fields = ('name',)

# Course admin
@admin.register(Course)
class CourseAdmin(admin.ModelAdmin):
    list_display = ('title', 'instructor', 'duration', 'difficulty_level', 'learning_style', 'created_at')
    list_filter = ('difficulty_level', 'learning_style', 'categories')
    search_fields = ('title', 'instructor')
    filter_horizontal = ('categories',)

# UserCourseInteraction admin
@admin.register(UserCourseInteraction)
class UserCourseInteractionAdmin(admin.ModelAdmin):
    list_display = ('user', 'course', 'rating', 'is_bookmarked', 'is_enrolled', 'progress', 'created_at')
    list_filter = ('is_bookmarked', 'is_enrolled')
    search_fields = ('user__username', 'course__title')
