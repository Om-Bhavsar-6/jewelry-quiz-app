import { useNavigate } from 'react-router-dom'
import QuizEntry from '../components/QuizEntry'
import '../styles/HomePage.css'

function HomePage() {
  const navigate = useNavigate()

  const handleStartQuiz = () => {
    navigate('/quiz')
  }

  return (
    <div className="home-page">
      <header className="home-header">
        <h1 className="logo">LUXE Jewelry</h1>
      </header>
      
      <main className="home-content">
        <QuizEntry onStartQuiz={handleStartQuiz} />
      </main>
      
      <footer className="home-footer">
        <p>&copy; 2026 LUXE Jewelry. All rights reserved.</p>
      </footer>
    </div>
  )
}

export default HomePage
