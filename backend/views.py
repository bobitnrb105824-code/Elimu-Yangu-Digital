# views.py (API logic)

from rest_framework import serializers, viewsets
from .models import User, StudentProfile, CourseProgress

# Serializers (convert database data to JSON)
class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ['id', 'username', 'role', 'phone_number']

class ProgressSerializer(serializers.ModelSerializer):
    class Meta:
        model = CourseProgress
        fields = ['subject', 'score', 'date_recorded']

# API Views
class StudentViewSet(viewsets.ModelViewSet):
    queryset = User.objects.filter(role='student')
    serializer_class = UserSerializer
    
    # Custom endpoint for the Frontend Dashboard
    def get_stats(self, request):
        # Returns AI progress data for the dashboard charts
        student = request.user
        scores = CourseProgress.objects.filter(student=student)
        return Response(ProgressSerializer(scores, many=True).data)