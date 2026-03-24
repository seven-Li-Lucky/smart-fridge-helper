@echo off
chcp 65001 >nul

REM One-click launcher for local sharing.
set "SCRIPT_DIR=%~dp0"
set "SERVER_SCRIPT=%SCRIPT_DIR%tools\start-local-link.ps1"

start "SmartFridge Local Share" powershell -NoProfile -ExecutionPolicy Bypass -File "%SERVER_SCRIPT%" -Port 8080 -RootPath "%SCRIPT_DIR%"

echo Local share window started. Use the URL shown in that window.
timeout /t 2 >nul
