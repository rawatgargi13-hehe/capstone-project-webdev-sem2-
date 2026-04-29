import { useState, useEffect, useCallback } from 'react'
import TaskInput from './components/TaskInput'
import TaskList from './components/TaskList'
import ProgressBar from './components/ProgressBar'
import './App.css'

const XP_PER_TASK = 10
const XP_PER_LEVEL = 50

function App() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('gamified-tasks')
    return saved ? JSON.parse(saved) : []
  })

  const [xp, setXp] = useState(() => {
    const saved = localStorage.getItem('gamified-xp')
    return saved ? parseInt(saved, 10) : 0
  })

  const [xpPopup, setXpPopup] = useState(false)
  const [levelUpEffect, setLevelUpEffect] = useState(false)
  const [completingId, setCompletingId] = useState(null)

  const level = Math.floor(xp / XP_PER_LEVEL) + 1
  const currentLevelXp = xp % XP_PER_LEVEL
  const xpToNext = XP_PER_LEVEL

  // Persist to localStorage
  useEffect(() => {
    localStorage.setItem('gamified-tasks', JSON.stringify(tasks))
  }, [tasks])

  useEffect(() => {
    localStorage.setItem('gamified-xp', xp.toString())
  }, [xp])

  const addTask = useCallback((name) => {
    const newTask = {
      id: Date.now().toString(),
      name: name.trim(),
      createdAt: new Date().toISOString(),
    }
    setTasks((prev) => [newTask, ...prev])
  }, [])

  const completeTask = useCallback((id) => {
    setCompletingId(id)
    const prevLevel = level

    // Delay removal for animation
    setTimeout(() => {
      setTasks((prev) => prev.filter((t) => t.id !== id))
      setXp((prev) => {
        const newXp = prev + XP_PER_TASK
        const newLevel = Math.floor(newXp / XP_PER_LEVEL) + 1
        if (newLevel > prevLevel) {
          setLevelUpEffect(true)
          setTimeout(() => setLevelUpEffect(false), 1500)
        }
        return newXp
      })
      setCompletingId(null)

      // XP popup
      setXpPopup(true)
      setTimeout(() => setXpPopup(false), 800)
    }, 500)
  }, [level])

  const deleteTask = useCallback((id) => {
    setCompletingId(id)
    setTimeout(() => {
      setTasks((prev) => prev.filter((t) => t.id !== id))
      setCompletingId(null)
    }, 400)
  }, [])

  return (
    <div className="app-container">
      {/* Header */}
      <header className="app-header" id="app-header">
        <div className="header-content">
          <div className="header-icon">⚔️</div>
          <h1 className="app-title">Gamified Task Manager</h1>
          <p className="app-subtitle">Complete quests. Earn XP. Level up.</p>
        </div>
      </header>

      {/* Stats Panel */}
      <section className={`stats-panel ${levelUpEffect ? 'level-up-burst' : ''}`} id="stats-panel">
        <div className="stat-card level-card" id="level-display">
          <div className="stat-icon">🏅</div>
          <div className="stat-info">
            <span className="stat-label">Level</span>
            <span className="stat-value">{level}</span>
          </div>
        </div>
        <div className="stat-card xp-card" id="xp-display">
          <div className="stat-icon">✨</div>
          <div className="stat-info">
            <span className="stat-label">Total XP</span>
            <span className="stat-value">{xp}</span>
          </div>
          {xpPopup && (
            <span className="xp-popup">+{XP_PER_TASK} XP</span>
          )}
        </div>
        <div className="stat-card tasks-card" id="tasks-count-display">
          <div className="stat-icon">📋</div>
          <div className="stat-info">
            <span className="stat-label">Quests</span>
            <span className="stat-value">{tasks.length}</span>
          </div>
        </div>
      </section>

      {/* Progress Bar */}
      <ProgressBar 
        currentXp={currentLevelXp} 
        maxXp={xpToNext} 
        level={level} 
      />

      {/* Main Content */}
      <main className="main-content">
        <TaskInput onAddTask={addTask} />
        <TaskList 
          tasks={tasks} 
          onComplete={completeTask} 
          onDelete={deleteTask} 
          completingId={completingId}
        />
      </main>

      {/* Level Up Overlay */}
      {levelUpEffect && (
        <div className="level-up-overlay" id="level-up-overlay">
          <div className="level-up-content">
            <span className="level-up-emoji">🎉</span>
            <span className="level-up-text">LEVEL UP!</span>
            <span className="level-up-level">Level {level}</span>
          </div>
        </div>
      )}
    </div>
  )
}

export default App
