from django.contrib.auth import get_user_model
from django.contrib.sessions.models import Session
from django.utils import timezone
import json

User = get_user_model()

class SessionManager:
    @staticmethod
    def create_user_session(request, user):
        """Create a session for the user"""
        request.session['user_id'] = user.id
        request.session['username'] = user.username
        request.session.save()
        return request.session.session_key

    @staticmethod
    def get_user_from_session(request):
        """Get user from session"""
        user_id = request.session.get('user_id')
        if user_id:
            try:
                return User.objects.get(id=user_id)
            except User.DoesNotExist:
                return None
        return None

    @staticmethod
    def clear_user_session(request):
        """Clear user session"""
        request.session.flush()

    @staticmethod
    def is_session_valid(request):
        """Check if session is valid"""
        return 'user_id' in request.session
