import { motion } from 'framer-motion'
import { Award, Globe, CheckCircle2, Brain } from 'lucide-react'
import { certifications } from '../../data/portfolioData'
import SectionHeader from '../common/SectionHeader'

const iconMap = { Award, Globe, Brain }

const colorMap = {
  blue:   { icon: '#60a5fa', bg: 'rgba(59,130,246,0.1)',  border: 'rgba(59,130,246,0.25)',  grad: 'from-blue-600 to-blue-400'    },
  purple: { icon: '#a78bfa', bg: 'rgba(139,92,246,0.1)', border: 'rgba(139,92,246,0.25)', grad: 'from-purple-600 to-purple-400' },
  cyan:   { icon: '#22d3ee', bg: 'rgba(34,211,238,0.1)', border: 'rgba(34,211,238,0.25)', grad: 'from-cyan-600 to-cyan-400'     },
}

export default function Certifications() {
  return (
    <section id="certifications" className="section-padding"
      style={{ background: 'linear-gradient(180deg, #0f172a 0%, #0a0f1e 100%)' }}>
      <div className="max-w-4xl mx-auto">
        <SectionHeader
          label="Certifications"
          title="Credentials"
          subtitle="Professional certifications and courses that complement my technical education."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {certifications.map((cert, i) => {
            const Icon = iconMap[cert.icon]
            const c    = colorMap[cert.color]

            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                whileHover={{ y: -5 }}
                className="glass-hover rounded-2xl overflow-hidden"
              >
                {/* Top gradient bar */}
                <div className={`h-1.5 w-full bg-gradient-to-r ${c.grad}`} />

                <div className="p-6">
                  {/* Icon + year */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center"
                      style={{ background: c.bg, border: `1px solid ${c.border}` }}>
                      {Icon && <Icon size={24} style={{ color: c.icon }} />}
                    </div>
                    <span className="text-xs px-2.5 py-1 rounded-full font-medium"
                      style={{ background: c.bg, color: c.icon, border: `1px solid ${c.border}` }}>
                      {cert.year}
                    </span>
                  </div>

                  <h3 className="text-white font-bold text-base mb-1">{cert.title}</h3>
                  <p className="text-sm font-medium mb-3" style={{ color: c.icon }}>{cert.issuer}</p>
                  <p className="text-slate-400 text-sm leading-relaxed mb-5">{cert.description}</p>

                  {/* Verified badge */}
                  <div className="flex items-center gap-2">
                    <CheckCircle2 size={15} className="text-green-400" />
                    <span className="text-green-400 text-xs font-medium">Verified Certificate</span>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
