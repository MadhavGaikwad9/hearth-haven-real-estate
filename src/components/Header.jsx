import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Heart, Menu, X } from 'lucide-react'

const links = [
  { to: '/', label: 'Home' },
  { to: '/explore', label: 'Properties' },
  { to: '/residences', label: 'The residences' },
  { to: '/about', label: 'Our story' },
  { to: '/contact', label: 'Contact' },
]

export default function Header({ favoriteCount }) {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="brand" to="/" aria-label="Hearth & Haven home" onClick={() => setMenuOpen(false)}>
          <span className="brand-mark">H<span>.</span></span>
          <span className="brand-name">hearth<span>&</span>haven</span>
        </Link>
        <nav className={`main-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Main navigation">
          {links.map(({ to, label }) => (
            <NavLink key={to} to={to} end={to === '/'} onClick={() => setMenuOpen(false)}>
              {label}
            </NavLink>
          ))}
          <Link className="mobile-contact" to="/book-viewing" onClick={() => setMenuOpen(false)}>Book a viewing <span>↗</span></Link>
        </nav>
        <div className="header-actions">
          <Link className="saved-link" to="/saved" aria-label={`${favoriteCount} saved ${favoriteCount === 1 ? 'property' : 'properties'}`}>
            <Heart size={17} strokeWidth={1.6} />
            <span className="saved-count">{favoriteCount}</span>
          </Link>
          <Link className="button button-dark header-cta" to="/book-viewing">Book a viewing <span>↗</span></Link>
          <button
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </div>
    </header>
  )
}
