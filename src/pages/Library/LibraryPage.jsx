import PageHero from '../../site/components/PageHero'
import { getBookCover, imageSources, tidyText } from '../../site/helpers'
import { useSite } from '../../site/SiteContext'

export default function LibraryPage() {
  const { t, langContent, text } = useSite()

  return (
    <>
      <PageHero title={t('bookTitle')} intro={t('bookSubTitle')} />

      <section className="s-section s-wrap">
        <div className="s-books">
          {(langContent.books ?? []).map((book) => {
            const cover = getBookCover(book)
            return (
              <a key={book.id} className="s-book" href={book.link} target="_blank" rel="noopener noreferrer">
                <img src={imageSources(cover).src} alt="" loading="lazy" width="220" height="300" />
                <span className="s-book-title">{tidyText(book.title)}</span>
                <span className="s-card-cta">{text.download} →</span>
              </a>
            )
          })}
        </div>
      </section>
    </>
  )
}
