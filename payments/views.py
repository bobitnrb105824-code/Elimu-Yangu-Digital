import base64
import datetime
import requests
from django.http import HttpResponse
from django.views.decorators.csrf import csrf_exempt
from django.conf import settings

# M-Pesa Endpoints
MPESA_ENV = 'sandbox' # Change to 'production' when live
MPESA_BASE_URL = 'https://api.safaricom.co.ke' if MPESA_ENV == 'production' else 'https://sandbox.safaricom.co.ke'

def get_access_token():
    """Generate OAuth access token"""
    consumer_key = settings.MPESA_CONSUMER_KEY
    consumer_secret = settings.MPESA_CONSUMER_SECRET
    
    url = f"{MPESA_BASE_URL}/oauth/v1/generate?grant_type=client_credentials"
    r = requests.get(url, auth=(consumer_key, consumer_secret))
    
    json_response = r.json()
    return json_response['access_token']

@csrf_exempt
def stk_push(request):
    """Initiate STK Push (payment prompt to user phone)"""
    if request.method == 'POST':
        phone_number = request.POST.get('phone') # e.g., 2547XXXXXXX
        amount = request.POST.get('amount') # e.g., 100
        
        # 1. Get Access Token
        access_token = get_access_token()
        
        # 2. Prepare STK Payload
        timestamp = datetime.datetime.now().strftime('%Y%m%d%H%M%S')
        password = base64.b64encode(f"{settings.MPESA_SHORTCODE}{settings.MPESA_PASSKEY}{timestamp}".encode()).decode()
        
        headers = {
            'Authorization': f'Bearer {access_token}',
            'Content-Type': 'application/json'
        }
        
        payload = {
            "BusinessShortCode": settings.MPESA_SHORTCODE,
            "Password": password,
            "Timestamp": timestamp,
            "TransactionType": "CustomerPayBillOnline",
            "Amount": amount,
            "PartyA": phone_number,
            "PartyB": settings.MPESA_SHORTCODE,
            "PhoneNumber": phone_number,
            "CallBackURL": "https://npk.co.ke/api/mpesa/callback/", # Your callback URL
            "AccountReference": "NPK_DONATE",
            "TransactionDesc": "Donation to NPK"
        }
        
        # 3. Send Request
        url = f"{MPESA_BASE_URL}/mpesa/stkpush/v1/processrequest"
        response = requests.post(url, json=payload, headers=headers)
        
        return HttpResponse(response.text, content_type='application/json')
    
    return HttpResponse("Method not allowed", status=405)

@csrf_exempt
def mpesa_callback(request):
    """Handle payment confirmation from M-Pesa"""
    if request.method == 'POST':
        data = request.POST
        # Log payment success here
        # data contains: ResultCode, ResultDesc, CallbackMetadata
        print(f"Payment Received: {data}")
        return HttpResponse("Success")
    
    return HttpResponse("OK")