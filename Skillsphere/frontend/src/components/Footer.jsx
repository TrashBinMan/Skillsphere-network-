import { Link } from 'react-router-dom'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-shell">
        <div className="footer-banner">
          <p className="footer-eyebrow">Contact</p>
          <h3>Stay connected with Devspace</h3>
        </div>

        <nav className="footer-page-row" aria-label="Footer pages">
          <Link className="footer-page-btn" to="/">Discover</Link>
          <Link className="footer-page-btn" to="/community">Community</Link>
          <Link className="footer-page-btn" to="/subpage">Subscribe</Link>
          <Link className="footer-page-btn" to="/blog">Blog</Link>
          <Link className="footer-page-btn" to="/terms">Terms</Link>
        </nav>

        <div className="footer-contact-stack">
          <a className="footer-contact-item" href="mailto:info@devspace.com">info@devspace.com</a>
          <a className="footer-contact-item" href="mailto:support@devspace.com">support@devspace.com</a>
          <Link className="footer-contact-item" to="/terms">www.devspace.com/terms</Link>
          <p className="footer-contact-item footer-location">Location: California, Los Angeles - Devspace Headquarter</p>
        </div>
      </div>
    </footer>
  )
}
