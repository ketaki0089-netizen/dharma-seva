import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Heart } from 'lucide-react'
import { navLinks } from '../../data/siteData.js'
import Button from '../common/Button.jsx'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30)

      // Active section detection
      const sections = navLinks.map(l => l.href.replace('#', ''))
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i])
        if (el && window.scrollY >= el.offsetTop - 120) {
          setActiveSection(sections[i])
          break
        }
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleNavClick = (href) => {
    setMenuOpen(false)
    const id = href.replace('#', '')
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-ivory/95 backdrop-blur-md shadow-sm shadow-saffron-100/50 border-b border-saffron-100/40'
            : 'bg-transparent'
        }`}
      >
        <div className="container-max px-4 md:px-8 lg:px-16">
          <div className="flex items-center justify-between h-18 py-4">
            {/* Logo */}
            <motion.a
              href="#home"
              onClick={() => handleNavClick('#home')}
              whileHover={{ scale: 1.02 }}
              className="flex items-center gap-3 cursor-pointer"
            >
              <div className="w-10 h-10 rounded-full bg-saffron-500 flex items-center justify-center shadow-md shadow-saffron-200">
                <span className="text-white font-display text-lg">ॐ</span>
              </div>
              <div>
                <div className={`font-display font-semibold text-lg leading-none transition-colors ${scrolled ? 'text-charcoal' : 'text-charcoal'}`}>
                  Dharma Seva
                </div>
                <div className="text-xs font-body text-saffron-500 tracking-widest uppercase leading-none mt-0.5">
                  Serve · Uplift · Unite
                </div>
              </div>
            </motion.a>

            {/* Desktop nav */}
            <div className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => handleNavClick(link.href)}
                  className={`
                    px-4 py-2 rounded-full text-sm font-body font-medium transition-all duration-200 cursor-pointer
                    ${activeSection === link.href.replace('#', '')
                      ? 'bg-saffron-50 text-saffron-600'
                      : 'text-earth-600 hover:text-saffron-600 hover:bg-saffron-50/50'
                    }
                  `}
                >
                  {link.label}
                </button>
              ))}
            </div>

            {/* CTA */}
            <div className="hidden md:flex items-center gap-3">
              <Button
                variant="primary"
                size="sm"
                onClick={() => handleNavClick('#contact')}
                icon={<Heart className="w-3.5 h-3.5" />}
              >
                Donate Now
              </Button>
            </div>

            {/* Mobile menu button */}
            <button
              className="md:hidden p-2 rounded-xl text-charcoal hover:bg-saffron-50 transition-colors"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
            className="fixed top-[72px] left-0 right-0 z-40 bg-ivory/98 backdrop-blur-md border-b border-saffron-100 shadow-lg md:hidden"
          >
            <div className="px-4 py-5 flex flex-col gap-1">
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => handleNavClick(link.href)}
                  className={`
                    px-4 py-3 rounded-xl text-sm font-body font-medium text-left transition-all duration-200
                    ${activeSection === link.href.replace('#', '')
                      ? 'bg-saffron-50 text-saffron-600'
                      : 'text-earth-600 hover:bg-saffron-50/50 hover:text-saffron-600'
                    }
                  `}
                >
                  {link.label}
                </button>
              ))}
              <div className="pt-3 border-t border-saffron-100 mt-2">
                <Button
                  variant="primary"
                  size="md"
                  className="w-full justify-center"
                  onClick={() => handleNavClick('#contact')}
                  icon={<Heart className="w-4 h-4" />}
                >
                  Donate Now
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
