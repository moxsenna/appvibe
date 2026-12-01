<#
.SYNOPSIS
    One-command bring-up, initialization, seeding, and verification for SuryaBeku ERPNext v15 stack.
.DESCRIPTION
    Builds the custom ERPNext v15 + HRMS v15 + suryabeku_erp image, starts all containers,
    waits for site creation/migration/auto-seeding on suryabeku.localhost, and verifies health.
.PARAMETER Rebuild
    Force Docker image rebuild without cache.
.PARAMETER ResetData
    Tear down containers and DELETE persistent Docker volumes before bringing up fresh.
.PARAMETER SkipSeed
    Skip running suryabeku_erp.seed.run_seed.run_all_seeds during initialization.
#>
[CmdletBinding()]
param(
    [switch]$Rebuild,
    [switch]$ResetData,
    [switch]$SkipSeed
)

$ErrorActionPreference = "Stop"
$ProjectRoot = Split-Path -Parent $PSScriptRoot
Push-Location $ProjectRoot

try {
    Write-Host "=== PT SuryaBeku Rekayasa Nusantara - ERPNext v15 Init ===" -ForegroundColor Cyan

    # 1. Verify Docker daemon
    docker info *> $null
    if ($LASTEXITCODE -ne 0) {
        throw "Docker daemon is not running. Please start Docker Desktop and re-run this script."
    }

    # 2. Ensure .env exists
    if (-not (Test-Path ".env")) {
        Write-Host "[1/6] Creating .env from .env.example..." -ForegroundColor Yellow
        Copy-Item ".env.example" ".env"
    }

    # Parse key .env values
    $envMap = @{}
    Get-Content ".env" | ForEach-Object {
        if ($_ -match '^\s*([^#][^=]+)=(.*)$') {
            $envMap[$matches[1].Trim()] = $matches[2].Trim()
        }
    }
    $SiteName = if ($envMap["SITE_NAME"]) { $envMap["SITE_NAME"] } else { "suryabeku.localhost" }
    $HttpPort = if ($envMap["ERPNEXT_HTTP_PORT"]) { $envMap["ERPNEXT_HTTP_PORT"] } else { "8080" }
    $AdminPwd = if ($envMap["ADMIN_PASSWORD"]) { $envMap["ADMIN_PASSWORD"] } else { "admin" }

    if ($SkipSeed) {
        $env:AUTO_SEED = "false"
    }

    # 3. Optional volume reset
    if ($ResetData) {
        Write-Host "[2/6] Resetting existing containers and volumes..." -ForegroundColor Yellow
        docker compose down -v --remove-orphans
    } else {
        Write-Host "[2/6] Keeping existing volumes (use -ResetData for a clean wipe)..." -ForegroundColor DarkGray
    }

    # 4. Build image
    Write-Host "[3/6] Building custom ERPNext v15 image (erpnext + hrms + suryabeku_erp)..." -ForegroundColor Cyan
    if ($Rebuild) {
        docker compose build --no-cache
    } else {
        docker compose build
    }
    if ($LASTEXITCODE -ne 0) { throw "Docker build failed." }

    # 5. Bring up stack
    Write-Host "[4/6] Starting containers (MariaDB 10.6, Redis, Configurator, Create-Site, Workers, Nginx)..." -ForegroundColor Cyan
    docker compose up -d
    if ($LASTEXITCODE -ne 0) { throw "docker compose up failed." }

    # Wait for create-site one-shot job to complete
    Write-Host "[5/6] Waiting for site initialization ($SiteName)..." -ForegroundColor Cyan
    $exitCode = docker wait suryabeku-erp-create-site
    if ($LASTEXITCODE -ne 0 -or $exitCode.Trim() -ne "0") {
        Write-Host "Site creation logs:" -ForegroundColor Red
        docker logs --tail 100 suryabeku-erp-create-site
        throw "create-site exited with code $exitCode"
    }

    # 6. Verify installed apps, HTTP ping, and optional seed status
    Write-Host "[6/6] Verifying ERPNext v15 stack..." -ForegroundColor Cyan
    $installedApps = docker compose exec -T backend bench --site $SiteName list-apps
    Write-Host "Installed apps on ${SiteName}:" -ForegroundColor Green
    Write-Host $installedApps

    if (-not $SkipSeed) {
        $hasSeed = docker compose exec -T backend /home/frappe/frappe-bench/env/bin/python -c "import importlib.util; print('1' if importlib.util.find_spec('suryabeku_erp.seed.run_seed') else '0')"
        if ($hasSeed.Trim() -eq "1") {
            Write-Host "Verifying idempotent seed execution..." -ForegroundColor Cyan
            docker compose exec -T backend bench --site $SiteName execute suryabeku_erp.seed.run_seed.run_all_seeds
        }
    }

    $PingUrl = "http://localhost:${HttpPort}/api/method/ping"
    $pong = $false
    for ($i = 0; $i -lt 24; $i++) {
        try {
            $resp = Invoke-RestMethod -Uri $PingUrl -TimeoutSec 5
            if ($resp.message -eq "pong") {
                $pong = $true
                break
            }
        } catch {
            Start-Sleep -Seconds 3
        }
    }

    if (-not $pong) {
        Write-Warning "Frontend did not respond with pong at $PingUrl yet. Check 'docker compose logs -f frontend backend'."
    } else {
        Write-Host "HTTP healthcheck OK: $PingUrl -> pong" -ForegroundColor Green
    }

    Write-Host ""
    Write-Host "=== SuryaBeku ERPNext v15 Ready ===" -ForegroundColor Green
    Write-Host "URL       : http://localhost:${HttpPort} (or http://${SiteName}:${HttpPort})"
    Write-Host "Site      : $SiteName"
    Write-Host "Username  : Administrator"
    Write-Host "Password  : $AdminPwd"
    Write-Host "Stop cmd  : docker compose down"
}
finally {
    Pop-Location
}
