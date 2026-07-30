import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Edit2, Trash2, Save, Calendar, User, Upload, X } from 'lucide-react'
import AdminLayout from '../../components/admin/AdminLayout'
import {
  fetchBlogs,
  createBlog,
  updateBlog,
  deleteBlog,
  uploadBlogImage,
} from '../../lib/blogsService'
import toast from '../../lib/toast'

const emptyPost = {
  title: '', excerpt: '', author: '', date: '',
  category: 'Design', image: '', slug: '', read_time: '',
}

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
const categories = ['Design', 'Sustainability', 'Technology', 'Planning', 'Materials', 'Interiors']
const catColors = {
  Design: '#8B5CF6', Sustainability: '#10B981', Technology: '#3B82F6',
  Planning: '#F59E0B', Materials: '#EC4899', Interiors: '#B7875A',
}

// ── Post form (create / edit) ──────────────────────────────────────────────
function PostForm({ post, onSave, onCancel }) {
  const [form, setForm] = useState({
    ...emptyPost,
    ...post,
    read_time: post.read_time || post.readTime || '',
  })
  const [saving, setSaving] = useState(false)
  const [imageFile, setImageFile] = useState(null)
  const [imagePreview, setImagePreview] = useState(post.image || '')

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const handleImagePick = (e) => {
    const file = e.target.files[0]
    if (!file) return
    setImageFile(file)
    const reader = new FileReader()
    reader.onload = ev => setImagePreview(ev.target.result)
    reader.readAsDataURL(file)
  }

  const handleSave = async () => {
    if (!form.title.trim()) { toast.error('Title is required'); return }
    setSaving(true)
    try {
      let imageUrl = form.image
      if (imageFile) {
        imageUrl = await uploadBlogImage(imageFile)
      }
      const payload = {
        title: form.title,
        excerpt: form.excerpt,
        author: form.author,
        date: form.date,
        category: form.category,
        image: imageUrl,
        slug: form.slug || form.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''),
        read_time: form.read_time,
      }
      await onSave(payload)
    } catch (err) {
      toast.error(err.message || 'Save failed')
      setSaving(false)
    }
  }

  return (
    <div style={{ background: '#111109', border: '1px solid rgba(183,135,90,0.2)', borderRadius: 14, padding: 24 }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>

        <div style={{ gridColumn: '1 / -1' }}>
          <label style={labelStyle}>Post Title</label>
          <input style={inputStyle} value={form.title} onChange={e => set('title', e.target.value)} placeholder="Post title…" />
        </div>

        <div>
          <label style={labelStyle}>Author</label>
          <input style={inputStyle} value={form.author} onChange={e => set('author', e.target.value)} placeholder="Author name" />
        </div>

        <div>
          <label style={labelStyle}>Date</label>
          <input type="date" style={inputStyle} value={form.date} onChange={e => set('date', e.target.value)} />
        </div>

        <div>
          <label style={labelStyle}>Category</label>
          <select style={inputStyle} value={form.category} onChange={e => set('category', e.target.value)}>
            {categories.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>

        <div>
          <label style={labelStyle}>Read Time</label>
          <input style={inputStyle} value={form.read_time} onChange={e => set('read_time', e.target.value)} placeholder="5 min read" />
        </div>

        {/* Cover image — upload to Supabase bucket */}
        <div style={{ gridColumn: '1 / -1' }}>
          <label style={labelStyle}>Cover Image</label>
          {imagePreview && (
            <div style={{ position: 'relative', display: 'inline-block', marginBottom: 10 }}>
              <img src={imagePreview} alt="preview" style={{ height: 90, maxWidth: 200, borderRadius: 8, objectFit: 'cover', border: '1px solid rgba(255,255,255,0.12)' }} />
              <button
                onClick={() => { setImageFile(null); setImagePreview(''); set('image', '') }}
                style={{ position: 'absolute', top: 3, right: 3, background: 'rgba(0,0,0,0.7)', border: 'none', borderRadius: '50%', width: 20, height: 20, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', padding: 0 }}
              >
                <X size={11} color="#fff" />
              </button>
            </div>
          )}
          <label style={{ border: '2px dashed rgba(183,135,90,0.35)', borderRadius: 10, padding: '14px', textAlign: 'center', cursor: 'pointer', background: 'rgba(255,255,255,0.03)', display: 'block' }}>
            <input type="file" accept="image/*" style={{ display: 'none' }} onChange={handleImagePick} />
            <Upload size={18} color="rgba(183,135,90,0.7)" style={{ margin: '0 auto 6px' }} />
            <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 13, margin: '0 0 3px' }}>
              <span style={{ color: '#B7875A', fontWeight: 600 }}>Click to upload</span> image
            </p>
            <p style={{ color: 'rgba(255,255,255,0.25)', fontSize: 11, margin: 0 }}>Uploaded to Supabase blog-images bucket</p>
          </label>
          <p style={{ color: 'rgba(255,255,255,0.25)', fontSize: 11, margin: '6px 0 0' }}>Or paste an image URL below</p>
          <input
            style={{ ...inputStyle, marginTop: 6 }}
            value={form.image}
            onChange={e => { set('image', e.target.value); setImagePreview(e.target.value); setImageFile(null) }}
            placeholder="https://…"
          />
        </div>

        <div style={{ gridColumn: '1 / -1' }}>
          <label style={labelStyle}>Excerpt / Summary</label>
          <textarea
            style={{ ...inputStyle, minHeight: 80, resize: 'vertical' }}
            value={form.excerpt}
            onChange={e => set('excerpt', e.target.value)}
            placeholder="Short description for the blog listing…"
          />
        </div>

        <div style={{ gridColumn: '1 / -1' }}>
          <label style={labelStyle}>URL Slug (auto-generated if blank)</label>
          <input style={inputStyle} value={form.slug} onChange={e => set('slug', e.target.value)} placeholder="my-post-title" />
        </div>
      </div>

      <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', marginTop: 20 }}>
        <button
          onClick={onCancel}
          disabled={saving}
          style={{ padding: '9px 18px', background: 'transparent', border: '1px solid rgba(255,255,255,0.12)', borderRadius: 8, color: 'rgba(255,255,255,0.4)', cursor: 'pointer', fontSize: 13, fontFamily: "'Poppins', sans-serif" }}
        >
          Cancel
        </button>
        <button
          onClick={handleSave}
          disabled={saving}
          style={{ padding: '9px 20px', background: 'linear-gradient(135deg, #B7875A, #D9B08C)', border: 'none', borderRadius: 8, color: '#fff', cursor: saving ? 'not-allowed' : 'pointer', fontSize: 13, fontWeight: 600, fontFamily: "'Poppins', sans-serif", display: 'flex', alignItems: 'center', gap: 8, opacity: saving ? 0.7 : 1 }}
        >
          <Save size={13} /> {saving ? 'Saving…' : 'Save Post'}
        </button>
      </div>
    </div>
  )
}

// ── Main page ──────────────────────────────────────────────────────────────
export default function AdminBlog() {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [editingId, setEditingId] = useState(null)
  const [isAdding, setIsAdding] = useState(false)
  const [deleteConfirm, setDeleteConfirm] = useState(null)
  const [deleting, setDeleting] = useState(null)

  useEffect(() => { load() }, [])

  const load = async () => {
    setLoading(true)
    try {
      const data = await fetchBlogs()
      setPosts(data || [])
    } catch {
      toast.error('Failed to load blog posts')
    } finally {
      setLoading(false)
    }
  }

  const handleSave = async (payload, existingId = null) => {
    if (existingId) {
      const updated = await updateBlog(existingId, payload)
      setPosts(p => p.map(x => x.id === existingId ? updated : x))
      toast.success('Post updated')
      setEditingId(null)
    } else {
      const created = await createBlog(payload)
      setPosts(p => [created, ...p])
      toast.success('Post created')
      setIsAdding(false)
    }
  }

  const handleDelete = async (post) => {
    setDeleting(post.id)
    try {
      await deleteBlog(post.id, post.image || '')
      setPosts(p => p.filter(x => x.id !== post.id))
      toast.success('Post deleted')
    } catch (err) {
      toast.error(err.message || 'Delete failed')
    } finally {
      setDeleting(null)
      setDeleteConfirm(null)
    }
  }

  return (
    <AdminLayout>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 28 }}>
        <div>
          <h1 style={{ color: '#fff', fontFamily: "'Montserrat', sans-serif", fontSize: 24, fontWeight: 800, margin: '0 0 4px' }}>Blog Posts</h1>
          <p style={{ color: 'rgba(255,255,255,0.35)', fontSize: 13, margin: 0 }}>
            {loading ? 'Loading…' : `${posts.length} posts total`}
          </p>
        </div>
        {!isAdding && (
          <button
            onClick={() => setIsAdding(true)}
            style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '10px 20px', background: 'linear-gradient(135deg, #B7875A, #D9B08C)', border: 'none', borderRadius: 10, color: '#fff', cursor: 'pointer', fontSize: 13, fontWeight: 600, fontFamily: "'Poppins', sans-serif" }}
          >
            <Plus size={15} /> New Post
          </button>
        )}
      </div>

      <AnimatePresence>
        {isAdding && (
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} style={{ marginBottom: 24 }}>
            <h3 style={{ color: '#B7875A', fontSize: 13, fontWeight: 600, marginBottom: 12 }}>New Blog Post</h3>
            <PostForm
              post={emptyPost}
              onSave={(payload) => handleSave(payload, null)}
              onCancel={() => setIsAdding(false)}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {loading && (
        <div style={{ textAlign: 'center', padding: 40, color: 'rgba(255,255,255,0.35)', fontSize: 13 }}>
          Loading posts…
        </div>
      )}

      {!loading && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {posts.map((post, i) => (
            <motion.div key={post.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}>
              {editingId === post.id ? (
                <div>
                  <h3 style={{ color: '#B7875A', fontSize: 13, fontWeight: 600, marginBottom: 12 }}>Editing: {post.title}</h3>
                  <PostForm
                    post={post}
                    onSave={(payload) => handleSave(payload, post.id)}
                    onCancel={() => setEditingId(null)}
                  />
                </div>
              ) : (
                <div style={{ background: '#111109', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 12, padding: '14px 18px', display: 'flex', alignItems: 'center', gap: 16 }}>
                  {post.image && (
                    <div style={{ width: 64, height: 52, borderRadius: 8, overflow: 'hidden', flexShrink: 0 }}>
                      <img src={post.image} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </div>
                  )}
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ color: '#fff', fontSize: 14, fontWeight: 600, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{post.title}</div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 4, flexWrap: 'wrap' }}>
                      <span style={{ background: `${catColors[post.category] || '#B7875A'}22`, color: catColors[post.category] || '#B7875A', fontSize: 10, padding: '2px 8px', borderRadius: 20, border: `1px solid ${catColors[post.category] || '#B7875A'}44` }}>{post.category}</span>
                      <span style={{ color: 'rgba(255,255,255,0.3)', fontSize: 11, display: 'flex', alignItems: 'center', gap: 4 }}><User size={11} />{post.author}</span>
                      <span style={{ color: 'rgba(255,255,255,0.3)', fontSize: 11, display: 'flex', alignItems: 'center', gap: 4 }}><Calendar size={11} />{post.date}</span>
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: 8, flexShrink: 0 }}>
                    <button
                      onClick={() => setEditingId(post.id)}
                      style={{ padding: '7px 12px', background: 'rgba(183,135,90,0.1)', border: '1px solid rgba(183,135,90,0.25)', borderRadius: 8, color: '#B7875A', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, fontFamily: "'Poppins', sans-serif" }}
                    >
                      <Edit2 size={12} /> Edit
                    </button>
                    {deleteConfirm === post.id ? (
                      <div style={{ display: 'flex', gap: 6 }}>
                        <button
                          onClick={() => handleDelete(post)}
                          disabled={deleting === post.id}
                          style={{ padding: '7px 12px', background: 'rgba(220,38,38,0.15)', border: '1px solid rgba(220,38,38,0.3)', borderRadius: 8, color: '#fca5a5', cursor: 'pointer', fontSize: 12, fontFamily: "'Poppins', sans-serif", opacity: deleting === post.id ? 0.6 : 1 }}
                        >
                          {deleting === post.id ? '…' : 'Confirm'}
                        </button>
                        <button
                          onClick={() => setDeleteConfirm(null)}
                          style={{ padding: '7px 10px', background: 'transparent', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8, color: 'rgba(255,255,255,0.4)', cursor: 'pointer', fontSize: 12, fontFamily: "'Poppins', sans-serif" }}
                        >
                          Cancel
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={() => setDeleteConfirm(post.id)}
                        style={{ padding: '7px 10px', background: 'transparent', border: '1px solid rgba(220,38,38,0.2)', borderRadius: 8, color: 'rgba(220,38,38,0.6)', cursor: 'pointer', display: 'flex', alignItems: 'center' }}
                      >
                        <Trash2 size={13} />
                      </button>
                    )}
                  </div>
                </div>
              )}
            </motion.div>
          ))}
          {posts.length === 0 && !isAdding && (
            <div style={{ textAlign: 'center', padding: 40, color: 'rgba(255,255,255,0.2)', fontSize: 13 }}>
              No posts yet. Click "New Post" to get started.
            </div>
          )}
        </div>
      )}
    </AdminLayout>
  )
}
