const SUMMER_CAMP_FORM_URL = 'https://forms.gle/eXG26qUKjm3jxCbC7'

export default function Hero({ heroContent }) {
  return (
    <section id="hero" className="hero">
      <div className="hero-content">
        <h1>{heroContent.title}</h1>
        <p>{heroContent.text}</p>
        <a href={SUMMER_CAMP_FORM_URL} target="_blank" rel="noopener noreferrer" className="hero-btn">
          {heroContent.button}
        </a>
      </div>
    </section>
  )
}
