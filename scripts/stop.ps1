$ErrorActionPreference = "Stop"
$RepoRoot = Split-Path -Parent $PSScriptRoot
Set-Location $RepoRoot

Write-Host "=== Menghentikan UMKM Odoo ERP ===" -ForegroundColor Cyan
docker compose down
if ($LASTEXITCODE -ne 0) {
    Write-Error "Gagal menghentikan container Docker Compose."
    exit 1
}
Write-Host "Semua container telah dihentikan." -ForegroundColor Green
