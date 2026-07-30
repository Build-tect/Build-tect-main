import { useState } from 'react'
import { motion } from 'framer-motion'
import { Save, Lock, Mail, Phone, MapPin, Globe } from 'lucide-react'
import AdminLayout from '../../components/admin/AdminLayout'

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

function Section({ title, children }) {
  return (
    <div style={{ background: '#111109', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 14, padding: 24, marginBottom: 20 }}>
      <h2 style={{ color: '#fff', fontFamily: "'Montserrat', sans-serif", fontSize: 15, fontWeight: 700, marginBottom: 20, paddingBottom: 12, borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
        {title}
      </h2>
      {children}
    </div>
  )
}

export default function AdminSettings() {
  const [contact, setContact] = useState({
    phone: '+91 96067 37378',
    email: 'info@buildtecture.in',
    address: '#60/2, Sri Sai Samrudhi Layout, Kammasandra, Gundur, Bengaluru – 560049',
    whatsapp: '919606737378',
  })

  const [social, setSocial] = useState({
    facebook: '#', twitter: '#', instagram: '#', linkedin: '#',
  })

  const [password, setPassword] = useState({ current: '', newPass: '', confirm: '' })
  const [saved, setSaved] = useState('')

  const handleSave = (section) => {
    setSaved(section)
    setTimeout(() => setSaved(''), 2500)
  }

  const SaveBtn = ({ section }) => (
    <button
      onClick={() => handleSave(section)}
      style={{
        marginTop: 16, padding: '10px 24px',
        background: saved === section ? 'rgba(16,185,129,0.2)' : 'linear-gradient(135deg, #B7875A, #D9B08C)',
        border: saved === section ? '1px solid rgba(16,185,129,0.4)' : 'none',
        borderRadius: 8, color: saved === section ? '#6EE7B7' : '#fff',
        cursor: 'pointer', fontSize: 13, fontWeight: 600,
        fontFamily: "'Poppins', sans-serif",
        display: 'flex', alignItems: 'center', gap: 8,
        transition: 'all 0.3s',
      }}
    >
      <Save size={14} /> {saved === section ? 'Saved!' : 'Save Changes'}
    </button>
  )

  return (
    <AdminLayout>
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ color: '#fff', fontFamily: "'Montserrat', sans-serif", fontSize: 24, fontWeight: 800, margin: '0 0 4px' }}>Settings</h1>
        <p style={{ color: 'rgba(255,255,255,0.35)', fontSize: 13, margin: 0 }}>Manage site contact details, social links and admin credentials</p>
      </div>

      <div style={{ maxWidth: 680 }}>

        {/* Contact Info */}
        <Section title="📍 Contact Information">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
            <div>
              <label style={labelStyle}>Phone</label>
              <input style={inputStyle} value={contact.phone} onChange={e => setContact(c => ({ ...c, phone: e.target.value }))} />
            </div>
            <div>
              <label style={labelStyle}>WhatsApp Number</label>
              <input style={inputStyle} value={contact.whatsapp} onChange={e => setContact(c => ({ ...c, whatsapp: e.target.value }))} placeholder="919606737378 (with country code, no +)" />
            </div>
            <div style={{ gridColumn: '1 / -1' }}>
              <label style={labelStyle}>Email</label>
              <input style={inputStyle} value={contact.email} onChange={e => setContact(c => ({ ...c, email: e.target.value }))} />
            </div>
            <div style={{ gridColumn: '1 / -1' }}>
              <label style={labelStyle}>Address</label>
              <textarea style={{ ...inputStyle, minHeight: 70, resize: 'vertical' }} value={contact.address} onChange={e => setContact(c => ({ ...c, address: e.target.value }))} />
            </div>
          </div>
          <SaveBtn section="contact" />
        </Section>

        {/* Social Links */}
        <Section title="🔗 Social Media Links">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
            {['facebook', 'twitter', 'instagram', 'linkedin'].map(key => (
              <div key={key}>
                <label style={labelStyle}>{key.charAt(0).toUpperCase() + key.slice(1)}</label>
                <input style={inputStyle} value={social[key]} onChange={e => setSocial(s => ({ ...s, [key]: e.target.value }))} placeholder={`https://${key}.com/buildtecture`} />
              </div>
            ))}
          </div>
          <SaveBtn section="social" />
        </Section>

        {/* Password */}
        <Section title="🔒 Change Admin Password">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div>
              <label style={labelStyle}>Current Password</label>
              <input type="password" style={inputStyle} value={password.current} onChange={e => setPassword(p => ({ ...p, current: e.target.value }))} />
            </div>
            <div>
              <label style={labelStyle}>New Password</label>
              <input type="password" style={inputStyle} value={password.newPass} onChange={e => setPassword(p => ({ ...p, newPass: e.target.value }))} />
            </div>
            <div>
              <label style={labelStyle}>Confirm New Password</label>
              <input type="password" style={inputStyle} value={password.confirm} onChange={e => setPassword(p => ({ ...p, confirm: e.target.value }))} />
            </div>
          </div>
          <p style={{ color: 'rgba(255,255,255,0.25)', fontSize: 11, marginTop: 10 }}>
            Password change requires backend integration to persist. Currently managed in AdminContext.jsx.
          </p>
          <SaveBtn section="password" />
        </Section>

        {/* Info */}
        <div style={{ background: 'rgba(16,185,129,0.06)', border: '1px solid rgba(16,185,129,0.2)', borderRadius: 12, padding: '16px 20px' }}>
          <p style={{ color: '#10B981', fontSize: 13, fontWeight: 600, margin: '0 0 6px' }}>✓ Connected to Supabase</p>
          <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: 12, lineHeight: 1.7, margin: 0 }}>
            Projects, Blog and Packages are fully synced with <strong style={{ color: 'rgba(255,255,255,0.6)' }}>Supabase</strong>. Contact info and social links can be persisted by adding a <code style={{ color: '#B7875A' }}>site_settings</code> table — see <code style={{ color: '#B7875A' }}>supabase_setup.sql</code>.
          </p>
        </div>
      </div>
    </AdminLayout>
  )
}
