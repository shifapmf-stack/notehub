import { Link } from 'react-router-dom'

function Navbar() {
    return (
        <nav className="navbar">
            <div className="nav-container">
                <Link to="/home" className="nav-logo">
                    📚 NoteHub
                </Link>
                <ul className="nav-links">
                    <li><Link to="/home">Home</Link></li>
                    <li><Link to="/notes">Notes</Link></li>
                    <li><Link to="/questions">Questions</Link></li>
                    <li><Link to="/records">Records</Link></li>
                    <li><Link to="/upload">Upload</Link></li>
                    <li><Link to="/chat">Chat With Us</Link></li>
                </ul>
            </div>
        </nav>
    )
}

export default Navbar
