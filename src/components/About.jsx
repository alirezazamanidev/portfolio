import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { Brain, Zap, TrendingUp } from 'lucide-react'

/**
 * About Section Component
 * Displays information about the developer with three key strengths
 * 
 * @param {string} ref - Reference for smooth scrolling
 */
const About = ({ aboutRef }) => {
  const { t } = useTranslation()

  return (
    <section ref={aboutRef} className="bg-black/50 py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <motion.h2 
          className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-center mb-16 relative bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {t('about.title')}
          <span className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-24 h-1 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full" />
        </motion.h2>
        
        {/* Strength Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {[
            { icon: Brain, title: 'card1Title', desc: 'card1Desc' },
            { icon: Zap, title: 'card2Title', desc: 'card2Desc' },
            { icon: TrendingUp, title: 'card3Title', desc: 'card3Desc' }
          ].map((card, idx) => (
            <motion.div 
              key={idx}
              className="bg-white/5 border border-white/10 rounded-3xl p-8 text-center backdrop-blur-md hover:border-indigo-500 hover:shadow-[0_10px_40px_rgba(99,102,241,0.2)] hover:-translate-y-2 transition-all duration-300"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.2 }}
            >
              <card.icon className="w-16 h-16 text-indigo-500 mx-auto mb-4" />
              <h3 className="text-2xl mb-4 text-white">{t(`about.${card.title}`)}</h3>
              <p className="text-white/70 leading-relaxed">{t(`about.${card.desc}`)}</p>
            </motion.div>
          ))}
        </div>

        {/* Description Text */}
        <motion.div 
          className="max-w-4xl mx-auto text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <p className="text-lg lg:text-xl leading-relaxed text-white/80">
            {t('about.description')}
          </p>
        </motion.div>
      </div>
    </section>
  )
}

export default About

