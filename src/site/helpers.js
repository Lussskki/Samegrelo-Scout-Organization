import { optimizedImages } from './imageManifest'
import { EXTRA_GALLERY } from './structure'

// Luka asked for no spaced dashes and no colons in visible text.
// Only text between HTML tags is touched; words with a hyphen inside (COVID-19, 6-დან) stay as they are.
export function tidyText(value) {
  if (typeof value !== 'string' || !value) {
    return value
  }

  return value
    .split(/(<[^>]*>)/)
    .map((part) => (part.startsWith('<')
      ? part
      : part
        .replace(/\s+[-–—]\s+/g, ', ')
        .replace(/([^\d\s/]):(?=\s|&nbsp;|$)/g, '$1')))
    .join('')
}

// Admin texts end with a "დაგვიკავშირდით, +995..." link. The page already has a call button, so it is hidden here.
export function withoutContactLink(html) {
  return typeof html === 'string'
    ? html.replace(/(\s*<br\s*\/?>)*\s*<a\b[^>]*card-contact-link[^>]*>[\s\S]*?<\/a>/gi, '')
    : html
}

// Links to other sites inside admin texts open in a new tab, so visitors don't lose the page.
export function renderHtml(html) {
  if (typeof html !== 'string') {
    return { __html: '' }
  }

  return {
    __html: html.replace(/<a\s+(?![^>]*\btarget=)([^>]*\bhref=["']https?:\/\/[^>]*)>/gi, '<a target="_blank" rel="noopener noreferrer" $1>'),
  }
}

export function extractIbanValue(ibanText) {
  const matchedValue = ibanText.match(/[A-Z]{2}\d{2}[A-Z0-9]+/)
  return matchedValue ? matchedValue[0] : ibanText
}

const RURAL_TOURISM_BOOK_COVER = '/assets/books/rural-tourism-guide-2026-cover.svg'

export function getBookCover(book) {
  return book.id === 4 ? RURAL_TOURISM_BOOK_COVER : book.cover
}

// Returns light WebP sources for an image when they exist, otherwise the original file.
export function imageSources(src) {
  const entry = optimizedImages[src]

  if (!entry) {
    return { src }
  }

  const [base, widths] = entry
  const largest = widths[widths.length - 1]

  return {
    src: `${base}-${widths[0]}.webp`,
    srcSet: widths.map((width) => `${base}-${width}.webp ${width}w`).join(', '),
    large: `${base}-${largest}.webp`,
  }
}

export function visibleGallery(gallery = []) {
  const known = new Set(gallery.map((photo) => photo.src))
  return [...gallery, ...EXTRA_GALLERY.filter((photo) => !known.has(photo.src))]
    .filter((photo) => photo.src)
    .map((photo) => ({
      id: photo.id,
      src: photo.src,
      alt: tidyText(photo.alt || photo.type || 'Scout photo'),
    }))
}
