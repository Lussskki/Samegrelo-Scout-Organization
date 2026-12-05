import interCampLogo from '/assets/Intercamp.png'
import campOfToday from '/assets/photos/dgis-banaki2.jfif'
import guide from '/assets/photos/megzuri-logo.jfif'
import currentLogo from '/assets/CURRENT.png'

import { renderHtml, scrollCarousel } from '../homeUtils'

export default function YouthProjects({ langContent, setSelectedImgIndex }) {
  return (
    <section id="target" className="youth-projects-section">
      <h2 className="section-title">{langContent.youthTitle}</h2>

      <div className="carousel-container">
        <button className="carousel-btn left" onClick={() => scrollCarousel('left', 'youth-carousel')}>&#10094;</button>

        <div className="youth-projects-grid" id="youth-carousel">
          {Array.from({ length: 4 }).map((_, index) => {
            const cardData = langContent[`youthCard${index + 1}D`]
            return (
              <div className="youth-card" key={index}>
                <div className="icon-wrapper logo-crop">
                  <img
                    src={index === 0 ? interCampLogo : index === 1 ? campOfToday : index === 2 ? guide : currentLogo}
                    alt={`Project ${index + 1}`}
                    className="mova-icon"
                    width="120"
                    height="120"
                    loading="lazy"
                  />
                </div>
                <h3>{langContent[`youthCard${index + 1}T`]}</h3>
                <div
                  className="card-text-content"
                  dangerouslySetInnerHTML={renderHtml(typeof cardData === 'string' ? cardData : '')}
                  onClick={(event) => {
                    if (event.target.classList.contains('open-megzuri-photo')) {
                      event.preventDefault()
                      setSelectedImgIndex(20)
                    }
                    if (event.target.classList.contains('open-dgis-banaki-photo')) {
                      event.preventDefault()
                      setSelectedImgIndex(21)
                    }
                  }}
                />
              </div>
            )
          })}
        </div>

        <button className="carousel-btn right" onClick={() => scrollCarousel('right', 'youth-carousel')}>&#10095;</button>
      </div>
    </section>
  )
}
