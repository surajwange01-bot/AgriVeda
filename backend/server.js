
const pool = require('./db')
const express = require('express')
const cors = require('cors')
const verifyToken = require('./middleware/authMiddleware')
require('dotenv').config()

const app = express()

// Middleware
app.use(cors())
app.use(express.json())

// Authentication Routes
const authRoutes = require('./routes/auth')
app.use('/api/auth', authRoutes)

// Crops Routes
const cropsRoutes = require('./routes/crops')
app.use('/api/crops', cropsRoutes)

// Test route
app.get('/', (req, res) => {
  res.json({
    message: 'Welcome to AgriVeda Backend!',
    status: 'Server is running successfully'
  })
})

// Test PostgreSQL connection
app.get('/db-test', async (req, res) => {
  try {
    const result = await pool.query('SELECT NOW()')
    res.json({
      message: 'AgriVeda Database Connected Successfully!',
      time: result.rows[0].now
    })
  } catch (error) {
    console.error(error)
    res.status(500).json({
      message: 'Database connection failed'
    })
  }
})

// Protected Profile API
app.get('/api/profile', verifyToken, async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT id, full_name, email, mobile, created_at
       FROM users
       WHERE id = $1`,
      [req.user.id]
    )

    if (result.rows.length === 0) {
      return res.status(404).json({
        message: 'User not found'
      })
    }

    res.json({
      message: 'Profile fetched successfully!',
      user: result.rows[0]
    })
  } catch (error) {
    console.error(error)
    res.status(500).json({
      message: 'Internal server error'
    })
  }
})

// Server port
const PORT = process.env.PORT || 5000

app.listen(PORT, () => {
  console.log(`AgriVeda server running on port ${PORT}`)
})
