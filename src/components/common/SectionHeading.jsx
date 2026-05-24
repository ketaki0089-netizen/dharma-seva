import { motion } from 'framer-motion'

export default function SectionHeading({ eyebrow, title, subtitle, centered = true, light = false }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, ease: 'easeOut' }}
      className={`mb-14 ${centered ? 'text-center' : 'text-left'}`}
    >
      {eyebrow && (
        <div className={`lotus-divider mb-4 ${centered ? 'justify-center' : 'justify-start'}`}>
          <span className={`font-body text-xs tracking-[0.25em] uppercase font-medium ${light ? 'text-saffron-300' : 'text-saffron-500'}`}>
            {eyebrow}
          </span>
        </div>
      )}

      <h2 className={`font-display text-4xl md:text-5xl lg:text-6xl leading-tight mb-4 ${light ? 'text-ivory' : 'text-charcoal'}`}>
        {typeof title === 'string' ? (
          title
        ) : title}
      </h2>

      {subtitle && (
        <p className={`font-body text-lg md:text-xl max-w-2xl leading-relaxed ${centered ? 'mx-auto' : ''} ${light ? 'text-saffron-200' : 'text-earth-500'}`}>
          {subtitle}
        </p>
      )}
    </motion.div>
  )
}
