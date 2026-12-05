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
        <p>საიტი დროებით ახლდება</p>
        <h1>მონაცემები იტვირთება, გთხოვთ სცადოთ ცოტა ხანში.</h1>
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

    window.scrollTo({ top: 0 })
  }, [location.pathname, location.hash])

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
