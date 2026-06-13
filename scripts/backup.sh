# =============================================================================
# NPK DATABASE BACKUP SCRIPT (WINDOWS POWERSHELL)
# =============================================================================

# Configuration
$BACKUP_DIR = "C:\var\www\npk_backend\backups"
$DATE = Get-Date -Format "yyyy-MM-dd_HHmmss"
$DB_NAME = "npk_db"
$DB_USER = "npk_user"
$RETENTION_DAYS = 7

# PostgreSQL path (adjust if needed)
$PG_DUMP = "pg_dump"

Write-Host "Starting backup at $(Get-Date)..." -ForegroundColor Yellow

# Create backup directory if not exists
if (!(Test-Path $BACKUP_DIR)) {
    New-Item -ItemType Directory -Path $BACKUP_DIR -Force
}

# =============================================================================
# 1. DATABASE BACKUP
# =============================================================================
Write-Host "Dumping database..." -ForegroundColor Yellow

$DumpFile = "$BACKUP_DIR\npk_db_$DATE.sql"

# If pg_dump requires password, set PGPASSWORD env variable
# $env:PGPASSWORD = "your_db_password"

& $PG_DUMP -U $DB_USER -h localhost $DB_NAME > $DumpFile

# =============================================================================
# 2. COMPRESS BACKUP (ZIP instead of gzip)
# =============================================================================
Write-Host "Compressing backup..." -ForegroundColor Yellow

$ZipFile = "$BACKUP_DIR\npk_db_$DATE.zip"
Compress-Archive -Path $DumpFile -DestinationPath $ZipFile

Remove-Item $DumpFile

# =============================================================================
# 3. MEDIA FILES BACKUP
# =============================================================================
Write-Host "Archiving media files..." -ForegroundColor Yellow

$MediaPath = "C:\var\www\npk_backend\media"
$MediaZip = "$BACKUP_DIR\media_$DATE.zip"

if (Test-Path $MediaPath) {
    Compress-Archive -Path $MediaPath -DestinationPath $MediaZip -Force
}

# =============================================================================
# 4. RETENTION POLICY
# =============================================================================
Write-Host "Cleaning old backups..." -ForegroundColor Yellow

Get-ChildItem $BACKUP_DIR -File |
Where-Object { $_.LastWriteTime -lt (Get-Date).AddDays(-$RETENTION_DAYS) } |
Remove-Item -Force

# =============================================================================
# 5. SUMMARY
# =============================================================================
Write-Host "==========================================" -ForegroundColor Green
Write-Host "Backup Complete!" -ForegroundColor Green
Write-Host "Saved to: $BACKUP_DIR" -ForegroundColor Green
Write-Host "==========================================" -ForegroundColor Green

# Show latest backups
Get-ChildItem $BACKUP_DIR | Sort-Object LastWriteTime -Descending | Select-Object -First 5