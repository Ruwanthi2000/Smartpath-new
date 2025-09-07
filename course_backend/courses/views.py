from django.shortcuts import render, get_object_or_404
from django.http import JsonResponse
from django.contrib.auth.decorators import login_required
from django.views.decorators.csrf import csrf_exempt
from rest_framework import viewsets, status, filters
from rest_framework.decorators import api_view, permission_classes, action
from rest_framework.permissions import IsAuthenticated, AllowAny
from rest_framework.response import Response
from django_filters.rest_framework import DjangoFilterBackend
from django.db.models import Q, Count, Avg
from .models import Course, Category, UserCourseInteraction, CourseReview
from .serializers import CourseSerializer, CategorySerializer, UserCourseInteractionSerializer
from .external_api_service import ExternalCourseAPIService
import json

class CategoryViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Category.objects.all()
    serializer_class = CategorySerializer
    permission_classes = [IsAuthenticated]

class CourseViewSet(viewsets.ReadOnlyModelViewSet):
    serializer_class = CourseSerializer
    permission_classes = [IsAuthenticated]
    filter_backends = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]
    filterset_fields = ['platform', 'difficulty_level', 'learning_style', 'categories']
    search_fields = ['title', 'description', 'instructor', 'skills_taught']
    ordering_fields = ['rating', 'price', 'duration', 'enrollment_count', 'created_at']
    ordering = ['-rating', '-enrollment_count']
    
    def get_queryset(self):
        queryset = Course.objects.filter(is_active=True).prefetch_related('categories')
        
        # Custom filtering
        category = self.request.query_params.get('category', None)
        if category:
            queryset = queryset.filter(categories__name__icontains=category)
        
        difficulty = self.request.query_params.get('difficulty', None)
        if difficulty:
            queryset = queryset.filter(difficulty_level=difficulty)
        
        platform = self.request.query_params.get('platform', None)
        if platform:
            queryset = queryset.filter(platform=platform)
        
        # Price filtering
        price_range = self.request.query_params.get('price_range', None)
        if price_range == 'free':
            queryset = queryset.filter(price=0)
        elif price_range == 'paid':
            queryset = queryset.filter(price__gt=0)
        
        return queryset.distinct()
    
    @action(detail=True, methods=['post'])
    def interact(self, request, pk=None):
        """Record user interaction with a course"""
        course = self.get_object()
        interaction_type = request.data.get('interaction_type')
        
        if not interaction_type:
            return Response(
                {'error': 'interaction_type is required'}, 
                status=status.HTTP_400_BAD_REQUEST
            )
        
        interaction, created = UserCourseInteraction.objects.get_or_create(
            user=request.user,
            course=course,
            interaction_type=interaction_type,
            defaults={
                'rating': request.data.get('rating'),
                'review_text': request.data.get('review_text', ''),
                'progress_percentage': request.data.get('progress_percentage', 0)
            }
        )
        
        if not created:
            # Update existing interaction
            if 'rating' in request.data:
                interaction.rating = request.data['rating']
            if 'review_text' in request.data:
                interaction.review_text = request.data['review_text']
            if 'progress_percentage' in request.data:
                interaction.progress_percentage = request.data['progress_percentage']
            interaction.save()
        
        return Response({
            'message': f'Interaction {interaction_type} recorded successfully',
            'interaction_id': interaction.id
        })

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def get_user_interactions(request):
    """Get all user interactions with courses"""
    try:
        interactions = UserCourseInteraction.objects.filter(
            user=request.user
        ).select_related('course').order_by('-timestamp')
        
        serializer = UserCourseInteractionSerializer(interactions, many=True)
        
        return Response({
            'interactions': serializer.data,
            'total_count': len(serializer.data)
        })
        
    except Exception as e:
        return Response(
            {'error': str(e)}, 
            status=status.HTTP_500_INTERNAL_SERVER_ERROR
        )

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def interact_with_course(request, course_id):
    """Record user interaction with a specific course"""
    try:
        course = get_object_or_404(Course, id=course_id, is_active=True)
        interaction_type = request.data.get('interaction_type')
        
        if not interaction_type:
            return Response(
                {'error': 'interaction_type is required'}, 
                status=status.HTTP_400_BAD_REQUEST
            )
        
        interaction, created = UserCourseInteraction.objects.get_or_create(
            user=request.user,
            course=course,
            interaction_type=interaction_type,
            defaults={
                'rating': request.data.get('rating'),
                'review_text': request.data.get('review_text', ''),
                'progress_percentage': request.data.get('progress_percentage', 0)
            }
        )
        
        if not created:
            # Update existing interaction
            if 'rating' in request.data:
                interaction.rating = request.data['rating']
            if 'review_text' in request.data:
                interaction.review_text = request.data['review_text']
            if 'progress_percentage' in request.data:
                interaction.progress_percentage = request.data['progress_percentage']
            interaction.save()
        
        return Response({
            'message': f'Interaction {interaction_type} recorded successfully',
            'interaction_id': interaction.id,
            'course_title': course.title
        })
        
    except Exception as e:
        return Response(
            {'error': str(e)},
            status=status.HTTP_500_INTERNAL_SERVER_ERROR
        )

