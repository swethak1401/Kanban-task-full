@echo off
REM TaskFlow Pro Deployment Script for Windows
echo 🚀 TaskFlow Pro Deployment Helper
echo ==================================

REM Check if git is initialized
if not exist ".git" (
    echo 📁 Initializing Git repository...
    git init
)

REM Add all files
echo 📦 Adding files to Git...
git add .

REM Commit changes
echo 💾 Committing changes...
set /p commit_msg="Enter commit message (or press Enter for default): "
if "%commit_msg%"=="" set commit_msg=Deploy TaskFlow Pro with authentication
git commit -m "%commit_msg%"

REM Check if origin exists
git remote get-url origin >nul 2>&1
if errorlevel 1 (
    echo 🔗 Setting up Git remote...
    set /p repo_url="Enter your GitHub repository URL: "
    git remote add origin "%repo_url%"
)

REM Push to GitHub
echo ⬆️ Pushing to GitHub...
git push -u origin main

echo.
echo ✅ Code pushed to GitHub!
echo.
echo 📋 Next Steps:
echo 1. Deploy Backend to Railway:
echo    - Go to https://railway.app
echo    - Create new project from GitHub
echo    - Select 'server' folder as root
echo    - Add environment variables (see deployment-guide.md)
echo.
echo 2. Deploy Frontend to Vercel:
echo    - Go to https://vercel.com
echo    - Import your GitHub repository
echo    - Add NEXT_PUBLIC_API_URL environment variable
echo.
echo 3. Update CORS settings in backend with your Vercel URL
echo.
echo 📖 See deployment-guide.md for detailed instructions!
echo.
echo 🌟 Your TaskFlow Pro will be live soon!
pause
