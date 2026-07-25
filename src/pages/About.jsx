import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Award, Users, Clock, Target, Quote } from 'lucide-react'
import SEO from '../components/ui/SEO'
import SmartImage from '../components/ui/SmartImage'

const team = [
  {
    name: 'David Thompson',
    role: 'Founder & Lead Architect',
    image: '/images/stock/team-portrait-1.jpg',
    bio: '20+ years of experience in sustainable architecture and urban planning.',
    quote: 'Great architecture has the power to transform lives and communities.'
  },
  {
    name: 'Sarah Mitchell',
    role: 'Construction Manager',
    // Source photo was removed upstream and 404'd; rendered as an initials
    // avatar until a real photo is supplied.
    image: null,
    bio: 'Expert in project management with a focus on quality and timely delivery.',
    quote: 'Excellence is in the details, and every detail matters in construction.'
  },
  {
    name: 'James Rodriguez',
    role: 'Senior Designer',
    image: '/images/stock/team-portrait-3.jpg',
    bio: 'Innovative designer specializing in modern residential and commercial spaces.',
    quote: 'Design is not just what it looks like, but how it works and feels.'
  },
  {
    name: 'Emily Chen',
    role: 'Materials Specialist',
    image: '/images/stock/team-portrait-4.jpg',
    bio: 'Expert in sustainable materials and green building technologies.',
    quote: 'Sustainable materials today create the legacy buildings of tomorrow.'
  }
]



const values = [
  {
    icon: Target,
    title: 'Quality First',
    description: 'We never compromise on quality, using only the finest materials and proven construction methods.'
  },
  {
    icon: Clock,
    title: 'Timely Delivery',
    description: 'We respect your time and consistently deliver projects on schedule without sacrificing quality.'
  },
  {
    icon: Users,
    title: 'Client Partnership',
    description: 'We work closely with clients throughout the entire process, ensuring their vision becomes reality.'
  },
  {
    icon: Award,
    title: 'Sustainable Design',
    description: 'Environmental responsibility is at the core of our design philosophy and material selection.'
  }
]

