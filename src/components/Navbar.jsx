import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { Globe } from 'lucide-react'

/**
 * Navigation Bar Component
 * Displays navigation menu and language toggle
 * 
 * @param {Function} scrollToSection - Function to scroll to different sections
 * @param {string} activeSection - Currently active section
 * @param {Function} toggleLanguage - Function to toggle language
 * @param {string} dir - Text direction (rtl/ltr)
 */
const Navbar = ({ scrollToSection, activeSection, toggleLanguage, dir }) => {
  const { t } = useTranslation()

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed top-0 left-0 right-0 z-[1000] backdrop-blur-xl bg-black/80 border-b border-white/10 py-4"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
        {/* Logo */}
        <motion.div 
          className="text-2xl font-bold bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent cursor-pointer"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          &lt;Dev/&gt;
        </motion.div>

        {/* Navigation Links and Language Toggle */}
        <div className="flex items-center gap-4 md:gap-8">
          <div className={`flex gap-4 ${dir === 'rtl' ? 'flex-row-reverse' : ''}`}>
            {['home', 'about', 'skills', 'projects', 'contact'].map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item)}
                className={`px-3 py-2 rounded-lg transition-all duration-300 text-sm md:text-base relative ${
                  activeSection === item 
                    ? 'text-indigo-500 bg-indigo-500/20' 
                    : 'text-white/70 hover:text-white hover:bg-indigo-500/10'
                }`}
              >
                {t(`nav.${item}`)}
                {activeSection === item && (
                  <motion.div
                    className={`absolute bottom-0 left-1/2 -translate-x-1/2 w-1/2 h-0.5 bg-gradient-to-r from-indigo-500 to-purple-500`}
                    layoutId="underline"
                  />
                )}
              </button>
            ))}
          </div>

          {/* Language Toggle Button */}
          <motion.button
            onClick={toggleLanguage}
            className="p-2 rounded-lg bg-white/10 hover:bg-indigo-500/20 transition-colors"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <Globe className="w-5 h-5 text-white" />
          </motion.button>
        </div>
      </div>
    </motion.nav>
  )
}

export default Navbar

