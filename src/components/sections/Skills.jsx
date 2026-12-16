import { motion } from 'framer-motion'
import { Code2, Monitor, Server, Database, Brain, Wrench } from 'lucide-react'
import { skillCategories } from '../../data/portfolioData'
import SectionHeader from '../common/SectionHeader'
import { useInView } from '../../hooks/useInView'

const iconMap = { Code2, Monitor, Server, Database, Brain, Wrench }

const colorMap = {
  blue:   { icon: '#60a5fa', bg: 'rgba(59,130,246,0.12)',  bar: 'linear-gradient(90deg,#3b82f6,#60a5fa)',  border: 'rgba(59,130,246,0.25)'  },
  purple: { icon: '#a78bfa', bg: 'rgba(139,92,246,0.12)', bar: 'linear-gradient(90deg,#7c3aed,#a78bfa)',  border: 'rgba(139,92,246,0.25)' },
  cyan:   { icon: '#22d3ee', bg: 'rgba(34,211,238,0.12)', bar: 'linear-gradient(90deg,#06b6d4,#22d3ee)',  border: 'rgba(34,211,238,0.25)' },
  green:  { icon: '#4ade80', bg: 'rgba(34,197,94,0.12)',  bar: 'linear-gradient(90deg,#16a34a,#4ade80)',  border: 'rgba(34,197,94,0.25)'  },
  pink:   { icon: '#f472b6', bg: 'rgba(236,72,153,0.12)', bar: 'linear-gradient(90deg,#db2777,#f472b6)',  border: 'rgba(236,72,153,0.25)' },
  orange: { icon: '#fb923c', bg: 'rgba(251,146,60,0.12)', bar: 'linear-gradient(90deg,#ea580c,#fb923c)',  border: 'rgba(251,146,60,0.25)' },
}

function SkillBar({ name, level, color, index }) {
  const [ref, inView] = useInView()

  return (
    <div ref={ref} className="mb-3">
      <div className="flex justify-between text-sm mb-1.5">
        <span className="text-slate-300 font-medium">{name}</span>
        <span className="font-mono text-xs" style={{ color: colorMap[color].icon }}>{level}%</span>
      </div>
      <div className="h-2 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.06)' }}>
        <motion.div
          className="h-full rounded-full"
          initial={{ width: 0 }}
          animate={inView ? { width: `${level}%` } : { width: 0 }}
          transition={{ duration: 1.2, delay: index * 0.1, ease: [0.25, 0.1, 0.25, 1] }}
          style={{ background: colorMap[color].bar }}
        />
      </div>
    </div>
  )
}

function SkillCard({ category, icon, color, skills, index }) {
  const Icon = iconMap[icon]
  const c = colorMap[color]

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      whileHover={{ y: -5 }}
      className="glass-hover rounded-2xl p-6"
    >
      {/* Card header */}
      <div className="flex items-center gap-3 mb-5">
        <div className="w-11 h-11 rounded-xl flex items-center justify-center"
          style={{ background: c.bg, border: `1px solid ${c.border}` }}>
          {Icon && <Icon size={22} style={{ color: c.icon }} />}
        </div>
        <h3 className="font-bold text-white text-base">{category}</h3>
      </div>

      {/* Skill bars */}
      <div>
        {skills.map((skill, i) => (
          <SkillBar key={skill.name} name={skill.name} level={skill.level} color={color} index={i} />
        ))}
      </div>

      {/* Skill tags */}
      <div className="flex flex-wrap gap-1.5 mt-4">
        {skills.map(skill => (
          <span key={skill.name} className="text-xs px-2 py-1 rounded-md font-medium"
            style={{ background: c.bg, color: c.icon, border: `1px solid ${c.border}` }}>
            {skill.name}
          </span>
        ))}
      </div>
    </motion.div>
  )
}

export default function Skills() {
  return (
    <section id="skills" className="section-padding"
      style={{ background: 'linear-gradient(180deg, #0a0f1e 0%, #0f172a 100%)' }}>
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          label="Skills"
          title="Tech Stack"
          subtitle="A curated set of technologies I use to build scalable, AI-powered, and visually stunning products."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((cat, i) => (
            <SkillCard key={cat.category} {...cat} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
