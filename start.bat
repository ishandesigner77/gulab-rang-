@echo off
cd /d "%~dp0"
where node >nul 2>nul || (echo Node.js is needed. Install the LTS version from https://nodejs.org and run this again. & pause & exit /b 1)
if not exist node_modules (echo Installing for the first time, this takes a minute... & call npm install || (pause & exit /b 1))
echo Starting Gulab Rang at http://127.0.0.1:5173 - close this window to stop.
call npm run dev
pause
