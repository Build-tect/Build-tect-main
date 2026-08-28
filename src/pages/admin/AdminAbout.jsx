import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Save, Edit2, User, Plus, Trash2 } from 'lucide-react'
import AdminLayout from '../../components/admin/AdminLayout'
import {
  fetchTeamMembers,
  updateTeamMember,
  createTeamMember,
  deleteTeamMember,
  uploadTeamPhoto,
} from '../../lib/teamService'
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
  display: 'block', color: 'rgba(255,255,255,0.45)', fontSize: 11,
  letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 6,
}

const emptyMember = { name: '', role: '', image: '', bio: '', quote: '', display_order: 99 }

export default function AdminAbout() {
  const [team, setTeam] = useState([])
  const [loading, setLoading] = useState(true)
  const [editingId, setEditingId] = useState(null)
  const [savingId, setSavingId] = useState(null)
  const [isAdding, setIsAdding] = useState(false)
  const [newMember, setNewMember] = useState(emptyMember)
  const [newPhotoFile, setNewPhotoFile] = useState(null)
  const [editPhotoFiles, setEditPhotoFiles] = useState({})
  const [deleteConfirm, setDeleteConfirm] = useState(null)

  useEffect(() => { load() }, [])

  const load = async () => {
    setLoading(true)
    try {
      const data = await fetchTeamMembers()
      setTeam(data)
    } catch {
      toast.error('Failed to load team members')
    } finally {
      setLoading(false)
    }
  }

  const updateField = (id, key, val) =>
    setTeam(prev => prev.map(m => m.id === id ? { ...m, [key]: val } : m))

  const handleSave = async (member) => {
    setSavingId(member.id)
    try {
      // Find original image URL before any edits (to clean up storage if replaced)
      const original = team.find(m => m.id === member.id)
      const oldImageUrl = original?.image || ''

      let imageUrl = member.image
      const photoFile = editPhotoFiles[member.id]
      if (photoFile) {
        imageUrl = await uploadTeamPhoto(photoFile)
        setEditPhotoFiles(prev => { const n = { ...prev }; delete n[member.id]; return n })
      }
      const payload = {
        name: member.name, role: member.role,
        image: imageUrl, bio: member.bio,
        quote: member.quote, display_order: member.display_order,
      }
      const updated = await updateTeamMember(member.id, payload, oldImageUrl)
      setTeam(prev => prev.map(m => m.id === updated.id ? updated : m))
      toast.success('Saved')
      setEditingId(null)
    } catch (err) {
      toast.error(err.message || 'Save failed')
    } finally {
      setSavingId(null)
    }
  }

  const handleAdd = async () => {
    if (!newMember.name.trim()) { toast.error('Name is required'); return }
    setSavingId('new')
    try {
      let imageUrl = newMember.image
      if (newPhotoFile) imageUrl = await uploadTeamPhoto(newPhotoFile)
      const created = await createTeamMember({ ...newMember, image: imageUrl })
      setTeam(prev => [...prev, created])
      setNewMember(emptyMember)
      setNewPhotoFile(null)
      setIsAdding(false)
      toast.success('Team member added')
    } catch (err) {
      toast.error(err.message || 'Add failed')
    } finally {
      setSavingId(null)
    }
  }

  const handleDelete = async (id) => {
    const member = team.find(m => m.id === id)
    try {
      await deleteTeamMember(id, member?.image || '')
      setTeam(prev => prev.filter(m => m.id !== id))
      toast.success('Deleted')
    } catch (err) {
      toast.error(err.message || 'Delete failed')
    } finally {
      setDeleteConfirm(null)
    }
  }

  return (
    <AdminLayout>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 28 }}>
        <div>
          <h1 style={{ color: '#fff', fontFamily: "'Montserrat', sans-serif", fontSize: 24, fontWeight: 800, margin: '0 0 4px' }}>
            About — Team Members
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.35)', fontSize: 13, margin: 0 }}>
            {loading ? 'Loading…' : `${team.length} members`}
          </p>
        </div>
        {!isAdding && (
          <button
            onClick={() => setIsAdding(true)}
            style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '10px 20px', background: 'linear-gradient(135deg, #B7875A, #D9B08C)', border: 'none', borderRadius: 10, color: '#fff', cursor: 'pointer', fontSize: 13, fontWeight: 600, fontFamily: "'Poppins', sans-serif" }}
          >
            <Plus size={15} /> Add Member
          </button>
        )}
      </div>

      {/* Add new member form */}
      {isAdding && (
        <motion.div
          initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
          style={{ background: '#111109', border: '1px solid rgba(183,135,90,0.3)', borderRadius: 14, padding: 24, marginBottom: 24 }}
        >
          <h3 style={{ color: '#B7875A', fontSize: 14, fontWeight: 600, marginBottom: 16 }}>New Team Member</h3>
          <MemberForm
            member={newMember}
            onChange={(k, v) => setNewMember(m => ({ ...m, [k]: v }))}
            onPhotoFile={f => setNewPhotoFile(f)}
            photoFile={newPhotoFile}
            onSave={handleAdd}
            onCancel={() => { setIsAdding(false); setNewMember(emptyMember); setNewPhotoFile(null) }}
            saving={savingId === 'new'}
          />
        </motion.div>
      )}

      {loading ? (
        <div style={{ textAlign: 'center', padding: 40, color: 'rgba(255,255,255,0.35)', fontSize: 13 }}>Loading…</div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 16 }}>
          {team.map((member, i) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}
              style={{ background: '#111109', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 14, overflow: 'hidden' }}
            >
              {/* Card header */}
              <div style={{ padding: '20px 20px 16px', borderBottom: '1px solid rgba(255,255,255,0.06)', display: 'flex', alignItems: 'center', gap: 14 }}>
                <div style={{ width: 52, height: 52, borderRadius: '50%', overflow: 'hidden', flexShrink: 0, background: '#1a1a18', border: '2px solid rgba(183,135,90,0.3)' }}>
                  {member.image
                    ? <img src={member.image} alt={member.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    : <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><User size={22} color="rgba(255,255,255,0.3)" /></div>
                  }
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ color: '#fff', fontWeight: 600, fontSize: 14, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{member.name || 'New Member'}</div>
                  <div style={{ color: 'rgba(255,255,255,0.35)', fontSize: 12, marginTop: 2 }}>{member.role}</div>
                </div>
                <div style={{ display: 'flex', gap: 6 }}>
                  <button
                    onClick={() => setEditingId(editingId === member.id ? null : member.id)}
                    style={{ padding: '6px 12px', background: editingId === member.id ? 'rgba(183,135,90,0.2)' : 'transparent', border: `1px solid ${editingId === member.id ? 'rgba(183,135,90,0.4)' : 'rgba(255,255,255,0.12)'}`, borderRadius: 8, color: editingId === member.id ? '#B7875A' : 'rgba(255,255,255,0.45)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, fontFamily: "'Poppins', sans-serif" }}
                  >
                    <Edit2 size={12} /> {editingId === member.id ? 'Close' : 'Edit'}
                  </button>
                  {deleteConfirm === member.id ? (
                    <div style={{ display: 'flex', gap: 4 }}>
                      <button onClick={() => handleDelete(member.id)} style={{ padding: '6px 10px', background: 'rgba(220,38,38,0.15)', border: '1px solid rgba(220,38,38,0.3)', borderRadius: 8, color: '#fca5a5', cursor: 'pointer', fontSize: 11, fontFamily: "'Poppins', sans-serif" }}>Yes</button>
                      <button onClick={() => setDeleteConfirm(null)} style={{ padding: '6px 10px', background: 'transparent', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8, color: 'rgba(255,255,255,0.4)', cursor: 'pointer', fontSize: 11, fontFamily: "'Poppins', sans-serif" }}>No</button>
                    </div>
                  ) : (
                    <button onClick={() => setDeleteConfirm(member.id)} style={{ padding: '6px 8px', background: 'transparent', border: '1px solid rgba(220,38,38,0.2)', borderRadius: 8, color: 'rgba(220,38,38,0.5)', cursor: 'pointer' }}>
                      <Trash2 size={12} />
                    </button>
                  )}
                </div>
              </div>

              {/* Edit form */}
              {editingId === member.id && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ padding: 20 }}>
                  <MemberForm
                    member={member}
                    onChange={(k, v) => updateField(member.id, k, v)}
                    onPhotoFile={f => setEditPhotoFiles(prev => ({ ...prev, [member.id]: f }))}
                    photoFile={editPhotoFiles[member.id]}
                    onSave={() => handleSave(member)}
                    onCancel={() => setEditingId(null)}
                    saving={savingId === member.id}
                  />
                </motion.div>
              )}

              {/* Read-only preview */}
              {editingId !== member.id && (
                <div style={{ padding: '14px 20px 18px' }}>
                  <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: 12, lineHeight: 1.6, margin: '0 0 10px' }}>{member.bio}</p>
                  {member.quote && <p style={{ color: 'rgba(183,135,90,0.7)', fontSize: 11, fontStyle: 'italic', margin: 0 }}>"{member.quote}"</p>}
                </div>
              )}
            </motion.div>
          ))}
        </div>
      )}
    </AdminLayout>
  )
}

