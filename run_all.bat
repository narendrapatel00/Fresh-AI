REM Run all components of AI Food Freshness & Quality Analyzer
@echo off
setlocal

REM Start Frontend (Vite) in a new window
start "Frontend" cmd /k "cd /d \"c:\Users\Narendra\OneDrive\Desktop\AI Food quality tester\frontend\" && npm run dev"

REM Start Backend (Express) in a new window
start "Backend" cmd /k "cd /d \"c:\Users\Narendra\OneDrive\Desktop\AI Food quality tester\backend\" && npm run dev"

REM Start ML Service (FastAPI) in a new window
start "ML Service" cmd /k "cd /d \"c:\Users\Narendra\OneDrive\Desktop\AI Food quality tester\ml-service\" && python main.py"

echo All services launched. Press any key to exit.
pause >nul
