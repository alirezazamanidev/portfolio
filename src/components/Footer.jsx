import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'

/**
 * Footer Component
 * Displays copyright and attribution information
 */
const Footer = () => {
  const { t } = useTranslation()

  return (
    <footer className="bg-black/80 border-t border-white/10 py-8 text-center">
      <motion.p
        className="text-white/50"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        © {new Date().getFullYear()} {t('footer.text')}
      </motion.p>
    </footer>
  )
}

export default Footer

