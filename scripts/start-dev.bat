@echo off
rem Starts the local AI service (port 8765) and the Next.js web app (port 3000).
rem Run from anywhere; paths are resolved from this file's folder.
setlocal
set "ROOT=%~dp0.."
title EduSphere dev

echo [1/2] Launching the local AI service on http://127.0.0.1:8765 ...
if exist "%ROOT%\.venv-ai\Scripts\python.exe" (
  start "EduSphere AI service" cmd /k ""%ROOT%\.venv-ai\Scripts\python.exe" -X utf8 "%ROOT%\backend\ai_service.py""
) else (
  start "EduSphere AI service" cmd /k "python -X utf8 "%ROOT%\backend\ai_service.py""
)

echo [2/2] Launching the Next.js web app on http://localhost:3000 ...
cd /d "%ROOT%\frontend"
npm run dev
