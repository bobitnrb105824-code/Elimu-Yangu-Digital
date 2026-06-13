# =============================================================================
# QUICK DEPLOY - NPK BACKEND (WINDOWS POWERSHELL VERSION)
# =============================================================================

$APP_DIR = "C:\var\www\npk_backend"
$VENV_DIR = "$APP_DIR\venv"

Write-Host "Pulling latest code..." -ForegroundColor Yellow

Set-Location $APP_DIR
git pull origin main

Write-Host "Activating virtual environment..." -ForegroundColor Yellow
& "$VENV_DIR\Scripts\Activate.ps1"

Write-Host "Installing dependencies..." -ForegroundColor Yellow
pip install -r requirements.txt

Write-Host "Running migrations..." -ForegroundColor Yellow
python manage.py migrate
python manage.py collectstatic --noinput

Write-Host "Restarting server..." -ForegroundColor Yellow

# If using Waitress manually:
# Stop previous process if running (basic approach)
Get-Process python -ErrorAction SilentlyContinue | Stop-Process -Force

# Start again
Start-Process -NoNewWindow python "manage.py runserver 0.0.0.0:8000"

Write-Host "Done! App running at http://localhost:8000" -ForegroundColor Green