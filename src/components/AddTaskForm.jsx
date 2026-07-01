import { useState } from 'react'

const TAGS = ['work', 'home', 'personal']

export default function AddTaskForm({ onAdd }) {
  const [title, setTitle] = useState('')
  const [tag, setTag] = useState('personal')
  const [submitting, setSubmitting] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    const trimmed = title.trim()
    if (!trimmed) return
    setSubmitting(true)
    await onAdd(trimmed, tag)
    setTitle('')
    setSubmitting(false)
  }

  return (
    <form className="add-task-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Add a new task..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        aria-label="New task title"
      />
      <select value={tag} onChange={(e) => setTag(e.target.value)} aria-label="Task tag">
        {TAGS.map((t) => (
          <option key={t} value={t}>
            {t}
          </option>
        ))}
      </select>
      <button type="submit" disabled={submitting}>
        {submitting ? 'Adding...' : 'Add'}
      </button>
    </form>
  )
}
