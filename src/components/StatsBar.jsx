export default function StatsBar({ total, completed, loading }) {
  return (
    <div className="stats-bar">
      <span>{loading ? 'Refreshing...' : `${total} task${total === 1 ? '' : 's'}`}</span>
      <span className="stats-divider">·</span>
      <span>{completed} completed</span>
    </div>
  )
}
