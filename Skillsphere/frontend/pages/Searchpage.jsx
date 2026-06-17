import { useState, useEffect } from "react";
import { useNavigate } from 'react-router-dom'
import "./Searchpage.css";

export default function SearchPage() {
  const [zoekterm, setZoekterm] = useState("");
  const [activeFilter, setActiveFilter] = useState("");
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const filters = [
    "HTML",
    "CSS",
    "JavaScript",
    "Python",
    "C#",
    "C++",
    "TypeScript",
  ];

  const zoekResultaten = []

  useEffect(() => {
    const q = zoekterm.trim()
    if (!q) {
      setUsers([])
      setError('')
      return
    }

    let cancelled = false
    const id = setTimeout(async () => {
      setLoading(true)
      setError('')
      try {
        const res = await fetch(`/api/users/search?q=${encodeURIComponent(q)}`, { credentials: 'include' })
        const data = await res.json()
        if (!res.ok) {
          setError(data.error ?? 'Search failed')
          setUsers([])
        } else {
          if (!cancelled) setUsers(data.users || [])
        }
      } catch (err) {
        if (!cancelled) setError('Could not reach backend')
        setUsers([])
      } finally {
        if (!cancelled) setLoading(false)
      }
    }, 300)

    return () => {
      cancelled = true
      clearTimeout(id)
    }
  }, [zoekterm])

  return (
    <div className="searchPage">

      {/* Achtergrond-effect */}
      <div className="backgroundGlow glow1"></div>
      <div className="backgroundGlow glow2"></div>
      <div className="backgroundGlow glow3"></div>

      {/* Zoekbalk */}
      <div className="searchContainer">

        <input
          type="text"
          placeholder="search for users..."
          value={zoekterm}
          onChange={(e) => setZoekterm(e.target.value)}
          className="searchBar"
        />

      </div>

      <div className="mainContent">

        {/* Filters (kept for layout) */}

        <aside className="filters">

          <h2>Filters</h2>

          {filters.map((filter) => (
            <label key={filter} className="filterItem">
              <input
                type="checkbox"
                checked={activeFilter === filter}
                onChange={() =>
                  setActiveFilter((prev) => (prev === filter ? "" : filter))
                }
              />
              {filter}
            </label>
          ))}

        </aside>

        {/* Zoekresultaten */}

        <section className="searchResults">

          <h2>Zoekresultaten</h2>

          {zoekterm === "" ? (
            <p>Typ iets in de zoekbalk.</p>
          ) : loading ? (
            <p>Laden…</p>
          ) : error ? (
            <p style={{ color: 'red' }}>{error}</p>
          ) : users.length > 0 ? (
            users.map((user) => (
              <div key={user.id} className="resultItem" style={{ cursor: 'pointer' }} onClick={() => navigate(`/profile/${user.username}`)}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  {user.avatarUrl ? (
                    <img src={user.avatarUrl} alt={user.username} width={48} height={48} style={{ borderRadius: '50%' }} />
                  ) : (
                    <div style={{ width: 48, height: 48, borderRadius: '50%', background: '#444' }} />
                  )}
                  <div>
                    <strong>{user.displayName ?? user.username}</strong>
                    <div>@{user.username}</div>
                    {user.bio && <div style={{ fontSize: '0.85rem', color: '#ddd' }}>{user.bio}</div>}
                  </div>
                </div>
              </div>
            ))
          ) : (
            <p>Geen resultaten gevonden.</p>
          )}

        </section>

      </div>

    </div>
  );
}