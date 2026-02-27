const { createClient } = require('@supabase/supabase-js')

const authMiddleware = async (req, res, next) => {
    const authHeader = req.headers.authorization

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({ error: 'Missing or invalid authorization header' })
    }

    const token = authHeader.split(' ')[1]

    try {
        const { data: { user }, error } = await req.supabase.auth.getUser(token)

        if (error || !user) {
            return res.status(401).json({ error: 'Invalid or expired token' })
        }

        req.user = user
        next()
    } catch (err) {
        return res.status(401).json({ error: 'Authentication failed' })
    }
}

module.exports = authMiddleware
