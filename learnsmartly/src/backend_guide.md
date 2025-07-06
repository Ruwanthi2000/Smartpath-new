# Django Backend Guide for AI-Driven Course Selection System

This guide outlines how to set up the Django backend for your AI-driven course selection system.

## Project Setup

1. Create a new Django project:
```bash
mkdir course_backend
cd course_backend
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install django djangorestframework django-cors-headers
django-admin startproject course_project .
```

2. Create Django apps:
```bash
python manage.py startapp users
python manage.py startapp courses
python manage.py startapp recommendations
```

## PostgreSQL Configuration (settings.py)

```python
DATABASES = {
    'default': {
        'ENGINE': 'django.db.backends.postgresql',
        'NAME': 'course_selection_db',
        'USER': 'postgres',
        'PASSWORD': 'mad123',
        'HOST': 'localhost',
        'PORT': '5432',  # Standard PostgreSQL port, not 8000
    }
}
```

## Install Required Packages

Install all required dependencies:
```bash
pip install Django==4.2.7
pip install djangorestframework==3.14.0
pip install django-cors-headers==4.3.0
pip install psycopg2-binary==2.9.9
pip install scikit-learn==1.3.2
pip install pandas==2.1.3
pip install numpy==1.26.2
pip install PyJWT==2.8.0
```

### IMPORTANT: Required Machine Learning Packages

To fix the "ModuleNotFoundError: No module named 'sklearn'" error, you must install scikit-learn:

```bash
pip install scikit-learn
```

If you encounter further dependencies missing, install them:

```bash
pip install numpy pandas
```

### Troubleshooting PostgreSQL Connection

If you encounter the error `ImproperlyConfigured: Error loading psycopg2 or psycopg module`, you need to install the PostgreSQL adapter for Python:

```bash
pip install psycopg2-binary
```

If you're still having issues, you can:

1. Try installing the regular psycopg2 package (requires PostgreSQL development headers):
   ```bash
   pip install psycopg2
   ```

2. Or switch to SQLite for development by updating settings.py:
   ```python
   DATABASES = {
       'default': {
           'ENGINE': 'django.db.backends.sqlite3',
           'NAME': BASE_DIR / 'db.sqlite3',
       }
   }
   ```

## Project Structure

```
course_backend/
├── course_project/
│   ├── settings.py
│   ├── urls.py
├── users/
│   ├── models.py
│   ├── serializers.py
│   ├── views.py
│   ├── urls.py
├── courses/
│   ├── models.py
│   ├── serializers.py
│   ├── views.py
│   ├── urls.py
├── recommendations/
│   ├── models.py
│   ├── serializers.py
│   ├── views.py
│   ├── urls.py
│   ├── algorithms.py
├── manage.py
└── requirements.txt
```

## Core Models

### users/models.py
```python
from django.db import models
from django.contrib.auth.models import AbstractUser

class User(AbstractUser):
    profile_picture = models.ImageField(upload_to='profile_pics/', null=True, blank=True)
    bio = models.TextField(blank=True)
    interests = models.ManyToManyField('courses.Category', related_name='interested_users', blank=True)
    
    def __str__(self):
        return self.username

class UserPreference(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='preferences')
    learning_style = models.CharField(max_length=50, choices=[
        ('visual', 'Visual'),
        ('auditory', 'Auditory'),
        ('reading', 'Reading'),
        ('kinesthetic', 'Kinesthetic'),
    ])
    time_availability = models.CharField(max_length=50, choices=[
        ('low', 'Less than 5 hours/week'),
        ('medium', '5-10 hours/week'),
        ('high', 'More than 10 hours/week'),
    ])
    difficulty_preference = models.CharField(max_length=50, choices=[
        ('beginner', 'Beginner'),
        ('intermediate', 'Intermediate'),
        ('advanced', 'Advanced'),
    ])
    
    def __str__(self):
        return f"{self.user.username}'s preferences"
```

### courses/models.py
```python
from django.db import models

class Category(models.Model):
    name = models.CharField(max_length=100)
    description = models.TextField(blank=True)
    
    def __str__(self):
        return self.name
    
    class Meta:
        verbose_name_plural = "Categories"

class Course(models.Model):
    title = models.CharField(max_length=200)
    description = models.TextField()
    image = models.ImageField(upload_to='course_images/', null=True, blank=True)
    instructor = models.CharField(max_length=100)
    duration = models.IntegerField(help_text="Duration in hours")
    categories = models.ManyToManyField(Category, related_name='courses')
    difficulty_level = models.CharField(max_length=50, choices=[
        ('beginner', 'Beginner'),
        ('intermediate', 'Intermediate'),
        ('advanced', 'Advanced'),
    ])
    learning_style = models.CharField(max_length=50, choices=[
        ('visual', 'Visual'),
        ('auditory', 'Auditory'),
        ('reading', 'Reading'),
        ('kinesthetic', 'Kinesthetic'),
    ])
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    def __str__(self):
        return self.title

class UserCourseInteraction(models.Model):
    user = models.ForeignKey('users.User', on_delete=models.CASCADE)
    course = models.ForeignKey(Course, on_delete=models.CASCADE)
    rating = models.IntegerField(null=True, blank=True)
    is_bookmarked = models.BooleanField(default=False)
    is_enrolled = models.BooleanField(default=False)
    progress = models.IntegerField(default=0, help_text="Progress percentage")
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    def __str__(self):
        return f"{self.user.username} - {self.course.title}"
```

