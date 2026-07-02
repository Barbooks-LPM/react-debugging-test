export default function StatsBar({ total, completed, loading, onClearCompleted }) {
  return (
    <div className="stats-bar">
      <span>{loading ? 'Refreshing...' : `${total} task${total === 1 ? '' : 's'}`}</span>
      <span className="stats-divider">·</span>
      <span>{completed} completed</span>
      <button
        className="clear-completed"
        onClick={onClearCompleted}
        disabled={completed === 0}
      >
        Clear completed
      </button>
    </div>
  )
}
