import { useState } from 'react'
import Navbar from '../components/Navbar'

function UploadPage() {
    const [formData, setFormData] = useState({
        title: '',
        subject: '',
        type: 'notes',
        description: ''
    })

    const handleSubmit = (e) => {
        e.preventDefault()
        alert('Upload functionality will be implemented with backend!')
        console.log('Form data:', formData)
    }

    return (
        <>
            <Navbar />
            <div className="page-container">
                <h1 className="page-title">Upload Study Material</h1>
                <p className="page-subtitle">Share your notes and help fellow students</p>

                <div style={{ maxWidth: '600px', margin: '0 auto' }}>
                    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                        <div>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: '#1e293b' }}>
                                Title
                            </label>
                            <input
                                type="text"
                                value={formData.title}
                                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                placeholder="Enter title"
                                required
                                style={{
                                    width: '100%',
                                    padding: '0.75rem',
                                    borderRadius: '8px',
                                    border: '2px solid #e2e8f0',
                                    fontSize: '1rem'
                                }}
                            />
                        </div>

                        <div>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: '#1e293b' }}>
                                Subject
                            </label>
                            <select
                                value={formData.subject}
                                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                                required
                                style={{
                                    width: '100%',
                                    padding: '0.75rem',
                                    borderRadius: '8px',
                                    border: '2px solid #e2e8f0',
                                    fontSize: '1rem'
                                }}
                            >
                                <option value="">Select subject</option>
                                <option value="Mathematics">Mathematics</option>
                                <option value="Physics">Physics</option>
                                <option value="Chemistry">Chemistry</option>
                                <option value="Biology">Biology</option>
                                <option value="Computer Science">Computer Science</option>
                                <option value="English">English</option>
                            </select>
                        </div>

                        <div>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: '#1e293b' }}>
                                Type
                            </label>
                            <select
                                value={formData.type}
                                onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                                required
                                style={{
                                    width: '100%',
                                    padding: '0.75rem',
                                    borderRadius: '8px',
                                    border: '2px solid #e2e8f0',
                                    fontSize: '1rem'
                                }}
                            >
                                <option value="notes">Notes</option>
                                <option value="questions">Questions</option>
                                <option value="records">Records/Materials</option>
                            </select>
                        </div>

                        <div>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: '#1e293b' }}>
                                Description
                            </label>
                            <textarea
                                value={formData.description}
                                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                placeholder="Brief description"
                                rows="4"
                                style={{
                                    width: '100%',
                                    padding: '0.75rem',
                                    borderRadius: '8px',
                                    border: '2px solid #e2e8f0',
                                    fontSize: '1rem',
                                    fontFamily: 'inherit'
                                }}
                            />
                        </div>

                        <div className="upload-area">
                            <div className="upload-icon">📁</div>
                            <p style={{ fontSize: '1.2rem', color: '#3b82f6', fontWeight: '600' }}>
                                Click to upload or drag and drop
                            </p>
                            <p style={{ color: '#64748b', marginTop: '0.5rem' }}>
                                PDF, DOC, DOCX (Max 10MB)
                            </p>
                        </div>

                        <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '1rem' }}>
                            Upload Material
                        </button>
                    </form>
                </div>
            </div>
        </>
    )
}

export default UploadPage
