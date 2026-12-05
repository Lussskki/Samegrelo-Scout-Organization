export default function Developer({ langContent }) {
  return (
    <section id="developer" className="developer-section">
      <div className="developer-card">
        <div className="developer-header">
          <img src="/assets/photos/developer.jpg" alt="Developer" className="developer-photo" loading="lazy" width="150" height="150" />
          <div className="developer-text">
            <h2 className="section-title">{langContent.developerTitle}</h2>
            <h3>{langContent.developerName}</h3>
            <p>{langContent.developerText}</p>
          </div>
        </div>
        <div className="developer-contact">
          <div className="phone-number">
            <span aria-hidden="true">Tel.</span>
            <span>+995 557 463 444</span>
          </div>
          <div className="social-links">
            <span>{langContent.developerContact}</span>
            <div className="icons">
              <a href="https://www.linkedin.com/in/lukaguledani/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
              <a href="https://x.com/UnknownPass7" target="_blank" rel="noopener noreferrer">X</a>
              <a href="https://github.com/Lussskki" target="_blank" rel="noopener noreferrer">GitHub</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
