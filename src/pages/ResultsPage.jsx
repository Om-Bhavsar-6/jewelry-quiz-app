import { useLocation, useNavigate } from 'react-router-dom'
import { useEffect, useState } from 'react'
import ProductCard from '../components/ProductCard'
import { getRecommendations } from '../utils/recommendations'
import '../styles/ResultsPage.css'

function ResultsPage() {
  const location = useLocation()
  const navigate = useNavigate()
  const [recommendations, setRecommendations] = useState([])

  useEffect(() => {
    if (!location.state?.answers) {
      // If no answers, redirect back to home
      navigate('/')
      return
    }

    // Get personalized recommendations based on answers
    const products = getRecommendations(location.state.answers)
    setRecommendations(products)
  }, [location.state, navigate])

  const handleRetakeQuiz = () => {
    navigate('/quiz')
  }

  return (
    <div className="results-page">
      <header className="results-header">
        <button onClick={() => navigate('/')} className="back-home-btn">
          ← Back to Home
        </button>
      </header>

      <main className="results-content">
        <div className="results-intro">
          <h1>Your Perfect Matches</h1>
          <p>Based on your preferences, we've curated these pieces just for you.</p>
        </div>

        <div className="recommendations-grid">
          {recommendations.map((product) => (
            <ProductCard 
              key={product.id} 
              product={product}
              answers={location.state.answers}
            />
          ))}
        </div>

        <div className="results-actions">
          <button onClick={handleRetakeQuiz} className="retake-btn">
            Retake Quiz
          </button>
        </div>
      </main>
    </div>
  )
}

export default ResultsPage
