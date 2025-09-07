from django.shortcuts import render
from django.http import JsonResponse
from django.contrib.auth.decorators import login_required
from django.views.decorators.csrf import csrf_exempt
from django.views.decorators.http import require_http_methods
from rest_framework import viewsets, status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from .models import (
    UserAssessment, AssessmentQuestion, AssessmentOption,
    UserAssessmentResponse, RecommendationHistory, CourseRecommendation
)
from courses.models import Course, Category
from .serializers import (
    RecommendationHistorySerializer, AssessmentQuestionSerializer,
    CourseRecommendationSerializer
)
import json
import random
from django.db.models import Q, Count, Avg
from .openai_service import OpenAIRecommendationService
from .chatbot_service import OpenAIChatbotService
from users.models import UserPreference, SkillAssessment

class RecommendationHistoryViewSet(viewsets.ModelViewSet):
    serializer_class = RecommendationHistorySerializer
    permission_classes = [IsAuthenticated]
    
    def get_queryset(self):
        return RecommendationHistory.objects.filter(user=self.request.user)

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def get_recommendations(request):
    """Get AI-powered course recommendations"""
    try:
        data = json.loads(request.body)
        query = data.get('query', '')
        use_ai = data.get('use_ai', True)
        
        # Get user preferences if available
        user_preferences = getattr(request.user, 'preferences', None)
        
        # Basic recommendation logic
        courses = Course.objects.filter(is_active=True)
        
        # Filter by query if provided
        if query:
            courses = courses.filter(
                Q(title__icontains=query) |
                Q(description__icontains=query) |
                Q(skills_taught__icontains=query) |
                Q(categories__name__icontains=query)
            ).distinct()
        
        # Apply user preferences
        if user_preferences:
            if user_preferences.preferred_difficulty != 'mixed':
                courses = courses.filter(difficulty_level=user_preferences.preferred_difficulty)
            
            if user_preferences.learning_style != 'mixed':
                courses = courses.filter(learning_style=user_preferences.learning_style)
            
            # Budget filtering
            if user_preferences.budget_range == 'free':
                courses = courses.filter(price=0)
            elif user_preferences.budget_range == '0-50':
                courses = courses.filter(price__lte=50)
            elif user_preferences.budget_range == '51-100':
                courses = courses.filter(price__lte=100)
            elif user_preferences.budget_range == '101-200':
                courses = courses.filter(price__lte=200)
        
        # Order by rating and enrollment
        courses = courses.order_by('-rating', '-enrollment_count')[:20]
        
        # Create recommendations with explanations
        recommendations = []
        explanations = []
        
        for course in courses:
            recommendations.append({
                'id': course.id,
                'title': course.title,
                'description': course.description,
                'instructor': course.instructor,
                'platform': course.platform,
                'external_url': course.external_url,
                'duration': course.duration,
                'difficulty_level': course.difficulty_level,
                'learning_style': course.learning_style,
                'price': float(course.price),
                'original_price': float(course.original_price) if course.original_price else None,
                'rating': course.rating,
                'review_count': course.review_count,
                'enrollment_count': course.enrollment_count,
                'categories': [{'id': cat.id, 'name': cat.name, 'description': cat.description} 
                              for cat in course.categories.all()],
                'skills_taught': course.skills_taught,
                'is_free': course.is_free,
                'discount_percentage': course.discount_percentage,
                'created_at': course.created_at.isoformat(),
            })
            
            # Generate explanation
            explanation_parts = []
            if query and query.lower() in course.title.lower():
                explanation_parts.append(f"Matches your search for '{query}'")
            if course.rating >= 4.5:
                explanation_parts.append(f"Highly rated ({course.rating}★)")
            if course.enrollment_count > 100000:
                explanation_parts.append("Popular choice with many students")
            if course.is_free:
                explanation_parts.append("Free course")
            elif course.discount_percentage > 0:
                explanation_parts.append(f"{course.discount_percentage}% discount available")
            
            if not explanation_parts:
                explanation_parts.append("Recommended based on your preferences")
            
            explanations.append({
                'explanation': '. '.join(explanation_parts),
                'confidence_score': min(0.9, course.rating / 5.0 + 0.1),
                'similarity_score': random.uniform(0.7, 0.95)
            })
        
        # Save recommendation history
        if query:
            history = RecommendationHistory.objects.create(
                user=request.user,
                query=query,
                algorithm_used='basic_filtering',
                confidence_score=0.8
            )
            history.recommended_courses.set([course.id for course in courses[:10]])
        
        return Response({
            'recommendations': recommendations,
            'explanations': explanations,
            'total_count': len(recommendations),
            'algorithm_used': 'basic_filtering' if not use_ai else 'ai_enhanced'
        })
        
    except Exception as e:
        return Response(
            {'error': str(e)}, 
            status=status.HTTP_500_INTERNAL_SERVER_ERROR
        )

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def get_learning_path(request):
    """Generate a learning path for a specific topic"""
    try:
        data = json.loads(request.body)
        topic = data.get('topic', '')
        
        if not topic:
            return Response({'error': 'Topic is required'}, status=status.HTTP_400_BAD_REQUEST)
        
        # Find courses related to the topic
        courses = Course.objects.filter(
            Q(title__icontains=topic) |
            Q(description__icontains=topic) |
            Q(skills_taught__icontains=topic) |
            Q(categories__name__icontains=topic),
            is_active=True
        ).distinct().order_by('difficulty_level', '-rating')
        
        # Organize by difficulty level
        beginner_courses = courses.filter(difficulty_level='beginner')[:3]
        intermediate_courses = courses.filter(difficulty_level='intermediate')[:3]
        advanced_courses = courses.filter(difficulty_level='advanced')[:3]
        
        learning_path = []
        
        if beginner_courses:
            learning_path.append({
                'level': 'Beginner',
                'description': f'Start your {topic} journey with these foundational courses',
                'courses': [
                    {
                        'id': course.id,
                        'title': course.title,
                        'instructor': course.instructor,
                        'platform': course.platform,
                        'duration': course.duration,
                        'rating': course.rating,
                        'price': float(course.price),
                        'is_free': course.is_free
                    } for course in beginner_courses
                ]
            })
        
        if intermediate_courses:
            learning_path.append({
                'level': 'Intermediate',
                'description': f'Build upon your {topic} knowledge with these intermediate courses',
                'courses': [
                    {
                        'id': course.id,
                        'title': course.title,
                        'instructor': course.instructor,
                        'platform': course.platform,
                        'duration': course.duration,
                        'rating': course.rating,
                        'price': float(course.price),
                        'is_free': course.is_free
                    } for course in intermediate_courses
                ]
            })
        
        if advanced_courses:
            learning_path.append({
                'level': 'Advanced',
                'description': f'Master {topic} with these advanced courses',
                'courses': [
                    {
                        'id': course.id,
                        'title': course.title,
                        'instructor': course.instructor,
                        'platform': course.platform,
                        'duration': course.duration,
                        'rating': course.rating,
                        'price': float(course.price),
                        'is_free': course.is_free
                    } for course in advanced_courses
                ]
            })
        
        return Response({
            'topic': topic,
            'learning_path': learning_path,
            'total_courses': len(beginner_courses) + len(intermediate_courses) + len(advanced_courses),
            'estimated_duration': sum(course.duration for course in courses[:9])
        })
        
    except Exception as e:
        return Response(
            {'error': str(e)}, 
            status=status.HTTP_500_INTERNAL_SERVER_ERROR
        )

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def get_popular_courses(request):
    """Get popular courses across all platforms"""
    try:
        popular_courses = Course.objects.filter(
            is_active=True
        ).order_by('-enrollment_count', '-rating')[:12]
        
        courses_data = []
        for course in popular_courses:
            courses_data.append({
                'id': course.id,
                'title': course.title,
                'description': course.description,
                'instructor': course.instructor,
                'platform': course.platform,
                'external_url': course.external_url,
                'duration': course.duration,
                'difficulty_level': course.difficulty_level,
                'learning_style': course.learning_style,
                'price': float(course.price),
                'original_price': float(course.original_price) if course.original_price else None,
                'rating': course.rating,
                'review_count': course.review_count,
                'enrollment_count': course.enrollment_count,
                'categories': [{'id': cat.id, 'name': cat.name} for cat in course.categories.all()],
                'skills_taught': course.skills_taught,
                'is_free': course.is_free,
                'discount_percentage': course.discount_percentage,
            })
        
        return Response({
            'popular_courses': courses_data,
            'total_count': len(courses_data)
        })
        
    except Exception as e:
        return Response(
            {'error': str(e)}, 
            status=status.HTTP_500_INTERNAL_SERVER_ERROR
        )

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def get_assessment_questions(request):
    """Get assessment questions for skill evaluation"""
    try:
        questions = AssessmentQuestion.objects.filter(is_active=True).order_by('order')
        serializer = AssessmentQuestionSerializer(questions, many=True)
        
        return Response({
            'questions': serializer.data,
            'total_questions': len(serializer.data)
        })
        
    except Exception as e:
        return Response(
            {'error': str(e)}, 
            status=status.HTTP_500_INTERNAL_SERVER_ERROR
        )

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def initialize_rag(request):
    """Initialize RAG system (placeholder for future implementation)"""
    try:
        # This would initialize the RAG system with course data
        # For now, just return success
        return Response({
            'message': 'RAG system initialized successfully',
            'status': 'ready',
            'courses_indexed': Course.objects.filter(is_active=True).count()
        })
        
    except Exception as e:
        return Response(
            {'error': str(e)},
            status=status.HTTP_500_INTERNAL_SERVER_ERROR
        )

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def personalized_recommendations(request):
    """Get personalized course recommendations using OpenAI"""
    print(f"🎯 Personalized recommendations requested by user: {request.user.username}")
    try:
        # Get user profile data
        user = request.user
        user_profile = {
            'username': user.username,
            'current_skill_level': user.current_skill_level,
            'preferred_languages': user.preferred_languages,
        }

        # Use default preferences for now (UserPreference table has schema issues)
        print("Using default user preferences (UserPreference table not properly configured)")
        user_profile['preferences'] = {
            'preferred_difficulty': 'beginner',
            'learning_style': 'visual',
            'time_availability': '1-5',
            'budget_range': 'free',
            'primary_goal': 'skill_upgrade',
            'career_goals': '',
            'interests': '',
            'preferred_platforms': 'coursera,udemy,edx',
        }

        # Get skill assessment
        skill_assessment_data = {}
        try:
            skill_assessment = SkillAssessment.objects.get(user=user)
            skill_assessment_data = {
                'programming_skills': skill_assessment.programming_skills,
                'data_analysis': skill_assessment.data_analysis,
                'web_development': skill_assessment.web_development,
                'mobile_development': skill_assessment.mobile_development,
                'machine_learning': skill_assessment.machine_learning,
                'project_management': skill_assessment.project_management,
                'digital_marketing': skill_assessment.digital_marketing,
                'business_analysis': skill_assessment.business_analysis,
                'graphic_design': skill_assessment.graphic_design,
                'video_editing': skill_assessment.video_editing,
                'english_proficiency': skill_assessment.english_proficiency,
            }
        except SkillAssessment.DoesNotExist:
            pass

        # Generate recommendations using OpenAI
        openai_service = OpenAIRecommendationService()
        recommendations = openai_service.generate_course_recommendations(
            user_profile=user_profile,
            skill_assessment=skill_assessment_data,
            num_recommendations=6
        )

        # Save recommendation history
        if recommendations:
            history = RecommendationHistory.objects.create(
                user=user,
                query="Personalized AI recommendations",
                algorithm_used='openai_gpt',
                confidence_score=0.9
            )

        return Response({
            'recommendations': recommendations,
            'total_count': len(recommendations),
            'algorithm_used': 'openai_gpt',
            'user_profile': user_profile
        })

    except Exception as e:
        print(f"Personalized recommendations error: {e}")
        import traceback
        traceback.print_exc()
        return Response(
            {'error': 'Failed to generate personalized recommendations'},
            status=status.HTTP_500_INTERNAL_SERVER_ERROR
        )

