const express = require('express')
const router = express.Router()

// POST /api/auth/register
router.post('/register', async (req, res) => {
    const { email, password, fullName } = req.body

    if (!email || !password) {
        return res.status(400).json({ error: 'Email and password are required' })
    }

    try {
        const { data, error } = await req.supabase.auth.admin.createUser({
            email,
            password,
            email_confirm: true,
            user_metadata: { full_name: fullName || '' }
        })

        if (error) {
            return res.status(400).json({ error: error.message })
        }

        res.status(201).json({ message: 'User created successfully', user: data.user })
    } catch (err) {
        res.status(500).json({ error: 'Registration failed' })
    }
})

// POST /api/auth/login
router.post('/login', async (req, res) => {
    const { email, password } = req.body

    if (!email || !password) {
        return res.status(400).json({ error: 'Email and password are required' })
    }

    try {
        const { data, error } = await req.supabase.auth.signInWithPassword({
            email,
            password
        })

        if (error) {
            return res.status(401).json({ error: error.message })
        }

        res.json({
            message: 'Login successful',
            user: data.user,
            session: data.session
        })
    } catch (err) {
        res.status(500).json({ error: 'Login failed' })
    }
})

// GET /api/auth/me
router.get('/me', async (req, res) => {
    const authHeader = req.headers.authorization
    if (!authHeader) {
        return res.status(401).json({ error: 'Not authenticated' })
    }

    const token = authHeader.split(' ')[1]

    try {
        const { data: { user }, error } = await req.supabase.auth.getUser(token)

        if (error || !user) {
            return res.status(401).json({ error: 'Invalid token' })
        }

        res.json({ user })
    } catch (err) {
        res.status(500).json({ error: 'Failed to get user' })
    }
})

module.exports = router
