param(
    [string]$Branch = "18.0",
    [switch]$Force,
    [switch]$SetupVenv
)

$ErrorActionPreference = "Stop"
$RepoRoot = Split-Path -Parent $PSScriptRoot
$OdooDir = Join-Path $RepoRoot "odoo"

Write-Host "=== Setup Source Odoo ($Branch) ===" -ForegroundColor Cyan

if (Test-Path $OdooDir) {
    if ($Force) {
        Write-Host "Menghapus folder odoo/ lama..." -ForegroundColor Yellow
        Remove-Item -Recurse -Force $OdooDir
    } else {
        Write-Host "Folder odoo/ sudah ada di $OdooDir. Gunakan -Force untuk clone ulang." -ForegroundColor Green
        exit 0
    }
}

Write-Host "Melakukan shallow clone https://github.com/odoo/odoo.git (branch: $Branch)..." -ForegroundColor Cyan
git clone --depth 1 --branch $Branch https://github.com/odoo/odoo.git $OdooDir

if ($LASTEXITCODE -ne 0) {
    Write-Error "Gagal clone repositori Odoo. Pastikan Git dan koneksi internet tersedia."
    exit 1
}

if ($SetupVenv) {
    $VenvDir = Join-Path $RepoRoot ".venv"
    if (-not (Test-Path $VenvDir)) {
        Write-Host "Membuat Python virtual environment di $VenvDir..." -ForegroundColor Cyan
        python -m venv $VenvDir
    }
    $PipExe = Join-Path $VenvDir "Scripts\pip.exe"
    $ReqFile = Join-Path $OdooDir "requirements.txt"
    Write-Host "Menginstal dependencies Odoo dari $ReqFile..." -ForegroundColor Cyan
    & $PipExe install --upgrade pip
    & $PipExe install -r $ReqFile
}

Write-Host "Setup source Odoo selesai." -ForegroundColor Green
