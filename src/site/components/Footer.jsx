import { Link } from 'react-router-dom'

import { SOCIAL_LINKS } from '../structure'
import { useSite } from '../SiteContext'

export default function Footer() {
  const { content, t, text } = useSite()
  const contact = content.contact

  return (
    <footer className="s-footer">
      <div className="s-footer-grid s-wrap">
        <div>
          <div className="s-logo s-logo--footer">
            <img src="/assets/icon-64.png" alt="" width="40" height="40" loading="lazy" />
            <span>{text.siteName}</span>
          </div>
          <p className="s-footer-tagline">{t('aboutSubtitle')}</p>
          <div className="s-social">
            {SOCIAL_LINKS.map((social) => (
              <a key={social.name} href={social.href} target="_blank" rel="noopener noreferrer" aria-label={social.name}>
                <img src={social.icon} alt="" width="22" height="22" loading="lazy" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4>{text.contact}</h4>
          <ul className="s-footer-list">
            <li><a href={`tel:${contact.phone.replace(/\s/g, '')}`}>{contact.phone}</a></li>
            <li><a href={`mailto:${contact.email}`}>{contact.email}</a></li>
            <li><Link to="/contact#location">{t('location')}</Link></li>
          </ul>
        </div>

        <div>
          <h4>{text.siteName}</h4>
          <ul className="s-footer-list">
            <li><Link to="/about">{text.about}</Link></li>
            <li><Link to="/programs">{text.programs}</Link></li>
            <li><Link to="/projects">{text.projects}</Link></li>
            <li><Link to="/services">{text.services}</Link></li>
            <li><Link to="/gallery">{text.gallery}</Link></li>
            <li><Link to="/library">{text.library}</Link></li>
            <li><Link to="/join">{text.join}</Link></li>
            <li><Link to="/support">{text.support}</Link></li>
          </ul>
        </div>

        <div>
          <h4>{t('partner')}</h4>
          <img src="/assets/optimized/deja-vu-320.webp" alt="DEJA VU" className="s-partner-logo" width="120" height="120" loading="lazy" />
        </div>
      </div>

      <div className="s-footer-bottom s-wrap">
        <span>© {new Date().getFullYear()} {text.siteName}</span>
        <span>
          {text.madeBy}{' '}
          <a href="https://github.com/Lussskki" target="_blank" rel="noopener noreferrer">{t('developerName')}</a>
        </span>
      </div>
    </footer>
  )
}
