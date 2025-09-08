const express = require('express')
const cors = require('cors')
const helmet = require('helmet')
const rateLimit = require('express-rate-limit')
const path = require('path')

// Import configuration and database
const config = require('./config')
const db = require('./database/db')

// Import routes
const authRoutes = require('./routes/auth')
const taskRoutes = require('./routes/tasks')
const goalRoutes = require('./routes/goals')
const scheduleRoutes = require('./routes/schedules')

// Create Express app
const app = express()

// Security middleware
app.use(helmet({
  crossOriginEmbedderPolicy: false,
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      styleSrc: ["'self'", "'unsafe-inline'"],
      scriptSrc: ["'self'"],
      imgSrc: ["'self'", "data:", "https:"],
    },
  },
}))

// Rate limiting
const limiter = rateLimit({
  windowMs: config.rateLimit.windowMs,
  max: config.rateLimit.max,
  message: {
    success: false,
    message: 'Too many requests from this IP, please try again later.'
  },
  standardHeaders: true,
  legacyHeaders: false,
})
app.use('/api/', limiter)

// CORS configuration
app.use(cors({
  origin: config.cors.origin,
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
  allowedHeaders: ['Content-Type', 'Authorization']
}))

// Body parsing middleware
app.use(express.json({ limit: '10mb' }))
app.use(express.urlencoded({ extended: true, limit: '10mb' }))

// Logging middleware
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`)
  next()
})

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({
    success: true,
    message: 'TaskFlow API is running',
    timestamp: new Date().toISOString(),
    environment: config.nodeEnv
  })
})

// API routes
app.use('/api/auth', authRoutes)
app.use('/api/tasks', taskRoutes)
app.use('/api/goals', goalRoutes)
app.use('/api/schedules', scheduleRoutes)

// API documentation endpoint
app.get('/api', (req, res) => {
  res.json({
    success: true,
    message: 'TaskFlow Pro API',
    version: '1.0.0',
    endpoints: {
      auth: {
        'POST /api/auth/register': 'Register new user',
        'POST /api/auth/login': 'Login user',
        'GET /api/auth/profile': 'Get user profile',
        'PUT /api/auth/profile': 'Update user profile',
        'PUT /api/auth/change-password': 'Change password',
        'POST /api/auth/logout': 'Logout user'
      },
      tasks: {
        'GET /api/tasks': 'Get all tasks',
        'GET /api/tasks/board': 'Get tasks organized by kanban columns',
        'POST /api/tasks': 'Create new task',
        'PUT /api/tasks/:id': 'Update task',
        'DELETE /api/tasks/:id': 'Delete task',
        'PATCH /api/tasks/:id/move': 'Move task between columns'
      },
      goals: {
        'GET /api/goals': 'Get user goals',
        'PUT /api/goals': 'Update user goals',
        'GET /api/goals/progress': 'Get goal progress'
      },
      schedules: {
        'GET /api/schedules?date=YYYY-MM-DD': 'Get schedules for date',
        'GET /api/schedules/range?startDate=...&endDate=...': 'Get schedules for date range',
        'POST /api/schedules': 'Create schedule item',
        'PUT /api/schedules/:id': 'Update schedule item',
        'DELETE /api/schedules/:id': 'Delete schedule item',
        'POST /api/schedules/bulk-save': 'Bulk save schedules for a date',
        'GET /api/schedules/stats': 'Get schedule statistics'
      }
    }
  })
})

// 404 handler for API routes
app.use('/api/*', (req, res) => {
  res.status(404).json({
    success: false,
    message: 'API endpoint not found',
    availableEndpoints: '/api'
  })
})

// Global error handler
app.use((err, req, res, next) => {
  console.error('Global error handler:', err)
  
  res.status(err.status || 500).json({
    success: false,
    message: config.nodeEnv === 'development' ? err.message : 'Internal server error',
    ...(config.nodeEnv === 'development' && { stack: err.stack })
  })
})

// Initialize database and start server
async function startServer() {
  try {
    // Connect to database
    await db.connect()
    console.log('Database connected successfully')

    // Start server
    const PORT = config.port
    app.listen(PORT, () => {
      console.log(`
🚀 TaskFlow Pro API Server Running!
📍 Port: ${PORT}
🌐 Environment: ${config.nodeEnv}
📊 Health Check: http://localhost:${PORT}/health
📚 API Docs: http://localhost:${PORT}/api
🔗 Frontend URL: ${config.cors.origin}
      `)
    })
  } catch (error) {
    console.error('Failed to start server:', error)
    process.exit(1)
  }
}

// Handle process termination
process.on('SIGINT', async () => {
  console.log('\n🛑 Received SIGINT, shutting down gracefully...')
  try {
    await db.close()
    console.log('Database connection closed')
    process.exit(0)
  } catch (error) {
    console.error('Error during shutdown:', error)
    process.exit(1)
  }
})

process.on('SIGTERM', async () => {
  console.log('\n🛑 Received SIGTERM, shutting down gracefully...')
  try {
    await db.close()
    console.log('Database connection closed')
    process.exit(0)
  } catch (error) {
    console.error('Error during shutdown:', error)
    process.exit(1)
  }
})

// Start the server
startServer()

module.exports = app
