import './App.css'
import { Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home'
import Profile from './pages/Profile'
import HabitTracker from './pages/Habit-tracker'
import Habits from './pages/Habits'

function App() {
  return (
    <div className="app">
      <nav className="nav">
        <Link to="/">Home </Link>
        <Link to="/habit-tracker">Habit Tracker </Link>
        <Link to="/habits">Habitsb </Link>
        <Link to="/profile">Profile</Link>
      </nav>

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/habit-tracker" element={<HabitTracker />} />
          <Route path="/habits" element={<Habits />} />
          <Route path="/profile" element={<Profile />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