### recommendations/models.py
```python
from django.db import models

class AssessmentQuestion(models.Model):
    text = models.CharField(max_length=255)
    order = models.IntegerField(default=0)
    
    def __str__(self):
        return self.text

class AssessmentOption(models.Model):
    question = models.ForeignKey(AssessmentQuestion, on_delete=models.CASCADE, related_name='options')
    text = models.CharField(max_length=255)
    
    def __str__(self):
        return self.text

class UserAssessmentResponse(models.Model):
    user = models.ForeignKey('users.User', on_delete=models.CASCADE)
    question = models.ForeignKey(AssessmentQuestion, on_delete=models.CASCADE)
    selected_option = models.ForeignKey(AssessmentOption, on_delete=models.CASCADE)
    created_at = models.DateTimeField(auto_now_add=True)
    
    def __str__(self):
        return f"{self.user.username} - {self.question.text}"

class CourseRecommendation(models.Model):
    user = models.ForeignKey('users.User', on_delete=models.CASCADE)
    course = models.ForeignKey('courses.Course', on_delete=models.CASCADE)
    score = models.FloatField()
    reason = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    
    def __str__(self):
        return f"{self.user.username} - {self.course.title} ({self.score})"
```

## API Views

### users/views.py
```python
from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated, AllowAny
from .models import User, UserPreference
from .serializers import UserSerializer, UserPreferenceSerializer

class UserViewSet(viewsets.ModelViewSet):
    queryset = User.objects.all()
    serializer_class = UserSerializer
    
    def get_permissions(self):
        if self.action == 'create':
            return [AllowAny()]
        return [IsAuthenticated()]
    
    @action(detail=False, methods=['get'])
    def me(self, request):
        serializer = self.get_serializer(request.user)
        return Response(serializer.data)

class UserPreferenceViewSet(viewsets.ModelViewSet):
    queryset = UserPreference.objects.all()
    serializer_class = UserPreferenceSerializer
    permission_classes = [IsAuthenticated]
    
    def get_queryset(self):
        """
        Return a queryset of preferences filtered by the current authenticated user.
        
        This ensures users can only view their own preferences.
        """
        return UserPreference.objects.filter(user=self.request.user)
```

### courses/views.py
```python
from rest_framework import viewsets, filters
from rest_framework.permissions import IsAuthenticated, AllowAny
from .models import Course, Category, UserCourseInteraction
from .serializers import CourseSerializer, CategorySerializer, UserCourseInteractionSerializer

class CourseViewSet(viewsets.ModelViewSet):
    queryset = Course.objects.all()
    serializer_class = CourseSerializer
    permission_classes = [AllowAny]
    filter_backends = [filters.SearchFilter]
    search_fields = ['title', 'description', 'categories__name']

class CategoryViewSet(viewsets.ModelViewSet):
    queryset = Category.objects.all()
    serializer_class = CategorySerializer
    permission_classes = [AllowAny]

class UserCourseInteractionViewSet(viewsets.ModelViewSet):
    queryset = UserCourseInteraction.objects.all()
    serializer_class = UserCourseInteractionSerializer
    permission_classes = [IsAuthenticated]
    
    def get_queryset(self):
        """
        Return a queryset of course interactions filtered by the current authenticated user.
        
        This ensures users can only access their own course interactions.
        """
        return UserCourseInteraction.objects.filter(user=self.request.user)
```

