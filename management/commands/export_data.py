# management/commands/export_data.py
from django.core.management.base import BaseCommand
from api.models import User, StudentProfile
import csv

class Command(BaseCommand):
    help = 'Export students to CSV'

    def handle(self, *args, **options):
        with open('students_export.csv', 'w', newline='') as f:
            writer = csv.writer(f)
            writer.writerow(['Username', 'Email', 'Program', 'Avg Score', 'Last Active'])
            
            for profile in StudentProfile.objects.select_related('user').all():
                writer.writerow([
                    profile.user.username,
                    profile.user.email,
                    profile.program_enrolled,
                    profile.current_level,
                    profile.updated_at
                ])
        
        self.stdout.write(self.style.SUCCESS('Data exported to students_export.csv'))