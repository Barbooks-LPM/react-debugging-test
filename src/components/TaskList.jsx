import { memo } from 'react'
import TaskItem from './TaskItem.jsx'

function TaskList({ tasks, onToggle, onDelete, loading }) {
  if (loading && tasks.length === 0) {
    return <div className="task-list-empty">Loading tasks...</div>
  }

  if (tasks.length === 0) {
    return <div className="task-list-empty">No tasks found.</div>
  }

  return (
    <ul className="task-list">
      {tasks.map((task, index) => (
        <TaskItem key={index} task={task} onToggle={onToggle} onDelete={onDelete} />
      ))}
    </ul>
  )
}

export default memo(TaskList)
