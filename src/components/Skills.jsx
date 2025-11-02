import { motion, useInView } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { useRef } from 'react'
import { 
  Code2, 
  Server, 
  Database, 
  GitBranch, 
  Cloud, 
  Shield,
  CheckCircle
} from 'lucide-react'

/**
 * Skills Section Component
 * Displays technical skills categorized by domain
 * 
 * @param {Object} skillsRef - Reference for smooth scrolling
 */
const Skills = ({ skillsRef }) => {
  const { t } = useTranslation()

  // Skill categories with icons and items
  const skills = [
    {
      category: 'backend',
      icon: Server,
      color: '#6366f1',
      items: ['Node.js', 'NestJS', 'Express.js', 'TypeScript']
    },
    {
      category: 'database',
      icon: Database,
      color: '#10b981',
      items: ['MongoDB', 'PostgreSQL', 'Redis', 'Prisma ORM']
    },
    {
      category: 'devops',
      icon: Cloud,
      color: '#f59e0b',
      items: ['Docker', 'Kubernetes', 'AWS', 'CI/CD']
    },
    {
      category: 'security',
      icon: Shield,
      color: '#ef4444',
      items: ['JWT', 'OAuth2', 'Encryption', 'Best Practices']
    },
    {
      category: 'tools',
      icon: GitBranch,
      color: '#8b5cf6',
      items: ['Git', 'Postman', 'Swagger', 'Jest']
    },
    {
      category: 'architecture',
      icon: Code2,
      color: '#06b6d4',
      items: ['REST API', 'GraphQL', 'Microservices', 'Clean Code']
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  return (
    <section ref={skillsRef} className="bg-gradient-to-br from-[#1a1a1a] to-[#0a0a0a] py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <motion.h2 
          className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-center mb-16 relative bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {t('skills.title')}
          <span className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-24 h-1 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full" />
        </motion.h2>

        {/* Skills Grid */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {skills.map((skill, index) => (
            <SkillCard key={index} skill={skill} index={index} t={t} />
          ))}
        </motion.div>
      </div>
    </section>
  )
}

/**
 * Individual Skill Card Component
 * Displays a single skill category with icon and items
 */
const SkillCard = ({ skill, index, t }) => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const Icon = skill.icon

  return (
    <motion.div
      ref={ref}
      className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-md cursor-pointer hover:border-indigo-500 hover:shadow-[0_10px_40px_rgba(0,0,0,0.3)] transition-all duration-300"
      variants={{
        hidden: { opacity: 0, y: 50 },
        visible: { 
          opacity: 1, 
          y: 0,
          transition: { duration: 0.5, delay: index * 0.1 }
        }
      }}
      animate={isInView ? "visible" : "hidden"}
      whileHover={{ y: -10, scale: 1.02 }}
      transition={{ type: "spring", stiffness: 300 }}
    >
      {/* Skill Icon */}
      <div 
        className="w-16 h-16 bg-white/10 border-2 border-indigo-500 rounded-xl flex items-center justify-center mb-6 text-indigo-500"
        style={{ borderColor: skill.color }}
      >
        <Icon className="w-8 h-8" style={{ color: skill.color }} />
      </div>
      
      {/* Skill Category Title */}
      <h3 className="text-2xl mb-6 text-white">{t(`skills.${skill.category}`)}</h3>
      
      {/* Skill Items List */}
      <ul className="flex flex-col gap-3">
        {skill.items.map((item, idx) => (
          <motion.li
            key={idx}
            className="flex items-center gap-3 text-white/80 hover:text-white hover:translate-x-2 transition-all duration-200"
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
            transition={{ delay: 0.2 + idx * 0.05 }}
          >
            <CheckCircle size={16} style={{ color: skill.color }} />
            {item}
          </motion.li>
        ))}
      </ul>
    </motion.div>
  )
}

export default Skills

