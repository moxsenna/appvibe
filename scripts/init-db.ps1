param(
    [string]$Database = "umkm_nusantara",
    [switch]$Upgrade,
    [switch]$RunTests
)

$ErrorActionPreference = "Stop"
$RepoRoot = Split-Path -Parent $PSScriptRoot
Set-Location $RepoRoot

docker info *> $null
if ($LASTEXITCODE -ne 0) {
    Write-Error "Docker daemon tidak berjalan. Silakan buka Docker Desktop terlebih dahulu."
    exit 1
}

if ($Upgrade) {
    Write-Host "=== Upgrade modul umkm_erp pada database '$Database' ===" -ForegroundColor Cyan
    $ArgsList = @("compose", "exec", "odoo", "odoo", "-c", "/etc/odoo/odoo.conf", "-d", $Database, "-u", "umkm_erp", "--stop-after-init")
} else {
    Write-Host "=== Inisialisasi database '$Database' & instal modul umkm_erp ===" -ForegroundColor Cyan
    $ArgsList = @("compose", "exec", "odoo", "odoo", "-c", "/etc/odoo/odoo.conf", "-d", $Database, "-i", "umkm_erp", "--stop-after-init")
}

if ($RunTests) {
    Write-Host "Mode pengujian aktif (--test-enable)..." -ForegroundColor Yellow
    $ArgsList += "--test-enable"
    $ArgsList += "--log-level=test"
}

& docker @ArgsList
if ($LASTEXITCODE -ne 0) {
    Write-Error "Proses inisialisasi/upgrade Odoo gagal."
    exit 1
}

Write-Host "Selesai! Restart container odoo jika diperlukan: docker compose restart odoo" -ForegroundColor Green
