import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, Linkedin, Github, Send, CheckCircle2, AlertCircle } from 'lucide-react'
import { personalInfo } from '../../data/portfolioData'
import SectionHeader from '../common/SectionHeader'

const contactInfo = [
  { icon: MapPin,   label: 'Location', value: personalInfo.location,   href: null,                           color: 'blue'   },
  { icon: Mail,     label: 'Email',    value: personalInfo.email,       href: `mailto:${personalInfo.email}`, color: 'purple' },
  { icon: Phone,    label: 'Phone',    value: personalInfo.phone,       href: `tel:${personalInfo.phone}`,    color: 'cyan'   },
  { icon: Linkedin, label: 'LinkedIn', value: 'MD Razeena Nishad',      href: personalInfo.linkedin,          color: 'blue'   },
  { icon: Github,   label: 'GitHub',   value: 'razeena-nishad',         href: personalInfo.github,            color: 'purple' },
]

const colorMap = {
  blue:   { bg: 'rgba(59,130,246,0.1)',  border: 'rgba(59,130,246,0.25)',  text: '#60a5fa'  },
  purple: { bg: 'rgba(139,92,246,0.1)', border: 'rgba(139,92,246,0.25)', text: '#a78bfa' },
  cyan:   { bg: 'rgba(34,211,238,0.1)', border: 'rgba(34,211,238,0.25)', text: '#22d3ee' },
}

const inputClass = `w-full bg-dark-800/50 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-500
  text-sm outline-none transition-all duration-200
  focus:border-purple-500/60 focus:ring-2 focus:ring-purple-500/20`

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [status, setStatus] = useState(null)   // null | 'sending' | 'success' | 'error'
  const [errors, setErrors] = useState({})

  const validate = () => {
    const e = {}
    if (!form.name.trim())    e.name    = 'Name is required'
    if (!form.email.trim())   e.email   = 'Email is required'
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Invalid email address'
    if (!form.subject.trim()) e.subject = 'Subject is required'
    if (!form.message.trim()) e.message = 'Message is required'
    return e
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }
    setErrors({})
    setStatus('sending')
    // Simulate sending
    setTimeout(() => {
      setStatus('success')
      setForm({ name: '', email: '', subject: '', message: '' })
    }, 1800)
  }

  return (
    <section id="contact" className="section-padding"
      style={{ background: 'linear-gradient(180deg, #0a0f1e 0%, #020617 100%)' }}>
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          label="Contact"
          title="Get In Touch"
          subtitle="Have a project idea, collaboration opportunity, or just want to say hello? I'd love to hear from you."
        />

        <div className="grid lg:grid-cols-5 gap-10">

          {/* Left – Contact info */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            {contactInfo.map(({ icon: Icon, label, value, href, color }) => {
              const c = colorMap[color]
              const inner = (
                <motion.div
                  whileHover={{ y: -2 }}
                  className="glass-hover rounded-xl p-4 flex items-center gap-4"
                >
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                    style={{ background: c.bg, border: `1px solid ${c.border}` }}>
                    <Icon size={18} style={{ color: c.text }} />
                  </div>
                  <div>
                    <p className="text-slate-500 text-xs">{label}</p>
                    <p className="text-white text-sm font-medium">{value}</p>
                  </div>
                </motion.div>
              )
              return href
                ? <a key={label} href={href} target="_blank" rel="noreferrer">{inner}</a>
                : <div key={label}>{inner}</div>
            })}

            {/* Availability card */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="glass rounded-xl p-5 mt-2"
              style={{ background: 'rgba(34,197,94,0.06)', border: '1px solid rgba(34,197,94,0.2)' }}
            >
              <div className="flex items-center gap-2 mb-2">
                <div className="relative flex h-2.5 w-2.5">
                  <div className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                  <div className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500" />
                </div>
                <span className="text-green-400 text-sm font-semibold">Available for Opportunities</span>
              </div>
              <p className="text-slate-400 text-xs leading-relaxed">
                Open to full-time roles, internships, freelance projects, and exciting collaborations.
              </p>
            </motion.div>
          </div>

          {/* Right – Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-3"
          >
            <div className="glass rounded-2xl p-7">
              <h3 className="text-white font-bold text-lg mb-6">Send a Message</h3>

              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                {/* Name + Email row */}
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <input
                      type="text"
                      placeholder="Your Name"
                      value={form.name}
                      onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                      className={inputClass}
                    />
                    {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name}</p>}
                  </div>
                  <div>
                    <input
                      type="email"
                      placeholder="Email Address"
                      value={form.email}
                      onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                      className={inputClass}
                    />
                    {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
                  </div>
                </div>

                {/* Subject */}
                <div>
                  <input
                    type="text"
                    placeholder="Subject"
                    value={form.subject}
                    onChange={e => setForm(f => ({ ...f, subject: e.target.value }))}
                    className={inputClass}
                  />
                  {errors.subject && <p className="text-red-400 text-xs mt-1">{errors.subject}</p>}
                </div>

                {/* Message */}
                <div>
                  <textarea
                    rows={5}
                    placeholder="Your message..."
                    value={form.message}
                    onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                    className={`${inputClass} resize-none`}
                  />
                  {errors.message && <p className="text-red-400 text-xs mt-1">{errors.message}</p>}
                </div>

                {/* Submit */}
                <motion.button
                  type="submit"
                  disabled={status === 'sending' || status === 'success'}
                  whileHover={status !== 'success' ? { scale: 1.02 } : {}}
                  whileTap={status !== 'success' ? { scale: 0.98 } : {}}
                  className="w-full py-3.5 rounded-xl font-semibold text-white flex items-center justify-center gap-2 transition-all duration-300 disabled:opacity-60"
                  style={{
                    background: status === 'success'
                      ? 'linear-gradient(135deg,#16a34a,#22c55e)'
                      : 'linear-gradient(135deg,#3b82f6,#8b5cf6)',
                  }}
                >
                  {status === 'sending' && (
                    <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                    </svg>
                  )}
                  {status === 'success' && <CheckCircle2 size={18} />}
                  {status === 'error'   && <AlertCircle size={18} />}
                  {!status && <Send size={18} />}
                  {status === 'sending' ? 'Sending...' : status === 'success' ? 'Message Sent!' : 'Send Message'}
                </motion.button>

                {status === 'success' && (
                  <motion.p
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center text-green-400 text-sm"
                  >
                    Thank you! I'll get back to you soon. 🎉
                  </motion.p>
                )}
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
