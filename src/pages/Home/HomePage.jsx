import { useEffect, useRef, useState } from 'react'

import BackToTop from '../../components/BackToTop'
import { fetchSiteContent, loadSiteContent, SITE_CONTENT_UPDATED_EVENT } from '../../content/siteContent'
import { getLangCode } from './homeUtils'
import MaintenancePage from './sections/MaintenancePage'
import Header from './sections/Header'
import Hero from './sections/Hero'
import YouthProjects from './sections/YouthProjects'
import PhotoDivider from './sections/PhotoDivider'
import EducationProjects from './sections/EducationProjects'
import Services from './sections/Services'
import About from './sections/About'
import Register from './sections/Register'
import Books from './sections/Books'
import Gallery from './sections/Gallery'
import Lightbox from './sections/Lightbox'
import Donation from './sections/Donation'
import Developer from './sections/Developer'
import Footer from './sections/Footer'
import './styles/index.css'

export default function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [lang, setLang] = useState('ქარ')
  const [theme, setTheme] = useState('day')
  const [selectedImgIndex, setSelectedImgIndex] = useState(null)
  const [showFullPage, setShowFullPage] = useState(false)
  const [adminContent, setAdminContent] = useState(loadSiteContent)
  const [contentLoadFailed, setContentLoadFailed] = useState(false)
  const [aboutOpen, setAboutOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  const [contactOpen, setContactOpen] = useState(false)
  const lightboxTouchStart = useRef({ x: 0, y: 0 })

  useEffect(() => {
    fetchSiteContent()
      .then((nextContent) => {
        setAdminContent(nextContent)
        setContentLoadFailed(false)
      })
      .catch(() => setContentLoadFailed(true))
  }, [])

  useEffect(() => {
    const handleGalleryKey = (event) => {
      const photoCount = adminContent.gallery.filter((photo) => photo.src).length

      if (event.key === 'Escape') {
        setSelectedImgIndex(null)
        return
      }

      if (selectedImgIndex === null || photoCount === 0) {
        return
      }

      if (event.key === 'ArrowRight') {
        setSelectedImgIndex((previous) => (previous + 1) % photoCount)
      }

      if (event.key === 'ArrowLeft') {
        setSelectedImgIndex((previous) => (previous - 1 + photoCount) % photoCount)
      }
    }

    window.addEventListener('keydown', handleGalleryKey)
    return () => window.removeEventListener('keydown', handleGalleryKey)
  }, [adminContent.gallery, selectedImgIndex])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  useEffect(() => {
    document.body.className = theme === 'day' ? 'day' : 'night'
  }, [theme])

  useEffect(() => {
    const loadPage = window.setTimeout(() => setShowFullPage(true), 1200)
    return () => window.clearTimeout(loadPage)
  }, [])

  useEffect(() => {
    const refreshAdminContent = async () => {
      try {
        const nextContent = await fetchSiteContent()
        setAdminContent(nextContent)
        setContentLoadFailed(false)
      } catch {
        setContentLoadFailed(true)
      }
    }

    window.addEventListener(SITE_CONTENT_UPDATED_EVENT, refreshAdminContent)

    return () => {
      window.removeEventListener(SITE_CONTENT_UPDATED_EVENT, refreshAdminContent)
    }
  }, [])

  if (contentLoadFailed) {
    return <MaintenancePage />
  }

  const langCode = getLangCode(lang)
  const langContent = adminContent.translations[langCode] ?? adminContent.translations.ka
  const heroContent = {
    title: langContent.heroTitle || adminContent.hero.title,
    text: langContent.heroText || adminContent.hero.text,
    button: langContent.heroButton || adminContent.hero.button,
  }
  const visibleGalleryPhotos = adminContent.gallery
    .filter((photo) => photo.src)
    .map((photo) => ({
      id: photo.id,
      src: photo.src,
      alt: photo.alt || photo.type || 'Scout photo',
    }))
  const contactContent = adminContent.contact

  const closeAllDropdowns = () => {
    setAboutOpen(false)
    setServicesOpen(false)
    setContactOpen(false)
  }

  const closeMobileMenu = () => {
    setMenuOpen(false)
    closeAllDropdowns()
  }

  const canUseHoverMenu = () => window.matchMedia('(hover: hover) and (pointer: fine)').matches

  const toggleDropdown = (dropdown) => {
    if (canUseHoverMenu() && !menuOpen) {
      return
    }

    setAboutOpen((current) => (dropdown === 'about' ? !current : false))
    setServicesOpen((current) => (dropdown === 'services' ? !current : false))
    setContactOpen((current) => (dropdown === 'contact' ? !current : false))
  }

  const nextPhoto = (event) => {
    event?.stopPropagation()
    if (visibleGalleryPhotos.length === 0) {
      return
    }

    setSelectedImgIndex((previous) => (previous + 1) % visibleGalleryPhotos.length)
  }

  const prevPhoto = (event) => {
    event?.stopPropagation()
    if (visibleGalleryPhotos.length === 0) {
      return
    }

    setSelectedImgIndex((previous) => (previous - 1 + visibleGalleryPhotos.length) % visibleGalleryPhotos.length)
  }

  const handleLightboxTouchStart = (event) => {
    const touch = event.changedTouches[0]

    lightboxTouchStart.current = {
      x: touch.clientX,
      y: touch.clientY,
    }
  }

  const handleLightboxTouchEnd = (event) => {
    event.stopPropagation()

    const touch = event.changedTouches[0]
    const deltaX = touch.clientX - lightboxTouchStart.current.x
    const deltaY = touch.clientY - lightboxTouchStart.current.y

    if (Math.abs(deltaX) < 50 || Math.abs(deltaX) < Math.abs(deltaY)) {
      return
    }

    if (deltaX < 0) {
      nextPhoto()
      return
    }

    prevPhoto()
  }

  return (
    <div className="container">
      <Header
        langContent={langContent}
        lang={lang}
        setLang={setLang}
        theme={theme}
        setTheme={setTheme}
        menuOpen={menuOpen}
        setMenuOpen={setMenuOpen}
        aboutOpen={aboutOpen}
        setAboutOpen={setAboutOpen}
        servicesOpen={servicesOpen}
        setServicesOpen={setServicesOpen}
        contactOpen={contactOpen}
        setContactOpen={setContactOpen}
        closeAllDropdowns={closeAllDropdowns}
        closeMobileMenu={closeMobileMenu}
        canUseHoverMenu={canUseHoverMenu}
        toggleDropdown={toggleDropdown}
      />

      <main>
        <Hero heroContent={heroContent} />

        {showFullPage && (
          <>
            <YouthProjects langContent={langContent} setSelectedImgIndex={setSelectedImgIndex} />
            <PhotoDivider src="/assets/photos/chveni-fotoebi/ch.jpeg" />
            <EducationProjects langContent={langContent} />
            <Services langContent={langContent} />
            <PhotoDivider src="/assets/photos/chveni-fotoebi/ch2.jpeg" />
            <About langContent={langContent} />
            <PhotoDivider src="/assets/photos/chveni-fotoebi/tent-city.jfif" />
            <Register langContent={langContent} />
            <Books langContent={langContent} />
            <Gallery
              langContent={langContent}
              visibleGalleryPhotos={visibleGalleryPhotos}
              setSelectedImgIndex={setSelectedImgIndex}
            />

            {selectedImgIndex !== null && (
              <Lightbox
                photo={visibleGalleryPhotos[selectedImgIndex]}
                setSelectedImgIndex={setSelectedImgIndex}
                prevPhoto={prevPhoto}
                nextPhoto={nextPhoto}
                handleLightboxTouchStart={handleLightboxTouchStart}
                handleLightboxTouchEnd={handleLightboxTouchEnd}
              />
            )}

            <Donation langContent={langContent} donation={adminContent.donation} />
            <Developer langContent={langContent} />
            <Footer langContent={langContent} contactContent={contactContent} />
          </>
        )}
      </main>

      <BackToTop />
    </div>
  )
}
