import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Save, Plus, Trash2, ChevronDown, ChevronUp } from 'lucide-react'
import AdminLayout from '../../components/admin/AdminLayout'
import { fetchPackages, updatePackage } from '../../lib/packagesService'
import toast from '../../lib/toast'

const inputStyle = {
  width: '100%', boxSizing: 'border-box',
  background: 'rgba(255,255,255,0.05)',
  border: '1px solid rgba(255,255,255,0.12)',
  borderRadius: 8, padding: '10px 14px',
  color: '#fff', fontSize: 13,
  fontFamily: "'Poppins', sans-serif", outline: 'none',
}

const labelStyle = {
  display: 'block', color: 'rgba(255,255,255,0.45)',
  fontSize: 11, letterSpacing: '0.12em',
  textTransform: 'uppercase', marginBottom: 6,
}

const accentByName = {
  Basic:   { color: '#6B7280', bg: 'rgba(107,114,128,0.12)', border: 'rgba(107,114,128,0.3)' },
  Classic: { color: '#B7875A', bg: 'rgba(183,135,90,0.12)',  border: 'rgba(183,135,90,0.3)' },
  Premium: { color: '#9CA3AF', bg: 'rgba(156,163,175,0.12)', border: 'rgba(156,163,175,0.3)' },
}

const fallbackAccent = { color: '#B7875A', bg: 'rgba(183,135,90,0.12)', border: 'rgba(183,135,90,0.3)' }

