@echo off
echo ============================================
echo   Flight Reservation System Startup
echo ============================================
echo.

REM Check if Maven is installed
mvn -version > nul 2>&1
if errorlevel 1 (
    echo ERROR: Maven is not installed or not in PATH!
    echo Please install Maven and add it to your PATH.
    pause
    exit /b 1
)

REM Check if Node.js is installed
node -v > nul 2>&1
if errorlevel 1 (
    echo ERROR: Node.js is not installed or not in PATH!
    echo Please install Node.js and add it to your PATH.
    pause
    exit /b 1
)

echo ✓ Maven and Node.js are available
echo.

echo [1/3] Building backend...
cd backend
mvn clean compile -q
if errorlevel 1 (
    echo ERROR: Backend build failed!
    pause
    exit /b 1
)
echo ✓ Backend compiled successfully
cd ..

echo.
echo [2/3] Installing frontend dependencies...
cd frontend
npm install --silent
if errorlevel 1 (
    echo ERROR: Frontend dependencies installation failed!
    pause
    exit /b 1
)
echo ✓ Frontend dependencies installed
cd ..

echo.
echo [3/3] Starting services...
echo.
echo Starting Backend (Spring Boot)...
start "Flight Reservation Backend" cmd /k "cd /d %~dp0backend && echo Starting Spring Boot application... && mvn spring-boot:run"

echo Waiting 30 seconds for backend to start...
timeout /t 30 /nobreak > nul

echo Starting Frontend (React)...
start "Flight Reservation Frontend" cmd /k "cd /d %~dp0frontend && echo Starting React development server... && npm start"

echo.
echo ============================================
echo   Services Starting...
echo ============================================
echo.
echo Backend API: http://localhost:8080/api
echo H2 Database Console: http://localhost:8080/api/h2-console
echo Frontend App: http://localhost:3000
echo.
echo Note: It may take a few minutes for both services to fully start.
echo The React app will automatically open in your browser.
echo.
echo Press any key to continue...
pause > nul
