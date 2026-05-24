import { motion } from 'framer-motion'

export default function StatsCard({ value, label, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.9 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: 'easeOut' }}
      whileHover={{ y: -4, scale: 1.03 }}
      className="glass-card rounded-2xl p-6 text-center group cursor-default"
    >
      <div className="text-3xl md:text-4xl font-display font-bold text-gradient-saffron mb-1 group-hover:scale-110 transition-transform duration-300">
        {value}
      </div>
      <div className="text-sm font-body text-earth-500 tracking-wide uppercase font-medium">
        {label}
      </div>
    </motion.div>
  )
}
