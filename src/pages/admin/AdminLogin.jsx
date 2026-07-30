import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Mail, Lock, Eye, EyeOff, ShieldCheck, AlertCircle } from 'lucide-react'
import { useAdmin } from '../../contexts/AdminContext'

export default function AdminLogin() {
  const { login } = useAdmin()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    await new Promise(r => setTimeout(r, 600)) // slight delay for UX
    const result = login(email, password)
    setLoading(false)
    if (result.success) {
      navigate('/admin/dashboard')
    } else {
      setError(result.error)
    }
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: 'radial-gradient(ellipse at 50% 30%, #1c160a 0%, #0d0c08 60%, #080808 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 20,
      fontFamily: "'Poppins', sans-serif",
    }}>
      {/* Top/bottom gold lines */}
      <div style={{ position: 'fixed', top: 0, left: 0, right: 0, height: 2, background: 'linear-gradient(90deg, transparent, #B7875A, #D9B08C, #B7875A, transparent)' }} />
      <div style={{ position: 'fixed', bottom: 0, left: 0, right: 0, height: 2, background: 'linear-gradient(90deg, transparent, #B7875A, #D9B08C, #B7875A, transparent)' }} />

      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        style={{
          background: '#111109',
          border: '1px solid rgba(183,135,90,0.25)',
          borderRadius: 20,
          padding: '48px 44px',
          width: '100%',
          maxWidth: 440,
          boxShadow: '0 40px 80px rgba(0,0,0,0.5)',
        }}
      >
        {/* Logo / brand */}
        <div style={{ textAlign: 'center', marginBottom: 36 }}>
          <img
            src="/logo-removebg-preview.png"
            alt="Buildtecture"
            style={{ height: 64, width: 'auto', objectFit: 'contain', margin: '0 auto 16px', display: 'block' }}
          />
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, marginBottom: 6 }}>
            <ShieldCheck size={18} color="#B7875A" />
            <span style={{ color: '#B7875A', fontSize: 12, letterSpacing: '0.2em', textTransform: 'uppercase', fontWeight: 500 }}>
              Admin Portal
            </span>
          </div>
          <h1 style={{ color: '#fff', fontSize: 24, fontWeight: 700, margin: 0, fontFamily: "'Montserrat', sans-serif" }}>
            Sign In
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.35)', fontSize: 13, marginTop: 6 }}>
            Restricted to authorised personnel only
          </p>
        </div>

        {/* Divider */}
        <div style={{ height: 1, background: 'linear-gradient(90deg, transparent, rgba(183,135,90,0.3), transparent)', marginBottom: 32 }} />

        {/* Error */}
        {error && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            style={{
              display: 'flex', alignItems: 'center', gap: 10,
              background: 'rgba(220,38,38,0.1)', border: '1px solid rgba(220,38,38,0.3)',
              borderRadius: 10, padding: '12px 16px', marginBottom: 20,
              color: '#fca5a5', fontSize: 13,
            }}
          >
            <AlertCircle size={16} />
            {error}
          </motion.div>
        )}

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          {/* Email */}
          <div>
            <label style={{ display: 'block', color: 'rgba(255,255,255,0.5)', fontSize: 12, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 8 }}>
              Email
            </label>
            <div style={{ position: 'relative' }}>
              <Mail size={16} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: 'rgba(183,135,90,0.6)' }} />
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="info@buildtecture.in"
                required
                style={{
                  width: '100%', boxSizing: 'border-box',
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid rgba(183,135,90,0.2)',
                  borderRadius: 10, padding: '12px 14px 12px 40px',
                  color: '#fff', fontSize: 14, outline: 'none',
                  fontFamily: "'Poppins', sans-serif",
                  transition: 'border-color 0.2s',
                }}
                onFocus={e => e.target.style.borderColor = 'rgba(183,135,90,0.6)'}
                onBlur={e => e.target.style.borderColor = 'rgba(183,135,90,0.2)'}
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label style={{ display: 'block', color: 'rgba(255,255,255,0.5)', fontSize: 12, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 8 }}>
              Password
            </label>
            <div style={{ position: 'relative' }}>
              <Lock size={16} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: 'rgba(183,135,90,0.6)' }} />
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="••••••••••••"
                required
                style={{
                  width: '100%', boxSizing: 'border-box',
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid rgba(183,135,90,0.2)',
                  borderRadius: 10, padding: '12px 44px 12px 40px',
                  color: '#fff', fontSize: 14, outline: 'none',
                  fontFamily: "'Poppins', sans-serif",
                  transition: 'border-color 0.2s',
                }}
                onFocus={e => e.target.style.borderColor = 'rgba(183,135,90,0.6)'}
                onBlur={e => e.target.style.borderColor = 'rgba(183,135,90,0.2)'}
              />
              <button
                type="button"
                onClick={() => setShowPassword(p => !p)}
                style={{ position: 'absolute', right: 14, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: 'rgba(255,255,255,0.4)', padding: 0 }}
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          {/* Submit */}
          <motion.button
            type="submit"
            disabled={loading}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            style={{
              marginTop: 8,
              background: loading ? 'rgba(183,135,90,0.4)' : 'linear-gradient(135deg, #B7875A, #D9B08C)',
              color: '#fff', border: 'none', borderRadius: 10,
              padding: '14px', fontFamily: "'Montserrat', sans-serif",
              fontWeight: 700, fontSize: 14, cursor: loading ? 'not-allowed' : 'pointer',
              letterSpacing: '0.05em', boxShadow: '0 4px 20px rgba(183,135,90,0.3)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
            }}
          >
            {loading ? (
              <><div style={{ width: 16, height: 16, border: '2px solid rgba(255,255,255,0.4)', borderTopColor: '#fff', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} /> Signing In...</>
            ) : (
              <><ShieldCheck size={16} /> Access Admin Panel</>
            )}
          </motion.button>
        </form>

        <p style={{ textAlign: 'center', color: 'rgba(255,255,255,0.2)', fontSize: 11, marginTop: 24, letterSpacing: '0.05em' }}>
          Access restricted to info@buildtecture.in only
        </p>
      </motion.div>

      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  )
}