### recommendations/views.py
```python
from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from .models import AssessmentQuestion, AssessmentOption, UserAssessmentResponse, CourseRecommendation
from .serializers import (
    AssessmentQuestionSerializer, AssessmentOptionSerializer, 
    UserAssessmentResponseSerializer, CourseRecommendationSerializer
)
from .algorithms import generate_recommendations

class AssessmentQuestionViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = AssessmentQuestion.objects.all().order_by('order')
    serializer_class = AssessmentQuestionSerializer
    permission_classes = [IsAuthenticated]

class UserAssessmentResponseViewSet(viewsets.ModelViewSet):
    queryset = UserAssessmentResponse.objects.all()
    serializer_class = UserAssessmentResponseSerializer
    permission_classes = [IsAuthenticated]
    
    def get_queryset(self):
        """
        Return a queryset of assessment responses filtered by the current authenticated user.
        
        This ensures users can only access their own assessment responses.
        """
        return UserAssessmentResponse.objects.filter(user=self.request.user)
    
    def create(self, request, *args, **kwargs):
        # Handle bulk create for assessment responses
        responses_data = request.data
        if not isinstance(responses_data, list):
            responses_data = [responses_data]
            
        created_responses = []
        for response_data in responses_data:
            response_data['user'] = request.user.id
            serializer = self.get_serializer(data=response_data)
            serializer.is_valid(raise_exception=True)
            self.perform_create(serializer)
            created_responses.append(serializer.data)
        
        # Generate recommendations after assessment completion
        generate_recommendations(request.user)
        
        return Response(created_responses, status=status.HTTP_201_CREATED)

class CourseRecommendationViewSet(viewsets.ReadOnlyModelViewSet):
    serializer_class = CourseRecommendationSerializer
    permission_classes = [IsAuthenticated]
    
    def get_queryset(self):
        """
        Return a queryset of course recommendations filtered by the current authenticated user.
        
        This ensures users can only view recommendations generated for them.
        """
        return CourseRecommendation.objects.filter(user=self.request.user).order_by('-score')
```

## AI Recommendation Algorithm

### recommendations/algorithms.py
```python
import numpy as np
from sklearn.metrics.pairwise import cosine_similarity
from users.models import User, UserPreference
from courses.models import Course, UserCourseInteraction
from .models import UserAssessmentResponse, CourseRecommendation

def generate_recommendations(user):
    """Generate course recommendations for a user based on their preferences and assessment responses"""
    # Clear existing recommendations
    CourseRecommendation.objects.filter(user=user).delete()
    
    # Get user preferences and assessment responses
    try:
        preferences = UserPreference.objects.get(user=user)
    except UserPreference.DoesNotExist:
        preferences = None
    
    responses = UserAssessmentResponse.objects.filter(user=user)
    
    # Prepare user vector 
    user_vector = prepare_user_vector(user, preferences, responses)
    
    # Get all courses and prepare course vectors
    courses = Course.objects.all()
    course_vectors = {}
    
    for course in courses:
        course_vectors[course.id] = prepare_course_vector(course)
    
    # Calculate similarity scores
    recommendations = []
    for course_id, course_vector in course_vectors.items():
        course = Course.objects.get(id=course_id)
        
        # Skip courses user is already enrolled in
        if UserCourseInteraction.objects.filter(user=user, course=course, is_enrolled=True).exists():
            continue
        
        # Calculate similarity score
        similarity = calculate_similarity(user_vector, course_vector)
        
        # Create reason text
        reason = generate_recommendation_reason(user, course, similarity)
        
        # Create recommendation
        CourseRecommendation.objects.create(
            user=user,
            course=course,
            score=similarity,
            reason=reason
        )
    
    return CourseRecommendation.objects.filter(user=user).order_by('-score')

def prepare_user_vector(user, preferences, responses):
    """Convert user preferences and responses to a feature vector"""
    # This is a simplified version - in a real system you would have
    # more sophisticated feature engineering
    vector = {}
    
    # Add preference features
    if preferences:
        vector['learning_style'] = preferences.learning_style
        vector['time_availability'] = preferences.time_availability
        vector['difficulty_preference'] = preferences.difficulty_preference
    
    # Add assessment response features
    for response in responses:
        question_key = f"q_{response.question.id}"
        vector[question_key] = response.selected_option.text
    
    # Add user interests
    for interest in user.interests.all():
        vector[f"interest_{interest.id}"] = 1
    
    return vector

def prepare_course_vector(course):
    """Convert course attributes to a feature vector"""
    vector = {}
    
    # Basic course features
    vector['learning_style'] = course.learning_style
    vector['difficulty_level'] = course.difficulty_level
    
    # Course categories
    for category in course.categories.all():
        vector[f"interest_{category.id}"] = 1
    
    return vector

def calculate_similarity(user_vector, course_vector):
    """Calculate similarity between user and course vectors
    
    In a real system, you would implement more sophisticated similarity metrics
    """
    # Simple similarity calculation based on matching features
    matching_features = 0
    total_features = 0
    
    for key, value in user_vector.items():
        if key in course_vector and course_vector[key] == value:
            matching_features += 1
        total_features += 1
    
    for key in course_vector.keys():
        if key not in user_vector:
            total_features += 1
    
    return matching_features / total_features if total_features > 0 else 0

def generate_recommendation_reason(user, course, similarity):
    """Generate a human-readable reason for a course recommendation"""
    reasons = []
    
    # Add difficulty level reason
    try:
        preferences = UserPreference.objects.get(user=user)
        if preferences.difficulty_preference == course.difficulty_level:
            reasons.append(f"This course matches your preferred difficulty level ({course.get_difficulty_level_display()}).")
    except UserPreference.DoesNotExist:
        pass
    
    # Add category match reason
    user_interests = set(user.interests.values_list('id', flat=True))
    course_categories = set(course.categories.values_list('id', flat=True))
    matching_categories = user_interests.intersection(course_categories)
    
    if matching_categories:
        category_names = ", ".join([c.name for c in course.categories.filter(id__in=matching_categories)])
        reasons.append(f"This course covers topics you're interested in: {category_names}.")
    
    # Add learning style reason
    try:
        preferences = UserPreference.objects.get(user=user)
        if preferences.learning_style == course.learning_style:
            reasons.append(f"This course uses your preferred learning style ({course.get_learning_style_display()}).")
    except UserPreference.DoesNotExist:
        pass
    
    # Add generic reason if no specific reasons
    if not reasons:
        reasons.append(f"This course has a {int(similarity * 100)}% match with your profile.")
    
    return " ".join(reasons)
```

