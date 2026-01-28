import PropTypes from 'prop-types'
import '../styles/QuizEntry.css'

function QuizEntry({ onStartQuiz }) {
  return (
    <div className="quiz-entry">
      <div className="quiz-entry-content">
        <h2 className="quiz-entry-title">Find Your Perfect Ring</h2>
        <p className="quiz-entry-description">
          Not sure what to buy? Let us guide you to the perfect piece that matches your style and preferences.
        </p>
        <div className="quiz-entry-features">
          <span className="feature-item">✨ Personalized recommendations</span>
          <span className="feature-item">⏱️ Takes just 60 seconds</span>
          <span className="feature-item">💎 Expert guidance</span>
        </div>
        <button onClick={onStartQuiz} className="start-quiz-btn">
          Start Your Journey
        </button>
      </div>
    </div>
  )
}

QuizEntry.propTypes = {
  onStartQuiz: PropTypes.func.isRequired,
}

export default QuizEntry
