const express = require('express')
const cors = require('cors')
const dotenv = require('dotenv')

dotenv.config()

const app = express()

// ─── Middleware ───────────────────────────────────────────
app.use(cors({
  origin: 'http://localhost:3000', // Next.js frontend
  credentials: true
}))
app.use(express.json())

// ─── Routes ───────────────────────────────────────────────
app.use('/api/auth', require('./routes/auth'))
app.use('/api/user', require('./routes/user'))

// ─── Health check ─────────────────────────────────────────
app.get('/', (req, res) => {
  res.json({ message: '🚀 NEXUS Backend Running!', status: 'OK' })
})

// ─── 404 Handler ──────────────────────────────────────────
app.use((req, res) => {
  res.status(404).json({ success: false, message: 'Route not found' })
})

// ─── Error Handler ────────────────────────────────────────
app.use((err, req, res, next) => {
  console.error(err.stack)
  res.status(500).json({ success: false, message: 'Server Error' })
})

const PORT = process.env.PORT || 5000
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`)
})
