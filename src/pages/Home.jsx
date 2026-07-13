import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { 
  ArrowRight, 
  Star,
  Building2,
  Sofa,
  Hammer,
  ClipboardCheck,
  Users,
  Wrench,
  CheckCircle,
  Clock,
  Phone,
  Mail,
  MapPin,
  Facebook,
  Instagram,
  Linkedin,
  Youtube,
  ChevronLeft,
  ChevronRight,
  TrendingUp,
  Award,
  Target
} from 'lucide-react'

const portfolioProjects = [
  {
    id: 1,
    title: 'Mr. Shridhar Residence',
    category: 'Residential',
    image: '/Mr.Shridhar/living room.jpg',
    slug: 'mr-shridhar-residence'
  },
  {
    id: 2,
    title: 'Mr. Ram Murat Residence',
    category: 'Residential',
    image: '/Mr. Ram Murat/updated view 2.jpg',
    slug: 'mr-ram-murat-residence'
  },
  {
    id: 3,
    title: 'Mr. Rohan Velani Residence',
    category: 'Residential',
    image: '/Mr. Rohan Velani/daughter room 2.jpg',
    slug: 'mr-rohan-velani-residence'
  },
  {
    id: 4,
    title: 'Mr. Shiva Residence',
    category: 'Residential',
    image: '/Mr.Shiva/L1 01.jpg',
    slug: 'mr-shiva-residence'
  },
  {
    id: 5,
    title: "William John's Pizza",
    category: 'Commercial',
    image: "/William john's pizza/elevation render 2.jpg",
    slug: 'william-johns-pizza'
  }
]

