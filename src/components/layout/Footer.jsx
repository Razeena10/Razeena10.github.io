import { motion } from 'framer-motion'
import { Github, Linkedin, Mail, Phone, MapPin, Heart, Code2 } from 'lucide-react'
import { personalInfo, navLinks } from '../../data/portfolioData'

export default function Footer() {
  const year = new Date().getFullYear()

  const scrollTo = (href) => {
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  const socials = [
    { icon: Github,   href: personalInfo.github,                   label: 'GitHub'   },
    { icon: Linkedin, href: personalInfo.linkedin,                 label: 'LinkedIn' },
    { icon: Mail,     href: `mailto:${personalInfo.email}`,        label: 'Email'    },
  ]

  return (
    <footer className="relative border-t border-white/5" style={{ background: 'rgba(2,6,23,0.95)' }}>
      {/* Gradient top line */}
      <div className="absolute top-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(90deg, transparent, #3b82f6, #8b5cf6, #22d3ee, transparent)' }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-black text-xl"
                style={{ background: 'linear-gradient(135deg,#3b82f6,#8b5cf6)' }}>
                R
              </div>
              <div>
                <p className="font-bold text-white">MD Razeena Nishad</p>
                <p className="text-xs text-slate-500">SDE & Front-End Developer</p>
              </div>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed mb-5">
              Passionate about building scalable web applications, AI-powered solutions, and data-driven products.
            </p>
            <div className="flex gap-3">
              {socials.map(({ icon: Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  aria-label={label}
                  className="w-9 h-9 rounded-xl glass flex items-center justify-center text-slate-400 hover:text-white transition-colors"
                  style={{ border: '1px solid rgba(255,255,255,0.08)' }}
                >
                  <Icon size={17} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-5 text-sm uppercase tracking-wider">Quick Links</h3>
            <ul className="grid grid-cols-2 gap-2">
              {navLinks.map(link => (
                <li key={link.href}>
                  <button
                    onClick={() => scrollTo(link.href)}
                    className="text-slate-400 hover:text-blue-400 text-sm transition-colors flex items-center gap-1 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-blue-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-5 text-sm uppercase tracking-wider">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-3 text-slate-400 text-sm">
                <MapPin size={15} className="text-blue-400 shrink-0" />
                {personalInfo.location}
              </li>
              <li>
                <a href={`mailto:${personalInfo.email}`} className="flex items-center gap-3 text-slate-400 hover:text-blue-400 text-sm transition-colors">
                  <Mail size={15} className="text-purple-400 shrink-0" />
                  {personalInfo.email}
                </a>
              </li>
              <li>
                <a href={personalInfo.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-3 text-slate-400 hover:text-blue-400 text-sm transition-colors">
                  <Linkedin size={15} className="text-cyan-400 shrink-0" />
                  LinkedIn Profile
                </a>
              </li>
              <li>
                <a href={personalInfo.github} target="_blank" rel="noreferrer" className="flex items-center gap-3 text-slate-400 hover:text-blue-400 text-sm transition-colors">
                  <Github size={15} className="text-slate-400 shrink-0" />
                  GitHub Profile
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-slate-500">
          <p className="flex items-center gap-1.5">
            © {year} MD Razeena Nishad. Made with
            <Heart size={13} className="text-red-500 fill-red-500" />
            and
            <Code2 size={13} className="text-blue-400" />
          </p>
          <p>All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
