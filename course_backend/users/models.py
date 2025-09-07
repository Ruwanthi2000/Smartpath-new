from django.db import models
from django.contrib.auth.models import AbstractUser, Group, Permission

class User(AbstractUser):
    # Profile fields to match the migration
    bio = models.TextField(blank=True)
    date_of_birth = models.DateField(blank=True, null=True)
    phone_number = models.CharField(blank=True, max_length=15)
    profile_picture = models.ImageField(blank=True, null=True, upload_to='profiles/')

    # Learning profile
    current_skill_level = models.CharField(max_length=20, default='beginner')
    preferred_languages = models.CharField(max_length=200, default='English')

    groups = models.ManyToManyField(
        Group,
        related_name='custom_user_set',
        blank=True,
        help_text='The groups this user belongs to.',
        verbose_name='groups',
    )
    user_permissions = models.ManyToManyField(
        Permission,
        related_name='custom_user_set',
        blank=True,
        help_text='Specific permissions for this user.',
        verbose_name='user permissions',
    )

    def __str__(self):
        return self.username


class UserPreference(models.Model):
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
    
    TIME_AVAILABILITY_CHOICES = [
        ('1-5', '1-5 hours/week'),
        ('6-10', '6-10 hours/week'),
        ('11-20', '11-20 hours/week'),
        ('20+', '20+ hours/week'),
    ]
    
    BUDGET_CHOICES = [
        ('free', 'Free'),
        ('low', '$1-50'),
        ('medium', '$51-200'),
        ('high', '$200+'),
    ]
    
    GOAL_CHOICES = [
        ('career_change', 'Career Change'),
        ('skill_upgrade', 'Skill Upgrade'),
        ('hobby', 'Hobby/Personal Interest'),
        ('certification', 'Certification'),
    ]

    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='preferences')

    # Learning preferences
    preferred_difficulty = models.CharField(max_length=20, choices=DIFFICULTY_CHOICES, default='beginner')
    learning_style = models.CharField(max_length=20, choices=LEARNING_STYLE_CHOICES, default='visual')
    time_availability = models.CharField(max_length=20, choices=TIME_AVAILABILITY_CHOICES, default='1-5')
    budget_range = models.CharField(max_length=20, choices=BUDGET_CHOICES, default='free')
    preferred_duration = models.IntegerField(default=10, help_text="Preferred course duration in hours")

    # Goals and interests
    primary_goal = models.CharField(max_length=20, choices=GOAL_CHOICES, default='skill_upgrade')
    career_goals = models.TextField(blank=True, help_text="Specific career goals and aspirations")
    interests = models.TextField(blank=True, help_text="Areas of interest (comma-separated)")

    # Platform preferences
    preferred_platforms = models.CharField(
        max_length=100,
        default='coursera,udemy,edx',
        help_text="Comma-separated list of preferred platforms"
    )

    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"{self.user.username}'s Preferences"

    def get_preferred_platforms_list(self):
        return [p.strip() for p in self.preferred_platforms.split(',') if p.strip()]


class SkillAssessment(models.Model):
    SKILL_LEVEL_CHOICES = [
        (1, 'No Experience'),
        (2, 'Basic'),
        (3, 'Intermediate'),
        (4, 'Advanced'),
        (5, 'Expert'),
    ]

    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='skill_assessment')

    # Technical skills
    programming_skills = models.IntegerField(choices=SKILL_LEVEL_CHOICES, default=1)
    data_analysis = models.IntegerField(choices=SKILL_LEVEL_CHOICES, default=1)
    web_development = models.IntegerField(choices=SKILL_LEVEL_CHOICES, default=1)
    mobile_development = models.IntegerField(choices=SKILL_LEVEL_CHOICES, default=1)
    machine_learning = models.IntegerField(choices=SKILL_LEVEL_CHOICES, default=1)

    # Business skills
    project_management = models.IntegerField(choices=SKILL_LEVEL_CHOICES, default=1)
    digital_marketing = models.IntegerField(choices=SKILL_LEVEL_CHOICES, default=1)
    business_analysis = models.IntegerField(choices=SKILL_LEVEL_CHOICES, default=1)

    # Creative skills
    graphic_design = models.IntegerField(choices=SKILL_LEVEL_CHOICES, default=1)
    video_editing = models.IntegerField(choices=SKILL_LEVEL_CHOICES, default=1)

    # Languages
    english_proficiency = models.IntegerField(choices=SKILL_LEVEL_CHOICES, default=3)

    assessment_date = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.user.username}'s skill assessment"

    def get_overall_skill_level(self):
        """Calculate overall skill level based on all assessments"""
        skills = [
            self.programming_skills, self.data_analysis, self.web_development,
            self.mobile_development, self.machine_learning, self.project_management,
            self.digital_marketing, self.business_analysis, self.graphic_design,
            self.video_editing
        ]
        return sum(skills) / len(skills)
