export default function Lightbox({ photo, setSelectedImgIndex, prevPhoto, nextPhoto, handleLightboxTouchStart, handleLightboxTouchEnd }) {
  return (
    <div className="lightbox" onClick={() => setSelectedImgIndex(null)}>
      <button
        type="button"
        className="close-btn"
        aria-label="Close gallery"
        onClick={(event) => {
          event.stopPropagation()
          setSelectedImgIndex(null)
        }}
      >
        &times;
      </button>
      <button type="button" className="nav-btn prev" aria-label="Previous photo" onClick={prevPhoto}>&#10094;</button>
      <div
        className="lightbox-content"
        onClick={(event) => event.stopPropagation()}
        onTouchStart={handleLightboxTouchStart}
        onTouchEnd={handleLightboxTouchEnd}
      >
        <img src={photo.src} alt="Selected" />
        <p className="caption">{photo.alt}</p>
      </div>
      <button type="button" className="nav-btn next" aria-label="Next photo" onClick={nextPhoto}>&#10095;</button>
    </div>
  )
}
