@echo off
cd /d "%~dp0"
set PORT=5500
where py >nul 2>nul && (start "" http://localhost:%PORT% & py -m http.server %PORT% & goto :eof)
where node >nul 2>nul && (start "" http://localhost:%PORT% & npx --yes serve -l %PORT% . & goto :eof)
where python >nul 2>nul && (start "" http://localhost:%PORT% & python -m http.server %PORT% & goto :eof)
echo Install Python or Node.js, then run this file again.
pause
