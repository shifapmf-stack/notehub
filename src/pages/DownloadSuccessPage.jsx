import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'

function DownloadSuccessPage() {
    return (
        <>
            <Navbar />
            <div className="page-container" style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                minHeight: '70vh',
                textAlign: 'center'
            }}>
                <div className="card" style={{
                    padding: '3rem',
                    maxWidth: '500px',
                    animation: 'slideUp 0.5s ease-out',
                    boxShadow: '0 20px 40px rgba(0, 0, 0, 0.1)',
                    borderRadius: '24px'
                }}>
                    <div style={{
                        fontSize: '5rem',
                        marginBottom: '1.5rem',
                        animation: 'bounce 2s infinite'
                    }}>
                        ✅
                    </div>
                    <h1 className="page-title" style={{ color: '#10b981', marginBottom: '1rem' }}>
                        Downloaded Successfully!
                    </h1>
                    <p className="page-subtitle" style={{ marginBottom: '2rem' }}>
                        Your notes have been saved. You can now access them offline anytime.
                    </p>
                    <Link to="/notes" className="btn btn-primary" style={{
                        padding: '1rem 2rem',
                        borderRadius: '12px',
                        fontSize: '1.1rem',
                        fontWeight: '600',
                        display: 'inline-block'
                    }}>
                        Back to Library
                    </Link>
                </div>
            </div>

            <style>{`
                @keyframes slideUp {
                    from { transform: translateY(30px); opacity: 0; }
                    to { transform: translateY(0); opacity: 1; }
                }
                @keyframes bounce {
                    0%, 20%, 50%, 80%, 100% {transform: translateY(0);}
                    40% {transform: translateY(-20px);}
                    60% {transform: translateY(-10px);}
                }
            `}</style>
        </>
    )
}

export default DownloadSuccessPage
