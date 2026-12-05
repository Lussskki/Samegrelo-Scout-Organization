import servicesLogo from '/assets/SERVICES.png'

import { renderHtml, scrollCarousel } from '../homeUtils'

export default function Services({ langContent }) {
  return (
    <section id="services" className="services-section">
      <h2 className="section-title">{langContent.services}</h2>

      <div className="carousel-container">
        <button className="carousel-btn left" onClick={() => scrollCarousel('left', 'services-carousel')}>&#10094;</button>

        <div className="services-grid" id="services-carousel">
          {[
            { id: 'service-school', key: 'service1' },
            { id: 'service-camps', key: 'service2' },
            { id: 'service-schools', key: 'service3' },
            { id: 'service-eco', key: 'service4' },
            { id: 'service-venue', key: 'service5' },
            { id: 'service-event', key: 'service6' },
            { id: 'service-international', key: 'service7' },
            { id: 'service-extra', key: 'service8' },
          ].map((service, index) => (
            <div id={service.id} className="service-card" key={index}>
              <div className="icon-wrapper logo-crop">
                <img src={servicesLogo} alt="Service" className="service-icon" width="120" height="120" loading="lazy" />
              </div>
              <h3>{langContent[service.key]}</h3>
              <div className="card-text-content" dangerouslySetInnerHTML={renderHtml(langContent[`${service.key}D`])} />
            </div>
          ))}
        </div>

        <button className="carousel-btn right" onClick={() => scrollCarousel('right', 'services-carousel')}>&#10095;</button>
      </div>
    </section>
  )
}
