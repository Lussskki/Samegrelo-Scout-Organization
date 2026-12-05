import Picture from './Picture'

export default function PageHero({ title, intro, image }) {
  return (
    <section className="s-page-hero">
      {image && <Picture src={image} alt="" large sizes="100vw" className="s-page-hero-img" eager />}
      <div className="s-page-hero-inner s-wrap">
        <h1>{title}</h1>
        {intro && <p>{intro}</p>}
      </div>
    </section>
  )
}
