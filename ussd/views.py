# Prerequisites: pip install africastalking

from django.http import HttpResponse
from django.views.decorators.csrf import csrf_exempt
from django.conf import settings

# Africa's Talking Configuration
import africastalking
africastalking.initialize(settings.AFRICAS_TALKING_USERNAME, settings.AFRICAS_TALKING_API_KEY)
sms = africastalking.SMS

@csrf_exempt
def ussd_handler(request):
    if request.method != 'POST':
        return HttpResponse("Method not allowed", status=405)

    # 1. Parse incoming USSD data
    session_id = request.POST.get('sessionId', '')
    service_code = request.POST.get('serviceCode', '')
    phone_number = request.POST.get('phoneNumber', '')
    text = request.POST.get('text', '') # User input like "1*2*3"

    # 2. Process Menu Logic
    response = ""
    
    # Split input into steps (e.g., "1" -> ["1"], "1*2" -> ["1","2"])
    text_parts = text.split('*')
    
    try:
        # LEVEL 0: Main Menu
        if text == "":
            response = "CON Welcome to NPK Kenya.\n"
            response += "1. Check My Grades\n"
            response += "2. Next Lesson Topic\n"
            response += "3. Chat with OIAI\n"
            response += "4. Contact Mentor"

        # LEVEL 1: User selected an option
        elif len(text_parts) == 1:
            selection = text_parts[0]
            
            if selection == "1": # Check Grades
                # In a real app, fetch from DB here
                response = "END Your Average Score: 78%\n Maths: 82%, English: 74%"

            elif selection == "2": # Next Topic
                response = "END Next Topic: Introduction to Variables (Coding)"

            elif selection == "3": # Chat with AI (via SMS)
                response = "END Type your question and send. OIAI will reply via SMS."

            elif selection == "4": # Contact Mentor
                response = "END Your Mentor, Grace, is available on 0722-123456"
            
            else:
                response = "END Invalid selection. Dial *344# to try again."

        # LEVEL 2: Further interaction
        elif len(text_parts) == 2:
            response = "END Thank you. Your message has been sent to a mentor."

    except Exception as e:
        response = f"END Error: {str(e)}"

    return HttpResponse(response, content_type='text/plain')