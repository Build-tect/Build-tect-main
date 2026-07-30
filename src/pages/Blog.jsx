import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Calendar, User, ArrowRight } from 'lucide-react'
import { fetchBlogs } from '../lib/blogsService'

const fallbackPosts = [
  { id: 1, title: 'Sustainable Architecture: Building for the Future', excerpt: 'Explore the latest trends in sustainable architecture and how green building practices are shaping the future of construction.', author: 'David Thompson', date: '2024-01-15', category: 'Sustainability', image: 'https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=800&q=80', slug: 'sustainable-architecture-building-for-future', read_time: '5 min read' },
  { id: 2, title: 'The Art of Material Selection in Modern Design', excerpt: 'Learn how choosing the right materials can transform your architectural project and create lasting impact.', author: 'Emily Chen', date: '2024-01-10', category: 'Design', image: 'https://images.unsplash.com/photo-1615971677499-5467cbab01c0?auto=format&fit=crop&w=800&q=80', slug: 'art-of-material-selection-modern-design', read_time: '7 min read' },
  { id: 3, title: 'Smart Home Integration in Architectural Planning', excerpt: 'Discover how to seamlessly integrate smart home technology into your architectural designs from the ground up.', author: 'James Rodriguez', date: '2024-01-05', category: 'Technology', image: 'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?auto=format&fit=crop&w=800&q=80', slug: 'smart-home-integration-architectural-planning', read_time: '6 min read' },
  { id: 4, title: 'Renovation vs. New Construction: Making the Right Choice', excerpt: 'A comprehensive guide to help you decide between renovating your existing space or starting fresh with new construction.', author: 'Sarah Mitchell', date: '2023-12-28', category: 'Planning', image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=800&q=80', slug: 'renovation-vs-new-construction-right-choice', read_time: '8 min read' },
  { id: 5, title: 'Maximizing Natural Light in Urban Spaces', excerpt: 'Creative strategies for bringing natural light into dense urban environments and small spaces.', author: 'David Thompson', date: '2023-12-20', category: 'Design', image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80', slug: 'maximizing-natural-light-urban-spaces', read_time: '4 min read' },
  { id: 6, title: 'The Future of Construction: Emerging Technologies', excerpt: 'Explore cutting-edge technologies that are revolutionizing the construction industry.', author: 'Emily Chen', date: '2023-12-15', category: 'Technology', image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80', slug: 'future-of-construction-emerging-technologies', read_time: '9 min read' },
]

const categories = ['All', 'Design', 'Sustainability', 'Technology', 'Planning']

export default function Blog() {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

  useEffect(() => {
    fetchBlogs()
      .then(data => setPosts(data && data.length ? data : fallbackPosts))
      .catch(() => setPosts(fallbackPosts))
      .finally(() => setLoading(false))
  }, [])

  const getSlug = (p) => p.slug || p.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
  const getReadTime = (p) => p.read_time || p.readTime || ''

  const filtered = selectedCategory === 'All' ? posts : posts.filter(p => p.category === selectedCategory)
  const featured = filtered[0]
  const rest = filtered.slice(1)

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="section-padding text-white" style={{ background: 'linear-gradient(to bottom right, #111827, #4B5563)' }}>
        <div className="container-custom text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6" style={{ color: '#D8AE90' }}>
              Insights & Ideas
            </h1>
            <p className="text-xl md:text-2xl text-gray-200 max-w-3xl mx-auto">
              Stay updated with the latest trends, insights, and innovations in architecture,
              construction, and design.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-6 bg-white border-b border-gray-200" ref={ref}>
        <div className="container-custom">
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                  selectedCategory === cat
                    ? 'bg-brand-600 text-white shadow'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {loading ? (
        <div className="section-padding text-center text-gray-400">Loading posts…</div>
      ) : (
        <>
          {/* Featured Post */}
          {featured && (
            <section className="section-padding bg-white">
              <div className="container-custom">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6 }}
                  className="mb-4"
                >
                  <h2 className="text-2xl font-bold text-brand-900 mb-8">Featured Article</h2>
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    <div>
                      <img src={featured.image} alt={featured.title} className="w-full h-80 object-cover rounded-lg shadow-lg" />
                    </div>
                    <div>
                      <div className="flex items-center space-x-4 mb-4">
                        <span className="bg-brand-100 text-brand-600 px-3 py-1 rounded-full text-sm font-medium">
                          {featured.category}
                        </span>
                        {getReadTime(featured) && <span className="text-sm text-muted">{getReadTime(featured)}</span>}
                      </div>
                      <h3 className="text-2xl md:text-3xl font-bold text-brand-900 mb-4">{featured.title}</h3>
                      <p className="text-lg text-muted mb-6 leading-relaxed">{featured.excerpt}</p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4 text-sm text-muted">
                          <div className="flex items-center space-x-2">
                            <User className="w-4 h-4" />
                            <span>{featured.author}</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Calendar className="w-4 h-4" />
                            <span>{featured.date ? new Date(featured.date).toLocaleDateString() : ''}</span>
                          </div>
                        </div>
                        <Link
                          to={`/blog/${getSlug(featured)}`}
                          className="inline-flex items-center space-x-2 text-brand-600 hover:text-brand-700 font-medium transition-colors"
                        >
                          <span>Read More</span>
                          <ArrowRight className="w-4 h-4" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>
            </section>
          )}

          {/* Blog Grid */}
          {rest.length > 0 && (
            <section className="section-padding bg-gray-50">
              <div className="container-custom">
                <h2 className="text-2xl font-bold text-brand-900 mb-8">Latest Articles</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {rest.map((post, index) => (
                    <motion.article
                      key={post.id}
                      initial={{ opacity: 0, y: 30 }}
                      animate={inView ? { opacity: 1, y: 0 } : {}}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                      className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow overflow-hidden group"
                    >
                      <Link to={`/blog/${getSlug(post)}`}>
                        <div className="relative overflow-hidden">
                          <img src={post.image} alt={post.title} className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300" />
                          <div className="absolute top-4 left-4">
                            <span className="bg-brand-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                              {post.category}
                            </span>
                          </div>
                        </div>
                        <div className="p-6">
                          <div className="flex items-center justify-between text-sm text-muted mb-3">
                            <span>{getReadTime(post)}</span>
                            <span>{post.date ? new Date(post.date).toLocaleDateString() : ''}</span>
                          </div>
                          <h3 className="text-lg font-semibold text-brand-900 mb-3 group-hover:text-brand-600 transition-colors line-clamp-2">
                            {post.title}
                          </h3>
                          <p className="text-muted text-sm mb-4 line-clamp-3">{post.excerpt}</p>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-2 text-sm text-muted">
                              <User className="w-4 h-4" />
                              <span>{post.author}</span>
                            </div>
                            <span className="text-brand-600 font-medium text-sm group-hover:text-brand-700 transition-colors">
                              Read More →
                            </span>
                          </div>
                        </div>
                      </Link>
                    </motion.article>
                  ))}
                </div>
              </div>
            </section>
          )}

          {filtered.length === 0 && (
            <div className="section-padding text-center text-muted">No posts in this category yet.</div>
          )}
        </>
      )}
    </div>
  )
}
