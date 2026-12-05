export default function Footer({ langContent, contactContent }) {
  return (
    <footer className="footer">
      <div className="footer-col" id="contact">
        <h4>{langContent.socialMedia}</h4>
        <div className="social-icons">
          <a href="https://www.facebook.com/profile.php?id=100064482258846" target="_blank" rel="noopener noreferrer">
            <img src="assets/facebook.png" alt="Facebook" className="logo-third-img-camp" width="50" height="50" loading="lazy" />
          </a>
          <a href="https://www.instagram.com/scoutsofsamegrelo/" target="_blank" rel="noopener noreferrer">
            <img src="assets/instagram.png" alt="Instagram" className="logo-third-img-camp" width="50" height="50" loading="lazy" />
          </a>
          <a href="https://www.tiktok.com/@scoutsofsamegrelo" target="_blank" rel="noopener noreferrer">
            <img src="assets/tik-tok.png" alt="Tiktok" className="logo-third-img-camp" width="50" height="50" loading="lazy" />
          </a>
        </div>
        <div className="contact-details">
          <p><a href={`tel:${contactContent.phone.replace(/\s/g, '')}`}><img src="assets/phone.png" alt="Phone" className="contact-icon-small" width="20" height="20" loading="lazy" /> {contactContent.phone}</a></p>
          <p><a href={`mailto:${contactContent.email}`}><img src="assets/mail.png" alt="Email" className="contact-icon-small" width="20" height="20" loading="lazy" /> {contactContent.email}</a></p>
          <p><a href={`https://${contactContent.website.replace(/^https?:\/\//, '')}`} target="_blank" rel="noreferrer"><img src="assets/web.png" alt="Web" className="contact-icon-small" width="20" height="20" loading="lazy" /> {contactContent.website}</a></p>
        </div>
      </div>

      <div className="footer-col" id="location">
        <h4>{langContent.location}</h4>
        <div className="map-container">
          <iframe
            title="Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2960.140492091809!2d41.8297427!3d42.4977788!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x405c2506c0f5b005%3A0xe6ae831db81149c0!2z4YOV4YOU4YOi4YOU4YO_4YOY4YOc4YOQ4YO_4YWYIC8gVmV0ZXJpbmFyaWFu!5e0!3m2!1sen!2sge!4v1705312345678"
            width="100%"
            height="300"
            className="map-iframe"
            allowFullScreen=""
            loading="lazy"
          />
        </div>
      </div>

      <div className="footer-col" id="partner">
        <h4>{langContent.partner}</h4>
        <div className="partner-logos">
          <img src="assets/deja-vu.jpg" alt="DEJA VU" className="dejavu" width="150" height="100" loading="lazy" />
        </div>
      </div>
    </footer>
  )
}
