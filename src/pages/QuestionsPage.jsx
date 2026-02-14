import { useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar'

function QuestionsPage() {
    const navigate = useNavigate()
    const questions = [
        { id: 1, title: 'Calculus Practice Problems', subject: 'Mathematics', questions: 50, difficulty: 'Medium' },
        { id: 2, title: 'Physics MCQs - Mechanics', subject: 'Physics', questions: 75, difficulty: 'Hard' },
        { id: 3, title: 'Chemistry Quick Quiz', subject: 'Chemistry', questions: 30, difficulty: 'Easy' },
        { id: 4, title: 'Biology Previous Year Papers', subject: 'Biology', questions: 100, difficulty: 'Hard' },
        { id: 5, title: 'Programming Challenges', subject: 'Computer Science', questions: 40, difficulty: 'Medium' },
    ]

    return (
        <>
            <Navbar />
            <div className="page-container">
                <h1 className="page-title">Questions Bank</h1>
                <p className="page-subtitle">Practice with curated question sets</p>

                <div className="cards-grid">
                    {questions.map(q => (
                        <div key={q.id} className="card">
                            <h3 className="card-title">{q.title}</h3>
                            <p className="card-description">Subject: {q.subject}</p>
                            <div className="card-meta">
                                <span>📝 {q.questions} questions</span>
                                <span style={{
                                    color: q.difficulty === 'Easy' ? '#10b981' : q.difficulty === 'Medium' ? '#f59e0b' : '#ef4444'
                                }}>
                                    ⚡ {q.difficulty}
                                </span>
                            </div>
                            <button
                                className="btn btn-primary"
                                style={{ marginTop: '1rem', width: '100%' }}
                                onClick={() => navigate(`/practice/${q.subject}`)}
                            >
                                Start Practice
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </>
    )
}

export default QuestionsPage
