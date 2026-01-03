import HabitForm from '../components/HabitForm'
import HabitList from '../components/HabitList'
import { useEffect, useState } from 'react'

export default function HabitTracker() {
	const [habits, setHabits] = useState([])
	const [text, setText] = useState('')

	useEffect(() => {
		try {
			const raw = localStorage.getItem('habits')
			if (raw) setHabits(JSON.parse(raw))
		} catch (e) {}
	}, [])

	useEffect(() => {
		try {
			localStorage.setItem('habits', JSON.stringify(habits))
		} catch (e) {}
	}, [habits])

	const add = (e) => {
		e.preventDefault()
		const v = text.trim()
		if (!v) return
		setHabits((s) => [{ id: Date.now(), text: v, done: false }, ...s])
		setText('')
	}

	const toggle = (id) => setHabits((s) => s.map((h) => (h.id === id ? { ...h, done: !h.done } : h)))
	const remove = (id) => setHabits((s) => s.filter((h) => h.id !== id))

	return (
		<div className="page page-habit-tracker">
			<h1>Habit Tracker</h1>
			<HabitForm value={text} onChange={(e) => setText(e.target.value)} onSubmit={add} />
			<HabitList habits={habits} onToggle={toggle} onDelete={remove} />
		</div>
	)
}