export default function Home() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0)
  const portfolioScrollRef = useRef(null)
  const autoScrollRef = useRef(null)
  const isPausedRef = useRef(false)
  const posRef = useRef(0)

  // Continuous auto-scroll via rAF
  useEffect(() => {
    const el = portfolioScrollRef.current
    if (!el) return
    const speed = 1.2 // px per frame — increase for faster

    const step = () => {
      if (!isPausedRef.current && el) {
        posRef.current += speed
        // Seamless loop: when we've scrolled through the first copy, jump back
        const half = el.scrollWidth / 2
        if (posRef.current >= half) posRef.current -= half
        el.scrollLeft = posRef.current
      }
      autoScrollRef.current = requestAnimationFrame(step)
    }

    autoScrollRef.current = requestAnimationFrame(step)
    return () => cancelAnimationFrame(autoScrollRef.current)
  }, [])

  const scrollPortfolio = (dir) => {
    if (!portfolioScrollRef.current) return
    isPausedRef.current = true
    posRef.current = portfolioScrollRef.current.scrollLeft
    portfolioScrollRef.current.scrollBy({
      left: dir === 'left' ? -440 : 440,
      behavior: 'smooth'
    })
    // Resume auto-scroll after 2 s
    setTimeout(() => {
      if (portfolioScrollRef.current) {
        posRef.current = portfolioScrollRef.current.scrollLeft
      }
      isPausedRef.current = false
    }, 2000)
  }

  // Testimonial data
  const testimonials = [
    {
      rating: 5,
      review: "Working with this team was an absolute pleasure. The professionalism and attention to detail were evident from start to finish. I would highly recommend their services.",
      name: "Rohan Mehta",
      company: "Homeowner"
    },
    {
      rating: 5,
      review: "The quality of work exceeded our expectations. Every aspect of the project was handled with care, and the results speak for themselves. Truly outstanding.",
      name: "Ananya Sharma", 
      company: "Entrepreneur"
    },
    {
      rating: 5,
      review: "From initial consultation to final delivery, the process was smooth and professional. The team was always available to address our concerns. Highly satisfied.",
      name: "Vikram Patel",
      company: "Project Owner"
    }
  ]

  // Auto testimonial rotation
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial(prev => (prev + 1) % testimonials.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  const services = [
    {
      icon: Building2,
      title: "Architectural Design",
      description: "From concept to blueprint, we craft functional and aesthetically engaging designs tailored to your vision."
    },
    {
      icon: Sofa,
      title: "Interior Styling", 
      description: "Elegant interiors designed to reflect your taste—balancing style, comfort, and everyday functionality."
    },
    {
      icon: Hammer,
      title: "Sustainable Consulting",
      description: "Guidance on green materials and eco-conscious practices without compromising quality or budget."
    }
  ]

  const portfolio = [
    {
      title: "Mr. Shridhar Residence",
      category: "Residential",
      image: "/Mr.Shridhar/living room.jpg"
    },
    {
      title: "William John's Pizza",
      category: "Commercial",
      image: "/William john's pizza/elevation render 2.jpg"
    },
    {
      title: "Mr. Rohan Velani Residence",
      category: "Residential", 
      image: "/Mr. Rohan Velani/daughter room 2.jpg"
    },
    {
      title: "Mr. Ram Murat Project",
      category: "Residential",
      image: "/Mr. Ram Murat/updated view 2.jpg"
    }
  ]

  const processSteps = [
    {
      number: "01",
      title: "Consultation",
      description: "We start by understanding your vision, requirements, budget, and timeline.",
      icon: ClipboardCheck
    },
    {
      number: "02",
      title: "Planning & Design",
      description: "Detailed plans and design specifications crafted to match your vision.",
      icon: Users
    },
    {
      number: "03",
      title: "Execution",
      description: "Professional construction with quality checks and regular updates.",
      icon: Wrench
    },
    {
      number: "04",
      title: "Project Delivery",
      description: "Final walkthrough, documentation, and post-project support.",
      icon: CheckCircle
    }
  ]

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  return (
    <div className="bg-main">
      {/* Hero Section - Full Screen */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img 
            src="/images/hero-home.jpg" 
            alt="Modern Architecture"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-transparent"></div>
        </div>

        {/* Content Overlay */}
        <div className="relative z-10 container-custom">
          <div className="max-w-4xl">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              <h1 
                className="text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-serif leading-tight text-white font-bold"
                style={{
                  textShadow: '2px 2px 8px rgba(0,0,0,0.8), 0 0 20px rgba(0,0,0,0.6)'
                }}
              >
                Buildtecture
              </h1>
              
              <h2 
                className="text-3xl md:text-4xl lg:text-5xl font-serif leading-tight text-white"
                style={{
                  textShadow: '2px 2px 8px rgba(0,0,0,0.8), 0 0 20px rgba(0,0,0,0.6)'
                }}
              >
                where design meets durability
              </h2>
              
              <p 
                className="text-xl lg:text-2xl leading-relaxed text-white"
                style={{
                  textShadow: '1px 1px 4px rgba(0,0,0,0.7), 0 0 10px rgba(0,0,0,0.5)'
                }}
              >
                Premium architecture, construction, interiors and premium building materials.
              </p>
              
              <div className="flex flex-wrap gap-4 pt-4">
                <Link 
                  to="/projects" 
                  className="bg-accent hover:bg-[#9C6D46] text-white font-semibold px-8 py-4 rounded-lg transition-all duration-300 inline-flex items-center gap-2 shadow-xl hover:shadow-2xl transform hover:scale-105"
                >
                  Explore Projects
                </Link>
                <Link 
                  to="/contact" 
                  className="border-2 border-white bg-white/10 backdrop-blur-sm text-white hover:bg-white hover:text-primary font-semibold px-8 py-4 rounded-lg transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:scale-105"
                >
                  Get Quote
                </Link>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10"
        >
          <div className="flex flex-col items-center gap-2 text-white">
            <span 
              className="text-sm tracking-wider font-medium"
              style={{ textShadow: '1px 1px 3px rgba(0,0,0,0.7)' }}
            >
              SCROLL DOWN
            </span>
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-6 h-10 border-2 border-white rounded-full flex justify-center pt-2"
              style={{ boxShadow: '0 0 10px rgba(255,255,255,0.5)' }}
            >
              <div className="w-1 h-3 bg-white rounded-full"></div>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* Services Section */}
      <section className="section-spacing bg-alternate">
        <div className="container-custom">
          <div className="grid md:grid-cols-3 gap-12">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="service-icon-ref mb-6 mx-auto">
                  <service.icon className="w-8 h-8 text-accent" />
                </div>
                <h3 className="text-2xl font-serif text-primary mb-4">{service.title}</h3>
                <p className="text-secondary leading-relaxed">{service.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── About Us Summary ───────────────────────────────────────────── */}
      <section className="py-20 bg-main">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
            {/* Text */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true }}
            >
              <p className="text-accent font-semibold text-sm uppercase tracking-widest mb-3">Who We Are</p>
              <h2 className="text-4xl lg:text-5xl font-serif text-primary leading-tight mb-6">
                Building the Future,<br />One Project at a Time
              </h2>
              <p className="text-secondary text-lg leading-relaxed mb-6">
                For over 15 years, Buildtecture has been crafting spaces that inspire and endure. 
                We bring together architecture, construction, and interior design under one roof — 
                guided by a passion for quality and a commitment to your vision.
              </p>

              {/* 4 values in a 2×2 grid */}
              <div className="grid grid-cols-2 gap-5 mb-8">
                {[
                  { icon: Target, title: 'Quality First', text: 'Only the finest materials and proven methods.' },
                  { icon: Clock,  title: 'On Time',       text: 'Every project delivered on schedule.' },
                  { icon: Users,  title: 'Client-First',  text: 'Your vision guides every decision we make.' },
                  { icon: Award,  title: 'Sustainable',   text: 'Eco-conscious design at our core.' },
                ].map(({ icon: Icon, title, text }, i) => (
                  <motion.div
                    key={title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: i * 0.1 }}
                    viewport={{ once: true }}
                    className="flex gap-3 items-start"
                  >
                    <div className="flex-shrink-0 w-9 h-9 rounded-full bg-accent/10 flex items-center justify-center mt-0.5">
                      <Icon className="w-4 h-4 text-accent" />
                    </div>
                    <div>
                      <p className="font-semibold text-primary text-sm">{title}</p>
                      <p className="text-secondary text-xs leading-relaxed">{text}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              <Link to="/about" className="btn-primary inline-flex items-center gap-2">
                More About Us
              </Link>
            </motion.div>

            {/* Image */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="rounded-2xl overflow-hidden shadow-2xl aspect-[4/3]">
                <img
                  src="https://images.unsplash.com/photo-1600607687644-c7171b42498b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                  alt="Buildtecture team at work"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Floating stat badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                viewport={{ once: true }}
                className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-xl px-6 py-4 flex items-center gap-4"
              >
                <div className="text-3xl font-bold text-accent">15+</div>
                <div className="text-sm text-primary font-medium leading-tight">Years of<br/>Excellence</div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section className="py-16 bg-main">
        <div className="max-w-[1400px] mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl lg:text-5xl font-serif text-primary mb-4">Portfolio</h2>
            <p className="text-xl text-secondary">Our Recent Projects</p>
          </motion.div>

          {/* Scrollable strip with arrow buttons */}
          <div className="relative">
            {/* Left arrow */}
            <button
              onClick={() => scrollPortfolio('left')}
              aria-label="Scroll left"
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-3 z-10 bg-white hover:bg-gray-50 text-primary shadow-lg rounded-full p-3 transition-all duration-150 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-accent"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            {/* Right arrow */}
            <button
              onClick={() => scrollPortfolio('right')}
              aria-label="Scroll right"
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-3 z-10 bg-white hover:bg-gray-50 text-primary shadow-lg rounded-full p-3 transition-all duration-150 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-accent"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            {/* Scrollable row — projects duplicated for seamless infinite loop */}
            <div
              ref={portfolioScrollRef}
              className="portfolio-strip flex gap-6 overflow-x-hidden pb-3"
              style={{
                scrollbarWidth: 'none',
                msOverflowStyle: 'none',
              }}
              onMouseEnter={() => { isPausedRef.current = true }}
              onMouseLeave={() => {
                if (portfolioScrollRef.current) posRef.current = portfolioScrollRef.current.scrollLeft
                isPausedRef.current = false
              }}
            >
              <style>{`.portfolio-strip::-webkit-scrollbar { display: none; }`}</style>

              {/* Render twice for seamless loop */}
              {[...portfolioProjects, ...portfolioProjects].map((project, index) => (
                <div
                  key={`${project.id}-${index}`}
                  className="flex-shrink-0 w-[360px] sm:w-[420px]"
                >
                  <Link to={`/projects/${project.slug}`} className="block group">
                    <div className="relative overflow-hidden rounded-2xl shadow-lg aspect-[4/3]">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        loading="lazy"
                      />
                      {/* Dark overlay on hover */}
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300" />

                      {/* Category badge */}
                      <span className="absolute top-4 left-4 bg-accent text-white text-xs font-semibold px-3 py-1 rounded-full shadow">
                        {project.category}
                      </span>

                      {/* Title — slides up on hover */}
                      <div className="absolute bottom-0 left-0 right-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300 bg-gradient-to-t from-black/80 to-transparent p-5">
                        <p className="text-white font-semibold text-base leading-tight">{project.title}</p>
                        <p className="text-white/80 text-sm mt-1">View Project →</p>
                      </div>
                    </div>
                  </Link>
                </div>
              ))}
            </div>
          </div>

          {/* View all button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
            className="text-center mt-10"
          >
            <Link to="/projects" className="btn-primary inline-flex items-center gap-2">
              View All Projects
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ── Our Process Summary ────────────────────────────────────────── */}
      <section className="py-20 bg-alternate">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <p className="text-accent font-semibold text-sm uppercase tracking-widest mb-3">How We Work</p>
            <h2 className="text-4xl lg:text-5xl font-serif text-primary mb-4">Our Process</h2>
            <p className="text-secondary text-lg max-w-2xl mx-auto">
              A transparent, collaborative journey — from your first idea to the final handover.
            </p>
          </motion.div>

          {/* Steps */}
          <div className="relative">
            {/* Connecting line — desktop only */}
            <div className="hidden lg:block absolute top-10 left-[12.5%] right-[12.5%] h-0.5 bg-accent/20" />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                {
                  number: '01',
                  icon: ClipboardCheck,
                  title: 'Consultation',
                  text: 'We listen first. Understanding your vision, budget, and timeline before a single line is drawn.'
                },
                {
                  number: '02',
                  icon: Users,
                  title: 'Planning & Design',
                  text: 'Detailed drawings, 3D renders, and material specs — crafted to match exactly what you imagined.'
                },
                {
                  number: '03',
                  icon: Wrench,
                  title: 'Execution',
                  text: 'Skilled craftsmen, quality checks at every stage, and regular progress updates for you.'
                },
                {
                  number: '04',
                  icon: CheckCircle,
                  title: 'Handover',
                  text: 'A thorough final walkthrough, complete documentation, and ongoing post-project support.'
                }
              ].map((step, i) => (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: i * 0.12 }}
                  viewport={{ once: true }}
                  className="relative flex flex-col items-center text-center group"
                >
                  {/* Number circle */}
                  <div className="relative w-20 h-20 rounded-full bg-white border-2 border-accent/30 group-hover:border-accent flex items-center justify-center shadow-md mb-5 transition-all duration-300">
                    <step.icon className="w-8 h-8 text-accent" />
                    <span className="absolute -top-2 -right-2 w-6 h-6 bg-accent text-white text-xs font-bold rounded-full flex items-center justify-center">
                      {step.number}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-primary mb-2">{step.title}</h3>
                  <p className="text-secondary text-sm leading-relaxed">{step.text}</p>
                </motion.div>
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link to="/about" className="btn-primary inline-flex items-center gap-2">
              Learn More About Us
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Client Testimonials Section */}
      <section className="py-16 bg-alternate">
        <div className="max-w-[1400px] mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl lg:text-5xl font-serif text-primary mb-8">Client Testimonials</h2>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="testimonial-ref h-full"
              >
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-accent text-accent" />
                  ))}
                </div>
                
                <blockquote className="text-secondary mb-6 leading-relaxed">
                  "{testimonial.review}"
                </blockquote>
                
                <div>
                  <div className="font-semibold text-primary">
                    {testimonial.name}
                  </div>
                  <div className="text-secondary text-sm">
                    {testimonial.company}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          
          <div className="flex justify-center mt-8 space-x-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentTestimonial(index)}
                className={`w-3 h-3 rounded-full transition-colors ${
                  index === currentTestimonial ? 'bg-accent' : 'bg-gray-300'
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="container-custom">
          <div className="grid md:grid-cols-4 gap-10 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="stat-number mb-2">500+</div>
              <div className="text-secondary">Projects Completed</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <div className="stat-number mb-2">15+</div>
              <div className="text-secondary">Years Experience</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <div className="stat-number mb-2">98%</div>
              <div className="text-secondary">Client Satisfaction</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
            >
              <div className="stat-number mb-2">50+</div>
              <div className="text-secondary">Expert Team</div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-spacing cta-ref relative">
        <div className="cta-content container-custom text-center text-white">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto"
          >
            <h2 className="text-4xl lg:text-5xl font-serif mb-8" style={{ color: '#D1CBC3' }}>
              Let's Build Your Dream Project
            </h2>
            <Link to="/contact" className="btn-primary inline-flex items-center gap-2">
              Book Consultation
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="newsletter-ref">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="max-w-2xl mx-auto text-center"
          >
            <h2 className="text-3xl lg:text-4xl font-serif text-primary mb-6">
              Newsletter Signup
            </h2>
            <p className="text-secondary mb-8">
              Sign up for our newsletter, updates and offers
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <input
                type="email"
                placeholder="Your email address"
                className="flex-1 px-6 py-3 border-2 border-custom rounded-lg focus:outline-none focus:border-accent bg-white text-primary"
              />
              <button className="btn-primary px-8 py-3">
                Subscribe
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer Section */}
      <footer className="section-spacing bg-main border-t border-custom">
        <div className="container-custom">
          <div className="grid md:grid-cols-3 gap-12 mb-12">
            {/* Company Column */}
            <div>
              <h3 className="text-2xl font-serif text-primary mb-6">Buildtecture</h3>
              <p className="text-secondary mb-6 leading-relaxed">
                We create inspiring living spaces that stand the test of time, uniting functionality and aesthetics.
              </p>
              <div className="flex space-x-3">
                <a href="#" className="p-2 bg-white rounded hover:bg-accent hover:text-white transition-colors">
                  <Facebook className="w-5 h-5" />
                </a>
                <a href="#" className="p-2 bg-white rounded hover:bg-accent hover:text-white transition-colors">
                  <Instagram className="w-5 h-5" />
                </a>
                <a href="#" className="p-2 bg-white rounded hover:bg-accent hover:text-white transition-colors">
                  <Linkedin className="w-5 h-5" />
                </a>
                <a href="#" className="p-2 bg-white rounded hover:bg-accent hover:text-white transition-colors">
                  <Youtube className="w-5 h-5" />
                </a>
              </div>
            </div>

            {/* Quick Links Column */}
            <div>
              <h3 className="text-lg font-semibold text-primary mb-6">Quick Links</h3>
              <div className="space-y-3">
                <Link to="/about" className="block text-secondary hover:text-accent transition-colors">About</Link>
                <Link to="/services" className="block text-secondary hover:text-accent transition-colors">Services</Link>
                <Link to="/projects" className="block text-secondary hover:text-accent transition-colors">Projects</Link>
                <Link to="/packages/basic" className="block text-secondary hover:text-accent transition-colors">Packages</Link>
                <Link to="/blog" className="block text-secondary hover:text-accent transition-colors">Blog</Link>
                <Link to="/contact" className="block text-secondary hover:text-accent transition-colors">Contact</Link>
              </div>
            </div>

            {/* Contact Column */}
            <div>
              <h3 className="text-lg font-semibold text-primary mb-6">Contact Info</h3>
              <div className="space-y-3">
                <div className="flex items-start space-x-2">
                  <Phone className="w-5 h-5 text-accent mt-1 flex-shrink-0" />
                  <span className="text-secondary">+91 98765 43210</span>
                </div>
                <div className="flex items-start space-x-2">
                  <Mail className="w-5 h-5 text-accent mt-1 flex-shrink-0" />
                  <span className="text-secondary">info@buildtecture.in</span>
                </div>
                <div className="flex items-start space-x-2">
                  <MapPin className="w-5 h-5 text-accent mt-1 flex-shrink-0" />
                  <span className="text-secondary leading-relaxed">
                    123, Green Avenue<br />
                    Bangalore, India
                  </span>
                </div>
                <div className="text-secondary text-sm">Mon - Sat: 9:00 AM - 6:00 PM</div>
              </div>
            </div>
          </div>

          {/* Copyright */}
          <div className="border-t border-custom pt-8 text-center">
            <p className="text-secondary">
              © Buildtecture. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
