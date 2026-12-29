
const express = require('express')
const router = express.Router()

const pool = require('../db')
const verifyToken = require('../middleware/authMiddleware')

// GET: Fetch all crops of logged-in user
router.get('/', verifyToken, async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT * FROM crops WHERE user_id = $1 ORDER BY created_at DESC',
      [req.user.id]
    )

    res.json(result.rows)
  } catch (error) {
    console.error('Fetch Crops Error:', error)
    res.status(500).json({ message: 'Failed to fetch crops' })
  }
})

// POST: Add new crop
router.post('/', verifyToken, async (req, res) => {
  try {
    const {
      crop_name,
      variety,
      area,
      sowing_date,
      irrigation_method,
      crop_stage
    } = req.body

    if (!crop_name || !area || !sowing_date) {
      return res.status(400).json({
        message: 'Crop name, area and sowing date are required'
      })
    }

    const result = await pool.query(
      `INSERT INTO crops
       (user_id, crop_name, variety, area, sowing_date, irrigation_method, crop_stage)
       VALUES ($1, $2, $3, $4, $5, $6, $7)
       RETURNING *`,
      [
        req.user.id,
        crop_name,
        variety || null,
        area,
        sowing_date,
        irrigation_method || 'Rainfed',
        crop_stage || 'Sowing'
      ]
    )

    res.status(201).json({
      message: 'Crop added successfully!',
      crop: result.rows[0]
    })
  } catch (error) {
    console.error('Add Crop Error:', error)
    res.status(500).json({ message: 'Failed to add crop' })
  }
})

// PUT: Update crop
router.put('/:id', verifyToken, async (req, res) => {
  try {
    const {
      crop_name,
      variety,
      area,
      sowing_date,
      irrigation_method,
      crop_stage
    } = req.body

    const result = await pool.query(
      `UPDATE crops
       SET crop_name = $1,
           variety = $2,
           area = $3,
           sowing_date = $4,
           irrigation_method = $5,
           crop_stage = $6
       WHERE id = $7 AND user_id = $8
       RETURNING *`,
      [
        crop_name,
        variety || null,
        area,
        sowing_date,
        irrigation_method,
        crop_stage,
        req.params.id,
        req.user.id
      ]
    )

    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Crop not found' })
    }

    res.json({
      message: 'Crop updated successfully!',
      crop: result.rows[0]
    })
  } catch (error) {
    console.error('Update Crop Error:', error)
    res.status(500).json({ message: 'Failed to update crop' })
  }
})

// DELETE: Delete crop
router.delete('/:id', verifyToken, async (req, res) => {
  try {
    const result = await pool.query(
      'DELETE FROM crops WHERE id = $1 AND user_id = $2 RETURNING id',
      [req.params.id, req.user.id]
    )

    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Crop not found' })
    }

    res.json({ message: 'Crop deleted successfully!' })
  } catch (error) {
    console.error('Delete Crop Error:', error)
    res.status(500).json({ message: 'Failed to delete crop' })
  }
})

module.exports = router
