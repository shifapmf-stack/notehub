import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'

function SignUpPage() {
    const navigate = useNavigate()
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: ''
    })

    const handleSignUp = (e) => {
        e.preventDefault()
        if (formData.password !== formData.confirmPassword) {
            alert("Passwords don't match!")
            return
        }
        // For demonstration, we just navigate to /home
        navigate('/home')
    }

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value })
    }

    return (
        <div className="auth-container">
            <div className="auth-card">
                <div className="auth-logo">
                    <div className="logo">
                        <span className="logo-icon">📚</span>
                        <span>NoteHub</span>
                    </div>
                </div>

                <h2 className="page-title" style={{ fontSize: '1.75rem', marginBottom: '1.5rem' }}>Create Account</h2>

                <form className="auth-form" onSubmit={handleSignUp}>
                    <div className="form-group">
                        <label>Full Name</label>
                        <input
                            name="name"
                            type="text"
                            placeholder="John Doe"
                            required
                            value={formData.name}
                            onChange={handleChange}
                        />
                    </div>
                    <div className="form-group">
                        <label>Email Address</label>
                        <input
                            name="email"
                            type="email"
                            placeholder="example@email.com"
                            required
                            value={formData.email}
                            onChange={handleChange}
                        />
                    </div>
                    <div className="form-group">
                        <label>Password</label>
                        <input
                            name="password"
                            type="password"
                            placeholder="••••••••"
                            required
                            value={formData.password}
                            onChange={handleChange}
                        />
                    </div>
                    <div className="form-group">
                        <label>Confirm Password</label>
                        <input
                            name="confirmPassword"
                            type="password"
                            placeholder="••••••••"
                            required
                            value={formData.confirmPassword}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="auth-buttons">
                        <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '0.85rem' }}>
                            Create Account
                        </button>
                        <p style={{ marginTop: '0.5rem', fontSize: '0.9rem', color: '#64748b' }}>
                            Already have an account? <Link to="/" className="btn-link">Login</Link>
                        </p>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default SignUpPage
