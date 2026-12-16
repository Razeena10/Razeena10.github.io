import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ExternalLink, Github, TrendingUp, Music, Building2, Gamepad2, Filter, GitBranch, BarChart2, ShieldCheck } from 'lucide-react'
import { projects } from '../../data/portfolioData'
import SectionHeader from '../common/SectionHeader'

const iconMap = { TrendingUp, Music, Building2, Gamepad2, GitBranch, BarChart2, ShieldCheck }

const categories = ['All', ...Array.from(new Set(projects.map(p => p.category)))]

function ProjectCard({ project, index }) {
  const Icon = iconMap[project.icon]
  const [hovered, setHovered] = useState(false)

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.4, delay: index * 0.07 }}
      whileHover={{ y: -8 }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      className="glass rounded-2xl overflow-hidden flex flex-col transition-all duration-300 group"
      style={{
        border: hovered ? '1px solid rgba(139,92,246,0.4)' : '1px solid rgba(255,255,255,0.07)',
        boxShadow: hovered ? '0 20px 60px rgba(139,92,246,0.15)' : 'none',
      }}
    >
      {/* Card banner */}
      <div className={`relative h-40 bg-gradient-to-br ${project.gradient} overflow-hidden`}>
        {/* Animated background pattern */}
        <div className="absolute inset-0 opacity-20"
          style={{ backgroundImage: 'radial-gradient(circle at 20% 80%, rgba(255,255,255,0.3) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(255,255,255,0.2) 0%, transparent 50%)' }} />
        <div className="absolute inset-0 flex items-center justify-center">
          {Icon && (
            <motion.div
              animate={hovered ? { scale: 1.2, rotate: 10 } : { scale: 1, rotate: 0 }}
              transition={{ duration: 0.3 }}
            >
              <Icon size={52} className="text-white/30" />
            </motion.div>
          )}
        </div>

        {/* Featured badge */}
        {project.featured && (
          <div className="absolute top-3 right-3">
            <span className="text-xs px-2 py-1 rounded-full font-medium text-white"
              style={{ background: 'rgba(0,0,0,0.4)', backdropFilter: 'blur(8px)' }}>
              ⭐ Featured
            </span>
          </div>
        )}

        {/* Category tag */}
        <div className="absolute bottom-3 left-3">
          <span className="text-xs px-2.5 py-1 rounded-full font-medium text-white"
            style={{ background: 'rgba(0,0,0,0.35)', backdropFilter: 'blur(8px)' }}>
            {project.category}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-1">
        <h3 className="text-white font-bold text-base mb-0.5">{project.title}</h3>
        <p className="text-slate-500 text-xs mb-3">{project.subtitle}</p>
        <p className="text-slate-400 text-sm leading-relaxed flex-1 mb-4">{project.description}</p>

        {/* Tech tags */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {project.tech.map(t => (
            <span key={t} className="tech-tag">{t}</span>
          ))}
        </div>

        {/* Action buttons */}
        <div className="flex gap-2 mt-auto">
          <motion.a
            href={project.demo}
            target="_blank"
            rel="noreferrer"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-semibold text-white transition-all duration-200"
            style={{ background: 'linear-gradient(135deg,#3b82f6,#8b5cf6)' }}
          >
            <ExternalLink size={13} /> Live Demo
          </motion.a>
          <motion.a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-semibold text-slate-300 transition-all duration-200"
            style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)' }}
          >
            <Github size={13} /> GitHub
          </motion.a>
        </div>
      </div>
    </motion.div>
  )
}

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('All')

  const filtered = activeFilter === 'All'
    ? projects
    : projects.filter(p => p.category === activeFilter)

  return (
    <section id="projects" className="section-padding"
      style={{ background: 'linear-gradient(180deg, #0a0f1e 0%, #0f172a 100%)' }}>
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          label="Projects"
          title="What I've Built"
          subtitle="A selection of projects showcasing my skills across AI, full-stack development, and front-end engineering."
        />

        {/* Filter bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-center justify-center flex-wrap gap-2 mb-10"
        >
          <Filter size={14} className="text-slate-500" />
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                activeFilter === cat
                  ? 'text-white'
                  : 'text-slate-400 hover:text-white'
              }`}
              style={{
                background: activeFilter === cat ? 'linear-gradient(135deg,#3b82f6,#8b5cf6)' : 'rgba(255,255,255,0.05)',
                border: activeFilter === cat ? 'none' : '1px solid rgba(255,255,255,0.08)',
              }}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Project grid */}
        <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
