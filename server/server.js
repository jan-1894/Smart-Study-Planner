
const express = require('express')
const cors = require('cors')
const mongoose = require('mongoose')
require('dotenv').config()

const authRoutes = require('./routes/authRoutes')
const sessionRoutes = require('./routes/sessionRoutes')

const app = express()

app.use(cors())
app.use(express.json())

// API Routes
app.use('/api/auth', authRoutes)
app.use('/api/sessions', sessionRoutes)

// Home Route
app.get('/', (req, res) => {
  res.send('Smart Study Planner Backend is Running!')
})

// MongoDB Connection
const PORT = process.env.PORT || 5000

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('MongoDB Connected Successfully!')

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`)
    })
  })
  .catch((error) => {
    console.log('MongoDB Connection Error:', error.message)
  })
