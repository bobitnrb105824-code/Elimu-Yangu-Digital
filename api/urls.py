from django.urls import path
from .views import (
    LoginView,
    StudentDashboardView,
    SubmitProgressView,
    AnnouncementView,
    AIChatView,
    AdminStatsView,
    CreateUserView,
)

urlpatterns = [
    path('login/', LoginView.as_view(), name='login'),
    path('student/dashboard/', StudentDashboardView.as_view(), name='dashboard'),
    path('student/progress/', SubmitProgressView.as_view(), name='submit_progress'),
    path('announcements/', AnnouncementView.as_view(), name='announcements'),
    path('ai/chat/', AIChatView.as_view(), name='ai_chat'),
    path('admin/stats/', AdminStatsView.as_view(), name='admin_stats'),
    path('admin/create-user/', CreateUserView.as_view(), name='create_user'),
]
