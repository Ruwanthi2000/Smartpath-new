from django.db import models
from django.conf import settings

class Category(models.Model):
    name = models.CharField(max_length=100, unique=True)
    description = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        verbose_name_plural = "Categories"
    
    def __str__(self):
        return self.name

class Course(models.Model):
    DIFFICULTY_CHOICES = [
        ('beginner', 'Beginner'),
        ('intermediate', 'Intermediate'),
        ('advanced', 'Advanced'),
    ]
    
    LEARNING_STYLE_CHOICES = [
        ('visual', 'Visual'),
        ('auditory', 'Auditory'),
        ('reading', 'Reading/Writing'),
        ('kinesthetic', 'Kinesthetic'),
    ]
    
    PLATFORM_CHOICES = [
        ('coursera', 'Coursera'),
        ('udemy', 'Udemy'),
        ('edx', 'edX'),
        ('internal', 'Internal'),
    ]
    
    # Basic course information
    title = models.CharField(max_length=200)
    description = models.TextField()
    instructor = models.CharField(max_length=100)
    platform = models.CharField(max_length=20, choices=PLATFORM_CHOICES, default='internal')
    external_url = models.URLField(blank=True, help_text="Link to course on external platform")
    external_id = models.CharField(max_length=100, blank=True, help_text="Course ID on external platform")
    
    # Course details
    duration = models.IntegerField(help_text="Duration in hours")
    difficulty_level = models.CharField(max_length=20, choices=DIFFICULTY_CHOICES)
    learning_style = models.CharField(max_length=20, choices=LEARNING_STYLE_CHOICES)
    language = models.CharField(max_length=50, default='English')
    
    # Pricing and ratings
    price = models.DecimalField(max_digits=10, decimal_places=2)
    original_price = models.DecimalField(max_digits=10, decimal_places=2, null=True, blank=True)
    rating = models.FloatField(default=0.0)
    review_count = models.IntegerField(default=0)
    enrollment_count = models.IntegerField(default=0)
    
    # Course content
    categories = models.ManyToManyField(Category, blank=True)
    skills_taught = models.TextField(blank=True, help_text="Comma-separated list of skills")
    prerequisites = models.TextField(blank=True)
    
    # Metadata
    is_active = models.BooleanField(default=True)
    last_updated = models.DateTimeField(null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        ordering = ['-rating', '-enrollment_count']
        indexes = [
            models.Index(fields=['platform', 'difficulty_level']),
            models.Index(fields=['rating', 'enrollment_count']),
        ]
    
    def __str__(self):
        return f"{self.title} ({self.platform})"
    
    @property
    def is_free(self):
        return self.price == 0
    
    @property
    def discount_percentage(self):
        if self.original_price and self.original_price > self.price:
            return int(((self.original_price - self.price) / self.original_price) * 100)
        return 0

class UserCourseInteraction(models.Model):
    INTERACTION_TYPES = [
        ('view', 'View'),
        ('bookmark', 'Bookmark'),
        ('enroll', 'Enroll'),
        ('complete', 'Complete'),
        ('rate', 'Rate'),
        ('review', 'Review'),
    ]
    
    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE)
    course = models.ForeignKey(Course, on_delete=models.CASCADE)
    interaction_type = models.CharField(max_length=20, choices=INTERACTION_TYPES)
    rating = models.IntegerField(null=True, blank=True, help_text="User rating 1-5")
    review_text = models.TextField(blank=True)
    progress_percentage = models.IntegerField(default=0)
    timestamp = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        unique_together = ['user', 'course', 'interaction_type']
        indexes = [
            models.Index(fields=['user', 'interaction_type']),
            models.Index(fields=['course', 'interaction_type']),
        ]
    
    def __str__(self):
        return f"{self.user.username} - {self.course.title} - {self.interaction_type}"

class CourseReview(models.Model):
    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE)
    course = models.ForeignKey(Course, on_delete=models.CASCADE, related_name='reviews')
    rating = models.IntegerField(choices=[(i, i) for i in range(1, 6)])
    review_text = models.TextField()
    is_verified = models.BooleanField(default=False)
    helpful_count = models.IntegerField(default=0)
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        unique_together = ['user', 'course']
    
    def __str__(self):
        return f"{self.user.username} - {self.course.title} - {self.rating}★"
