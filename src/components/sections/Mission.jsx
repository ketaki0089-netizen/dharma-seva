import { motion } from 'framer-motion'
import * as Icons from 'lucide-react'
import SectionHeading from '../common/SectionHeading.jsx'
import { missions } from '../../data/siteData.js'

function MissionCard({ mission, index }) {
  const Icon = Icons[mission.icon] || Icons.Heart

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: 'easeOut' }}
      whileHover={{ y: -5 }}
      className="group relative bg-white rounded-3xl p-8 shadow-sm hover:shadow-lg transition-all duration-400 border border-saffron-50 overflow-hidden"
    >
      {/* Hover background */}
      <div className="absolute inset-0 bg-gradient-to-br from-saffron-500/3 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400" />

      <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${mission.color} flex items-center justify-center mb-6 shadow-md`}>
        <Icon className="w-7 h-7 text-white" strokeWidth={1.5} />
      </div>
      <h3 className="font-display text-xl text-charcoal mb-3">{mission.title}</h3>
      <p className="font-body text-sm text-earth-500 leading-relaxed">{mission.description}</p>
    </motion.div>
  )
}

export default function Mission() {
  return (
    <section id="mission" className="section-padding bg-ivory relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-saffron-200 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-saffron-200 to-transparent" />

      <div className="container-max">
        {/* Two column layout */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">

          {/* Left: Story */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <div className="flex items-center gap-3 mb-5">
              <span className="w-8 h-px bg-saffron-400" />
              <span className="font-body text-xs tracking-[0.3em] uppercase text-saffron-500 font-medium">
                Our Story
              </span>
            </div>

            <h2 className="font-display text-4xl md:text-5xl text-charcoal leading-tight mb-6">
              Born from the{' '}
              <span className="font-accent italic text-gradient-saffron">
                conviction
              </span>{' '}
              that serving humanity is serving God
            </h2>

            <p className="font-body text-base text-earth-500 leading-relaxed mb-5">
              In 2007, a group of spiritual practitioners from the Himalayas descended to the plains — not to preach, but to serve. They had seen too much suffering in the shadow of plenty. Too many children without education. Too many families without food or shelter.
            </p>
            <p className="font-body text-base text-earth-500 leading-relaxed mb-8">
              They believed in a simple truth: <span className="text-charcoal font-medium">Nar-seva is Narayan-seva</span> — serving man is serving the Divine. Dharma Seva was born from that conviction, and has since grown into a movement touching over a lakh lives.
            </p>

            {/* Quote */}
            <div className="border-l-2 border-saffron-400 pl-5 mb-8">
              <p className="font-accent italic text-xl text-charcoal/80 leading-relaxed">
                "Let your life be your seva. Let every breath be an offering."
              </p>
              <p className="font-body text-sm text-earth-400 mt-2">— Swami Karuna Nanda, Founder</p>
            </div>

            {/* Trust badges */}
            <div className="flex flex-wrap gap-3">
              {['Registered NGO', 'FCRA Certified', '80G Tax Benefit', 'ISO 9001:2015'].map((badge) => (
                <span
                  key={badge}
                  className="flex items-center gap-1.5 text-xs font-body font-medium text-earth-600 bg-earth-50 rounded-full px-3 py-1.5 border border-earth-100"
                >
                  <Icons.Check className="w-3 h-3 text-saffron-500" />
                  {badge}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Right: Visual */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, ease: 'easeOut', delay: 0.15 }}
            className="relative"
          >
            {/* Main card */}
            <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-saffron-500 to-earth-600 aspect-square max-w-sm mx-auto lg:max-w-none">
              {/* Pattern overlay */}
              <div className="absolute inset-0 opacity-20" style={{
                backgroundImage: `radial-gradient(circle at 30% 70%, white 1px, transparent 1px),
                                  radial-gradient(circle at 70% 30%, white 1px, transparent 1px)`,
                backgroundSize: '30px 30px',
              }} />

              {/* Central Om */}
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-white/20 font-display" style={{ fontSize: '180px', lineHeight: 1 }}>ॐ</span>
              </div>

              {/* Content overlay */}
              <div className="absolute inset-0 flex flex-col justify-end p-8">
                <div className="glass-card rounded-2xl p-6">
                  <p className="font-accent italic text-lg text-charcoal mb-2">
                    "The smallest act of kindness is worth more than the grandest intention."
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-saffron-500 flex items-center justify-center text-white text-xs font-display">
                      K
                    </div>
                    <div>
                      <div className="text-xs font-body font-medium text-charcoal">Kamalabai, Beneficiary</div>
                      <div className="text-xs font-body text-earth-400">Annadaan Program, Nashik</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating badge */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
              className="absolute -top-5 -right-5 bg-white rounded-2xl shadow-xl p-4 border border-saffron-100"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-saffron-50 flex items-center justify-center">
                  <Icons.TrendingUp className="w-5 h-5 text-saffron-500" />
                </div>
                <div>
                  <div className="font-display font-bold text-lg text-charcoal leading-none">97%</div>
                  <div className="text-xs font-body text-earth-400">to ground ops</div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Mission cards */}
        <SectionHeading
          eyebrow="Our Pillars"
          title={<>What <span className="font-accent italic text-gradient-saffron">drives</span> us</>}
          subtitle="Four commitments that shape every project, every rupee, every life we touch."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {missions.map((mission, i) => (
            <MissionCard key={mission.id} mission={mission} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
