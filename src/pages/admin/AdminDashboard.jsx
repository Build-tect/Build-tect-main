import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FolderOpen, Package, BookOpen, Users, ArrowRight, Edit3 } from 'lucide-react'
import AdminLayout from '../../components/admin/AdminLayout'
import { fetchProjects } from '../../lib/projectsService'
import { fetchBlogs } from '../../lib/blogsService'
import { fetchPackages } from '../../lib/packagesService'
import { supabase } from '../../lib/supabase'

const quickActions = [
  { label: 'Add New Project', icon: FolderOpen, path: '/admin/projects', color: '#4F46E5' },
  { label: 'Add Blog Post',   icon: Edit3,      path: '/admin/blog',     color: '#10B981' },
  { label: 'Edit Team',       icon: Users,      path: '/admin/about',    color: '#EC4899' },
  { label: 'Update Packages', icon: Package,    path: '/admin/packages', color: '#B7875A' },
]

export default function AdminDashboard() {
  const [counts, setCounts] = useState({ projects: '…', packages: '…', blogs: '…', team: '…' })

  useEffect(() => {
    Promise.allSettled([
      fetchProjects(),
      fetchBlogs(),
      fetchPackages(),
      supabase.from('team_members').select('id'),
    ]).then(([proj, blog, pkg, team]) => {
      setCounts({
        projects: proj.status === 'fulfilled' ? proj.value.length : '?',
        blogs:    blog.status === 'fulfilled' ? blog.value.length : '?',
        packages: pkg.status  === 'fulfilled' ? pkg.value.length  : '?',
        team:     team.status === 'fulfilled' ? (team.value.data || []).length : '?',
      })
    })
  }, [])

  const cards = [
    { title: 'Projects', desc: 'Edit project details, images, client info, overview, challenge, solution, results & PDF.', icon: FolderOpen, color: '#4F46E5', bg: 'rgba(79,70,229,0.12)', border: 'rgba(79,70,229,0.3)', path: '/admin/projects', count: `${counts.projects} Projects` },
    { title: 'Packages', desc: 'Edit Basic, Classic & Premium package prices, highlights, designs and materials.',         icon: Package,    color: '#B7875A', bg: 'rgba(183,135,90,0.12)', border: 'rgba(183,135,90,0.3)', path: '/admin/packages', count: `${counts.packages} Packages` },
    { title: 'Blog',     desc: 'Add, edit or remove blog posts — title, author, date, category, excerpt and image.',       icon: BookOpen,   color: '#10B981', bg: 'rgba(16,185,129,0.12)', border: 'rgba(16,185,129,0.3)', path: '/admin/blog',     count: `${counts.blogs} Posts` },
    { title: 'About',    desc: 'Update team member names, roles, images, bios and company values.',                         icon: Users,      color: '#EC4899', bg: 'rgba(236,72,153,0.12)', border: 'rgba(236,72,153,0.3)', path: '/admin/about',    count: `${counts.team} Members` },
  ]

  return (
    <AdminLayout>
      <div style={{ marginBottom: 32 }}>
        <h1 style={{ color: '#fff', fontFamily: "'Montserrat', sans-serif", fontSize: 28, fontWeight: 800, margin: '0 0 6px' }}>
          Welcome back 👋
        </h1>
        <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: 14, margin: 0 }}>
          Manage your website content from here. All changes persist to Supabase in real time.
        </p>
      </div>

      {/* Status banner — now green/connected */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        style={{
          background: 'rgba(16,185,129,0.08)', border: '1px solid rgba(16,185,129,0.25)',
          borderRadius: 12, padding: '14px 20px', marginBottom: 32,
          display: 'flex', alignItems: 'center', gap: 12,
        }}
      >
        <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#10B981', flexShrink: 0, boxShadow: '0 0 8px #10B981' }} />
        <span style={{ color: 'rgba(255,255,255,0.6)', fontSize: 13 }}>
          <strong style={{ color: '#10B981' }}>Connected to Supabase</strong> — All changes are saved to the database and reflected on the live site immediately.
        </span>
      </motion.div>

      {/* Content section cards */}
      <h2 style={{ color: 'rgba(255,255,255,0.5)', fontSize: 11, letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: 16 }}>
        Content Sections
      </h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 16, marginBottom: 40 }}>
        {cards.map((card, i) => (
          <motion.div key={card.title} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}>
            <Link to={card.path} style={{ textDecoration: 'none', display: 'block' }}>
              <div
                style={{ background: '#111109', border: `1px solid ${card.border}`, borderRadius: 14, padding: 24, transition: 'transform 0.15s, box-shadow 0.15s', cursor: 'pointer' }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = `0 8px 32px ${card.bg}` }}
                onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = 'none' }}
              >
                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 16 }}>
                  <div style={{ width: 44, height: 44, borderRadius: 12, background: card.bg, border: `1px solid ${card.border}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <card.icon size={22} color={card.color} />
                  </div>
                  <span style={{ color: 'rgba(255,255,255,0.25)', fontSize: 11 }}>{card.count}</span>
                </div>
                <h3 style={{ color: '#fff', fontFamily: "'Montserrat', sans-serif", fontSize: 16, fontWeight: 700, margin: '0 0 6px' }}>{card.title}</h3>
                <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: 12, lineHeight: 1.6, margin: '0 0 16px' }}>{card.desc}</p>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: card.color, fontSize: 12, fontWeight: 600 }}>
                  Manage <ArrowRight size={14} />
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>

      {/* Quick actions */}
      <h2 style={{ color: 'rgba(255,255,255,0.5)', fontSize: 11, letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: 16 }}>
        Quick Actions
      </h2>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
        {quickActions.map(action => (
          <Link key={action.label} to={action.path} style={{ textDecoration: 'none' }}>
            <div
              style={{ display: 'flex', alignItems: 'center', gap: 10, background: '#111109', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 10, padding: '10px 18px', color: 'rgba(255,255,255,0.7)', fontSize: 13, transition: 'all 0.15s', cursor: 'pointer' }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = action.color; e.currentTarget.style.color = '#fff' }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'; e.currentTarget.style.color = 'rgba(255,255,255,0.7)' }}
            >
              <action.icon size={15} color={action.color} />
              {action.label}
            </div>
          </Link>
        ))}
      </div>
    </AdminLayout>
  )
}
