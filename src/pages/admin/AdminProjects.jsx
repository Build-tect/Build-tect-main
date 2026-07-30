import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Edit2, Trash2, Save, Eye, Upload, X, FileText } from 'lucide-react'
import AdminLayout from '../../components/admin/AdminLayout'
import {
  fetchProjects,
  createProject,
  updateProject,
  deleteProject,
  uploadProjectImages,
  uploadProjectPdf,
} from '../../lib/projectsService'
import toast from '../../lib/toast'

const emptyProject = {
  title: '', category: 'Residential', location: '', year: '',
  client_name: '', size: '', duration: '', project_images: [],
  overview: '', challenge: '', solution: '', results: [],
  pdf_url: '', recognition: '',
}

const inputStyle = {
  width: '100%', boxSizing: 'border-box',
  background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.12)',
  borderRadius: 8, padding: '10px 14px', color: '#fff', fontSize: 13,
  fontFamily: "'Poppins', sans-serif", outline: 'none',
}
const labelStyle = {
  display: 'block', color: 'rgba(255,255,255,0.45)', fontSize: 11,
  letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 6,
}

function Field({ label, children }) {
  return (
    <div style={{ marginBottom: 16 }}>
      <label style={labelStyle}>{label}</label>
      {children}
    </div>
  )
}

