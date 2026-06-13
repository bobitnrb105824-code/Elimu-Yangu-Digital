# =============================================================================
# NPK DJANGO DEPLOYMENT - WINDOWS POWERSHELL VERSION
# =============================================================================

$APP_NAME = "npk_backend"
$APP_DIR = "C:\var\www\$APP_NAME"
$VENV_DIR = "$APP_DIR\venv"
$DB_NAME = "npk_db"
$DB_USER = "npk_user"
$DB_PASSWORD = "CHANGE_ME_DB_PASSWORD"

Write-Host "=== NPK DEPLOYMENT STARTED ===" -ForegroundColor Green

# =============================================================================
# 1. PREREQUISITES (manual installs required first)
# =============================================================================
Write-Host "[1/7] Ensure installed: Python, PostgreSQL, Git, Visual C++ Build Tools" -ForegroundColor Yellow

# =============================================================================
# 2. CLONE APPLICATION
# =============================================================================
Write-Host "[2/7] Cloning application..." -ForegroundColor Yellow

if (!(Test-Path $APP_DIR)) {
    New-Item -ItemType Directory -Path $APP_DIR -Force
}

git clone https://github.com/yourusername/npk_backend.git $APP_DIR

Set-Location $APP_DIR

# =============================================================================
# 3. VIRTUAL ENVIRONMENT
# =============================================================================
Write-Host "[3/7] Setting up virtual environment..." -ForegroundColor Yellow

python -m venv venv
& "$VENV_DIR\Scripts\Activate.ps1"

python -m pip install --upgrade pip
pip install -r requirements.txt

# Replace Gunicorn with Waitress (Windows compatible)
pip install waitress

# =============================================================================
# 4. ENV FILE
# =============================================================================
Write-Host "[4/7] Creating .env file..." -ForegroundColor Yellow

@"
DEBUG=False
SECRET_KEY=YOUR_SECRET_KEY_HERE
ALLOWED_HOSTS=localhost,127.0.0.1
DB_NAME=$DB_NAME
DB_USER=$DB_USER
DB_PASSWORD=$DB_PASSWORD
DB_HOST=localhost
DB_PORT=5432
MPESA_ENV=sandbox
AFRICAS_TALKING_API_KEY=YOUR_AT_API_KEY
"@ | Out-File -Encoding utf8 .env

# =============================================================================
# 5. DATABASE MIGRATIONS
# =============================================================================
Write-Host "[5/7] Running migrations..." -ForegroundColor Yellow

python manage.py makemigrations
python manage.py migrate
python manage.py collectstatic --noinput

# =============================================================================
# 6. RUN SERVER (TEST MODE)
# =============================================================================
Write-Host "[6/7] Starting Django with Waitress..." -ForegroundColor Yellow

# Production replacement for gunicorn
waitress-serve --port=8000 npk_backend.wsgi:application

# =============================================================================
# 7. OPTIONAL: FIREWALL RULE
# =============================================================================
Write-Host "[7/7] Opening firewall port 8000..." -ForegroundColor Yellow

New-NetFirewallRule -DisplayName "Django App" -Direction Inbound -Protocol TCP -LocalPort 8000 -Action Allow

Write-Host "=== DEPLOYMENT COMPLETE ===" -ForegroundColor Green
Write-Host "App running at: http://localhost:8000"