import './ProgressBar.css'

function ProgressBar({ currentXp, maxXp, level }) {
  const percentage = Math.min((currentXp / maxXp) * 100, 100)

  return (
    <div className="progress-section" id="progress-section">
      <div className="progress-labels">
        <span className="progress-level">Level {level}</span>
        <span className="progress-xp">
          {currentXp} / {maxXp} XP
        </span>
        <span className="progress-next">Level {level + 1}</span>
      </div>
      <div className="progress-track" id="progress-track">
        <div 
          className="progress-fill" 
          style={{ width: `${percentage}%` }}
          id="progress-fill"
        >
          <div className="progress-shimmer"></div>
        </div>
        {/* Milestone markers */}
        <div className="progress-milestone" style={{ left: '25%' }}></div>
        <div className="progress-milestone" style={{ left: '50%' }}></div>
        <div className="progress-milestone" style={{ left: '75%' }}></div>
      </div>
      <div className="progress-percentage">{Math.round(percentage)}%</div>
    </div>
  )
}

export default ProgressBar
