export default function Register({ langContent }) {
  return (
    <section id="register" className="register-section">
      <h2 className="section-title">{langContent.register}</h2>
      <p className="section-subtitle">{langContent.registerSubtitle}</p>
      <div className="register-content">
        <a href="https://forms.gle/FC92hJMe5K2QnSpr5" target="_blank" rel="noopener noreferrer" className="register-btn">
          {langContent.register}
        </a>
      </div>
    </section>
  )
}
