import { useState } from 'react'

import Card from '../../site/components/Card'
import PageHero from '../../site/components/PageHero'
import { categories } from '../../site/structure'
import { useSite } from '../../site/SiteContext'

const FILTERS = ['all', 'current', 'completed']

export default function CategoryPage({ category }) {
  const { t, text } = useSite()
  const [filter, setFilter] = useState('all')
  const section = categories[category]
  const hasStatus = section.items.some((item) => item.status)
  const items = section.items.filter((item) => filter === 'all' || item.status === filter)

  return (
    <>
      <PageHero title={text[section.titleKey]} intro={text[section.introKey]} image={section.image} />

      <section className="s-section s-wrap">
        {hasStatus && (
          <div className="s-filters" role="group" aria-label={text[section.titleKey]}>
            {FILTERS.map((option) => (
              <button
                key={option}
                type="button"
                className={`s-chip ${filter === option ? 'is-active' : ''}`}
                aria-pressed={filter === option}
                onClick={() => setFilter(option)}
              >
                {text[option]}
              </button>
            ))}
          </div>
        )}

        <div className="s-grid s-grid--3">
          {items.map((item) => (
            <Card
              key={item.slug}
              to={`/${category}/${item.slug}`}
              image={item.image}
              logo={item.logo}
              title={t(item.t)}
              badge={item.status ? text[item.status] : undefined}
              cta={text.learnMore}
            />
          ))}
        </div>
      </section>
    </>
  )
}
