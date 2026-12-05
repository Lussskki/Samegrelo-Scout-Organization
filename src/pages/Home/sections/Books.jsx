import { getBookCover, scrollCarousel } from '../homeUtils'

export default function Books({ langContent }) {
  return (
    <section id="books" className="books-section">
      <h1 className="section-title">{langContent.bookTitle}</h1>
      <h2 className="section-subtitle">{langContent.bookSubTitle}</h2>
      <div className="books-container" id="books-carousel">
        {langContent.books.map((book) => (
          <a key={book.id} className="book-card" href={book.link} target="_blank" rel="noopener noreferrer">
            <div className="cover-wrapper">
              <img src={getBookCover(book)} alt={book.title} className="book-cover" loading="lazy" width="220" height="300" />
            </div>
            <p className="book-title">{book.title}</p>
          </a>
        ))}
      </div>
      <div className="book-scroll-controls" aria-label="Book navigation">
        <button type="button" className="book-scroll-btn" aria-label="Previous books" onClick={() => scrollCarousel('left', 'books-carousel')}>
          &#10094;
        </button>
        <button type="button" className="book-scroll-btn" aria-label="Next books" onClick={() => scrollCarousel('right', 'books-carousel')}>
          &#10095;
        </button>
      </div>
    </section>
  )
}
