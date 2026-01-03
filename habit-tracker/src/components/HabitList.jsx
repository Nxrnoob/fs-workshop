export default function HabitList({ habits, onToggle, onDelete }) {
  if (!habits || habits.length === 0) {
    return <ul className="habit-list"><li className="empty">No habits yet — add one above.</li></ul>
  }

  return (
    <ul className="habit-list">
      {habits.map((h) => (
        <li key={h.id} className={h.done ? 'habit done' : 'habit'}>
          <label>
            <input type="checkbox" checked={h.done} onChange={() => onToggle(h.id)} />
            <span className="text">{h.text}</span>
          </label>
          <div className="actions">
            <button onClick={() => onToggle(h.id)} className="btn small">
              {h.done ? 'Uncheck' : 'Done'}
            </button>
            <button onClick={() => onDelete(h.id)} className="btn small danger">
              Delete
            </button>
          </div>
        </li>
      ))}
    </ul>
  )
}
