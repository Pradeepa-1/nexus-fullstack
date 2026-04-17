const express = require('express')
const { protect } = require('../middleware/auth')

const router = express.Router()

// ─────────────────────────────────────────────────────────
// GET /api/user/profile  (Protected)
// ─────────────────────────────────────────────────────────
router.get('/profile', protect, (req, res) => {
  res.json({
    success: true,
    user: req.user
  })
})

// ─────────────────────────────────────────────────────────
// GET /api/user/dashboard  (Protected)
// ─────────────────────────────────────────────────────────
router.get('/dashboard', protect, (req, res) => {
  res.json({
    success: true,
    message: `Welcome back, ${req.user.name}!`,
    data: {
      totalProjects: 5,
      activeTasks: 3,
      notifications: 2
    }
  })
})

module.exports = router
