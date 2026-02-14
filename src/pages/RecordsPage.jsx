import Navbar from '../components/Navbar'

function RecordsPage() {
    const records = [
        { id: 1, title: 'Semester 1 Syllabus', type: 'Syllabus', size: '2.3 MB', date: '2024-01-15' },
        { id: 2, title: 'Lab Manual - Physics', type: 'Lab Manual', size: '5.1 MB', date: '2024-02-01' },
        { id: 3, title: 'Project Guidelines', type: 'Guidelines', size: '1.8 MB', date: '2024-01-20' },
        { id: 4, title: 'Reference Books List', type: 'Reference', size: '0.5 MB', date: '2024-01-10' },
        { id: 5, title: 'Exam Schedule 2024', type: 'Schedule', size: '0.8 MB', date: '2024-02-05' },
        { id: 6, title: 'Study Timetable Template', type: 'Template', size: '1.2 MB', date: '2024-01-25' },
    ]

    return (
        <>
            <Navbar />
            <div className="page-container">
                <h1 className="page-title">Records & Study Materials</h1>
                <p className="page-subtitle">Access syllabi, lab manuals, and other academic resources</p>

                <div className="cards-grid">
                    {records.map(record => (
                        <div key={record.id} className="card">
                            <h3 className="card-title">{record.title}</h3>
                            <p className="card-description">Type: {record.type}</p>
                            <div className="card-meta">
                                <span>📄 {record.size}</span>
                                <span>📅 {record.date}</span>
                            </div>
                            <button className="btn btn-primary" style={{ marginTop: '1rem', width: '100%' }}>
                                Download
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </>
    )
}

export default RecordsPage
