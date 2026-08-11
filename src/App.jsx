import { Routes, Route, useLocation } from 'react-router-dom'
import { useState } from 'react'
import { QuoteProvider } from './contexts/QuoteContext'
import { LoadingProvider, useLoading } from './contexts/LoadingContext'
import { AdminProvider } from './contexts/AdminContext'
import LoadingAnimation from './components/ui/LoadingAnimation'
import SplashScreen from './components/ui/SplashScreen'
import ScrollToTop from './components/ui/ScrollToTop'
import WhatsAppFloat from './components/ui/WhatsAppFloat'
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
        
        {/* WhatsApp Float Button - Rendered at root level for guaranteed visibility */}
        <WhatsAppFloat />
      </>
    </AdminProvider>
  )
}

export default App
