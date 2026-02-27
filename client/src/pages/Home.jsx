import { Link } from 'react-router-dom'

function Home() {
    return (
        <div className="home-page">
            {/* Hero Section */}
            <section className="hero">
                <div className="hero-bg-shapes">
                    <div className="shape shape-1"></div>
                    <div className="shape shape-2"></div>
                    <div className="shape shape-3"></div>
                </div>
                <div className="hero-content">
                    <div className="hero-badge">✨ Trusted by 10,000+ patients</div>
                    <h1>Book Your <span className="gradient-text">Doctor Appointment</span> in Seconds</h1>
                    <p className="hero-subtitle">
                        Skip the waiting room. Find the best doctors, choose a convenient time,
                        and book your appointment instantly — all from the comfort of your home.
                    </p>
                    <div className="hero-actions">
                        <Link to="/appointments" className="btn btn-primary btn-lg">
                            Book Now <span className="btn-arrow">→</span>
                        </Link>
                        <Link to="/contact" className="btn btn-outline btn-lg">
                            Contact Us
                        </Link>
                    </div>
                    <div className="hero-stats">
                        <div className="stat">
                            <span className="stat-number">50+</span>
                            <span className="stat-label">Expert Doctors</span>
                        </div>
                        <div className="stat">
                            <span className="stat-number">10k+</span>
                            <span className="stat-label">Happy Patients</span>
                        </div>
                        <div className="stat">
                            <span className="stat-number">15+</span>
                            <span className="stat-label">Specialties</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="features">
                <div className="section-container">
                    <div className="section-header">
                        <span className="section-badge">Why Choose Us</span>
                        <h2>Healthcare Made <span className="gradient-text">Simple</span></h2>
                        <p>We make booking doctor appointments fast, easy, and hassle-free.</p>
                    </div>
                    <div className="features-grid">
                        <div className="feature-card">
                            <div className="feature-icon">🔍</div>
                            <h3>Find Doctors</h3>
                            <p>Browse through our network of verified specialists across 15+ medical fields.</p>
                        </div>
                        <div className="feature-card">
                            <div className="feature-icon">📅</div>
                            <h3>Easy Scheduling</h3>
                            <p>Pick a date and time that works for you. Real-time availability, no phone calls needed.</p>
                        </div>
                        <div className="feature-card">
                            <div className="feature-icon">🔔</div>
                            <h3>Instant Confirmation</h3>
                            <p>Get instant booking confirmation and reminders so you never miss an appointment.</p>
                        </div>
                        <div className="feature-card">
                            <div className="feature-icon">🛡️</div>
                            <h3>Secure & Private</h3>
                            <p>Your health data is encrypted and protected with industry-standard security.</p>
                        </div>
                        <div className="feature-card">
                            <div className="feature-icon">💬</div>
                            <h3>24/7 Support</h3>
                            <p>Our support team is available round the clock to assist you with any queries.</p>
                        </div>
                        <div className="feature-card">
                            <div className="feature-icon">⭐</div>
                            <h3>Verified Reviews</h3>
                            <p>Read genuine patient reviews to help you choose the right doctor for your needs.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* How It Works Section */}
            <section className="how-it-works">
                <div className="section-container">
                    <div className="section-header">
                        <span className="section-badge">How It Works</span>
                        <h2>Book in <span className="gradient-text">3 Easy Steps</span></h2>
                    </div>
                    <div className="steps-grid">
                        <div className="step-card">
                            <div className="step-number">01</div>
                            <h3>Create Account</h3>
                            <p>Sign up in seconds with just your email address. It's quick and free.</p>
                        </div>
                        <div className="step-connector">
                            <div className="connector-line"></div>
                        </div>
                        <div className="step-card">
                            <div className="step-number">02</div>
                            <h3>Choose Doctor</h3>
                            <p>Browse doctors by specialty, select your preferred date and time slot.</p>
                        </div>
                        <div className="step-connector">
                            <div className="connector-line"></div>
                        </div>
                        <div className="step-card">
                            <div className="step-number">03</div>
                            <h3>Get Confirmed</h3>
                            <p>Receive instant confirmation. Show up at your appointment — that's it!</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="cta-section">
                <div className="cta-container">
                    <h2>Ready to Book Your Appointment?</h2>
                    <p>Join thousands of patients who trust MedBook for their healthcare needs.</p>
                    <Link to="/login" className="btn btn-primary btn-lg">
                        Get Started Free <span className="btn-arrow">→</span>
                    </Link>
                </div>
            </section>
        </div>
    )
}

export default Home
