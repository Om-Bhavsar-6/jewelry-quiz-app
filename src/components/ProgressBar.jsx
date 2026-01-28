import PropTypes from 'prop-types'
import '../styles/ProgressBar.css'

function ProgressBar({ current, total, percentage }) {
  return (
    <div className="progress-bar-container">
      <div className="progress-bar">
        <div 
          className="progress-fill" 
          style={{ width: `${percentage}%` }}
        />
      </div>
      <p className="progress-text">{current} of {total}</p>
    </div>
  )
}

ProgressBar.propTypes = {
  current: PropTypes.number.isRequired,
  total: PropTypes.number.isRequired,
  percentage: PropTypes.number.isRequired,
}

export default ProgressBar
