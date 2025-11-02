import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { useRef } from 'react'

/**
 * Hero Section Component
 * Displays the main hero section with profile image and introduction
 * 
 * @param {Function} scrollToSection - Function to scroll to different sections
 * @param {string} dir - Text direction (rtl/ltr)
 */
const Hero = ({ scrollToSection, dir }) => {
  const { t } = useTranslation()
  
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5
      }
    }
  }

  return (
    <section className="min-h-screen flex items-center justify-center relative px-4 sm:px-6 lg:px-8 pt-32 pb-16">
      <motion.div 
        className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-[1fr_1.5fr] gap-8 lg:gap-16 items-center"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Profile Image */}
        <motion.div 
          className="relative w-full max-w-sm mx-auto aspect-square"
          variants={itemVariants}
          whileHover={{ scale: 1.05 }}
          transition={{ type: "spring", stiffness: 300 }}
        >
          <img 
            src="/101404857.jpeg" 
            alt="Alireza Zamani - Backend Developer" 
            className="w-full h-full object-cover rounded-full border-4 border-indigo-500 relative z-10 shadow-[0_0_50px_rgba(99,102,241,0.5)]" 
          />
          <motion.div 
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-gradient-radial from-indigo-500/30 to-transparent rounded-full -z-0"
            animate={{
              scale: [1, 1.1, 1],
              opacity: [0.5, 0.7, 0.5]
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        </motion.div>

        {/* Hero Text Content */}
        <motion.div 
          className={`flex flex-col gap-6 ${dir === 'rtl' ? 'text-right' : 'text-left'}`} 
          variants={itemVariants}
        >
          <motion.h1 
            className="text-4xl sm:text-5xl lg:text-7xl font-extrabold bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent leading-tight"
            initial={{ x: dir === 'rtl' ? 100 : -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            {/* Display name in Persian */}
            {dir === 'rtl' ? (
              <>
                <span className="text-indigo-400">علیرضا زمانی</span>
                <br />
              </>
            ) : (
              <>
                <span className="text-indigo-400">Alireza Zamani</span>
                <br />
              </>
            )}
            {t('hero.title')}
          </motion.h1>
          <motion.div 
            className="text-xl sm:text-2xl text-indigo-500 font-semibold font-mono"
            initial={{ x: dir === 'rtl' ? 100 : -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            {t('hero.subtitle')}
          </motion.div>
          <motion.p 
            className="text-base sm:text-lg lg:text-xl text-white/70 leading-relaxed"
            initial={{ x: dir === 'rtl' ? 100 : -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            {t('hero.description')}
          </motion.p>
          
          {/* Call to Action Buttons */}
          <motion.div 
            className={`flex flex-wrap gap-6 mt-4 ${dir === 'rtl' ? 'sm:justify-end' : ''}`}
            initial={{ x: dir === 'rtl' ? 100 : -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            <motion.button
              onClick={() => scrollToSection('contact')}
              whileHover={{ scale: 1.05, boxShadow: "0 10px 30px rgba(99, 102, 241, 0.3)" }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 text-base font-semibold rounded-xl bg-gradient-to-r from-indigo-500 to-purple-500 text-white shadow-lg shadow-indigo-500/40 hover:shadow-xl hover:shadow-indigo-500/50 transition-all"
            >
              {t('hero.btnContact')}
            </motion.button>
            <motion.button
              onClick={() => scrollToSection('projects')}
              whileHover={{ scale: 1.05, boxShadow: "0 10px 30px rgba(99, 102, 241, 0.2)" }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 text-base font-semibold rounded-xl bg-white/10 text-white border-2 border-indigo-500/50 hover:border-indigo-500 hover:bg-indigo-500/10 transition-all"
            >
              {t('hero.btnProjects')}
            </motion.button>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div 
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-4xl text-white/50"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      >
        ↓
      </motion.div>
    </section>
  )
}

export default Hero

