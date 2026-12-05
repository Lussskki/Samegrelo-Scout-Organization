import movaLogo from '/assets/MOVA.jpg'
import avatarLogo from '/assets/AVATAR2020.jpg'
import redCrossLogo from '/assets/REDCROSS.png'
import scoutLearnLogo from '/assets/SCOUTLEARN.png'
import energyLogo from '/assets/photos/nexus.jfif'
import nexusLogo from '/assets/NEXUS.png'
import koreaLogo from '/assets/KOREA.png'
import charityLogo from '/assets/CHARITY.png'

import { renderHtml, scrollCarousel } from '../homeUtils'

export default function EducationProjects({ langContent }) {
  return (
    <section id="education" className="edu-projects-section">
      <h2 className="section-title">{langContent.eduTitle}</h2>

      <div className="carousel-container">
        <button className="carousel-btn left" onClick={() => scrollCarousel('left', 'edu-carousel')}>&#10094;</button>

        <div className="edu-projects-grid" id="edu-carousel">
          {[
            { logo: redCrossLogo, t: 'eduCard1T', d: 'eduCard1D' },
            { logo: avatarLogo, t: 'eduCard2T', d: 'eduCard2D' },
            { logo: movaLogo, t: 'eduCard3T', d: 'eduCard3D' },
            { logo: scoutLearnLogo, t: 'eduCard4T', d: 'eduCard4D' },
            { logo: energyLogo, t: 'eduCard5T', d: 'eduCard5D' },
            { logo: nexusLogo, t: 'eduCard6T', d: 'eduCard6D' },
            { logo: koreaLogo, t: 'eduCard7T', d: 'eduCard7D' },
            { logo: charityLogo, t: 'eduCard8T', d: 'eduCard8D' },
          ].map((card, index) => (
            <div className="edu-card" key={index}>
              <div className="icon-wrapper logo-crop">
                <img src={card.logo} alt={langContent[card.t]} className="mova-icon" width="120" height="120" loading="lazy" />
              </div>
              <h3>{langContent[card.t]}</h3>
              <div className="card-text-content" dangerouslySetInnerHTML={renderHtml(langContent[card.d])} />
            </div>
          ))}
        </div>

        <button className="carousel-btn right" onClick={() => scrollCarousel('right', 'edu-carousel')}>&#10095;</button>
      </div>
    </section>
  )
}
