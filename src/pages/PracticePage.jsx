import { useParams, Link } from 'react-router-dom'
import Navbar from '../components/Navbar'

function PracticePage() {
    const { subject } = useParams()

    const subjectProblems = {
        'Mathematics': [
            { id: 1, question: 'Solve for x: 2x + 5 = 15', options: ['5', '10', '7.5', '15'], answer: '5' },
            { id: 2, question: 'What is the derivative of x^2?', options: ['x', '2x', '2', 'x^3'], answer: '2x' }
        ],
        'Physics': [
            { id: 1, question: 'What is the SI unit of Force?', options: ['Watt', 'Joule', 'Newton', 'Pascal'], answer: 'Newton' },
            { id: 2, question: 'What is the speed of light?', options: ['3x10^8 m/s', '2x10^8 m/s', '5x10^8 m/s', '1x10^8 m/s'], answer: '3x10^8 m/s' }
        ],
        'Chemistry': [
            { id: 1, question: 'What is the atomic number of Oxygen?', options: ['6', '7', '8', '9'], answer: '8' },
            { id: 2, question: 'What is the chemical formula for Water?', options: ['CO2', 'H2O', 'NaCl', 'O2'], answer: 'H2O' }
        ],
        'Biology': [
            { id: 1, question: 'What is the powerhouse of the cell?', options: ['Nucleus', 'Mitochondria', 'Ribosome', 'Golgi Apparatus'], answer: 'Mitochondria' },
            { id: 2, question: 'What is the main pigment used in photosynthesis?', options: ['Chlorophyll', 'Carotenoid', 'Anthocyanin', 'Phycobilin'], answer: 'Chlorophyll' }
        ],
        'Computer Science': [
            { id: 1, question: 'What does HTML stand for?', options: ['HyperText Markup Language', 'HighText Machine Language', 'HyperText Machine Language', 'None'], answer: 'HyperText Markup Language' },
            { id: 2, question: 'Which data structure follows LIFO?', options: ['Queue', 'Linked List', 'Stack', 'Tree'], answer: 'Stack' }
        ]
    }

    const problems = subjectProblems[subject] || [
        { id: 1, question: `Sample question for ${subject}`, options: ['A', 'B', 'C', 'D'], answer: 'A' }
    ]

    return (
        <>
            <Navbar />
            <div className="page-container">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                    <div>
                        <h1 className="page-title">{subject} Practice</h1>
                        <p className="page-subtitle">Test your knowledge with these problems</p>
                    </div>
                    <Link to="/questions" className="btn" style={{ border: '2px solid #3b82f6', color: '#3b82f6' }}>
                        ← Back to Bank
                    </Link>
                </div>

                <div style={{ display: 'grid', gap: '1.5rem' }}>
                    {problems.map((prob, index) => (
                        <div key={prob.id} className="card" style={{ animation: `slideIn 0.5s ease-out ${index * 0.1}s both` }}>
                            <h3 style={{ marginBottom: '1rem', color: 'black' }}>Q{index + 1}: {prob.question}</h3>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                                {prob.options.map(option => (
                                    <button
                                        key={option}
                                        className="btn"
                                        style={{
                                            textAlign: 'left',
                                            background: '#f3f4f6',
                                            border: '1px solid #e5e7eb',
                                            transition: 'all 0.2s',
                                            color: 'black'
                                        }}
                                        onClick={() => alert(option === prob.answer ? 'Correct! 🎉' : 'Try Again! ❌')}
                                    >
                                        {option}
                                    </button>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <style>{`
                @keyframes slideIn {
                    from { transform: translateX(-20px); opacity: 0; }
                    to { transform: translateX(0); opacity: 1; }
                }
                .card:hover { transform: translateY(-2px); box-shadow: 0 10px 20px rgba(0,0,0,0.05); }
                button:hover { background: #3b82f6 !important; color: white !important; border-color: #3b82f6 !important; }
            `}</style>
        </>
    )
}

export default PracticePage
