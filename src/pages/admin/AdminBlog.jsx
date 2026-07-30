import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Edit2, Trash2, Save, Calendar, User } from 'lucide-react'
import AdminLayout from '../../components/admin/AdminLayout'
import ImageUploader from '../../components/admin/ImageUploader'

const initialPosts = [
  { id: 1, title: 'Sustainable Architecture: Building for the Future', excerpt: 'Explore the latest trends in sustainable architecture and how green building practices are shaping the future of construction.', author: 'David Thompson', date: '2024-01-15', category: 'Sustainability', image: 'https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=800&q=80', slug: 'sustainable-architecture-building-for-future', readTime: '5 min read' },
  { id: 2, title: 'The Art of Material Selection in Modern Design', excerpt: 'Learn how choosing the right materials can transform your architectural project and create lasting impact.', author: 'Emily Chen', date: '2024-01-10', category: 'Design', image: 'https://images.unsplash.com/photo-1615971677499-5467cbab01c0?auto=format&fit=crop&w=800&q=80', slug: 'art-of-material-selection-modern-design', readTime: '7 min read' },
  { id: 3, title: 'Smart Home Integration in Architectural Planning', excerpt: 'Discover how to seamlessly integrate smart home technology into your architectural designs from the ground up.', author: 'James Rodriguez', date: '2024-01-05', category: 'Technology', image: 'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?auto=format&fit=crop&w=800&q=80', slug: 'smart-home-integration-architectural-planning', readTime: '6 min read' },
  { id: 4, title: 'Renovation vs. New Construction: Making the Right Choice', excerpt: 'A comprehensive guide to help you decide between renovating your existing space or starting fresh with new construction.', author: 'Sarah Mitchell', date: '2023-12-28', category: 'Planning', image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=800&q=80', slug: 'renovation-vs-new-construction-right-choice', readTime: '8 min read' },
  { id: 5, title: 'Maximizing Natural Light in Urban Spaces', excerpt: 'Creative strategies for bringing natural light into dense urban environments and small spaces.', author: 'David Thompson', date: '2023-12-20', category: 'Design', image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80', slug: 'maximizing-natural-light-urban-spaces', readTime: '4 min read' },
  { id: 6, title: 'The Future of Construction: Emerging Technologies', excerpt: 'Explore cutting-edge technologies that are revolutionizing the construction industry.', author: 'James Rodriguez', date: '2023-12-15', category: 'Technology', image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80', slug: 'future-of-construction-emerging-technologies', readTime: '9 min read' },
]

const emptyPost = { id: null, title: '', excerpt: '', author: '', date: '', category: 'Design', image: '', slug: '', readTime: '' }

const inputStyle = {
  width: '100%', boxSizing: 'border-box',
  background: 'rgba(255,255,255,0.05)',
  border: '1px solid rgba(255,255,255,0.12)',
  borderRadius: 8, padding: '10px 14px',
  color: '#fff', fontSize: 13,
  fontFamily: "'Poppins', sans-serif", outline: 'none',
}

const labelStyle = { display: 'block', color: 'rgba(255,255,255,0.45)', fontSize: 11, letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 6 }

const categories = ['Design', 'Sustainability', 'Technology', 'Planning', 'Materials', 'Interiors']

function PostForm({ post, onSave, onCancel }) {
  const [form, setForm] = useState({ ...post })
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const handleSave = () => {
    const saved = {
      ...form,
      id: form.id || Date.now(),
      slug: form.slug || form.title.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
    }
    onSave(saved)
  }

  return (
    <div style={{ background: '#111109', border: '1px solid rgba(183,135,90,0.2)', borderRadius: 14, padding: 24 }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
        <div style={{ gridColumn: '1 / -1' }}>
          <label style={labelStyle}>Post Title</label>
          <input style={inputStyle} value={form.title} onChange={e => set('title', e.target.value)} placeholder="Post title..." />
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
          <input style={inputStyle} value={form.readTime} onChange={e => set('readTime', e.target.value)} placeholder="5 min read" />
        </div>
        <div style={{ gridColumn: '1 / -1' }}>
          <ImageUploader
            label="Cover Image"
            value={form.image}
            onChange={url => set('image', url)}
          />
        </div>
        <div style={{ gridColumn: '1 / -1' }}>
          <label style={labelStyle}>Excerpt / Summary</label>
          <textarea style={{ ...inputStyle, minHeight: 80, resize: 'vertical' }} value={form.excerpt} onChange={e => set('excerpt', e.target.value)} placeholder="Short description for the blog listing..." />
        </div>
        <div style={{ gridColumn: '1 / -1' }}>
          <label style={labelStyle}>URL Slug (auto-generated if blank)</label>
          <input style={inputStyle} value={form.slug} onChange={e => set('slug', e.target.value)} placeholder="my-post-title" />
        </div>
      </div>
      <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', marginTop: 20 }}>
        <button onClick={onCancel} style={{ padding: '9px 18px', background: 'transparent', border: '1px solid rgba(255,255,255,0.12)', borderRadius: 8, color: 'rgba(255,255,255,0.4)', cursor: 'pointer', fontSize: 13, fontFamily: "'Poppins', sans-serif" }}>Cancel</button>
        <button onClick={handleSave} style={{ padding: '9px 20px', background: 'linear-gradient(135deg, #B7875A, #D9B08C)', border: 'none', borderRadius: 8, color: '#fff', cursor: 'pointer', fontSize: 13, fontWeight: 600, fontFamily: "'Poppins', sans-serif", display: 'flex', alignItems: 'center', gap: 8 }}>
          <Save size={13} /> Save Post
        </button>
      </div>
    </div>
  )
}

const catColors = { Design: '#8B5CF6', Sustainability: '#10B981', Technology: '#3B82F6', Planning: '#F59E0B', Materials: '#EC4899', Interiors: '#B7875A' }

export default function AdminBlog() {
  const [posts, setPosts] = useState(initialPosts)
  const [editingId, setEditingId] = useState(null)
  const [isAdding, setIsAdding] = useState(false)
  const [deleteConfirm, setDeleteConfirm] = useState(null)

  const savePost = (updated) => {
    if (isAdding) { setPosts(p => [updated, ...p]); setIsAdding(false) }
    else { setPosts(p => p.map(x => x.id === updated.id ? updated : x)); setEditingId(null) }
  }

  return (
    <AdminLayout>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 28 }}>
        <div>
          <h1 style={{ color: '#fff', fontFamily: "'Montserrat', sans-serif", fontSize: 24, fontWeight: 800, margin: '0 0 4px' }}>Blog Posts</h1>
          <p style={{ color: 'rgba(255,255,255,0.35)', fontSize: 13, margin: 0 }}>{posts.length} posts total</p>
        </div>
        {!isAdding && (
          <button onClick={() => setIsAdding(true)} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '10px 20px', background: 'linear-gradient(135deg, #B7875A, #D9B08C)', border: 'none', borderRadius: 10, color: '#fff', cursor: 'pointer', fontSize: 13, fontWeight: 600, fontFamily: "'Poppins', sans-serif" }}>
            <Plus size={15} /> New Post
          </button>
        )}
      </div>

      <AnimatePresence>
        {isAdding && (
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} style={{ marginBottom: 24 }}>
            <h3 style={{ color: '#B7875A', fontSize: 13, fontWeight: 600, marginBottom: 12 }}>New Blog Post</h3>
            <PostForm post={emptyPost} onSave={savePost} onCancel={() => setIsAdding(false)} />
          </motion.div>
        )}
      </AnimatePresence>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {posts.map((post, i) => (
          <motion.div key={post.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}>
            {editingId === post.id ? (
              <div>
                <h3 style={{ color: '#B7875A', fontSize: 13, fontWeight: 600, marginBottom: 12 }}>Editing post</h3>
                <PostForm post={post} onSave={savePost} onCancel={() => setEditingId(null)} />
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
                  <button onClick={() => setEditingId(post.id)} style={{ padding: '7px 12px', background: 'rgba(183,135,90,0.1)', border: '1px solid rgba(183,135,90,0.25)', borderRadius: 8, color: '#B7875A', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, fontFamily: "'Poppins', sans-serif" }}>
                    <Edit2 size={12} /> Edit
                  </button>
                  {deleteConfirm === post.id ? (
                    <div style={{ display: 'flex', gap: 6 }}>
                      <button onClick={() => { setPosts(p => p.filter(x => x.id !== post.id)); setDeleteConfirm(null) }} style={{ padding: '7px 12px', background: 'rgba(220,38,38,0.15)', border: '1px solid rgba(220,38,38,0.3)', borderRadius: 8, color: '#fca5a5', cursor: 'pointer', fontSize: 12, fontFamily: "'Poppins', sans-serif" }}>Delete</button>
                      <button onClick={() => setDeleteConfirm(null)} style={{ padding: '7px 10px', background: 'transparent', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8, color: 'rgba(255,255,255,0.4)', cursor: 'pointer', fontSize: 12, fontFamily: "'Poppins', sans-serif" }}>Cancel</button>
                    </div>
                  ) : (
                    <button onClick={() => setDeleteConfirm(post.id)} style={{ padding: '7px 10px', background: 'transparent', border: '1px solid rgba(220,38,38,0.2)', borderRadius: 8, color: 'rgba(220,38,38,0.6)', cursor: 'pointer', display: 'flex', alignItems: 'center' }}>
                      <Trash2 size={13} />
                    </button>
                  )}
                </div>
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </AdminLayout>
  )
}
