import { useRef, useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { fetchProjects } from '../../lib/projectsService'

const fallback = [
  { id: 1, title: 'Mr. Shridhar Residence', category: 'Residential', project_images: ['/Mr.Shridhar/living room.jpg'], slug: 'mr-shridhar-residence' },
  { id: 2, title: 'Mr. Ram Murat Residence', category: 'Residential', project_images: ['/Mr. Ram Murat/updated view 2.jpg'], slug: 'mr-ram-murat-residence' },
  { id: 3, title: 'Mr. Rohan Velani Residence', category: 'Residential', project_images: ['/Mr. Rohan Velani/daughter room 2.jpg'], slug: 'mr-rohan-velani-residence' },
  { id: 4, title: 'Mr. Shiva Residence', category: 'Residential', project_images: ['/Mr.Shiva/L1 01.jpg'], slug: 'mr-shiva-residence' },
  { id: 5, title: "William John's Pizza", category: 'Commercial', project_images: ["/William john's pizza/elevation render 2.jpg"], slug: 'william-johns-pizza' },
]

const SCROLL_AMOUNT = 520

function toSlug(p) {
  if (p.slug) return p.slug
  return p.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
}

export default function FeaturedProjects() {
  const scrollRef = useRef(null)
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })
  const [projects, setProjects] = useState(fallback)

  useEffect(() => {
    fetchProjects()
      .then(data => { if (data && data.length) setProjects(data) })
      .catch(() => {})
  }, [])

  const scroll = (dir) => {
    if (!scrollRef.current) return
    scrollRef.current.scrollBy({
      left: dir === 'left' ? -SCROLL_AMOUNT : SCROLL_AMOUNT,
      behavior: 'smooth'
    })
  }

  return (
    <section className="section-padding bg-white" ref={ref}>
      <div className="container-custom">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-brand-900 mb-4">
            Our Portfolio
          </h2>
          <p className="text-xl text-muted max-w-3xl mx-auto">
            Explore our portfolio of successful projects that showcase our commitment
            to excellence in design and construction.
          </p>
        </motion.div>

        {/* Scrollable strip + arrow buttons */}
        <div className="relative">
          {/* Left arrow */}
          <button
            onClick={() => scroll('left')}
            aria-label="Scroll left"
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10 bg-white hover:bg-gray-50 text-brand-900 shadow-lg rounded-full p-3 transition-all duration-200 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-brand-600"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          {/* Right arrow */}
          <button
            onClick={() => scroll('right')}
            aria-label="Scroll right"
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10 bg-white hover:bg-gray-50 text-brand-900 shadow-lg rounded-full p-3 transition-all duration-200 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-brand-600"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Scrollable row */}
          <div
            ref={scrollRef}
            className="portfolio-scroll flex gap-6 overflow-x-auto pb-4 scroll-smooth"
            style={{
              scrollbarWidth: 'none',
              msOverflowStyle: 'none',
              WebkitOverflowScrolling: 'touch'
            }}
          >
            {/* Hide native scrollbar in webkit */}
            <style>{`
              .portfolio-scroll::-webkit-scrollbar { display: none; }
            `}</style>

            {projects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="flex-shrink-0 w-[420px] md:w-[480px]"
              >
                <Link to={`/projects/${toSlug(project)}`} className="block group">
                  <div className="relative overflow-hidden rounded-2xl shadow-lg aspect-[4/3]">
                    <img
                      src={(project.project_images || project.images || [])[0] || project.image || ''}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />

                    {/* Dark overlay on hover */}
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300" />

                    {/* Category badge */}
                    <span className="absolute top-4 left-4 bg-brand-600 text-white text-xs font-semibold px-3 py-1 rounded-full shadow">
                      {project.category}
                    </span>

                    {/* Title overlay – slides up on hover */}
                    <div className="absolute bottom-0 left-0 right-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300 bg-gradient-to-t from-black/80 to-transparent p-5">
                      <p className="text-white font-semibold text-lg leading-tight">
                        {project.title}
                      </p>
                      <p className="text-white/80 text-sm mt-1">View Project →</p>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>

        {/* View all button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-10"
        >
          <Link to="/projects" className="btn-primary inline-flex items-center space-x-2">
            <span>View All Projects</span>
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
