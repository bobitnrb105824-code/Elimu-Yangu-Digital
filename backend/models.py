# models.py

from django.db import models
from django.contrib.auth.models import AbstractUser
from django.utils import timezone

# 1. Custom User Model (Supports Multiple Roles)
class User(AbstractUser):
    ROLE_CHOICES = (
        ('student', 'Student'),
        ('mentor', 'Mentor'),
        ('parent', 'Parent'),
        ('admin', 'Admin'),
    )
    role = models.CharField(max_length=20, choices=ROLE_CHOICES, default='student')
    phone_number = models.CharField(max_length=15, blank=True)
    # For USSD identification
    ussd_session_id = models.CharField(max_length=100, blank=True, null=True)

# 2. Student Profile (Extended Info)
class StudentProfile(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='student_profile')
    age = models.IntegerField()
    program_enrolled = models.CharField(max_length=50) # e.g., STEM, Literacy, Voc-tech
    is_teen_mother = models.BooleanField(default=False)
    
    # AI Progress Tracking (The "2 Years in 6 Weeks" Data)
    current_level = models.CharField(max_length=20, default='Beginner')
    ai_performance_score = models.FloatField(default=0.0)
    last_active = models.DateTimeField(auto_now=True)

# 3. Academic Progress
class CourseProgress(models.Model):
    student = models.ForeignKey(User, on_delete=models.CASCADE, related_name='progresses')
    subject = models.CharField(max_length=50) # e.g., Math, English, Coding
    score = models.FloatField()
    date_recorded = models.DateTimeField(auto_now_add=True)
    is_offline_sync = models.BooleanField(default=False) # Did this happen without internet?

# 4. Interaction Log (For OIAI Training)
class AIInteraction(models.Model):
    student = models.ForeignKey(User, on_delete=models.CASCADE)
    query = models.TextField()
    ai_response = models.TextField()
    timestamp = models.DateTimeField(default=timezone.now)
    sentiment_score = models.FloatField(null=True, blank=True) # Detects if student is frustrated