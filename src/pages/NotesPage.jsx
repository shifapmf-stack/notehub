import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar'

function NotesPage() {
    const navigate = useNavigate()
    const [selectedSubject, setSelectedSubject] = useState('All')

    const subjects = ['All', 'Mathematics', 'Physics', 'Chemistry', 'Biology', 'Computer Science', 'English']

    const notes = [
        { id: 1, title: 'Calculus Fundamentals', subject: 'Mathematics', author: 'John Doe', downloads: 234 },
        { id: 2, title: 'Quantum Mechanics Basics', subject: 'Physics', author: 'Jane Smith', downloads: 189 },
        { id: 3, title: 'Organic Chemistry Notes', subject: 'Chemistry', author: 'Mike Johnson', downloads: 156 },
        { id: 4, title: 'Cell Biology Overview', subject: 'Biology', author: 'Sarah Williams', downloads: 201 },
        { id: 5, title: 'Data Structures & Algorithms', subject: 'Computer Science', author: 'Alex Brown', downloads: 312 },
        { id: 6, title: 'Shakespeare Analysis', subject: 'English', author: 'Emma Davis', downloads: 145 },
    ]

    const filteredNotes = selectedSubject === 'All'
        ? notes
        : notes.filter(note => note.subject === selectedSubject)

    return (
        <>
            <Navbar />
            <div className="page-container">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                    <div>
                        <h1 className="page-title" style={{ marginBottom: '0.5rem' }}>Notes Library</h1>
                        <p className="page-subtitle" style={{ marginBottom: 0 }}>Browse and download study notes by subject</p>
                    </div>
                    <Link to="/chat" className="btn" style={{ background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)', color: 'white', boxShadow: '0 4px 15px rgba(16, 185, 129, 0.4)' }}>
                        💬 Chat With Us
                    </Link>
                </div>

                <div style={{ marginBottom: '2rem', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                    {subjects.map(subject => (
                        <button
                            key={subject}
                            onClick={() => setSelectedSubject(subject)}
                            className="btn"
                            style={{
                                padding: '0.5rem 1.5rem',
                                background: selectedSubject === subject ? '#3b82f6' : 'white',
                                color: selectedSubject === subject ? 'white' : '#3b82f6',
                                border: '2px solid #3b82f6'
                            }}
                        >
                            {subject}
                        </button>
                    ))}
                </div>

                <div className="cards-grid">
                    {filteredNotes.map(note => (
                        <div key={note.id} className="card">
                            <h3 className="card-title">{note.title}</h3>
                            <p className="card-description">Subject: {note.subject}</p>
                            <div className="card-meta">
                                <span>👤 {note.author}</span>
                                <span>⬇️ {note.downloads} downloads</span>
                            </div>
                            <button
                                className="btn btn-primary"
                                style={{ marginTop: '1rem', width: '100%' }}
                                onClick={() => navigate('/download-success')}
                            >
                                Download
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </>
    )
}

export default NotesPage
