import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'

import { useSite } from '../SiteContext'

export default function Header() {
  const { lang, setLang, text } = useSite()
  const [menuOpen, setMenuOpen] = useState(false)
  const [mediaOpen, setMediaOpen] = useState(false)

  const closeOnLinkClick = (event) => {
    if (event.target.closest('a')) {
      setMenuOpen(false)
      setMediaOpen(false)
    }
  }

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  const navClass = ({ isActive }) => `s-nav-link ${isActive ? 'is-active' : ''}`

  return (
    <header className="s-header">
      <div className="s-header-inner s-wrap">
        <Link to="/" className="s-logo" aria-label={text.home} onClick={() => setMenuOpen(false)}>
          <img src="/assets/icon-64.png" alt="" width="40" height="40" />
          <span>{text.siteName}</span>
        </Link>

        <nav className={`s-nav ${menuOpen ? 'is-open' : ''}`} aria-label={text.menu} onClick={closeOnLinkClick}>
          <NavLink to="/about" className={navClass}>{text.about}</NavLink>
          <NavLink to="/programs" className={navClass}>{text.programs}</NavLink>
          <NavLink to="/projects" className={navClass}>{text.projects}</NavLink>
          <NavLink to="/services" className={navClass}>{text.services}</NavLink>

          <div
            className={`s-dropdown ${mediaOpen ? 'is-open' : ''}`}
            onMouseEnter={() => setMediaOpen(true)}
            onMouseLeave={() => setMediaOpen(false)}
          >
            <button
              type="button"
              className="s-nav-link"
              aria-expanded={mediaOpen}
              onClick={() => setMediaOpen((open) => !open)}
            >
              {text.media} <span aria-hidden="true">▾</span>
            </button>
            <div className="s-dropdown-panel">
              <NavLink to="/gallery" className={navClass}>{text.gallery}</NavLink>
              <NavLink to="/library" className={navClass}>{text.library}</NavLink>
            </div>
          </div>

          <NavLink to="/contact" className={navClass}>{text.contact}</NavLink>

          <div className="s-nav-actions">
            <Link to="/support" className="s-btn s-btn--ghost">{text.support}</Link>
            <Link to="/join" className="s-btn s-btn--primary">{text.join}</Link>
          </div>
        </nav>

        <div className="s-header-tools">
          <button
            type="button"
            className="s-lang"
            onClick={() => setLang(lang === 'ka' ? 'en' : 'ka')}
            aria-label={lang === 'ka' ? 'Switch to English' : 'ქართულზე გადართვა'}
          >
            {lang === 'ka' ? 'ENG' : 'ქარ'}
          </button>
          <button
            type="button"
            className="s-burger"
            aria-label={menuOpen ? text.close : text.menu}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? '✕' : '☰'}
          </button>
        </div>
      </div>
    </header>
  )
}
