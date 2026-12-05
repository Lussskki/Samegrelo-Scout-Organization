export default function PhotoDivider({ src }) {
  return (
    <section className="section-photo">
      <img src={src} alt="Scouts activity" loading="lazy" width="1200" height="600" />
    </section>
  )
}
