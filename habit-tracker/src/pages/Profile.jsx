import { Link } from 'react-router-dom'

export default function Profile() {
  return (
    <div className="page page-profile">
      <h1>Profile</h1>
      <p>This is a placeholder profile page.</p>
      <p>
        <Link to="/">Back to home</Link>
      </p>
    </div>
  )
}
