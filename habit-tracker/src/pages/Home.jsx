import { useState, useEffect } from 'react'
import HabitForm from '../components/HabitForm'
import HabitList from '../components/HabitList'

export default function Home() {
  const [habits, setHabits] = useState([])
  const [text, setText] = useState('')

  // load
  useEffect(() => {
    try {
      const raw = localStorage.getItem('habits')
      if (raw) setHabits(JSON.parse(raw))
    } catch (e) {
      console.warn('Failed to read habits from localStorage', e)
    }
  }, [])

  // persist
  useEffect(() => {
    try {
      localStorage.setItem('habits', JSON.stringify(habits))
    } catch (e) {}
  }, [habits])

  const addHabit = (e) => {
    e.preventDefault()
    const value = text.trim()
    if (!value) return
    setHabits((s) => [{ id: Date.now(), text: value, done: false }, ...s])
    setText('')
  }

  const toggle = (id) => {
    setHabits((s) => s.map((h) => (h.id === id ? { ...h, done: !h.done } : h)))
  }

  const remove = (id) => setHabits((s) => s.filter((h) => h.id !== id))

  return (
    <div className="page page-home">
      <h1>Simple Habit Tracker</h1>

      <HabitForm
        value={text}
        onChange={(e) => setText(e.target.value)}
        onSubmit={addHabit}
      />

      <HabitList habits={habits} onToggle={toggle} onDelete={remove} />
    </div>
  )
}
