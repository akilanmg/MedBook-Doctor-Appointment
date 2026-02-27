const express = require('express')
const router = express.Router()
const authMiddleware = require('../middleware/auth')

// All appointment routes require authentication
router.use(authMiddleware)

// GET /api/appointments — List user's appointments
router.get('/', async (req, res) => {
    try {
        const { data, error } = await req.supabase
            .from('appointments')
            .select('*')
            .eq('user_id', req.user.id)
            .order('date', { ascending: true })

        if (error) {
            return res.status(400).json({ error: error.message })
        }

        res.json(data)
    } catch (err) {
        res.status(500).json({ error: 'Failed to fetch appointments' })
    }
})

// POST /api/appointments — Create a new appointment
router.post('/', async (req, res) => {
    const { doctor_id, doctor_name, specialty, date, time, reason } = req.body

    if (!doctor_name || !date || !time) {
        return res.status(400).json({ error: 'Doctor, date, and time are required' })
    }

    try {
        const { data, error } = await req.supabase
            .from('appointments')
            .insert({
                user_id: req.user.id,
                user_email: req.user.email,
                doctor_id,
                doctor_name,
                specialty,
                date,
                time,
                reason: reason || '',
                status: 'confirmed'
            })
            .select()
            .single()

        if (error) {
            return res.status(400).json({ error: error.message })
        }

        res.status(201).json(data)
    } catch (err) {
        res.status(500).json({ error: 'Failed to create appointment' })
    }
})

// DELETE /api/appointments/:id — Cancel an appointment
router.delete('/:id', async (req, res) => {
    const { id } = req.params

    try {
        const { error } = await req.supabase
            .from('appointments')
            .delete()
            .eq('id', id)
            .eq('user_id', req.user.id)

        if (error) {
            return res.status(400).json({ error: error.message })
        }

        res.json({ message: 'Appointment cancelled successfully' })
    } catch (err) {
        res.status(500).json({ error: 'Failed to cancel appointment' })
    }
})

module.exports = router
