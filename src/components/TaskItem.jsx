import { useState } from 'react'

export default function TaskItem({ task, onToggle, onDelete }) {
  const [isEditing, setIsEditing] = useState(false)
  const [draftTitle, setDraftTitle] = useState(task.title)

  const startEdit = () => {
    setDraftTitle(task.title)
    setIsEditing(true)
  }

  const cancelEdit = () => {
    setIsEditing(false)
  }

  return (
    <li className={`task-item ${task.completed ? 'completed' : ''}`}>
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => onToggle(task.id)}
        aria-label={`Mark "${task.title}" complete`}
      />

      {isEditing ? (
        <input
          className="task-edit-input"
          type="text"
          value={draftTitle}
          onChange={(e) => setDraftTitle(e.target.value)}
          onBlur={cancelEdit}
          autoFocus
        />
      ) : (
        <span className="task-title" onDoubleClick={startEdit}>
          {task.title}
        </span>
      )}

      <span className={`task-tag tag-${task.tag}`}>{task.tag}</span>

      <button className="task-delete" onClick={() => onDelete(task.id)} aria-label="Delete task">
        ✕
      </button>
    </li>
  )
}
