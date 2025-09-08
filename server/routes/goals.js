const express = require('express')
const router = express.Router()

const db = require('../database/db')
const auth = require('../middleware/auth')
const { goalValidation, handleValidationErrors } = require('../middleware/validation')

// Get user's goals
router.get('/', auth, async (req, res) => {
  try {
    const goals = await db.get(
      'SELECT * FROM goals WHERE user_id = ? ORDER BY created_at DESC LIMIT 1',
      [req.user.id]
    )

    if (!goals) {
      // Create default goals if none exist
      const result = await db.run(
        'INSERT INTO goals (user_id, daily_hours, weekly_tasks, monthly_projects) VALUES (?, ?, ?, ?)',
        [req.user.id, 8, 35, 3]
      )

      const newGoals = await db.get(
        'SELECT * FROM goals WHERE id = ?',
        [result.id]
      )

      return res.json({
        success: true,
        data: { goals: newGoals }
      })
    }

    res.json({
      success: true,
      data: { goals }
    })
  } catch (error) {
    console.error('Get goals error:', error)
    res.status(500).json({
      success: false,
      message: 'Server error fetching goals'
    })
  }
})

// Update goals
router.put('/', auth, goalValidation, handleValidationErrors, async (req, res) => {
  try {
    const { daily_hours, weekly_tasks, monthly_projects } = req.body
    const userId = req.user.id

    // Check if goals exist
    const existingGoals = await db.get(
      'SELECT id FROM goals WHERE user_id = ?',
      [userId]
    )

    if (existingGoals) {
      // Update existing goals
      await db.run(
        `UPDATE goals SET 
          daily_hours = ?, 
          weekly_tasks = ?, 
          monthly_projects = ?,
          updated_at = CURRENT_TIMESTAMP
        WHERE user_id = ?`,
        [daily_hours, weekly_tasks, monthly_projects, userId]
      )
    } else {
      // Create new goals
      await db.run(
        'INSERT INTO goals (user_id, daily_hours, weekly_tasks, monthly_projects) VALUES (?, ?, ?, ?)',
        [userId, daily_hours, weekly_tasks, monthly_projects]
      )
    }

    const updatedGoals = await db.get(
      'SELECT * FROM goals WHERE user_id = ? ORDER BY created_at DESC LIMIT 1',
      [userId]
    )

    res.json({
      success: true,
      message: 'Goals updated successfully',
      data: { goals: updatedGoals }
    })
  } catch (error) {
    console.error('Update goals error:', error)
    res.status(500).json({
      success: false,
      message: 'Server error updating goals'
    })
  }
})

// Get goal progress
router.get('/progress', auth, async (req, res) => {
  try {
    const { period = 'week' } = req.query
    const userId = req.user.id

    // Get current goals
    const goals = await db.get(
      'SELECT * FROM goals WHERE user_id = ? ORDER BY created_at DESC LIMIT 1',
      [userId]
    )

    if (!goals) {
      return res.status(404).json({
        success: false,
        message: 'No goals found'
      })
    }

    let dateFilter = ''
    let params = [userId]

    if (period === 'day') {
      dateFilter = "AND date = date('now')"
    } else if (period === 'week') {
      dateFilter = "AND date >= date('now', '-7 days')"
    } else if (period === 'month') {
      dateFilter = "AND date >= date('now', '-30 days')"
    }

    // Get productivity stats
    const stats = await db.query(
      `SELECT 
        SUM(tasks_completed) as total_tasks,
        SUM(hours_worked) as total_hours,
        COUNT(DISTINCT date) as active_days
      FROM productivity_stats 
      WHERE user_id = ? ${dateFilter}`,
      params
    )

    const progress = {
      goals: {
        daily_hours: goals.daily_hours,
        weekly_tasks: goals.weekly_tasks,
        monthly_projects: goals.monthly_projects
      },
      current: {
        tasks_completed: stats[0]?.total_tasks || 0,
        hours_worked: stats[0]?.total_hours || 0,
        active_days: stats[0]?.active_days || 0
      },
      period
    }

    // Calculate percentage completion
    if (period === 'day') {
      progress.completion = {
        hours: Math.min((progress.current.hours_worked / goals.daily_hours) * 100, 100)
      }
    } else if (period === 'week') {
      progress.completion = {
        tasks: Math.min((progress.current.tasks_completed / goals.weekly_tasks) * 100, 100)
      }
    }

    res.json({
      success: true,
      data: { progress }
    })
  } catch (error) {
    console.error('Get goal progress error:', error)
    res.status(500).json({
      success: false,
      message: 'Server error fetching goal progress'
    })
  }
})

module.exports = router
