import { useEffect, useRef } from 'react'
import './homepage.css'
import './star_background.css'
import mediumLogo from '../media/medium_logo.png'
import { Link, useNavigate } from 'react-router-dom'
import Footer from '../src/components/Footer'
import '../src/components/NaviBar.css'



export default function Homepage() {
  const canvasRef = useRef(null)
  const primaryCardRef = useRef(null)
  const secondaryCardRef = useRef(null)
  const moreInfoRef = useRef(null)
  const navigate = useNavigate()
  const name = "Devspace"
  const description = "Discover and connect with professionals in your industry."

  const handleLearnMore = () => {
    const section = moreInfoRef.current
    if (!section) return

    const navOffset = 66
    const visualOffset = 90
    const targetY = section.getBoundingClientRect().top + window.scrollY - navOffset - visualOffset

    window.scrollTo({
      top: Math.max(0, targetY),
      behavior: 'smooth',
    })
  }

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')

    if (!canvas || !ctx) return undefined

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

  useEffect(() => {
    const primary = primaryCardRef.current
    const secondary = secondaryCardRef.current

    if (!primary || !secondary) return undefined

    const rand = (min, max) => Math.random() * (max - min) + min
    const calmFactor = 0.82

    const motion = [
      {
        el: primary,
        ampY1: rand(3, 7),
        ampY2: rand(1.2, 4),
        ampX1: rand(0.6, 2),
        ampX2: rand(0.3, 1.2),
        rot1: rand(0.04, 0.18),
        rot2: rand(0.02, 0.08),
        s1: rand(0.00045, 0.0009),
        s2: rand(0.001, 0.0018),
        s3: rand(0.0003, 0.0007),
        p1: rand(0, Math.PI * 2),
        p2: rand(0, Math.PI * 2),
        p3: rand(0, Math.PI * 2),
      },
      {
        el: secondary,
        ampY1: rand(4, 8),
        ampY2: rand(1.8, 4.8),
        ampX1: rand(0.8, 2.4),
        ampX2: rand(0.35, 1.3),
        rot1: rand(0.05, 0.2),
        rot2: rand(0.02, 0.1),
        s1: rand(0.00055, 0.0011),
        s2: rand(0.0011, 0.0019),
        s3: rand(0.00035, 0.0008),
        p1: rand(0, Math.PI * 2),
        p2: rand(0, Math.PI * 2),
        p3: rand(0, Math.PI * 2),
      },
    ]

    let frameId

    const animate = (t) => {
      for (const m of motion) {
        const yRaw = Math.sin(t * m.s1 + m.p1) * m.ampY1 + Math.sin(t * m.s2 + m.p2) * m.ampY2
        const xRaw = Math.sin(t * m.s3 + m.p3) * m.ampX1 + Math.sin(t * m.s2 * 0.7 + m.p1) * m.ampX2
        const rRaw = Math.sin(t * m.s3 * 0.9 + m.p2) * m.rot1 + Math.cos(t * m.s1 * 0.55 + m.p3) * m.rot2

        const y = yRaw * calmFactor
        const x = xRaw * calmFactor
        const r = rRaw * calmFactor

        m.el.style.setProperty('--float-y', `${y.toFixed(2)}px`)
        m.el.style.setProperty('--float-x', `${x.toFixed(2)}px`)
        m.el.style.setProperty('--float-r', `${r.toFixed(2)}deg`)
      }

      frameId = requestAnimationFrame(animate)
    }

    frameId = requestAnimationFrame(animate)

    return () => {
      cancelAnimationFrame(frameId)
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
       <li><a href="#">Discover</a></li>
       <li><Link to="/community">Community</Link></li>
       <li><Link to="/events">Events</Link></li>
      <li><a href="#">Blog</a></li>
      </ul>


      <button className="subscribe-btn" onClick={() => navigate('/subpage')}>
        Subscribe <span className="star">✦</span>
      </button>

      <button className="cta-btn" type="button" onClick={() => navigate('/signin')}>Sign in -&gt;</button>
    </nav>

      <section className="hero-wrapper">
        <div className="hero-bg">

          <div className="hero-text-overlay">
            <div className="hero-content">
              <div className="hero-eyebrow">Build Your Network</div>
              <h1 className="hero-title">
                Welcome to <span className="highlight">{name}</span>
              </h1>
              <p className="hero-sub">{description}</p>

              <div className="hero-actions">
                <button className="btn-primary">Start now</button>
                <button className="btn-ghost" onClick={handleLearnMore}>Learn more</button>
              </div>
            </div>
          </div>

          <aside ref={primaryCardRef} className="hero-card">
            <div className="card-label">Community Pulse</div>
            <h3>Find professionals, projects and events in one place.</h3>
            <p>
              Connect faster with peers, discover opportunities and grow your
              visibility in your industry.
            </p>

            <div className="card-stats">
              <div>
                <div className="stat-num">5K+</div>
                <div className="stat-label">Members</div>
              </div>
              <div>
                <div className="stat-num">320</div>
                <div className="stat-label">Open roles</div>
              </div>
              <div>
                <div className="stat-num">48</div>
                <div className="stat-label">Events</div>
              </div>
            </div>

            <div className="ring ring-1" />
            <div className="ring ring-2" />
          </aside>
          <aside ref={secondaryCardRef} className="hero-card hero-card-secondary">
            <div className="card-label">Opportunity Radar</div>
               <h3>Find opportunities built for your skillset.</h3>
            <p>
              Get daily updates on jobs, collaborations, and events based on your profile.
            </p>

            <div className="card-stats">
          <div>
             <div className="stat-num">24</div>
             <div className="stat-label">New matches</div>
          </div>
          <div>
             <div className="stat-num">12</div>
             <div className="stat-label">Messages</div>
          </div>
          <div>
              <div className="stat-num">7</div>
              <div className="stat-label">Invites</div>
          </div>
          </div>

            <div className="ring ring-1" />
            <div className="ring ring-2" />
          </aside>
        </div>
      </section>

      <section className="below-hero">
        <article className="feature-item">
          <div className="feature-icon">01</div>
          <h4>Discover Talent</h4>
          <p>
            Explore verified profiles and connect with professionals that match
            your goals.
          </p>
        </article>

        <article className="feature-item">
          <div className="feature-icon">02</div>
          <h4>Grow Together</h4>
          <p>
            Share ideas, ask questions and collaborate inside a focused
            community.
          </p>
        </article>

        <article className="feature-item">
          <div className="feature-icon">03</div>
          <h4>Join Events</h4>
          <p>
            Stay updated on meetups, workshops and industry sessions near you.
          </p>
        </article>
      </section>

      <section ref={moreInfoRef} className="more-info-section" id="more-info">
        <div className="more-info-shell">
          <p className="more-info-eyebrow">More Info</p>
          <h2>How Devspace helps you grow faster</h2>
          <p>
            Devspace combines communities, events, and opportunities in one flow, so you can
            discover relevant people and stay active in your professional niche.
          </p>

          <div className="more-info-grid">
            <article className="more-info-card">
              <h3>Smarter Discovery</h3>
              <p>
                Find communities and members by interests, stack, and goals with fewer clicks.
              </p>
            </article>
            <article className="more-info-card">
              <h3>Real Opportunity Feed</h3>
              <p>
                Receive curated roles, collaborations, and event invites based on your profile.
              </p>
            </article>
            <article className="more-info-card">
              <h3>Meaningful Networking</h3>
              <p>
                Build long-term connections through focused discussions and recurring events.
              </p>
            </article>
          </div>
        </div>
      </section>

      <Footer />
    </>




/* ------------starground-------------- */
  )
}
