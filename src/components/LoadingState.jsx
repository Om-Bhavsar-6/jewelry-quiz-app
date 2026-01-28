import '../styles/LoadingState.css'

function LoadingState() {
  return (
    <div className="loading-state">
      <div className="loading-content">
        <div className="spinner">
          <div className="spinner-ring"></div>
        </div>
        <h2 className="loading-title">Finding your perfect match...</h2>
        <p className="loading-subtitle">
          Curating personalized recommendations based on your preferences
        </p>
      </div>
    </div>
  )
}

export default LoadingState
