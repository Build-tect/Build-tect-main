import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { comparisonTable, disclaimer } from '../data/packagesData'

export default function Packages() {
  return (
    <div className="pt-20 min-h-screen bg-gray-50">

      {/* ── Hero ─────────────────────────────────────────────────────────── */}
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

      {/* ── Comparison Table ──────────────────────────────────────────────── */}
      <section className="section-padding">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mb-10 text-center"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
              Package Specifications
            </h2>
            <p className="text-gray-500 max-w-2xl mx-auto">
              Compare materials and specifications across all three packages in full detail.
            </p>
          </motion.div>

          <div className="overflow-x-auto rounded-2xl shadow-lg border border-gray-200">
            <table className="w-full min-w-[700px] border-collapse bg-white">

              {/* Sticky header */}
              <thead>
                <tr>
                  <th className="text-left px-6 py-4 bg-gray-900 text-white font-bold text-sm uppercase tracking-wider w-[28%]">
                    Material
                  </th>
                  <th className="px-6 py-4 bg-slate-700 text-white font-bold text-sm uppercase tracking-wider text-center w-[24%]">
                    Basic Package
                  </th>
                  <th className="px-6 py-4 bg-amber-700 text-white font-bold text-sm uppercase tracking-wider text-center w-[24%]">
                    Classic Package
                  </th>
                  <th className="px-6 py-4 bg-zinc-800 text-white font-bold text-sm uppercase tracking-wider text-center w-[24%]">
                    Premium Package
                  </th>
                </tr>
              </thead>

              <tbody>
                {comparisonTable.map((section, si) => (
                  <>
                    {/* Section header row */}
                    <tr key={`cat-${si}`}>
                      <td
                        colSpan={4}
                        className="px-6 py-3 text-xs font-bold uppercase tracking-widest text-white"
                        style={{ background: '#C0392B' }}
                      >
                        {section.category}
                      </td>
                    </tr>

                    {/* Data rows */}
                    {section.rows.map((row, ri) => (
                      <tr
                        key={`row-${si}-${ri}`}
                        className={ri % 2 === 0 ? 'bg-white' : 'bg-gray-50'}
                      >
                        <td className="px-6 py-4 text-sm font-semibold text-gray-800 border-b border-gray-100 align-top">
                          {row.material}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-700 border-b border-gray-100 text-center align-top">
                          {row.basic}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-700 border-b border-gray-100 text-center align-top">
                          {row.classic}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-700 border-b border-gray-100 text-center align-top">
                          {row.premium}
                        </td>
                      </tr>
                    ))}
                  </>
                ))}
              </tbody>
            </table>
          </div>

          {/* Disclaimer */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="mt-8 bg-gray-100 border border-gray-200 rounded-xl px-6 py-5"
          >
            <p className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-3">Disclaimer</p>
            <ul className="space-y-1.5">
              {disclaimer.map((item, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-gray-400 flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────────────────────── */}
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
