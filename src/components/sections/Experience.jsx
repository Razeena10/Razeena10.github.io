import { motion } from 'framer-motion'
import { BarChart2, GraduationCap, Users, CheckCircle2, Calendar, Building2 } from 'lucide-react'
import { experiences } from '../../data/portfolioData'
import SectionHeader from '../common/SectionHeader'

const iconMap = { BarChart2, GraduationCap, Users }

const colorMap = {
  blue:   { dot: '#3b82f6', bg: 'rgba(59,130,246,0.1)',  border: 'rgba(59,130,246,0.25)',  text: '#60a5fa',  ring: 'rgba(59,130,246,0.3)'  },
  purple: { dot: '#8b5cf6', bg: 'rgba(139,92,246,0.1)', border: 'rgba(139,92,246,0.25)', text: '#a78bfa', ring: 'rgba(139,92,246,0.3)' },
  cyan:   { dot: '#22d3ee', bg: 'rgba(34,211,238,0.1)', border: 'rgba(34,211,238,0.25)', text: '#22d3ee', ring: 'rgba(34,211,238,0.3)' },
}

const typeColors = {
  Internship: 'rgba(59,130,246,0.15)',
  Academic:   'rgba(139,92,246,0.15)',
  Volunteer:  'rgba(34,211,238,0.15)',
}
const typeText = {
  Internship: '#60a5fa',
  Academic:   '#a78bfa',
  Volunteer:  '#22d3ee',
}

export default function Experience() {
  return (
    <section id="experience" className="section-padding"
      style={{ background: 'linear-gradient(180deg, #0f172a 0%, #0a0f1e 100%)' }}>
      <div className="max-w-4xl mx-auto">
        <SectionHeader
          label="Experience"
          title="My Journey"
          subtitle="Professional experiences and roles that shaped my skills and perspective."
        />

        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-6 top-0 bottom-0 w-px hidden sm:block"
            style={{ background: 'linear-gradient(to bottom, #3b82f6, #8b5cf6, #22d3ee)' }} />

          <div className="space-y-8">
            {experiences.map((exp, i) => {
              const Icon = iconMap[exp.icon]
              const c    = colorMap[exp.color]
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.15 }}
                  className="relative sm:pl-16"
                >
                  {/* Timeline dot */}
                  <div className="absolute left-0 top-6 hidden sm:flex items-center justify-center">
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center z-10"
                      style={{ background: c.bg, border: `2px solid ${c.border}` }}>
                      {Icon && <Icon size={22} style={{ color: c.text }} />}
                    </div>
                  </div>

                  {/* Card */}
                  <motion.div
                    whileHover={{ y: -3 }}
                    className="glass-hover rounded-2xl p-6"
                  >
                    {/* Top row */}
                    <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                      <div>
                        <div className="flex items-center gap-2 flex-wrap mb-1">
                          <h3 className="text-white font-bold text-lg">{exp.role}</h3>
                          <span className="text-xs px-2.5 py-0.5 rounded-full font-medium"
                            style={{ background: typeColors[exp.type], color: typeText[exp.type] }}>
                            {exp.type}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 text-slate-400 text-sm">
                          <Building2 size={14} style={{ color: c.text }} />
                          <span style={{ color: c.text }} className="font-medium">{exp.company}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5 text-slate-500 text-sm shrink-0">
                        <Calendar size={13} />
                        <span>{exp.period}</span>
                      </div>
                    </div>

                    {/* Responsibilities */}
                    <ul className="space-y-2">
                      {exp.responsibilities.map((r, j) => (
                        <li key={j} className="flex items-start gap-2.5 text-slate-400 text-sm">
                          <CheckCircle2 size={15} style={{ color: c.text }} className="mt-0.5 shrink-0" />
                          {r}
                        </li>
                      ))}
                    </ul>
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
