import { useState, useEffect } from 'react'
import { useAuth } from '../App'
import { supabase } from '../lib/supabaseClient'

const API_URL = import.meta.env.VITE_API_URL || ''

const DOCTORS = [
    { id: 1, name: 'Dr. Sarah Johnson', specialty: 'General Physician', avatar: '👩‍⚕️' },
    { id: 2, name: 'Dr. Michael Chen', specialty: 'Cardiologist', avatar: '👨‍⚕️' },
    { id: 3, name: 'Dr. Emily Davis', specialty: 'Dermatologist', avatar: '👩‍⚕️' },
    { id: 4, name: 'Dr. James Wilson', specialty: 'Orthopedic', avatar: '👨‍⚕️' },
    { id: 5, name: 'Dr. Priya Patel', specialty: 'Pediatrician', avatar: '👩‍⚕️' },
    { id: 6, name: 'Dr. Robert Kim', specialty: 'Neurologist', avatar: '👨‍⚕️' },
    { id: 7, name: 'Dr. Lisa Thompson', specialty: 'Ophthalmologist', avatar: '👩‍⚕️' },
    { id: 8, name: 'Dr. David Martinez', specialty: 'ENT Specialist', avatar: '👨‍⚕️' },
]

const TIME_SLOTS = [
    '09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM',
    '11:00 AM', '11:30 AM', '02:00 PM', '02:30 PM',
    '03:00 PM', '03:30 PM', '04:00 PM', '04:30 PM',
]

