from django.db import models
from django.contrib.auth.models import AbstractUser
from django.utils import timezone

class User(AbstractUser):
    """Custom User Model to handle Students, Mentors, and Parents"""
    ROLE_CHOICES = (
        ('student', 'Student'),
        ('mentor', 'Mentor'),
        ('parent', 'Parent'),
        ('admin', 'Admin'),
    )
    role = models.CharField(max_length=20, choices=ROLE_CHOICES, default='student')
    phone_number = models.CharField(max_length=15, blank=True)
    # For tracking login method (Web vs USSD)
    auth_method = models.CharField(max_length=20, default='web')

    def __str__(self):
        return f"{self.username} ({self.role})"

class StudentProfile(models.Model):
    """Extended profile for students"""
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='profile')
    age = models.IntegerField(null=True, blank=True)
    school_name = models.CharField(max_length=200, blank=True)
    
    # Program Specifics
    PROGRAM_CHOICES = (
        ('stem', 'STEM & Coding'),
        ('literacy', 'Literacy & Numeracy'),
        ('vocational', 'Vocational Training'),
        ('re_entry', 'Re-entry Support'),
    )
    program_enrolled = models.CharField(max_length=50, choices=PROGRAM_CHOICES, blank=True)
    is_teen_mother = models.BooleanField(default=False)
    
    # AI Learning Stats
    current_level = models.CharField(max_length=20, default='Beginner')
    streak_days = models.IntegerField(default=0) # Days active in a row
    
    # Technical
    has_internet_access = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

class Subject(models.Model):
    """Subjects like Math, English, Coding"""
    name = models.CharField(max_length=100)
    code = models.CharField(max_length=10) # e.g., MTH01
    description = models.TextField(blank=True)

    def __str__(self):
        return self.name

class ProgressRecord(models.Model):
    """Tracks scores and completion"""
    student = models.ForeignKey(User, on_delete=models.CASCADE, related_name='progress_records')
    subject = models.ForeignKey(Subject, on_delete=models.SET_NULL, null=True)
    score = models.FloatField() # 0.0 to 100.0
    score_type = models.CharField(max_length=20) # quiz, assignment, test
    comments = models.TextField(blank=True)
    date_recorded = models.DateTimeField(default=timezone.now)
    
    # Sync Info
    is_synced = models.BooleanField(default=False) # Waiting for sync?

    class Meta:
        ordering = ['-date_recorded']

class AIInteractionLog(models.Model):
    """Logs conversation with OIAI for training"""
    student = models.ForeignKey(User, on_delete=models.CASCADE)
    prompt = models.TextField()
    response = models.TextField()
    tokens_used = models.IntegerField(default=0)
    timestamp = models.DateTimeField(default=timezone.now)
    sentiment = models.CharField(max_length=20, blank=True, null=True) # positive, neutral, negative

class Announcement(models.Model):
    """Messages from admin to students"""
    title = models.CharField(max_length=200)
    message = models.TextField()
    target_role = models.CharField(max_length=20, choices=User.ROLE_CHOICES)
    created_at = models.DateTimeField(default=timezone.now)

# api/models.py (Add Quiz)

# Add these models to api/models.py

class Quiz(models.Model):
    """A test or assignment"""
    title = models.CharField(max_length=200)
    description = models.TextField(blank=True)
    subject = models.ForeignKey(Subject, on_delete=models.CASCADE)
    created_by = models.ForeignKey(User, on_delete=models.CASCADE)
    created_at = models.DateTimeField(auto_now_add=True)
    time_limit_minutes = models.IntegerField(default=30)
    is_published = models.BooleanField(default=False)

    def __str__(self):
        return self.title

class Question(models.Model):
    """Individual question in a quiz"""
    quiz = models.ForeignKey(Quiz, related_name='questions', on_delete=models.CASCADE)
    question_text = models.TextField()
    option_a = models.CharField(max_length=200)
    option_b = models.CharField(max_length=200)
    option_c = models.CharField(max_length=200)
    option_d = models.CharField(max_length=200)
    correct_answer = models.CharField(max_length=1, choices=[('A','A'),('B','B'),('C','C'),('D','D')])
    marks = models.IntegerField(default=1)

    def __str__(self):
        return self.question_text[:50]

class QuizAttempt(models.Model):
    """Record of student taking a quiz"""
    student = models.ForeignKey(User, on_delete=models.CASCADE)
    quiz = models.ForeignKey(Quiz, on_delete=models.CASCADE)
    score = models.FloatField(default=0)
    total_marks = models.FloatField(default=0)
    percentage = models.FloatField(default=0)
    completed_at = models.DateTimeField(auto_now_add=True)
    answers = models.JSONField(default=dict) # Store answers like {"1": "A", "2": "B"}

    def calculate_score(self):
        questions = self.quiz.questions.all()
        score = 0
        total = 0
        for q in questions:
            total += q.marks
            student_ans = self.answers.get(str(q.id))
            if student_ans == q.correct_answer:
                score += q.marks
        
        self.score = score
        self.total_marks = total
        self.percentage = (score/total)*100 if total > 0 else 0
        self.save()

    def __str__(self):
        return self.title
    
class Lesson(models.Model):
    """Video lesson content"""
    title = models.CharField(max_length=200)
    subject = models.ForeignKey(Subject, on_delete=models.CASCADE)
    description = models.TextField(blank=True)
    video_url = models.URLField() # YouTube, Vimeo, or AWS S3 link
    thumbnail = models.ImageField(upload_to='thumbnails/', blank=True)
    duration_minutes = models.IntegerField()
    order = models.IntegerField(default=0)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.title

class LessonProgress(models.Model):
    """Track if student watched video"""
    student = models.ForeignKey(User, on_delete=models.CASCADE)
    lesson = models.ForeignKey(Lesson, on_delete=models.CASCADE)
    watched_seconds = models.IntegerField(default=0)
    is_completed = models.BooleanField(default=False)