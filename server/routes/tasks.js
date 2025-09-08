const express = require('express')
const { v4: uuidv4 } = require('uuid')
const router = express.Router()

const db = require('../database/db')
const auth = require('../middleware/auth')
const { taskValidation, handleValidationErrors } = require('../middleware/validation')

// Get all tasks for user
router.get('/', auth, async (req, res) => {
  try {
    const tasks = await db.query(
      'SELECT * FROM tasks WHERE user_id = ? ORDER BY created_at DESC',
      [req.user.id]
    )

    // Parse customization JSON for each task
    const tasksWithCustomization = tasks.map(task => ({
      ...task,
      customization: task.customization ? JSON.parse(task.customization) : null,
      position: {
        x: task.position_x,
        y: task.position_y,
        z: task.position_z
      },
      createdAt: task.created_at,
      updatedAt: task.updated_at
    }))

    res.json({
      success: true,
      data: { tasks: tasksWithCustomization }
    })
  } catch (error) {
    console.error('Get tasks error:', error)
    res.status(500).json({
      success: false,
      message: 'Server error fetching tasks'
    })
  }
})

// Get tasks organized by columns (for Kanban board)
router.get('/board', auth, async (req, res) => {
  try {
    const tasks = await db.query(
      'SELECT * FROM tasks WHERE user_id = ? ORDER BY created_at ASC',
      [req.user.id]
    )

    // Organize tasks by status
    const columns = {
      todo: {
        id: 'todo',
        title: 'Mission Queue',
        status: 'todo',
        color: '#06b6d4',
        position: { x: -8, y: 0, z: 0 },
        tasks: []
      },
      inprogress: {
        id: 'inprogress',
        title: 'Active Operations',
        status: 'inprogress',
        color: '#f59e0b',
        position: { x: 0, y: 0, z: 0 },
        tasks: []
      },
      done: {
        id: 'done',
        title: 'Mission Complete',
        status: 'done',
        color: '#10b981',
        position: { x: 8, y: 0, z: 0 },
        tasks: []
      }
    }

    tasks.forEach(task => {
      const formattedTask = {
        ...task,
        customization: task.customization ? JSON.parse(task.customization) : {
          size: 1,
          opacity: 0.9,
          glowIntensity: 1
        },
        position: {
          x: task.position_x,
          y: task.position_y,
          z: task.position_z
        },
        createdAt: new Date(task.created_at),
        updatedAt: new Date(task.updated_at)
      }

      if (columns[task.status]) {
        columns[task.status].tasks.push(formattedTask)
      }
    })

    const board = {
      id: 'main-board',
      title: 'Task Management Board',
      columns: Object.values(columns),
      settings: {
        theme: 'space',
        particleCount: 2000,
        glowIntensity: 1
      }
    }

    res.json({
      success: true,
      data: { board }
    })
  } catch (error) {
    console.error('Get board error:', error)
    res.status(500).json({
      success: false,
      message: 'Server error fetching board'
    })
  }
})

