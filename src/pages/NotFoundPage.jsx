import { Link } from 'react-router-dom'

import { useSite } from '../site/SiteContext'

export default function NotFoundPage() {
  const { text } = useSite()

  return (
    <section className="s-section s-wrap s-center">
      <h1>{text.notFound}</h1>
      <Link to="/" className="s-btn s-btn--primary">{text.goHome}</Link>
    </section>
  )
}
