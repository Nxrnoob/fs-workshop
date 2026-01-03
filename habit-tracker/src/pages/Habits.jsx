import { useEffect, useState } from 'react'

export default function Habits() {
	const [habits, setHabits] = useState([])

	useEffect(() => {
		try {
			const raw = localStorage.getItem('habits')
			if (raw) setHabits(JSON.parse(raw))
		} catch (e) {}
	}, [])

	const total = habits.length
	const done = habits.filter((h) => h.done).length

	return (
		<div className="page page-habits">
			<h1>All Habits</h1>
			<p>
				Total: {total} — Completed: {done}
			</p>

			<ul>
				{habits.map((h) => (
					<li key={h.id} className={h.done ? 'done' : ''}>
						{h.text}
					</li>
				))}
			</ul>
		</div>
	)
}
