import PropTypes from 'prop-types'
import '../styles/QuestionScreen.css'

function QuestionScreen({ 
  question, 
  questionNumber, 
  totalQuestions, 
  onAnswer, 
  onBack, 
  onSkip,
  canGoBack,
  selectedAnswer
}) {
  return (
    <div className="question-screen">
      <div className="question-header">
        <p className="question-counter">
          Question {questionNumber} of {totalQuestions}
        </p>
        <h2 className="question-text">{question.question}</h2>
        {question.subtitle && (
          <p className="question-subtitle">{question.subtitle}</p>
        )}
      </div>

      <div className="question-options">
        {question.options.map((option) => (
          <button
            key={option.value}
            onClick={() => onAnswer(option.value)}
            className={`option-btn ${selectedAnswer === option.value ? 'selected' : ''} ${option.visual ? 'visual-option' : ''}`}
          >
            {option.visual && (
              <div className="option-visual">
                <span className="option-icon">{option.icon || '💍'}</span>
              </div>
            )}
            <span className="option-label">{option.label}</span>
            {option.description && (
              <span className="option-description">{option.description}</span>
            )}
          </button>
        ))}
      </div>

      <div className="question-actions">
        {canGoBack && (
          <button onClick={onBack} className="action-btn back-btn">
            ← Back
          </button>
        )}
        {question.skippable && (
          <button onClick={onSkip} className="action-btn skip-btn">
            Skip
          </button>
        )}
      </div>
    </div>
  )
}

QuestionScreen.propTypes = {
  question: PropTypes.shape({
    id: PropTypes.string.isRequired,
    question: PropTypes.string.isRequired,
    subtitle: PropTypes.string,
    options: PropTypes.arrayOf(
      PropTypes.shape({
        value: PropTypes.string.isRequired,
        label: PropTypes.string.isRequired,
        description: PropTypes.string,
        visual: PropTypes.bool,
        icon: PropTypes.string,
      })
    ).isRequired,
    skippable: PropTypes.bool,
  }).isRequired,
  questionNumber: PropTypes.number.isRequired,
  totalQuestions: PropTypes.number.isRequired,
  onAnswer: PropTypes.func.isRequired,
  onBack: PropTypes.func.isRequired,
  onSkip: PropTypes.func.isRequired,
  canGoBack: PropTypes.bool.isRequired,
  selectedAnswer: PropTypes.string,
}

export default QuestionScreen
