export default function Gallery({ langContent, visibleGalleryPhotos, setSelectedImgIndex }) {
  return (
    <section id="gallery" className="gallery-section">
      <h2 className="section-title">{langContent.sponsors}</h2>
      <div className="masonry-wrapper">
        <div className="masonry-grid">
          {visibleGalleryPhotos.map((photo, index) => (
            <div key={photo.id} className="masonry-item" onClick={() => setSelectedImgIndex(index)}>
              <img src={photo.src} alt={photo.alt} loading="lazy" width="400" height="300" />
              <div className="masonry-overlay">
                <span>{photo.alt}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