function MemberForm({ member, onChange, onPhotoFile, photoFile, onSave, onCancel, saving }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <div>
        <label style={labelStyle}>Full Name</label>
        <input style={inputStyle} value={member.name || ''} onChange={e => onChange('name', e.target.value)} />
      </div>
      <div>
        <label style={labelStyle}>Role / Designation</label>
        <input style={inputStyle} value={member.role || ''} onChange={e => onChange('role', e.target.value)} />
      </div>
      <div>
        <label style={labelStyle}>Photo</label>
        {(photoFile ? URL.createObjectURL(photoFile) : member.image) && (
          <div style={{ marginBottom: 8, width: 64, height: 64, borderRadius: '50%', overflow: 'hidden', border: '2px solid rgba(183,135,90,0.3)' }}>
            <img src={photoFile ? URL.createObjectURL(photoFile) : member.image} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
        )}
        <input
          type="file" accept="image/*"
          onChange={e => onPhotoFile(e.target.files[0] || null)}
          style={{ ...inputStyle, padding: '8px 14px', cursor: 'pointer' }}
        />
        <p style={{ color: 'rgba(255,255,255,0.25)', fontSize: 11, margin: '4px 0 0' }}>Or paste an image URL below</p>
        <input style={{ ...inputStyle, marginTop: 6 }} value={member.image || ''} onChange={e => onChange('image', e.target.value)} placeholder="https://…" />
      </div>
      <div>
        <label style={labelStyle}>Bio</label>
        <textarea style={{ ...inputStyle, minHeight: 68, resize: 'vertical' }} value={member.bio || ''} onChange={e => onChange('bio', e.target.value)} />
      </div>
      <div>
        <label style={labelStyle}>Quote</label>
        <textarea style={{ ...inputStyle, minHeight: 60, resize: 'vertical' }} value={member.quote || ''} onChange={e => onChange('quote', e.target.value)} />
      </div>
      <div style={{ display: 'flex', gap: 10 }}>
        <button
          onClick={onCancel}
          disabled={saving}
          style={{ flex: 1, padding: '10px', background: 'transparent', border: '1px solid rgba(255,255,255,0.12)', borderRadius: 8, color: 'rgba(255,255,255,0.4)', cursor: 'pointer', fontSize: 13, fontFamily: "'Poppins', sans-serif" }}
        >
          Cancel
        </button>
        <button
          onClick={onSave}
          disabled={saving}
          style={{ flex: 2, padding: '10px', background: 'linear-gradient(135deg, #B7875A, #D9B08C)', border: 'none', borderRadius: 8, color: '#fff', cursor: saving ? 'not-allowed' : 'pointer', fontSize: 13, fontWeight: 600, fontFamily: "'Poppins', sans-serif", display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, opacity: saving ? 0.7 : 1 }}
        >
          <Save size={14} /> {saving ? 'Saving…' : 'Save Member'}
        </button>
      </div>
    </div>
  )
}
