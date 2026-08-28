import { createContext, useContext, useState, useEffect } from 'react'

const AdminContext = createContext()

const ADMIN_EMAIL = 'info@buildtecture.in'
// Simple session key stored in sessionStorage (cleared on browser close)
const SESSION_KEY = 'bt_admin_auth'

export function AdminProvider({ children }) {
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return sessionStorage.getItem(SESSION_KEY) === 'true'
  })

  const login = (email, password) => {
    // Only this email is allowed. Password is checked client-side for demo.
    // In production, replace with a real backend auth call.
    if (email.toLowerCase().trim() === ADMIN_EMAIL && password === 'Buildtecture@2026') {
      sessionStorage.setItem(SESSION_KEY, 'true')
      setIsAuthenticated(true)
      return { success: true }
    }
    return { success: false, error: 'Invalid credentials. Access restricted.' }
  }

  const logout = () => {
    sessionStorage.removeItem(SESSION_KEY)
    setIsAuthenticated(false)
  }

  return (
    <AdminContext.Provider value={{ isAuthenticated, login, logout, adminEmail: ADMIN_EMAIL }}>
      {children}
    </AdminContext.Provider>
  )
}

export const useAdmin = () => {
  const ctx = useContext(AdminContext)
  if (!ctx) throw new Error('useAdmin must be used within AdminProvider')
  return ctx
}
