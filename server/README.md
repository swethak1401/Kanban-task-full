# TaskFlow Pro Backend API

A comprehensive Node.js/Express backend API for the TaskFlow Pro productivity application with JWT authentication and SQLite database.

## 🚀 Features

- **User Authentication**: Registration, login, profile management
- **Task Management**: Full CRUD operations for Kanban tasks
- **Goal Setting**: Productivity goals with progress tracking
- **Schedule Management**: Daily scheduling with statistics
- **Security**: JWT tokens, rate limiting, input validation
- **Database**: SQLite for local development, easy deployment

## 📋 Prerequisites

- Node.js 16+ 
- npm or yarn

## 🛠️ Installation

1. **Navigate to server directory**:
   ```bash
   cd server
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Initialize database**:
   ```bash
   npm run init-db
   ```

4. **Start development server**:
   ```bash
   npm run dev
   ```

## 🔧 Configuration

The server uses these default settings (configurable in `config.js`):

- **Port**: 5000
- **Database**: `./database/taskflow.db`
- **JWT Secret**: Change in production!
- **CORS Origin**: `http://localhost:3000`

## 📚 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile (requires auth)
- `PUT /api/auth/profile` - Update profile (requires auth)
- `PUT /api/auth/change-password` - Change password (requires auth)

### Tasks
- `GET /api/tasks` - Get all user tasks
- `GET /api/tasks/board` - Get Kanban board structure
- `POST /api/tasks` - Create new task
- `PUT /api/tasks/:id` - Update task
- `DELETE /api/tasks/:id` - Delete task
- `PATCH /api/tasks/:id/move` - Move task between columns

### Goals
- `GET /api/goals` - Get user goals
- `PUT /api/goals` - Update goals
- `GET /api/goals/progress` - Get goal progress

### Schedules
- `GET /api/schedules?date=YYYY-MM-DD` - Get schedules for date
- `POST /api/schedules` - Create schedule item
- `PUT /api/schedules/:id` - Update schedule item
- `DELETE /api/schedules/:id` - Delete schedule item
- `POST /api/schedules/bulk-save` - Bulk save schedules

## 🔐 Authentication

All protected routes require a JWT token in the Authorization header:

```
Authorization: Bearer your-jwt-token
```

## 📊 Database Schema

### Users
```sql
- id (INTEGER PRIMARY KEY)
- email (TEXT UNIQUE)
- password (TEXT HASHED)
- name (TEXT)
- avatar (TEXT)
- created_at, updated_at
```

### Tasks
```sql
- id (TEXT UUID)
- user_id (INTEGER FK)
- title, description
- status (todo/inprogress/done)
- priority (low/medium/high)
- color, position_x/y/z
- customization (JSON)
- created_at, updated_at
```

### Goals
```sql
- id (INTEGER PRIMARY KEY)
- user_id (INTEGER FK)
- daily_hours, weekly_tasks, monthly_projects
- created_at, updated_at
```

### Schedules
```sql
- id (TEXT UUID)
- user_id (INTEGER FK)
- date, title, time
- duration, type, priority
- created_at, updated_at
```

## 🧪 Testing the API

### Register a new user:
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123",
    "name": "Test User"
  }'
```

### Login:
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123"
  }'
```

### Create a task (with token):
```bash
curl -X POST http://localhost:5000/api/tasks \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "title": "Test Task",
    "description": "A test task",
    "status": "todo",
    "priority": "medium"
  }'
```

## 📝 Scripts

- `npm start` - Start production server
- `npm run dev` - Start development server with nodemon
- `npm run init-db` - Initialize database tables

## 🔒 Security Features

- **Password Hashing**: bcryptjs with salt rounds
- **JWT Tokens**: Secure user sessions
- **Rate Limiting**: Prevents API abuse
- **Input Validation**: express-validator
- **CORS**: Configured for frontend
- **Helmet**: Security headers

## 🚀 Deployment Ready

The backend is configured for easy deployment:

1. **Environment Variables**: Use `config.js` for production settings
2. **Database**: SQLite file is portable and zero-config
3. **Security**: All security middleware included
4. **Logging**: Request logging and error handling
5. **Health Check**: `/health` endpoint for monitoring

## 🔗 Integration with Frontend

To connect your Next.js frontend:

1. **Update API calls** to use `http://localhost:5000/api`
2. **Add authentication** using JWT tokens
3. **Replace localStorage** with API calls
4. **Handle loading states** and errors

Example frontend API service:

```javascript
const API_BASE = 'http://localhost:5000/api'

const apiCall = async (endpoint, options = {}) => {
  const token = localStorage.getItem('token')
  const response = await fetch(`${API_BASE}${endpoint}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(token && { 'Authorization': `Bearer ${token}` }),
      ...options.headers
    },
    ...options
  })
  return response.json()
}
```

## 🎯 Next Steps

1. **Connect frontend** to use backend APIs
2. **Add data migration** from localStorage
3. **Implement real-time features** (WebSockets)
4. **Add email notifications**
5. **Deploy to production** (Railway, Heroku, etc.)

---

**Ready to power your TaskFlow Pro with a robust backend! 🌟**
