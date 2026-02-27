import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'

function Navbar({ user, onLogout }) {
    const [menuOpen, setMenuOpen] = useState(false)
    const location = useLocation()

    const isActive = (path) => location.pathname === path ? 'nav-link active' : 'nav-link'

    return (
        <nav className="navbar">
            <div className="nav-container">
                <Link to="/" className="nav-logo">
                    <span className="logo-icon">🩺</span>
                    <span className="logo-text">Med<span className="logo-highlight">Book</span></span>
                </Link>

                <button
                    className={`hamburger ${menuOpen ? 'open' : ''}`}
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label="Toggle menu"
                >
                    <span></span>
                    <span></span>
                    <span></span>
                </button>

                <ul className={`nav-links ${menuOpen ? 'show' : ''}`}>
                    <li><Link to="/" className={isActive('/')} onClick={() => setMenuOpen(false)}>Home</Link></li>
                    <li><Link to="/appointments" className={isActive('/appointments')} onClick={() => setMenuOpen(false)}>Book Appointment</Link></li>
                    <li><Link to="/contact" className={isActive('/contact')} onClick={() => setMenuOpen(false)}>Contact Us</Link></li>
                    <li>
                        {user ? (
                            <button className="nav-btn logout-btn" onClick={() => { onLogout(); setMenuOpen(false) }}>
                                <span className="user-email">{user.email?.split('@')[0]}</span> · Logout
                            </button>
                        ) : (
                            <Link to="/login" className="nav-btn login-btn" onClick={() => setMenuOpen(false)}>Login</Link>
                        )}
                    </li>
                </ul>
            </div>
        </nav>
    )
}

export default Navbar
