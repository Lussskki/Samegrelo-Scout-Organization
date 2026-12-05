const RURAL_TOURISM_BOOK_COVER = '/assets/books/rural-tourism-guide-2026-cover.svg'

export function getLangCode(lang) {
  return lang === 'ქარ' ? 'ka' : 'en'
}

export function renderHtml(html) {
  return { __html: html }
}

export function extractIbanValue(ibanText) {
  const matchedValue = ibanText.match(/[A-Z]{2}\d{2}[A-Z0-9]+/)
  return matchedValue ? matchedValue[0] : ibanText
}

export function getBookCover(book) {
  return book.id === 4 ? RURAL_TOURISM_BOOK_COVER : book.cover
}

export function scrollCarousel(direction, id) {
  const container = document.getElementById(id)
  if (!container) {
    return
  }

  container.scrollBy({
    left: direction === 'left' ? -300 : 300,
    behavior: 'smooth',
  })
}
