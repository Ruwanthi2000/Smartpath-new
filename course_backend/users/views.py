import json
from django.contrib.auth import authenticate, login, logout, get_user_model
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from rest_framework.decorators import api_view, permission_classes, action
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework import viewsets, status
from rest_framework.response import Response
from .models import UserPreference, SkillAssessment
from .serializers import UserSerializer, UserPreferenceSerializer, SkillAssessmentSerializer

User = get_user_model()

class UserViewSet(viewsets.ModelViewSet):
    serializer_class = UserSerializer
    permission_classes = [IsAuthenticated]
    
    def get_queryset(self):
        return User.objects.filter(id=self.request.user.id)
    
    @action(detail=False, methods=['get', 'patch'])
    def me(self, request):
        """Get or update current user profile"""
        if request.method == 'GET':
            serializer = self.get_serializer(request.user)
            return Response(serializer.data)
        elif request.method == 'PATCH':
            serializer = self.get_serializer(request.user, data=request.data, partial=True)
            if serializer.is_valid():
                serializer.save()
                return Response(serializer.data)
            return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

class UserPreferenceViewSet(viewsets.ModelViewSet):
    serializer_class = UserPreferenceSerializer
    permission_classes = [IsAuthenticated]
    
    def get_queryset(self):
        return UserPreference.objects.filter(user=self.request.user)
    
    def perform_create(self, serializer):
        serializer.save(user=self.request.user)

@api_view(['POST'])
@permission_classes([AllowAny])
@csrf_exempt
def register_user(request):
    """Register a new user"""
    try:
        data = json.loads(request.body)
        print(f"Registration data received: {data}")  # Debug log
        
        # Validate required fields
        required_fields = ['username', 'email', 'password']
        for field in required_fields:
            if not data.get(field):
                return JsonResponse({'error': f'{field} is required'}, status=400)
        
        # Check if user already exists
        if User.objects.filter(username=data['username']).exists():
            return JsonResponse({'error': 'Username already exists'}, status=400)
        
        if User.objects.filter(email=data['email']).exists():
            return JsonResponse({'error': 'Email already exists'}, status=400)
        
        # Create user
        user = User.objects.create_user(
            username=data['username'],
            email=data['email'],
            password=data['password']
        )
        
        print(f"User created successfully: {user.username}")  # Debug log
        
        return JsonResponse({
            'message': 'User registered successfully',
            'user_id': user.id,
            'username': user.username
        })
        
    except json.JSONDecodeError as e:
        print(f"JSON decode error: {e}")
        return JsonResponse({'error': 'Invalid JSON data'}, status=400)
    except Exception as e:
        print(f"Registration error: {e}")
        import traceback
        traceback.print_exc()
        return JsonResponse({'error': 'Registration failed. Please try again.'}, status=500)

@api_view(['POST'])
@permission_classes([AllowAny])
@csrf_exempt
def login_user(request):
    """Login user"""
    try:
        data = json.loads(request.body)
        username = data.get('username')
        password = data.get('password')
        
        if not username or not password:
            return JsonResponse({'error': 'Username and password are required'}, status=400)
        
        user = authenticate(request, username=username, password=password)
        
        if user is not None:
            login(request, user)
            return JsonResponse({
                'message': 'Login successful',
                'user': {
                    'id': user.id,
                    'username': user.username,
                    'email': user.email,
                    'first_name': user.first_name,
                    'last_name': user.last_name
                }
            })
        else:
            return JsonResponse({'error': 'Invalid credentials'}, status=401)
            
    except json.JSONDecodeError:
        return JsonResponse({'error': 'Invalid JSON data'}, status=400)
    except Exception as e:
        return JsonResponse({'error': str(e)}, status=500)

@api_view(['POST'])
@permission_classes([IsAuthenticated])
@csrf_exempt
def logout_user(request):
    """Logout user"""
    try:
        logout(request)
        return JsonResponse({'message': 'Logout successful'})
    except Exception as e:
        return JsonResponse({'error': str(e)}, status=500)

@api_view(['GET'])
@permission_classes([AllowAny])
@csrf_exempt
def check_session(request):
    """Check if user session is valid"""
    try:
        if request.user.is_authenticated:
            return JsonResponse({
                'authenticated': True,
                'user': {
                    'id': request.user.id,
                    'username': request.user.username,
                    'email': request.user.email,
                    'first_name': request.user.first_name,
                    'last_name': request.user.last_name,
                    'bio': request.user.bio,
                    'profile_picture': request.user.profile_picture.url if request.user.profile_picture else None,
                    'current_skill_level': request.user.current_skill_level,
                    'preferred_languages': request.user.preferred_languages
                }
            })
        else:
            return JsonResponse({
                'authenticated': False,
                'user': None
            })
    except Exception as e:
        return JsonResponse({'error': str(e)}, status=500)

@api_view(['POST', 'GET'])
@permission_classes([IsAuthenticated])
def skill_assessment(request):
    """Handle skill assessment submission and retrieval"""
    if request.method == 'POST':
        try:
            data = json.loads(request.body)

            # Create or update skill assessment
            assessment, created = SkillAssessment.objects.get_or_create(
                user=request.user,
                defaults=data
            )

            if not created:
                # Update existing assessment
                for field, value in data.items():
                    if hasattr(assessment, field):
                        setattr(assessment, field, value)
                assessment.save()

            return JsonResponse({
                'message': 'Skill assessment saved successfully',
                'assessment_id': assessment.id
            })

        except Exception as e:
            print(f"Skill assessment error: {e}")
            return JsonResponse({'error': 'Failed to save skill assessment'}, status=500)

    elif request.method == 'GET':
        try:
            assessment = SkillAssessment.objects.get(user=request.user)
            serializer = SkillAssessmentSerializer(assessment)
            return JsonResponse(serializer.data)
        except SkillAssessment.DoesNotExist:
            return JsonResponse({'error': 'No skill assessment found'}, status=404)
