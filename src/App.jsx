import { useState, useEffect, useMemo } from 'react'
import { fetchTasks, createTask } from './api.js'
import SearchBar from './components/SearchBar.jsx'
import TaskList from './components/TaskList.jsx'
import AddTaskForm from './components/AddTaskForm.jsx'
import StatsBar from './components/StatsBar.jsx'
import Toast from './components/Toast.jsx'

export default function App() {
  const [tasks, setTasks] = useState([])
  const [query, setQuery] = useState('')
  const [loading, setLoading] = useState(true)
  const [toastTask, setToastTask] = useState(null)

  // Initial + search-driven load.
  useEffect(() => {
    let ignore = false
    setLoading(true)
    fetchTasks(query).then((results) => {
      if (!ignore) {
        setTasks(results)
        setLoading(false)
      }
    })
    return () => {
      ignore = true
    }
  }, [query])

  const toggleComplete = (id) => {
    setTasks((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t
      )
    )
  }

  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id))
  }

  const clearCompleted = () => {
    setTasks((prev) => prev.filter((t) => !t.completed))
  }

  useEffect(() => {
    if (!toastTask) return
    const timeout = setTimeout(() => setToastTask(null), 4000)
    return () => clearTimeout(timeout)
  }, [toastTask])

  const handleAddTask = async (title, tag) => {
    const newTask = await createTask(title, tag)
    setTasks((prev) => [...prev, newTask])
    setToastTask(newTask)
  }

  const completedCount = useMemo(() => {
    return tasks.filter((t) => t.completed).length
  }, [tasks])

  return (
    <div className="app">
      <header className="app-header">
        <h1>TaskFlow</h1>
        <p className="subtitle">A tiny task manager — and your 1 hour test bed.</p>
      </header>

      <SearchBar value={query} onChange={setQuery} />
      <AddTaskForm onAdd={handleAddTask} />
      <StatsBar
        total={tasks.length}
        completed={completedCount}
        loading={loading}
        onClearCompleted={clearCompleted}
      />

      <TaskList
        tasks={tasks}
        onToggle={toggleComplete}
        onDelete={deleteTask}
        loading={loading}
      />

      {toastTask && <Toast task={toastTask} onDismiss={() => setToastTask(null)} />}
    </div>
  )
}
