import { motion } from 'framer-motion'
import { GraduationCap, BookOpen, School, Calendar, Star } from 'lucide-react'
import { education } from '../../data/portfolioData'
import SectionHeader from '../common/SectionHeader'

const iconMap = { GraduationCap, BookOpen, School }

const colorMap = {
  blue:   { icon: '#60a5fa', bg: 'rgba(59,130,246,0.1)',  border: 'rgba(59,130,246,0.25)',  glow: 'rgba(59,130,246,0.15)'  },
  purple: { icon: '#a78bfa', bg: 'rgba(139,92,246,0.1)', border: 'rgba(139,92,246,0.25)', glow: 'rgba(139,92,246,0.12)' },
  cyan:   { icon: '#22d3ee', bg: 'rgba(34,211,238,0.1)', border: 'rgba(34,211,238,0.25)', glow: 'rgba(34,211,238,0.1)'  },
}

export default function Education() {
  return (
    <section id="education" className="section-padding"
      style={{ background: 'linear-gradient(180deg, #0a0f1e 0%, #0f172a 100%)' }}>
      <div className="max-w-4xl mx-auto">
        <SectionHeader
          label="Education"
          title="Academic Background"
          subtitle="A strong academic foundation built on curiosity, consistency, and excellence."
        />

        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-6 top-0 bottom-0 w-px hidden sm:block"
            style={{ background: 'linear-gradient(to bottom, #3b82f6, #8b5cf6, #22d3ee)' }} />

          <div className="space-y-8">
            {education.map((edu, i) => {
              const Icon = iconMap[edu.icon]
              const c    = colorMap[edu.color]

              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.15 }}
                  className="relative sm:pl-16"
                >
                  {/* Timeline icon */}
                  <div className="absolute left-0 top-6 hidden sm:flex items-center justify-center">
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center z-10"
                      style={{ background: c.bg, border: `2px solid ${c.border}` }}>
                      {Icon && <Icon size={22} style={{ color: c.icon }} />}
                    </div>
                  </div>

                  <motion.div
                    whileHover={{ y: -3 }}
                    className="glass-hover rounded-2xl p-6 relative overflow-hidden"
                  >
                    {/* Glow blob */}
                    <div className="absolute top-0 right-0 w-32 h-32 rounded-full blur-3xl pointer-events-none"
                      style={{ background: c.glow }} />

                    <div className="relative z-10">
                      <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                        <div>
                          <h3 className="text-white font-bold text-base mb-1">{edu.degree}</h3>
                          <p className="font-medium text-sm" style={{ color: c.icon }}>{edu.institution}</p>
                        </div>
                        <div className="flex flex-col items-end gap-2">
                          <div className="flex items-center gap-1.5 text-slate-500 text-xs">
                            <Calendar size={12} />
                            {edu.period}
                          </div>
                          <div className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold"
                            style={{ background: c.bg, color: c.icon, border: `1px solid ${c.border}` }}>
                            <Star size={11} className="fill-current" />
                            {edu.score}
                          </div>
                        </div>
                      </div>
                      <p className="text-slate-400 text-sm leading-relaxed">{edu.description}</p>
                    </div>
                  </motion.div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
