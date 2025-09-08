#!/bin/bash

# TaskFlow Pro Deployment Script
echo "🚀 TaskFlow Pro Deployment Helper"
echo "=================================="

# Check if git is initialized
if [ ! -d ".git" ]; then
    echo "📁 Initializing Git repository..."
    git init
fi

# Add all files
echo "📦 Adding files to Git..."
git add .

# Commit changes
echo "💾 Committing changes..."
read -p "Enter commit message (or press Enter for default): " commit_msg
if [ -z "$commit_msg" ]; then
    commit_msg="Deploy TaskFlow Pro with authentication"
fi
git commit -m "$commit_msg"

# Check if origin exists
if ! git remote get-url origin > /dev/null 2>&1; then
    echo "🔗 Setting up Git remote..."
    read -p "Enter your GitHub repository URL: " repo_url
    git remote add origin "$repo_url"
fi

# Push to GitHub
echo "⬆️ Pushing to GitHub..."
git push -u origin main

echo ""
echo "✅ Code pushed to GitHub!"
echo ""
echo "📋 Next Steps:"
echo "1. Deploy Backend to Railway:"
echo "   - Go to https://railway.app"
echo "   - Create new project from GitHub"
echo "   - Select 'server' folder as root"
echo "   - Add environment variables (see deployment-guide.md)"
echo ""
echo "2. Deploy Frontend to Vercel:"
echo "   - Go to https://vercel.com"
echo "   - Import your GitHub repository"
echo "   - Add NEXT_PUBLIC_API_URL environment variable"
echo ""
echo "3. Update CORS settings in backend with your Vercel URL"
echo ""
echo "📖 See deployment-guide.md for detailed instructions!"
echo ""
echo "🌟 Your TaskFlow Pro will be live soon!"
