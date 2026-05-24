import { motion } from 'framer-motion'
import * as Icons from 'lucide-react'
import Button from './Button.jsx'

export default function CampaignCard({ campaign, index = 0 }) {
  const Icon = Icons[campaign.icon] || Icons.Heart

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay: index * 0.08, ease: 'easeOut' }}
      whileHover={{ y: -6 }}
      className="bg-white rounded-3xl p-7 shadow-sm hover:shadow-xl transition-all duration-400 border border-saffron-100/50 group flex flex-col"
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-5">
        <div className="w-13 h-13 rounded-2xl bg-saffron-50 flex items-center justify-center group-hover:bg-saffron-500 transition-colors duration-300">
          <Icon className="w-6 h-6 text-saffron-500 group-hover:text-white transition-colors duration-300" strokeWidth={1.5} />
        </div>
        <span className={`text-xs font-medium px-3 py-1 rounded-full font-body ${campaign.tagColor}`}>
          {campaign.tag}
        </span>
      </div>

      {/* Category */}
      <span className="text-xs uppercase tracking-widest text-earth-400 font-medium font-body mb-2">
        {campaign.category}
      </span>

      {/* Title */}
      <h3 className="font-display text-xl text-charcoal mb-3 leading-snug group-hover:text-saffron-600 transition-colors duration-300">
        {campaign.title}
      </h3>

      {/* Description */}
      <p className="text-earth-500 font-body text-sm leading-relaxed mb-5 flex-grow">
        {campaign.description}
      </p>

      {/* Beneficiaries */}
      <div className="flex items-center gap-2 mb-5 bg-saffron-50 rounded-xl px-4 py-2.5">
        <Icons.TrendingUp className="w-4 h-4 text-saffron-500 flex-shrink-0" strokeWidth={2} />
        <span className="text-sm font-medium text-saffron-700 font-body">{campaign.beneficiaries}</span>
      </div>

      {/* CTA */}
      <Button variant="ghost" size="sm" className="self-start border-saffron-200 text-saffron-600 hover:bg-saffron-50">
        Learn more
        <Icons.ArrowRight className="w-4 h-4 ml-1" />
      </Button>
    </motion.div>
  )
}
