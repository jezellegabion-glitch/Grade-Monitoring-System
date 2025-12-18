@echo off
echo Starting Grading System Web Server...
echo.

cd /d "%~dp0"

echo Checking if Node.js is available...
where node >nul 2>nul
if %errorlevel% neq 0 (
    echo Node.js is not installed. Please install Node.js from https://nodejs.org/
    echo.
    echo Alternatively, you can open the HTML files directly in your browser.
    echo Just double-click shared/welcome.html to start.
    pause
    exit /b 1
)

echo Node.js found. Starting server on port 8080...
echo.
echo If port 8080 is busy, the server will try other ports.
echo.
echo Press Ctrl+C to stop the server.
echo.

npx http-server -p 8080 -c-1 --cors

if %errorlevel% neq 0 (
    echo.
    echo Server failed to start. Trying alternative method...
    echo.
    echo Please try one of these alternatives:
    echo.
    echo 1. Open shared/welcome.html directly in your browser
    echo 2. Use VS Code Live Server extension
    echo 3. Install Python and run: python -m http.server 8000
    echo.
    pause
)
