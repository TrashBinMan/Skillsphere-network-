import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './profile.css'

export default function Profile() {
  const navigate = useNavigate()
  const [user, setUser] = useState(null)

  const [displayName, setDisplayName] = useState('')
  const [bio, setBio] = useState('')
  const [avatarUrl, setAvatarUrl] = useState('')

  useEffect(() => {
    fetch('/api/profile/me', {
      credentials: 'include'
    })
      .then(res => res.json())
      .then(data => {
        setUser(data)

        setDisplayName(data.displayName || '')
        setBio(data.bio || '')
        setAvatarUrl(data.avatarUrl || '')
      })
      .catch(err => console.error(err))
  }, [])

  async function saveProfile() {
    try {
      const response = await fetch('/api/profile/me', {
        method: 'PUT',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          displayName,
          bio,
          avatarUrl
        })
      })

      const updatedUser = await response.json()

      setUser(updatedUser)

      alert('Profile updated!')
      navigate('/search')
    } catch (err) {
      console.error(err)
    }
  }

  if (!user) {
    return <div>Loading profile...</div>
  }

  return (
    <div className="profile-container">
      <img
        src={
          avatarUrl ||
          'https://via.placeholder.com/150'
        }
        alt="Profile"
        className="profile-picture"
      />

      <h1>{displayName || user.username}</h1>

      <p className="username">
        @{user.username}
      </p>

      <input
        value={displayName}
        onChange={(e) => setDisplayName(e.target.value)}
        placeholder="Display Name"
      />

      <textarea
        value={bio}
        onChange={(e) => setBio(e.target.value)}
        placeholder="Write a short bio..."
        rows="4"
      />

      <input
        value={avatarUrl}
        onChange={(e) => setAvatarUrl(e.target.value)}
        placeholder="Profile picture URL"
      />

      <button onClick={saveProfile}>
        Save Profile
      </button>

      <p className="bio">
        {bio || 'No bio yet'}
      </p>
    </div>
  )
}