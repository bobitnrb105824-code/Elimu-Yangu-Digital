from django.contrib import admin
from django.contrib.auth.admin import UserAdmin as BaseUserAdmin
from .models import (
    User, StudentProfile, Subject, ProgressRecord, AIInteractionLog, 
    Announcement, Quiz, Question, QuizAttempt, Lesson, LessonProgress
)

class UserInline(admin.StackedInline):
    model = StudentProfile
    can_delete = False
    verbose_name_plural = 'Student Profile'

class CustomUserAdmin(BaseUserAdmin):
    inlines = (UserInline,)
    list_display = ('username', 'email', 'role', 'is_staff')
    list_filter = ('role', 'is_staff', 'is_superuser')
    
    fieldsets = (
        (None, {'fields': ('username', 'password')}),
        ('Personal Info', {'fields': ('first_name', 'last_name', 'email', 'phone_number')}),
        ('Permissions', {'fields': ('role', 'is_active', 'is_staff', 'is_superuser')}),
    )

admin.site.register(User, CustomUserAdmin)
admin.site.register(Subject)
admin.site.register(ProgressRecord)
admin.site.register(AIInteractionLog)
admin.site.register(Announcement)


admin.site.register(Quiz)
admin.site.register(Question)
admin.site.register(QuizAttempt)
admin.site.register(Lesson)
admin.site.register(LessonProgress)