import { useEffect, useMemo, useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'

import { fetchSiteContent, loadSiteContent, SITE_CONTENT_UPDATED_EVENT } from '../content/siteContent'
import Footer from './components/Footer'
import Header from './components/Header'
import BackToTop from './components/BackToTop'
import { SiteContext } from './SiteContext'
import { ui } from './ui'
import { tidyText } from './helpers'
import './styles/fonts.css'
import './styles/site.css'

const LANG_STORAGE_KEY = 'scouts-lang'

function readSavedLang() {
  try {
    return window.localStorage.getItem(LANG_STORAGE_KEY) === 'en' ? 'en' : 'ka'
  } catch {
    return 'ka'
  }
}

function MaintenancePage() {
  return (
    <main className="s-maintenance">
      <div className="s-maintenance-card" aria-live="polite">
        <img src="/assets/icon-64.png" alt="Samegrelo Scouts" width="64" height="64" />
        <p>საიტზე ტექნიკური სამუშაოებია</p>
        <h1>ცოტა ხანში ისევ შემოგვიარეთ.</h1>
        <span>Scouts of Samegrelo</span>
      </div>
    </main>
  )
}

export default function SiteLayout() {
  const [content, setContent] = useState(loadSiteContent)
  const [contentLoadFailed, setContentLoadFailed] = useState(false)
  const [lang, setLangState] = useState(readSavedLang)
  const location = useLocation()

  useEffect(() => {
    const refresh = async () => {
      try {
        setContent(await fetchSiteContent())
        setContentLoadFailed(false)
      } catch {
        setContentLoadFailed(true)
      }
    }

    refresh()
    window.addEventListener(SITE_CONTENT_UPDATED_EVENT, refresh)
    return () => window.removeEventListener(SITE_CONTENT_UPDATED_EVENT, refresh)
  }, [])

  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  useEffect(() => {
    if (location.hash) {
      const target = document.getElementById(decodeURIComponent(location.hash.slice(1)))
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' })
        return
      }
    }

    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [location.pathname, location.hash])

  // Cards and blocks fade up when they scroll into view.
  useEffect(() => {
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return undefined
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in')
          observer.unobserve(entry.target)
        }
      })
    }, { rootMargin: '0px 0px -8% 0px' })

    const frame = window.requestAnimationFrame(() => {
      document
        .querySelectorAll('.s-main .s-section-head, .s-main .s-card, .s-main .s-article-block, .s-main .s-panel, .s-main .s-steps li, .s-main .s-photo-strip-item, .s-main .s-masonry-item, .s-main .s-cta-band')
        .forEach((element) => {
          element.classList.add('s-reveal')
          observer.observe(element)
        })
    })

    return () => {
      window.cancelAnimationFrame(frame)
      observer.disconnect()
    }
  }, [location.pathname, content, lang])

  // Each page gets its own browser tab title, taken from its main heading.
  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      const heading = document.querySelector('.s-main h1')?.textContent?.trim()
      const siteName = ui[lang].siteName
      document.title = heading && location.pathname !== '/' ? `${heading} | ${siteName}` : siteName
    })
    return () => window.cancelAnimationFrame(frame)
  }, [location.pathname, lang, content])

  const value = useMemo(() => {
    const langContent = content.translations[lang] ?? content.translations.ka
    const setLang = (nextLang) => {
      setLangState(nextLang)
      try {
        window.localStorage.setItem(LANG_STORAGE_KEY, nextLang)
      } catch {
        // Saving the language is optional.
      }
    }

    return {
      content,
      lang,
      setLang,
      langContent,
      t: (key) => tidyText(langContent[key] ?? content.translations.ka[key] ?? ''),
      text: ui[lang],
    }
  }, [content, lang])

  if (contentLoadFailed) {
    return <MaintenancePage />
  }

  return (
    <SiteContext.Provider value={value}>
      <div className="site">
        <Header />
        <main className="s-main">
          <Outlet />
        </main>
        <Footer />
        <BackToTop label={value.text.backToTop} />
      </div>
    </SiteContext.Provider>
  )
}
