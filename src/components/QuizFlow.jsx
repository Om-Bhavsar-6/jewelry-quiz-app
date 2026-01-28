import { useState } from 'react'
import PropTypes from 'prop-types'
import QuestionScreen from './QuestionScreen'
import ProgressBar from './ProgressBar'
import '../styles/QuizFlow.css'

function QuizFlow({ questions, onComplete }) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [answers, setAnswers] = useState({})

  const currentQuestion = questions[currentQuestionIndex]
  const progress = ((currentQuestionIndex + 1) / questions.length) * 100

  const handleAnswer = (answer) => {
    const newAnswers = {
      ...answers,
      [currentQuestion.id]: answer,
    }
    setAnswers(newAnswers)

    // Move to next question or complete quiz
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1)
    } else {
      onComplete(newAnswers)
    }
  }

  const handleBack = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1)
    }
  }

  const handleSkip = () => {
    if (currentQuestion.skippable) {
      if (currentQuestionIndex < questions.length - 1) {
        setCurrentQuestionIndex(currentQuestionIndex + 1)
      } else {
        onComplete(answers)
      }
    }
  }

  return (
    <div className="quiz-flow">
      <ProgressBar 
        current={currentQuestionIndex + 1} 
        total={questions.length}
        percentage={progress}
      />
      
      <QuestionScreen
        question={currentQuestion}
        questionNumber={currentQuestionIndex + 1}
        totalQuestions={questions.length}
        onAnswer={handleAnswer}
        onBack={handleBack}
        onSkip={handleSkip}
        canGoBack={currentQuestionIndex > 0}
        selectedAnswer={answers[currentQuestion.id]}
      />
    </div>
  )
}

QuizFlow.propTypes = {
  questions: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string.isRequired,
      question: PropTypes.string.isRequired,
      options: PropTypes.array.isRequired,
      skippable: PropTypes.bool,
    })
  ).isRequired,
  onComplete: PropTypes.func.isRequired,
}

export default QuizFlow
