import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, MapPin, Calendar, Users, Download } from 'lucide-react'
import { fetchProjects } from '../lib/projectsService'

// Hardcoded fallback data (used when Supabase returns no match)
const fallbackData = {
  'mr-shridhar-residence': {
    title: 'Mr. Shridhar Residence', category: 'Residential', location: 'Bangalore', year: '2024',
    client_name: 'Mr. Shridhar', size: '3 BHK, 2,500 sq ft', duration: '8 months',
    project_images: ['/Mr.Shridhar/living room.jpg','/Mr.Shridhar/MASTER BEDROOM  1 OP 2.jpg','/Mr.Shridhar/MASTER BEDROOM OP 2.jpg','/Mr.Shridhar/1ST BEDROOM VIEW.jpg','/Mr.Shridhar/guest bedroom-2.jpg','/Mr.Shridhar/parents room.jpg','/Mr.Shridhar/kitchen-5.jpg','/Mr.Shridhar/L2-2.jpg','/Mr.Shridhar/E2.jpg'],
    overview: 'A beautifully designed 3 BHK residence that combines modern aesthetics with functional living spaces.',
    challenge: 'Creating a cohesive design that accommodates multiple generations while maintaining individual privacy and comfort.',
    solution: 'We designed distinct zones for different family members with thoughtful space planning.',
    results: ['Complete interior design and execution','Custom furniture and fittings','Optimized space utilization','Client satisfaction achieved'],
    pdf_url: '', recognition: '',
  },
  'mr-ram-murat-residence': {
    title: 'Mr. Ram Murat Residence', category: 'Residential', location: 'Bangalore', year: '2024',
    client_name: 'Mr. Ram Murat', size: '2 BHK, 1,800 sq ft', duration: '6 months',
    project_images: ['/Mr. Ram Murat/updated view 2.jpg','/Mr. Ram Murat/updated view 3.jpg'],
    overview: 'A contemporary residential design featuring modern aesthetics and functional spaces.',
    challenge: 'Creating a modern living space that balances aesthetics with functionality.',
    solution: 'We implemented a contemporary design approach with optimized layouts and modern finishes.',
    results: ['Modern interior design completed','Efficient space planning','Quality finishes and materials','Timely project completion'],
    pdf_url: '', recognition: '',
  },
  'mr-rohan-velani-residence': {
    title: 'Mr. Rohan Velani Residence', category: 'Residential', location: 'Bangalore', year: '2024',
    client_name: 'Mr. Rohan Velani', size: '3 BHK, 2,200 sq ft', duration: '7 months',
    project_images: ['/Mr. Rohan Velani/daughter room 2.jpg','/Mr. Rohan Velani/DOC-20251103-WA0038.jpg'],
    overview: 'A family-oriented residential project with special focus on creating personalized spaces for each family member.',
    challenge: 'Designing spaces that cater to different age groups and preferences.',
    solution: 'We created customized rooms with unique design elements for each family member.',
    results: ['Personalized room designs','Family-friendly layouts','Custom furniture solutions','High client satisfaction'],
    pdf_url: '', recognition: '',
  },
  'mr-shiva-residence': {
    title: 'Mr. Shiva Residence', category: 'Residential', location: 'Bangalore', year: '2024',
    client_name: 'Mr. Shiva', size: '2 BHK, 1,500 sq ft', duration: '5 months',
    project_images: ['/Mr.Shiva/L1 01.jpg'],
    overview: 'A compact yet elegant residential design that maximizes space efficiency without compromising on style.',
    challenge: 'Optimizing a compact space to provide all necessary amenities while maintaining an open feel.',
    solution: 'We employed smart space planning techniques and multi-functional furniture.',
    results: ['Optimized space utilization','Modern design execution','Budget-friendly solutions','Successful project delivery'],
    pdf_url: '', recognition: '',
  },
  'william-johns-pizza': {
    title: "William John's Pizza", category: 'Commercial', location: 'Bangalore', year: '2024',
    client_name: "William John's Pizza", size: '2,000 sq ft', duration: '4 months',
    project_images: ["/William john's pizza/elevation render 2.jpg"],
    overview: 'A modern commercial space designed for a pizza restaurant with an eye-catching elevation.',
    challenge: 'Creating an inviting commercial facade that stands out while supporting efficient operations.',
    solution: 'We designed a contemporary elevation with bold architectural elements and branding integration.',
    results: ['Distinctive commercial design','Enhanced brand visibility','Functional restaurant layout','Successful business launch'],
    pdf_url: '', recognition: '',
  },
}

function toSlug(project) {
  if (project.slug) return project.slug
  return project.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
}

