import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Save, Plus, Trash2, ChevronDown, ChevronUp } from 'lucide-react'
import AdminLayout from '../../components/admin/AdminLayout'
import {
  fetchComparisonRows, upsertComparisonRow, deleteComparisonRow,
} from '../../lib/packagesService'
import { comparisonTable as localTable } from '../../data/packagesData'
import toast from '../../lib/toast'

// ─── shared styles ────────────────────────────────────────────────────────────
const iS = {
  width: '100%', boxSizing: 'border-box',
  background: 'rgba(255,255,255,0.05)',
  border: '1px solid rgba(255,255,255,0.12)',
  borderRadius: 8, padding: '9px 13px',
  color: '#fff', fontSize: 13,
  fontFamily: "'Poppins', sans-serif", outline: 'none',
}
const lS = {
  display: 'block', color: 'rgba(255,255,255,0.45)',
  fontSize: 11, letterSpacing: '0.12em',
  textTransform: 'uppercase', marginBottom: 5,
}

// Build flat list from local data
function buildLocalRows() {
  let catOrder = 0
  const rows = []
  localTable.forEach(section => {
    section.rows.forEach((row, ri) => {
      rows.push({
        id: `local-${catOrder}-${ri}`,
        category: section.category,
        category_order: catOrder,
        sort_order: ri,
        material: row.material,
        basic: row.basic,
        classic: row.classic,
        premium: row.premium,
        _isLocal: true,
      })
    })
    catOrder++
  })
  return rows
}

// Group flat rows into [{category, rows:[]}]
function groupRows(flatRows) {
  const map = new Map()
  flatRows.forEach(r => {
    if (!map.has(r.category)) map.set(r.category, { category: r.category, category_order: r.category_order, rows: [] })
    map.get(r.category).rows.push(r)
  })
  return [...map.values()].sort((a, b) => a.category_order - b.category_order)
}

