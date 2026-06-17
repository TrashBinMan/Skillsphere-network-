import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function UserPage() {
  const navigate = useNavigate()
  const [query, setQuery] = useState('')
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSearch = async (e) => {
    e.preventDefault()
    setError('')

    if (!query.trim()) {
      setUsers([])
      return
    }

    setLoading(true)
    try {
      const res = await fetch(`/api/users/search?q=${encodeURIComponent(query)}`)
      const data = await res.json()
      if (!res.ok) {
        setError(data.error ?? 'Search failed')
        setUsers([])
      } else {
        setUsers(data.users)
      }
    } catch {
      setError('Could not reach the backend.')
      setUsers([])
    } finally {
      setLoading(false)
    }
  }

  return (
    <main style={{ padding: '2rem', maxWidth: 600, margin: '0 auto' }}>
      <button type="button" onClick={() => navigate('/')}>
        ← Return
      </button>

      <h1>User Search (Test Page)</h1>
      <p>Use this page to confirm the frontend can reach the backend's user search endpoint.</p>

      <form onSubmit={handleSearch} style={{ display: 'flex', gap: '0.5rem', margin: '1rem 0' }}>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by username or display name"
          style={{ flex: 1, padding: '0.5rem' }}
        />
        <button type="submit" disabled={loading}>
          {loading ? 'Searching…' : 'Search'}
        </button>
      </form>

      {error && <p style={{ color: 'red' }}>{error}</p>}

      {!loading && !error && users.length === 0 && query.trim() && (
        <p>No users found.</p>
      )}

      <ul style={{ listStyle: 'none', padding: 0 }}>
        {users.map((user) => (
          <li
            key={user.id}
            style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.5rem 0', borderBottom: '1px solid #ddd' }}
          >
            {user.avatarUrl ? (
              <img src={user.avatarUrl} alt={user.username} width={40} height={40} style={{ borderRadius: '50%' }} />
            ) : (
              <div style={{ width: 40, height: 40, borderRadius: '50%', background: '#ccc' }} />
            )}
            <div>
              <strong>{user.displayName ?? user.username}</strong>
              <div>@{user.username}</div>
              {user.bio && <div style={{ fontSize: '0.85rem', color: '#666' }}>{user.bio}</div>}
            </div>
          </li>
        ))}
      </ul>
    </main>
  )
}
