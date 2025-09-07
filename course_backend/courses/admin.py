# Register your models here.
from django.contrib import admin
from .models import Category, Course, UserCourseInteraction

# Category admin
@admin.register(Category)
class CategoryAdmin(admin.ModelAdmin):
    list_display = ('name', 'description', 'created_at')
    search_fields = ('name',)
    readonly_fields = ('created_at',)

# Course admin
@admin.register(Course)
class CourseAdmin(admin.ModelAdmin):
    list_display = ('title', 'instructor', 'platform', 'duration', 'difficulty_level', 'learning_style', 'price', 'rating', 'created_at')
    list_filter = ('difficulty_level', 'learning_style', 'platform', 'categories')
    search_fields = ('title', 'instructor')
    filter_horizontal = ('categories',)
    readonly_fields = ('created_at', 'updated_at')

# UserCourseInteraction admin
@admin.register(UserCourseInteraction)
class UserCourseInteractionAdmin(admin.ModelAdmin):
    list_display = ('user', 'course', 'interaction_type', 'timestamp')
    list_filter = ('interaction_type', 'timestamp')
    search_fields = ('user__username', 'course__title')
    readonly_fields = ('timestamp',)
