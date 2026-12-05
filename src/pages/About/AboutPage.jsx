import { Link } from 'react-router-dom'

import PageHero from '../../site/components/PageHero'
import { renderHtml } from '../../site/helpers'
import { aboutBlocks } from '../../site/structure'
import { useSite } from '../../site/SiteContext'

export default function AboutPage() {
  const { t, text } = useSite()

  return (
    <>
      <PageHero title={text.about} intro={t('aboutSubtitle')} image="/assets/photos/chveni-fotoebi/13.jpeg" />

      <div className="s-wrap s-with-toc">
        <nav className="s-toc" aria-label={text.about}>
          {aboutBlocks.map((block) => (
            <a key={block.id} href={`#${block.id}`}>{t(block.titleKey)}</a>
          ))}
          <a href="#partners">{t('partner')}</a>
        </nav>

        <div className="s-article">
          {aboutBlocks.map((block) => (
            <section key={block.id} id={block.id} className="s-article-block">
              <h2>{t(block.titleKey)}</h2>
              <div className="s-rich" dangerouslySetInnerHTML={renderHtml(t(block.textKey))} />
            </section>
          ))}

          <section id="partners" className="s-article-block">
            <h2>{t('partner')}</h2>
            <img src="/assets/optimized/deja-vu-320.webp" alt="DEJA VU" className="s-partner-logo" width="140" height="140" loading="lazy" />
          </section>

          <div className="s-cta-band s-cta-band--small">
            <h2>{t('registerSubtitle')}</h2>
            <Link to="/join" className="s-btn s-btn--primary">{text.join}</Link>
          </div>
        </div>
      </div>
    </>
  )
}
