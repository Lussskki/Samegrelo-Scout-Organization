import { Link } from 'react-router-dom'

import Card from '../../site/components/Card'
import Picture from '../../site/components/Picture'
import { visibleGallery } from '../../site/helpers'
import { audienceLinks, categories, HERO_IMAGE, REGISTER_FORM_URL, SUMMER_CAMP_FORM_URL } from '../../site/structure'
import { useSite } from '../../site/SiteContext'

export default function HomePage() {
  const { content, t, text } = useSite()
  const hero = {
    title: t('heroTitle') || content.hero.title,
    text: t('heroText') || content.hero.text,
  }
  const currentProjects = categories.projects.items.filter((item) => item.status === 'current')
  const homeProjects = currentProjects.length ? currentProjects : categories.projects.items.slice(0, 3)
  const photos = visibleGallery(content.gallery).slice(0, 6)

  return (
    <>
      <section className="s-hero">
        <Picture src={HERO_IMAGE} alt="" large sizes="100vw" className="s-hero-img" eager />
        <div className="s-hero-inner s-wrap">
          <p className="s-eyebrow">{text.tagline}</p>
          <h1>{hero.title}</h1>
          <p className="s-hero-text">{hero.text}</p>
          <div className="s-hero-actions">
            <a href={SUMMER_CAMP_FORM_URL} target="_blank" rel="noopener noreferrer" className="s-btn s-btn--primary s-btn--lg">
              {text.campForm}
            </a>
            <a href={REGISTER_FORM_URL} target="_blank" rel="noopener noreferrer" className="s-btn s-btn--light s-btn--lg">
              {text.schoolForm}
            </a>
          </div>
        </div>
      </section>

      <section className="s-section s-wrap">
        <div className="s-section-head">
          <h2>{text.iAm}</h2>
          <p>{text.iAmIntro}</p>
        </div>
        <div className="s-audience">
          {audienceLinks.map((item) => (
            <Link key={item.key} to={item.to} className="s-audience-tile">
              <Picture src={item.image} alt="" sizes="(max-width: 700px) 50vw, 25vw" />
              <span>{text[item.key]}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="s-section s-section--tint">
        <div className="s-wrap">
          <div className="s-section-head s-section-head--row">
            <div>
              <h2>{text.programs}</h2>
              <p>{text.programsIntro}</p>
            </div>
            <Link to="/programs" className="s-link">{text.seeAll} →</Link>
          </div>
          <div className="s-grid s-grid--4">
            {categories.programs.items.map((item) => (
              <Card key={item.slug} to={`/programs/${item.slug}`} image={item.image} title={t(item.t)} cta={text.learnMore} />
            ))}
          </div>
        </div>
      </section>

      <section className="s-section s-wrap">
        <div className="s-section-head s-section-head--row">
          <div>
            <h2>{currentProjects.length ? t('youthTitle') : text.projects}</h2>
            <p>{text.projectsIntro}</p>
          </div>
          <Link to="/projects" className="s-link">{text.seeAll} →</Link>
        </div>
        <div className={`s-grid ${homeProjects.length === 2 ? 's-grid--2' : 's-grid--3'}`}>
          {homeProjects.map((item) => (
            <Card
              key={item.slug}
              to={`/projects/${item.slug}`}
              image={item.image}
              logo={item.logo}
              title={t(item.t)}
              badge={text[item.status]}
              cta={text.learnMore}
            />
          ))}
        </div>
      </section>

      <section className="s-section s-section--tint">
        <div className="s-wrap">
          <div className="s-section-head s-section-head--row">
            <h2>{text.gallery}</h2>
            <Link to="/gallery" className="s-link">{text.seeAllPhotos} →</Link>
          </div>
          <div className="s-photo-strip">
            {photos.map((photo, index) => (
              <Link key={photo.id} to={`/gallery?photo=${index}`} className="s-photo-strip-item">
                <Picture src={photo.src} alt={photo.alt} sizes="(max-width: 700px) 50vw, 16vw" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="s-section s-wrap">
        <div className="s-cta-band">
          <div>
            <h2>{t('registerSubtitle')}</h2>
          </div>
          <div className="s-cta-actions">
            <Link to="/join" className="s-btn s-btn--primary s-btn--lg">{text.join}</Link>
            <Link to="/support" className="s-btn s-btn--light s-btn--lg">{text.support}</Link>
          </div>
        </div>
      </section>
    </>
  )
}
