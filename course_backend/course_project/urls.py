from django.contrib import admin
from django.urls import path, include, re_path
from django.conf import settings
from django.conf.urls.static import static
from django.views.generic import TemplateView
from rest_framework.schemas import get_schema_view
import os

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/', include('users.urls')),  # Include only once here
    path('api/courses/', include('courses.urls')),
    path('api/recommendations/', include('recommendations.urls')),

    path('api/schema/', get_schema_view(
        title="LearnSmartly API",
        description="API for LearnSmartly platform",
        version="1.0.0"
    ), name='openapi-schema'),

    re_path(r'^.*$', TemplateView.as_view(template_name='index.html')),
]

if settings.DEBUG:
    urlpatterns += static(
        settings.STATIC_URL,
        document_root=os.path.join(settings.BASE_DIR, 'learnsmartly', 'dist', 'assets')
    )
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