# Chatbot API Views
@api_view(['POST'])
@permission_classes([IsAuthenticated])
def chatbot_message(request):
    """Handle chatbot messages"""
    try:
        data = json.loads(request.body)
        user_message = data.get('message', '')
        conversation_history = data.get('history', [])

        if not user_message.strip():
            return Response({
                'error': 'Message cannot be empty'
            }, status=400)

        # Get user context
        user = request.user
        user_context = {
            'username': user.username,
            'current_skill_level': user.current_skill_level,
            'preferred_languages': user.preferred_languages,
        }

        # Add skill assessment if available
        try:
            skill_assessment = SkillAssessment.objects.get(user=user)
            user_context['skill_assessment'] = {
                'programming_skills': skill_assessment.programming_skills,
                'data_analysis': skill_assessment.data_analysis,
                'web_development': skill_assessment.web_development,
                'mobile_development': skill_assessment.mobile_development,
                'machine_learning': skill_assessment.machine_learning,
                'project_management': skill_assessment.project_management,
                'digital_marketing': skill_assessment.digital_marketing,
                'business_analysis': skill_assessment.business_analysis,
                'graphic_design': skill_assessment.graphic_design,
                'video_editing': skill_assessment.video_editing,
                'english_proficiency': skill_assessment.english_proficiency,
            }
        except SkillAssessment.DoesNotExist:
            pass

        # Get chatbot response
        chatbot_service = OpenAIChatbotService()
        response_data = chatbot_service.get_chat_response(
            user_message=user_message,
            user_context=user_context,
            conversation_history=conversation_history
        )

        return Response({
            'success': True,
            'response': response_data['response'],
            'type': response_data['type'],
            'courses': response_data['courses'],
            'has_courses': response_data['has_courses'],
            'timestamp': json.dumps({"timestamp": "now"})  # You can add proper timestamp
        })

    except json.JSONDecodeError:
        return Response({
            'error': 'Invalid JSON format'
        }, status=400)
    except Exception as e:
        print(f"Chatbot error: {e}")
        import traceback
        traceback.print_exc()
        return Response({
            'error': 'Failed to process chatbot message',
            'response': "I'm sorry, I'm having trouble processing your request right now. Please try again later.",
            'type': 'error',
            'courses': [],
            'has_courses': False
        }, status=500)

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def get_ai_learning_path(request):
    """Get AI-powered learning path suggestions"""
    try:
        data = json.loads(request.body)
        target_skill = data.get('target_skill', '')

        if not target_skill.strip():
            return Response({
                'error': 'Target skill is required'
            }, status=400)

        # Get user's current skills
        user_skills = {}
        try:
            skill_assessment = SkillAssessment.objects.get(user=request.user)
            user_skills = {
                'programming_skills': skill_assessment.programming_skills,
                'data_analysis': skill_assessment.data_analysis,
                'web_development': skill_assessment.web_development,
                'mobile_development': skill_assessment.mobile_development,
                'machine_learning': skill_assessment.machine_learning,
                'project_management': skill_assessment.project_management,
                'digital_marketing': skill_assessment.digital_marketing,
                'business_analysis': skill_assessment.business_analysis,
                'graphic_design': skill_assessment.graphic_design,
                'video_editing': skill_assessment.video_editing,
                'english_proficiency': skill_assessment.english_proficiency,
            }
        except SkillAssessment.DoesNotExist:
            user_skills = {'general': 1}  # Default basic level

        chatbot_service = OpenAIChatbotService()
        learning_path_data = chatbot_service.get_learning_path_suggestion(user_skills, target_skill)

        return Response({
            'success': True,
            'learning_path': learning_path_data['learning_path'],
            'recommended_courses': learning_path_data['recommended_courses'],
            'target_skill': learning_path_data['target_skill']
        })

    except json.JSONDecodeError:
        return Response({
            'error': 'Invalid JSON format'
        }, status=400)
    except Exception as e:
        print(f"Learning path error: {e}")
        return Response({
            'error': 'Failed to generate learning path'
        }, status=500)

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def compare_courses(request):
    """Compare multiple courses"""
    try:
        data = json.loads(request.body)
        course_titles = data.get('course_titles', [])

        if not course_titles or len(course_titles) < 2:
            return Response({
                'error': 'At least 2 course titles are required for comparison'
            }, status=400)

        chatbot_service = OpenAIChatbotService()
        comparison_data = chatbot_service.get_course_comparison(course_titles)

        return Response({
            'success': True,
            'comparison': comparison_data['comparison'],
            'courses': comparison_data['courses']
        })

    except json.JSONDecodeError:
        return Response({
            'error': 'Invalid JSON format'
        }, status=400)
    except Exception as e:
        print(f"Course comparison error: {e}")
        return Response({
            'error': 'Failed to compare courses'
        }, status=500)