export default function AdminPackages() {
  const [packages, setPackages] = useState([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [expandedId, setExpandedId] = useState(null)

  useEffect(() => {
    loadPackages()
  }, [])

  const loadPackages = async () => {
    setLoading(true)
    try {
      const data = await fetchPackages()
      setPackages(data)
      if (data.length > 0) setExpandedId(data[0].id)
    } catch (err) {
      toast.error('Failed to load packages')
    } finally {
      setLoading(false)
    }
  }

  const update = (id, key, val) => {
    setPackages(prev => prev.map(p => p.id === id ? { ...p, [key]: val } : p))
  }

  const updateHighlight = (pkgId, idx, val) => {
    setPackages(prev => prev.map(p => {
      if (p.id !== pkgId) return p
      const h = [...(p.feature_highlights || [])]
      h[idx] = val
      return { ...p, feature_highlights: h }
    }))
  }

  const addHighlight = (pkgId) => {
    setPackages(prev => prev.map(p =>
      p.id === pkgId
        ? { ...p, feature_highlights: [...(p.feature_highlights || []), ''] }
        : p
    ))
  }

  const removeHighlight = (pkgId, idx) => {
    setPackages(prev => prev.map(p =>
      p.id === pkgId
        ? { ...p, feature_highlights: (p.feature_highlights || []).filter((_, i) => i !== idx) }
        : p
    ))
  }

  const handleSave = async () => {
    setSaving(true)
    try {
      await Promise.all(packages.map(pkg =>
        updatePackage(pkg.id, {
          name: pkg.name,
          badge: pkg.badge || '',
          tagline: pkg.tagline,
          price: pkg.price,
          feature_highlights: pkg.feature_highlights || [],
        })
      ))
      toast.success('All packages saved')
    } catch (err) {
      toast.error(err.message || 'Save failed')
    } finally {
      setSaving(false)
    }
  }

  return (
    <AdminLayout>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 28 }}>
        <div>
          <h1 style={{ color: '#fff', fontFamily: "'Montserrat', sans-serif", fontSize: 24, fontWeight: 800, margin: '0 0 4px' }}>
            Packages
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.35)', fontSize: 13, margin: 0 }}>
            Edit pricing, taglines and feature highlights for each package
          </p>
        </div>
        <button
          onClick={handleSave}
          disabled={saving || loading}
          style={{
            display: 'flex', alignItems: 'center', gap: 8,
            padding: '10px 20px',
            background: 'linear-gradient(135deg, #B7875A, #D9B08C)',
            border: 'none', borderRadius: 10, color: '#fff',
            cursor: saving ? 'not-allowed' : 'pointer', fontSize: 13, fontWeight: 600,
            fontFamily: "'Poppins', sans-serif", opacity: saving ? 0.7 : 1,
          }}
        >
          <Save size={15} /> {saving ? 'Saving…' : 'Save Changes'}
        </button>
      </div>

      {loading && (
        <div style={{ textAlign: 'center', padding: 40, color: 'rgba(255,255,255,0.35)', fontSize: 13 }}>
          Loading packages…
        </div>
      )}

      {!loading && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {packages.map(pkg => {
            const ac = accentByName[pkg.name] || fallbackAccent
            const isOpen = expandedId === pkg.id
            return (
              <motion.div
                key={pkg.id}
                style={{
                  background: '#111109',
                  border: `1px solid ${isOpen ? ac.border : 'rgba(255,255,255,0.08)'}`,
                  borderRadius: 14, overflow: 'hidden', transition: 'border-color 0.2s',
                }}
              >
                {/* Header row */}
                <button
                  onClick={() => setExpandedId(isOpen ? null : pkg.id)}
                  style={{
                    width: '100%', display: 'flex', alignItems: 'center',
                    gap: 16, padding: '18px 22px',
                    background: 'none', border: 'none', cursor: 'pointer', textAlign: 'left',
                  }}
                >
                  <div style={{
                    width: 40, height: 40, borderRadius: 10,
                    background: ac.bg, border: `1px solid ${ac.border}`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                  }}>
                    <span style={{ color: ac.color, fontWeight: 800, fontSize: 14, fontFamily: "'Montserrat', sans-serif" }}>
                      {(pkg.name || '?')[0]}
                    </span>
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ color: '#fff', fontWeight: 700, fontSize: 15, fontFamily: "'Montserrat', sans-serif" }}>
                      {pkg.name} Package
                      {pkg.badge && (
                        <span style={{ marginLeft: 10, fontSize: 10, background: ac.bg, border: `1px solid ${ac.border}`, color: ac.color, padding: '2px 8px', borderRadius: 20, letterSpacing: '0.1em', verticalAlign: 'middle' }}>
                          {pkg.badge}
                        </span>
                      )}
                    </div>
                    <div style={{ color: 'rgba(255,255,255,0.35)', fontSize: 12, marginTop: 2 }}>{pkg.price}</div>
                  </div>
                  {isOpen ? <ChevronUp size={16} color="rgba(255,255,255,0.4)" /> : <ChevronDown size={16} color="rgba(255,255,255,0.4)" />}
                </button>

                {/* Expanded form */}
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      style={{ overflow: 'hidden' }}
                    >
                      <div style={{ padding: '4px 22px 24px', borderTop: `1px solid ${ac.border}` }}>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginTop: 20 }}>
                          <div>
                            <label style={labelStyle}>Package Name</label>
                            <input style={inputStyle} value={pkg.name || ''}
                              onChange={e => update(pkg.id, 'name', e.target.value)} />
                          </div>
                          <div>
                            <label style={labelStyle}>Badge (optional)</label>
                            <input style={inputStyle} value={pkg.badge || ''}
                              placeholder="Most Popular"
                              onChange={e => update(pkg.id, 'badge', e.target.value)} />
                          </div>
                          <div>
                            <label style={labelStyle}>Tagline</label>
                            <input style={inputStyle} value={pkg.tagline || ''}
                              onChange={e => update(pkg.id, 'tagline', e.target.value)} />
                          </div>
                          <div>
                            <label style={labelStyle}>Price</label>
                            <input style={inputStyle} value={pkg.price || ''}
                              placeholder="Starting from ₹1,599/sq ft"
                              onChange={e => update(pkg.id, 'price', e.target.value)} />
                          </div>
                        </div>

                        {/* Highlights */}
                        <div style={{ marginTop: 20 }}>
                          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
                            <label style={{ ...labelStyle, marginBottom: 0 }}>Feature Highlights</label>
                            <button
                              onClick={() => addHighlight(pkg.id)}
                              style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '5px 12px', background: ac.bg, border: `1px solid ${ac.border}`, borderRadius: 7, color: ac.color, cursor: 'pointer', fontSize: 12, fontFamily: "'Poppins', sans-serif" }}
                            >
                              <Plus size={12} /> Add
                            </button>
                          </div>
                          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                            {(pkg.feature_highlights || []).map((h, idx) => (
                              <div key={idx} style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                                <input
                                  style={{ ...inputStyle, flex: 1 }}
                                  value={h}
                                  onChange={e => updateHighlight(pkg.id, idx, e.target.value)}
                                  placeholder={`Feature ${idx + 1}`}
                                />
                                <button
                                  onClick={() => removeHighlight(pkg.id, idx)}
                                  style={{ padding: '9px 10px', background: 'transparent', border: '1px solid rgba(220,38,38,0.2)', borderRadius: 8, color: 'rgba(220,38,38,0.6)', cursor: 'pointer', flexShrink: 0 }}
                                >
                                  <Trash2 size={13} />
                                </button>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )
          })}
        </div>
      )}
    </AdminLayout>
  )
}
