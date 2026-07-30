import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  LayoutDashboard, FolderOpen, Package, BookOpen,
  Info, Settings, LogOut, Menu, X, ChevronRight,
  Eye, Bell, User
} from 'lucide-react'
import { useAdmin } from '../../contexts/AdminContext'

const navItems = [
  { label: 'Dashboard',  icon: LayoutDashboard, path: '/admin/dashboard' },
  { label: 'Projects',   icon: FolderOpen,      path: '/admin/projects' },
  { label: 'Packages',   icon: Package,         path: '/admin/packages' },
  { label: 'Blog',       icon: BookOpen,        path: '/admin/blog' },
  { label: 'About',      icon: Info,            path: '/admin/about' },
  { label: 'Settings',   icon: Settings,        path: '/admin/settings' },
]

export default function AdminLayout({ children }) {
  const { logout, adminEmail } = useAdmin()
  const location = useLocation()
  const navigate = useNavigate()
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [mobileSidebar, setMobileSidebar] = useState(false)

  const handleLogout = () => {
    logout()
    navigate('/admin')
  }

  const SidebarContent = () => (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      {/* Logo */}
      <div style={{ padding: '24px 20px 20px', borderBottom: '1px solid rgba(183,135,90,0.15)' }}>
        <Link to="/admin/dashboard" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 10 }}>
          <img src="/logo-removebg-preview.png" alt="Buildtecture" style={{ height: 40, width: 'auto', objectFit: 'contain' }} />
          {sidebarOpen && (
            <div>
              <div style={{ color: '#fff', fontSize: 13, fontWeight: 700, fontFamily: "'Montserrat', sans-serif", letterSpacing: '0.05em' }}>BUILDTECTURE</div>
              <div style={{ color: '#B7875A', fontSize: 10, letterSpacing: '0.15em', textTransform: 'uppercase' }}>Admin Panel</div>
            </div>
          )}
        </Link>
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, padding: '16px 12px', overflowY: 'auto' }}>
        <div style={{ marginBottom: 8 }}>
          {sidebarOpen && <div style={{ color: 'rgba(255,255,255,0.25)', fontSize: 10, letterSpacing: '0.2em', textTransform: 'uppercase', padding: '0 8px', marginBottom: 8 }}>Menu</div>}
          {navItems.map(item => {
            const active = location.pathname === item.path || location.pathname.startsWith(item.path + '/')
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setMobileSidebar(false)}
                style={{
                  display: 'flex', alignItems: 'center', gap: 12,
                  padding: sidebarOpen ? '10px 12px' : '10px',
                  justifyContent: sidebarOpen ? 'flex-start' : 'center',
                  borderRadius: 10, marginBottom: 4,
                  textDecoration: 'none',
                  background: active ? 'linear-gradient(135deg, rgba(183,135,90,0.2), rgba(183,135,90,0.08))' : 'transparent',
                  border: active ? '1px solid rgba(183,135,90,0.3)' : '1px solid transparent',
                  color: active ? '#D9B08C' : 'rgba(255,255,255,0.55)',
                  transition: 'all 0.15s',
                }}
              >
                <item.icon size={18} style={{ flexShrink: 0 }} />
                {sidebarOpen && <span style={{ fontSize: 14, fontWeight: active ? 600 : 400 }}>{item.label}</span>}
                {sidebarOpen && active && <ChevronRight size={14} style={{ marginLeft: 'auto', opacity: 0.6 }} />}
              </Link>
            )
          })}
        </div>
      </nav>

      {/* User + Logout */}
      <div style={{ padding: '12px', borderTop: '1px solid rgba(183,135,90,0.15)' }}>
        {sidebarOpen && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 12px', background: 'rgba(255,255,255,0.04)', borderRadius: 10, marginBottom: 8 }}>
            <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'linear-gradient(135deg, #B7875A, #D9B08C)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <User size={16} color="#fff" />
            </div>
            <div style={{ overflow: 'hidden' }}>
              <div style={{ color: '#fff', fontSize: 12, fontWeight: 600, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>Administrator</div>
              <div style={{ color: 'rgba(255,255,255,0.35)', fontSize: 10, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{adminEmail}</div>
            </div>
          </div>
        )}
        <button
          onClick={handleLogout}
          style={{
            width: '100%', display: 'flex', alignItems: 'center',
            gap: 10, padding: sidebarOpen ? '10px 12px' : '10px',
            justifyContent: sidebarOpen ? 'flex-start' : 'center',
            background: 'rgba(220,38,38,0.08)', border: '1px solid rgba(220,38,38,0.2)',
            borderRadius: 10, color: '#fca5a5', cursor: 'pointer', fontSize: 14,
            fontFamily: "'Poppins', sans-serif", transition: 'all 0.15s',
          }}
        >
          <LogOut size={16} style={{ flexShrink: 0 }} />
          {sidebarOpen && 'Sign Out'}
        </button>
      </div>
    </div>
  )

  return (
    <div style={{ display: 'flex', height: '100vh', background: '#0d0d0a', fontFamily: "'Poppins', sans-serif", overflow: 'hidden' }}>

      {/* Desktop sidebar */}
      <motion.aside
        animate={{ width: sidebarOpen ? 240 : 64 }}
        transition={{ duration: 0.2 }}
        style={{
          background: '#111109', flexShrink: 0,
          borderRight: '1px solid rgba(183,135,90,0.15)',
          overflow: 'hidden', display: 'none',
        }}
        className="admin-sidebar-desktop"
      >
        <SidebarContent />
      </motion.aside>

      {/* Mobile sidebar overlay */}
      <AnimatePresence>
        {mobileSidebar && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setMobileSidebar(false)}
              style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)', zIndex: 40 }} />
            <motion.aside initial={{ x: -240 }} animate={{ x: 0 }} exit={{ x: -240 }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              style={{ position: 'fixed', left: 0, top: 0, bottom: 0, width: 240, background: '#111109', zIndex: 50, borderRight: '1px solid rgba(183,135,90,0.15)' }}>
              <SidebarContent />
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Main area */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        {/* Top bar */}
        <header style={{
          height: 60, background: '#111109', borderBottom: '1px solid rgba(183,135,90,0.15)',
          display: 'flex', alignItems: 'center', padding: '0 20px', gap: 16, flexShrink: 0,
        }}>
          <button
            onClick={() => { setSidebarOpen(p => !p); setMobileSidebar(p => !p) }}
            style={{ background: 'none', border: 'none', color: 'rgba(255,255,255,0.5)', cursor: 'pointer', padding: 4, display: 'flex' }}
          >
            <Menu size={20} />
          </button>
          <div style={{ flex: 1 }}>
            <span style={{ color: 'rgba(255,255,255,0.6)', fontSize: 13 }}>
              {navItems.find(n => location.pathname.startsWith(n.path))?.label || 'Admin'}
            </span>
          </div>
          <a href="/" target="_blank" rel="noopener noreferrer"
            style={{ display: 'flex', alignItems: 'center', gap: 6, color: '#B7875A', fontSize: 12, textDecoration: 'none', padding: '6px 12px', border: '1px solid rgba(183,135,90,0.3)', borderRadius: 8 }}>
            <Eye size={14} /> View Site
          </a>
        </header>

        {/* Page content */}
        <main style={{ flex: 1, overflowY: 'auto', padding: '28px 28px' }}>
          {children}
        </main>
      </div>

      {/* Sidebar responsive style */}
      <style>{`
        @media (min-width: 768px) {
          .admin-sidebar-desktop { display: flex !important; flex-direction: column; }
        }
      `}</style>
    </div>
  )
}
