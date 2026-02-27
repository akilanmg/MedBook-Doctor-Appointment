const express = require('express')
const router = express.Router()

// POST /api/contact — Submit a contact form message
router.post('/', async (req, res) => {
    const { name, email, message } = req.body

    if (!name || !email || !message) {
        return res.status(400).json({ error: 'Name, email, and message are required' })
    }

    try {
        const { data, error } = await req.supabase
            .from('contacts')
            .insert({
                name,
                email,
                message,
                created_at: new Date().toISOString()
            })
            .select()
            .single()

        if (error) {
            return res.status(400).json({ error: error.message })
        }

        res.status(201).json({ message: 'Message sent successfully!', data })
    } catch (err) {
        res.status(500).json({ error: 'Failed to send message' })
    }
})

module.exports = router
