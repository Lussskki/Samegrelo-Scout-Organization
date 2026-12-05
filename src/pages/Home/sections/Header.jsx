export default function Header({ langContent, lang, setLang, theme, setTheme, menuOpen, setMenuOpen, aboutOpen, setAboutOpen, servicesOpen, setServicesOpen, contactOpen, setContactOpen, closeAllDropdowns, closeMobileMenu, canUseHoverMenu, toggleDropdown }) {
  return (
    <header className="header">
      <div className="header-inner">
      <div className="logo-group">
        <a href="#hero" onClick={closeMobileMenu}>
          <img src="/assets/icon-64.png" alt="Logo" className="logo-img" width="40" height="40" />
          <img src="assets/mountain-logo.ico" className="logo-sec-img" alt="Mountain Logo" width="45" height="45" />
        </a>
      </div>

      <button
        type="button"
        className="hamburger"
        aria-label="Toggle navigation"
        onClick={() => {
          if (menuOpen) {
            closeAllDropdowns()
          }
          setMenuOpen((current) => !current)
        }}
      >
        {menuOpen ? '✕' : '☰'}
      </button>

      <nav className={`nav ${menuOpen ? 'open' : ''}`}>
        <a href="#hero" onClick={closeMobileMenu}>
          {langContent.home}
        </a>

        <div
          className={`nav-dropdown ${aboutOpen ? 'open' : ''}`}
          onMouseEnter={() => {
            if (canUseHoverMenu()) {
              closeAllDropdowns()
              setAboutOpen(true)
            }
          }}
          onMouseLeave={() => {
            if (canUseHoverMenu()) {
              setAboutOpen(false)
            }
          }}
        >
          <button type="button" className="nav-link" aria-expanded={aboutOpen} onClick={() => toggleDropdown('about')}>
            {langContent.join}
            <span className={`dropdown-arrow ${aboutOpen ? 'rotate' : ''}`}>▾</span>
          </button>
          {aboutOpen && (
            <div className="dropdown-panel">
              <a href="#who" onClick={closeMobileMenu}>{langContent.whoTitle}</a>
              <a href="#history" onClick={closeMobileMenu}>{langContent.histTitle}</a>
              <a href="#mission" onClick={closeMobileMenu}>{langContent.missTitle}</a>
              <a href="#become" onClick={closeMobileMenu}>{langContent.howTitle}</a>
              <a href="#books" onClick={closeMobileMenu}>{langContent.bookTitle}</a>
            </div>
          )}
        </div>

        <div
          className={`nav-dropdown ${servicesOpen ? 'open' : ''}`}
          onMouseEnter={() => {
            if (canUseHoverMenu()) {
              closeAllDropdowns()
              setServicesOpen(true)
            }
          }}
          onMouseLeave={() => {
            if (canUseHoverMenu()) {
              setServicesOpen(false)
            }
          }}
        >
          <button type="button" className="nav-link" aria-expanded={servicesOpen} onClick={() => toggleDropdown('services')}>
            {langContent.services}
            <span className={`dropdown-arrow ${servicesOpen ? 'rotate' : ''}`}>▾</span>
          </button>
          {servicesOpen && (
            <div className="dropdown-panel">
              <a href="#service-school" onClick={closeMobileMenu}>{langContent.service1}</a>
              <a href="#service-camps" onClick={closeMobileMenu}>{langContent.service2}</a>
              <a href="#service-schools" onClick={closeMobileMenu}>{langContent.service3}</a>
              <a href="#service-eco" onClick={closeMobileMenu}>{langContent.service4}</a>
              <a href="#service-venue" onClick={closeMobileMenu}>{langContent.service5}</a>
              <a href="#service-event" onClick={closeMobileMenu}>{langContent.service6}</a>
              <a href="#service-international" onClick={closeMobileMenu}>{langContent.service7}</a>
            </div>
          )}
        </div>

        <a href="#target" onClick={closeMobileMenu}>{langContent.youthTitle}</a>
        <a href="#education" onClick={closeMobileMenu}>{langContent.eduTitle}</a>
        <a href="#gallery" onClick={closeMobileMenu}>{langContent.sponsors}</a>
        <a href="#donation" onClick={closeMobileMenu}>{langContent.donation}</a>

        <div
          className={`nav-dropdown ${contactOpen ? 'open' : ''}`}
          onMouseEnter={() => {
            if (canUseHoverMenu()) {
              closeAllDropdowns()
              setContactOpen(true)
            }
          }}
          onMouseLeave={() => {
            if (canUseHoverMenu()) {
              setContactOpen(false)
            }
          }}
        >
          <button type="button" className="nav-link" aria-expanded={contactOpen} onClick={() => toggleDropdown('contact')}>
            {langContent.contact}
            <span className={`dropdown-arrow ${contactOpen ? 'rotate' : ''}`}>▾</span>
          </button>
          {contactOpen && (
            <div className="dropdown-panel">
              <a href="#contact" onClick={closeMobileMenu}>{langContent.socialMedia}</a>
              <a href="#location" onClick={closeMobileMenu}>{langContent.location}</a>
              <a href="#register" onClick={closeMobileMenu}>{langContent.register}</a>
              <a href="#donation" onClick={closeMobileMenu}>{langContent.donation}</a>
              <a href="#developer" onClick={closeMobileMenu}>{langContent.developer}</a>
              <a href="#partner" onClick={closeMobileMenu}>{langContent.partner}</a>
            </div>
          )}
        </div>

        <div className="menu-controls">
          <button className="control-btn" onClick={() => setLang(lang === 'ქარ' ? 'ENG' : 'ქარ')}>
            {lang}
          </button>
          <button className="control-btn" onClick={() => setTheme(theme === 'day' ? 'night' : 'day')}>
            {theme === 'day' ? '☀' : '☽'}
          </button>
        </div>
      </nav>
      </div>
    </header>
  )
}
