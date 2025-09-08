const { body, validationResult } = require('express-validator')

// Validation rules
const registerValidation = [
  body('email')
    .isEmail()
    .normalizeEmail()
    .withMessage('Please provide a valid email'),
  body('password')
    .isLength({ min: 6 })
    .withMessage('Password must be at least 6 characters long'),
  body('name')
    .trim()
    .isLength({ min: 2, max: 50 })
    .withMessage('Name must be between 2 and 50 characters'),
]

const loginValidation = [
  body('email')
    .isEmail()
    .normalizeEmail()
    .withMessage('Please provide a valid email'),
  body('password')
    .notEmpty()
    .withMessage('Password is required'),
]

const taskValidation = [
  body('title')
    .trim()
    .isLength({ min: 1, max: 200 })
    .withMessage('Title must be between 1 and 200 characters'),
  body('description')
    .optional()
    .trim()
    .isLength({ max: 1000 })
    .withMessage('Description must be less than 1000 characters'),
  body('status')
    .isIn(['todo', 'inprogress', 'done'])
    .withMessage('Status must be todo, inprogress, or done'),
  body('priority')
    .isIn(['low', 'medium', 'high'])
    .withMessage('Priority must be low, medium, or high'),
]

const goalValidation = [
  body('daily_hours')
    .isInt({ min: 1, max: 24 })
    .withMessage('Daily hours must be between 1 and 24'),
  body('weekly_tasks')
    .isInt({ min: 1, max: 1000 })
    .withMessage('Weekly tasks must be between 1 and 1000'),
  body('monthly_projects')
    .isInt({ min: 1, max: 100 })
    .withMessage('Monthly projects must be between 1 and 100'),
]

const scheduleValidation = [
  body('date')
    .isISO8601()
    .withMessage('Date must be in ISO format (YYYY-MM-DD)'),
  body('title')
    .trim()
    .isLength({ min: 1, max: 200 })
    .withMessage('Title must be between 1 and 200 characters'),
  body('time')
    .matches(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/)
    .withMessage('Time must be in HH:MM format'),
  body('duration')
    .isInt({ min: 1, max: 1440 })
    .withMessage('Duration must be between 1 and 1440 minutes'),
  body('type')
    .isIn(['task', 'break', 'meeting'])
    .withMessage('Type must be task, break, or meeting'),
  body('priority')
    .isIn(['low', 'medium', 'high'])
    .withMessage('Priority must be low, medium, or high'),
]

// Middleware to handle validation errors
const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req)
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: errors.array()
    })
  }
  next()
}

module.exports = {
  registerValidation,
  loginValidation,
  taskValidation,
  goalValidation,
  scheduleValidation,
  handleValidationErrors
}
