import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import mediumLogo from '../media/medium_logo.png'
import Footer from '../src/components/Footer'
import '../src/components/NaviBar.css'
import './signup.css'
import './star_background.css'

export default function Signup() {
  const canvasRef = useRef(null)
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const res = await fetch('/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(form),
      })
      const data = await res.json()
      if (!res.ok) {
        setError(data.error ?? 'Signup failed')
      } else {
        navigate('/')
      }
    } catch {
      setError('Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }


  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return

    const starColors = ['#ffffff', '#c4b5fd', '#bfdbfe', '#a5f3fc', '#e0c4ff', '#93c5fd']
    let stars = []
    let brightStars = []
    let animId

    function buildStars() {
      stars = Array.from({ length: 280 }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        baseR: Math.random() * 1.3 + 0.2,
        color: starColors[Math.floor(Math.random() * starColors.length)],
        baseAlpha: Math.random() * 0.5 + 0.35,
        speed: Math.random() * 0.0006 + 0.0002,
        offset: Math.random() * Math.PI * 2,
        breathAmt: Math.random() * 0.55 + 0.2,
      }))

      brightStars = [
        { rx: 0.34, ry: 0.15, r: 2.2, color: '#fff' },
        { rx: 0.75, ry: 0.29, r: 1.9, color: '#e0c4ff' },
        { rx: 0.13, ry: 0.62, r: 1.8, color: '#bfdbfe' },
        { rx: 0.91, ry: 0.45, r: 2.0, color: '#fff' },
        { rx: 0.5, ry: 0.78, r: 1.7, color: '#a5f3fc' },
        { rx: 0.22, ry: 0.93, r: 1.9, color: '#c4b5fd' },
      ].map((star) => ({
        ...star,
        speed: Math.random() * 0.00035 + 0.00015,
        offset: Math.random() * Math.PI * 2,
      }))
    }

    function resize() {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
      buildStars()
    }

    resize()
    let tick = 0

    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      tick += 1

      for (const star of stars) {
        const breath = Math.sin(tick * star.speed * 2 * Math.PI * 60 + star.offset)
        const alpha = star.baseAlpha + breath * star.breathAmt * 0.4
        const radius = star.baseR + breath * star.breathAmt * 0.5

        ctx.beginPath()
        ctx.arc(star.x, star.y, Math.max(0.1, radius), 0, Math.PI * 2)
        ctx.fillStyle = star.color
        ctx.globalAlpha = Math.max(0.05, Math.min(1, alpha))
        ctx.fill()
      }

      for (const star of brightStars) {
        const x = star.rx * canvas.width
        const y = star.ry * canvas.height
        const breath = Math.sin(tick * star.speed * 2 * Math.PI * 60 + star.offset)
        const alpha = 0.7 + breath * 0.28
        const radius = star.r + breath * 0.8

        const glow = ctx.createRadialGradient(x, y, 0, x, y, radius * 4)
        glow.addColorStop(0, star.color)
        glow.addColorStop(1, 'transparent')

        ctx.beginPath()
        ctx.arc(x, y, radius * 4, 0, Math.PI * 2)
        ctx.fillStyle = glow
        ctx.globalAlpha = alpha * 0.3
        ctx.fill()

        ctx.beginPath()
        ctx.arc(x, y, Math.max(0.5, radius), 0, Math.PI * 2)
        ctx.fillStyle = star.color
        ctx.globalAlpha = Math.min(1, alpha)
        ctx.fill()
      }

      ctx.globalAlpha = 1
      animId = requestAnimationFrame(draw)
    }

    draw()
    window.addEventListener('resize', resize)

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <>
      <div className="space-wrapper" aria-hidden="true">
        <div className="space-bg" />
        <div className="space-nebula space-n1" />
        <div className="space-nebula space-n2" />
        <div className="space-nebula space-n3" />
        <div className="space-nebula space-n4" />
        <canvas ref={canvasRef} className="space-canvas" />
      </div>

      <nav className="navi-bar">
        <Link to="/" className="logo" aria-label="Go to home">
          <img src={mediumLogo} alt="Devspace logo" className="logo-img" />
        </Link>

        <ul>
          <li>
            <a href="#">Discover</a>
          </li>
          <li>
            <Link to="/community">Community</Link>
          </li>
          <li>
            <Link to="/events">Events</Link>
          </li>
          <li>
            <a href="#">Blog</a>
          </li>
        </ul>

        <button
          className="subscribe-btn"
          type="button"
          onClick={() => navigate('/subpage')}
        >
          Subscribe <span className="star">✦</span>
        </button>
        <button className="cta-btn" type="button" onClick={() => navigate('/signin')}>
          Sign in
        </button>
      </nav>

      <main className="signup-page">
        <div className="signup-card">
          <h1 className="signup-title">Create your account</h1>
          <p className="signup-subtitle">Join Devspace and start building your network.</p>

          <form className="signup-form" onSubmit={handleSubmit}>
            <label className="field">
              <span className="label-text">Name</span>
              <input className="input" type="text" name="name" value={form.name} onChange={handleChange} placeholder="Your name" required />
            </label>

            <label className="field">
              <span className="label-text">Email</span>
              <input className="input" type="email" name="email" value={form.email} onChange={handleChange} placeholder="you@example.com" required />
            </label>

            <label className="field">
              <span className="label-text">Password</span>
              <input className="input" type="password" name="password" value={form.password} onChange={handleChange} placeholder="••••••••" minLength={8} required />
            </label>

            {error && <p className="form-error">{error}</p>}

            <button className="signup-btn" type="submit" disabled={loading}>
              {loading ? 'Creating account…' : 'Sign up'}
            </button>

            <p className="signup-already">
              Already have an account? <Link to="/signin">Sign in</Link>
            </p>
          </form>
        </div>
      </main>

    </>
  )
}


