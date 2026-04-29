import './TaskList.css'

function TaskList({ tasks, onComplete, onDelete, completingId }) {
  if (tasks.length === 0) {
    return (
      <div className="empty-state" id="empty-state">
        <div className="empty-icon">🗡️</div>
        <h3 className="empty-title">No quests yet!</h3>
        <p className="empty-text">Add a new quest above to start your adventure.</p>
      </div>
    )
  }

  return (
    <div className="task-list" id="task-list">
      <div className="task-list-header">
        <h2 className="task-list-title">Active Quests</h2>
        <span className="task-count-badge">{tasks.length}</span>
      </div>
      <ul className="tasks">
        {tasks.map((task, index) => (
          <li
            key={task.id}
            className={`task-item ${completingId === task.id ? 'completing' : ''}`}
            style={{ animationDelay: `${index * 0.05}s` }}
            id={`task-${task.id}`}
          >
            <div className="task-left">
              <div className="task-bullet"></div>
              <span className="task-name">{task.name}</span>
            </div>
            <div className="task-actions">
              <button
                className="complete-btn"
                onClick={() => onComplete(task.id)}
                title="Complete quest"
                id={`complete-${task.id}`}
              >
                <span className="btn-icon">✓</span>
                <span className="btn-label">Done</span>
              </button>
              <button
                className="delete-btn"
                onClick={() => onDelete(task.id)}
                title="Delete quest"
                id={`delete-${task.id}`}
              >
                <span className="btn-icon">✕</span>
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default TaskList
