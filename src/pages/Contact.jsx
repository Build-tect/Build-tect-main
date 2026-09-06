import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { MapPin, Phone, Mail, Clock, Send, Upload, X, CheckCircle2, Sparkles } from 'lucide-react'
import emailjs from '@emailjs/browser'
import { useQuote } from '../contexts/QuoteContext'

// ─── EmailJS credentials ─────────────────────────────────────────────────────
const EJS_SERVICE_ID  = 'service_g6i9avj'
const EJS_TEMPLATE_ID = 'template_q5nkg29'
const EJS_PUBLIC_KEY  = 'Bvu_rlmu4N3mgV-qQ'

const projectTypes = [
  'Residential Design',
  'Commercial Construction',
  'Renovation',
  'Materials Supply',
  'Consultation',
  'Other'
]

const budgetRanges = [
  'Under ₹40,00,000',
  '₹40,00,000 - ₹80,00,000',
  '₹80,00,000 - ₹2,00,00,000',
  '₹2,00,00,000 - ₹4,00,00,000',
  '₹4,00,00,000 - ₹8,00,00,000',
  'Over ₹8,00,00,000'
]

// ─── Success Popup ───────────────────────────────────────────────────────────
function SuccessPopup({ name, onClose }) {
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        style={{
          position: 'fixed', inset: 0, zIndex: 99998,
          background: 'rgba(0,0,0,0.65)',
          backdropFilter: 'blur(4px)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          padding: '20px',
        }}
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.7, opacity: 0, y: 40 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.8, opacity: 0, y: 20 }}
          transition={{ type: 'spring', stiffness: 260, damping: 22 }}
          onClick={e => e.stopPropagation()}
          style={{
            background: '#0d0d0a',
            borderRadius: 20,
            padding: '48px 40px',
            maxWidth: 480,
            width: '100%',
            textAlign: 'center',
            border: '1px solid rgba(183,135,90,0.3)',
            boxShadow: '0 32px 80px rgba(0,0,0,0.5), 0 0 0 1px rgba(183,135,90,0.1)',
            position: 'relative',
          }}
        >
          {/* Close button */}
          <button
            onClick={onClose}
            style={{
              position: 'absolute', top: 16, right: 16,
              background: 'rgba(255,255,255,0.06)',
              border: 'none', borderRadius: '50%',
              width: 32, height: 32, cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: 'rgba(255,255,255,0.5)',
            }}
          >
            <X size={16} />
          </button>

          {/* Animated check icon */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.15, type: 'spring', stiffness: 300, damping: 20 }}
            style={{ marginBottom: 24 }}
          >
            <div style={{
              width: 80, height: 80, borderRadius: '50%',
              background: 'linear-gradient(135deg, rgba(183,135,90,0.2), rgba(183,135,90,0.05))',
              border: '2px solid rgba(183,135,90,0.4)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              margin: '0 auto',
            }}>
              <CheckCircle2 size={40} color="#B7875A" strokeWidth={1.5} />
            </div>
          </motion.div>

          {/* Sparkle accent */}
          <motion.div
            animate={{ rotate: [0, 15, -15, 0], scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            style={{ position: 'absolute', top: 44, right: 52, opacity: 0.5 }}
          >
            <Sparkles size={18} color="#C9A84C" />
          </motion.div>
          <motion.div
            animate={{ rotate: [0, -10, 10, 0], scale: [1, 1.15, 1] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
            style={{ position: 'absolute', top: 44, left: 52, opacity: 0.5 }}
          >
            <Sparkles size={14} color="#C9A84C" />
          </motion.div>

          {/* Heading */}
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
            style={{
              color: '#fff',
              fontFamily: "'Playfair Display', serif",
              fontSize: 'clamp(22px, 4vw, 28px)',
              fontWeight: 700,
              marginBottom: 10,
              lineHeight: 1.2,
            }}
          >
            Request Received!
          </motion.h2>

          {/* Subtext */}
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
            style={{
              color: 'rgba(255,255,255,0.55)',
              fontFamily: "'Poppins', sans-serif",
              fontSize: 15,
              lineHeight: 1.7,
              marginBottom: 28,
            }}
          >
            Thank you{name ? `, ${name}` : ''}! Your quote request has been sent to our team.
            We'll review your project details and get back to you within{' '}
            <span style={{ color: '#B7875A', fontWeight: 500 }}>24 hours</span>.
          </motion.p>

          {/* Gold divider */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.45, duration: 0.5 }}
            style={{
              height: 1,
              background: 'linear-gradient(90deg, transparent, rgba(183,135,90,0.5), transparent)',
              marginBottom: 24,
            }}
          />

          {/* Promise tags */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.55 }}
            style={{ display: 'flex', justifyContent: 'center', gap: 12, flexWrap: 'wrap', marginBottom: 28 }}
          >
            {['Quick Response', 'Expert Advice', 'No Obligations'].map(tag => (
              <span key={tag} style={{
                background: 'rgba(183,135,90,0.12)',
                border: '1px solid rgba(183,135,90,0.25)',
                borderRadius: 20,
                padding: '4px 14px',
                color: '#B7875A',
                fontSize: 11,
                fontFamily: "'Poppins', sans-serif",
                letterSpacing: '0.05em',
              }}>{tag}</span>
            ))}
          </motion.div>

          {/* CTA button */}
          <motion.button
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={onClose}
            style={{
              background: 'linear-gradient(135deg, #B7875A, #D9B08C)',
              color: '#fff',
              border: 'none',
              borderRadius: 10,
              padding: '12px 40px',
              fontFamily: "'Poppins', sans-serif",
              fontWeight: 600,
              fontSize: 14,
              cursor: 'pointer',
              letterSpacing: '0.04em',
              boxShadow: '0 4px 20px rgba(183,135,90,0.3)',
            }}
          >
            Got It, Thanks!
          </motion.button>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}

// ─── Main Contact Page ───────────────────────────────────────────────────────
export default function Contact() {
  const [uploadedFiles, setUploadedFiles] = useState([])
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showPopup, setShowPopup] = useState(false)
  const [submitterName, setSubmitterName] = useState('')
  const [submitError, setSubmitError] = useState('')
  const { preferences, removePreference, clearPreferences } = useQuote()

  const { register, handleSubmit, formState: { errors }, reset } = useForm()

  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

  const handleFileUpload = (event) => {
    const files = Array.from(event.target.files)
    setUploadedFiles(prev => [...prev, ...files])
  }

  const removeFile = (index) => {
    setUploadedFiles(prev => prev.filter((_, i) => i !== index))
  }

  const onSubmit = async (data) => {
    setIsSubmitting(true)
    setSubmitError('')

    // Build the template params — these variable names must match
    // the {{variable}} placeholders in your EmailJS template
    const templateParams = {
      from_name:     `${data.firstName} ${data.lastName}`,
      from_email:    data.email,
      phone:         data.phone || 'Not provided',
      project_type:  data.projectType,
      budget_range:  data.budgetRange || 'Not specified',
      message:       data.message,
      material_prefs: preferences.map(p => p.name).join(', ') || 'None',
      attached_files: uploadedFiles.map(f => f.name).join(', ') || 'None',
      reply_to:      data.email,
    }

    try {
      await emailjs.send(
        EJS_SERVICE_ID,
        EJS_TEMPLATE_ID,
        templateParams,
        EJS_PUBLIC_KEY
      )
      setSubmitterName(data.firstName)
      setShowPopup(true)
      reset()
      setUploadedFiles([])
      clearPreferences()
    } catch (err) {
      console.error('EmailJS error:', err)
      setSubmitError('Failed to send your request. Please try again or email us directly at info@buildtecture.in')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="pt-20">
      {/* Success Popup */}
      {showPopup && (
        <SuccessPopup
          name={submitterName}
          onClose={() => setShowPopup(false)}
        />
      )}

      {/* Hero Section */}
      <section className="section-padding text-white" style={{ background: 'linear-gradient(to bottom right, #111827, #4B5563)' }}>
        <div className="container-custom text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6" style={{ color: '#D8AE90' }}>
              Let's Build Something Amazing Together
            </h1>
            <p className="text-xl md:text-2xl text-gray-200 max-w-3xl mx-auto">
              Ready to start your project? Get in touch with our team for a consultation
              and let's bring your vision to life.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="section-padding bg-gray-50" ref={ref}>
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="lg:col-span-1"
            >
              <h2 className="text-2xl font-bold text-brand-900 mb-8">Get in Touch</h2>

              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <MapPin className="w-6 h-6 text-brand-600 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-brand-900 mb-1">Address</h3>
                    <p className="text-muted">
                      #60/2, Sri Sai Samrudhi Layout<br />
                      Kammasandra, Gundur<br />
                      Bengaluru – 560049<br />
                      India
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <Phone className="w-6 h-6 text-brand-600 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-brand-900 mb-1">Phone</h3>
                    <a href="tel:+919606737378" className="text-muted hover:text-brand-600 transition-colors">
                      +91 96067 37378
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <Mail className="w-6 h-6 text-brand-600 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-brand-900 mb-1">Email</h3>
                    <a href="mailto:info@buildtecture.in" className="text-muted hover:text-brand-600 transition-colors">
                      info@buildtecture.in
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <Clock className="w-6 h-6 text-brand-600 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-brand-900 mb-1">Office Hours</h3>
                    <div className="text-muted space-y-1">
                      <p>Monday – Saturday: 10:00 AM – 6:00 PM</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Google Maps embed */}
              <div className="mt-8 rounded-lg overflow-hidden shadow-lg">
                <iframe
                  title="Buildtecture Location"
                  src="https://www.google.com/maps?q=60%2F2+Sri+Sai+Samrudhi+Layout%2C+Kammasandra%2C+Gundur%2C+Bengaluru+560049&output=embed"
                  width="100%"
                  height="256"
                  style={{ border: 0, display: 'block' }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="lg:col-span-2"
            >
              <div className="bg-white rounded-xl shadow-lg p-8">
                <h2 className="text-2xl font-bold text-brand-900 mb-8">Request a Quote</h2>

                {/* Error banner */}
                {submitError && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg"
                  >
                    <p className="text-red-800 text-sm">{submitError}</p>
                  </motion.div>
                )}

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                  {/* Name row */}
                  <motion.div
                    className="grid grid-cols-1 md:grid-cols-2 gap-6"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.1 }}
                  >
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">First Name *</label>
                      <input
                        type="text"
                        {...register('firstName', { required: 'First name is required' })}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500 transition-all duration-300 hover:border-brand-400"
                      />
                      {errors.firstName && (
                        <p className="mt-1 text-sm text-red-600">{errors.firstName.message}</p>
                      )}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Last Name *</label>
                      <input
                        type="text"
                        {...register('lastName', { required: 'Last name is required' })}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500 transition-all duration-300 hover:border-brand-400"
                      />
                      {errors.lastName && (
                        <p className="mt-1 text-sm text-red-600">{errors.lastName.message}</p>
                      )}
                    </div>
                  </motion.div>

                  {/* Email + Phone */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Email *</label>
                      <input
                        type="email"
                        {...register('email', {
                          required: 'Email is required',
                          pattern: { value: /^\S+@\S+$/i, message: 'Invalid email address' }
                        })}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500"
                      />
                      {errors.email && (
                        <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>
                      )}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Phone</label>
                      <input
                        type="tel"
                        {...register('phone')}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500"
                      />
                    </div>
                  </div>

                  {/* Project type + budget */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Project Type *</label>
                      <select
                        {...register('projectType', { required: 'Project type is required' })}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500"
                      >
                        <option value="">Select project type</option>
                        {projectTypes.map(type => (
                          <option key={type} value={type}>{type}</option>
                        ))}
                      </select>
                      {errors.projectType && (
                        <p className="mt-1 text-sm text-red-600">{errors.projectType.message}</p>
                      )}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Budget Range</label>
                      <select
                        {...register('budgetRange')}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500"
                      >
                        <option value="">Select budget range</option>
                        {budgetRanges.map(range => (
                          <option key={range} value={range}>{range}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Project description */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Project Description *</label>
                    <textarea
                      rows={6}
                      {...register('message', { required: 'Project description is required' })}
                      placeholder="Tell us about your project, timeline, and any specific requirements..."
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500"
                    />
                    {errors.message && (
                      <p className="mt-1 text-sm text-red-600">{errors.message.message}</p>
                    )}
                  </div>

                  {/* Material preferences */}
                  {preferences.length > 0 && (
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Material Preferences ({preferences.length})
                      </label>
                      <div className="bg-brand-50 border border-brand-200 rounded-lg p-4">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {preferences.map((pref) => (
                            <div key={pref.id} className="flex items-center justify-between bg-white p-3 rounded shadow-sm">
                              <div>
                                <p className="text-sm font-medium text-gray-900">{pref.name}</p>
                                <p className="text-xs text-gray-500">{pref.category}</p>
                              </div>
                              <button type="button" onClick={() => removePreference(pref.id)} className="text-red-500 hover:text-red-700">
                                <X className="w-4 h-4" />
                              </button>
                            </div>
                          ))}
                        </div>
                        <p className="text-xs text-gray-600 mt-3">These materials will be included in your quote request.</p>
                      </div>
                    </div>
                  )}

                  {/* File upload */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Attach Files (Plans, Images, Documents)
                    </label>
                    {/* Entire box is clickable — wraps the hidden input */}
                    <label
                      className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-brand-500 transition-colors cursor-pointer block"
                      style={{ display: 'block' }}
                    >
                      <input
                        type="file"
                        multiple
                        onChange={handleFileUpload}
                        className="hidden"
                        accept=".pdf,.jpg,.jpeg,.png,.dwg"
                      />
                      <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                      <p className="text-gray-600 mb-1">
                        <span className="text-brand-600 font-medium">Click anywhere here</span> or drag and drop files
                      </p>
                      <p className="text-sm text-gray-500">PDF, JPG, PNG, DWG — Max 10MB each</p>
                    </label>
                    {uploadedFiles.length > 0 && (
                      <div className="mt-4 space-y-2">
                        {uploadedFiles.map((file, index) => (
                          <div key={index} className="flex items-center justify-between bg-gray-50 p-3 rounded">
                            <span className="text-sm text-gray-700">{file.name}</span>
                            <button type="button" onClick={() => removeFile(index)} className="text-red-500 hover:text-red-700">
                              <X className="w-4 h-4" />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Submit */}
                  <motion.button
                    type="submit"
                    disabled={isSubmitting}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full bg-brand-600 hover:bg-brand-700 disabled:bg-gray-400 text-white font-semibold py-4 px-6 rounded-lg transition-all duration-300 flex items-center justify-center space-x-2 shadow-lg hover:shadow-xl"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white" />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-5 h-5" />
                        <span>Send Message</span>
                      </>
                    )}
                  </motion.button>

                  <p className="text-sm text-gray-500 text-center">
                    By submitting this form, you agree to our privacy policy and terms of service.
                  </p>
                </form>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  )
}
