import { useEffect, useRef, useState } from 'react'
import { motion, useScroll } from 'framer-motion'
import { useTranslation } from 'react-i18next'

// Import components
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Footer from './components/Footer'

/**
 * Main App Component
 * Portfolio website for Alireza Zamani - Backend Developer
 * Features:
 * - Bilingual support (English/Persian) with i18next
 * - Responsive design with Tailwind CSS
 * - Smooth animations with Framer Motion
 * - Dark theme with modern UI
 */
function App() {
  const { t, i18n } = useTranslation()
  const currentLang = i18n.language
  const [activeSection, setActiveSection] = useState('home')
  const [dir, setDir] = useState('ltr')
  const { scrollYProgress } = useScroll()
  
  // Toggle between English and Persian
  const toggleLanguage = () => {
    const newLang = currentLang === 'en' ? 'fa' : 'en'
    i18n.changeLanguage(newLang)
    localStorage.setItem('i18nextLng', newLang)
  }

  // Set document direction and language based on current language
  useEffect(() => {
    const newDir = currentLang === 'fa' ? 'rtl' : 'ltr'
    setDir(newDir)
    document.documentElement.dir = newDir
    document.documentElement.lang = currentLang
  }, [currentLang])
  
  // Create refs for all sections for smooth scrolling
  const sections = {
    home: useRef(null),
    about: useRef(null),
    skills: useRef(null),
    projects: useRef(null),
    contact: useRef(null)
  }

  // Smooth scroll to section
  const scrollToSection = (sectionId) => {
    sections[sectionId]?.current?.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    })
  }

  // Track active section on scroll
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200
      
      for (const [section, ref] of Object.entries(sections)) {
        if (ref.current) {
          const { offsetTop, offsetHeight } = ref.current
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section)
            break
          }
        }
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [sections])

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a0a0a] to-[#1a1a1a] text-white relative overflow-x-hidden">
      {/* Progress Bar - Shows scroll progress */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 origin-left z-[9999]" 
        style={{ scaleX: scrollYProgress }}
      />

      {/* Navigation */}
      <Navbar 
        scrollToSection={scrollToSection}
        activeSection={activeSection}
        toggleLanguage={toggleLanguage}
        dir={dir}
      />

      {/* Hero Section */}
      <Hero 
        scrollToSection={scrollToSection}
        dir={dir}
      />

      {/* About Section */}
      <About aboutRef={sections.about} />

      {/* Skills Section */}
      <Skills skillsRef={sections.skills} />

      {/* Projects Section */}
      <Projects projectsRef={sections.projects} />

      {/* Contact Section */}
      <Contact contactRef={sections.contact} />

      {/* Footer */}
      <Footer />
    </div>
  )
}

export default App
