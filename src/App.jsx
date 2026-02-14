import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import './App.css'
import HomePage from './pages/HomePage'
import NotesPage from './pages/NotesPage'
import QuestionsPage from './pages/QuestionsPage'
import RecordsPage from './pages/RecordsPage'
import UploadPage from './pages/UploadPage'
import ChatPage from './pages/ChatPage'
import DownloadSuccessPage from './pages/DownloadSuccessPage'
import PracticePage from './pages/PracticePage'
import LoginPage from './pages/LoginPage'
import SignUpPage from './pages/SignUpPage'

function App() {
  return (
    <Router>
      <div className="app">
        <Routes>
          <Route path="/" element={<LoginPage />} />
          <Route path="/signup" element={<SignUpPage />} />
          <Route path="/home" element={<HomePage />} />
          <Route path="/notes" element={<NotesPage />} />
          <Route path="/questions" element={<QuestionsPage />} />
          <Route path="/records" element={<RecordsPage />} />
          <Route path="/upload" element={<UploadPage />} />
          <Route path="/chat" element={<ChatPage />} />
          <Route path="/download-success" element={<DownloadSuccessPage />} />
          <Route path="/practice/:subject" element={<PracticePage />} />
        </Routes>
      </div>
    </Router>
  )
}

export default App
