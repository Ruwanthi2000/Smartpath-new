import numpy as np
from users.models import User, UserPreference
from courses.models import Course, UserCourseInteraction
from .models import UserAssessmentResponse, CourseRecommendation
from sklearn.decomposition import TruncatedSVD
from sklearn.feature_extraction.text import TfidfVectorizer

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
        course_vectors[course.pk] = prepare_course_vector(course)
    
    # Calculate similarity scores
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
    """Calculate similarity between user and course vectors"""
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

def collaborative_filtering_recommendations(user, courses):
    # Implement matrix factorization
    pass

def content_based_filtering(user_profile, courses):
    # Enhanced content-based filtering
    pass

def hybrid_recommendations(user):
    # Combine multiple recommendation approaches
    pass
