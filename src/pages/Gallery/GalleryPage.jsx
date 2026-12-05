import { useSearchParams } from 'react-router-dom'

import Lightbox from '../../site/components/Lightbox'
import PageHero from '../../site/components/PageHero'
import Picture from '../../site/components/Picture'
import { visibleGallery } from '../../site/helpers'
import { useSite } from '../../site/SiteContext'

export default function GalleryPage() {
  const { content, text } = useSite()
  const [searchParams, setSearchParams] = useSearchParams()
  const photos = visibleGallery(content.gallery)
  const requested = Number.parseInt(searchParams.get('photo') ?? '', 10)
  const openIndex = Number.isInteger(requested) && requested >= 0 && requested < photos.length ? requested : null

  const openPhoto = (index) => setSearchParams({ photo: String(index) }, { replace: openIndex !== null })
  const closePhoto = () => setSearchParams({}, { replace: true })

  return (
    <>
      <PageHero title={text.gallery} />

      <section className="s-section s-wrap">
        <div className="s-masonry">
          {photos.map((photo, index) => (
            <button key={photo.id} type="button" className="s-masonry-item" onClick={() => openPhoto(index)}>
              <Picture src={photo.src} alt={photo.alt} sizes="(max-width: 700px) 50vw, 25vw" />
              <span className="s-masonry-caption">{photo.alt}</span>
            </button>
          ))}
        </div>
      </section>

      {openIndex !== null && (
        <Lightbox photos={photos} index={openIndex} onChange={openPhoto} onClose={closePhoto} />
      )}
    </>
  )
}
