import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { CheckCircle, ArrowRight } from 'lucide-react'
import { fetchPackages } from '../lib/packagesService'

// Fallback packages data in case database is unavailable
const fallbackPackages = [
  {
    id: 'basic',
    name: 'Basic',
    tagline: 'Essential quality for smart budgets',
    price: 'Starting from ₹1,599/sq ft',
    color: 'from-slate-700 to-slate-900',
    accent: 'bg-slate-600',
    border: 'border-slate-200 hover:border-slate-400',
    feature_highlights: [
      'Architectural Layout (2D)',
      'Basic Elevation',
      'Structural Design',
      'Standard Materials',
      'Essential Fixtures & Fittings',
    ]
  },
  {
    id: 'classic',
    name: 'Classic',
    tagline: 'Balanced design with superior finishes',
    price: 'Starting from ₹1,999/sq ft',
    color: 'from-amber-700 to-amber-900',
    accent: 'bg-amber-700',
    border: 'border-amber-200 hover:border-amber-400',
    badge: 'Most Popular',
    feature_highlights: [
      '3D Elevation & Interior Views',
      'Electrical & Plumbing Drawings',
      'Premium Material Selection',
      'Custom Kitchen & Bath Fittings',
      'Interior Design Consultation',
    ]
  },
  {
    id: 'premium',
    name: 'Premium',
    tagline: 'Luxury living with no compromises',
    price: 'Starting from ₹2,499/sq ft',
    color: 'from-zinc-800 to-black',
    accent: 'bg-zinc-700',
    border: 'border-zinc-200 hover:border-zinc-500',
    feature_highlights: [
      'Full 3D Walkthrough & Renders',
      'Landscape & Home Automation',
      'Premium Imported Materials',
      'Jacuzzi, False Ceiling & More',
      'Dedicated Project Manager',
    ]
  }
]

// Determine styling based on package name
function getPackageStyle(name) {
  const lowerName = name.toLowerCase()
  if (lowerName.includes('basic')) {
    return {
      color: 'from-slate-700 to-slate-900',
      accent: 'bg-slate-600',
      border: 'border-slate-200 hover:border-slate-400'
    }
  } else if (lowerName.includes('classic')) {
    return {
      color: 'from-amber-700 to-amber-900',
      accent: 'bg-amber-700',
      border: 'border-amber-200 hover:border-amber-400'
    }
  } else if (lowerName.includes('premium')) {
    return {
      color: 'from-zinc-800 to-black',
      accent: 'bg-zinc-700',
      border: 'border-zinc-200 hover:border-zinc-500'
    }
  }
  // Default style
  return {
    color: 'from-gray-700 to-gray-900',
    accent: 'bg-gray-600',
    border: 'border-gray-200 hover:border-gray-400'
  }
}

export default function Packages() {
  const [packages, setPackages] = useState(fallbackPackages)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadPackages = async () => {
      try {
        const data = await fetchPackages()
        if (data && data.length > 0) {
          // Merge database data with styling
          const enrichedData = data.map(pkg => ({
            ...pkg,
            ...getPackageStyle(pkg.name)
          }))
          setPackages(enrichedData)
        }
      } catch (error) {
        console.error('Failed to load packages:', error)
        // Keep fallback data on error
      } finally {
        setLoading(false)
      }
    }
    loadPackages()
  }, [])

  return (
    <div className="pt-20 min-h-screen bg-gray-50">
      {/* Hero */}
      <section
        className="section-padding text-white"
        style={{ background: 'linear-gradient(to bottom right, #111827, #4B5563)' }}
      >
        <div className="container-custom text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4" style={{ color: '#D8AE90' }}>
              Our Packages
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Choose the package that fits your vision and budget. Every package is crafted
              with Buildtecture's commitment to quality and detail.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Package Cards */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {packages.map((pkg, index) => (
              <motion.div
                key={pkg.id}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className={`relative bg-white rounded-2xl shadow-lg border-2 ${pkg.border} transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 flex flex-col`}
              >
                {/* Popular badge */}
                {pkg.badge && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <span className="bg-amber-600 text-white text-xs font-bold px-4 py-1.5 rounded-full shadow-md tracking-wide">
                      {pkg.badge}
                    </span>
                  </div>
                )}

                {/* Card header */}
                <div className={`bg-gradient-to-br ${pkg.color} rounded-t-2xl p-8 text-white text-center`}>
                  <h2 className="text-3xl font-bold mb-2">{pkg.name}</h2>
                  <p className="text-white/80 text-sm">{pkg.tagline}</p>
                  <p className="mt-4 font-semibold text-white/90 text-base">{pkg.price}</p>
                </div>

                {/* Highlights */}
                <div className="p-6 flex-1 flex flex-col">
                  <ul className="space-y-3 flex-1">
                    {(pkg.feature_highlights || []).map((item, i) => (
                      <li key={i} className="flex items-start gap-3 text-sm text-gray-700">
                        <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>

                  <Link
                    to={`/packages/${pkg.id}`}
                    className="mt-8 flex items-center justify-center gap-2 w-full py-3 rounded-xl font-semibold text-white transition-all duration-200 hover:opacity-90 hover:gap-3 group"
                    style={{ background: `var(--color-accent, #B07D56)` }}
                  >
                    View {pkg.name} Package
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-white border-t border-gray-100">
        <div className="container-custom text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold text-gray-900 mb-3">Not sure which package suits you?</h3>
            <p className="text-gray-500 mb-6">Talk to our team and we'll help you choose the right fit.</p>
            <Link to="/contact" className="btn-primary inline-flex items-center gap-2">
              Get a Free Consultation
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
