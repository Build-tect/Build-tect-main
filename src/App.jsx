import { Routes, Route, useLocation } from 'react-router-dom'
import { useState } from 'react'
import { QuoteProvider } from './contexts/QuoteContext'
import { LoadingProvider, useLoading } from './contexts/LoadingContext'
import { AdminProvider } from './contexts/AdminContext'
import LoadingAnimation from './components/ui/LoadingAnimation'
import SplashScreen from './components/ui/SplashScreen'
import ScrollToTop from './components/ui/ScrollToTop'
import ProtectedRoute from './components/admin/ProtectedRoute'
import Header from './components/layout/Header'
import Footer from './components/layout/Footer'

// Public pages
import Home from './pages/Home'
import About from './pages/About'
import Services from './pages/Services'
import ServiceDetail from './pages/ServiceDetail'
import Projects from './pages/Projects'
import ProjectDetail from './pages/ProjectDetail'
import Package from './pages/Package'
import Packages from './pages/Packages'
import Blog from './pages/Blog'
import BlogPost from './pages/BlogPost'
import Contact from './pages/Contact'

// Admin pages
import AdminLogin from './pages/admin/AdminLogin'
import AdminDashboard from './pages/admin/AdminDashboard'
import AdminProjects from './pages/admin/AdminProjects'
import AdminPackages from './pages/admin/AdminPackages'
import AdminBlog from './pages/admin/AdminBlog'
import AdminAbout from './pages/admin/AdminAbout'
import AdminSettings from './pages/admin/AdminSettings'

function AppContent() {
  const { isLoading, loadingMessage, stopLoading } = useLoading()
  const location = useLocation()

  // Admin routes get no Header/Footer/WhatsApp
  const isAdmin = location.pathname.startsWith('/admin')

  if (isAdmin) {
    return (
      <Routes>
        <Route path="/admin" element={<AdminLogin />} />
        <Route path="/admin/dashboard" element={<ProtectedRoute><AdminDashboard /></ProtectedRoute>} />
        <Route path="/admin/projects" element={<ProtectedRoute><AdminProjects /></ProtectedRoute>} />
        <Route path="/admin/packages" element={<ProtectedRoute><AdminPackages /></ProtectedRoute>} />
        <Route path="/admin/blog" element={<ProtectedRoute><AdminBlog /></ProtectedRoute>} />
        <Route path="/admin/about" element={<ProtectedRoute><AdminAbout /></ProtectedRoute>} />
        <Route path="/admin/settings" element={<ProtectedRoute><AdminSettings /></ProtectedRoute>} />
      </Routes>
    )
  }

  return (
    <div className="min-h-screen flex flex-col">
      <ScrollToTop />
      <LoadingAnimation
        isLoading={isLoading}
        message={loadingMessage}
        onComplete={stopLoading}
      />
      <a href="#main-content" className="skip-link">Skip to main content</a>
      <Header />
      <main id="main-content" className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/services/:slug" element={<ServiceDetail />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projects/:slug" element={<ProjectDetail />} />
          <Route path="/packages" element={<Packages />} />
          <Route path="/packages/:packageType" element={<Package />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<BlogPost />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
      <Footer />

      {/* Floating WhatsApp */}
      <a
        href="https://wa.me/919606737378"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        className="whatsapp-float"
      >
        <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path d="M16 .5C7.44.5.5 7.44.5 16c0 2.72.71 5.28 1.96 7.5L.5 31.5l8.28-2.17A15.45 15.45 0 0 0 16 31.5C24.56 31.5 31.5 24.56 31.5 16S24.56.5 16 .5z" fill="#25D366" />
          <path d="M23.5 19.9c-.32-.16-1.9-.94-2.19-1.04-.29-.1-.5-.16-.71.16-.21.32-.82 1.04-1.01 1.26-.19.21-.37.24-.69.08-.32-.16-1.35-.5-2.57-1.59-.95-.85-1.59-1.9-1.77-2.22-.19-.32-.02-.5.14-.66.14-.14.32-.37.48-.56.16-.19.21-.32.32-.54.1-.21.05-.4-.03-.56-.08-.16-.71-1.71-.97-2.34-.26-.62-.52-.53-.71-.54h-.61c-.21 0-.56.08-.85.4-.29.32-1.1 1.08-1.1 2.63s1.13 3.05 1.29 3.26c.16.21 2.23 3.4 5.4 4.77.75.32 1.34.51 1.8.66.76.24 1.45.21 2 .13.61-.09 1.9-.78 2.17-1.53.27-.75.27-1.4.19-1.53-.08-.13-.29-.21-.61-.37z" fill="#fff" />
        </svg>
      </a>
    </div>
  )
}

function App() {
  const [splashDone, setSplashDone] = useState(false)

  return (
    <AdminProvider>
      <>
        {!splashDone && <SplashScreen onComplete={() => setSplashDone(true)} />}
        <LoadingProvider>
          <QuoteProvider>
            <AppContent />
          </QuoteProvider>
        </LoadingProvider>
      </>
    </AdminProvider>
  )
}

export default App
