import uuid
from django.contrib.auth import authenticate
from django.core.mail import send_mail
from django.conf import settings
from django.db.models import Avg

from rest_framework import status
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import AllowAny, IsAuthenticated

from .models import User, StudentProfile, ProgressRecord, Announcement
from .serializers import UserSerializer, StudentProfileSerializer, ProgressRecordSerializer

# ---------------------------------------------------------------------------
# AI Service
# ---------------------------------------------------------------------------
try:
    from ai_engine.oiai_service import oiai
    AI_AVAILABLE = True
except ImportError:
    AI_AVAILABLE = False
    oiai = None


# ---------------------------------------------------------------------------
# 1. Authentication
# ---------------------------------------------------------------------------
class LoginView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        username = request.data.get('username')
        password = request.data.get('password')
        user = authenticate(username=username, password=password)

        if user:
            return Response({"token": "fake-token-here", "role": user.role})
        return Response({"error": "Invalid credentials"}, status=status.HTTP_401_UNAUTHORIZED)


# ---------------------------------------------------------------------------
# 2. Student Dashboard
# ---------------------------------------------------------------------------
class StudentDashboardView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        try:
            profile = request.user.profile
        except StudentProfile.DoesNotExist:
            return Response({"error": "Profile not found"}, status=404)

        recent_scores = ProgressRecord.objects.filter(student=request.user)[:5]

        data = {
            "user": UserSerializer(request.user).data,
            "profile": StudentProfileSerializer(profile).data,
            "recent_scores": ProgressRecordSerializer(recent_scores, many=True).data,
            "ai_motivation": "Keep going! You're making great progress.",
        }
        return Response(data)


# ---------------------------------------------------------------------------
# 3. Progress Submission
# ---------------------------------------------------------------------------
class SubmitProgressView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        data = request.data
        ProgressRecord.objects.create(
            student=request.user,
            subject_id=data.get('subject_id'),
            score=data.get('score'),
            score_type=data.get('score_type', 'quiz'),
            is_synced=False,
        )
        return Response({"status": "queued_for_sync"})


# ---------------------------------------------------------------------------
# 4. Announcements
# ---------------------------------------------------------------------------
class AnnouncementView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        announcements = Announcement.objects.filter(target_role=request.user.role)
        data = [
            {"title": a.title, "message": a.message, "date": a.created_at}
            for a in announcements
        ]
        return Response(data)


# ---------------------------------------------------------------------------
# 5. AI Chat  (AllowAny so the public chatbot works without login)
# ---------------------------------------------------------------------------
class AIChatView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        user_message = request.data.get('message', '').strip()

        if not user_message:
            return Response({"error": "Message is required"}, status=400)

        if not AI_AVAILABLE or oiai is None:
            return Response({"error": "AI service is not available"}, status=503)

        # Optional conversation history from the request
        history = request.data.get('history', [])

        try:
            result = oiai.chat(user_message, conversation_history=history)
            return Response({"response": result['response']})
        except Exception as e:
            return Response({"error": "AI service encountered an error. Please try again."}, status=500)


# ---------------------------------------------------------------------------
# 6. Admin Stats
# ---------------------------------------------------------------------------
class AdminStatsView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        if request.user.role != 'admin':
            return Response({"error": "Unauthorized"}, status=403)

        total_students = User.objects.filter(role='student').count()
        total_mentors = User.objects.filter(role='mentor').count()
        avg_score = ProgressRecord.objects.aggregate(Avg('score'))['score__avg'] or 0

        return Response({
            "total_students": total_students,
            "total_mentors": total_mentors,
            "avg_score": round(avg_score, 1),
        })


# ---------------------------------------------------------------------------
# 7. Create User (Admin only)
# ---------------------------------------------------------------------------
class CreateUserView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        if request.user.role != 'admin':
            return Response({"error": "Unauthorized"}, status=403)

        username = request.data.get('username')
        email = request.data.get('email')
        role = request.data.get('role', 'student')
        password = "changeme123"

        user = User.objects.create_user(
            username=username, email=email, password=password, role=role
        )

        if role == 'student':
            StudentProfile.objects.create(user=user)

        return Response({"status": "created", "id": user.id})


# ---------------------------------------------------------------------------
# 8. Parent – children overview
# ---------------------------------------------------------------------------
class ParentChildrenView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        children = StudentProfile.objects.filter(parent=request.user)
        data = []
        for child in children:
            scores = ProgressRecord.objects.filter(student=child.user)
            avg = scores.aggregate(Avg('score'))['score__avg'] or 0
            data.append({
                "name": child.user.username,
                "program": getattr(child, 'program_enrolled', ''),
                "avg_score": round(avg, 1),
            })
        return Response(data)