## Connecting React to Django Backend

In your React frontend, you'd use API calls like this:

```javascript
// Example API call to get recommended courses
const fetchRecommendedCourses = async () => {
  const response = await fetch('http://localhost:8000/api/recommendations/courses/', {
    headers: {
      'Authorization': `Bearer ${localStorage.getItem('token')}`,
    },
  });
  
  if (!response.ok) {
    throw new Error('Failed to fetch recommendations');
  }
  
  return response.json();
};

// Example API call to submit assessment answers
const submitAssessment = async (responses) => {
  const response = await fetch('http://localhost:8000/api/recommendations/responses/', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${localStorage.getItem('token')}`,
    },
    body: JSON.stringify(responses),
  });
  
  if (!response.ok) {
    throw new Error('Failed to submit assessment');
  }
  
  return response.json();
};
```

## Running the Django Backend

```bash
# Install all packages first
pip install -r requirements.txt

# Create migrations and apply them
python manage.py makemigrations
python manage.py migrate

# Create a superuser
python manage.py createsuperuser

# Run the server on a specific port
python manage.py runserver 8080
```

### Setting up URLs

Be sure to set up the correct URL patterns in your Django project:

#### course_project/urls.py
```python
from django.contrib import admin
from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/users/', include('users.urls')),
    path('api/courses/', include('courses.urls')),
    path('api/recommendations/', include('recommendations.urls')),
]

if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
```

#### users/urls.py
```python
from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import UserViewSet, UserPreferenceViewSet

router = DefaultRouter()
router.register(r'', UserViewSet)
router.register(r'preferences', UserPreferenceViewSet)

urlpatterns = [
    path('', include(router.urls)),
]
```

#### courses/urls.py
```python
from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import CourseViewSet, CategoryViewSet, UserCourseInteractionViewSet

router = DefaultRouter()
router.register(r'', CourseViewSet)
router.register(r'categories', CategoryViewSet)
router.register(r'interactions', UserCourseInteractionViewSet)

urlpatterns = [
    path('', include(router.urls)),
]
```

#### recommendations/urls.py
```python
from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import AssessmentQuestionViewSet, UserAssessmentResponseViewSet, CourseRecommendationViewSet

router = DefaultRouter()
router.register(r'questions', AssessmentQuestionViewSet)
router.register(r'responses', UserAssessmentResponseViewSet)
router.register(r'courses', CourseRecommendationViewSet, basename='recommendation')

urlpatterns = [
    path('', include(router.urls)),
]
```

## Common Errors and Solutions

### Module Not Found Errors

If you see errors like `ModuleNotFoundError: No module named 'X'`, install the missing package:

```bash
pip install X
```

For specific errors:

1. **sklearn not found**: `pip install scikit-learn`
2. **pandas not found**: `pip install pandas`
3. **numpy not found**: `pip install numpy`

### Circular Import Issues

If you get an error like `ImportError: cannot import name 'X' from partially initialized module 'Y'`, you have a circular import problem. To fix it:

1. Identify the circular dependency (two modules importing each other)
2. Refactor one of the modules to break the cycle
3. Move the problematic import into a function where it's needed
4. Use Django's `apps.get_model()` to get models instead of direct imports

Example fix for circular import:
```python
# Before (circular import)
# models.py imports views.py, which imports models.py

# After (fixed)
def some_function():
    # Only import inside the function where it's needed
    from .views import SomeViewClass
    # Use the import here
```

### Database Connection Issues

If Django can't connect to PostgreSQL:

1. Make sure PostgreSQL is installed and running
2. Verify the database exists: `createdb course_selection_db`
3. Check your credentials in settings.py
4. Try using SQLite instead for development

### Migration Issues

If migrations fail:

1. Delete all files in the migrations folder except `__init__.py`
2. Run `python manage.py makemigrations` again
3. Then run `python manage.py migrate`
