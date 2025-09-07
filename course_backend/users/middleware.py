from django.utils.deprecation import MiddlewareMixin

class SessionAuthMiddleware(MiddlewareMixin):
    """
    Simple middleware for session authentication
    """
    def process_request(self, request):
        # Add any custom session handling here if needed
        return None


