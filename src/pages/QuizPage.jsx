import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import QuizFlow from '../components/QuizFlow'
import LoadingState from '../components/LoadingState'
import { questions } from '../data/questions'
import '../styles/QuizPage.css'

function QuizPage() {
  const navigate = useNavigate()
  const [isLoading, setIsLoading] = useState(false)
  const [answers, setAnswers] = useState({})

  const handleQuizComplete = (quizAnswers) => {
    setAnswers(quizAnswers)
    setIsLoading(true)
    
    // Simulate processing time (2-3 seconds)
    setTimeout(() => {
      navigate('/results', { state: { answers: quizAnswers } })
    }, 2500)
  }

  if (isLoading) {
    return <LoadingState />
  }

  return (
    <div className="quiz-page">
      <QuizFlow 
        questions={questions} 
        onComplete={handleQuizComplete}
      />
    </div>
  )
}

export default QuizPage
