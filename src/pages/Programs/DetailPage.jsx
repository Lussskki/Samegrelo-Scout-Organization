import { Link, useNavigate, useParams } from 'react-router-dom'

import Card from '../../site/components/Card'
import Picture from '../../site/components/Picture'
import { renderHtml, withoutContactLink } from '../../site/helpers'
import { categories, PHOTO_LINKS, REGISTER_FORM_URL } from '../../site/structure'
import { useSite } from '../../site/SiteContext'
import NotFoundPage from '../NotFoundPage'

export default function DetailPage({ category }) {
  const { slug } = useParams()
  const navigate = useNavigate()
  const { content, t, text } = useSite()
  const section = categories[category]
  const item = section.items.find((entry) => entry.slug === slug)

  if (!item) {
    return <NotFoundPage />
  }

  const phone = content.contact?.phone ?? ''
  const others = section.items.filter((entry) => entry.slug !== slug).slice(0, 3)

  const handleTextClick = (event) => {
    const photoClass = Object.keys(PHOTO_LINKS).find((name) => event.target.classList?.contains(name))
    if (photoClass) {
      event.preventDefault()
      navigate(`/gallery?photo=${PHOTO_LINKS[photoClass]}`)
    }
  }

  return (
    <>
      <div className="s-wrap s-breadcrumb">
        <Link to="/">{text.home}</Link>
        <span aria-hidden="true">/</span>
        <Link to={`/${category}`}>{text[section.titleKey]}</Link>
      </div>

      <article className="s-wrap s-detail">
        <div className={`s-detail-media ${item.logo ? 's-detail-media--logo' : ''}`}>
          <Picture src={item.image} alt={t(item.t)} large={!item.logo} sizes="(max-width: 900px) 100vw, 45vw" eager />
        </div>
        <div className="s-detail-body">
          {item.status && <span className="s-badge s-badge--inline">{text[item.status]}</span>}
          <h1>{t(item.t)}</h1>
          {item.d.map((key) => (
            <div key={key} className="s-rich" onClick={handleTextClick} dangerouslySetInnerHTML={renderHtml(withoutContactLink(t(key)))} />
          ))}
          <div className="s-detail-actions">
            {category === 'programs' && (
              <a href={REGISTER_FORM_URL} target="_blank" rel="noopener noreferrer" className="s-btn s-btn--primary">{text.openForm}</a>
            )}
            <a href={`tel:${phone.replace(/\s/g, '')}`} className={`s-btn ${category === 'programs' ? 's-btn--ghost' : 's-btn--primary'}`}>
              {text.call} {phone}
            </a>
            {category !== 'programs' && <Link to="/contact" className="s-btn s-btn--ghost">{text.contact}</Link>}
          </div>
        </div>
      </article>

      <section className="s-section s-section--tint">
        <div className="s-wrap">
          <h2 className="s-h2">{text.other}</h2>
          <div className="s-grid s-grid--3">
            {others.map((entry) => (
              <Card
                key={entry.slug}
                to={`/${category}/${entry.slug}`}
                image={entry.image}
                logo={entry.logo}
                title={t(entry.t)}
                cta={text.learnMore}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
