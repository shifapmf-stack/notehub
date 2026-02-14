import { useState } from 'react'
import Navbar from '../components/Navbar'
import { askSolaris } from '../services/geminiService'

function ChatPage() {
    const [question, setQuestion] = useState('')
    const [qnaList, setQnaList] = useState([])
    const [loading, setLoading] = useState(false)

    const handleSubmit = async (e) => {
        e.preventDefault()
        if (!question.trim() || loading) return

        setLoading(true)
        const currentQuestion = question
        setQuestion('')

        // Fetch answer from Solaris
        const answer = await askSolaris(currentQuestion)

        const newEntry = {
            id: Date.now(),
            question: currentQuestion,
            answer: answer
        }

        setQnaList([newEntry, ...qnaList])
        setLoading(false)
    }

    return (
        <>
            <Navbar />
            <div className="page-container">
                <div style={{ maxWidth: '800px', margin: '0 auto' }}>
                    <h1 className="page-title">Chat with Solaris</h1>
                    <p className="page-subtitle">Hello. I am Solaris. Ask me anything about your studies.</p>

                    <form onSubmit={handleSubmit} style={{ marginBottom: '3rem' }}>
                        <div style={{ marginBottom: '1.5rem' }}>
                            <textarea
                                value={question}
                                onChange={(e) => setQuestion(e.target.value)}
                                placeholder="What is your question?"
                                disabled={loading}
                                style={{
                                    width: '100%',
                                    minHeight: '150px',
                                    padding: '1.5rem',
                                    borderRadius: '16px',
                                    border: '2px solid #e2e8f0',
                                    fontSize: '1.1rem',
                                    fontFamily: 'inherit',
                                    outline: 'none',
                                    transition: 'border-color 0.2s',
                                    resize: 'vertical',
                                    backgroundColor: loading ? '#f1f5f9' : 'white',
                                    color: 'black'
                                }}
                                onFocus={(e) => e.target.style.borderColor = '#3b82f6'}
                                onBlur={(e) => e.target.style.borderColor = '#e2e8f0'}
                            />
                        </div>
                        <button
                            type="submit"
                            className="btn"
                            disabled={loading}
                            style={{
                                width: '100%',
                                padding: '1rem',
                                background: loading
                                    ? '#94a3b8'
                                    : 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                                color: 'white',
                                fontSize: '1.2rem',
                                fontWeight: '700',
                                boxShadow: loading ? 'none' : '0 4px 15px rgba(16, 185, 129, 0.4)',
                                border: 'none',
                                cursor: loading ? 'not-allowed' : 'pointer'
                            }}
                        >
                            {loading ? 'Thinking...' : 'Submit'}
                        </button>
                    </form>

                    <div className="answers-section">
                        {qnaList.length > 0 && <h2 style={{ marginBottom: '1.5rem', fontSize: '1.8rem' }}>Solaris Responses</h2>}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                            {qnaList.map(item => (
                                <div key={item.id} className="card" style={{ background: '#f8fafc', borderLeft: '6px solid #10b981' }}>
                                    <h3 style={{ fontSize: '1.2rem', color: '#1e293b', marginBottom: '0.75rem' }}>Q: {item.question}</h3>
                                    <div style={{ padding: '1rem', background: 'white', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
                                        <p style={{ color: 'black', lineHeight: '1.6', whiteSpace: 'pre-wrap' }}><strong>Solaris:</strong> {item.answer}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default ChatPage