function ProjectForm({ project, onSave, onCancel }) {
  const [form, setForm] = useState({
    ...emptyProject,
    ...project,
    // Normalize DB field names vs local names
    client_name: project.client_name || project.client || '',
    project_images: project.project_images || project.images || [],
    pdf_url: project.pdf_url || project.pdf || '',
    results: Array.isArray(project.results) ? project.results : [],
  })
  const [resultsText, setResultsText] = useState(
    (form.results || []).join('\n')
  )
  const [saving, setSaving] = useState(false)
  const [newImageFiles, setNewImageFiles] = useState([])
  const [newPdfFile, setNewPdfFile] = useState(null)
  const [newImagePreviews, setNewImagePreviews] = useState([])
  const imageInputRef = useRef(null)
  const pdfInputRef = useRef(null)

  const set = (key, val) => setForm(f => ({ ...f, [key]: val }))

  const handleImageFiles = (files) => {
    const valid = Array.from(files).filter(f => f.type.startsWith('image/'))
    if (!valid.length) return
    setNewImageFiles(prev => [...prev, ...valid])
    const readers = valid.map(f => new Promise(res => {
      const r = new FileReader()
      r.onload = e => res(e.target.result)
      r.readAsDataURL(f)
    }))
    Promise.all(readers).then(urls =>
      setNewImagePreviews(prev => [...prev, ...urls])
    )
  }

  const removeExistingImage = (idx) => {
    set('project_images', form.project_images.filter((_, i) => i !== idx))
  }

  const removeNewImage = (idx) => {
    setNewImageFiles(prev => prev.filter((_, i) => i !== idx))
    setNewImagePreviews(prev => prev.filter((_, i) => i !== idx))
  }

  const handleSave = async () => {
    if (!form.title.trim()) { toast.error('Project title is required'); return }
    setSaving(true)
    try {
      let imageUrls = [...form.project_images]
      if (newImageFiles.length) {
        const uploaded = await uploadProjectImages(newImageFiles)
        imageUrls = [...imageUrls, ...uploaded]
      }

      let pdfUrl = form.pdf_url
      if (newPdfFile) {
        pdfUrl = await uploadProjectPdf(newPdfFile)
      }

      const payload = {
        title: form.title,
        client_name: form.client_name,
        category: form.category,
        location: form.location,
        year: form.year,
        size: form.size,
        duration: form.duration,
        project_images: imageUrls,
        overview: form.overview,
        challenge: form.challenge,
        solution: form.solution,
        results: resultsText.split('\n').map(s => s.trim()).filter(Boolean),
        pdf_url: pdfUrl,
        recognition: form.recognition,
        slug: form.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''),
      }

      onSave(payload)
    } catch (err) {
      toast.error(err.message || 'Save failed')
      setSaving(false)
    }
  }

  const thumbStyle = {
    position: 'relative', width: 80, height: 70, borderRadius: 8,
    overflow: 'hidden', border: '1px solid rgba(255,255,255,0.12)', flexShrink: 0,
  }
  const removeBtnStyle = {
    position: 'absolute', top: 3, right: 3, background: 'rgba(0,0,0,0.7)',
    border: 'none', borderRadius: '50%', width: 18, height: 18,
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    cursor: 'pointer', padding: 0,
  }

  return (
    <div style={{ background: '#111109', border: '1px solid rgba(183,135,90,0.2)', borderRadius: 14, padding: 28 }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
        <Field label="Project Title">
          <input style={inputStyle} value={form.title} onChange={e => set('title', e.target.value)} placeholder="Mr. XYZ Residence" />
        </Field>
        <Field label="Client Name">
          <input style={inputStyle} value={form.client_name} onChange={e => set('client_name', e.target.value)} placeholder="Mr. XYZ" />
        </Field>
        <Field label="Category">
          <select style={inputStyle} value={form.category} onChange={e => set('category', e.target.value)}>
            <option value="Residential">Residential</option>
            <option value="Commercial">Commercial</option>
          </select>
        </Field>
        <Field label="Location">
          <input style={inputStyle} value={form.location} onChange={e => set('location', e.target.value)} placeholder="Bangalore" />
        </Field>
        <Field label="Year">
          <input style={inputStyle} value={form.year} onChange={e => set('year', e.target.value)} placeholder="2024" />
        </Field>
        <Field label="Size">
          <input style={inputStyle} value={form.size} onChange={e => set('size', e.target.value)} placeholder="3 BHK, 2500 sq ft" />
        </Field>
        <Field label="Duration">
          <input style={inputStyle} value={form.duration} onChange={e => set('duration', e.target.value)} placeholder="8 months" />
        </Field>
      </div>

      {/* ── Image uploader ── */}
      <div style={{ marginBottom: 16 }}>
        <label style={labelStyle}>
          Project Images{(form.project_images.length + newImagePreviews.length) > 0 && (
            <span style={{ color: '#B7875A' }}> ({form.project_images.length + newImagePreviews.length})</span>
          )}
        </label>
        {/* Existing images */}
        {(form.project_images.length > 0 || newImagePreviews.length > 0) && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 10 }}>
            {form.project_images.map((url, idx) => (
              <div key={`existing-${idx}`} style={thumbStyle}>
                <img src={url} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                <button onClick={() => removeExistingImage(idx)} style={removeBtnStyle}>
                  <X size={11} color="#fff" />
                </button>
              </div>
            ))}
            {newImagePreviews.map((url, idx) => (
              <div key={`new-${idx}`} style={{ ...thumbStyle, border: '1px solid rgba(183,135,90,0.5)' }}>
                <img src={url} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                <button onClick={() => removeNewImage(idx)} style={removeBtnStyle}>
                  <X size={11} color="#fff" />
                </button>
              </div>
            ))}
          </div>
        )}
        <label
          style={{
            border: '2px dashed rgba(183,135,90,0.35)', borderRadius: 10,
            padding: '16px', textAlign: 'center', cursor: 'pointer',
            background: 'rgba(255,255,255,0.03)', display: 'block',
          }}
        >
          <input
            ref={imageInputRef} type="file" accept="image/*" multiple
            style={{ display: 'none' }}
            onChange={e => handleImageFiles(e.target.files)}
          />
          <Upload size={20} color="rgba(183,135,90,0.7)" style={{ margin: '0 auto 8px' }} />
          <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 13, margin: '0 0 4px' }}>
            <span style={{ color: '#B7875A', fontWeight: 600 }}>Click to upload</span> or drag & drop
          </p>
          <p style={{ color: 'rgba(255,255,255,0.25)', fontSize: 11, margin: 0 }}>
            JPG, PNG, WEBP — multiple allowed
          </p>
        </label>
      </div>

      {/* ── PDF uploader ── */}
      <div style={{ marginBottom: 16 }}>
        <label style={labelStyle}>PDF Download</label>
        {form.pdf_url && !newPdfFile && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8, padding: '8px 12px', background: 'rgba(183,135,90,0.08)', border: '1px solid rgba(183,135,90,0.2)', borderRadius: 8 }}>
            <FileText size={14} color="#B7875A" />
            <span style={{ color: '#B7875A', fontSize: 12, flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              Current PDF
            </span>
            <button onClick={() => set('pdf_url', '')} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}>
              <X size={13} color="rgba(220,38,38,0.7)" />
            </button>
          </div>
        )}
        {newPdfFile && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8, padding: '8px 12px', background: 'rgba(183,135,90,0.08)', border: '1px solid rgba(183,135,90,0.3)', borderRadius: 8 }}>
            <FileText size={14} color="#B7875A" />
            <span style={{ color: '#B7875A', fontSize: 12, flex: 1 }}>{newPdfFile.name}</span>
            <button onClick={() => setNewPdfFile(null)} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}>
              <X size={13} color="rgba(220,38,38,0.7)" />
            </button>
          </div>
        )}
        <label
          style={{
            border: '2px dashed rgba(183,135,90,0.35)', borderRadius: 10,
            padding: '14px', textAlign: 'center', cursor: 'pointer',
            background: 'rgba(255,255,255,0.03)', display: 'block',
          }}
        >
          <input
            ref={pdfInputRef} type="file" accept="application/pdf"
            style={{ display: 'none' }}
            onChange={e => setNewPdfFile(e.target.files[0] || null)}
          />
          <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 13, margin: 0 }}>
            <span style={{ color: '#B7875A', fontWeight: 600 }}>Click to upload PDF</span>
          </p>
        </label>
      </div>

      <Field label="Overview">
        <textarea style={{ ...inputStyle, minHeight: 80, resize: 'vertical' }} value={form.overview} onChange={e => set('overview', e.target.value)} />
      </Field>
      <Field label="Challenge">
        <textarea style={{ ...inputStyle, minHeight: 80, resize: 'vertical' }} value={form.challenge} onChange={e => set('challenge', e.target.value)} />
      </Field>
      <Field label="Solution">
        <textarea style={{ ...inputStyle, minHeight: 80, resize: 'vertical' }} value={form.solution} onChange={e => set('solution', e.target.value)} />
      </Field>
      <Field label="Results (one per line)">
        <textarea
          style={{ ...inputStyle, minHeight: 90, resize: 'vertical' }}
          value={resultsText}
          onChange={e => setResultsText(e.target.value)}
          placeholder="Complete interior design&#10;Client satisfaction achieved"
        />
      </Field>
      <Field label="Awards / Recognition">
        <input style={inputStyle} value={form.recognition} onChange={e => set('recognition', e.target.value)} placeholder="Best Residential Design 2024 — optional" />
      </Field>

      <div style={{ display: 'flex', gap: 12, justifyContent: 'flex-end', marginTop: 8 }}>
        <button onClick={onCancel} disabled={saving} style={{ padding: '10px 20px', background: 'transparent', border: '1px solid rgba(255,255,255,0.15)', borderRadius: 8, color: 'rgba(255,255,255,0.5)', cursor: 'pointer', fontSize: 13, fontFamily: "'Poppins', sans-serif" }}>
          Cancel
        </button>
        <button onClick={handleSave} disabled={saving} style={{ padding: '10px 24px', background: 'linear-gradient(135deg, #B7875A, #D9B08C)', border: 'none', borderRadius: 8, color: '#fff', cursor: saving ? 'not-allowed' : 'pointer', fontSize: 13, fontWeight: 600, fontFamily: "'Poppins', sans-serif", display: 'flex', alignItems: 'center', gap: 8, opacity: saving ? 0.7 : 1 }}>
          <Save size={14} /> {saving ? 'Saving…' : 'Save Project'}
        </button>
      </div>
    </div>
  )
}

