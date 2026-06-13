# =============================================================================
# NPK DATABASE RESTORE SCRIPT (WINDOWS POWERSHELL)
# =============================================================================
# Usage:
# .\restore.ps1 "npk_db_2024-01-15_103000.sql.zip"
# =============================================================================

param (
    [string]$BackupFile
)

$BACKUP_DIR = "C:\var\www\npk_backend\backups"
$DB_NAME = "npk_db"
$DB_USER = "npk_user"

if (-not $BackupFile) {
    Write-Host "Usage: .\restore.ps1 <backup_file.zip>" -ForegroundColor Yellow
    Get-ChildItem $BACKUP_DIR
    exit
}

$FullPath = Join-Path $BACKUP_DIR $BackupFile

Write-Host "==========================================" -ForegroundColor Red
Write-Host "WARNING: This will overwrite current data!" -ForegroundColor Red
Write-Host "==========================================" -ForegroundColor Red

$confirm = Read-Host "Type YES to continue"

if ($confirm -ne "YES") {
    Write-Host "Aborted." -ForegroundColor Yellow
    exit
}

Write-Host "Restoring from $BackupFile..." -ForegroundColor Yellow

# =============================================================================
# 1. Extract ZIP backup (PowerShell uses ZIP instead of gzip)
# =============================================================================

$TempSql = "$env:TEMP\restore_temp.sql"

if ($BackupFile -like "*.zip") {
    Expand-Archive -Path $FullPath -DestinationPath $env:TEMP -Force
    $TempSql = Get-ChildItem $env:TEMP -Filter "*.sql" | Select-Object -First 1 | Select-Object -ExpandProperty FullName
}

# =============================================================================
# 2. Drop and recreate database
# =============================================================================

Write-Host "Resetting database..." -ForegroundColor Yellow

# Optional password
# $env:PGPASSWORD = "your_password"

& psql -U $DB_USER -h localhost -c "DROP DATABASE IF EXISTS $DB_NAME;"
& psql -U $DB_USER -h localhost -c "CREATE DATABASE $DB_NAME;"

# =============================================================================
# 3. Restore database
# =============================================================================

Write-Host "Restoring data..." -ForegroundColor Yellow

Get-Content $TempSql | & psql -U $DB_USER -h localhost $DB_NAME

# =============================================================================
# 4. Cleanup
# =============================================================================

Remove-Item $TempSql -Force -ErrorAction SilentlyContinue

Write-Host "==========================================" -ForegroundColor Green
Write-Host "Restore Complete!" -ForegroundColor Green
Write-Host "==========================================" -ForegroundColor Green