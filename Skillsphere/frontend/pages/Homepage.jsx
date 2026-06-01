import './homepage.css'
import heroGif from '../media/A_seamless_loop_of_the_spaceship_flying_the.gif'
import mediumLogo from '../media/medium_logo.png'
import { useNavigate } from 'react-router-dom'

export default function Homepage() {
  const navigate = useNavigate()
  const name = "Devspace"
  const description = "Discover and connect with professionals in your industry."

  return (
    <>
      <nav>
        <div className="logo">
        <img src={mediumLogo} alt="Devspace logo" className="logo-img" />  
      </div>

    <ul>
       <li><a href="#">Discover</a></li>
       <li><a href="#">Community</a></li>
       <li><a href="#">Events</a></li>
       <li><a href="#">Blog</a></li>
      </ul>

      <button className="subscribe-btn" onClick={() => navigate('/subpage')}>
        Subscribe <span className="star">✦</span>
      </button>

      <button className="cta-btn">Sign up -&gt;</button>
    </nav>

      <section className="hero-wrapper">
        <div className="hero-bg">
          <img
            className="gif-layer"
            src={heroGif}
             alt="Developers collaborating"
            />

          <div className="hero-text-overlay">
            <div className="hero-content">
              <div className="hero-eyebrow">Build Your Network</div>
              <h1 className="hero-title">
                Welcome to <span className="highlight">{name}</span>
              </h1>
              <p className="hero-sub">{description}</p>

              <div className="hero-actions">
                <button className="btn-primary">Start now</button>
                <button className="btn-ghost">Learn more</button>
              </div>
            </div>
          </div>

          <aside className="hero-card">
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
          <aside className="hero-card hero-card-secondary">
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
    </>
  )
}
