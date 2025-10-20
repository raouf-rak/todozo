@echo off
REM Todozo Monorepo Initialization Script for Windows
REM This script sets up the complete development environment for Todozo

echo ========================================
echo   Todozo Monorepo Initialization
echo ========================================
echo.

REM Check Node.js
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Node.js is not installed
    echo Please install Node.js from https://nodejs.org/
    exit /b 1
)
echo [OK] Node.js found: 
node --version

REM Check pnpm
where pnpm >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo [WARNING] pnpm is not installed. Installing pnpm...
    call npm install -g pnpm
)
echo [OK] pnpm found:
pnpm --version

REM Check Git
where git >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Git is not installed
    echo Please install Git from https://git-scm.com/
    exit /b 1
)
echo [OK] Git found
echo.

REM Install dependencies
echo [INFO] Installing dependencies...
call pnpm install
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Failed to install dependencies
    exit /b 1
)
echo [OK] Dependencies installed
echo.

REM Setup environment
if not exist .env (
    copy .env.example .env
    echo [OK] Created .env file from .env.example
    echo [WARNING] Please edit .env with your actual configuration values
) else (
    echo [INFO] .env file already exists, skipping
)
echo.

REM Build shared packages
echo [INFO] Building shared packages...
cd packages\common
call pnpm build
cd ..\..

cd packages\ui
call pnpm build
cd ..\..
echo [OK] Shared packages built
echo.

REM Setup Git
if not exist .git (
    echo [INFO] Initializing Git repository...
    git init
    git checkout -b main
    git checkout -b dev
    git checkout -b staging
    git checkout main
    
    git add .
    git commit -m "Initial commit: Todozo monorepo scaffold"
    echo [OK] Git repository initialized
) else (
    echo [INFO] Git repository already exists
)
echo.

echo ========================================
echo   Setup Complete!
echo ========================================
echo.
echo Next Steps:
echo.
echo 1. Configure your environment:
echo    Edit .env with your actual values
echo.
echo 2. Setup database (if using Railway):
echo    - Visit https://railway.app
echo    - Create PostgreSQL database
echo    - Copy DATABASE_URL to .env
echo    - Run: cd backend ^&^& pnpm prisma:migrate
echo.
echo 3. Start development:
echo    pnpm dev
echo.
echo 4. Access applications:
echo    - Web: http://localhost:3000
echo    - API: http://localhost:4000/api/health
echo.
echo Documentation:
echo    - SETUP.md - Quick start guide
echo    - MANUAL_SETUP.md - Step-by-step guide
echo    - PROJECT_SUMMARY.md - Complete overview
echo.
echo Happy coding!
echo.
pause

