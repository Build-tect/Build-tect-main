import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, ChevronDown } from 'lucide-react'
import NavigationLink from '../ui/NavigationLink'

const navigation = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/about' },
  {
    name: 'Services',
    href: '/services',
    dropdown: [
      { name: 'Architectural Design', href: '/services/architectural-design' },
      { name: 'Construction', href: '/services/construction' },
      { name: 'Renovation', href: '/services/renovation' },
      { name: 'Materials Supply', href: '/services/materials-supply' }
    ]
  },
  { name: 'Projects', href: '/projects' },
  {
    name: 'Packages',
    href: '/packages',
    dropdown: [
      { name: 'Basic Package', href: '/packages/basic' },
      { name: 'Classic Package', href: '/packages/classic' },
      { name: 'Premium Package', href: '/packages/premium' }
    ]
  },
  { name: 'Blog', href: '/blog' },
  { name: 'Contact', href: '/contact' }
]

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const [openDropdown, setOpenDropdown] = useState(null)
  const location = useLocation()

  useEffect(() => {
    setIsOpen(false)
    setOpenDropdown(null)
  }, [location])

  return (
    <header className="fixed w-full z-50 navbar-ref">
      <nav className="container-custom h-full" aria-label="Main navigation">
        <div className="flex items-center justify-between h-full gap-8">
          {/* Logo - Far Left */}
          <div className="flex-shrink-0">
            <Link to="/" className="block">
              <div className="text-2xl font-bold" style={{ color: '#F5F0E8' }}>
                Buildtecture
              </div>
            </Link>
          </div>

          {/* Desktop Navigation - Center (Auto flex to push items to edges) */}
          <div className="hidden lg:flex items-center space-x-10 flex-1 justify-center">
            {navigation.map((item) => (
              item.dropdown ? (
                <div 
                  key={item.name}
                  className="relative"
                  onMouseEnter={() => setOpenDropdown(item.name)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <Link
                    to={item.href}
                    className="text-sm font-medium transition-colors inline-flex items-center gap-1"
                    style={{ color: '#F5F0E8' }}
                    aria-expanded={openDropdown === item.name}
                    onFocus={() => setOpenDropdown(item.name)}
                    onMouseEnter={e => e.currentTarget.style.color = '#D9B08C'}
                    onMouseLeave={e => e.currentTarget.style.color = '#F5F0E8'}
                  >
                    {item.name}
                    <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                  <AnimatePresence>
                    {openDropdown === item.name && (
                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        /* pt-2 keeps a hoverable bridge to the trigger so the menu
                           doesn't close in the gap */
                        className="absolute top-full left-0 pt-2 w-56 z-50"
                      >
                        <div className="bg-white rounded-lg shadow-lg py-2">
                          {item.dropdown.map((subItem) => (
                            <Link
                              key={subItem.name}
                              to={subItem.href}
                              className="block px-4 py-2 text-sm text-secondary hover:text-accent transition-colors"
                            >
                              {subItem.name}
                            </Link>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <NavigationLink
                  key={item.name}
                  to={item.href}
                  className="text-sm font-medium transition-colors hover:text-accent"
                  style={{ color: '#F5F0E8' }}
                >
                  {item.name}
                </NavigationLink>
              )
            ))}
          </div>

          {/* CTA Button - Far Right */}
          <div className="hidden lg:flex items-center flex-shrink-0">
            <Link 
              to="/contact" 
              className="bg-accent text-white px-6 py-2 rounded-md text-sm font-semibold hover:bg-[#9C6D46] transition-colors"
            >
              Get Quote
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 hover:text-accent transition-colors"
              style={{ color: '#F5F0E8' }}
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden border-t border-white/10"
              style={{ backgroundColor: '#111111' }}
            >
              <div className="py-4 space-y-2">
                {navigation.map((item) => (
                  <div key={item.name}>
                    <NavigationLink
                      to={item.href}
                      className="block px-4 py-2 hover:text-accent transition-colors"
                      style={{ color: '#F5F0E8' }}
                    >
                      {item.name}
                    </NavigationLink>
                    {item.dropdown && (
                      <div className="pl-4 border-l border-white/10 ml-4">
                        {item.dropdown.map((subItem) => (
                          <NavigationLink
                            key={subItem.name}
                            to={subItem.href}
                            className="block px-4 py-2 text-sm hover:text-accent transition-colors"
                            style={{ color: '#D9B08C' }}
                          >
                            {subItem.name}
                          </NavigationLink>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
                <Link 
                  to="/contact" 
                  className="block mx-4 mt-4 bg-accent text-white px-6 py-2 rounded-md text-center"
                >
                  Get Quote
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  )
}