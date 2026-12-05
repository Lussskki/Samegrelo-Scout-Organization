import aboutUsLogo from '/assets/ABOUTUS.png'

import { renderHtml, scrollCarousel } from '../homeUtils'

export default function About({ langContent }) {
  return (
    <section id="about" className="about-section">
      <h2 className="section-title">{langContent.aboutTitle}</h2>
      <p className="section-subtitle">{langContent.aboutSubtitle}</p>

      <div className="carousel-container">
        <button className="carousel-btn left" onClick={() => scrollCarousel('left', 'about-carousel')}>&#10094;</button>

        <div className="about-content" id="about-carousel">
          {[
            { id: 'who', titleKey: 'whoTitle', textKey: 'whoText' },
            { id: 'history', titleKey: 'histTitle', textKey: 'histText' },
            { id: 'mission', titleKey: 'missTitle', textKey: 'missText' },
            { id: 'become', titleKey: 'howTitle', textKey: 'howText' },
          ].map((block) => (
            <section id={block.id} className="about-block" key={block.id}>
              <div className="icon-wrapper logo-crop">
                <img src={aboutUsLogo} alt="About us" className="service-icon" width="120" height="120" loading="lazy" />
              </div>
              <h3>{langContent[block.titleKey]}</h3>
              <div className="card-text-content" dangerouslySetInnerHTML={renderHtml(langContent[block.textKey])} />
            </section>
          ))}
        </div>

        <button className="carousel-btn right" onClick={() => scrollCarousel('right', 'about-carousel')}>&#10095;</button>
      </div>
    </section>
  )
}
