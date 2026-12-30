@echo off
setlocal
cd /d "%~dp0"

where node >nul 2>nul
if errorlevel 1 (
  echo [Taskora] Node.js is not installed or not on PATH.
  echo [Taskora] Install Node.js 20+ from https://nodejs.org and run this file again.
  pause
  exit /b 1
)

if not exist "node_modules" (
  echo [Taskora] Installing dependencies...
  call npm install
  if errorlevel 1 (
    echo [Taskora] npm install failed.
    pause
    exit /b 1
  )
)

echo [Taskora] Building the app...
call npm run build
if errorlevel 1 (
  echo [Taskora] Build failed.
  pause
  exit /b 1
)

set PORT=3000
echo [Taskora] Starting server at http://localhost:3000 ...
echo [Taskora] Press Ctrl+C to stop.
start "" powershell -NoProfile -WindowStyle Hidden -Command "Start-Sleep -Seconds 3; Start-Process 'http://localhost:3000'"
call npm run start
if errorlevel 1 (
  echo [Taskora] Server exited with an error.
  pause
  exit /b 1
)
