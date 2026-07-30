import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, Calendar, User, Clock, Share2, Facebook, Twitter, Linkedin } from 'lucide-react'
import { fetchBlogs } from '../lib/blogsService'

// Fallback content for original hardcoded posts
const fallbackContent = {
  'sustainable-architecture-building-for-future': { title: 'Sustainable Architecture: Building for the Future', author: 'David Thompson', date: '2024-01-15', read_time: '5 min read', category: 'Sustainability', image: 'https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=1200&q=80', excerpt: 'Explore the latest trends in sustainable architecture.', content: '<p>Sustainable architecture has evolved from a niche concept to a fundamental approach in modern construction. As we face increasing environmental challenges, architects and builders are reimagining how we design and construct buildings.</p><h2>The Principles of Sustainable Design</h2><p>Key principles include energy efficiency through passive design, use of renewable materials, water conservation, and designing for longevity.</p><h2>Innovative Technologies</h2><p>From solar panels to living walls and geothermal systems, technology is making sustainable buildings more efficient and cost-effective.</p><h2>The Business Case</h2><p>Studies show sustainable buildings see 20–30% less energy consumption and 15–25% higher property value.</p>' },
  'art-of-material-selection-modern-design': { title: 'The Art of Material Selection in Modern Design', author: 'Emily Chen', date: '2024-01-10', read_time: '7 min read', category: 'Design', image: 'https://images.unsplash.com/photo-1615971677499-5467cbab01c0?auto=format&fit=crop&w=1200&q=80', excerpt: 'Learn how choosing the right materials can transform your project.', content: '<p>Material selection is one of the most critical decisions in architectural design, influencing aesthetic appeal, functionality, sustainability, and longevity.</p><h2>Understanding Material Properties</h2><p>Every material has unique characteristics — structural strength, environmental resistance, aesthetic qualities, maintenance needs, and sustainability factors.</p><h2>The Psychology of Materials</h2><p>Natural materials like wood and stone create warmth, while metals and glass convey modernity and precision.</p>' },
  'smart-home-integration-architectural-planning': { title: 'Smart Home Integration in Architectural Planning', author: 'James Rodriguez', date: '2024-01-05', read_time: '6 min read', category: 'Technology', image: 'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?auto=format&fit=crop&w=1200&q=80', excerpt: 'Discover how to integrate smart home technology from the ground up.', content: '<p>Smart home integration begins with robust infrastructure planning — strategic placement of network equipment, adequate power distribution, and flexible conduit systems.</p><h2>Invisible Integration</h2><p>The best smart home systems enhance functionality without compromising design aesthetics.</p><h2>Future-Proofing</h2><p>Technology evolves rapidly, so designs must be adaptable with modular systems that can be upgraded without major renovations.</p>' },
  'renovation-vs-new-construction-right-choice': { title: 'Renovation vs. New Construction: Making the Right Choice', author: 'Sarah Mitchell', date: '2023-12-28', read_time: '8 min read', category: 'Planning', image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80', excerpt: 'A comprehensive guide to help you decide between renovating or new construction.', content: '<p>Deciding between renovation and new construction is one of the most significant choices property owners face.</p><h2>Cost Considerations</h2><p>While renovation often appears less expensive initially, hidden issues can quickly escalate costs. New construction provides more predictable budgeting.</p><h2>Sustainability</h2><p>Renovation preserves embodied energy in existing materials, while new construction allows for the latest energy-efficient systems.</p>' },
  'maximizing-natural-light-urban-spaces': { title: 'Maximizing Natural Light in Urban Spaces', author: 'David Thompson', date: '2023-12-20', read_time: '4 min read', category: 'Design', image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80', excerpt: 'Creative strategies for bringing natural light into dense urban environments.', content: '<p>Natural light is one of the most valuable resources in urban architecture, yet often the most challenging to capture.</p><h2>Strategic Window Placement</h2><p>Analyzing sun paths, neighboring buildings, and seasonal variations helps optimize natural light capture throughout the day.</p><h2>Light Wells and Courtyards</h2><p>Internal courtyards can bring natural illumination deep into building interiors even in dense urban contexts.</p>' },
  'future-of-construction-emerging-technologies': { title: 'The Future of Construction: Emerging Technologies', author: 'Emily Chen', date: '2023-12-15', read_time: '9 min read', category: 'Technology', image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80', excerpt: 'Emerging technologies are transforming how we design and build.', content: '<p>The construction industry is experiencing a technological revolution with 3D printing, robotics, AI, and sustainable material innovation.</p><h2>3D Printing</h2><p>Large-scale 3D printing enables construction of entire building components with unprecedented precision and reduced waste.</p><h2>AI and Machine Learning</h2><p>AI is optimizing project scheduling, predictive maintenance, and identifying issues before they become problems.</p>' },
}

export default function BlogPost() {
  const { slug } = useParams()
  const [post, setPost] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchBlogs()
      .then(data => {
        const match = (data || []).find(p => (p.slug || '') === slug)
        if (match) {
          setPost(match)
        } else {
          // Fall back to hardcoded content
          const fb = fallbackContent[slug]
          setPost(fb || null)
        }
      })
      .catch(() => setPost(fallbackContent[slug] || null))
      .finally(() => setLoading(false))
  }, [slug])

  if (loading) {
    return <div className="pt-20 section-padding text-center text-gray-400">Loading…</div>
  }

  if (!post) {
    return (
      <div className="pt-20 section-padding text-center">
        <h1 className="text-2xl font-bold text-brand-900 mb-4">Article Not Found</h1>
        <Link to="/blog" className="btn-primary">Back to Blog</Link>
      </div>
    )
  }

  const readTime = post.read_time || post.readTime || ''

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative h-96 overflow-hidden">
        {post.image && <img src={post.image} alt={post.title} className="w-full h-full object-cover" />}
        <div className="absolute inset-0 bg-black/50" />
        <div className="absolute inset-0 flex items-end">
          <div className="container-custom text-white pb-8">
            <Link to="/blog" className="inline-flex items-center space-x-2 text-gray-300 hover:text-white mb-4 transition-colors">
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Blog</span>
            </Link>
            <div className="flex items-center space-x-4 mb-4">
              <span className="bg-brand-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                {post.category}
              </span>
              {readTime && <span className="text-sm text-gray-300">{readTime}</span>}
            </div>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold max-w-4xl">{post.title}</h1>
          </div>
        </div>
      </section>

      {/* Meta bar */}
      <section className="py-8 bg-white border-b border-gray-200">
        <div className="container-custom">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div className="flex items-center space-x-6 text-muted">
              <div className="flex items-center space-x-2">
                <User className="w-4 h-4" />
                <span>{post.author}</span>
              </div>
              {post.date && (
                <div className="flex items-center space-x-2">
                  <Calendar className="w-4 h-4" />
                  <span>{new Date(post.date).toLocaleDateString()}</span>
                </div>
              )}
              {readTime && (
                <div className="flex items-center space-x-2">
                  <Clock className="w-4 h-4" />
                  <span>{readTime}</span>
                </div>
              )}
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-muted">Share:</span>
              <div className="flex space-x-2">
                <button className="p-2 text-gray-600 hover:text-blue-600 transition-colors"><Facebook className="w-4 h-4" /></button>
                <button className="p-2 text-gray-600 hover:text-blue-400 transition-colors"><Twitter className="w-4 h-4" /></button>
                <button className="p-2 text-gray-600 hover:text-blue-700 transition-colors"><Linkedin className="w-4 h-4" /></button>
                <button className="p-2 text-gray-600 hover:text-brand-600 transition-colors"><Share2 className="w-4 h-4" /></button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Article Content */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <motion.article
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="prose prose-lg max-w-none"
            >
              {post.content ? (
                <div dangerouslySetInnerHTML={{ __html: post.content }} />
              ) : (
                <p className="text-lg text-muted leading-relaxed">{post.excerpt}</p>
              )}
            </motion.article>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-brand-900 text-white">
        <div className="container-custom text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <h2 className="text-3xl font-bold mb-6">Ready to Build?</h2>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Let's discuss how we can bring your vision to life.
            </p>
            <Link to="/contact" className="btn-primary">Start Your Project</Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
