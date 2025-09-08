# 🚀 TaskFlow Pro Deployment Guide

This guide will help you deploy both the frontend (Next.js) and backend (Node.js) to production.

## 📋 Prerequisites

1. **GitHub Account** - To host your code
2. **Railway Account** - For backend deployment (free tier available)
3. **Vercel Account** - For frontend deployment (free tier available)

## 🔧 Step 1: Prepare Your Code

### 1.1 Push to GitHub
```bash
# Initialize git repository (if not already done)
git init
git add .
git commit -m "Initial commit: TaskFlow Pro with authentication"

# Create GitHub repository and push
git remote add origin https://github.com/yourusername/taskflow-pro.git
git push -u origin main
```

### 1.2 Environment Variables Setup
You'll need these environment variables for production:

**Backend (.env or Railway environment)**:
```env
NODE_ENV=production
PORT=5000
JWT_SECRET=your-super-secure-jwt-secret-for-production
JWT_EXPIRES_IN=7d
DB_PATH=./database/taskflow.db
FRONTEND_URL=https://your-frontend-domain.vercel.app
```

**Frontend (Vercel environment)**:
```env
NEXT_PUBLIC_API_URL=https://your-backend-domain.railway.app/api
```

## 🚂 Step 2: Deploy Backend to Railway

### 2.1 Create Railway Account
1. Go to [Railway.app](https://railway.app)
2. Sign up with GitHub
3. Click "New Project"

### 2.2 Deploy Backend
1. **Connect GitHub**: Select your repository
2. **Select Service**: Choose the `server` folder as root
3. **Configure Environment Variables**:
   ```env
   NODE_ENV=production
   JWT_SECRET=your-super-secure-jwt-secret-123456789
   FRONTEND_URL=https://your-app-name.vercel.app
   ```
4. **Deploy**: Railway will automatically build and deploy

### 2.3 Get Your Backend URL
- After deployment, Railway will provide a URL like:
  `https://your-app-name.railway.app`
- Test it by visiting: `https://your-app-name.railway.app/health`

## ⚡ Step 3: Deploy Frontend to Vercel

### 3.1 Create Vercel Account
1. Go to [Vercel.com](https://vercel.com)
2. Sign up with GitHub
3. Click "New Project"

### 3.2 Deploy Frontend
1. **Import Repository**: Select your GitHub repository
2. **Framework**: Vercel auto-detects Next.js
3. **Root Directory**: Leave as root (not the server folder)
4. **Environment Variables**: Add:
   ```env
   NEXT_PUBLIC_API_URL=https://your-backend-domain.railway.app/api
   ```
5. **Deploy**: Click "Deploy"

### 3.3 Update Backend CORS
After getting your Vercel URL, update Railway environment:
```env
FRONTEND_URL=https://your-app-name.vercel.app
```

## 🔗 Step 4: Connect Frontend and Backend

### 4.1 Update Frontend Environment
In Vercel dashboard:
1. Go to Project Settings → Environment Variables
2. Update `NEXT_PUBLIC_API_URL` to your Railway backend URL
3. Redeploy the frontend

### 4.2 Update Backend CORS
In Railway dashboard:
1. Go to Variables
2. Update `FRONTEND_URL` to your Vercel frontend URL
3. The backend will automatically redeploy

## ✅ Step 5: Test Your Deployment

1. **Visit Your App**: Go to your Vercel URL
2. **Test Registration**: Create a new account
3. **Test Login**: Login with your account
4. **Test Features**: Create tasks, set goals, make schedules
5. **Test Persistence**: Logout and login again to verify data persistence

## 🛠️ Alternative Deployment Options

### Backend Alternatives to Railway:
- **Render**: Similar to Railway, free tier available
- **Heroku**: Classic choice, no longer has free tier
- **DigitalOcean App Platform**: Good performance
- **AWS/GCP/Azure**: More complex but scalable

### Frontend Alternatives to Vercel:
- **Netlify**: Great for static sites
- **GitHub Pages**: Free but limited
- **Cloudflare Pages**: Fast global CDN

## 🔧 Environment Configuration Templates

### Railway Environment Variables (Backend)
```env
NODE_ENV=production
PORT=5000
JWT_SECRET=your-super-secure-jwt-secret-change-this-in-production
JWT_EXPIRES_IN=7d
DB_PATH=./database/taskflow.db
FRONTEND_URL=https://taskflow-pro.vercel.app
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
```

### Vercel Environment Variables (Frontend)
```env
NEXT_PUBLIC_API_URL=https://taskflow-backend.railway.app/api
```

## 🚨 Security Checklist

- [ ] Change default JWT secret to a strong, unique value
- [ ] Use HTTPS for both frontend and backend
- [ ] Verify CORS settings allow only your frontend domain
- [ ] Test authentication flows in production
- [ ] Verify rate limiting is working
- [ ] Check that database is properly initialized

## 📊 Monitoring Your App

### Backend Health Check
- URL: `https://your-backend.railway.app/health`
- Should return: `{"success": true, "message": "TaskFlow API is running"}`

### Frontend Check
- URL: `https://your-frontend.vercel.app`
- Should redirect to `/auth` if not logged in
- Should show main app if logged in

## 🐛 Troubleshooting

### Common Issues:

1. **CORS Errors**
   - Check `FRONTEND_URL` in backend environment
   - Ensure no trailing slashes in URLs

2. **Authentication Failures**
   - Verify `NEXT_PUBLIC_API_URL` points to correct backend
   - Check JWT secret is the same in production

3. **Database Issues**
   - Backend logs will show SQLite connection status
   - Database file is created automatically on first run

4. **Build Failures**
   - Check all dependencies are in package.json
   - Verify Node.js version compatibility

### Getting Logs:
- **Railway**: Go to your service → Deployments → View Logs
- **Vercel**: Go to your project → Functions → View Logs

## 🎉 Success!

Your TaskFlow Pro app is now live! 🌟

**Share your deployed app:**
- Frontend: `https://your-app-name.vercel.app`
- Backend API: `https://your-backend-name.railway.app/api`

**What's working:**
✅ User registration and authentication
✅ Task management with drag & drop
✅ Goal setting and tracking
✅ Schedule management
✅ Data persistence in database
✅ Responsive design
✅ Real-time updates

---

**Happy productivity! 🚀**
