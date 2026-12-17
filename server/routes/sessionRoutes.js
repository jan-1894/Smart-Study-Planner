
const express = require('express')
const Session = require('../models/Session')
const jwt = require('jsonwebtoken')

const router = express.Router()

// Authentication Middleware
const verifyToken = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1]

  if (!token) {
    return res.status(401).json({
      message: 'Access denied. Please login.'
    })
  }

  try {
    const verified = jwt.verify(token, process.env.JWT_SECRET)
    req.user = verified
    next()
  } catch (error) {
    res.status(401).json({
      message: 'Invalid token'
    })
  }
}

// ADD STUDY SESSION
router.post('/', verifyToken, async (req, res) => {
  try {
    const {
      subject,
      topic,
      studyDate,
      duration,
      reminderTime
    } = req.body

    const session = new Session({
      subject,
      topic,
      studyDate,
      duration,
      reminderTime,
      user: req.user.id
    })

    await session.save()

    res.status(201).json({
      message: 'Study session added successfully!',
      session
    })
  } catch (error) {
    res.status(500).json({
      message: 'Failed to add session',
      error: error.message
    })
  }
})

// GET ALL USER SESSIONS
router.get('/', verifyToken, async (req, res) => {
  try {
    const sessions = await Session.find({
      user: req.user.id
    }).sort({ studyDate: 1 })

    res.json(sessions)
  } catch (error) {
    res.status(500).json({
      message: 'Failed to fetch sessions',
      error: error.message
    })
  }
})

// UPDATE STUDY SESSION
router.put('/:id', verifyToken, async (req, res) => {
  try {
    const session = await Session.findOneAndUpdate(
      {
        _id: req.params.id,
        user: req.user.id
      },
      req.body,
      { new: true, runValidators: true }
    )

    if (!session) {
      return res.status(404).json({
        message: 'Session not found'
      })
    }

    res.json({
      message: 'Session updated successfully!',
      session
    })
  } catch (error) {
    res.status(500).json({
      message: 'Failed to update session',
      error: error.message
    })
  }
})

// DELETE STUDY SESSION
router.delete('/:id', verifyToken, async (req, res) => {
  try {
    const session = await Session.findOneAndDelete({
      _id: req.params.id,
      user: req.user.id
    })

    if (!session) {
      return res.status(404).json({
        message: 'Session not found'
      })
    }

    res.json({
      message: 'Session deleted successfully!'
    })
  } catch (error) {
    res.status(500).json({
      message: 'Failed to delete session',
      error: error.message
    })
  }
})

module.exports = router
