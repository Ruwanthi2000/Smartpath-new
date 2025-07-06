# Register your models here.
from django.contrib import admin
from .models import AssessmentQuestion, AssessmentOption, UserAssessmentResponse, CourseRecommendation

@admin.register(AssessmentQuestion)
class AssessmentQuestionAdmin(admin.ModelAdmin):
    list_display = ('text', 'order')
    ordering = ('order',)

@admin.register(AssessmentOption)
class AssessmentOptionAdmin(admin.ModelAdmin):
    list_display = ('text', 'question')

@admin.register(UserAssessmentResponse)
class UserAssessmentResponseAdmin(admin.ModelAdmin):
    list_display = ('user', 'question', 'selected_option', 'created_at')
    readonly_fields = ('created_at',)

@admin.register(CourseRecommendation)
class CourseRecommendationAdmin(admin.ModelAdmin):
    list_display = ('user', 'course', 'score', 'created_at')
    readonly_fields = ('created_at',)
