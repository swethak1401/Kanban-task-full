const express = require('express')
const { v4: uuidv4 } = require('uuid')
const router = express.Router()

const db = require('../database/db')
const auth = require('../middleware/auth')
const { scheduleValidation, handleValidationErrors } = require('../middleware/validation')

// Get schedules for a specific date
router.get('/', auth, async (req, res) => {
  try {
    const { date } = req.query
    const userId = req.user.id

    if (!date) {
      return res.status(400).json({
        success: false,
        message: 'Date parameter is required (YYYY-MM-DD format)'
      })
    }

    const schedules = await db.query(
      'SELECT * FROM schedules WHERE user_id = ? AND date = ? ORDER BY time ASC',
      [userId, date]
    )

    res.json({
      success: true,
      data: { schedules, date }
    })
  } catch (error) {
    console.error('Get schedules error:', error)
    res.status(500).json({
      success: false,
      message: 'Server error fetching schedules'
    })
  }
})

// Get schedules for a date range
router.get('/range', auth, async (req, res) => {
  try {
    const { startDate, endDate } = req.query
    const userId = req.user.id

    if (!startDate || !endDate) {
      return res.status(400).json({
        success: false,
        message: 'Both startDate and endDate parameters are required'
      })
    }

    const schedules = await db.query(
      'SELECT * FROM schedules WHERE user_id = ? AND date BETWEEN ? AND ? ORDER BY date ASC, time ASC',
      [userId, startDate, endDate]
    )

    // Group schedules by date
    const schedulesByDate = {}
    schedules.forEach(schedule => {
      if (!schedulesByDate[schedule.date]) {
        schedulesByDate[schedule.date] = []
      }
      schedulesByDate[schedule.date].push(schedule)
    })

    res.json({
      success: true,
      data: {
        schedules: schedulesByDate,
        startDate,
        endDate
      }
    })
  } catch (error) {
    console.error('Get schedules range error:', error)
    res.status(500).json({
      success: false,
      message: 'Server error fetching schedules'
    })
  }
})

