import React from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Topbar from './client/components/header/Topbar'
import MainHeader from './client/components/header/MainHeader'
import Navbar from './client/components/header/Navbar'
import Footer from './client/components/footer/Footer'

// Import your pages
import HomePage from './client/pages/HomePage'
import AboutTemplate from './client/pages/AboutTemplate'
import CoursesPage from './client/pages/CoursesPage'
import AffiliationPage from './client/pages/AffiliationPage'
import GalleryPage from './client/pages/GalleryPage'
import ContactPage from './client/pages/ContactPage'
import NewsPage from './client/pages/NewsPage'
import FeePage from './client/pages/FeePage'
import StudentPortalPage from './client/pages/StudentPortalPage'
import DownloadsPage from './client/pages/DownloadsPage'
import ScrollToTop from './client/components/ScrollToTop'


const App = () => {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Fixed Layout Components */}
      <Topbar />
      <MainHeader />
      <Navbar />
      <ScrollToTop />

      {/* Dynamic Content Area */}
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about/:slug" element={<AboutTemplate />} />
          <Route path='/courses' element={<CoursesPage />} />
          <Route path='/affiliation' element={<AffiliationPage />} />
          <Route path='/gallery' element={<GalleryPage />} />
          <Route path='/contact' element={<ContactPage />} />
          <Route path='/news' element={<NewsPage />} />
          <Route path="/fee/:type" element={<FeePage />} />
          <Route path='/downloads' element={<DownloadsPage />} />
          <Route path="/student/:type" element={<StudentPortalPage />} />
         

          {/* 404 Page (Optional) */}
          <Route path="*" element={
            <div className="py-20 text-center">
              <h1 className="text-4xl font-bold">404</h1>
              <p>Page Not Found</p>
            </div>
          } />
        </Routes>
      </main>

      {/* Fixed Footer */}
      <Footer />
    </div>
  )
}

export default App