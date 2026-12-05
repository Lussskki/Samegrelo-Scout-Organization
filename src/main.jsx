import React, { lazy, Suspense } from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, Route, Routes } from 'react-router-dom'

import SiteLayout from './site/SiteLayout'
import HomePage from './pages/Home/HomePage'
import AboutPage from './pages/About/AboutPage'
import CategoryPage from './pages/Programs/CategoryPage'
import DetailPage from './pages/Programs/DetailPage'
import GalleryPage from './pages/Gallery/GalleryPage'
import LibraryPage from './pages/Library/LibraryPage'
import JoinPage from './pages/Join/JoinPage'
import SupportPage from './pages/Support/SupportPage'
import ContactPage from './pages/Contact/ContactPage'
import NotFoundPage from './pages/NotFoundPage'

// The admin panel (and its text editor) only downloads when someone opens /admin.
const AdminRoute = lazy(() => import('./pages/Admin/AdminRoute'))

const CATEGORY_ROUTES = ['programs', 'projects', 'services']

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route
          path="/admin/*"
          element={
            <Suspense fallback={null}>
              <AdminRoute />
            </Suspense>
          }
        />
        <Route element={<SiteLayout />}>
          <Route index element={<HomePage />} />
          <Route path="about" element={<AboutPage />} />
          {CATEGORY_ROUTES.map((category) => (
            <Route key={category} path={category}>
              <Route index element={<CategoryPage key={category} category={category} />} />
              <Route path=":slug" element={<DetailPage category={category} />} />
            </Route>
          ))}
          <Route path="gallery" element={<GalleryPage />} />
          <Route path="library" element={<LibraryPage />} />
          <Route path="join" element={<JoinPage />} />
          <Route path="support" element={<SupportPage />} />
          <Route path="contact" element={<ContactPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </React.StrictMode>,
)
