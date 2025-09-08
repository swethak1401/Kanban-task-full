const jwt = require('jsonwebtoken')
const config = require('../config')
const db = require('../database/db')

const auth = async (req, res, next) => {
  try {
    const token = req.header('Authorization')?.replace('Bearer ', '')
    
    if (!token) {
      return res.status(401).json({
        success: false,
        message: 'Access denied. No token provided.'
      })
    }

    try {
      const decoded = jwt.verify(token, config.jwt.secret)
      
      // Check if user still exists
      const user = await db.get(
        'SELECT id, email, name, avatar FROM users WHERE id = ?',
        [decoded.userId]
      )
      
      if (!user) {
        return res.status(401).json({
          success: false,
          message: 'Invalid token. User not found.'
        })
      }

      req.user = user
      next()
    } catch (jwtError) {
      return res.status(401).json({
        success: false,
        message: 'Invalid token.'
      })
    }
  } catch (error) {
    console.error('Auth middleware error:', error)
    res.status(500).json({
      success: false,
      message: 'Server error during authentication'
    })
  }
}

module.exports = auth