// Create new task
router.post('/', auth, taskValidation, handleValidationErrors, async (req, res) => {
  try {
    const {
      title,
      description,
      status,
      priority,
      color,
      position,
      customization
    } = req.body

    const taskId = uuidv4()
    const userId = req.user.id

    await db.run(
      `INSERT INTO tasks (
        id, user_id, title, description, status, priority, color,
        position_x, position_y, position_z, customization
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        taskId,
        userId,
        title,
        description || '',
        status,
        priority,
        color || '#06b6d4',
        position?.x || 0,
        position?.y || 0,
        position?.z || 0,
        customization ? JSON.stringify(customization) : JSON.stringify({
          size: 1,
          opacity: 0.9,
          glowIntensity: 1
        })
      ]
    )

    const newTask = await db.get(
      'SELECT * FROM tasks WHERE id = ?',
      [taskId]
    )

    res.status(201).json({
      success: true,
      message: 'Task created successfully',
      data: {
        task: {
          ...newTask,
          customization: JSON.parse(newTask.customization),
          position: {
            x: newTask.position_x,
            y: newTask.position_y,
            z: newTask.position_z
          },
          createdAt: newTask.created_at,
          updatedAt: newTask.updated_at
        }
      }
    })
  } catch (error) {
    console.error('Create task error:', error)
    res.status(500).json({
      success: false,
      message: 'Server error creating task'
    })
  }
})

// Update task
router.put('/:id', auth, async (req, res) => {
  try {
    const { id } = req.params
    const {
      title,
      description,
      status,
      priority,
      color,
      position,
      customization
    } = req.body

    // Check if task belongs to user
    const existingTask = await db.get(
      'SELECT * FROM tasks WHERE id = ? AND user_id = ?',
      [id, req.user.id]
    )

    if (!existingTask) {
      return res.status(404).json({
        success: false,
        message: 'Task not found'
      })
    }

    // Build update query dynamically
    const updates = []
    const values = []

    if (title !== undefined) {
      updates.push('title = ?')
      values.push(title)
    }
    if (description !== undefined) {
      updates.push('description = ?')
      values.push(description)
    }
    if (status !== undefined) {
      updates.push('status = ?')
      values.push(status)
    }
    if (priority !== undefined) {
      updates.push('priority = ?')
      values.push(priority)
    }
    if (color !== undefined) {
      updates.push('color = ?')
      values.push(color)
    }
    if (position !== undefined) {
      updates.push('position_x = ?, position_y = ?, position_z = ?')
      values.push(position.x || 0, position.y || 0, position.z || 0)
    }
    if (customization !== undefined) {
      updates.push('customization = ?')
      values.push(JSON.stringify(customization))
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
      `UPDATE tasks SET ${updates.join(', ')} WHERE id = ? AND user_id = ?`,
      values
    )

    const updatedTask = await db.get(
      'SELECT * FROM tasks WHERE id = ?',
      [id]
    )

    res.json({
      success: true,
      message: 'Task updated successfully',
      data: {
        task: {
          ...updatedTask,
          customization: JSON.parse(updatedTask.customization),
          position: {
            x: updatedTask.position_x,
            y: updatedTask.position_y,
            z: updatedTask.position_z
          },
          createdAt: updatedTask.created_at,
          updatedAt: updatedTask.updated_at
        }
      }
    })
  } catch (error) {
    console.error('Update task error:', error)
    res.status(500).json({
      success: false,
      message: 'Server error updating task'
    })
  }
})

// Delete task
router.delete('/:id', auth, async (req, res) => {
  try {
    const { id } = req.params

    // Check if task belongs to user
    const existingTask = await db.get(
      'SELECT * FROM tasks WHERE id = ? AND user_id = ?',
      [id, req.user.id]
    )

    if (!existingTask) {
      return res.status(404).json({
        success: false,
        message: 'Task not found'
      })
    }

    await db.run(
      'DELETE FROM tasks WHERE id = ? AND user_id = ?',
      [id, req.user.id]
    )

    res.json({
      success: true,
      message: 'Task deleted successfully'
    })
  } catch (error) {
    console.error('Delete task error:', error)
    res.status(500).json({
      success: false,
      message: 'Server error deleting task'
    })
  }
})

// Move task to different column
router.patch('/:id/move', auth, async (req, res) => {
  try {
    const { id } = req.params
    const { newStatus, position } = req.body

    if (!['todo', 'inprogress', 'done'].includes(newStatus)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid status'
      })
    }

    // Check if task belongs to user
    const existingTask = await db.get(
      'SELECT * FROM tasks WHERE id = ? AND user_id = ?',
      [id, req.user.id]
    )

    if (!existingTask) {
      return res.status(404).json({
        success: false,
        message: 'Task not found'
      })
    }

    await db.run(
      `UPDATE tasks SET 
        status = ?, 
        position_x = ?, 
        position_y = ?, 
        position_z = ?,
        updated_at = CURRENT_TIMESTAMP 
      WHERE id = ? AND user_id = ?`,
      [
        newStatus,
        position?.x || 0,
        position?.y || 0,
        position?.z || 0,
        id,
        req.user.id
      ]
    )

    res.json({
      success: true,
      message: 'Task moved successfully'
    })
  } catch (error) {
    console.error('Move task error:', error)
    res.status(500).json({
      success: false,
      message: 'Server error moving task'
    })
  }
})

module.exports = router
