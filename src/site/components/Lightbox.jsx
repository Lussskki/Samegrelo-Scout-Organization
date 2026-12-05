import { useEffect, useRef } from 'react'

import { imageSources } from '../helpers'
import { useSite } from '../SiteContext'

export default function Lightbox({ photos, index, onChange, onClose }) {
  const { text } = useSite()
  const touchStart = useRef({ x: 0, y: 0 })
  const count = photos.length
  const photo = photos[index]

  useEffect(() => {
    const handleKey = (event) => {
      if (event.key === 'Escape') onClose()
      if (event.key === 'ArrowRight') onChange((index + 1) % count)
      if (event.key === 'ArrowLeft') onChange((index - 1 + count) % count)
    }

    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [count, index, onChange, onClose])

  if (!photo) {
    return null
  }

  const next = (event) => {
    event?.stopPropagation()
    onChange((index + 1) % count)
  }

  const prev = (event) => {
    event?.stopPropagation()
    onChange((index - 1 + count) % count)
  }

  const handleTouchEnd = (event) => {
    const touch = event.changedTouches[0]
    const deltaX = touch.clientX - touchStart.current.x
    const deltaY = touch.clientY - touchStart.current.y

    if (Math.abs(deltaX) < 50 || Math.abs(deltaX) < Math.abs(deltaY)) {
      return
    }

    if (deltaX < 0) next()
    else prev()
  }

  const sources = imageSources(photo.src)

  return (
    <div className="s-lightbox" role="dialog" aria-modal="true" onClick={onClose}>
      <button type="button" className="s-lightbox-close" aria-label={text.close} onClick={onClose}>×</button>
      <button type="button" className="s-lightbox-nav is-prev" aria-label={text.prev} onClick={prev}>‹</button>
      <figure
        onClick={(event) => event.stopPropagation()}
        onTouchStart={(event) => {
          const touch = event.changedTouches[0]
          touchStart.current = { x: touch.clientX, y: touch.clientY }
        }}
        onTouchEnd={handleTouchEnd}
      >
        <img src={sources.large || photo.src} alt={photo.alt} />
        <figcaption>{photo.alt} · {index + 1}/{count}</figcaption>
      </figure>
      <button type="button" className="s-lightbox-nav is-next" aria-label={text.next} onClick={next}>›</button>
    </div>
  )
}
