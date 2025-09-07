from django.contrib import admin
from .models import (
    UserAssessment, AssessmentQuestion, AssessmentOption,
    UserAssessmentResponse, RecommendationHistory
)

@admin.register(UserAssessment)
class UserAssessmentAdmin(admin.ModelAdmin):
    list_display = ('user', 'completed_at', 'score')
    list_filter = ('completed_at',)
    search_fields = ('user__username',)
    readonly_fields = ('completed_at',)

@admin.register(AssessmentQuestion)
class AssessmentQuestionAdmin(admin.ModelAdmin):
    list_display = ('question_text', 'question_type', 'order', 'is_active')
    list_filter = ('question_type', 'is_active')
    search_fields = ('question_text',)
    ordering = ('order',)

@admin.register(AssessmentOption)
class AssessmentOptionAdmin(admin.ModelAdmin):
    list_display = ('question', 'option_text', 'value')
    list_filter = ('question__question_type',)
    search_fields = ('option_text',)

@admin.register(UserAssessmentResponse)
class UserAssessmentResponseAdmin(admin.ModelAdmin):
    list_display = ('assessment', 'question', 'selected_option')
    list_filter = ('question__question_type',)
    search_fields = ('assessment__user__username',)

@admin.register(RecommendationHistory)
class RecommendationHistoryAdmin(admin.ModelAdmin):
    list_display = ('user', 'query', 'algorithm_used', 'confidence_score', 'created_at')
    list_filter = ('algorithm_used', 'created_at')
    search_fields = ('user__username', 'query')
    readonly_fields = ('created_at',)
