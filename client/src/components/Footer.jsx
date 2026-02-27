import { Link } from 'react-router-dom'

function Footer() {
    return (
        <footer className="footer">
            <div className="footer-container">
                <div className="footer-grid">
                    <div className="footer-brand">
                        <span className="logo-icon">🩺</span>
                        <span className="logo-text">Med<span className="logo-highlight">Book</span></span>
                        <p className="footer-desc">Your trusted platform for easy and convenient doctor appointment booking.</p>
                    </div>

                    <div className="footer-section">
                        <h4>Quick Links</h4>
                        <ul>
                            <li><Link to="/">Home</Link></li>
                            <li><Link to="/appointments">Book Appointment</Link></li>
                            <li><Link to="/contact">Contact Us</Link></li>
                        </ul>
                    </div>

                    <div className="footer-section">
                        <h4>Contact Info</h4>
                        <ul>
                            <li>📧 support@medbook.com</li>
                            <li>📞 +1 (555) 123-4567</li>
                            <li>📍 123 Health St, Medical City</li>
                        </ul>
                    </div>

                    <div className="footer-section">
                        <h4>Hours</h4>
                        <ul>
                            <li>Mon - Fri: 8AM - 8PM</li>
                            <li>Saturday: 9AM - 5PM</li>
                            <li>Sunday: Closed</li>
                        </ul>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>&copy; {new Date().getFullYear()} MedBook. All rights reserved.</p>
                </div>
            </div>
        </footer>
    )
}

export default Footer
