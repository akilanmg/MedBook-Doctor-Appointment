require('dotenv').config()
const express = require('express')
const cors = require('cors')
const { createClient } = require('@supabase/supabase-js')

const app = express()
const PORT = process.env.PORT || 5000

// Supabase Admin Client
const supabase = createClient(
    process.env.SUPABASE_URL,
    process.env.SUPABASE_SERVICE_ROLE_KEY
)

// CORS Configuration — single, properly configured middleware
const allowedOrigins = [
    process.env.CLIENT_URL,
    'https://medbook-doctor-app.netlify.app',
    'https://server-ten-jet-46.vercel.app',
    'http://localhost:5173',
    'http://localhost:3000'
].filter(Boolean)

app.use(cors({
    origin: (origin, callback) => {
        // Allow requests with no origin (like mobile apps, curl, or server-to-server)
        if (!origin) return callback(null, true)

        const isAllowed = allowedOrigins.includes(origin) ||
            origin.endsWith('.netlify.app') ||
            origin.endsWith('.vercel.app')

        if (isAllowed) {
            callback(null, true)
        } else {
            console.log('CORS blocked origin:', origin)
            callback(new Error('Not allowed by CORS'))
        }
    },
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
}))

// Handle preflight requests explicitly
app.options('*', cors())

// Parse JSON bodies
app.use(express.json())

// Root Route
app.get('/', (req, res) => {
    res.json({ status: 'ok', message: 'MedBook API is live! Use /api/health to check status.' })
})

// Make supabase available to routes
app.use((req, res, next) => {
    req.supabase = supabase
    next()
})

// Routes
app.use('/api/auth', require('./routes/auth'))
app.use('/api/appointments', require('./routes/appointments'))
app.use('/api/contact', require('./routes/contact'))

// Health check
app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', message: 'MedBook API is running! 🚀' })
})

// Catch-all for unmatched API routes
app.use('/api/*', (req, res) => {
    res.status(404).json({ error: 'API endpoint not found' })
})

if (require.main === module) {
    app.listen(PORT, () => {
        console.log(`🚀 MedBook API running on port ${PORT}`)
    })
}

module.exports = app