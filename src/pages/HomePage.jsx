import { Link } from 'react-router-dom'

function HomePage() {
    return (
        <div className="hero blue-theme">
            <div className="logo-container">
                <div className="logo">
                    <span className="logo-icon">📚</span>
                    <span>NoteHub</span>
                </div>
            </div>

            <div className="hero-content">
                <h1>Welcome to NoteHub</h1>
                <p className="tagline">All Your Study Materials in One Place</p>

                <div className="hero-buttons">
                    <Link to="/notes" className="btn btn-primary">
                        Get Started
                    </Link>
                </div>
            </div>
        </div>
    )
}

export default HomePage
