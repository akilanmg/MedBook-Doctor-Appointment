import { useState } from 'react'

const API_URL = import.meta.env.VITE_API_URL || ''

function Contact() {
    const [form, setForm] = useState({ name: '', email: '', message: '' })
    const [loading, setLoading] = useState(false)
    const [status, setStatus] = useState({ text: '', type: '' })

    const handleSubmit = async (e) => {
        e.preventDefault()
        setLoading(true)
        setStatus({ text: '', type: '' })

        try {
            const res = await fetch(`${API_URL}/api/contact`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(form)
            })

            if (!res.ok) throw new Error('Failed to send message')

            setStatus({ text: 'Message sent successfully! We\'ll get back to you soon. 🎉', type: 'success' })
            setForm({ name: '', email: '', message: '' })
        } catch (err) {
            setStatus({ text: 'Something went wrong. Please try again.', type: 'error' })
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="contact-page">
            <div className="page-header">
                <span className="section-badge">Get in Touch</span>
                <h1>Contact <span className="gradient-text">Us</span></h1>
                <p>Have questions or need help? We'd love to hear from you.</p>
            </div>

            <div className="contact-layout">
                <div className="contact-info-section">
                    <div className="glass-card">
                        <h2>📍 Our Information</h2>
                        <div className="contact-details">
                            <div className="contact-item">
                                <div className="contact-icon">📧</div>
                                <div>
                                    <h4>Email</h4>
                                    <p>support@medbook.com</p>
                                </div>
                            </div>
                            <div className="contact-item">
                                <div className="contact-icon">📞</div>
                                <div>
                                    <h4>Phone</h4>
                                    <p>+1 (555) 123-4567</p>
                                </div>
                            </div>
                            <div className="contact-item">
                                <div className="contact-icon">📍</div>
                                <div>
                                    <h4>Address</h4>
                                    <p>123 Health Street<br />Medical City, MC 10001</p>
                                </div>
                            </div>
                            <div className="contact-item">
                                <div className="contact-icon">🕐</div>
                                <div>
                                    <h4>Working Hours</h4>
                                    <p>Mon - Fri: 8AM - 8PM<br />Sat: 9AM - 5PM</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="glass-card faq-card">
                        <h2>❓ Quick FAQ</h2>
                        <div className="faq-list">
                            <div className="faq-item">
                                <h4>How do I book an appointment?</h4>
                                <p>Sign up, select a doctor, pick a date and time, and confirm!</p>
                            </div>
                            <div className="faq-item">
                                <h4>Can I cancel my appointment?</h4>
                                <p>Yes! Go to your appointments page and click the cancel button.</p>
                            </div>
                            <div className="faq-item">
                                <h4>Is my data secure?</h4>
                                <p>Absolutely. We use industry-standard encryption for all data.</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="contact-form-section">
                    <div className="glass-card">
                        <h2>✉️ Send a Message</h2>

                        {status.text && (
                            <div className={`form-message ${status.type}`}>
                                {status.type === 'error' ? '⚠️' : '✅'} {status.text}
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="contact-form">
                            <div className="form-group">
                                <label htmlFor="contact-name">Your Name</label>
                                <input
                                    id="contact-name"
                                    type="text"
                                    placeholder="John Doe"
                                    value={form.name}
                                    onChange={(e) => setForm(prev => ({ ...prev, name: e.target.value }))}
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="contact-email">Email Address</label>
                                <input
                                    id="contact-email"
                                    type="email"
                                    placeholder="you@example.com"
                                    value={form.email}
                                    onChange={(e) => setForm(prev => ({ ...prev, email: e.target.value }))}
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="contact-message">Your Message</label>
                                <textarea
                                    id="contact-message"
                                    placeholder="How can we help you?"
                                    value={form.message}
                                    onChange={(e) => setForm(prev => ({ ...prev, message: e.target.value }))}
                                    rows={6}
                                    required
                                ></textarea>
                            </div>

                            <button type="submit" className="btn btn-primary btn-full" disabled={loading}>
                                {loading ? (
                                    <span className="btn-loading"><span className="spinner-sm"></span> Sending...</span>
                                ) : (
                                    'Send Message'
                                )}
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Contact
