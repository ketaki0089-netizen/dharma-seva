import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, Clock } from 'lucide-react'
import SectionHeading from '../common/SectionHeading.jsx'
import ContactForm from '../common/ContactForm.jsx'

const contactDetails = [
  {
    icon: MapPin,
    title: 'Head Office',
    lines: ['12, Seva Marg, Haridwar', 'Uttarakhand — 249401, India'],
  },
  {
    icon: Mail,
    title: 'Email',
    lines: ['seva@dharmaseva.org', 'media@dharmaseva.org'],
  },
  {
    icon: Phone,
    title: 'Phone',
    lines: ['+91 12345 67890', '+91 98765 43210'],
  },
  {
    icon: Clock,
    title: 'Working Hours',
    lines: ['Mon–Sat: 9:00 AM – 6:00 PM', 'Sunday: Closed (Day of Seva)'],
  },
]

export default function Contact() {
  return (
    <section id="contact" className="section-padding bg-ivory relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-saffron-200 to-transparent" />

      {/* Background decorations */}
      <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-saffron-50/60 blur-3xl pointer-events-none" />
      <div className="absolute top-20 left-0 w-64 h-64 rounded-full bg-earth-50/40 blur-2xl pointer-events-none" />

      <div className="container-max relative z-10">
        <SectionHeading
          eyebrow="Connect With Us"
          title={<>Begin Your <span className="font-accent italic text-gradient-saffron">Seva</span> Today</>}
          subtitle="Whether you want to donate, volunteer, or partner with us — every connection is sacred. We'd love to hear from you."
        />

        <div className="grid lg:grid-cols-5 gap-10 items-start">
          {/* Left: Contact info */}
          <div className="lg:col-span-2 space-y-5">
            {/* Big CTA */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="bg-gradient-to-br from-saffron-500 to-earth-600 rounded-3xl p-8 text-ivory mb-8 relative overflow-hidden"
            >
              {/* Om watermark */}
              <div className="absolute right-4 bottom-2 opacity-10 text-[100px] font-display leading-none">ॐ</div>
              <div className="relative z-10">
                <span className="font-body text-xs tracking-[0.25em] uppercase text-saffron-200 block mb-2">Start Here</span>
                <h3 className="font-display text-2xl mb-3">Every rupee finds its purpose</h3>
                <p className="font-body text-sm text-ivory/80 leading-relaxed mb-6">
                  97% of all donations are deployed directly to field operations. Our promise to you.
                </p>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                  <span className="font-body text-xs text-ivory/70">Accepting donations 24/7</span>
                </div>
              </div>
            </motion.div>

            {/* Contact items */}
            {contactDetails.map((detail, i) => {
              const Icon = detail.icon
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  className="flex gap-4 p-4 rounded-2xl bg-white border border-saffron-50 hover:border-saffron-200 transition-colors group"
                >
                  <div className="w-10 h-10 rounded-xl bg-saffron-50 group-hover:bg-saffron-500 flex items-center justify-center flex-shrink-0 transition-colors duration-300">
                    <Icon className="w-5 h-5 text-saffron-500 group-hover:text-white transition-colors duration-300" strokeWidth={1.5} />
                  </div>
                  <div>
                    <div className="font-body text-xs uppercase tracking-wider text-earth-400 font-medium mb-1">{detail.title}</div>
                    {detail.lines.map((line, j) => (
                      <div key={j} className="font-body text-sm text-charcoal">{line}</div>
                    ))}
                  </div>
                </motion.div>
              )
            })}
          </div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-3 bg-white rounded-3xl p-8 md:p-10 shadow-sm border border-saffron-50"
          >
            <div className="mb-8">
              <h3 className="font-display text-2xl text-charcoal mb-2">Send us a message</h3>
              <p className="font-body text-sm text-earth-400">We respond to every message within 24 hours.</p>
            </div>
            <ContactForm />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
