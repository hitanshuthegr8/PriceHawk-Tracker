@echo off
echo.
echo ============================================
echo   PriceHawk Selenium Scraper Setup
echo ============================================
echo.

REM Check Python
python --version >nul 2>&1
if %errorlevel% neq 0 (
    echo [ERROR] Python is not installed or not in PATH!
    echo Please install Python from https://www.python.org/downloads/
    pause
    exit /b 1
)

echo [OK] Python found
python --version

REM Navigate to scraper directory
cd /d "%~dp0scraper"

REM Create virtual environment if not exists
if not exist "venv" (
    echo.
    echo [INFO] Creating virtual environment...
    python -m venv venv
)

REM Activate virtual environment and install dependencies
echo.
echo [INFO] Installing Python dependencies...
call venv\Scripts\activate.bat
pip install --upgrade pip
pip install -r requirements.txt

echo.
echo ============================================
echo   Setup Complete!
echo ============================================
echo.
echo Virtual environment created at: scraper\venv
echo Dependencies installed successfully.
echo.
echo To activate the virtual environment manually:
echo   cd scraper
echo   venv\Scripts\activate
echo.
pause
