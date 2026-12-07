import { ArrowUpRight, MoveUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand">
          <Link className="brand brand-light" to="/">
            <span className="brand-mark">H<span>.</span></span>
            <span className="brand-name">hearth<span>&</span>haven</span>
          </Link>
          <p>Find a place that feels like<br />it was always yours.</p>
        </div>
        <div className="footer-links">
          <div><span className="footer-label">Explore</span><Link to="/explore">All homes</Link><Link to="/explore?type=Villa">Private villas</Link><Link to="/about">Our approach</Link></div>
          <div><span className="footer-label">Get in touch</span><Link to="/contact">Start a conversation <ArrowUpRight size={13} /></Link><a href="mailto:hello@hearthandhaven.com">hello@hearthandhaven.com</a><a href="tel:+13235550148">+1 (323) 555-0148</a></div>
        </div>
        <a className="back-top" href="#top" aria-label="Back to top"><MoveUpRight size={16} /></a>
      </div>
      <div className="footer-bottom">
        <span>© 2026 Hearth & Haven Realty</span>
        <span>Thoughtful homes. Considered living.</span>
        <a href="https://instagram.com" aria-label="Instagram"><ArrowUpRight size={15} /></a>
      </div>
    </footer>
  )
}
