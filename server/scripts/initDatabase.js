const db = require('../database/db')

async function initializeDatabase() {
  try {
    console.log('🗄️  Initializing TaskFlow Database...')
    
    await db.connect()
    console.log('✅ Database initialized successfully!')
    
    console.log('📊 Database structure:')
    console.log('   - users: User accounts and profiles')
    console.log('   - tasks: Kanban tasks with customization')
    console.log('   - goals: User productivity goals')
    console.log('   - schedules: Daily schedule items')
    console.log('   - productivity_stats: Activity tracking')
    console.log('   - user_sessions: Session management')
    
    await db.close()
    console.log('🔒 Database connection closed')
    
  } catch (error) {
    console.error('❌ Database initialization failed:', error)
    process.exit(1)
  }
}

initializeDatabase()
