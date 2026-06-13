import logging
from django.utils import timezone

class AdminLoggingMiddleware:
    def __init__(self, get_response):
        self.get_response = get_response

    def __call__(self, request):
        if request.user.is_authenticated and request.user.role == 'admin':
            if request.path.startswith('/admin/'):
                logging.info(f"{request.user} visited {request.path} at {timezone.now()}")
        
        return self.get_response(request)