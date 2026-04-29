import { useState } from 'react'
import './TaskInput.css'

function TaskInput({ onAddTask }) {
  const [value, setValue] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (value.trim() === '') return
    onAddTask(value)
    setValue('')
  }

  return (
    <form className="task-input-form" onSubmit={handleSubmit} id="task-input-form">
      <div className="input-wrapper">
        <span className="input-icon">⚡</span>
        <input
          id="task-input"
          type="text"
          className="task-input"
          placeholder="Add a new quest..."
          value={value}
          onChange={(e) => setValue(e.target.value)}
          autoComplete="off"
          maxLength={100}
        />
      </div>
      <button type="submit" className="add-btn" id="add-task-btn" disabled={!value.trim()}>
        <span className="add-btn-icon">+</span>
        <span className="add-btn-text">Add Quest</span>
      </button>
    </form>
  )
}

export default TaskInput
