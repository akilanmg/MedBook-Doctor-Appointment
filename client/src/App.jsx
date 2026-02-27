import { useState, useEffect, createContext, useContext } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { supabase } from './lib/supabaseClient'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Login from './pages/Login'
import Appointments from './pages/Appointments'
import Contact from './pages/Contact'

const AuthContext = createContext(null)

export function useAuth() {
    return useContext(AuthContext)
}

function ProtectedRoute({ children }) {
    const { user, loading } = useAuth()
    if (loading) return <div className="loading-screen"><div className="spinner"></div></div>
    if (!user) return <Navigate to="/login" replace />
    return children
}

function App() {
    const [user, setUser] = useState(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        supabase.auth.getSession().then(({ data: { session } }) => {
            setUser(session?.user ?? null)
            setLoading(false)
        })

        const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
            setUser(session?.user ?? null)
        })

        return () => subscription.unsubscribe()
    }, [])

    const handleLogout = async () => {
        await supabase.auth.signOut()
        setUser(null)
    }

    return (
        <AuthContext.Provider value={{ user, loading }}>
            <Router>
                <div className="app-layout">
                    <Navbar user={user} onLogout={handleLogout} />
                    <main className="main-content">
                        <Routes>
                            <Route path="/" element={<Home />} />
                            <Route path="/login" element={user ? <Navigate to="/appointments" replace /> : <Login />} />
                            <Route path="/appointments" element={
                                <ProtectedRoute><Appointments /></ProtectedRoute>
                            } />
                            <Route path="/contact" element={<Contact />} />
                        </Routes>
                    </main>
                    <Footer />
                </div>
            </Router>
        </AuthContext.Provider>
    )
}

export default App