// Create new schedule item
router.post('/', auth, scheduleValidation, handleValidationErrors, async (req, res) => {
  try {
    const {
      date,
      title,
      time,
      duration,
      type,
      priority
    } = req.body

    const scheduleId = uuidv4()
    const userId = req.user.id

    await db.run(
      `INSERT INTO schedules (
        id, user_id, date, title, time, duration, type, priority
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [scheduleId, userId, date, title, time, duration, type, priority]
    )

    const newSchedule = await db.get(
      'SELECT * FROM schedules WHERE id = ?',
      [scheduleId]
    )

    res.status(201).json({
      success: true,
      message: 'Schedule item created successfully',
      data: { schedule: newSchedule }
    })
  } catch (error) {
    console.error('Create schedule error:', error)
    res.status(500).json({
      success: false,
      message: 'Server error creating schedule'
    })
  }
})

// Update schedule item
router.put('/:id', auth, async (req, res) => {
  try {
    const { id } = req.params
    const {
      title,
      time,
      duration,
      type,
      priority
    } = req.body

    // Check if schedule belongs to user
    const existingSchedule = await db.get(
      'SELECT * FROM schedules WHERE id = ? AND user_id = ?',
      [id, req.user.id]
    )

    if (!existingSchedule) {
      return res.status(404).json({
        success: false,
        message: 'Schedule item not found'
      })
    }

    // Build update query dynamically
    const updates = []
    const values = []

    if (title !== undefined) {
      updates.push('title = ?')
      values.push(title)
    }
    if (time !== undefined) {
      updates.push('time = ?')
      values.push(time)
    }
    if (duration !== undefined) {
      updates.push('duration = ?')
      values.push(duration)
    }
    if (type !== undefined) {
      updates.push('type = ?')
      values.push(type)
    }
    if (priority !== undefined) {
      updates.push('priority = ?')
      values.push(priority)
    }

    updates.push('updated_at = CURRENT_TIMESTAMP')
    values.push(id, req.user.id)

    if (updates.length === 1) { // Only updated_at
      return res.status(400).json({
        success: false,
        message: 'No fields to update'
      })
    }

    await db.run(
      `UPDATE schedules SET ${updates.join(', ')} WHERE id = ? AND user_id = ?`,
      values
    )

    const updatedSchedule = await db.get(
      'SELECT * FROM schedules WHERE id = ?',
      [id]
    )

    res.json({
      success: true,
      message: 'Schedule item updated successfully',
      data: { schedule: updatedSchedule }
    })
  } catch (error) {
    console.error('Update schedule error:', error)
    res.status(500).json({
      success: false,
      message: 'Server error updating schedule'
    })
  }
})

// Delete schedule item
router.delete('/:id', auth, async (req, res) => {
  try {
    const { id } = req.params

    // Check if schedule belongs to user
    const existingSchedule = await db.get(
      'SELECT * FROM schedules WHERE id = ? AND user_id = ?',
      [id, req.user.id]
    )

    if (!existingSchedule) {
      return res.status(404).json({
        success: false,
        message: 'Schedule item not found'
      })
    }

    await db.run(
      'DELETE FROM schedules WHERE id = ? AND user_id = ?',
      [id, req.user.id]
    )

    res.json({
      success: true,
      message: 'Schedule item deleted successfully'
    })
  } catch (error) {
    console.error('Delete schedule error:', error)
    res.status(500).json({
      success: false,
      message: 'Server error deleting schedule'
    })
  }
})

// Bulk save schedules for a date (replaces all existing schedules for that date)
router.post('/bulk-save', auth, async (req, res) => {
  try {
    const { date, schedules } = req.body
    const userId = req.user.id

    if (!date || !Array.isArray(schedules)) {
      return res.status(400).json({
        success: false,
        message: 'Date and schedules array are required'
      })
    }

    // Start transaction-like operation (SQLite doesn't have transactions in this simple setup)
    // Delete existing schedules for this date
    await db.run(
      'DELETE FROM schedules WHERE user_id = ? AND date = ?',
      [userId, date]
    )

    // Insert new schedules
    const createdSchedules = []
    for (const schedule of schedules) {
      const scheduleId = uuidv4()
      
      await db.run(
        `INSERT INTO schedules (
          id, user_id, date, title, time, duration, type, priority
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          scheduleId,
          userId,
          date,
          schedule.title,
          schedule.time,
          schedule.duration,
          schedule.type,
          schedule.priority
        ]
      )

      const newSchedule = await db.get(
        'SELECT * FROM schedules WHERE id = ?',
        [scheduleId]
      )
      
      createdSchedules.push(newSchedule)
    }

    res.json({
      success: true,
      message: `${createdSchedules.length} schedule items saved for ${date}`,
      data: { schedules: createdSchedules, date }
    })
  } catch (error) {
    console.error('Bulk save schedules error:', error)
    res.status(500).json({
      success: false,
      message: 'Server error bulk saving schedules'
    })
  }
})

// Get schedule statistics
router.get('/stats', auth, async (req, res) => {
  try {
    const { startDate, endDate } = req.query
    const userId = req.user.id

    let dateFilter = ''
    let params = [userId]

    if (startDate && endDate) {
      dateFilter = 'AND date BETWEEN ? AND ?'
      params.push(startDate, endDate)
    } else {
      // Default to current week
      dateFilter = "AND date >= date('now', '-7 days')"
    }

    const stats = await db.query(
      `SELECT 
        type,
        COUNT(*) as count,
        SUM(duration) as total_duration,
        AVG(duration) as avg_duration
      FROM schedules 
      WHERE user_id = ? ${dateFilter}
      GROUP BY type`,
      params
    )

    const totalStats = await db.get(
      `SELECT 
        COUNT(*) as total_items,
        SUM(duration) as total_duration,
        COUNT(DISTINCT date) as active_days
      FROM schedules 
      WHERE user_id = ? ${dateFilter}`,
      params
    )

    res.json({
      success: true,
      data: {
        breakdown: stats,
        totals: totalStats,
        period: {
          startDate: startDate || 'Past 7 days',
          endDate: endDate || 'Today'
        }
      }
    })
  } catch (error) {
    console.error('Get schedule stats error:', error)
    res.status(500).json({
      success: false,
      message: 'Server error fetching schedule statistics'
    })
  }
})

module.exports = router
