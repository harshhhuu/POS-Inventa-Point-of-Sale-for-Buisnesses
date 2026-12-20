<#
.SYNOPSIS
    Seeds ~30 sample demo records into the Inventa POS MySQL database.
.DESCRIPTION
    By default, Inventa POS starts with an empty database (only the Super Admin login).
    Run this script whenever you want to populate sample stores, branches, products,
    customers, orders, and role-based demo accounts for exploring the application.
#>

param(
    [string]$DbUsername = $(if ($env:DB_USERNAME) { $env:DB_USERNAME } else { "root" }),
    [string]$DbPassword = $(if ($env:DB_PASSWORD) { $env:DB_PASSWORD } else { "root" })
)

$ErrorActionPreference = "Stop"
$RepoRoot = Split-Path -Parent $PSScriptRoot
$BackendDir = Join-Path $RepoRoot "POS---System-main"

Write-Host "Seeding Inventa POS sample demo data (~30 records)..." -ForegroundColor Cyan
$env:DB_USERNAME = $DbUsername
$env:DB_PASSWORD = $DbPassword

Push-Location $BackendDir
try {
    .\mvnw.cmd spring-boot:run "-Dspring-boot.run.arguments=--app.seed-demo=true"
}
finally {
    Pop-Location
}