// ─── component ───────────────────────────────────────────────────────────────
export default function AdminPackages() {
  const [compRows, setCompRows]     = useState(buildLocalRows())
  const [loading, setLoading]       = useState(true)
  const [saving, setSaving]         = useState(false)
  const [expandedCat, setExpandedCat] = useState(null)

  useEffect(() => { loadAll() }, [])

  const loadAll = async () => {
    setLoading(true)
    try {
      const dbRows = await fetchComparisonRows().catch(() => [])
      if (dbRows.length > 0) {
        setCompRows(dbRows)
        setExpandedCat(dbRows[0]?.category)
      } else {
        const local = buildLocalRows()
        setCompRows(local)
        setExpandedCat(local[0]?.category)
      }
    } catch {
      toast.error('Failed to load comparison table')
    } finally {
      setLoading(false)
    }
  }

  // ── row helpers
  const updateRow = (rowId, key, val) =>
    setCompRows(prev => prev.map(r => r.id === rowId ? { ...r, [key]: val } : r))

  const addRow = (category, category_order) => {
    const catRows = compRows.filter(r => r.category === category)
    setCompRows(prev => [...prev, {
      id: `new-${Date.now()}`,
      category,
      category_order,
      sort_order: catRows.length,
      material: '', basic: '', classic: '', premium: '',
      _isNew: true,
    }])
  }

  const removeRow = async (row) => {
    if (!row._isLocal && !row._isNew) {
      try {
        await deleteComparisonRow(row.id)
        toast.success('Row deleted')
      } catch (e) {
        toast.error(e.message)
        return
      }
    }
    setCompRows(prev => prev.filter(r => r.id !== row.id))
  }

  // ── save
  const handleSave = async () => {
    setSaving(true)
    try {
      await Promise.all(
        compRows
          .filter(r => !r._isLocal)
          .map(r => upsertComparisonRow({
            id:             r._isNew ? undefined : r.id,
            category:       r.category,
            category_order: r.category_order,
            sort_order:     r.sort_order,
            material:       r.material,
            basic:          r.basic,
            classic:        r.classic,
            premium:        r.premium,
          }))
      )
      toast.success('Comparison table saved')
      loadAll()
    } catch (e) {
      toast.error(e.message || 'Save failed')
    } finally {
      setSaving(false)
    }
  }

  const grouped = groupRows(compRows)

  return (
    <AdminLayout>
      {/* top bar */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 }}>
        <div>
          <h1 style={{ color: '#fff', fontFamily: "'Montserrat', sans-serif", fontSize: 24, fontWeight: 800, margin: '0 0 4px' }}>
            Packages — Materials Table
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.35)', fontSize: 13, margin: 0 }}>
            Edit, add or remove rows in the materials comparison table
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
            cursor: saving ? 'not-allowed' : 'pointer',
            fontSize: 13, fontWeight: 600,
            fontFamily: "'Poppins', sans-serif", opacity: saving ? 0.7 : 1,
          }}
        >
          <Save size={15} /> {saving ? 'Saving…' : 'Save Changes'}
        </button>
      </div>

      {loading && (
        <div style={{ textAlign: 'center', padding: 40, color: 'rgba(255,255,255,0.35)', fontSize: 13 }}>
          Loading…
        </div>
      )}

      {!loading && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <p style={{ color: 'rgba(255,255,255,0.35)', fontSize: 12, margin: '0 0 8px' }}>
            Changes are saved to the database when you click Save Changes.
          </p>

          {grouped.map(section => {
            const isOpen = expandedCat === section.category
            return (
              <motion.div
                key={section.category}
                style={{ background: '#111109', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 14, overflow: 'hidden' }}
              >
                {/* Section header */}
                <button
                  onClick={() => setExpandedCat(isOpen ? null : section.category)}
                  style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 20px', background: 'none', border: 'none', cursor: 'pointer', textAlign: 'left' }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#C0392B', flexShrink: 0 }} />
                    <span style={{ color: '#fff', fontWeight: 700, fontSize: 14, fontFamily: "'Montserrat', sans-serif", letterSpacing: '0.04em' }}>
                      {section.category}
                    </span>
                    <span style={{ color: 'rgba(255,255,255,0.3)', fontSize: 12 }}>({section.rows.length} rows)</span>
                  </div>
                  {isOpen
                    ? <ChevronUp size={15} color="rgba(255,255,255,0.4)" />
                    : <ChevronDown size={15} color="rgba(255,255,255,0.4)" />}
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.22 }}
                      style={{ overflow: 'hidden' }}
                    >
                      <div style={{ padding: '0 16px 16px', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
                        {/* Column headers */}
                        <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr 1fr 1fr 36px', gap: 8, padding: '10px 0 6px' }}>
                          {['Material', 'Basic', 'Classic', 'Premium', ''].map((h, i) => (
                            <div key={i} style={{ color: 'rgba(255,255,255,0.35)', fontSize: 10, letterSpacing: '0.1em', textTransform: 'uppercase', fontWeight: 600 }}>{h}</div>
                          ))}
                        </div>

                        {/* Data rows */}
                        {section.rows.map(row => (
                          <div key={row.id} style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr 1fr 1fr 36px', gap: 8, marginBottom: 8 }}>
                            <input style={{ ...iS, fontSize: 12 }} value={row.material || ''} onChange={e => updateRow(row.id, 'material', e.target.value)} placeholder="Material name" />
                            <input style={{ ...iS, fontSize: 12 }} value={row.basic    || ''} onChange={e => updateRow(row.id, 'basic',    e.target.value)} placeholder="Basic spec" />
                            <input style={{ ...iS, fontSize: 12 }} value={row.classic  || ''} onChange={e => updateRow(row.id, 'classic',  e.target.value)} placeholder="Classic spec" />
                            <input style={{ ...iS, fontSize: 12 }} value={row.premium  || ''} onChange={e => updateRow(row.id, 'premium',  e.target.value)} placeholder="Premium spec" />
                            <button
                              onClick={() => removeRow(row)}
                              style={{ padding: '8px', background: 'transparent', border: '1px solid rgba(220,38,38,0.2)', borderRadius: 8, color: 'rgba(220,38,38,0.6)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                            >
                              <Trash2 size={13} />
                            </button>
                          </div>
                        ))}

                        {/* Add row */}
                        <button
                          onClick={() => addRow(section.category, section.category_order)}
                          style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 8, padding: '7px 14px', background: 'rgba(183,135,90,0.1)', border: '1px solid rgba(183,135,90,0.25)', borderRadius: 8, color: '#D9B08C', cursor: 'pointer', fontSize: 12, fontFamily: "'Poppins', sans-serif" }}
                        >
                          <Plus size={13} /> Add Row
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )
          })}

          {/* Add new category */}
          <button
            onClick={() => {
              const catName = prompt('New category name:')
              if (!catName) return
              const maxOrder = Math.max(0, ...grouped.map(g => g.category_order)) + 1
              addRow(catName, maxOrder)
              setExpandedCat(catName)
            }}
            style={{ display: 'flex', alignItems: 'center', gap: 7, padding: '10px 18px', background: 'rgba(183,135,90,0.08)', border: '1px dashed rgba(183,135,90,0.3)', borderRadius: 12, color: '#D9B08C', cursor: 'pointer', fontSize: 13, fontWeight: 600, fontFamily: "'Poppins', sans-serif", alignSelf: 'flex-start' }}
          >
            <Plus size={14} /> Add Category
          </button>
        </div>
      )}
    </AdminLayout>
  )
}
