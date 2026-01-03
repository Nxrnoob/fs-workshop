export default function HabitForm({ value, onChange, onSubmit }) {
  return (
    <form onSubmit={onSubmit} className="habit-form">
      <input
        placeholder="Add a habit (e.g. Drink water)"
        value={value}
        onChange={onChange}
      />
      <button type="submit" className="btn">
        Add
      </button>
    </form>
  )
}
