import { Link } from 'react-router-dom'

import PageHero from '../../site/components/PageHero'
import { renderHtml, withoutContactLink } from '../../site/helpers'
import { REGISTER_FORM_URL, SUMMER_CAMP_FORM_URL } from '../../site/structure'
import { useSite } from '../../site/SiteContext'

export default function JoinPage() {
  const { content, t, text } = useSite()
  const campTitle = t('heroTitle') || content.hero.title

  return (
    <>
      <PageHero title={text.join} intro={t('registerSubtitle')} image="/assets/photos/chveni-fotoebi/2.jpeg" />

      <section className="s-section s-wrap">
        <ol className="s-steps">
          <li><span>1</span>{text.joinStep1}</li>
          <li><span>2</span>{text.joinStep2}</li>
          <li><span>3</span>{text.joinStep3}</li>
        </ol>
        <div className="s-center">
          <a href={REGISTER_FORM_URL} target="_blank" rel="noopener noreferrer" className="s-btn s-btn--primary s-btn--lg">
            {text.openForm}
          </a>
        </div>
      </section>

      <section className="s-section s-section--tint">
        <div className="s-wrap s-grid s-grid--2">
          <div className="s-panel">
            <h2>{t('service1')}</h2>
            <div className="s-rich" dangerouslySetInnerHTML={renderHtml(withoutContactLink(t('service1D')))} />
            <Link to="/programs/scout-school" className="s-link">{text.learnMore} →</Link>
          </div>
          <div className="s-panel">
            <h2>{campTitle}</h2>
            <p>{t('heroText') || content.hero.text}</p>
            <a href={SUMMER_CAMP_FORM_URL} target="_blank" rel="noopener noreferrer" className="s-btn s-btn--primary">
              {text.campForm}
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
