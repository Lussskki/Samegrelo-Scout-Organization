import PageHero from '../../site/components/PageHero'
import { MAP_EMBED_URL, SOCIAL_LINKS } from '../../site/structure'
import { useSite } from '../../site/SiteContext'

export default function ContactPage() {
  const { content, t, text } = useSite()
  const contact = content.contact

  return (
    <>
      <PageHero title={text.contact} />

      <section className="s-section s-wrap s-grid s-grid--2">
        <div className="s-panel">
          <dl className="s-contact-list">
            <dt>{text.phone}</dt>
            <dd><a href={`tel:${contact.phone.replace(/\s/g, '')}`}>{contact.phone}</a></dd>
            <dt>{text.email}</dt>
            <dd><a href={`mailto:${contact.email}`}>{contact.email}</a></dd>
            <dt>{text.website}</dt>
            <dd>
              <a href={`https://${contact.website.replace(/^https?:\/\//, '')}`} target="_blank" rel="noreferrer">{contact.website}</a>
            </dd>
          </dl>
          <h2 className="s-h3">{t('socialMedia')}</h2>
          <div className="s-social s-social--large">
            {SOCIAL_LINKS.map((social) => (
              <a key={social.name} href={social.href} target="_blank" rel="noopener noreferrer">
                <img src={social.icon} alt="" width="22" height="22" loading="lazy" />
                {social.name}
              </a>
            ))}
          </div>
        </div>

        <div className="s-panel s-panel--flush" id="location">
          <iframe title={t('location')} src={MAP_EMBED_URL} className="s-map" loading="lazy" allowFullScreen />
        </div>
      </section>
    </>
  )
}
