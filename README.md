# 🌟 TaskFlow Pro

A modern, full-stack productivity application with **3D Kanban boards**, **user authentication**, and **comprehensive task management**. Built with Next.js, Node.js, and SQLite.

![TaskFlow Pro](https://img.shields.io/badge/TaskFlow-Pro-blue?style=for-the-badge)
![Next.js](https://img.shields.io/badge/Next.js-14-black?style=flat-square&logo=next.js)
![Node.js](https://img.shields.io/badge/Node.js-Express-green?style=flat-square&logo=node.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.3-blue?style=flat-square&logo=typescript)
![SQLite](https://img.shields.io/badge/SQLite-Database-lightgrey?style=flat-square&logo=sqlite)

## ✨ Features

### 🔐 **Authentication & Security**
- **User Registration & Login** with JWT tokens
- **Secure password hashing** with bcryptjs
- **Protected routes** and session management
- **Rate limiting** and security headers

### 📋 **Task Management**
- **Drag & Drop Kanban Board** with 3 columns (Todo, In Progress, Done)
- **Task Creation & Editing** with descriptions and priorities
- **Task Customization** with colors and visual effects
- **Real-time Updates** and smooth animations

### 🎯 **Productivity Features**
- **Goal Setting** for daily, weekly, and monthly targets
- **Schedule Management** with daily planning
- **Pomodoro Timer** for focused work sessions
- **Analytics Dashboard** with productivity insights
- **Progress Tracking** and statistics

### 🎨 **Modern UI/UX**
- **Interactive Geometric Background** with moving shapes
- **Responsive Design** that works on all devices
- **Dark Theme** with sleek, minimalistic styling
- **Smooth Animations** powered by Framer Motion
- **Real-time Clock** and status indicators

### 🔄 **Data Persistence**
- **SQLite Database** for reliable data storage
- **User-specific Data** with proper isolation
- **Backup & Recovery** capabilities
- **Migration Support** from localStorage

## 🛠️ Technology Stack

### **Frontend**
- **Next.js 14** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first styling
- **Framer Motion** - Smooth animations
- **Lucide React** - Beautiful icons
- **Zustand** - State management

### **Backend**
- **Node.js & Express** - Server framework
- **SQLite** - Lightweight database
- **JWT** - Authentication tokens
- **bcryptjs** - Password hashing
- **express-validator** - Input validation
- **Helmet** - Security middleware

### **Development & Deployment**
- **TypeScript** throughout the stack
- **ESLint** for code quality
- **Railway** for backend deployment
- **Vercel** for frontend deployment

## 🚀 Quick Start

### **Prerequisites**
- Node.js 18+ 
- npm or yarn
- Git

### **1. Clone the Repository**
```bash
git clone https://github.com/yourusername/taskflow-pro.git
cd taskflow-pro
```

### **2. Install Dependencies**

**Frontend:**
```bash
npm install
```

**Backend:**
```bash
cd server
npm install
```

### **3. Initialize Database**
```bash
cd server
npm run init-db
```

### **4. Start Development Servers**

**Backend (Terminal 1):**
```bash
cd server
npm run dev
```

**Frontend (Terminal 2):**
```bash
npm run dev
```

### **5. Open Your Browser**
- Visit: http://localhost:3000
- Create an account or login
- Start managing your tasks! 🎉

## 📱 Usage Guide

### **Getting Started**
1. **Create Account**: Register with your email and password
2. **Login**: Access your personal dashboard
3. **Add Tasks**: Click "New Task" to create your first task
4. **Organize**: Drag tasks between Todo, In Progress, and Done columns
5. **Set Goals**: Use the Analytics dashboard to set productivity goals
6. **Schedule**: Plan your day with the scheduling feature

### **Features Overview**

#### **Task Management**
- **Create**: Add tasks with titles, descriptions, and priorities
- **Edit**: Click any task to modify its details
- **Move**: Drag tasks between columns or use the move button
- **Customize**: Change colors and visual effects
- **Delete**: Remove completed or unwanted tasks

#### **Productivity Tools**
- **Pomodoro Timer**: 25-minute focused work sessions
- **Goal Setting**: Set daily hours, weekly tasks, monthly projects
- **Analytics**: View your productivity statistics
- **Scheduling**: Plan your daily activities

#### **Profile Management**
- **View Profile**: See your user information
- **Update Details**: Change your name and avatar
- **Change Password**: Update your password securely
- **Logout**: Secure session termination

## 🚀 Deployment

### **Quick Deploy with Scripts**

**Windows:**
```bash
deploy.bat
```

**macOS/Linux:**
```bash
chmod +x deploy.sh
./deploy.sh
```

### **Manual Deployment**

See our comprehensive [**Deployment Guide**](deployment-guide.md) for step-by-step instructions.

#### **Backend (Railway)**
1. Push code to GitHub
2. Connect Railway to your repository
3. Select `server` folder as root
4. Add environment variables
5. Deploy automatically

#### **Frontend (Vercel)**
1. Connect Vercel to your GitHub repository
2. Configure build settings
3. Add environment variables
4. Deploy with one click

## 🔧 Configuration

### **Environment Variables**

**Frontend (.env.local):**
```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

**Backend (.env or Railway):**
```env
NODE_ENV=production
JWT_SECRET=your-secure-secret
FRONTEND_URL=https://your-app.vercel.app
PORT=5000
```

### **Database Configuration**
- **Development**: SQLite file in `server/database/`
- **Production**: Persistent SQLite with Railway volumes
- **Backup**: Database files are portable and easy to backup

## 🧪 API Documentation

### **Authentication**
- `POST /api/auth/register` - Create new account
- `POST /api/auth/login` - User login
- `GET /api/auth/profile` - Get user profile
- `PUT /api/auth/profile` - Update profile
- `POST /api/auth/logout` - Logout user

### **Tasks**
- `GET /api/tasks/board` - Get Kanban board
- `POST /api/tasks` - Create task
- `PUT /api/tasks/:id` - Update task
- `DELETE /api/tasks/:id` - Delete task
- `PATCH /api/tasks/:id/move` - Move task

### **Goals & Schedules**
- `GET /api/goals` - Get user goals
- `PUT /api/goals` - Update goals
- `GET /api/schedules?date=YYYY-MM-DD` - Get schedules
- `POST /api/schedules` - Create schedule

**Full API docs**: Visit `/api` endpoint on your deployed backend

## 🤝 Contributing

1. **Fork** the repository
2. **Create** a feature branch (`git checkout -b feature/amazing-feature`)
3. **Commit** your changes (`git commit -m 'Add amazing feature'`)
4. **Push** to the branch (`git push origin feature/amazing-feature`)
5. **Open** a Pull Request

## 📄 License

This project is licensed under the **MIT License** - see the [LICENSE](LICENSE) file for details.

## 🎯 Roadmap

### **Upcoming Features**
- [ ] **Team Collaboration** - Share boards with team members
- [ ] **Real-time Sync** - WebSocket integration for live updates
- [ ] **Mobile App** - React Native mobile version
- [ ] **Advanced Analytics** - Detailed productivity reports
- [ ] **Integrations** - Slack, Google Calendar, GitHub
- [ ] **Themes** - Multiple color schemes and layouts
- [ ] **Notifications** - Email and push notifications
- [ ] **Export/Import** - Data portability features

### **Performance Improvements**
- [ ] **Caching** - Redis integration for better performance
- [ ] **CDN** - Asset optimization and delivery
- [ ] **PWA** - Progressive Web App features
- [ ] **Offline Support** - Work without internet connection

## 🆘 Support

### **Getting Help**
- 📖 **Documentation**: Check our guides and API docs
- 🐛 **Issues**: Report bugs on GitHub Issues
- 💬 **Discussions**: Join GitHub Discussions for questions
- 📧 **Contact**: Reach out for additional support

### **Common Issues**
- **CORS Errors**: Check frontend/backend URL configuration
- **Authentication**: Verify JWT secret and token handling
- **Database**: Ensure SQLite file permissions and initialization

## 🎉 Acknowledgments

- **Next.js Team** for the amazing React framework
- **Express.js** for the robust backend framework
- **Framer Motion** for beautiful animations
- **Tailwind CSS** for the utility-first styling
- **Lucide** for the beautiful icon set

---

**Built with ❤️ for productivity enthusiasts**

**🌟 Star this repo if you find it helpful!**

[⬆ Back to Top](#-taskflow-pro)