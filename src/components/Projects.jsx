import { motion, useInView } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { useRef } from 'react'
import { ExternalLink } from 'lucide-react'

/**
 * Projects Section Component
 * Displays featured projects with images, descriptions, and tech stacks
 * 
 * @param {Object} projectsRef - Reference for smooth scrolling
 */
const Projects = ({ projectsRef }) => {
  const { t } = useTranslation()

  // Featured projects data
  const projects = [
    {
      title: 'project1Title',
      description: 'project1Desc',
      tech: ['NestJS', 'MongoDB', 'Redis', 'Stripe', 'RabbitMQ'],
      status: 'completed',
      link: '#',
      image: '/project1.jpg' // Placeholder - add your project images
    },
    {
      title: 'project2Title',
      description: 'project2Desc',
      tech: ['Node.js', 'Socket.io', 'PostgreSQL', 'Redis', 'Docker'],
      status: 'completed',
      link: '#',
      image: '/project2.jpg' // Placeholder - add your project images
    },
    {
      title: 'project3Title',
      description: 'project3Desc',
      tech: ['NestJS', 'TimescaleDB', 'Kafka', 'Grafana', 'AWS'],
      status: 'inProgress',
      link: '#',
      image: '/project3.jpg' // Placeholder - add your project images
    }
  ]

  return (
    <section ref={projectsRef} className="bg-black/50 py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <motion.h2 
          className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-center mb-16 relative bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {t('projects.title')}
          <span className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-24 h-1 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full" />
        </motion.h2>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={index} project={project} index={index} t={t} />
          ))}
        </div>
      </div>
    </section>
  )
}

/**
 * Individual Project Card Component
 * Displays project details with image, description, tech stack, and status
 */
const ProjectCard = ({ project, index, t }) => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <motion.div
      ref={ref}
      className="bg-white/5 border border-white/10 rounded-3xl overflow-hidden backdrop-blur-md hover:border-indigo-500 hover:shadow-[0_10px_40px_rgba(99,102,241,0.2)] transition-all duration-300 flex flex-col hover:-translate-y-2 group"
      initial={{ opacity: 0, y: 100 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 100 }}
      transition={{ duration: 0.6, delay: index * 0.2 }}
    >
      {/* Project Image */}
      <div className="relative h-48 overflow-hidden bg-gradient-to-br from-indigo-500/20 to-purple-500/20">
        <motion.img
          src={project.image}
          alt={t(`projects.${project.title}`)}
          className="w-full h-full object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          onError={(e) => {
            // Fallback to gradient if image not found
            e.target.style.display = 'none'
          }}
        />
        {/* Animated gradient background when no image */}
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/40 via-purple-500/40 to-pink-500/40 animate-pulse" />
      </div>

      {/* Project Content */}
      <div className="p-6 flex flex-col gap-4 flex-grow">
        {/* Title and Status */}
        <div className="flex justify-between items-start gap-4">
          <h3 className="text-xl font-bold text-white">{t(`projects.${project.title}`)}</h3>
          <span className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap shrink-0 ${
            project.status === 'completed' 
              ? 'bg-green-500/20 text-green-500 border border-green-500' 
              : 'bg-blue-500/20 text-blue-500 border border-blue-500'
          }`}>
            {t(`projects.status.${project.status}`)}
          </span>
        </div>

        {/* Description */}
        <p className="text-white/70 leading-relaxed text-sm flex-grow">
          {t(`projects.${project.description}`)}
        </p>

        {/* Tech Stack */}
        <div className="flex flex-wrap gap-2">
          {project.tech.map((tech, idx) => (
            <motion.span
              key={idx}
              className="bg-indigo-500/10 text-indigo-500 px-3 py-1 rounded-full text-xs border border-indigo-500/30 hover:bg-indigo-500/20 hover:border-indigo-500 transition-all cursor-pointer"
              initial={{ opacity: 0, scale: 0 }}
              animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0 }}
              transition={{ delay: 0.3 + idx * 0.05 }}
              whileHover={{ scale: 1.1 }}
            >
              {tech}
            </motion.span>
          ))}
        </div>

        {/* View Project Link */}
        <motion.a
          href={project.link}
          className="inline-flex items-center gap-2 text-indigo-500 font-semibold text-sm transition-colors hover:text-purple-500"
          whileHover={{ x: 5 }}
        >
          {t('projects.viewProject')} <ExternalLink size={16} />
        </motion.a>
      </div>
    </motion.div>
  )
}

export default Projects