export default function ProjectDetail() {
  const { slug } = useParams()
  const [project, setProject] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchProjects()
      .then(data => {
        const match = (data || []).find(p => toSlug(p) === slug)
        setProject(match || fallbackData[slug] || null)
      })
      .catch(() => setProject(fallbackData[slug] || null))
      .finally(() => setLoading(false))
  }, [slug])

  if (loading) {
    return <div className="pt-20 section-padding text-center text-gray-400">Loading…</div>
  }

  if (!project) {
    return (
      <div className="pt-20 section-padding text-center">
        <h1 className="text-2xl font-bold text-brand-900 mb-4">Project Not Found</h1>
        <Link to="/projects" className="btn-primary">Back to Projects</Link>
      </div>
    )
  }

  const images = project.project_images || project.images || []
  const results = project.results || []
  const client = project.client_name || project.client || ''

  return (
    <div className="pt-20">
      {/* Hero Gallery */}
      <section className="relative h-96 md:h-[500px] overflow-hidden">
        {images[0] && <img src={images[0]} alt={project.title} className="w-full h-full object-cover" />}
        <div className="absolute inset-0 bg-black/30" />
        <div className="absolute inset-0 flex items-end">
          <div className="container-custom text-white pb-8">
            <Link to="/projects" className="inline-flex items-center space-x-2 text-gray-300 hover:text-white mb-4 transition-colors">
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Projects</span>
            </Link>
            <div className="flex items-center space-x-4 mb-4">
              <span className="bg-brand-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                {project.category}
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold">{project.title}</h1>
          </div>
        </div>
      </section>

      {/* Project Info Bar */}
      <section className="py-12 bg-white border-b border-gray-200">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="flex items-center space-x-3">
              <MapPin className="w-5 h-5 text-brand-600" />
              <div>
                <div className="text-sm text-muted">Location</div>
                <div className="font-medium">{project.location}</div>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <Calendar className="w-5 h-5 text-brand-600" />
              <div>
                <div className="text-sm text-muted">Completed</div>
                <div className="font-medium">{project.year}</div>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <Users className="w-5 h-5 text-brand-600" />
              <div>
                <div className="text-sm text-muted">Client</div>
                <div className="font-medium">{client}</div>
              </div>
            </div>
            <div>
              {project.pdf_url ? (
                <a
                  href={project.pdf_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-2 text-brand-600 hover:text-brand-700 font-medium"
                >
                  <Download className="w-4 h-4" />
                  <span>Download PDF</span>
                </a>
              ) : (
                <div className="flex items-center space-x-2 text-gray-300 font-medium cursor-default select-none">
                  <Download className="w-4 h-4" />
                  <span>No PDF available</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Project Details */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-12">
              {project.overview && (
                <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                  <h2 className="text-2xl font-bold text-brand-900 mb-6">Project Overview</h2>
                  <p className="text-lg text-muted leading-relaxed">{project.overview}</p>
                </motion.div>
              )}
              {project.challenge && (
                <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}>
                  <h2 className="text-2xl font-bold text-brand-900 mb-6">The Challenge</h2>
                  <p className="text-lg text-muted leading-relaxed">{project.challenge}</p>
                </motion.div>
              )}
              {project.solution && (
                <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.4 }}>
                  <h2 className="text-2xl font-bold text-brand-900 mb-6">Our Solution</h2>
                  <p className="text-lg text-muted leading-relaxed">{project.solution}</p>
                </motion.div>
              )}
              {images.length > 1 && (
                <motion.div
                  initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.6 }}
                  className="grid grid-cols-1 md:grid-cols-2 gap-6"
                >
                  {images.slice(1).map((image, index) => (
                    <div key={index} className="rounded-lg overflow-hidden shadow-lg h-80 flex items-center justify-center bg-gray-100">
                      <img src={image} alt={`${project.title} - Image ${index + 2}`} className="max-w-full max-h-full object-contain" />
                    </div>
                  ))}
                </motion.div>
              )}
            </div>

            {/* Sidebar */}
            <div className="space-y-8">
              <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }} className="bg-white rounded-lg p-6 shadow-sm">
                <h3 className="text-lg font-semibold text-brand-900 mb-4">Project Details</h3>
                <div className="space-y-4">
                  {project.size && <div><div className="text-sm text-muted">Size</div><div className="font-medium">{project.size}</div></div>}
                  {project.duration && <div><div className="text-sm text-muted">Duration</div><div className="font-medium">{project.duration}</div></div>}
                  {project.recognition && <div><div className="text-sm text-muted">Recognition</div><div className="font-medium">{project.recognition}</div></div>}
                </div>
              </motion.div>

              {results.length > 0 && (
                <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.2 }} className="bg-white rounded-lg p-6 shadow-sm">
                  <h3 className="text-lg font-semibold text-brand-900 mb-4">Results</h3>
                  <ul className="space-y-3">
                    {results.map((result, index) => (
                      <li key={index} className="flex items-start space-x-2">
                        <div className="w-2 h-2 bg-brand-600 rounded-full mt-2 flex-shrink-0" />
                        <span className="text-muted text-sm">{result}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-brand-900 text-white">
        <div className="container-custom text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <h2 className="text-3xl font-bold mb-6">Inspired by This Project?</h2>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Let's discuss how we can bring your vision to life with the same level of excellence.
            </p>
            <Link to="/contact" className="btn-primary">Start Your Project</Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
