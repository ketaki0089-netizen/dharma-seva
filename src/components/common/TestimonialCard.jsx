import { motion } from 'framer-motion'
import { Quote, MapPin } from 'lucide-react'

export default function TestimonialCard({ testimonial, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay: index * 0.12, ease: 'easeOut' }}
      whileHover={{ y: -4 }}
      className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-3xl p-8 flex flex-col gap-5 group hover:bg-white/15 transition-all duration-300"
    >
      {/* Quote icon */}
      <Quote className="w-8 h-8 text-saffron-300 opacity-60" strokeWidth={1.5} />

      {/* Quote text */}
      <p className="font-accent italic text-xl text-ivory/90 leading-relaxed flex-grow">
        "{testimonial.quote}"
      </p>

      {/* Author */}
      <div className="flex items-center gap-4 pt-4 border-t border-white/10">
        <div className={`w-11 h-11 rounded-full ${testimonial.avatarColor} flex items-center justify-center text-white font-display font-semibold text-lg flex-shrink-0`}>
          {testimonial.avatar}
        </div>
        <div>
          <div className="text-ivory font-body font-semibold text-sm">{testimonial.name}</div>
          <div className="text-saffron-300 font-body text-xs">{testimonial.role}</div>
          <div className="flex items-center gap-1 mt-0.5">
            <MapPin className="w-3 h-3 text-ivory/40" />
            <span className="text-ivory/40 font-body text-xs">{testimonial.location}</span>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
