"""
from django.contrib import admin
from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static
from rest_framework.schemas import get_schema_view
import os
from django.http import HttpResponse 

def index(request):
    return HttpResponse("API is running.")

urlpatterns = [
    path('', index),
    path('admin/', admin.site.urls),
    path('api/', include('users.urls')),  
    path('api/courses/', include('courses.urls')),
    path('api/recommendations/', include('recommendations.urls')),

    path('api/schema/', get_schema_view(
        title="LearnSmartly API",
        description="API for LearnSmartly platform",
        version="1.0.0"
    ), name='openapi-schema'),
]

if settings.DEBUG:
    urlpatterns += static(
        settings.STATIC_URL,
        document_root=os.path.join(settings.BASE_DIR, 'learnsmartly', 'dist', 'assets')
    )
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
"""
from django.contrib import admin
from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static
from rest_framework.schemas import get_schema_view
import os

urlpatterns = [
    # Admin
    path('admin/', admin.site.urls),

    # API endpoints
    path('api/', include('users.urls')),
    path('api/courses/', include('courses.urls')),
    path('api/recommendations/', include('recommendations.urls')),

    # API Documentation (OpenAPI / Swagger)
    path(
        'api/schema/',
        get_schema_view(
            title="LearnSmartly API",
            description="API for LearnSmartly platform",
            version="1.0.0"
        ),
        name='openapi-schema'
    ),
]

# Development-only configuration for static and media files
if settings.DEBUG:
    urlpatterns += static(
        settings.STATIC_URL,
        document_root=os.path.join(settings.BASE_DIR, 'learnsmartly', 'dist', 'assets')
    )
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
