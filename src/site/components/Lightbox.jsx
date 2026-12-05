import { useEffect, useRef } from 'react'

import { imageSources } from '../helpers'
import { useSite } from '../SiteContext'

export default function Lightbox({ photos, index, onChange, onClose }) {
  const { text } = useSite()
  const touchStart = useRef({ x: 0, y: 0 })
  const dialogRef = useRef(null)
  const count = photos.length
  const photo = photos[index]

  // While open: focus stays inside the lightbox and the page behind does not scroll.
  useEffect(() => {
    const opener = document.activeElement
    const dialog = dialogRef.current
    dialog?.querySelector('.s-lightbox-close')?.focus()
    document.body.style.overflow = 'hidden'

    const keepFocus = (event) => {
      if (event.key !== 'Tab' || !dialog) return
      const buttons = [...dialog.querySelectorAll('button')].filter((button) => button.offsetParent !== null)
      if (!buttons.length) return
      const first = buttons[0]
      const last = buttons[buttons.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      } else if (!dialog.contains(document.activeElement)) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', keepFocus)
    return () => {
      document.removeEventListener('keydown', keepFocus)
      document.body.style.overflow = ''
      opener?.focus?.()
    }
  }, [])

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
    <div ref={dialogRef} className="s-lightbox" role="dialog" aria-modal="true" aria-label={photo.alt} onClick={onClose}>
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
