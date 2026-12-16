import { motion } from 'framer-motion'
import { Trophy, Medal, Star, Calendar, MapPin, Github, Zap } from 'lucide-react'
import { achievements } from '../../data/portfolioData'
import SectionHeader from '../common/SectionHeader'

const iconMap = { Trophy, Medal, Github, Zap }

const colorConfig = {
  yellow: {
    bg:        'linear-gradient(135deg, rgba(234,179,8,0.12), rgba(251,146,60,0.08))',
    border:    'rgba(234,179,8,0.3)',
    icon:      '#facc15',
    glow:      'rgba(234,179,8,0.2)',
    badge:     'rgba(234,179,8,0.15)',
    badgeText: '#facc15',
  },
  silver: {
    bg:        'linear-gradient(135deg, rgba(148,163,184,0.12), rgba(100,116,139,0.08))',
    border:    'rgba(148,163,184,0.3)',
    icon:      '#cbd5e1',
    glow:      'rgba(148,163,184,0.2)',
    badge:     'rgba(148,163,184,0.15)',
    badgeText: '#cbd5e1',
  },
  blue: {
    bg:        'linear-gradient(135deg, rgba(59,130,246,0.12), rgba(99,102,241,0.08))',
    border:    'rgba(59,130,246,0.3)',
    icon:      '#60a5fa',
    glow:      'rgba(59,130,246,0.2)',
    badge:     'rgba(59,130,246,0.15)',
    badgeText: '#60a5fa',
  },
  cyan: {
    bg:        'linear-gradient(135deg, rgba(34,211,238,0.12), rgba(6,182,212,0.08))',
    border:    'rgba(34,211,238,0.3)',
    icon:      '#22d3ee',
    glow:      'rgba(34,211,238,0.2)',
    badge:     'rgba(34,211,238,0.15)',
    badgeText: '#22d3ee',
  },
}

export default function Achievements() {
  return (
    <section id="achievements" className="section-padding"
      style={{ background: 'linear-gradient(180deg, #0f172a 0%, #0a0f1e 100%)' }}>
      <div className="max-w-4xl mx-auto">
        <SectionHeader
          label="Achievements"
          title="Awards & Recognition"
          subtitle="Competitive victories and recognitions that reflect technical excellence and dedication."
        />

        <div className="grid sm:grid-cols-2 gap-6">
          {achievements.map((ach, i) => {
            const Icon = iconMap[ach.icon]
            const c    = colorConfig[ach.color]

            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                whileHover={{ y: -6, scale: 1.02 }}
                className="relative rounded-2xl p-7 overflow-hidden"
                style={{ background: c.bg, border: `1px solid ${c.border}` }}
              >
                {/* Glow */}
                <div className="absolute top-0 right-0 w-40 h-40 rounded-full blur-3xl pointer-events-none"
                  style={{ background: c.glow }} />

                {/* Stars decoration */}
                {[...Array(5)].map((_, j) => (
                  <Star key={j} size={8}
                    className="absolute text-current opacity-20"
                    style={{
                      color: c.icon,
                      top:  `${10 + j * 12}%`,
                      right: `${5 + j * 6}%`,
                    }}
                  />
                ))}

                <div className="relative z-10">
                  {/* Icon + position badge */}
                  <div className="flex items-start justify-between mb-5">
                    <div className="w-14 h-14 rounded-2xl flex items-center justify-center"
                      style={{ background: c.badge, border: `1px solid ${c.border}` }}>
                      {Icon && <Icon size={28} style={{ color: c.icon }} />}
                    </div>
                    <span className="text-sm font-bold px-3 py-1.5 rounded-full"
                      style={{ background: c.badge, color: c.badgeText }}>
                      {ach.position}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-white mb-2">{ach.title}</h3>

                  {/* Meta */}
                  <div className="flex flex-wrap gap-3 text-xs text-slate-400 mb-4">
                    <span className="flex items-center gap-1">
                      <Calendar size={11} style={{ color: c.icon }} />
                      {ach.year}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin size={11} style={{ color: c.icon }} />
                      {ach.event}
                    </span>
                  </div>

                  <p className="text-slate-400 text-sm leading-relaxed">{ach.description}</p>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Motivational banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-10 text-center glass rounded-2xl p-8"
        >
          <div className="text-4xl mb-3">🚀</div>
          <p className="text-slate-300 text-lg font-medium">"Every competition is a chance to grow, learn, and push boundaries."</p>
          <p className="text-slate-500 text-sm mt-2">— MD Razeena Nishad</p>
        </motion.div>
      </div>
    </section>
  )
}