export default function About() {
  const [heroRef, heroInView] = useInView({ triggerOnce: true, threshold: 0.1 })
  const [teamRef, teamInView] = useInView({ triggerOnce: true, threshold: 0.1 })
  const [valuesRef, valuesInView] = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <div className="pt-20">
      <SEO
        path="/about"
        title="About Our Bengaluru Architecture Firm"
        description="Meet Buildtecture — a Bengaluru architecture and construction firm. Our team, values and approach to delivering premium spaces on time, built to last."
      />
      {/* Hero Section */}
      <section className="section-padding text-white" style={{ background: 'linear-gradient(to bottom right, #111827, #4B5563)' }} ref={heroRef}>
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto text-center"
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Building the Future, One Project at a Time
            </h1>
            <p className="text-xl md:text-2xl text-gray-200 leading-relaxed">
              For over 15 years, Buildtecture has been at the forefront of architectural innovation, 
              creating spaces that inspire, function beautifully, and stand the test of time.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission & Story */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={heroInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-brand-900 mb-6">
                Our Mission
              </h2>
              <p className="text-lg text-muted leading-relaxed mb-6">
                To create exceptional architectural experiences that enhance communities, 
                respect the environment, and exceed client expectations through innovative 
                design, quality construction, and sustainable practices.
              </p>
              <p className="text-lg text-muted leading-relaxed">
                We believe that great architecture has the power to transform lives and 
                communities. Every project we undertake is an opportunity to create something 
                meaningful that will serve generations to come.
              </p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={heroInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="relative"
            >
              <SmartImage
                src="/images/architectural-layout.jpg"
                alt="Architectural layout drawing for a Buildtecture project in Bengaluru"
                className="rounded-lg shadow-xl"
                sizes="(min-width: 1024px) 50vw, 100vw"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding bg-gray-50" ref={valuesRef}>
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={valuesInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-brand-900 mb-6">
              Why Choose Buildtecture
            </h2>
            <p className="text-xl text-muted max-w-3xl mx-auto">
              Our core values guide every decision we make and every project we undertake.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30, scale: 0.8 }}
                animate={valuesInView ? { opacity: 1, y: 0, scale: 1 } : {}}
                transition={{ 
                  duration: 0.6, 
                  delay: index * 0.1,
                  type: "spring",
                  stiffness: 100
                }}
                whileHover={{ 
                  y: -10,
                  transition: { duration: 0.2 }
                }}
                className="text-center group cursor-pointer"
              >
                <motion.div 
                  className="w-16 h-16 bg-brand-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:shadow-xl"
                  whileHover={{ 
                    scale: 1.1,
                    rotate: 360
                  }}
                  transition={{ duration: 0.5 }}
                >
                  <value.icon className="w-8 h-8 text-white" />
                </motion.div>
                <h3 className="text-xl font-semibold text-brand-900 mb-4 group-hover:text-brand-600 transition-colors duration-300">
                  {value.title}
                </h3>
                <p className="text-muted leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team - Inspired by adstudio9.com design */}
      <section className="section-padding bg-white" ref={teamRef}>
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={teamInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-20"
          >
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-brand-900 mb-8">
              Meet Our Team
            </h2>
            <p className="text-xl md:text-2xl text-muted max-w-4xl mx-auto leading-relaxed">
              Our diverse team of architects, designers, and construction experts 
              brings decades of combined experience to every project. We believe in the power 
              of collaboration and shared vision.
            </p>
          </motion.div>

          <div className="space-y-24">
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 50 }}
                animate={teamInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-16 items-center ${
                  index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''
                }`}
              >
                {/* Image */}
                <div className={`${index % 2 === 1 ? 'lg:col-start-2' : ''}`}>
                  <motion.div 
                    className="relative group"
                    whileHover={{ scale: 1.02 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="aspect-[4/5] overflow-hidden rounded-2xl shadow-xl">
                      {member.image ? (
                        <SmartImage
                          as={motion.img}
                          src={member.image}
                          alt={`${member.name}, ${member.role} at Buildtecture`}
                          className="w-full h-full object-cover"
                          sizes="(min-width: 1024px) 50vw, 100vw"
                          whileHover={{ scale: 1.1 }}
                          transition={{ duration: 0.7 }}
                        />
                      ) : (
                        <div
                          className="w-full h-full flex items-center justify-center bg-brand-100"
                          role="img"
                          aria-label={`${member.name}, ${member.role} at Buildtecture`}
                        >
                          <span className="text-6xl font-serif text-brand-600">
                            {member.name.split(' ').map((n) => n[0]).join('')}
                          </span>
                        </div>
                      )}
                    </div>
                    {/* Decorative element */}
                    <motion.div 
                      className="absolute -bottom-6 -right-6 w-24 h-24 bg-accent rounded-full opacity-20"
                      animate={{ 
                        scale: [1, 1.1, 1],
                        opacity: [0.2, 0.3, 0.2]
                      }}
                      transition={{ 
                        duration: 3,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                    />
                  </motion.div>
                </div>

                {/* Content */}
                <div className={`${index % 2 === 1 ? 'lg:col-start-1' : ''} space-y-8`}>
                  <div>
                    <h3 className="text-3xl md:text-4xl font-bold text-brand-900 mb-3">
                      {member.name}
                    </h3>
                    <p className="text-xl text-brand-600 font-medium mb-6">
                      {member.role}
                    </p>
                  </div>

                  {/* Quote */}
                  <div className="relative">
                    <Quote className="w-12 h-12 text-accent mb-6 opacity-50" />
                    <blockquote className="text-xl md:text-2xl text-brand-900 font-medium leading-relaxed mb-8 italic">
                      "{member.quote}"
                    </blockquote>
                  </div>

                  {/* Bio */}
                  <p className="text-lg text-muted leading-relaxed">
                    {member.bio}
                  </p>

                  {/* Decorative line */}
                  <div className="w-16 h-1 bg-accent rounded-full"></div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>


    </div>
  )
}