import { useState } from 'react'
import { supabase } from '../lib/supabaseClient'
import { useNavigate } from 'react-router-dom'

const API_URL = import.meta.env.VITE_API_URL || ''

function Login() {
    const [isLogin, setIsLogin] = useState(true)
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [fullName, setFullName] = useState('')
    const [loading, setLoading] = useState(false)
    const [message, setMessage] = useState({ text: '', type: '' })
    const navigate = useNavigate()

    const handleSubmit = async (e) => {
        e.preventDefault()
        setLoading(true)
        setMessage({ text: '', type: '' })

        try {
            const endpoint = isLogin ? '/api/auth/login' : '/api/auth/register'
            const payload = isLogin
                ? { email, password }
                : { email, password, fullName }

            const apiBase = API_URL || ''
            console.log(`Making request to: ${apiBase}${endpoint}`)

            const res = await fetch(`${apiBase}${endpoint}`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            })

            const data = await res.json()

            if (!res.ok) {
                throw new Error(data.error || (isLogin ? 'Login failed' : 'Registration failed'))
            }

            if (isLogin) {
                // If the backend returns a session, sync it with the supabase client
                if (data.session) {
                    const { error } = await supabase.auth.setSession(data.session)
                    if (error) throw error
                }
                navigate('/appointments')
            } else {
                setMessage({ text: 'Account created successfully! You can now log in.', type: 'success' })
                setIsLogin(true)
                // Clear password for safety
                setPassword('')
            }
        } catch (error) {
            console.error('Auth error:', error)
            const errorMessage = error.message === 'Failed to fetch'
                ? 'Unable to connect to the server. Please check your connection and try again.'
                : error.message
            setMessage({ text: errorMessage, type: 'error' })
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="login-page">
            <div className="login-container">
                <div className="login-visual">
                    <div className="login-visual-content">
                        <div className="visual-icon">🏥</div>
                        <h2>Welcome to MedBook</h2>
                        <p>Your health is our priority. Sign in to manage your appointments and connect with top doctors.</p>
                        <div className="visual-features">
                            <div className="v-feature"><span>✓</span> Easy appointment booking</div>
                            <div className="v-feature"><span>✓</span> 50+ expert doctors</div>
                            <div className="v-feature"><span>✓</span> Secure & confidential</div>
                        </div>
                    </div>
                </div>

                <div className="login-form-section">
                    <div className="form-header">
                        <h2>{isLogin ? 'Welcome Back' : 'Create Account'}</h2>
                        <p>{isLogin ? 'Sign in to your account' : 'Join MedBook today'}</p>
                    </div>

                    <div className="auth-tabs">
                        <button
                            className={`auth-tab ${isLogin ? 'active' : ''}`}
                            onClick={() => { setIsLogin(true); setMessage({ text: '', type: '' }) }}
                        >
                            Login
                        </button>
                        <button
                            className={`auth-tab ${!isLogin ? 'active' : ''}`}
                            onClick={() => { setIsLogin(false); setMessage({ text: '', type: '' }) }}
                        >
                            Register
                        </button>
                    </div>

                    {message.text && (
                        <div className={`form-message ${message.type}`}>
                            {message.type === 'error' ? '⚠️' : '✅'} {message.text}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="auth-form">
                        {!isLogin && (
                            <div className="form-group">
                                <label htmlFor="fullName">Full Name</label>
                                <input
                                    id="fullName"
                                    type="text"
                                    placeholder="John Doe"
                                    value={fullName}
                                    onChange={(e) => setFullName(e.target.value)}
                                    required={!isLogin}
                                />
                            </div>
                        )}

                        <div className="form-group">
                            <label htmlFor="email">Email Address</label>
                            <input
                                id="email"
                                type="email"
                                placeholder="you@example.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="password">Password</label>
                            <input
                                id="password"
                                type="password"
                                placeholder="••••••••"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                                minLength={6}
                            />
                        </div>

                        <button type="submit" className="btn btn-primary btn-full" disabled={loading}>
                            {loading ? (
                                <span className="btn-loading"><span className="spinner-sm"></span> Please wait...</span>
                            ) : (
                                isLogin ? 'Sign In' : 'Create Account'
                            )}
                        </button>
                    </form>

                    <p className="auth-switch">
                        {isLogin ? "Don't have an account? " : "Already have an account? "}
                        <button className="link-btn" onClick={() => { setIsLogin(!isLogin); setMessage({ text: '', type: '' }) }}>
                            {isLogin ? 'Register' : 'Login'}
                        </button>
                    </p>
                </div>
            </div>
        </div>
    )
}

export default Login
