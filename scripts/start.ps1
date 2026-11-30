$ErrorActionPreference = "Stop"
$RepoRoot = Split-Path -Parent $PSScriptRoot
Set-Location $RepoRoot

Write-Host "=== Menjalankan UMKM Odoo 18.0 ERP (Docker Compose) ===" -ForegroundColor Cyan

$EnvFile = Join-Path $RepoRoot ".env"
$EnvExample = Join-Path $RepoRoot ".env.example"
if (-not (Test-Path $EnvFile) -and (Test-Path $EnvExample)) {
    Copy-Item $EnvExample $EnvFile
    Write-Host "File .env dibuat dari .env.example." -ForegroundColor Yellow
}

docker info *> $null
if ($LASTEXITCODE -ne 0) {
    Write-Error "Docker daemon tidak berjalan. Silakan buka Docker Desktop terlebih dahulu."
    exit 1
}

docker compose up -d
if ($LASTEXITCODE -ne 0) {
    Write-Error "Gagal menjalankan container Docker Compose."
    exit 1
}

Write-Host ""
Write-Host "Odoo 18.0 ERP berjalan di: http://localhost:8069" -ForegroundColor Green
Write-Host "Jalankan .\scripts\init-db.ps1 untuk inisialisasi database & modul umkm_erp." -ForegroundColor Cyan