export default function AdminProjects() {
  const [projects, setProjects] = useState([])
  const [loading, setLoading] = useState(true)
  const [editingId, setEditingId] = useState(null)
  const [isAdding, setIsAdding] = useState(false)
  const [deleteConfirm, setDeleteConfirm] = useState(null)
  const [deleting, setDeleting] = useState(null)

  useEffect(() => {
    loadProjects()
  }, [])

  const loadProjects = async () => {
    setLoading(true)
    try {
      const data = await fetchProjects()
      setProjects(data)
    } catch (err) {
      toast.error('Failed to load projects')
    } finally {
      setLoading(false)
    }
  }

  const handleSave = async (payload, existingId = null) => {
    try {
      if (existingId) {
        const updated = await updateProject(existingId, payload)
        setProjects(p => p.map(x => x.id === existingId ? updated : x))
        toast.success('Project updated')
        setEditingId(null)
      } else {
        const created = await createProject(payload)
        setProjects(p => [created, ...p])
        toast.success('Project created')
        setIsAdding(false)
      }
    } catch (err) {
      toast.error(err.message || 'Save failed')
    }
  }

  const handleDelete = async (project) => {
    setDeleting(project.id)
    try {
      await deleteProject(project.id, project.project_images || [], project.pdf_url || '')
      setProjects(p => p.filter(x => x.id !== project.id))
      toast.success('Project deleted')
    } catch (err) {
      toast.error(err.message || 'Delete failed')
    } finally {
      setDeleting(null)
      setDeleteConfirm(null)
    }
  }

  const getThumb = (p) => {
    const imgs = p.project_images || p.images || []
    return imgs[0] || ''
  }

  return (
    <AdminLayout>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 28 }}>
        <div>
          <h1 style={{ color: '#fff', fontFamily: "'Montserrat', sans-serif", fontSize: 24, fontWeight: 800, margin: '0 0 4px' }}>Projects</h1>
          <p style={{ color: 'rgba(255,255,255,0.35)', fontSize: 13, margin: 0 }}>
            {loading ? 'Loading…' : `${projects.length} projects total`}
          </p>
        </div>
        {!isAdding && (
          <button onClick={() => setIsAdding(true)} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '10px 20px', background: 'linear-gradient(135deg, #B7875A, #D9B08C)', border: 'none', borderRadius: 10, color: '#fff', cursor: 'pointer', fontSize: 13, fontWeight: 600, fontFamily: "'Poppins', sans-serif" }}>
            <Plus size={16} /> Add Project
          </button>
        )}
      </div>

      {/* Add form */}
      <AnimatePresence>
        {isAdding && (
          <motion.div initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} style={{ marginBottom: 24 }}>
            <h3 style={{ color: '#B7875A', fontSize: 14, fontWeight: 600, marginBottom: 14 }}>New Project</h3>
            <ProjectForm
              project={emptyProject}
              onSave={(payload) => handleSave(payload, null)}
              onCancel={() => setIsAdding(false)}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Loading state */}
      {loading && (
        <div style={{ textAlign: 'center', padding: 40, color: 'rgba(255,255,255,0.35)', fontSize: 13 }}>
          Loading projects…
        </div>
      )}

      {/* Project list */}
      {!loading && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {projects.map((project, i) => (
            <motion.div key={project.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}>
              {editingId === project.id ? (
                <div>
                  <h3 style={{ color: '#B7875A', fontSize: 14, fontWeight: 600, marginBottom: 14 }}>Editing: {project.title}</h3>
                  <ProjectForm
                    project={project}
                    onSave={(payload) => handleSave(payload, project.id)}
                    onCancel={() => setEditingId(null)}
                  />
                </div>
              ) : (
                <div style={{ background: '#111109', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 12, padding: '16px 20px', display: 'flex', alignItems: 'center', gap: 16 }}>
                  <div style={{ width: 64, height: 52, borderRadius: 8, overflow: 'hidden', flexShrink: 0, background: '#1a1a18' }}>
                    {getThumb(project) && (
                      <img src={getThumb(project)} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    )}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ color: '#fff', fontSize: 14, fontWeight: 600 }}>{project.title}</div>
                    <div style={{ color: 'rgba(255,255,255,0.35)', fontSize: 12, marginTop: 2 }}>
                      {project.category} · {project.location} · {project.year} · {(project.project_images || []).length} image{(project.project_images || []).length !== 1 ? 's' : ''}
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: 8, flexShrink: 0 }}>
                    <button onClick={() => setEditingId(project.id)} style={{ padding: '7px 12px', background: 'rgba(183,135,90,0.1)', border: '1px solid rgba(183,135,90,0.25)', borderRadius: 8, color: '#B7875A', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, fontFamily: "'Poppins', sans-serif" }}>
                      <Edit2 size={13} /> Edit
                    </button>
                    {deleteConfirm === project.id ? (
                      <div style={{ display: 'flex', gap: 6 }}>
                        <button
                          onClick={() => handleDelete(project)}
                          disabled={deleting === project.id}
                          style={{ padding: '7px 12px', background: 'rgba(220,38,38,0.15)', border: '1px solid rgba(220,38,38,0.3)', borderRadius: 8, color: '#fca5a5', cursor: 'pointer', fontSize: 12, fontFamily: "'Poppins', sans-serif", opacity: deleting === project.id ? 0.6 : 1 }}
                        >
                          {deleting === project.id ? '…' : 'Confirm'}
                        </button>
                        <button onClick={() => setDeleteConfirm(null)} style={{ padding: '7px 12px', background: 'transparent', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8, color: 'rgba(255,255,255,0.4)', cursor: 'pointer', fontSize: 12, fontFamily: "'Poppins', sans-serif" }}>Cancel</button>
                      </div>
                    ) : (
                      <button onClick={() => setDeleteConfirm(project.id)} style={{ padding: '7px 10px', background: 'transparent', border: '1px solid rgba(220,38,38,0.2)', borderRadius: 8, color: 'rgba(220,38,38,0.6)', cursor: 'pointer', display: 'flex', alignItems: 'center' }}>
                        <Trash2 size={13} />
                      </button>
                    )}
                  </div>
                </div>
              )}
            </motion.div>
          ))}
          {projects.length === 0 && !isAdding && (
            <div style={{ textAlign: 'center', padding: 40, color: 'rgba(255,255,255,0.2)', fontSize: 13 }}>
              No projects yet. Click "Add Project" to get started.
            </div>
          )}
        </div>
      )}
    </AdminLayout>
  )
}
