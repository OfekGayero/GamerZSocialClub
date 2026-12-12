@echo off
rem Double-click to start the app. It opens in your browser; close this window to stop it.
cd /d "%~dp0Client" || goto :fail

where npm >nul 2>nul || (
  echo Node.js is not installed. Get it from https://nodejs.org
  goto :fail
)

if not exist "node_modules\.bin\vite.cmd" (
  echo Installing packages, this happens only once...
  call npm install || goto :fail
)

call npm run dev -- --open %* || goto :fail
exit /b 0

:fail
echo.
echo The app could not start. See the message above.
pause
exit /b 1
