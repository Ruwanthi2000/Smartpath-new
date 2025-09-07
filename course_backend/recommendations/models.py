from django.db import models
from django.contrib.auth import get_user_model
from django.conf import settings

User = get_user_model()

class LearningGoal(models.Model):
    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='learning_goals_set')
    title = models.CharField(max_length=200)
    description = models.TextField()
    target_completion_date = models.DateField(null=True, blank=True)
    is_completed = models.BooleanField(default=False)
    priority = models.IntegerField(default=1, choices=[(i, i) for i in range(1, 6)])
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        ordering = ['-priority', '-created_at']
    
    def __str__(self):
        return f"{self.user.username} - {self.title}"

class UserAssessment(models.Model):
    user = models.OneToOneField(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='assessment')
    completed_at = models.DateTimeField(auto_now_add=True)
    score = models.IntegerField(default=0)
    
    def __str__(self):
        return f"{self.user.username}'s Assessment"

class AssessmentQuestion(models.Model):
    QUESTION_TYPES = [
        ('multiple_choice', 'Multiple Choice'),
        ('rating', 'Rating Scale'),
        ('text', 'Text Input'),
    ]
    
    question_text = models.TextField()
    question_type = models.CharField(max_length=20, choices=QUESTION_TYPES)
    order = models.IntegerField(default=0)
    is_active = models.BooleanField(default=True)
    
    class Meta:
        ordering = ['order']
    
    def __str__(self):
        return f"Q{self.order}: {self.question_text[:50]}"

class AssessmentOption(models.Model):
    question = models.ForeignKey(AssessmentQuestion, on_delete=models.CASCADE, related_name='options')
    option_text = models.CharField(max_length=255)
    value = models.IntegerField(default=0)
    
    def __str__(self):
        return f"{self.question.order} - {self.option_text}"

class UserAssessmentResponse(models.Model):
    assessment = models.ForeignKey(UserAssessment, on_delete=models.CASCADE, related_name='responses')
    question = models.ForeignKey(AssessmentQuestion, on_delete=models.CASCADE)
    selected_option = models.ForeignKey(AssessmentOption, on_delete=models.CASCADE, null=True, blank=True)
    text_response = models.TextField(blank=True)
    rating_value = models.IntegerField(null=True, blank=True)
    
    def __str__(self):
        return f"{self.assessment.user.username} - Q{self.question.order}"

class CourseRecommendation(models.Model):
    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='recommendations')
    course = models.ForeignKey('courses.Course', on_delete=models.CASCADE)
    score = models.FloatField(help_text="Recommendation confidence score 0-1")
    reason = models.TextField(help_text="AI-generated explanation for recommendation")
    algorithm_used = models.CharField(max_length=50, default='rag_llm')
    created_at = models.DateTimeField(auto_now_add=True)
    is_viewed = models.BooleanField(default=False)
    is_dismissed = models.BooleanField(default=False)
    
    class Meta:
        unique_together = ['user', 'course']
        ordering = ['-score', '-created_at']
    
    def __str__(self):
        return f"{self.user.username} - {self.course.title} ({self.score:.2f})"

class RecommendationHistory(models.Model):
    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='recommendation_history')
    query = models.TextField()
    recommended_courses = models.ManyToManyField('courses.Course')
    algorithm_used = models.CharField(max_length=50, default='basic')
    confidence_score = models.FloatField(default=0.0)
    user_feedback = models.CharField(
        max_length=20, 
        choices=[('helpful', 'Helpful'), ('not_helpful', 'Not Helpful')],
        blank=True
    )
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        ordering = ['-created_at']
    
    def __str__(self):
        return f"{self.user.username} - {self.created_at.strftime('%Y-%m-%d %H:%M')}"
