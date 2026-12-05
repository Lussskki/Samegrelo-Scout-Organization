import { Link } from 'react-router-dom'

import Picture from './Picture'

export default function Card({ to, image, logo = false, title, text, badge, cta }) {
  return (
    <Link to={to} className="s-card">
      <div className={`s-card-media ${logo ? 's-card-media--logo' : ''}`}>
        <Picture src={image} alt="" />
        {badge && <span className="s-badge">{badge}</span>}
      </div>
      <div className="s-card-body">
        <h3>{title}</h3>
        {text && <p>{text}</p>}
        {cta && <span className="s-card-cta">{cta} →</span>}
      </div>
    </Link>
  )
}
