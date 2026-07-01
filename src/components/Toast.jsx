export default function Toast({ task, onDismiss }) {
  return (
    <div className="toast">
      <span>Added "{task.title}"</span>
      <button onClick={onDismiss}>Dismiss</button>
    </div>
  )
}
