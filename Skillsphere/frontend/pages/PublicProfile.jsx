import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import './profile.css'

export default function PublicProfile() {
  const { username } = useParams()
  const navigate = useNavigate()
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!username) return
    setLoading(true)
    fetch(`/api/users/${encodeURIComponent(username)}`)
      .then(async (res) => {
        if (!res.ok) throw await res.json()
        return res.json()
      })
      .then((data) => setUser(data))
      .catch((err) => {
        console.error(err)
        setError(err?.error || 'User not found')
      })
      .finally(() => setLoading(false))
  }, [username])

  if (loading) return <div style={{ padding: 20 }}>Loading profile…</div>
  if (error) return <div style={{ padding: 20 }}><button onClick={() => navigate(-1)}>← Terug</button><p style={{ color: 'red' }}>{error}</p></div>
  if (!user) return null

  return (
    <div className="profile-container">
      <button style={{ marginBottom: 12 }} onClick={() => navigate(-1)}>← Terug</button>

      <img
        src={user.avatarUrl || 'https://via.placeholder.com/150'}
        alt={user.username}
        className="profile-picture"
      />

      <h1>{user.displayName || user.username}</h1>

      <p className="username">@{user.username}</p>

      <p className="bio">{user.bio || 'No bio yet'}</p>
    </div>
  )
}
