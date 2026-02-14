import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'

function LoginPage() {
    const navigate = useNavigate()
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')

    const handleLogin = (e) => {
        e.preventDefault()
        // For demonstration, we just navigate to /home
        navigate('/home')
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

                <h2 className="page-title" style={{ fontSize: '1.75rem', marginBottom: '1.5rem' }}>Login</h2>

                <form className="auth-form" onSubmit={handleLogin}>
                    <div className="form-group">
                        <label>Email Address</label>
                        <input
                            type="email"
                            placeholder="example@email.com"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>
                    <div className="form-group">
                        <label>Password</label>
                        <input
                            type="password"
                            placeholder="••••••••"
                            required
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                    </div>

                    <div className="auth-buttons">
                        <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '0.85rem' }}>
                            Login
                        </button>
                        <p style={{ marginTop: '0.5rem', fontSize: '0.9rem', color: '#64748b' }}>
                            Don't have an account? <Link to="/signup" className="btn-link">Sign Up</Link>
                        </p>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default LoginPage
