import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { Github, Linkedin, Mail, Phone, Instagram } from 'lucide-react'

/**
 * Contact Section Component
 * Displays contact information and social media links
 * 
 * @param {Object} contactRef - Reference for smooth scrolling
 */
const Contact = ({ contactRef }) => {
  const { t } = useTranslation()

  // Contact links configuration
  const contacts = [
    { icon: Mail, label: 'email', link: 'mailto:alirezazamani.dev@gmail.com', color: '#6366f1' },
    { icon: Phone, label: 'phone', link: 'tel:+989123456789', color: '#10b981' },
    { icon: Github, label: 'github', link: 'https://github.com/alirezazamani', color: '#1f2937' },
    { icon: Linkedin, label: 'linkedin', link: 'https://linkedin.com/in/alirezazamani', color: '#0ea5e9' },
    { icon: Instagram, label: 'instagram', link: 'https://instagram.com/alirezazamani.dev', color: '#e4405f' }
  ]

  return (
    <section ref={contactRef} className="bg-gradient-to-br from-[#1a1a1a] to-[#0a0a0a] py-24 text-center">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <motion.h2 
          className="text-3xl sm:text-4xl lg:text-5xl font-extrabold mb-8 relative bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {t('contact.title')}
        </motion.h2>

        {/* Subtitle */}
        <motion.p 
          className="text-xl text-white/70 mb-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {t('contact.subtitle')}
        </motion.p>

        {/* Contact Links Grid */}
        <div className="flex flex-wrap justify-center gap-6">
          {contacts.map((contact, index) => (
            <motion.a
              key={index}
              href={contact.link}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center gap-4 p-8 bg-white/5 border border-white/10 rounded-3xl text-white/70 hover:text-white backdrop-blur-md transition-all duration-300 min-w-[140px] hover:border-indigo-500 hover:shadow-lg group"
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
              whileHover={{ scale: 1.1, y: -5 }}
            >
              <contact.icon className="w-10 h-10 transition-transform group-hover:scale-110" />
              <span className="font-semibold">{t(`contact.${contact.label}`)}</span>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Contact

