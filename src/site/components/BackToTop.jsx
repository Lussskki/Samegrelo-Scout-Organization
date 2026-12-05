import { useEffect, useState } from 'react'

export default function BackToTop({ label }) {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const toggleVisibility = () => setIsVisible(window.scrollY > 400)

    window.addEventListener('scroll', toggleVisibility, { passive: true })
    return () => window.removeEventListener('scroll', toggleVisibility)
  }, [])

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className={`s-back-to-top ${isVisible ? 'is-visible' : ''}`}
      aria-label={label}
      title={label}
    >
      ↑
    </button>
  )
}
