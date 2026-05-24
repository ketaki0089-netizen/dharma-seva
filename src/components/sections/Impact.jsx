import { motion } from 'framer-motion'
import * as Icons from 'lucide-react'
import SectionHeading from '../common/SectionHeading.jsx'
import TestimonialCard from '../common/TestimonialCard.jsx'
import { testimonials, impactMetrics } from '../../data/siteData.js'

export default function Impact() {
  return (
    <section id="impact" className="relative overflow-hidden">
      {/* Dark half */}
      <div className="bg-charcoal section-padding relative">
        {/* Background decoration */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-saffron-500/5" />
          <div className="absolute -bottom-20 -left-20 w-64 h-64 rounded-full bg-gold-400/5" />
          {/* Subtle mandala pattern */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] opacity-5">
            <span style={{ fontSize: '600px', lineHeight: 1, fontFamily: 'serif', color: 'white' }}>ॐ</span>
          </div>
        </div>

        <div className="container-max relative z-10">
          <SectionHeading
            eyebrow="Real Stories"
            title={<>Voices of <span className="font-accent italic text-saffron-400">Change</span></>}
            subtitle="Every number has a name. Every statistic is a story. These are a few of the lives transformed by your generosity."
            light={true}
          />

          {/* Testimonials */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
            {testimonials.map((t, i) => (
              <TestimonialCard key={t.id} testimonial={t} index={i} />
            ))}
          </div>

          {/* Impact Metrics */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="border border-white/10 rounded-3xl p-8 md:p-12 bg-white/5 backdrop-blur-sm"
          >
            <div className="text-center mb-10">
              <p className="font-body text-xs tracking-[0.3em] uppercase text-saffron-400 mb-3">Trust Indicators</p>
              <h3 className="font-display text-3xl md:text-4xl text-ivory">
                Why <span className="font-accent italic text-saffron-400">thousands</span> trust us
              </h3>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {impactMetrics.map((item, i) => {
                const Icon = Icons[item.icon] || Icons.Star
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.1 }}
                    whileHover={{ scale: 1.05 }}
                    className="text-center group"
                  >
                    <div className="w-12 h-12 rounded-xl bg-saffron-500/10 border border-saffron-500/20 flex items-center justify-center mx-auto mb-3 group-hover:bg-saffron-500/20 transition-colors">
                      <Icon className="w-6 h-6 text-saffron-400" strokeWidth={1.5} />
                    </div>
                    <div className="font-display text-2xl md:text-3xl text-gradient-saffron font-bold mb-1">
                      {item.metric}
                    </div>
                    <div className="font-body text-xs text-ivory/50 leading-relaxed">
                      {item.description}
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Journey steps - light section */}
      <div className="bg-saffron-50 py-20 px-4 md:px-8 lg:px-16">
        <div className="container-max">
          <SectionHeading
            eyebrow="How It Works"
            title={<>Your Seva <span className="font-accent italic text-gradient-saffron">Journey</span></>}
            subtitle="It takes just one step to begin changing a life."
          />

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
            {/* Connector line */}
            <div className="hidden md:block absolute top-8 left-[12.5%] right-[12.5%] h-px bg-gradient-to-r from-saffron-200 via-saffron-400 to-saffron-200" />

            {[
              { step: '01', title: 'Choose a Cause', icon: 'Heart', desc: 'Browse our campaigns and find what resonates with your values.' },
              { step: '02', title: 'Make Your Gift', icon: 'IndianRupee', desc: 'Donate securely. Every amount, however small, creates ripples.' },
              { step: '03', title: 'We Act', icon: 'Zap', desc: 'Your donation reaches the ground within 48 hours through vetted partners.' },
              { step: '04', title: 'See the Impact', icon: 'Eye', desc: 'Receive transparent updates and impact reports directly to your inbox.' },
            ].map((item, i) => {
              const Icon = Icons[item.icon] || Icons.Heart
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.12 }}
                  className="flex flex-col items-center text-center"
                >
                  <div className="relative mb-5 z-10">
                    <div className="w-16 h-16 rounded-full bg-white border-2 border-saffron-200 flex items-center justify-center shadow-md">
                      <Icon className="w-7 h-7 text-saffron-500" strokeWidth={1.5} />
                    </div>
                    <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-saffron-500 text-white text-[10px] font-bold font-body flex items-center justify-center">
                      {item.step.replace('0', '')}
                    </span>
                  </div>
                  <h4 className="font-display text-lg text-charcoal mb-2">{item.title}</h4>
                  <p className="font-body text-sm text-earth-400 leading-relaxed">{item.desc}</p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
