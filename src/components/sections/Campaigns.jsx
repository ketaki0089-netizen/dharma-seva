import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import SectionHeading from '../common/SectionHeading.jsx'
import CampaignCard from '../common/CampaignCard.jsx'
import Button from '../common/Button.jsx'
import { campaigns } from '../../data/siteData.js'

const categories = ['All', 'Nutrition', 'Education', 'Healthcare', 'Shelter', 'Water', 'Environment']

export default function Campaigns() {
  const [active, setActive] = useState('All')

  const filtered = active === 'All'
    ? campaigns
    : campaigns.filter(c => c.category === active)

  return (
    <section id="campaigns" className="section-padding bg-white relative">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-saffron-100 to-transparent" />

      <div className="container-max">
        <SectionHeading
          eyebrow="Our Work"
          title={<>Campaigns of <span className="font-accent italic text-gradient-saffron">Transformation</span></>}
          subtitle="Each initiative is a thread in the tapestry of a more compassionate India. Find the cause that calls your heart."
        />

        {/* Filter tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <motion.button
              key={cat}
              onClick={() => setActive(cat)}
              whileTap={{ scale: 0.95 }}
              className={`
                px-5 py-2 rounded-full text-sm font-body font-medium transition-all duration-200 cursor-pointer border
                ${active === cat
                  ? 'bg-saffron-500 text-white border-saffron-500 shadow-md shadow-saffron-100'
                  : 'text-earth-500 border-earth-200 hover:border-saffron-300 hover:text-saffron-500 bg-white'
                }
              `}
            >
              {cat}
            </motion.button>
          ))}
        </div>

        {/* Cards grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((campaign, i) => (
              <motion.div
                key={campaign.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
              >
                <CampaignCard campaign={campaign} index={i} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mt-14"
        >
          <p className="font-body text-earth-400 text-sm mb-4">
            Can't find what you're looking for? We're always open to new partnerships.
          </p>
          <Button variant="secondary" size="md">
            Propose a Campaign
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
