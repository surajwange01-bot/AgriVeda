
const express = require('express')
const router = express.Router()
const pool = require('../db')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')

// ===============================
// SIGNUP API
// ===============================
router.post('/register', async (req, res) => {
  try {
    const { full_name, email, mobile, password } = req.body

    // Check required fields
    if (!full_name || !email || !password) {
      return res.status(400).json({
        message: 'Name, email and password are required'
      })
    }

    // Check password length
    if (password.length < 8) {
      return res.status(400).json({
        message: 'Password must be at least 8 characters'
      })
    }

    // Hash password
    const password_hash = await bcrypt.hash(password, 10)

    // Save user in PostgreSQL
    const result = await pool.query(
      `INSERT INTO users (full_name, email, mobile, password_hash)
       VALUES ($1, $2, $3, $4)
       RETURNING id, full_name, email, mobile, created_at`,
      [
        full_name.trim(),
        email.trim().toLowerCase(),
        mobile || null,
        password_hash
      ]
    )

    res.status(201).json({
      message: 'Account created successfully!',
      user: result.rows[0]
    })

  } catch (error) {
    if (error.code === '23505') {
      return res.status(409).json({
        message: 'Email already registered'
      })
    }

    console.error(error)

    res.status(500).json({
      message: 'Internal server error'
    })
  }
})


// ===============================
// LOGIN API
// ===============================
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body

    // Check required fields
    if (!email || !password) {
      return res.status(400).json({
        message: 'Email and password are required'
      })
    }

    // Find user by email
    const result = await pool.query(
      'SELECT * FROM users WHERE email = $1',
      [email.trim().toLowerCase()]
    )

    // Check if user exists
    if (result.rows.length === 0) {
      return res.status(401).json({
        message: 'Invalid email or password'
      })
    }

    const user = result.rows[0]

    // Compare password with stored hash
    const isMatch = await bcrypt.compare(
      password,
      user.password_hash
    )

    if (!isMatch) {
      return res.status(401).json({
        message: 'Invalid email or password'
      })
    }

    // Generate JWT token
    const token = jwt.sign(
      {
        id: user.id,
        email: user.email
      },
      process.env.JWT_SECRET,
      {
        expiresIn: '1h'
      }
    )

    // Send successful response
    res.status(200).json({
      message: 'Login successful!',
      token,
      user: {
        id: user.id,
        full_name: user.full_name,
        email: user.email
      }
    })

  } catch (error) {
    console.error(error)

    res.status(500).json({
      message: 'Internal server error'
    })
  }
})

module.exports = router
