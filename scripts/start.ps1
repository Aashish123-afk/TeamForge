# Starts the Flask backend (http://127.0.0.1:5000) and the Vite frontend (http://127.0.0.1:5173) in two windows.
#   powershell -ExecutionPolicy Bypass -File scripts\start.ps1
$ErrorActionPreference = "Stop"
$root = Split-Path -Parent $PSScriptRoot

if (-not (Test-Path "$root\backend\.env")) { throw "backend\.env is missing. Run scripts\setup.ps1 first." }
if (-not (Test-Path "$root\frontend\node_modules")) { throw "Frontend packages are missing. Run scripts\setup.ps1 first." }

Write-Host "Starting backend on http://127.0.0.1:5000 ..." -ForegroundColor Cyan
Start-Process powershell -ArgumentList "-NoExit", "-Command", "Set-Location '$root\backend'; python app.py" | Out-Null

Write-Host "Starting frontend on http://127.0.0.1:5173 ..." -ForegroundColor Cyan
Start-Process powershell -ArgumentList "-NoExit", "-Command", "Set-Location '$root\frontend'; npm run dev" | Out-Null

# wait (up to ~30 s) until the API answers
$up = $false
for ($i = 0; $i -lt 30 -and -not $up; $i++) {
    Start-Sleep -Seconds 1
    try { $up = (Invoke-RestMethod "http://127.0.0.1:5000/api/health" -TimeoutSec 2).ok } catch { }
}
if ($up) { Write-Host "Backend is healthy: http://127.0.0.1:5000/api/health" -ForegroundColor Green }
else     { Write-Host "Backend did not answer. Check its window (is MySQL running and backend\.env correct?)." -ForegroundColor Yellow }

Write-Host "Open the app: http://127.0.0.1:5173" -ForegroundColor Green
Start-Process "http://127.0.0.1:5173"