function Appointments() {
    const { user } = useAuth()
    const [appointments, setAppointments] = useState([])
    const [loading, setLoading] = useState(true)
    const [submitting, setSubmitting] = useState(false)
    const [message, setMessage] = useState({ text: '', type: '' })
    const [form, setForm] = useState({
        doctor_id: '',
        doctor_name: '',
        specialty: '',
        date: '',
        time: '',
        reason: '',
    })

    useEffect(() => {
        fetchAppointments()
    }, [])

    const fetchAppointments = async () => {
        try {
            const { data: { session } } = await supabase.auth.getSession()
            const res = await fetch(`${API_URL}/api/appointments`, {
                headers: { 'Authorization': `Bearer ${session?.access_token}` }
            })
            if (res.ok) {
                const data = await res.json()
                setAppointments(data)
            }
        } catch (err) {
            console.error('Error fetching appointments:', err)
        } finally {
            setLoading(false)
        }
    }

    const handleDoctorSelect = (doctor) => {
        setForm(prev => ({
            ...prev,
            doctor_id: doctor.id,
            doctor_name: doctor.name,
            specialty: doctor.specialty,
        }))
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setSubmitting(true)
        setMessage({ text: '', type: '' })

        try {
            const { data: { session } } = await supabase.auth.getSession()
            const res = await fetch(`${API_URL}/api/appointments`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${session?.access_token}`
                },
                body: JSON.stringify(form)
            })

            if (!res.ok) {
                const errorData = await res.json()
                throw new Error(errorData.error || 'Failed to book appointment')
            }

            setMessage({ text: 'Appointment booked successfully! 🎉', type: 'success' })
            setForm({ doctor_id: '', doctor_name: '', specialty: '', date: '', time: '', reason: '' })
            fetchAppointments()
        } catch (err) {
            setMessage({ text: err.message, type: 'error' })
        } finally {
            setSubmitting(false)
        }
    }

    const handleCancel = async (id) => {
        if (!window.confirm('Are you sure you want to cancel this appointment?')) return

        try {
            const { data: { session } } = await supabase.auth.getSession()
            const res = await fetch(`${API_URL}/api/appointments/${id}`, {
                method: 'DELETE',
                headers: { 'Authorization': `Bearer ${session?.access_token}` }
            })
            if (res.ok) {
                setAppointments(prev => prev.filter(a => a.id !== id))
                setMessage({ text: 'Appointment cancelled.', type: 'success' })
            }
        } catch (err) {
            setMessage({ text: 'Failed to cancel appointment.', type: 'error' })
        }
    }

    const today = new Date().toISOString().split('T')[0]

    return (
        <div className="appointments-page">
            <div className="page-header">
                <span className="section-badge">Appointments</span>
                <h1>Book Your <span className="gradient-text">Appointment</span></h1>
                <p>Select a doctor, pick a time, and you're all set!</p>
            </div>

            <div className="appointments-layout">
                {/* Booking Form */}
                <div className="booking-section">
                    <div className="glass-card">
                        <h2>📋 New Appointment</h2>

                        {message.text && (
                            <div className={`form-message ${message.type}`}>
                                {message.type === 'error' ? '⚠️' : '✅'} {message.text}
                            </div>
                        )}

                        {/* Doctor Selection */}
                        <div className="doctor-selection">
                            <h3>Select a Doctor</h3>
                            <div className="doctors-grid">
                                {DOCTORS.map(doctor => (
                                    <button
                                        key={doctor.id}
                                        type="button"
                                        className={`doctor-card ${form.doctor_id === doctor.id ? 'selected' : ''}`}
                                        onClick={() => handleDoctorSelect(doctor)}
                                    >
                                        <span className="doctor-avatar">{doctor.avatar}</span>
                                        <span className="doctor-name">{doctor.name}</span>
                                        <span className="doctor-spec">{doctor.specialty}</span>
                                    </button>
                                ))}
                            </div>
                        </div>

                        <form onSubmit={handleSubmit} className="booking-form">
                            <div className="form-row">
                                <div className="form-group">
                                    <label htmlFor="appt-date">Preferred Date</label>
                                    <input
                                        id="appt-date"
                                        type="date"
                                        min={today}
                                        value={form.date}
                                        onChange={(e) => setForm(prev => ({ ...prev, date: e.target.value }))}
                                        required
                                    />
                                </div>
                                <div className="form-group">
                                    <label>Preferred Time</label>
                                    <div className="time-slots">
                                        {TIME_SLOTS.map(slot => (
                                            <button
                                                key={slot}
                                                type="button"
                                                className={`time-slot ${form.time === slot ? 'selected' : ''}`}
                                                onClick={() => setForm(prev => ({ ...prev, time: slot }))}
                                            >
                                                {slot}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            <div className="form-group">
                                <label htmlFor="reason">Reason for Visit</label>
                                <textarea
                                    id="reason"
                                    placeholder="Briefly describe your symptoms or reason for visit..."
                                    value={form.reason}
                                    onChange={(e) => setForm(prev => ({ ...prev, reason: e.target.value }))}
                                    rows={3}
                                    required
                                ></textarea>
                            </div>

                            <button
                                type="submit"
                                className="btn btn-primary btn-full"
                                disabled={submitting || !form.doctor_id || !form.date || !form.time}
                            >
                                {submitting ? (
                                    <span className="btn-loading"><span className="spinner-sm"></span> Booking...</span>
                                ) : (
                                    'Confirm Appointment'
                                )}
                            </button>
                        </form>
                    </div>
                </div>

                {/* Appointments List */}
                <div className="appointments-list-section">
                    <div className="glass-card">
                        <h2>📌 Your Appointments</h2>
                        {loading ? (
                            <div className="loading-inline"><div className="spinner"></div></div>
                        ) : appointments.length === 0 ? (
                            <div className="empty-state">
                                <div className="empty-icon">📭</div>
                                <p>No appointments yet. Book your first one!</p>
                            </div>
                        ) : (
                            <div className="appointments-list">
                                {appointments.map(appt => (
                                    <div key={appt.id} className="appointment-item">
                                        <div className="appt-info">
                                            <div className="appt-doctor">{appt.doctor_name}</div>
                                            <div className="appt-meta">
                                                <span>📅 {new Date(appt.date).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}</span>
                                                <span>🕐 {appt.time}</span>
                                            </div>
                                            <div className="appt-specialty">{appt.specialty}</div>
                                            {appt.reason && <div className="appt-reason">{appt.reason}</div>}
                                        </div>
                                        <button className="btn btn-danger btn-sm" onClick={() => handleCancel(appt.id)}>
                                            Cancel
                                        </button>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Appointments
