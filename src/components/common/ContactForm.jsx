import { useState } from 'react'
import { motion } from 'framer-motion'
import { Send, CheckCircle } from 'lucide-react'
import Button from './Button.jsx'

const inputClass = `
  w-full bg-white border border-earth-200 rounded-xl px-4 py-3.5
  font-body text-charcoal placeholder-earth-300 text-sm
  focus:outline-none focus:ring-2 focus:ring-saffron-300 focus:border-saffron-400
  transition-all duration-200 hover:border-saffron-300
`

export default function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      setSubmitted(true)
    }, 1500)
  }

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center justify-center py-16 text-center gap-4"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 200, delay: 0.1 }}
        >
          <CheckCircle className="w-16 h-16 text-saffron-500" strokeWidth={1.5} />
        </motion.div>
        <h3 className="font-display text-2xl text-charcoal">Message Received</h3>
        <p className="font-body text-earth-500 max-w-xs">
          Thank you for reaching out. Our team will respond within 24 hours.
          <br /><span className="text-saffron-500 font-medium">Jai Seva. 🙏</span>
        </p>
        <Button variant="ghost" size="sm" onClick={() => { setSubmitted(false); setForm({ name: '', email: '', subject: '', message: '' }) }}>
          Send another message
        </Button>
      </motion.div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-medium text-earth-500 uppercase tracking-wider mb-1.5 font-body">
            Full Name
          </label>
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Your full name"
            required
            className={inputClass}
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-earth-500 uppercase tracking-wider mb-1.5 font-body">
            Email Address
          </label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="your@email.com"
            required
            className={inputClass}
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-medium text-earth-500 uppercase tracking-wider mb-1.5 font-body">
          Subject
        </label>
        <select
          name="subject"
          value={form.subject}
          onChange={handleChange}
          required
          className={inputClass}
        >
          <option value="">Select a subject</option>
          <option value="donate">I want to donate</option>
          <option value="volunteer">I want to volunteer</option>
          <option value="partner">Partnership inquiry</option>
          <option value="campaign">Campaign details</option>
          <option value="media">Media inquiry</option>
          <option value="other">Other</option>
        </select>
      </div>

      <div>
        <label className="block text-xs font-medium text-earth-500 uppercase tracking-wider mb-1.5 font-body">
          Message
        </label>
        <textarea
          name="message"
          value={form.message}
          onChange={handleChange}
          placeholder="Share your thoughts, questions, or how you'd like to contribute..."
          rows={5}
          required
          className={`${inputClass} resize-none`}
        />
      </div>

      <Button
        type="submit"
        variant="primary"
        size="lg"
        className="w-full justify-center"
        disabled={loading}
      >
        {loading ? (
          <span className="flex items-center gap-2">
            <motion.span
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
              className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full block"
            />
            Sending...
          </span>
        ) : (
          <>
            <Send className="w-4 h-4" />
            Send Message
          </>
        )}
      </Button>
    </form>
  )
}
