import { useEffect, useRef, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'

import { useSite } from '../SiteContext'

export default function Header() {
  const { content, lang, setLang, text } = useSite()
  const phone = content.contact?.phone ?? ''
  const [menuOpen, setMenuOpen] = useState(false)
  const burgerRef = useRef(null)

  const closeOnLinkClick = (event) => {
    if (event.target.closest('a')) {
      setMenuOpen(false)
    }
  }

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  useEffect(() => {
    if (!menuOpen) {
      return undefined
    }

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        burgerRef.current?.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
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

          <NavLink to="/gallery" className={navClass}>{text.gallery}</NavLink>
          <NavLink to="/library" className={({ isActive }) => `${navClass({ isActive })} s-nav-mobile-only`}>{text.library}</NavLink>
          <NavLink to="/contact" className={navClass}>{text.contact}</NavLink>

          <div className="s-nav-actions">
            <Link to="/support" className="s-btn s-btn--ghost">{text.support}</Link>
            <Link to="/join" className="s-btn s-btn--primary">{text.join}</Link>
          </div>
        </nav>

        <div className="s-header-tools">
          {phone && (
            <a href={`tel:${phone.replace(/\s/g, '')}`} className="s-call" aria-label={`${text.call} ${phone}`}>
              <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
                <path fill="currentColor" d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1z" />
              </svg>
            </a>
          )}
          <button
            type="button"
            className="s-lang"
            onClick={() => setLang(lang === 'ka' ? 'en' : 'ka')}
            aria-label={lang === 'ka' ? 'Switch to English' : 'ქართულზე გადართვა'}
          >
            {lang === 'ka' ? 'ENG' : 'ქართ'}
          </button>
          <button
            type="button"
            ref={burgerRef}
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
