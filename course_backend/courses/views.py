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
        return UserCourseInteraction.objects.filter(user=self.request.user)