# External Courses API Views
@api_view(['GET'])
@permission_classes([AllowAny])
@csrf_exempt
def external_courses(request):
    """Get courses from external platforms (Coursera, Udemy, edX)"""
    try:
        query = request.GET.get('search', '')
        platform = request.GET.get('platform', '')
        limit = int(request.GET.get('limit', 10))

        api_service = ExternalCourseAPIService()

        if platform.lower() == 'coursera':
            courses = {"coursera": api_service.fetch_coursera_courses(query, limit)}
        elif platform.lower() == 'udemy':
            courses = {"udemy": api_service.fetch_udemy_courses(query, limit)}
        elif platform.lower() == 'edx':
            courses = {"edx": api_service.fetch_edx_courses(query, limit)}
        else:
            # Get from all platforms
            courses = api_service.get_all_courses(query, limit)

        return Response({
            'success': True,
            'courses': courses,
            'query': query,
            'platform': platform or 'all'
        })

    except Exception as e:
        return Response({
            'success': False,
            'error': str(e),
            'courses': {"coursera": [], "udemy": [], "edx": [], "total_count": 0}
        }, status=500)

@api_view(['GET'])
@permission_classes([AllowAny])
def course_search(request):
    """Search courses across all platforms"""
    try:
        query = request.GET.get('q', '')
        category = request.GET.get('category', '')
        level = request.GET.get('level', '')
        platform = request.GET.get('platform', '')
        limit = int(request.GET.get('limit', 20))

        if not query and not category:
            return Response({
                'success': False,
                'error': 'Please provide a search query or category'
            }, status=400)

        # Combine query and category for search
        search_term = f"{query} {category}".strip()

        api_service = ExternalCourseAPIService()
        all_courses = api_service.get_all_courses(search_term, limit // 3)

        # Filter by level if specified
        if level:
            for platform_name in all_courses:
                if platform_name != 'total_count':
                    all_courses[platform_name] = [
                        course for course in all_courses[platform_name]
                        if course.get('level', '').lower() == level.lower()
                    ]

        # Filter by platform if specified
        if platform and platform.lower() in ['coursera', 'udemy', 'edx']:
            filtered_courses = {platform.lower(): all_courses.get(platform.lower(), [])}
            filtered_courses['total_count'] = len(filtered_courses[platform.lower()])
            all_courses = filtered_courses

        return Response({
            'success': True,
            'courses': all_courses,
            'search_params': {
                'query': query,
                'category': category,
                'level': level,
                'platform': platform
            }
        })

    except Exception as e:
        return Response({
            'success': False,
            'error': str(e),
            'courses': {"coursera": [], "udemy": [], "edx": [], "total_count": 0}
        }, status=500)

@api_view(['GET'])
@permission_classes([AllowAny])
@csrf_exempt
def test_endpoint(request):
    """Test endpoint to verify API is working"""
    return Response({
        'success': True,
        'message': 'API is working!'
    })

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def skill_assessment(request):
    """
    Save user skill assessment results and automatically generate AI recommendations
    """
    try:
        if request.method == 'POST':
            assessment_data = request.data
            user = request.user

            # Validate assessment data
            if not assessment_data or len(assessment_data) == 0:
                return Response({
                    'success': False,
                    'error': 'Assessment data is required'
                }, status=status.HTTP_400_BAD_REQUEST)

            # Store assessment in session for immediate use
            request.session['skill_assessment'] = assessment_data
            request.session['assessment_completed'] = True

            # AUTOMATICALLY GENERATE AI RECOMMENDATIONS
            try:
                from .ai_recommendations import AIRecommendationEngine

                # Initialize AI engine
                ai_engine = AIRecommendationEngine()

                # Generate recommendations using RAG + LLM
                ai_result = ai_engine.analyze_skill_assessment(assessment_data)

                if ai_result['success']:
                    # Store AI recommendations in session
                    request.session['ai_recommendations'] = ai_result['recommendations']
                    request.session['ai_analysis'] = ai_result['ai_analysis']
                    request.session['skill_profile'] = ai_result['skill_profile']
                    request.session['recommendations_generated'] = True

                    return Response({
                        'success': True,
                        'message': 'Skill assessment completed and AI recommendations generated',
                        'assessment_data': assessment_data,
                        'recommendations_count': len(ai_result['recommendations']),
                        'ai_analysis_preview': ai_result['ai_analysis'][:200] + "..." if len(ai_result['ai_analysis']) > 200 else ai_result['ai_analysis']
                    }, status=status.HTTP_200_OK)
                else:
                    # Assessment saved but AI failed - still return success
                    return Response({
                        'success': True,
                        'message': 'Skill assessment saved. AI recommendations will be generated shortly.',
                        'assessment_data': assessment_data,
                        'ai_error': ai_result.get('error', 'AI processing failed')
                    }, status=status.HTTP_200_OK)

            except Exception as ai_error:
                # Assessment saved but AI failed - still return success
                return Response({
                    'success': True,
                    'message': 'Skill assessment saved. AI recommendations will be generated shortly.',
                    'assessment_data': assessment_data,
                    'ai_error': str(ai_error)
                }, status=status.HTTP_200_OK)

    except Exception as e:
        return Response({
            'success': False,
            'error': str(e)
        }, status=status.HTTP_500_INTERNAL_SERVER_ERROR)

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def get_skill_assessment(request):
    """
    Get user's skill assessment results
    """
    try:
        assessment_data = request.session.get('skill_assessment', {})
        assessment_completed = request.session.get('assessment_completed', False)

        return Response({
            'success': True,
            'assessment_completed': assessment_completed,
            'assessment_data': assessment_data
        }, status=status.HTTP_200_OK)

    except Exception as e:
        return Response({
            'success': False,
            'error': str(e)
        }, status=status.HTTP_500_INTERNAL_SERVER_ERROR)

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def ai_recommendations(request):
    """
    Get AI-powered course recommendations based on user's skill assessment
    """
    try:
        # Check if user has completed skill assessment
        assessment_completed = request.session.get('assessment_completed', False)
        recommendations_generated = request.session.get('recommendations_generated', False)

        if not assessment_completed:
            return Response({
                'success': False,
                'error': 'Please complete skill assessment first',
                'assessment_required': True
            }, status=status.HTTP_400_BAD_REQUEST)

        # If recommendations already generated, return them
        if recommendations_generated:
            stored_recommendations = request.session.get('ai_recommendations', [])
            stored_analysis = request.session.get('ai_analysis', '')
            stored_profile = request.session.get('skill_profile', {})

            return Response({
                'success': True,
                'recommendations': stored_recommendations,
                'ai_analysis': stored_analysis,
                'skill_profile': stored_profile,
                'from_cache': True
            }, status=status.HTTP_200_OK)

        # If not generated yet, generate now
        assessment_data = request.session.get('skill_assessment', {})

        if not assessment_data:
            return Response({
                'success': False,
                'error': 'Assessment data not found. Please retake the assessment.',
                'assessment_required': True
            }, status=status.HTTP_400_BAD_REQUEST)

        # Import AI recommendation engine
        from .ai_recommendations import AIRecommendationEngine

        # Generate AI recommendations using RAG + LLM
        ai_engine = AIRecommendationEngine()
        result = ai_engine.analyze_skill_assessment(assessment_data)

        if result['success']:
            # Store results in session for future use
            request.session['ai_recommendations'] = result['recommendations']
            request.session['ai_analysis'] = result['ai_analysis']
            request.session['skill_profile'] = result['skill_profile']
            request.session['recommendations_generated'] = True

            return Response({
                'success': True,
                'recommendations': result['recommendations'],
                'ai_analysis': result['ai_analysis'],
                'skill_profile': result['skill_profile'],
                'from_cache': False
            }, status=status.HTTP_200_OK)
        else:
            return Response({
                'success': False,
                'error': result.get('error', 'Failed to generate recommendations')
            }, status=status.HTTP_500_INTERNAL_SERVER_ERROR)

    except Exception as e:
        return Response({
            'success': False,
            'error': str(e)
        }, status=status.HTTP_500_INTERNAL_SERVER_ERROR)
