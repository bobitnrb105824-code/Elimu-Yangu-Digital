# ussd_views.py (Simplified logic)

from django.http import HttpResponse
from django.views.decorators.csrf import csrf_exempt
import json

@csrf_exempt
def ussd_endpoint(request):
    if request.method == 'POST':
        # Parse input from Africa'sTalking
        text = request.POST.get('text', '')
        phone = request.POST.get('phoneNumber', '') # e.g., +2547...
        
        # Simple Menu State Machine
        if text == '':
            # Main Menu
            response = "CON Welcome to NPK.\n1. Check My Grades\n2. Next Lesson Topic\n3. Exit"
        elif text == '1':
            # Fetch Grade Logic
            grade = "Your last Math score: 78%"
            response = "END " + grade
        else:
            response = "END Thank you for using NPK."
            
        return HttpResponse(response, content_type='text/plain')