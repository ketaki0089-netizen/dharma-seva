import { motion } from 'framer-motion'
import { ArrowRight, Heart, Play } from 'lucide-react'
import Button from '../common/Button.jsx'
import StatsCard from '../common/StatsCard.jsx'
import { stats } from '../../data/siteData.js'

// Decorative Sanskrit Om symbol SVG
const OmSymbol = () => (
  <svg viewBox="0 0 200 200" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
    <text
      x="100" y="145"
      textAnchor="middle"
      fontSize="160"
      fontFamily="serif"
      fill="url(#omGrad)"
      opacity="0.15"
    >
      ॐ
    </text>
    <defs>
      <linearGradient id="omGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#f97316" />
        <stop offset="100%" stopColor="#d97706" />
      </linearGradient>
    </defs>
  </svg>
)

export default function Hero() {
  const handleNavClick = (href) => {
    const id = href.replace('#', '')
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden bg-ivory"
    >
      {/* Background elements */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Warm gradient */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-bl from-saffron-50 via-transparent to-transparent" />
        <div className="absolute bottom-0 left-0 w-1/3 h-2/3 bg-gradient-to-tr from-earth-50/60 via-transparent to-transparent" />

        {/* Large Om */}
        <div className="absolute right-0 top-0 w-1/2 h-full opacity-100 flex items-center">
          <OmSymbol />
        </div>

        {/* Floating circles */}
        <div className="animate-float absolute top-32 right-[42%] w-4 h-4 rounded-full bg-saffron-300/40" />
        <div className="animate-float-delay absolute top-56 right-[22%] w-2.5 h-2.5 rounded-full bg-gold-400/50" />
        <div className="animate-float-delay-2 absolute bottom-40 left-[30%] w-3 h-3 rounded-full bg-saffron-400/30" />
        <div className="animate-float absolute top-1/2 right-[15%] w-5 h-5 rounded-full bg-earth-300/20" />

        {/* Dot pattern */}
        <div className="absolute top-0 left-0 w-72 h-72 opacity-30" style={{
          backgroundImage: 'radial-gradient(circle, #f97316 1px, transparent 1px)',
          backgroundSize: '24px 24px',
          maskImage: 'radial-gradient(ellipse at 0% 0%, black 0%, transparent 70%)',
          WebkitMaskImage: 'radial-gradient(ellipse at 0% 0%, black 0%, transparent 70%)',
        }} />
      </div>

      {/* Content */}
      <div className="relative z-10 container-max section-padding pt-36 pb-16">
        <div className="max-w-3xl">

          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex items-center gap-3 mb-6"
          >
            <span className="w-8 h-px bg-saffron-400" />
            <span className="font-body text-xs tracking-[0.3em] uppercase text-saffron-500 font-medium">
              Spiritual · Social · Transformative
            </span>
          </motion.div>

          {/* Headline */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h1 className="font-display text-5xl md:text-6xl lg:text-7xl xl:text-8xl leading-[1.05] text-charcoal mb-6">
              Serve the{' '}
              <span className="font-accent italic text-gradient-saffron">Divine</span>
              <br />
              in Every{' '}
              <span className="relative">
                Soul
                <motion.span
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.7, delay: 1, ease: 'easeOut' }}
                  className="absolute bottom-1 left-0 right-0 h-[3px] bg-gradient-to-r from-saffron-400 to-gold-500 origin-left rounded-full"
                />
              </span>
            </h1>
          </motion.div>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="font-body text-lg md:text-xl text-earth-500 leading-relaxed max-w-xl mb-10"
          >
            Dharma Seva transforms communities through compassionate action rooted in ancient wisdom.
            Join thousands who have chosen service as their highest calling.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.55 }}
            className="flex flex-wrap gap-4 mb-16"
          >
            <Button
              variant="primary"
              size="lg"
              onClick={() => handleNavClick('#contact')}
              icon={<Heart className="w-5 h-5 fill-white/40" />}
            >
              Start Your Seva
            </Button>
            <Button
              variant="secondary"
              size="lg"
              onClick={() => handleNavClick('#campaigns')}
              icon={<ArrowRight className="w-4 h-4" />}
            >
              Explore Campaigns
            </Button>
          </motion.div>

          {/* Trust indicators */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="flex flex-wrap items-center gap-6 mb-12"
          >
            {['80G & FCRA Certified', 'ISO Certified', '18 Years of Service'].map((item) => (
              <div key={item} className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-saffron-400" />
                <span className="font-body text-xs text-earth-400 tracking-wide">{item}</span>
              </div>
            ))}
          </motion.div>

          {/* Stats row */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.85 }}
            className="grid grid-cols-2 sm:grid-cols-4 gap-3"
          >
            {stats.map((stat, i) => (
              <StatsCard key={stat.label} {...stat} index={i} />
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10"
      >
        <span className="font-body text-[10px] tracking-[0.3em] uppercase text-earth-300">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
          className="w-px h-8 bg-gradient-to-b from-saffron-400 to-transparent"
        />
      </motion.div>
    </section>
  )
}
