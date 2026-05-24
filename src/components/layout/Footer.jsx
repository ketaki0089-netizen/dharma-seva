import { motion } from 'framer-motion'
import { Heart, Mail, Phone, MapPin, Facebook, Twitter, Instagram, Youtube } from 'lucide-react'
import { navLinks } from '../../data/siteData.js'

const socialLinks = [
  { icon: Facebook, href: '#', label: 'Facebook' },
  { icon: Twitter, href: '#', label: 'Twitter' },
  { icon: Instagram, href: '#', label: 'Instagram' },
  { icon: Youtube, href: '#', label: 'YouTube' },
]

const quickLinks = [
  { label: 'About Us', href: '#mission' },
  { label: 'Our Campaigns', href: '#campaigns' },
  { label: 'Impact Stories', href: '#impact' },
  { label: 'Volunteer', href: '#contact' },
  { label: 'Donate', href: '#contact' },
  { label: 'Annual Reports', href: '#' },
]

export default function Footer() {
  const handleNavClick = (href) => {
    if (href === '#') return
    const id = href.replace('#', '')
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <footer className="bg-charcoal relative overflow-hidden">
      {/* Decorative top border */}
      <div className="h-px bg-gradient-to-r from-transparent via-saffron-500 to-transparent" />

      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 20% 50%, #f97316 0%, transparent 50%),
                           radial-gradient(circle at 80% 20%, #d97706 0%, transparent 40%)`,
        }} />
      </div>

      <div className="relative z-10 container-max px-4 md:px-8 lg:px-16 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-14">

          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-full bg-saffron-500 flex items-center justify-center">
                <span className="text-white font-display text-lg">ॐ</span>
              </div>
              <div>
                <div className="font-display font-semibold text-lg text-ivory leading-none">Dharma Seva</div>
                <div className="text-xs font-body text-saffron-400 tracking-widest uppercase leading-none mt-0.5">Serve · Uplift · Unite</div>
              </div>
            </div>
            <p className="font-body text-sm text-ivory/50 leading-relaxed mb-5">
              A spiritual community committed to selfless service and uplifting humanity through compassion, wisdom, and collective action.
            </p>
            {/* Social */}
            <div className="flex gap-3">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  whileHover={{ scale: 1.1, y: -2 }}
                  aria-label={label}
                  className="w-9 h-9 rounded-full bg-white/5 hover:bg-saffron-500 border border-white/10 hover:border-saffron-500 flex items-center justify-center transition-all duration-200 group"
                >
                  <Icon className="w-4 h-4 text-ivory/50 group-hover:text-white transition-colors" strokeWidth={1.5} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-body font-semibold text-ivory text-sm uppercase tracking-widest mb-5">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => handleNavClick(link.href)}
                    className="font-body text-sm text-ivory/50 hover:text-saffron-400 transition-colors duration-200 cursor-pointer flex items-center gap-2 group"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-saffron-500/30 group-hover:bg-saffron-500 transition-colors" />
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Campaigns */}
          <div>
            <h4 className="font-body font-semibold text-ivory text-sm uppercase tracking-widest mb-5">Our Work</h4>
            <ul className="space-y-3">
              {['Annadaan', 'Vidya Jyoti', 'Arogya Seva', 'Griha Nirman', 'Jal Raksha', 'Prakriti Seva'].map((item) => (
                <li key={item}>
                  <button
                    onClick={() => handleNavClick('#campaigns')}
                    className="font-body text-sm text-ivory/50 hover:text-saffron-400 transition-colors duration-200 cursor-pointer flex items-center gap-2 group"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-saffron-500/30 group-hover:bg-saffron-500 transition-colors" />
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-body font-semibold text-ivory text-sm uppercase tracking-widest mb-5">Contact</h4>
            <ul className="space-y-4">
              <li className="flex gap-3">
                <MapPin className="w-4 h-4 text-saffron-500 flex-shrink-0 mt-0.5" strokeWidth={1.5} />
                <span className="font-body text-sm text-ivory/50 leading-relaxed">
                  12, Seva Marg, Haridwar — 249401<br />Uttarakhand, India
                </span>
              </li>
              <li className="flex gap-3">
                <Mail className="w-4 h-4 text-saffron-500 flex-shrink-0 mt-0.5" strokeWidth={1.5} />
                <a href="mailto:seva@dharmaseva.org" className="font-body text-sm text-ivory/50 hover:text-saffron-400 transition-colors">
                  seva@dharmaseva.org
                </a>
              </li>
              <li className="flex gap-3">
                <Phone className="w-4 h-4 text-saffron-500 flex-shrink-0 mt-0.5" strokeWidth={1.5} />
                <a href="tel:+911234567890" className="font-body text-sm text-ivory/50 hover:text-saffron-400 transition-colors">
                  +91 12345 67890
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-body text-xs text-ivory/30 flex items-center gap-1.5">
            Made with <Heart className="w-3 h-3 text-saffron-500 fill-saffron-500" /> for humanity · © 2025 Dharma Seva Foundation
          </p>
          <p className="font-body text-xs text-ivory/30">
            Registered NGO · 80G & FCRA Certified · All donations tax deductible
          </p>
        </div>
      </div>
    </footer>
  )
}
